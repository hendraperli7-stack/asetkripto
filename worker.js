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

// ===================== DASHBOARD =====================
const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Bot Kripto Brain</title>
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
</style>
</head>
<body>
<div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>asetkripto · paper trading · enam agen · log dulu</span></div>

<div class="card" id="hdr">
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
</div>

<div class="grid">
  <div class="card">
    <div class="sec"><span>AGEN</span><span>6 online</span></div>
    <div id="agents"></div>
  </div>

  <div>
    <div class="card">
      <div class="sec"><span>LIVE FLOW · SCAN → CHECK → SIZE → EXEC → LOG</span><span id="age"></span></div>
      <div class="flow" id="flow"></div>
      <div class="pipe">
        <div><small>⚠ DIFILTER</small><b id="pf">–</b><small id="pf2"></small></div>
        <div><small>◆ SIZER</small><b id="ps">–</b><small id="ps2"></small></div>
        <div><small>✎ LOGGER</small><b id="pl2">–</b><small>tiap baris ada alasan</small></div>
        <div><small>● EKUITAS</small><b id="pe">–</b><small>sejak mulai</small></div>
      </div>
    </div>

    <div class="card" style="margin-top:12px">
      <div class="sec"><span>TRADE · ENTRY vs EXIT</span><span id="opn"></span></div>
      <div id="trades"></div>
    </div>

    <div class="card" style="margin-top:12px">
      <div class="sec"><span>HASIL · AWAL vs SEKARANG</span><span id="wl"></span></div>
      <svg id="curve" viewBox="0 0 300 90" preserveAspectRatio="none"></svg>
      <div class="sec" style="margin-top:6px"><span id="c0"></span><span id="c1"></span></div>
    </div>

    <div class="card" style="margin-top:12px">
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
      '<p style="color:var(--ink)">' + esc(d) + '</p><p class="rule">' + esc(r) + '</p><p class="now">' + esc(now) + '</p></div></div>';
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

load();
setInterval(load, 15000);
setInterval(tick, 1000);
</script>
</body>
</html>`;
