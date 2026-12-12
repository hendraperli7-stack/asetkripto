/**
 * asetkripto — Bot Kripto 6 Agen (PAPER TRADING / uang virtual)
 *
 * Alur tiap siklus (cron tiap 5 menit):
 *   SCANNER → RUG CHECK → SIZER → EXECUTOR → LOGGER → EQUITY
 *
 * Binding yang dibutuhkan:
 *   - D1 database  : binding "DB"  → database "asetkripto-bot"
 *   - Secret       : ADMIN_KEY     → kunci untuk tombol pause / reset / run
 *   - Cron trigger : "*\/5 * * * *"
 *
 * Data harga: API publik OKX → KuCoin → Gate.io (pasangan USDT, dikonversi ke Rupiah).
 * TIDAK ada order sungguhan. Semua transaksi disimulasikan di D1.
 */

// ===================== PENGATURAN STRATEGI =====================
const CFG = {
  MIN_VOL_IDR: 5e9,        // Scanner: hanya koin dgn volume 24j >= Rp5 miliar
  TOP_N: 25,               // Scanner: pantau 25 koin paling likuid
  SPIKE_MULT: 2.0,         // Scanner: volume 1 jam terakhir >= 2x rata-rata per jam
  MIN_CHG15: 0.004,        // Scanner: harga naik >= 0,4% dalam 15 menit
  MAX_SPREAD: 0.005,       // Rug Check: spread bid/ask maks 0,5%
  MAX_CHG24: 0.20,         // Rug Check: tolak kalau sudah naik > 20% dalam 24 jam (kejar pucuk)
  MAX_OPEN: 3,             // Rug Check: maks 3 posisi terbuka bersamaan
  COOLDOWN_MS: 60 * 60e3,  // Rug Check: jeda 60 menit setelah exit di koin yang sama
  RISK_PCT: 0.25,          // Sizer: 25% dari ekuitas per posisi
  MIN_ORDER: 100000,       // Sizer: minimal order Rp100rb
  SLIP_CAP: 0.02,          // Executor: batalkan kalau slippage > 2%
  FEE: 0.003,              // Executor: asumsi fee 0,3% per sisi
  TP: 0.03,                // Exit: take profit +3%
  SL: 0.015,               // Exit: stop loss -1,5%
  TRAIL_START: 0.015,      // Exit: trailing aktif setelah untung +1,5%
  TRAIL_GAP: 0.01,         // Exit: keluar kalau turun 1% dari puncak
  MAX_HOLD_MS: 12 * 3600e3,// Exit: maks tahan 12 jam
};

// ===================== UTIL =====================
const pct = (x, d = 2) => (x >= 0 ? '+' : '') + (x * 100).toFixed(d) + '%';
const idr = (x) => 'Rp' + Math.round(x).toLocaleString('id-ID');
const idrShort = (x) => {
  if (x >= 1e12) return 'Rp' + (x / 1e12).toFixed(1) + 'T';
  if (x >= 1e9) return 'Rp' + (x / 1e9).toFixed(1) + 'M';
  if (x >= 1e6) return 'Rp' + (x / 1e6).toFixed(1) + 'jt';
  return idr(x);
};
const price = (x) => x >= 1
  ? 'Rp' + x.toLocaleString('id-ID', { maximumFractionDigits: x < 100 ? 4 : 0 })
  : 'Rp' + x.toPrecision(4);
const sym = (pair) => pair.replace('_idr', '').toUpperCase();

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});

async function getCfg(db) {
  const { results } = await db.prepare('SELECT k, v FROM config').all();
  const o = {};
  for (const r of results) o[r.k] = r.v;
  return o;
}
function cfgStmt(db, k, v) {
  return db.prepare('INSERT INTO config (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v')
    .bind(k, String(v));
}

// ===================== DATA PASAR (OKX → KuCoin → Gate) =====================
async function fetchTickers() {
  let rate = 16000;
  try {
    const fx = await (await fetch('https://open.er-api.com/v6/latest/USD')).json();
    if (fx && fx.rates && fx.rates.IDR > 0) rate = fx.rates.IDR;
  } catch (e) {}
  const H = { headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' } };
  const sources = [
    ['OKX', 'https://www.okx.com/api/v5/market/tickers?instType=SPOT', (j) => (j.data || []).map((t) => ({
      s: t.instId, last: +t.last, bid: +t.bidPx, ask: +t.askPx, vol: +t.volCcy24h, open: +t.open24h }))],
    ['KuCoin', 'https://api.kucoin.com/api/v1/market/allTickers', (j) => ((j.data && j.data.ticker) || []).map((t) => ({
      s: t.symbol, last: +t.last, bid: +t.buy, ask: +t.sell, vol: +t.volValue, open: +t.last / (1 + +t.changeRate) }))],
    ['Gate', 'https://api.gateio.ws/api/v4/spot/tickers', (j) => (Array.isArray(j) ? j : []).map((t) => ({
      s: String(t.currency_pair).replace('_', '-'), last: +t.last, bid: +t.highest_bid, ask: +t.lowest_ask, vol: +t.quote_volume, open: +t.last / (1 + +t.change_percentage / 100) }))],
  ];
  const skip = /^(USDC|FDUSD|TUSD|USDP|DAI|BUSD|EUR|TRY|BRL|AEUR|USD1|PYUSD|USDE)-USDT$|(UP|DOWN|BULL|BEAR|3L|3S|5L|5S)-USDT$/;
  const errs = [];
  for (const [name, url, norm] of sources) {
    try {
      const r = await fetch(url, H);
      if (!r.ok) { errs.push(name + ' ' + r.status); continue; }
      const out = {};
      for (const t of norm(await r.json())) {
        if (!t.s || !t.s.endsWith('-USDT') || skip.test(t.s)) continue;
        if (!(t.last > 0 && t.bid > 0 && t.ask > 0)) continue;
        const pair = t.s.slice(0, -5).toLowerCase() + '_idr';
        out[pair] = { pair, last: t.last * rate, bid: t.bid * rate, ask: t.ask * rate, vol: t.vol * rate, p24: (t.open > 0 ? t.open : t.last) * rate };
      }
      if (Object.keys(out).length > 30) return out;
      errs.push(name + ' data kosong');
    } catch (e) { errs.push(name + ' ' + e.message); }
  }
  throw new Error('semua sumber gagal: ' + errs.join(', '));
}

// ===================== SATU SIKLUS 6 AGEN =====================
async function runCycle(env, source = 'cron') {
  const db = env.DB;
  const now = Date.now();
  const cfg = await getCfg(db);
  const running = cfg.running === '1';
  const logs = [];
  const L = (agent, action, pair, reason) => logs.push(
    db.prepare('INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)')
      .bind(now, agent, action, pair, reason));

  // ---------- SCANNER: ambil data pasar ----------
  let tickers;
  try {
    tickers = await fetchTickers();
  } catch (e) {
    L('SCANNER', 'ERROR', '-', 'gagal ambil data pasar: ' + e.message);
    await db.batch([...logs, cfgStmt(db, 'last_error', e.message)]);
    return { ok: false, error: e.message };
  }

  const universe = Object.values(tickers)
    .filter((t) => t.vol >= CFG.MIN_VOL_IDR)
    .sort((a, b) => b.vol - a.vol)
    .slice(0, CFG.TOP_N);

  const open = (await db.prepare("SELECT * FROM trades WHERE status = 'OPEN'").all()).results;

  // simpan snapshot (koin yang dipantau + koin yang sedang dipegang)
  const snapMap = new Map(universe.map((t) => [t.pair, t]));
  for (const p of open) if (tickers[p.pair]) snapMap.set(p.pair, tickers[p.pair]);
  const snapStmt = db.prepare('INSERT OR REPLACE INTO snapshots (pair, ts, last, bid, ask, vol_idr) VALUES (?, ?, ?, ?, ?, ?)');
  if (snapMap.size) {
    await db.batch([...snapMap.values()].map((t) => snapStmt.bind(t.pair, now, t.last, t.bid, t.ask, t.vol)));
  }

  // riwayat 10–75 menit lalu untuk hitung momentum & lonjakan volume
  const hist = (await db.prepare('SELECT pair, ts, last, vol_idr FROM snapshots WHERE ts BETWEEN ? AND ?')
    .bind(now - 75 * 60e3, now - 10 * 60e3).all()).results;
  const byPair = {};
  for (const s of hist) (byPair[s.pair] ||= []).push(s);
  const pick = (pair, target, tol) => {
    let best = null, bd = Infinity;
    for (const s of byPair[pair] || []) {
      const d = Math.abs(s.ts - target);
      if (d < bd) { bd = d; best = s; }
    }
    return bd <= tol ? best : null;
  };

  const cands = universe.map((t) => {
    const s15 = pick(t.pair, now - 15 * 60e3, 6 * 60e3);
    const s60 = pick(t.pair, now - 60 * 60e3, 12 * 60e3);
    const chg15 = s15 ? t.last / s15.last - 1 : null;
    const chg1h = s60 ? t.last / s60.last - 1 : null;
    // perkiraan volume 1 jam terakhir dibanding rata-rata per jam (24j bergulir)
    const mult = s60 && s60.vol_idr > 0 ? Math.max(0, 1 + 24 * (t.vol - s60.vol_idr) / s60.vol_idr) : null;
    const chg24 = t.p24 > 0 ? t.last / t.p24 - 1 : 0;
    const spread = (t.ask - t.bid) / t.last;
    return { ...t, chg15, chg1h, mult, chg24, spread };
  });
  const warm = cands.every((c) => c.mult === null);

  // ---------- EXECUTOR (sisi exit): kelola posisi terbuka ----------
  let cash = +cfg.cash;
  let closes = 0;
  const stmts = [];
  for (const p of open) {
    const t = tickers[p.pair];
    if (!t) continue;
    const bid = t.bid;
    const peak = Math.max(p.peak || p.entry, bid);
    const gain = bid / p.entry - 1;
    const peakGain = peak / p.entry - 1;
    const fromPeak = bid / peak - 1;
    const c = cands.find((x) => x.pair === p.pair);
    let reason = null;
    if (gain >= CFG.TP) reason = `take profit ${pct(gain)}`;
    else if (gain <= -CFG.SL) reason = `stop loss ${pct(gain)}`;
    else if (peakGain >= CFG.TRAIL_START && fromPeak <= -CFG.TRAIL_GAP)
      reason = `trailing stop · puncak ${pct(peakGain)}, turun ${pct(fromPeak)}`;
    else if (now - p.opened_at >= CFG.MAX_HOLD_MS) reason = `batas waktu 12 jam · ${pct(gain)}`;
    else if (c && c.mult !== null && c.mult < 0.8 && now - p.opened_at >= 60 * 60e3 && gain < 0.005)
      reason = `volume pudar (${c.mult.toFixed(1)}×) · ${pct(gain)}`;

    if (reason) {
      const proceeds = p.qty * bid * (1 - CFG.FEE);
      const pnl = proceeds - p.cost;
      cash += proceeds;
      closes++;
      p.closed = true;
      stmts.push(db.prepare(
        "UPDATE trades SET status = 'CLOSED', exit = ?, proceeds = ?, pnl = ?, pnl_pct = ?, peak = ?, exit_reason = ?, closed_at = ? WHERE id = ?")
        .bind(bid, proceeds, pnl, pnl / p.cost, peak, reason, now, p.id));
      L('EXECUTOR', 'EXIT', p.pair, `${reason} · PnL ${pnl >= 0 ? '+' : ''}${idr(pnl)}`);
    } else {
      p.bid = bid;
      if (peak > (p.peak || 0)) stmts.push(db.prepare('UPDATE trades SET peak = ? WHERE id = ?').bind(peak, p.id));
    }
  }
  const stillOpen = open.filter((p) => !p.closed);
  const posValue = () => stillOpen.reduce((s, p) => s + p.qty * (tickers[p.pair]?.bid ?? p.entry), 0);
  const equityBefore = cash + posValue();

  // ---------- SCANNER → RUG CHECK → SIZER → EXECUTOR (entry) ----------
  const flagged = cands
    .filter((c) => c.mult !== null && c.chg15 !== null && c.mult >= CFG.SPIKE_MULT && c.chg15 >= CFG.MIN_CHG15 && c.chg1h > 0)
    .sort((a, b) => b.mult - a.mult);

  const cool = new Set((await db.prepare('SELECT DISTINCT pair FROM trades WHERE closed_at > ?')
    .bind(now - CFG.COOLDOWN_MS).all()).results.map((r) => r.pair));

  let filtered = 0, skipped = 0, entered = 0;
  for (const c of flagged) {
    if (stillOpen.some((p) => p.pair === c.pair)) continue; // sudah dipegang, tidak perlu dicatat ulang
    L('SCANNER', 'FLAG', c.pair, `vol ${c.mult.toFixed(1)}× · ${pct(c.chg15)} dlm 15m · ${pct(c.chg1h)} dlm 1j`);
    if (!running) { skipped++; L('RUG CHECK', 'SKIP', c.pair, 'bot dijeda, tidak membuka posisi baru'); continue; }

    const fails = [];
    if (c.spread > CFG.MAX_SPREAD) fails.push(`spread ${pct(c.spread)} terlalu lebar`);
    if (c.chg24 > CFG.MAX_CHG24) fails.push(`sudah ${pct(c.chg24)} dlm 24j (kejar pucuk)`);
    if (stillOpen.some((p) => p.pair === c.pair)) fails.push('sudah punya posisi');
    if (cool.has(c.pair)) fails.push('cooldown 60m setelah exit');
    if (stillOpen.length >= CFG.MAX_OPEN) fails.push(`maks ${CFG.MAX_OPEN} posisi terbuka`);
    if (fails.length) { filtered++; L('RUG CHECK', 'BLOCK', c.pair, fails.join(' · ')); continue; }
    L('RUG CHECK', 'PASS', c.pair, `spread ${pct(c.spread)} · vol 24j ${idrShort(c.vol)} · 24j ${pct(c.chg24)}`);

    const equity = cash + posValue();
    const size = Math.min(equity * CFG.RISK_PCT, cash);
    if (size < CFG.MIN_ORDER) { skipped++; L('SIZER', 'SKIP', c.pair, `kas tidak cukup (${idr(cash)})`); continue; }
    L('SIZER', 'SIZE', c.pair, `${Math.round(CFG.RISK_PCT * 100)}% × ekuitas ${idr(equity)} = ${idr(size)}`);

    const slip = (c.ask - c.last) / c.last;
    if (slip > CFG.SLIP_CAP) { skipped++; L('EXECUTOR', 'SKIP', c.pair, `slippage ${pct(slip)} > batas ${pct(CFG.SLIP_CAP)}`); continue; }

    const qty = (size * (1 - CFG.FEE)) / c.ask;
    const reason = `vol ${c.mult.toFixed(1)}× · ${pct(c.chg15)} 15m · spread ${pct(c.spread)}`;
    cash -= size;
    stmts.push(db.prepare(
      "INSERT INTO trades (pair, status, entry, qty, cost, slip_pct, peak, entry_reason, opened_at) VALUES (?, 'OPEN', ?, ?, ?, ?, ?, ?, ?)")
      .bind(c.pair, c.ask, qty, size, slip, c.ask, reason, now));
    stillOpen.push({ pair: c.pair, qty, entry: c.ask });
    cool.add(c.pair);
    entered++;
    L('EXECUTOR', 'ENTER', c.pair, `beli @ ${price(c.ask)} · ${idr(size)} · slip ${pct(slip)}`);
  }

  // ---------- EQUITY ----------
  const equityNow = cash + posValue();
  const lastEq = await db.prepare('SELECT ts FROM equity ORDER BY id DESC LIMIT 1').first();
  if (closes > 0 || !lastEq || now - lastEq.ts >= 30 * 60e3) {
    stmts.push(db.prepare('INSERT INTO equity (ts, equity) VALUES (?, ?)').bind(now, equityNow));
  }

  const cycle = {
    ts: now, source, running, warm,
    universe: universe.length, flagged: flagged.length, filtered, skipped, entered, closes,
    equityBefore, equityNow,
    top: cands.filter((c) => c.mult !== null).sort((a, b) => b.mult - a.mult).slice(0, 6)
      .map((c) => ({ pair: c.pair, mult: c.mult, chg15: c.chg15, spread: c.spread, flag: flagged.includes(c) })),
  };
  if (warm) cycle.top = universe.slice(0, 6).map((c) => ({ pair: c.pair, mult: null, chg15: null, spread: (c.ask - c.bid) / c.last, flag: false }));

  // ---------- LOGGER: tulis semua + bersih-bersih ----------
  stmts.push(cfgStmt(db, 'cash', cash));
  stmts.push(cfgStmt(db, 'cycle', JSON.stringify(cycle)));
  stmts.push(cfgStmt(db, 'last_error', ''));
  stmts.push(db.prepare('DELETE FROM snapshots WHERE ts < ?').bind(now - 26 * 3600e3));
  stmts.push(db.prepare('DELETE FROM log WHERE ts < ?').bind(now - 14 * 86400e3));
  await db.batch([...stmts, ...logs]);

  return { ok: true, ...cycle };
}

// ===================== API STATE UNTUK DASHBOARD =====================
async function getState(env) {
  const db = env.DB;
  const cfg = await getCfg(db);
  const [stats, open, closed, logs, eq, logCount] = await Promise.all([
    db.prepare("SELECT COUNT(*) AS n, SUM(CASE WHEN pnl > 0 THEN 1 ELSE 0 END) AS wins, SUM(CASE WHEN pnl <= 0 THEN 1 ELSE 0 END) AS losses, COALESCE(SUM(pnl),0) AS pnl FROM trades WHERE status = 'CLOSED'").first(),
    db.prepare("SELECT t.*, (SELECT bid FROM snapshots s WHERE s.pair = t.pair ORDER BY ts DESC LIMIT 1) AS bid FROM trades t WHERE status = 'OPEN' ORDER BY opened_at DESC").all(),
    db.prepare("SELECT * FROM trades WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT 5").all(),
    db.prepare('SELECT * FROM log ORDER BY id DESC LIMIT 60').all(),
    db.prepare('SELECT ts, equity FROM equity ORDER BY id DESC LIMIT 300').all(),
    db.prepare('SELECT COUNT(*) AS n FROM log').first(),
  ]);
  const cash = +cfg.cash;
  const openRows = open.results.map((p) => ({ ...p, bid: p.bid ?? p.entry }));
  const equity = cash + openRows.reduce((s, p) => s + p.qty * p.bid, 0);
  let cycle = null;
  try { cycle = cfg.cycle ? JSON.parse(cfg.cycle) : null; } catch { cycle = null; }
  return {
    running: cfg.running === '1',
    started_at: +cfg.started_at * 1000,
    start_equity: +cfg.start_equity,
    cash, equity,
    stats: { trades: stats.n || 0, wins: stats.wins || 0, losses: stats.losses || 0, pnl: stats.pnl || 0 },
    open: openRows,
    closed: closed.results,
    log: logs.results,
    log_count: logCount.n,
    equity_curve: eq.results.reverse(),
    cycle,
    last_error: cfg.last_error || '',
    cfg: CFG,
  };
}

async function resetAccount(env) {
  const db = env.DB;
  const cfg = await getCfg(db);
  const start = +cfg.start_equity || 10000000;
  const now = Date.now();
  await db.batch([
    db.prepare('DELETE FROM trades'),
    db.prepare('DELETE FROM log'),
    db.prepare('DELETE FROM equity'),
    cfgStmt(db, 'cash', start),
    cfgStmt(db, 'started_at', Math.floor(now / 1000)),
    cfgStmt(db, 'cycle', ''),
    db.prepare('INSERT INTO equity (ts, equity) VALUES (?, ?)').bind(now, start),
    db.prepare('INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)').bind(now, 'LOGGER', 'RESET', '-', 'akun paper direset ke ' + idr(start)),
  ]);
}

function authed(request, env) {
  const u = new URL(request.url);
  const k = u.searchParams.get('key') || request.headers.get('x-key');
  return Boolean(env.ADMIN_KEY) && k === env.ADMIN_KEY;
}

// ===================== ROUTER =====================
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // --- PWA: supaya bisa dipasang sebagai aplikasi di layar utama HP ---
    if (url.pathname === '/manifest.webmanifest') {
      return new Response(JSON.stringify(MANIFEST), { headers: { 'content-type': 'application/manifest+json', 'cache-control': 'public, max-age=3600' } });
    }
    if (url.pathname === '/icon-192.png' || url.pathname === '/icon-512.png') {
      const b64 = url.pathname === '/icon-192.png' ? ICON_192 : ICON_512;
      const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      return new Response(bin, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } });
    }
    if (url.pathname === '/sw.js') {
      return new Response(SW_JS, { headers: { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-cache' } });
    }

    if (!env.DB) return new Response('Binding D1 "DB" belum dipasang.', { status: 500 });

    if (url.pathname === '/' || url.pathname === '/dashboard') {
      return new Response(DASHBOARD_HTML, { headers: { 'content-type': 'text/html; charset=utf-8' } });
    }
    if (url.pathname === '/api/state') return json(await getState(env));

    if (request.method === 'POST' && url.pathname.startsWith('/api/')) {
      if (!authed(request, env)) return json({ error: 'kunci salah atau ADMIN_KEY belum dipasang' }, 401);
      if (url.pathname === '/api/toggle') {
        const cfg = await getCfg(env.DB);
        const next = cfg.running === '1' ? '0' : '1';
        const now = Date.now();
        await env.DB.batch([
          cfgStmt(env.DB, 'running', next),
          env.DB.prepare('INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)')
            .bind(now, 'YOU', next === '1' ? 'RESUME' : 'PAUSE', '-', next === '1' ? 'bot dijalankan lagi' : 'bot dijeda (exit tetap dikelola)'),
        ]);
        return json({ running: next === '1' });
      }
      if (url.pathname === '/api/run') return json(await runCycle(env, 'manual'));
      if (url.pathname === '/api/reset') { await resetAccount(env); return json({ ok: true }); }
    }
    return new Response('Not found', { status: 404 });
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(runCycle(env, 'cron'));
  },
};

// ===================== PWA (ikon layar utama) =====================
const MANIFEST = {
  name: 'Bot Kripto Brain',
  short_name: 'Kripto Brain',
  description: 'Paper trading kripto · enam agen',
  start_url: '/?src=app',
  scope: '/',
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#eceeea',
  theme_color: '#141615',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};

// Service worker sederhana: selalu ambil data terbaru, halaman cadangan kalau sinyal hilang.
const SW_JS = `
const C = 'kb-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['/', '/icon-192.png']))); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && e.request.mode === 'navigate') { const cp = r.clone(); caches.open(C).then((c) => c.put('/', cp)); }
    return r;
  }).catch(() => caches.match(e.request.mode === 'navigate' ? '/' : e.request)));
});
`;

const ICON_192 = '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';
const ICON_512 = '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';

// ===================== DASHBOARD =====================
const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Bot Kripto Brain</title>
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
<meta name="theme-color" content="#141615">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Kripto Brain">
<style>
:root{
  --bg:#eceeea;--card:#fbfbf8;--ink:#1c1f1d;--mute:#7a807b;--line:#d6dad3;
  --scan:#e8930c;--rug:#e5484d;--size:#6e56cf;--exec:#18a058;--logr:#e2631b;--eq:#2f6fdc;
  --green:#18a058;--red:#e5484d;
  --mono:ui-monospace,"JetBrains Mono","SF Mono",Menlo,Consolas,monospace;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--ink);font:13px/1.45 var(--mono);padding:14px 12px 40px;max-width:1100px;margin:0 auto}
.bar{display:flex;gap:6px;align-items:center;color:var(--mute);font-size:11px;margin-bottom:12px}
.bar i{width:10px;height:10px;border-radius:50%;display:inline-block}
.bar span{margin-left:auto}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px}
.head{display:flex;gap:14px;align-items:center}
#toggle{flex:none;width:72px;height:72px;border-radius:50%;border:none;background:#141615;color:#fff;font-size:24px;cursor:pointer;
  box-shadow:0 0 0 4px #f6c04855,0 0 26px 6px #f5b40055;transition:.2s}
#toggle.off{box-shadow:none;background:#5b605c}
h1{font-size:22px;letter-spacing:.5px}
h1 b{color:var(--scan)}
.ver{font-size:10px;color:var(--size);border:1px dashed var(--size);border-radius:4px;padding:1px 5px;vertical-align:middle;margin-left:4px}
.st{margin-top:4px;font-weight:700}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--green);margin-right:6px}
.off .dot{background:var(--mute)}
.tag{display:inline-block;margin-top:6px;font-size:10px;color:#a46c00;border:1px dashed #e0b24a;background:#fff6dc;border-radius:4px;padding:1px 6px}
.sub{color:var(--mute);font-size:11px;margin-top:4px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px}
.stat b{display:block;font-size:20px}
.stat small{color:var(--mute);font-size:10px}
.stat.big{grid-column:span 4}
.stat.big b{font-size:28px;color:var(--green)}
.grid{display:grid;gap:12px;margin-top:12px}
@media(min-width:820px){.grid{grid-template-columns:320px 1fr}.stats{grid-template-columns:2fr 1fr 1fr 1fr 1fr}.stat.big{grid-column:auto}}
.sec{font-size:10px;color:var(--mute);letter-spacing:1px;margin-bottom:8px;display:flex;justify-content:space-between}
.agent{display:flex;gap:10px;padding:10px;border-radius:10px;margin-bottom:8px;border:1px solid transparent}
.agent.hot{border:1px dashed currentColor}
.ico{flex:none;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:#fff;font-size:14px}
.agent h3{font-size:14px;display:flex;justify-content:space-between;align-items:center}
.badge{font-size:9px;border:1px dashed currentColor;border-radius:4px;padding:0 5px;font-weight:700}
.agent p{font-size:11px;color:var(--mute)}
.agent .rule{color:inherit;opacity:.85}
.agent .now{color:var(--ink);font-size:11px;margin-top:3px}
.flow{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.chip{border:1px dashed var(--line);border-radius:8px;padding:8px;background:#fff}
.chip b{font-size:14px}
.chip.flag{border-color:var(--scan);background:#fff8ea}
.chip small{display:block;color:var(--mute);font-size:10px}
.pipe{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px}
@media(min-width:600px){.pipe{grid-template-columns:repeat(4,1fr)}}
.pipe div{border:1px dashed var(--line);border-radius:8px;padding:8px;background:#fff}
.pipe small{font-size:9px;color:var(--mute);display:block}
.pipe b{font-size:17px}
.trade{border:1px solid var(--line);border-radius:10px;padding:10px;background:#fff;margin-bottom:8px}
.trade .t{display:flex;justify-content:space-between;align-items:center}
.trade .t b{font-size:17px}
.kv{display:grid;grid-template-columns:70px 1fr;font-size:12px;margin-top:6px;row-gap:2px}
.kv span:nth-child(odd){color:var(--mute)}
.why{color:var(--logr)}
.up{color:var(--green)}.down{color:var(--red)}
.log{max-height:420px;overflow:auto}
.row{display:grid;grid-template-columns:44px 62px 1fr;gap:8px;padding:6px 0;border-bottom:1px dashed var(--line);font-size:11.5px}
.row .a{font-size:9px;border:1px dashed currentColor;border-radius:4px;text-align:center;height:max-content;padding:1px 0}
.row em{display:block;font-style:normal;color:var(--mute);font-size:10.5px}
svg{width:100%;height:90px;display:block}
.foot{color:var(--mute);font-size:10px;text-align:center;margin-top:16px}
.err{background:#ffe9e9;color:var(--red);border-radius:8px;padding:8px;margin-top:10px;font-size:11px;display:none}
.btns{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.btns button{font:11px var(--mono);border:1px dashed var(--line);background:#fff;border-radius:6px;padding:5px 9px;cursor:pointer}
#install{display:none;font:700 11px var(--mono);margin-top:10px;width:100%;padding:9px;border-radius:8px;border:1px dashed var(--scan);background:#fff8ea;color:#a46c00;cursor:pointer}
.nav{display:none}

/* ===== TAMPILAN HP ===== */
@media(max-width:819px){
  html,body{overflow-x:hidden}
  body{padding:calc(10px + env(safe-area-inset-top)) 10px calc(78px + env(safe-area-inset-bottom));font-size:12.5px}
  .bar{display:none}
  .card{padding:12px;border-radius:14px}
  .head{gap:12px}
  .head > div{min-width:0}
  #toggle{width:56px;height:56px;font-size:19px}
  h1{font-size:18px;white-space:nowrap}
  .tag,.sub{display:none}
  .st{font-size:12px}
  .stats{gap:6px;margin-top:10px}
  .stat b{font-size:17px}
  .stat.big b{font-size:26px}
  /* Agen ringkas: 2 kolom, satu baris status */
  #agents{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
  .agent{margin:0;padding:8px;gap:7px;border:1px solid var(--line)}
  .agent .ico{width:24px;height:24px;font-size:11px;border-radius:6px}
  .agent h3{font-size:11.5px;gap:4px}
  .agent h3 .badge{font-size:8px}
  .agent .desc,.agent .rule{display:none}
  .agent .now{font-size:10.5px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;margin-top:2px;word-break:break-word}
  .grid{margin-top:10px;gap:10px}
  .grid > div:not(.card){display:grid;gap:10px}
  .grid > div > .card{margin-top:0 !important}
  .grid > div:not(.card):not(:has(.on)){display:none}
  body:not(.t-home) .grid{margin-top:0}
  .flow{grid-template-columns:repeat(2,minmax(0,1fr))}
  .grid{grid-template-columns:minmax(0,1fr)}
  .agent h3{white-space:nowrap;overflow:hidden}
  .log{max-height:none}
  .row{grid-template-columns:40px 58px 1fr;gap:6px}
  /* Tab: hanya tampilkan bagian aktif */
  [data-tab]:not(.on){display:none !important}
  .nav{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:20;background:#141615;
    padding:6px 6px calc(6px + env(safe-area-inset-bottom));gap:4px;box-shadow:0 -4px 18px #0003}
  .nav button{flex:1;border:none;background:none;color:#9aa09b;font:600 10px var(--mono);padding:6px 0;border-radius:10px;
    display:flex;flex-direction:column;align-items:center;gap:2px;position:relative;cursor:pointer}
  .nav button span{font-size:17px;line-height:1}
  .nav button.on{color:#fff;background:#2a2d2b}
  .nav button.on span{color:var(--scan)}
  .nav i{position:absolute;top:2px;right:calc(50% - 20px);font-style:normal;background:var(--exec);color:#fff;font-size:9px;border-radius:8px;padding:0 5px;display:none}
  .foot{margin-top:12px}
}
@media(display-mode:standalone){#install{display:none !important}}
</style>
</head>
<body>
<div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>asetkripto · paper trading · enam agen · log dulu</span></div>

<div class="card" id="hdr" data-tab="home">
  <div class="head">
    <button id="toggle" aria-label="Jeda / jalankan">❚❚</button>
    <div>
      <h1>Bot Kripto <b>Brain</b><span class="ver">paper</span></h1>
      <div class="st" id="status"><span class="dot"></span><span id="stxt">memuat…</span></div>
      <div class="tag">EXECUTOR · UANG VIRTUAL · OKX/KUCOIN/GATE</div>
      <div class="sub">setiap trade punya alasan</div>
    </div>
  </div>
  <div class="stats">
    <div class="stat big"><b id="eq">–</b><small>saldo (ekuitas)</small></div>
    <div class="stat"><b id="tr">–</b><small>trades</small></div>
    <div class="stat"><b id="wn" class="up">–</b><small>menang</small></div>
    <div class="stat"><b id="ls" class="down">–</b><small>kalah</small></div>
    <div class="stat"><b id="pl">–</b><small>total PnL</small></div>
  </div>
  <div class="err" id="err"></div>
  <button id="install">⬇ Pasang di layar utama HP</button>
</div>

<div class="grid">
  <div class="card" data-tab="home">
    <div class="sec"><span>AGEN</span><span>6 online</span></div>
    <div id="agents"></div>
  </div>

  <div>
    <div class="card" data-tab="flow">
      <div class="sec"><span>LIVE FLOW · SCAN → CHECK → SIZE → EXEC → LOG</span><span id="age"></span></div>
      <div class="flow" id="flow"></div>
      <div class="pipe">
        <div><small>⚠ DIFILTER</small><b id="pf">–</b><small id="pf2"></small></div>
        <div><small>◆ SIZER</small><b id="ps">–</b><small id="ps2"></small></div>
        <div><small>✎ LOGGER</small><b id="pl2">–</b><small>tiap baris ada alasan</small></div>
        <div><small>● EKUITAS</small><b id="pe">–</b><small>sejak mulai</small></div>
      </div>
    </div>

    <div class="card" style="margin-top:12px" data-tab="trade">
      <div class="sec"><span>TRADE · ENTRY vs EXIT</span><span id="opn"></span></div>
      <div id="trades"></div>
    </div>

    <div class="card" style="margin-top:12px" data-tab="trade">
      <div class="sec"><span>HASIL · AWAL vs SEKARANG</span><span id="wl"></span></div>
      <svg id="curve" viewBox="0 0 300 90" preserveAspectRatio="none"></svg>
      <div class="sec" style="margin-top:6px"><span id="c0"></span><span id="c1"></span></div>
    </div>

    <div class="card" style="margin-top:12px" data-tab="log">
      <div class="sec"><span>LOG</span><span id="lc"></span></div>
      <div class="log" id="log"></div>
      <div class="btns">
        <button id="runNow">▶ jalankan 1 siklus sekarang</button>
        <button id="reset">↺ reset akun paper</button>
      </div>
    </div>
  </div>
</div>

<div class="foot" id="foot">Paper trading · uang virtual · bukan saran investasi</div>

<nav class="nav" id="nav">
  <button data-go="home"><span>◉</span>Ringkas</button>
  <button data-go="flow"><span>⇢</span>Flow</button>
  <button data-go="trade"><span>⇅</span>Trade<i id="nOpen"></i></button>
  <button data-go="log"><span>☰</span>Log</button>
</nav>

<script>
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const idr = (x) => 'Rp' + Math.round(x).toLocaleString('id-ID');
const pct = (x, d = 2) => x == null ? '–' : (x >= 0 ? '+' : '') + (x * 100).toFixed(d) + '%';
const price = (x) => x >= 1 ? 'Rp' + Number(x).toLocaleString('id-ID', {maximumFractionDigits: x < 100 ? 4 : 0}) : 'Rp' + Number(x).toPrecision(4);
const sym = (p) => String(p || '').replace('_idr', '').toUpperCase();
const tm = (ts) => new Date(ts).toLocaleTimeString('id-ID', {hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta'});
const COLORS = {SCANNER:'var(--scan)','RUG CHECK':'var(--rug)',SIZER:'var(--size)',EXECUTOR:'var(--exec)',LOGGER:'var(--logr)',EQUITY:'var(--eq)',YOU:'var(--ink)'};

function getKey(){
  let k = new URLSearchParams(location.search).get('key');
  try { if (k) localStorage.setItem('ak_key', k); else k = localStorage.getItem('ak_key'); } catch(e) {}
  if (!k) { k = prompt('Masukkan ADMIN_KEY:'); try { if (k) localStorage.setItem('ak_key', k); } catch(e) {} }
  return k;
}
async function post(path){
  const k = getKey(); if (!k) return null;
  const r = await fetch(path + '?key=' + encodeURIComponent(k), {method: 'POST'});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { try { localStorage.removeItem('ak_key'); } catch(e) {} alert(j.error || 'gagal'); return null; }
  return j;
}

let S = null;
function agentCards(s){
  const c = s.cycle || {};
  const last = (agent) => s.log.find((l) => l.agent === agent);
  const lr = last('RUG CHECK'), le = last('EXECUTOR');
  const top = (c.top || [])[0];
  const A = [
    ['SCANNER','▣','pair likuid + lonjakan volume','hanya menandai, tidak pernah trade',
      c.warm ? 'pemanasan: butuh data 60 menit' : (top ? 'teratas ' + sym(top.pair) + ' · vol ' + (top.mult != null ? top.mult.toFixed(1) + '×' : '–') : 'menunggu data'),
      'SCAN', c.flagged > 0],
    ['RUG CHECK','⚠','menyaring koin berisiko','tidak ada eksekusi sebelum lolos',
      lr ? lr.action.toLowerCase() + ' ' + sym(lr.pair) : 'belum ada kandidat', lr ? lr.action : 'IDLE', lr && lr.ts === c.ts],
    ['SIZER','◆','ukuran dari ekuitas akun','tidak pernah pakai nominal tetap',
      Math.round(s.cfg.RISK_PCT * 100) + '% dari ' + idr(s.equity), c.entered > 0 ? 'SIZE' : 'IDLE', c.entered > 0],
    ['EXECUTOR','■','buka + tutup, pantau slippage','batas slippage ' + (s.cfg.SLIP_CAP * 100).toFixed(1) + '%',
      s.open.length ? s.open.length + ' posisi terbuka · ' + s.open.map((p) => sym(p.pair)).join(', ') : (le ? le.action.toLowerCase() + ' ' + sym(le.pair) : 'tidak ada posisi'),
      s.open.length ? 'LIVE' : 'IDLE', s.open.length > 0],
    ['LOGGER','✎','mencatat setiap keputusan','tidak ada trade tanpa alasan',
      'baris #' + s.log_count + (s.log[0] ? ' · ' + s.log[0].action.toLowerCase() + ' ' + sym(s.log[0].pair) : ''), 'WRITE', true],
    ['EQUITY','●','saldo + kurva','update tiap posisi ditutup',
      idr(s.equity) + ' · ' + s.stats.trades + ' penutupan', c.closes > 0 ? 'UPDATE' : 'IDLE', c.closes > 0],
    ['YOU','❚❚','baca log tiap pagi','berhenti bertanya, mulai membaca',
      s.log_count + ' baris untuk dibaca', 'READING', false],
  ];
  $('agents').innerHTML = A.map(([n, ic, d, r, now, b, hot]) => {
    const col = COLORS[n];
    return '<div class="agent' + (hot ? ' hot' : '') + '" style="color:' + col + ';background:' + (hot ? 'color-mix(in srgb,' + col + ' 7%,#fff)' : 'transparent') + '">' +
      '<div class="ico" style="background:' + col + '">' + ic + '</div>' +
      '<div style="flex:1;min-width:0"><h3>' + esc(n) + '<span class="badge">' + esc(b) + '</span></h3>' +
      '<p class="desc" style="color:var(--ink)">' + esc(d) + '</p><p class="rule">' + esc(r) + '</p><p class="now">' + esc(now) + '</p></div></div>';
  }).join('');
}

function render(s){
  S = s;
  const run = s.running;
  $('toggle').textContent = run ? '❚❚' : '▶';
  $('toggle').classList.toggle('off', !run);
  $('status').classList.toggle('off', !run);
  $('eq').textContent = idr(s.equity);
  $('eq').style.color = s.equity >= s.start_equity ? 'var(--green)' : 'var(--red)';
  $('tr').textContent = s.stats.trades;
  $('wn').textContent = s.stats.wins;
  $('ls').textContent = s.stats.losses;
  $('pl').textContent = (s.stats.pnl >= 0 ? '+' : '') + idr(s.stats.pnl);
  $('pl').className = s.stats.pnl >= 0 ? 'up' : 'down';
  const err = $('err');
  if (s.last_error) { err.style.display = 'block'; err.textContent = 'Error terakhir: ' + s.last_error; } else err.style.display = 'none';

  agentCards(s);

  const c = s.cycle || {};
  $('flow').innerHTML = (c.top || []).map((t) =>
    '<div class="chip' + (t.flag ? ' flag' : '') + '"><b>$' + esc(sym(t.pair)) + '</b>' +
    '<small>vol ' + (t.mult != null ? t.mult.toFixed(1) + '×' : '–') + ' · 15m ' + pct(t.chg15) + '</small>' +
    '<small>spread ' + pct(t.spread) + (t.flag ? ' · <b style="color:var(--scan)">FLAG</b>' : '') + '</small></div>'
  ).join('') || '<div class="chip">menunggu siklus pertama…</div>';
  $('age').textContent = c.ts ? 'siklus ' + tm(c.ts) : '';
  $('pf').textContent = c.filtered ?? '–';
  $('pf2').textContent = c.skipped != null ? '+' + c.skipped + ' dilewati' : '';
  $('ps').textContent = Math.round(s.cfg.RISK_PCT * 100) + '% eq';
  $('ps2').textContent = idr(s.equity * s.cfg.RISK_PCT);
  $('pl2').textContent = 'baris #' + s.log_count;
  const d = s.equity - s.start_equity;
  $('pe').textContent = (d >= 0 ? '+' : '') + idr(d);
  $('pe').className = d >= 0 ? 'up' : 'down';

  // trades
  $('opn').textContent = s.open.length ? s.open.length + ' OPEN' : '';
  $('nOpen').textContent = s.open.length; $('nOpen').style.display = s.open.length ? 'block' : 'none';
  const card = (p, open) => {
    const now = open ? p.bid : p.exit;
    const g = open ? (p.bid / p.entry - 1) : p.pnl_pct;
    return '<div class="trade"><div class="t"><b>$' + esc(sym(p.pair)) + ' <span class="badge" style="color:var(--size)">LONG</span></b>' +
      '<span class="' + (g >= 0 ? 'up' : 'down') + '">' + pct(g) + (open ? ' live' : '') + '</span></div>' +
      '<div class="kv"><span>entry</span><span>' + price(p.entry) + ' · ' + tm(p.opened_at) + '</span>' +
      '<span>exit</span><span>' + (open ? '<span class="up">open</span> · kini ' + price(now) : price(now) + ' · ' + tm(p.closed_at)) + '</span>' +
      '<span>slip</span><span>' + pct(p.slip_pct) + '</span>' +
      '<span>size</span><span>' + idr(p.cost) + '</span>' +
      '<span class="why">alasan</span><span>' + esc(p.entry_reason) + '<br>exit: ' + esc(p.exit_reason || '–') + '</span></div></div>';
  };
  $('trades').innerHTML = s.open.map((p) => card(p, true)).join('') + s.closed.slice(0, s.open.length ? 2 : 3).map((p) => card(p, false)).join('') ||
    '<div style="color:var(--mute);font-size:12px">Belum ada trade. Bot menunggu sinyal lonjakan volume + momentum.</div>';

  // equity curve
  const pts = s.equity_curve.map((e) => e.equity);
  if (pts[pts.length - 1] !== s.equity) pts.push(s.equity);
  const mn = Math.min(...pts, s.start_equity), mx = Math.max(...pts, s.start_equity);
  const y = (v) => 85 - ((v - mn) / ((mx - mn) || 1)) * 80;
  const x = (i) => pts.length > 1 ? (i / (pts.length - 1)) * 300 : 150;
  const line = pts.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ');
  const col = s.equity >= s.start_equity ? '#18a058' : '#e5484d';
  $('curve').innerHTML = '<line x1="0" x2="300" y1="' + y(s.start_equity) + '" y2="' + y(s.start_equity) + '" stroke="#c9cdc6" stroke-dasharray="3 3"/>' +
    '<polyline fill="none" stroke="' + col + '" stroke-width="2" points="' + line + '" vector-effect="non-scaling-stroke"/>';
  $('c0').textContent = 'AWAL ' + idr(s.start_equity);
  $('c1').textContent = 'KINI ' + idr(s.equity);
  $('wl').textContent = s.stats.wins + ' M / ' + s.stats.losses + ' K';

  // log
  $('lc').textContent = s.log_count + ' baris';
  $('log').innerHTML = s.log.map((l) =>
    '<div class="row"><span style="color:var(--mute)">' + tm(l.ts) + '</span>' +
    '<span class="a" style="color:' + (COLORS[l.agent] || 'var(--ink)') + '">' + esc(l.action) + '</span>' +
    '<span><b>$' + esc(sym(l.pair)) + '</b> <span style="color:var(--mute);font-size:10px">' + esc(l.agent) + '</span><em>alasan: ' + esc(l.reason) + '</em></span></div>'
  ).join('');

  $('foot').textContent = 'Paper trading · uang virtual · data OKX/KuCoin/Gate · siklus tiap 5 menit · update ' + tm(Date.now());
}

function tick(){
  if (!S) return;
  const sec = Math.max(0, Math.floor((Date.now() - S.started_at) / 1000));
  const h = String(Math.floor(sec / 3600)).padStart(2, '0'), m = String(Math.floor(sec % 3600 / 60)).padStart(2, '0'), ss = String(sec % 60).padStart(2, '0');
  $('stxt').textContent = (S.running ? 'running' : 'dijeda') + ' · ' + h + ':' + m + ':' + ss;
}

async function load(){
  try {
    const r = await fetch('/api/state', {cache: 'no-store'});
    render(await r.json());
  } catch (e) {
    $('err').style.display = 'block'; $('err').textContent = 'Gagal memuat: ' + e.message;
  }
}

$('toggle').onclick = async () => { if (await post('/api/toggle')) load(); };
$('runNow').onclick = async (ev) => { ev.target.disabled = true; await post('/api/run'); ev.target.disabled = false; load(); };
$('reset').onclick = async () => { if (confirm('Reset akun paper ke modal awal? Semua trade & log dihapus.')) { if (await post('/api/reset')) load(); } };

// ---- Tab bawah (HP) ----
function show(t){
  document.querySelectorAll('[data-tab]').forEach((el) => el.classList.toggle('on', el.dataset.tab === t));
  document.querySelectorAll('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.go === t));
  document.body.className = 't-' + t;
  try { localStorage.setItem('kb_tab', t); } catch(e) {}
}
document.querySelectorAll('#nav button').forEach((b) => b.onclick = () => { show(b.dataset.go); scrollTo(0, 0); });
let startTab = 'home'; try { startTab = localStorage.getItem('kb_tab') || 'home'; } catch(e) {}
show(startTab);

// ---- Pasang sebagai aplikasi ----
let deferred = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; $('install').style.display = 'block'; });
$('install').onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('install').style.display = 'none'; };
addEventListener('appinstalled', () => { $('install').style.display = 'none'; });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});

load();
setInterval(load, 15000);
setInterval(tick, 1000);
</script>
</body>
</html>`;
