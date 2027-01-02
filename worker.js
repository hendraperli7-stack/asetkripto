
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var CFG = {
  MIN_VOL_IDR: 2e9,
  // Scanner: batas volume Indodax (tidak dipakai lagi; sumber global memakai Rp5 miliar)
  TOP_N: 25,
  TOP_MOVERS: 10,
  // + 10 koin dengan kenaikan 24 jam terbesar (likuiditas >= Rp5 miliar)
  // Scanner: pantau 25 koin paling likuid
  SPIKE_MULT: 2,
  // Scanner: volume 1 jam terakhir >= 2x rata-rata per jam
  MIN_CHG15: 0.01,
  // Scanner: harga naik >= 1% dalam 15 menit (v2: dari 0,4% -> sinyal <1% hanya menang 15%)
  MAX_MULT: 5,
  // Scanner v2: volume > 5x rata-rata = pucuk pompa, diabaikan (akurasi 20%)
  MIN_RNG4H: 0.025,
  // Scanner v2: rentang harga 4 jam >= 2,5% (koin terlalu tenang tidak sanggup kena TP +3%; BTC/ETH/SOL dkk 0 dari 13)
  SIG_VER: 4,
  DEWAN_MIN: 3,
  // v5 (aturan HOLD): beli hanya jika total suara agen >= 3 (mode belajar sebelumnya 1)
  // MODE BELAJAR (uang virtual): beli jika total suara agen >= 1 (sebelumnya 3)
  DEWAN_FULL: 5,
  // suara >= 5 = ukuran penuh, 3-4 = 70%
  DEWAN_EXIT: 4,
  // Dewan AI: jual lebih awal jika suara bahaya >= 4 (posisi minimal 15 menit)
  // v3: aturan akurasi tingkat tinggi
  PART_TP: 0,
  // v4: jual separuh DIMATIKAN (0). Posisi dijual utuh di TP +3% atau trailing. (v3: separuh di +1,5%)
  PART_FRAC: 0.5,
  SL_MIN: 0.015,
  SL_MAX: 0.015,
  SL_RNG: 0.4,
  // v4: SL tetap 1,5% untuk semua koin (v3: 1,5%-2,5% sesuai gerak koin)
  LEARN_N: 30,
  // v4: "Belajar dari akurasi" hanya menilai 30 sinyal terakhir per label
  // Versi aturan sinyal: statistik akurasi dihitung ulang dari versi ini
  MAX_SPREAD: 5e-3,
  BOT_MAX_SPREAD: 3e-3,
  // filter no.1 (21 Des 2026, data 92 sinyal): bot utama hanya beli bila spread <= 0,3% (spread > 0,3% hanya menang 12%)
  // Rug Check: spread bid/ask maks 0,5%
  MAX_CHG24: 0.1,
  // v5: tolak koin yang sudah naik > 10% dalam 24 jam (sebelumnya 20%)
  MAX_CHG1H: 0.03,
  // v6 FILTER AKURASI (dari 294 sinyal selesai): beli hanya bila volume 2-3x dan naik 1-2% dlm 15 menit.
  // Hasil data: lolos filter menang 58,7% (n=92) vs semua sinyal 44,9%; volume 3-5x hanya 36%, naik >2%/15m hanya 41-45%.
  AKURASI_MAX_MULT: 3,
  AKURASI_MAX_CHG15: 0.02,
  // v5: tolak koin yang sudah naik > 3% dalam 1 jam (anti kejar pucuk)
  BTC_WAJIB_NAIK: true,
  // v5 (aturan HOLD): bot utama hanya beli saat BTC harian di atas SMA20
  MIN_VOL_BURSA: 1e10,
  // v5: volume 24 jam minimal Rp10 miliar di OKX/KuCoin/Gate (sebelumnya Rp5 miliar)
  // Rug Check: tolak kalau sudah naik > 20% dalam 24 jam (kejar pucuk)
  MAX_OPEN: 3,
  // Rug Check: maks 3 posisi terbuka bersamaan
  COOLDOWN_MS: 60 * 6e4,
  // Rug Check: jeda 60 menit setelah exit di koin yang sama
  BLOCK_MUTE_MS: 60 * 6e4,
  // Rug Check: koin yang baru diblokir tidak dicek & dicatat ulang selama 60 menit
  RISK_PCT: 0.25,
  // Sizer: 25% dari ekuitas per posisi
  MIN_ORDER: 1e5,
  // Sizer: minimal order Rp100rb
  SLIP_CAP: 0.02,
  // Executor: batalkan kalau slippage > 2%
  FEE: 3e-3,
  // Executor: asumsi fee 0,3% per sisi
  TP: 0.03,
  // Exit: take profit +3%
  SL: 0.015,
  // Exit: stop loss -1,5%
  TRAIL_START: 0.02,
  // v5: trailing aktif setelah +2% (sebelumnya +1,5%, bisa keluar rugi setelah fee)
  // Exit: trailing aktif setelah untung +1,5%
  TRAIL_GAP: 7e-3,
  // v5: keluar kalau turun 0,7% dari puncak -> untung kotor minimal ~1,3%
  // Exit: keluar kalau turun 1% dari puncak
  MAX_HOLD_MS: 12 * 36e5,
  // Exit: maks tahan 12 jam
  SIG_MIN_N: 30,
  // Akurasi: minimal 30 sinyal selesai per kelompok sebelum angkanya dipercaya
  MIN_SCORE: 70,
  // v5: hanya sinyal skor >= 70 (sebelumnya 40)
  // Skor: bot hanya membeli sinyal dengan skor >= 50 (dari 100)
  BTC_DROP_1H: -0.01,
  BTC_DROP_15M: -6e-3,
  // Filter pasar: jangan beli kalau BTC turun >= 1% dlm 1 jam atau >= 0,6% dlm 15 menit
  TREN_TARGET: 0.02,
  TREN_MIN_P: 0.4,
  TREN_NULL_OK: true,
  // MODE BELAJAR: saat BTC harian turun, koin tetap boleh dibeli bila peluangnya >= 40% atau belum ada datanya (ukuran setengah)
  TREN_SIZE: 0.5,
  // BTC harian turun: tetap boleh beli kalau peluang koin naik >= 2% (dari 10 sinyal lama paling mirip) >= 60%, ukuran setengah
  DAILY_LOSS: -0.03,
  // Rem harian: berhenti beli kalau ekuitas turun 3% sejak awal hari
  STREAK_N: 3,
  STREAK_PAUSE_MS: 2 * 36e5
  // Istirahat 2 jam setelah 3 kali rugi berturut-turut
  // Akurasi: minimal 30 sinyal selesai per kelompok sebelum angkanya dipercaya
  // Exit: maks tahan 12 jam
};
var pct = /* @__PURE__ */ __name((x, d = 2) => (x >= 0 ? "+" : "") + (x * 100).toFixed(d) + "%", "pct");
var idr = /* @__PURE__ */ __name((x) => "Rp" + Math.round(x).toLocaleString("id-ID"), "idr");
var idrShort = /* @__PURE__ */ __name((x) => {
  if (x >= 1e12) return "Rp" + (x / 1e12).toFixed(1) + "T";
  if (x >= 1e9) return "Rp" + (x / 1e9).toFixed(1) + "M";
  if (x >= 1e6) return "Rp" + (x / 1e6).toFixed(1) + "jt";
  return idr(x);
}, "idrShort");
var price = /* @__PURE__ */ __name((x) => x >= 1 ? "Rp" + x.toLocaleString("id-ID", { maximumFractionDigits: x < 100 ? 4 : 0 }) : "Rp" + x.toPrecision(4), "price");
var sym = (pair) => String(pair || "").replace("_idr", "").toUpperCase();
var json = /* @__PURE__ */ __name((data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
}), "json");
async function getCfg(db) {
  const { results } = await db.prepare("SELECT k, v FROM config").all();
  const o = {};
  for (const r of results) o[r.k] = r.v;
  return o;
}
__name(getCfg, "getCfg");
function cfgStmt(db, k, v) {
  return db.prepare("INSERT INTO config (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(k, String(v));
}
__name(cfgStmt, "cfgStmt");
const tunggu = (ms) => new Promise((ok) => setTimeout(ok, ms));
// Kurs USD -> IDR. Kalau gagal diambil, pakai kurs terakhir yang tersimpan, JANGAN angka tebakan:
// kurs yang meleset membuat semua harga tampak anjlok dan memicu stop loss palsu.
async function ambilKurs(db) {
  const simpan = db ? await db.prepare("SELECT v FROM config WHERE k = 'kurs_usd'").first().catch(() => null) : null;
  const lama = simpan && +simpan.v > 0 ? +simpan.v : null;
  try {
    const fx = await (await fetch("https://open.er-api.com/v6/latest/USD")).json();
    const baru = fx && fx.rates ? +fx.rates.IDR : 0;
    if (baru > 0) {
      if (db && baru !== lama) await cfgStmt(db, "kurs_usd", baru).run().catch(() => null);
      return baru;
    }
  } catch (e) {
  }
  if (lama) return lama;
  throw new Error("kurs dolar belum bisa diambil");
}
__name(ambilKurs, "ambilKurs");
// Nama sama belum tentu koin yang sama (mis. EDGE di OKX Rp3.500, di Gate Rp1.100).
// Kalau harga antar bursa beda > 15%, koin itu dikunci ke satu bursa saja (OKX, lalu Gate, lalu KuCoin) dan daftarnya disimpan,
// supaya saat bursa itu gagal, harga koin lain tidak terpakai dan memicu stop loss palsu.
async function pisahkanKoinKembar(db, byEx) {
  const urut = ["OKX", "Gate", "KuCoin"];
  let kunci = {};
  if (db) try { const x = await db.prepare("SELECT v FROM config WHERE k = 'koin_kembar'").first(); kunci = x ? JSON.parse(x.v) || {} : {}; } catch (e) {}
  let baru = false;
  const ada = urut.filter((n) => byEx[n]);
  for (let i = 0; i < ada.length; i++) for (const [pair, a] of Object.entries(byEx[ada[i]])) {
    if (kunci[pair]) continue;
    for (const n of ada.slice(i + 1)) {
      const b = byEx[n][pair];
      if (b && Math.abs(b.last / a.last - 1) > 0.15) { kunci[pair] = ada[i]; baru = true; break; }
    }
  }
  if (baru && db) await cfgStmt(db, "koin_kembar", JSON.stringify(kunci)).run().catch(() => null);
  for (const [pair, n] of Object.entries(kunci)) for (const m of ada) if (m !== n) delete byEx[m][pair];
}
__name(pisahkanKoinKembar, "pisahkanKoinKembar");
// Token yang sama dengan kode berbeda: XANT di OKX = ANTX di Gate & KuCoin (token saham Anthropic, xStock)
var KODE_LAIN = { XANT: "ANTX" };
var kodeBursa = (k) => KODE_LAIN[String(k).toUpperCase()] || k;
var KODE_ASLI = Object.fromEntries(Object.entries(KODE_LAIN).map(([a, b]) => [b, a]));
async function fetchGlobalTickers(db, sabar) {
  const rate = await ambilKurs(db);
  const H = { headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" } };
  const sources = [
    ["OKX", "https://www.okx.com/api/v5/market/tickers?instType=SPOT", (j) => (j.data || []).map((t) => ({
      s: t.instId,
      last: +t.last,
      bid: +t.bidPx,
      ask: +t.askPx,
      vol: +t.volCcy24h,
      open: +t.open24h,
      low: +t.low24h
    }))],
    ["KuCoin", "https://api.kucoin.com/api/v1/market/allTickers", (j) => (j.data && j.data.ticker || []).map((t) => ({
      s: t.symbol,
      last: +t.last,
      bid: +t.buy,
      ask: +t.sell,
      vol: +t.volValue,
      open: +t.last / (1 + +t.changeRate),
      low: +t.low
    }))],
    ["Gate", "https://api.gateio.ws/api/v4/spot/tickers", (j) => (Array.isArray(j) ? j : []).map((t) => ({
      s: String(t.currency_pair).replace("_", "-"),
      last: +t.last,
      bid: +t.highest_bid,
      ask: +t.lowest_ask,
      vol: +t.quote_volume,
      open: +t.last / (1 + +t.change_percentage / 100),
      low: +t.low_24h
    }))]
  ];
  const skip = /^(USDC|FDUSD|TUSD|USDP|DAI|BUSD|EUR|TRY|BRL|AEUR|USD1|PYUSD|USDE)-USDT$|(UP|DOWN|BULL|BEAR|3L|3S|5L|5S)-USDT$/;
  const gagal = {};
  const byEx = {};
  const coba = (daftar) => Promise.all(daftar.map(async ([name, url, norm]) => {
    try {
      const r = await fetch(url, H);
      if (!r.ok) {
        gagal[name] = String(r.status);
        if (r.body) await r.body.cancel().catch(() => null);
        return;
      }
      const out = {};
      for (const t of norm(await r.json())) {
        if (!t.s || !t.s.endsWith("-USDT") || skip.test(t.s)) continue;
        if (!(t.last > 0 && t.bid > 0 && t.ask > 0)) continue;
        const kd = t.s.slice(0, -5), pair = (name !== "OKX" && KODE_ASLI[kd] || kd).toLowerCase() + "_idr";
        out[pair] = { pair, last: t.last * rate, bid: t.bid * rate, ask: t.ask * rate, vol: t.vol * rate, p24: (t.open > 0 ? t.open : t.last) * rate, low: t.low > 0 ? t.low * rate : null };
      }
      if (Object.keys(out).length > 30) { byEx[name] = out; delete gagal[name]; }
      else gagal[name] = "data kosong";
    } catch (e) {
      gagal[name] = e.message;
    }
  }));
  // Bursa sering membalas 429 karena alamat IP Cloudflare dipakai bersama. Jadi dicoba lagi setelah jeda, tidak langsung menyerah.
  await coba(sources);
  const jeda = sabar ? [2e3, 6e3, 15e3] : [1e3, 2500];
  for (let i = 0; i < jeda.length; i++) {
    const ada = Object.keys(byEx).length > 0;
    // sudah ada harga: siklus otomatis mencoba sekali lagi bursa yang gagal, permintaan dari tombol langsung lanjut
    if (ada && (!sabar || i > 0 || !gagal.OKX)) break;
    await tunggu(jeda[i] + Math.random() * 500);
    await coba(sources.filter(([n]) => !byEx[n] && n !== "KuCoin"));
  }
  await pisahkanKoinKembar(db, byEx);
  const errs = Object.entries(gagal).map(([n, x]) => n + " " + x);
  const ex = ["OKX", "KuCoin", "Gate"].find((n) => byEx[n]);
  if (!ex) throw new Error((Object.values(gagal).every((x) => x === "429") ? "bursa sedang membatasi permintaan harga" : "harga dari semua bursa gagal diambil") + " (" + errs.join(", ") + ")");
  // gabungkan: koin yang ada di beberapa bursa memakai harga dari bursa yang PALING RAMAI (volume 24 jam terbesar).
  // Sebelumnya bursa utama selalu menang: saat OKX dibatasi, harga KuCoin yang sepi & tertinggal ikut dipakai
  // (mis. XANT/ANTX di KuCoin $153 padahal OKX & Gate $157,6) -> nilai posisi & hasil tampak rugi palsu.
  // Koin yang dikunci ke satu bursa (pisahkanKoinKembar) sudah dihapus dari bursa lain, jadi tidak tertukar.
  const merged = {};
  for (const name of [ex, ...["OKX", "Gate", "KuCoin"].filter((n) => n !== ex)]) {
    for (const [pair, t] of Object.entries(byEx[name] || {})) {
      const lama = merged[pair];
      // bursa lain baru menggantikan bila volumenya jauh lebih besar (2x), supaya sumber tidak bolak-balik tiap siklus
      if (!lama || (t.vol > 0 && t.vol > 2 * (lama.vol || 0))) merged[pair] = { ...t, ex: name };
    }
  }
  return { tickers: merged, primary: byEx[ex], ex, byEx, errs };
}
__name(fetchGlobalTickers, "fetchGlobalTickers");
// Harga hanya dari OKX -> KuCoin -> Gate (Indodax tidak dipakai lagi untuk harga)
async function fetchTickers(db, sabar = false) {
  const g = await fetchGlobalTickers(db, sabar);
  return { tickers: g.tickers, src: "GLOBAL", note: "", ex: g.ex, byEx: g.byEx };
}
__name(fetchTickers, "fetchTickers");
// ===================== KAS: selalu dihitung dari riwayat trade (satu sumber kebenaran) =====================
// kas = modal awal + PnL trade yang sudah tutup + (hasil jual separuh - modal) posisi yang masih terbuka
// kas trader 1J/1H/1M (mtf_pos) dan Sistem HOLD (hold_pos) ikut dihitung: modal bersama
var HOLD_TABLE = "CREATE TABLE IF NOT EXISTS hold_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, pair TEXT, status TEXT, plan TEXT, buys TEXT, sells TEXT, qty REAL, cost REAL, proceeds REAL DEFAULT 0, sl REAL, peak REAL, opened_at INTEGER, closed_at INTEGER, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
var SQL_HOLD_KAS = "COALESCE((SELECT SUM(COALESCE(proceeds, 0) - COALESCE(cost, 0)) FROM hold_pos), 0)";
var BB_TABLE = "CREATE TABLE IF NOT EXISTS bb_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, tf TEXT, pair TEXT, status TEXT, det TEXT, plan TEXT, buys TEXT, sells TEXT, qty REAL, cost REAL, proceeds REAL DEFAULT 0, sl REAL, peak REAL, opened_at INTEGER, closed_at INTEGER, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
var SQL_BB_KAS = "COALESCE((SELECT SUM(COALESCE(proceeds, 0) - COALESCE(cost, 0)) FROM bb_pos), 0)";
var SQL_BB_OPEN = "SELECT pair, qty, CASE WHEN qty > 0 THEN cost / qty ELSE 0 END AS entry FROM bb_pos WHERE status = 'OPEN'";
var SAHAM_TABLE = "CREATE TABLE IF NOT EXISTS saham_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, pasar TEXT, pair TEXT, status TEXT, entry REAL, qty REAL, cost REAL, tp REAL, sl REAL, peak REAL, last REAL, alasan TEXT, opened_at INTEGER, closed_at INTEGER, exit REAL, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
var SQL_SAHAM_KAS = "COALESCE((SELECT SUM(CASE WHEN status = 'CLOSED' THEN pnl ELSE -cost END) FROM saham_pos), 0)";
// saham tidak ada di harga kripto: nilai = lembar x harga terakhir (kolom last)
var SQL_SAHAM_OPEN = "SELECT pair, qty, COALESCE(last, entry) AS entry FROM saham_pos WHERE status = 'OPEN'";
// HOLD SAHAM (AS + Indonesia): beli bertahap di support, jual bertahap di resistance
var HSAHAM_TABLE = "CREATE TABLE IF NOT EXISTS hsaham_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, pasar TEXT, pair TEXT, status TEXT, plan TEXT, buys TEXT, sells TEXT, qty REAL, cost REAL, proceeds REAL DEFAULT 0, sl REAL, peak REAL, last REAL, opened_at INTEGER, closed_at INTEGER, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
var SQL_HSAHAM_KAS = "COALESCE((SELECT SUM(COALESCE(proceeds, 0) - COALESCE(cost, 0)) FROM hsaham_pos), 0)";
var SQL_HSAHAM_OPEN = "SELECT pair, qty, last AS entry FROM hsaham_pos WHERE status = 'OPEN'";
var MACD_TABLE = "CREATE TABLE IF NOT EXISTS macd_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, tf TEXT, pair TEXT, status TEXT, entry REAL, qty REAL, cost REAL, sl REAL, peak REAL, last REAL, alasan TEXT, opened_at INTEGER, closed_at INTEGER, exit REAL, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
var SQL_MACD_KAS = "COALESCE((SELECT SUM(CASE WHEN status = 'CLOSED' THEN pnl ELSE -cost END) FROM macd_pos), 0)";
var AIS_TABLE = "CREATE TABLE IF NOT EXISTS ais_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, pair TEXT, status TEXT, skor INTEGER, label TEXT, komponen TEXT, entry REAL, qty REAL, qty0 REAL, cost REAL, proceeds REAL DEFAULT 0, stage INTEGER DEFAULT 0, sl REAL, peak REAL, alasan TEXT, sells TEXT, opened_at INTEGER, closed_at INTEGER, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
var SQL_AIS_KAS = "COALESCE((SELECT SUM(COALESCE(proceeds, 0) - COALESCE(cost, 0)) FROM ais_pos), 0)";
var SQL_AIS_OPEN = "SELECT pair, qty, entry FROM ais_pos WHERE status = 'OPEN'";
var PAUS_TABLE = "CREATE TABLE IF NOT EXISTS paus_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, pair TEXT, status TEXT, entry REAL, qty REAL, cost REAL, tp REAL, sl REAL, peak REAL, alasan TEXT, opened_at INTEGER, closed_at INTEGER, exit REAL, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
var SQL_PAUS_KAS = "COALESCE((SELECT SUM(CASE WHEN status = 'CLOSED' THEN pnl ELSE -cost END) FROM paus_pos), 0)";
// posisi HOLD terbuka: harga cadangan = modal rata-rata
var SQL_HOLD_OPEN = "SELECT pair, qty, CASE WHEN qty > 0 THEN cost / qty ELSE 0 END AS entry FROM hold_pos WHERE status = 'OPEN'";
var SQL_MTF_KAS = "COALESCE((SELECT SUM(CASE WHEN status = 'CLOSED' THEN pnl ELSE -cost END) FROM mtf_pos), 0)";
var MTF_TABLE = "CREATE TABLE IF NOT EXISTS mtf_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, tf TEXT, pair TEXT, status TEXT, skor INTEGER, entry REAL, qty REAL, cost REAL, tp REAL, sl REAL, peak REAL, alasan TEXT, opened_at INTEGER, closed_at INTEGER, exit REAL, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
// XANT DIP: posisi beli manual + tambahan otomatis saat turun 3% (lihat xdipBeli / xdipCycle)
var XDIP_TABLE = "CREATE TABLE IF NOT EXISTS xdip_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, pair TEXT, status TEXT, buys TEXT, qty REAL, cost REAL, proceeds REAL DEFAULT 0, opened_at INTEGER, closed_at INTEGER, pnl REAL, pnl_pct REAL, exit_reason TEXT)";
// Sisa saldo khusus XANT yang belum dibelikan (budget + hasil jual XANT - modal XANT terbuka). Hanya aktif setelah setoran XANT.
var SQL_XDIP_CADANGAN = "(CASE WHEN EXISTS (SELECT 1 FROM config WHERE k = 'xdip_reserve') THEN MAX(0, 10000000 + COALESCE((SELECT SUM(proceeds - cost) FROM xdip_pos WHERE status = 'CLOSED'), 0) - COALESCE((SELECT SUM(cost) FROM xdip_pos WHERE status = 'OPEN'), 0)) ELSE 0 END)";
var SQL_XDIP_KAS = "COALESCE((SELECT SUM(COALESCE(proceeds, 0) - COALESCE(cost, 0)) FROM xdip_pos), 0)";
var SQL_KAS = "(SELECT COALESCE((SELECT CAST(v AS REAL) FROM config WHERE k = 'start_equity'), 10000000) + COALESCE(SUM(CASE WHEN status = 'CLOSED' THEN pnl ELSE COALESCE(part_proceeds, 0) - cost END), 0) + " + SQL_MTF_KAS + " + " + SQL_HOLD_KAS + " + " + SQL_BB_KAS + " + " + SQL_SAHAM_KAS + " + " + SQL_MACD_KAS + " + " + SQL_AIS_KAS + " + " + SQL_PAUS_KAS + " + " + SQL_HSAHAM_KAS + " + " + SQL_XDIP_KAS + " FROM trades)";
// kas yang boleh dipakai robot lain = kas bersama dikurangi cadangan XANT
async function hitungKas(db) {
  return (await db.prepare("SELECT " + SQL_KAS + " - " + SQL_XDIP_CADANGAN + " AS kas").first()).kas;
}
async function hitungKasMentah(db) {
  return (await db.prepare("SELECT " + SQL_KAS + " AS kas").first()).kas;
}
__name(hitungKas, "hitungKas");
function simpanKas(db) {
  return db.prepare("INSERT INTO config (k, v) SELECT 'cash', CAST(" + SQL_KAS + " AS TEXT) WHERE true ON CONFLICT(k) DO UPDATE SET v = excluded.v");
}
__name(simpanKas, "simpanKas");
// Perbaikan sekali jalan (15 Des 2026): buang uang palsu dari grafik saldo & patokan rem harian.
// Penyebab lama: hasil jual separuh masuk kas dua kali, dan 1 beli manual (ICNT, id 57) tidak memotong kas.
async function perbaikiKasLama(db) {
  if (await db.prepare("SELECT 1 AS x FROM config WHERE k = 'fix_kas_1'").first()) return;
  const palsu = (w) => `(COALESCE((SELECT SUM(t.part_proceeds) FROM trades t WHERE t.status = 'CLOSED' AND t.part = 1 AND t.exit_reason != 'dijual manual oleh Anda' AND t.closed_at <= ${w}), 0) + COALESCE((SELECT t.cost FROM trades t WHERE t.id = 57 AND t.pair = 'icnt_idr' AND t.opened_at <= ${w}), 0))`;
  const belum = "NOT EXISTS (SELECT 1 FROM config c WHERE c.k = 'fix_kas_1')";
  const hari = await db.prepare("SELECT v FROM config WHERE k = 'day_key'").first();
  const awalHari = hari && hari.v ? Date.parse(hari.v + "T00:00:00Z") - 7 * 36e5 : 0;
  await db.batch([
    db.prepare(`UPDATE equity SET equity = equity - ${palsu("equity.ts")} WHERE ${belum}`),
    db.prepare(`UPDATE config SET v = CAST(CAST(v AS REAL) - ${palsu(String(awalHari || 0))} AS TEXT) WHERE k = 'day_eq' AND ${belum}`),
    simpanKas(db),
    db.prepare(`INSERT INTO log (ts, agent, action, pair, reason) SELECT ?, 'LOGGER', 'FIX', '-', 'kas dikoreksi: dihitung ulang dari riwayat trade' WHERE ${belum}`).bind(Date.now()),
    db.prepare("INSERT INTO config (k, v) VALUES ('fix_kas_1', '1') ON CONFLICT(k) DO NOTHING")
  ]);
}
__name(perbaikiKasLama, "perbaikiKasLama");
// Tambah saldo virtual, sekali jalan per kunci. Grafik saldo & patokan rem harian ikut digeser,
// supaya setoran tidak terbaca sebagai untung dan rem rugi harian tetap bekerja.
var SETORAN = [["setor_20261229_2m", 2e9], ["setor_20261230_10m", 1e10], ["setor_20261230_xant", 7776e6, "xant"]];
async function setorModal(db) {
  for (const [k, n, cadangan] of SETORAN) {
    if (await db.prepare("SELECT 1 AS x FROM config WHERE k = ?").bind(k).first()) continue;
    const belum = "NOT EXISTS (SELECT 1 FROM config c WHERE c.k = '" + k + "')";
    await db.batch([
      db.prepare("INSERT INTO config (k, v) SELECT 'start_equity', '10000000' WHERE " + belum + " ON CONFLICT(k) DO NOTHING"),
      db.prepare("UPDATE config SET v = CAST(CAST(v AS REAL) + " + n + " AS TEXT) WHERE k = 'start_equity' AND " + belum),
      db.prepare("UPDATE config SET v = CAST(CAST(v AS REAL) + " + n + " AS TEXT) WHERE k = 'day_eq' AND CAST(v AS REAL) > 0 AND " + belum),
      db.prepare("UPDATE equity SET equity = equity + " + n + " WHERE " + belum),
      simpanKas(db),
      db.prepare("INSERT INTO log (ts, agent, action, pair, reason) SELECT ?, 'LOGGER', 'MANUAL', '-', ? WHERE " + belum).bind(Date.now(), "saldo virtual ditambah " + idr(n) + " atas permintaan pemilik"),
      db.prepare("INSERT INTO config (k, v) VALUES (?, '1') ON CONFLICT(k) DO NOTHING").bind(k),
      ...(cadangan ? [db.prepare("INSERT INTO config (k, v) VALUES ('xdip_reserve', '1') ON CONFLICT(k) DO NOTHING")] : [])
    ]);
  }
}
var TAHAN_TABEL = ["trades", "mtf_pos", "bb_pos", "ais_pos", "paus_pos", "saham_pos", "macd_pos"];
var schemaReady = false;
async function ensureSchema(db) {
  if (schemaReady) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS signals (id INTEGER PRIMARY KEY AUTOINCREMENT, pair TEXT, ts INTEGER, entry REAL, mult REAL, chg15 REAL, chg1h REAL, chg24 REAL, spread REAL, grp TEXT, rug INTEGER, taken INTEGER DEFAULT 0, status TEXT DEFAULT 'PENDING', max_gain REAL DEFAULT 0, max_dd REAL DEFAULT 0, ret1h REAL, ret4h REAL, ret REAL, resolved_at INTEGER)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_signals_status ON signals (status, ts)"),
    // riwayat harga: 1 baris per siklus (dulu ~100 baris per siklus di snap2, menghabiskan jatah baca harian D1)
    db.prepare("CREATE TABLE IF NOT EXISTS snap3 (ts INTEGER PRIMARY KEY, d TEXT)"),
    db.prepare(MTF_TABLE),
    db.prepare(HOLD_TABLE),
    db.prepare(BB_TABLE),
    db.prepare(SAHAM_TABLE),
    db.prepare(HSAHAM_TABLE),
    db.prepare(MACD_TABLE),
    db.prepare(AIS_TABLE),
    db.prepare(PAUS_TABLE),
    db.prepare(XDIP_TABLE)
  ]);
  try { await db.prepare("ALTER TABLE macd_pos ADD COLUMN last REAL").run(); } catch (e) {}
  // tahan = 1: ditahan pemilik, robot tidak boleh menjual
  try {
    const kurang = (await db.prepare("SELECT m.name FROM sqlite_master m WHERE m.type = 'table' AND m.name IN ('" + TAHAN_TABEL.join("', '") + "') AND NOT EXISTS (SELECT 1 FROM pragma_table_info(m.name) c WHERE c.name = 'tahan')").all()).results;
    if (kurang.length) await db.batch(kurang.map((t) => db.prepare("ALTER TABLE " + t.name + " ADD COLUMN tahan INTEGER")));
  } catch (e) {}
  try { await db.prepare("ALTER TABLE signals ADD COLUMN src TEXT").run(); } catch (e) {}
  try { await db.prepare("DELETE FROM snapshots").run(); } catch (e) {}
  try { await db.prepare("ALTER TABLE signals ADD COLUMN score INTEGER").run(); } catch (e) {}
  try { await db.prepare("ALTER TABLE signals ADD COLUMN ver INTEGER").run(); } catch (e) {}
  for (const q of ["ALTER TABLE signals ADD COLUMN sl REAL", "ALTER TABLE signals ADD COLUMN btc_ok INTEGER", "ALTER TABLE signals ADD COLUMN buy_ratio REAL", "ALTER TABLE signals ADD COLUMN pred REAL", "ALTER TABLE signals ADD COLUMN vote INTEGER", "ALTER TABLE trades ADD COLUMN part INTEGER DEFAULT 0", "ALTER TABLE trades ADD COLUMN part_proceeds REAL DEFAULT 0", "ALTER TABLE trades ADD COLUMN sl_pct REAL"]) {
    try { await db.prepare(q).run(); } catch (e) {}
  }
  try { await db.prepare("ALTER TABLE signals ADD COLUMN lbl TEXT").run(); } catch (e) {}
  await perbaikiKasLama(db);
  await setorModal(db);
  schemaReady = true;
}
__name(ensureSchema, "ensureSchema");
var clamp01 = (x) => Math.max(0, Math.min(1, x));
function scoreSignal(c, btc1h) {
  // v2: tidak lagi memberi nilai tertinggi untuk lonjakan paling ekstrem (itu sering pucuk)
  let s = 0;
  const m = c.mult || 0;
  s += m < 2 ? 0 : m <= 3.5 ? 20 : m <= 5 ? 20 - (m - 3.5) / 1.5 * 8 : 4;
  const c15 = c.chg15 || 0;
  s += c15 < 5e-3 ? 0 : c15 <= 0.015 ? (c15 - 5e-3) / 0.01 * 25 : c15 <= 0.03 ? 25 : 12;
  s += clamp01((c.chg1h || 0) / 0.03) * 15;
  s += c.rng4h == null ? 5 : clamp01((c.rng4h - 0.02) / 0.03) * 20;
  s += c.chg4h == null ? 2 : clamp01(c.chg4h / 0.05) * 5;
  s += btc1h == null ? 10 : clamp01((btc1h + 0.01) / 0.015) * 15;
  // v3.1: potong skor kalau koin sudah naik > 15% dlm 24 jam (rawan pucuk); maks -50 poin di +30%
  s -= clamp01(((c.chg24 || 0) - 0.15) / 0.15) * 50;
  return Math.round(Math.max(0, Math.min(100, s)));
}
// Belajar dari akurasi: nilai 30 sinyal TERAKHIR per label. Selama versi aturan baru belum punya 30 sinyal,
// putusan blokir versi sebelumnya tetap berlaku (ganti versi tidak otomatis membuka blokir).
async function hitungBelajar(db) {
  const baca = async (syarat) => {
    const out = {};
    for (const r of (await db.prepare(`SELECT lbl, COUNT(*) AS n, SUM(CASE WHEN status = 'WIN' THEN 1 ELSE 0 END) AS w, AVG(ret) AS r FROM (SELECT lbl, status, ret, ROW_NUMBER() OVER (PARTITION BY lbl ORDER BY resolved_at DESC, id DESC) AS rn FROM signals WHERE status != 'PENDING' AND rug = 1 AND lbl IS NOT NULL AND ${syarat}) WHERE rn <= ${CFG.LEARN_N} GROUP BY lbl`).all()).results)
      out[r.lbl] = { n: r.n, acc: r.n ? r.w / r.n : 0, exp: r.r - 2 * CFG.FEE };
    return out;
  };
  const baru = await baca(`COALESCE(ver, 1) = ${CFG.SIG_VER}`), lama = await baca(`COALESCE(ver, 1) = ${CFG.SIG_VER - 1}`);
  const learn = {};
  for (const lbl of new Set([...Object.keys(baru), ...Object.keys(lama)])) {
    const x = baru[lbl] || { n: 0, acc: 0, exp: 0 }, y = lama[lbl];
    const cukup = x.n >= CFG.SIG_MIN_N;
    const warisan = !cukup && !!y && y.n >= CFG.SIG_MIN_N && y.exp < 0;
    learn[lbl] = { ...x, blocked: cukup ? x.exp < 0 : warisan, warisan, lamaExp: y ? y.exp : null, lamaN: y ? y.n : 0 };
  }
  return learn;
}
__name(hitungBelajar, "hitungBelajar");
// Nilai satu sinyal uji. v4: SL / TP +3% / trailing / 12 jam, sama dengan aturan jual bot dan memakai harga nyata.
// Sinyal v3 yang masih berjalan diselesaikan dengan aturan v3 (jual separuh +1,5%).
function nilaiSinyal(g, r, age) {
  const gsl = g.sl || CFG.SL;
  if ((g.ver || 1) < 4) {
    const PT = 0.015;
    if ((g.max_gain || 0) >= PT) return { fin: 0.5 * PT + 0.5 * (r >= CFG.TP ? r : Math.max(r, 0)), status: r >= CFG.TP || r <= 0 || age >= CFG.MAX_HOLD_MS ? "WIN" : "PENDING" };
    if (r >= CFG.TP) return { fin: 0.5 * PT + 0.5 * r, status: "WIN" };
    if (r >= PT) return { fin: r, status: "PENDING" };
    return { fin: r, status: r <= -gsl ? "LOSS" : age >= CFG.MAX_HOLD_MS ? "TIMEOUT" : "PENDING" };
  }
  const puncak = Math.max(g.max_gain || 0, r);
  if (r >= CFG.TP) return { fin: r, status: "WIN" };
  if (r <= -gsl) return { fin: r, status: "LOSS" };
  if (puncak >= CFG.TRAIL_START && (1 + r) / (1 + puncak) - 1 <= -CFG.TRAIL_GAP) return { fin: r, status: r > 2 * CFG.FEE ? "WIN" : "LOSS" };
  return { fin: r, status: age >= CFG.MAX_HOLD_MS ? "TIMEOUT" : "PENDING" };
}
__name(nilaiSinyal, "nilaiSinyal");
var slFor = (c) => c && c.rng4h != null ? Math.max(CFG.SL_MIN, Math.min(CFG.SL_MAX, c.rng4h * CFG.SL_RNG)) : CFG.SL_MIN;
var scoreLabel = (s) => s >= 70 ? "KUAT" : s >= 50 ? "SEDANG" : "LEMAH";
var sigGroup = /* @__PURE__ */ __name((mult) => mult >= 10 ? "10x+" : mult >= 5 ? "5-10x" : "2-5x", "sigGroup");
// ===================== AGEN BUY RADAR: deteksi koin yang sedang banyak dibeli =====================
// Membaca transaksi terakhir di bursa: siapa yang agresif (pembeli "taker" vs penjual "taker"), dan transaksi besar (paus).
var BUY_RADAR = { MAX_COINS: 8, WHALE_USD: 1e4, WIN_MS: 15 * 6e4, BIG_USD: 2e3, HOT: 0.65, LEAN: 0.55, WEAK: 0.45, MIN_TRADES: 20, ALERT_GAP_MS: 2 * 36e5 };
// Pemberitahuan khusus: harga baru naik 1-3% DAN pembeli ramai (INFO SAJA, tidak ikut suara Dewan / tidak membeli)
var RAMAI = { MIN: 0.01, MAX: 0.03, RATIO: 0.6, MIN_TRADES: 50, MIN_USD: 5e3, MIN_MULT: 1.2, MAX_SCAN: 5, GAP_MS: 2 * 36e5 };
async function buyRadarTrades(exName, symU) {
  const H = { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } };
  if (exName === "OKX") {
    const j = await (await fetch(`https://www.okx.com/api/v5/market/trades?instId=${symU}-USDT&limit=500`, H)).json();
    return (j.data || []).map((t) => ({ ts: +t.ts, usd: +t.px * +t.sz, buy: t.side === "buy" }));
  }
  if (exName === "Gate") {
    const j = await (await fetch(`https://api.gateio.ws/api/v4/spot/trades?currency_pair=${kodeBursa(symU)}_USDT&limit=500`, H)).json();
    return (Array.isArray(j) ? j : []).map((t) => ({ ts: +t.create_time_ms, usd: +t.price * +t.amount, buy: t.side === "buy" }));
  }
  if (exName === "KuCoin") {
    const j = await (await fetch(`https://api.kucoin.com/api/v1/market/histories?symbol=${kodeBursa(symU)}-USDT`, H)).json();
    return (j.data || []).map((t) => ({ ts: Math.floor(+t.time / 1e6), usd: +t.price * +t.size, buy: t.side === "buy" }));
  }
  return [];
}
__name(buyRadarTrades, "buyRadarTrades");
async function buyRadarScan(list, byEx, now) {
  const out = {};
  await Promise.all(list.map(async (c) => {
    const symU = c.pair.replace(/_idr$/, "").toUpperCase();
    for (const exName of ["OKX", "Gate", "KuCoin"]) {
      if (!byEx || !byEx[exName] || !byEx[exName][c.pair]) continue;
      try {
        let tr = (await buyRadarTrades(exName, symU)).filter((t) => t.usd > 0 && t.ts > 0);
        if (tr.length < 5) continue;
        const recent = tr.filter((t) => now - t.ts <= BUY_RADAR.WIN_MS);
        if (recent.length >= BUY_RADAR.MIN_TRADES) tr = recent;
        let b = 0, sl = 0, bigB = 0, bigS = 0, oldest = now, wB = 0, wS = 0, wBn = 0, wSn = 0, maxT = null;
        for (const t of tr) {
          if (t.buy) b += t.usd; else sl += t.usd;
          if (t.usd >= BUY_RADAR.BIG_USD) t.buy ? bigB++ : bigS++;
          if (t.usd >= BUY_RADAR.WHALE_USD) { if (t.buy) { wB += t.usd; wBn++; } else { wS += t.usd; wSn++; } }
          if (!maxT || t.usd > maxT.usd) maxT = { usd: t.usd, buy: t.buy };
          if (t.ts < oldest) oldest = t.ts;
        }
        const ratio = b + sl > 0 ? b / (b + sl) : null;
        const lbl = ratio == null || tr.length < BUY_RADAR.MIN_TRADES ? "SEPI" : ratio >= BUY_RADAR.HOT ? "DIBORONG" : ratio >= BUY_RADAR.LEAN ? "BELI DOMINAN" : ratio <= BUY_RADAR.WEAK ? "JUAL DOMINAN" : "SEIMBANG";
        out[c.pair] = { pair: c.pair, ex: exName, ratio, n: tr.length, mins: Math.max(1, Math.round((now - oldest) / 6e4)), buyUsd: b, sellUsd: sl, bigB, bigS, lbl, mult: c.mult, chg15: c.chg15, wB, wS, wBn, wSn, maxT };
        return;
      } catch (e) {}
    }
  }));
  return out;
}
__name(buyRadarScan, "buyRadarScan");
// ===================== AGEN AI PREDICTION: peluang naik +1,5% (k-nearest neighbor dari riwayat sinyal bot sendiri) =====================
var AI_PRED = { K: 10, MIN_HIST: 15, TARGET: 0.015 };
function aiFeat(c) {
  return [Math.log(Math.max(c.mult || 1, 0.1)) / 0.5, (c.chg15 || 0) / 0.01, (c.chg1h || 0) / 0.02, Math.max(-0.3, Math.min(0.6, c.chg24 || 0)) / 0.1];
}
__name(aiFeat, "aiFeat");
function aiPredict(c, hist) {
  if (!hist || hist.length < AI_PRED.MIN_HIST || c.mult == null) return null;
  const f = aiFeat(c);
  const d = hist.map((h) => ({ h, d: Math.sqrt(h.f.reduce((a, v, i) => a + (v - f[i]) ** 2, 0)) })).sort((a, b) => a.d - b.d).slice(0, AI_PRED.K);
  let w = 0, hit = 0, ret = 0;
  for (const x of d) { const wt = 1 / (x.d + 0.3); w += wt; if (x.h.hit) hit += wt; ret += wt * x.h.ret; }
  return { p: hit / w, ret: ret / w, n: d.length, dist: d.reduce((a, x) => a + x.d, 0) / d.length };
}
__name(aiPredict, "aiPredict");
// ===================== PUMP DETECTOR: tidak ikut suara Dewan. Kandidatnya dipakai PRE-PUMP BUYER 3% (akun virtual terpisah) =====================
// Memindai sampai 150 koin teramai di Gate (satu bursa supaya riwayatnya sebanding). Riwayat disimpan 1 baris per siklus agar hemat.
var PUMP = { MAX: 150, MIN_VOL: 5e9, MAX_SPREAD: 0.01, MIN_TITIK: 12, LAMA: 4 * 36e5, TARGET: 0.03, TAMPIL: 10 };
var pumpNum = (x) => Number(x.toPrecision(7));
function pumpNilai(a) {
  const s = clamp01((a.mult - 1) / 3) * 45 + clamp01(1 + a.jarak / 0.02) * 25 + clamp01(a.chg1h / 0.02) * 15 + clamp01(a.rng / 0.05) * 15;
  // sudah naik > 20% dlm 24 jam = rawan pucuk; volume > 6x sering justru puncak keramaian
  return Math.round(Math.max(0, Math.min(100, s - clamp01((a.chg24 - 0.2) / 0.2) * 30 - (a.mult > 6 ? 15 : 0))));
}
__name(pumpNilai, "pumpNilai");
function pumpStatus(a) {
  if (a.mult >= 2 && a.jarak >= 3e-3 && a.chg1h > 5e-3) return "BREAKOUT";
  if (a.mult >= 2.5 && a.jarak >= -0.01 && a.chg1h >= 5e-3 && a.chg1h < 0.03) return "PRE-PUMP";
  if (a.mult >= 2 && Math.abs(a.chg1h) < 0.01) return "AKUMULASI";
  if (a.mult >= 1.5 && a.chg1h > -0.01) return "PANTAU";
  return null;
}
__name(pumpStatus, "pumpStatus");
async function pumpScan(db, gate, now, cfg) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS pump_snap (ts INTEGER PRIMARY KEY, d TEXT)"),
    db.prepare("CREATE TABLE IF NOT EXISTS pump_log (id INTEGER PRIMARY KEY AUTOINCREMENT, pair TEXT, ts INTEGER, status TEXT, score INTEGER, entry REAL, naik REAL DEFAULT 0, turun REAL DEFAULT 0, akhir REAL, selesai INTEGER DEFAULT 0)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_pump_selesai ON pump_log (selesai)")
  ]);
  const koin = Object.values(gate).filter((t) => t.vol >= PUMP.MIN_VOL && (t.ask - t.bid) / t.last <= PUMP.MAX_SPREAD && !holdStable.test(t.pair) && !/^(usd|rlusd|eurc|eur)[a-z0-9]{0,3}_idr$/.test(t.pair)).sort((a, b) => b.vol - a.vol).slice(0, PUMP.MAX);
  const lama = (await db.prepare("SELECT ts, d FROM pump_snap WHERE ts > ? AND ts < ? ORDER BY ts").bind(now - PUMP.LAMA - 10 * 6e4, now - 6e4).all()).results.map((x) => ({ ts: x.ts, d: JSON.parse(x.d) }));
  const cari = (pair, umur, tol) => {
    let b = null, bd = tol;
    for (const x of lama) { const j = Math.abs(now - umur - x.ts); if (x.d[pair] && j <= bd) { b = x.d[pair]; bd = j; } }
    return b;
  };
  const hasil = [];
  for (const t of koin) {
    const a = cari(t.pair, 15 * 6e4, 6 * 6e4), b = cari(t.pair, 60 * 6e4, 12 * 6e4);
    const h = lama.filter((x) => x.d[t.pair]).map((x) => x.d[t.pair][0]);
    if (!a || !b || !(b[1] > 0) || h.length < PUMP.MIN_TITIK) continue;
    const hi = Math.max(...h), lo = Math.min(...h);
    const k = { pair: t.pair, harga: t.last, mult: Math.max(0, 1 + 24 * (t.vol - b[1]) / b[1]), chg15: t.last / a[0] - 1, chg1h: t.last / b[0] - 1, chg24: t.p24 > 0 ? t.last / t.p24 - 1 : 0, jarak: t.last / hi - 1, rng: hi / lo - 1 };
    k.status = pumpStatus(k);
    if (k.status) { k.score = pumpNilai(k); hasil.push(k); }
  }
  hasil.sort((x, y) => y.score - x.score);
  // catat hasil nyata tiap sinyal selama 4 jam, supaya ketepatannya bisa dilihat
  const st = [
    db.prepare("INSERT OR REPLACE INTO pump_snap (ts, d) VALUES (?, ?)").bind(now, JSON.stringify(Object.fromEntries(koin.map((t) => [t.pair, [pumpNum(t.last), pumpNum(t.vol)]])))),
    db.prepare("DELETE FROM pump_snap WHERE ts < ?").bind(now - 5 * 36e5)
  ];
  const jalan = (await db.prepare("SELECT * FROM pump_log WHERE selesai = 0").all()).results;
  for (const g of jalan) {
    const t = gate[g.pair], umur = now - g.ts;
    if (!t) { if (umur > 2 * PUMP.LAMA) st.push(db.prepare("DELETE FROM pump_log WHERE id = ?").bind(g.id)); continue; }
    const x = t.last / g.entry - 1;
    st.push(db.prepare("UPDATE pump_log SET naik = ?, turun = ?, akhir = ?, selesai = ? WHERE id = ?").bind(Math.max(g.naik, x), Math.min(g.turun, x), x, umur >= PUMP.LAMA ? 1 : 0, g.id));
  }
  const dipantau = new Set(jalan.map((g) => g.pair));
  for (const k of hasil) if (k.status !== "PANTAU" && !dipantau.has(k.pair)) st.push(db.prepare("INSERT INTO pump_log (pair, ts, status, score, entry) VALUES (?, ?, ?, ?, ?)").bind(k.pair, now, k.status, k.score, k.harga));
  await db.batch(st);
  // statistik dihitung ulang tiap 1 jam saja (tabelnya terus tumbuh)
  let rekap = holdJ(cfg.pump_rekap || "null", null);
  if (!rekap || now - rekap.ts > 36e5) {
    const [x, y] = await db.batch([db.prepare("SELECT status, COUNT(*) AS n, SUM(CASE WHEN naik >= " + PUMP.TARGET + " THEN 1 ELSE 0 END) AS kena, AVG(akhir) AS rata FROM pump_log WHERE selesai = 1 GROUP BY status"), db.prepare(ppbBelajarSql)]);
    rekap = { ts: now, stat: x.results, belajar: y.results };
    await cfgStmt(db, "pump_rekap", JSON.stringify(rekap)).run();
  }
  const { stat, belajar } = rekap;
  const n = (x) => hasil.filter((k) => k.status === x).length;
  return { ts: now, dipindai: koin.length, prepump: n("PRE-PUMP"), breakout: n("BREAKOUT"), akumulasi: n("AKUMULASI"), menit: lama.length ? Math.round((now - lama[0].ts) / 6e4) : 0, stat, belajar, list: hasil.slice(0, PUMP.TAMPIL), semua: hasil };
}
__name(pumpScan, "pumpScan");
async function runCycle(env, source = "cron") {
  const mulaiSiklus = Date.now() - 6e4;
  const db = env.DB;
  const now = Date.now();
  await ensureSchema(db);
  const cfg = await getCfg(db);
  const running = cfg.running === "1";
  const accMin = +cfg.acc_min || 0;
  const galat = []; // error robot di siklus ini, diperiksa AI Dokter di akhir
  const logs = [];
  const notif = [];
  const L = /* @__PURE__ */ __name((agent, action, pair, reason) => {
    if (action === "ENTER" || action === "EXIT" || agent === "SCANNER" && action === "ERROR") notif.push({ action, pair, reason });
    logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, agent, action, pair, reason));
  }, "L");
  let tickers, src = "INDODAX", srcNote = "", ex = "INDODAX", byEx = {};
  try {
    ({ tickers, src, note: srcNote, ex, byEx } = await fetchTickers(db, source === "cron"));
  } catch (e) {
    L("SCANNER", "ERROR", "-", "gagal ambil data pasar: " + e.message);
    await db.batch([...logs, cfgStmt(db, "last_error", e.message)]);
    try { await dokterRun(env, { now, darurat: { k: "harga", msg: e.message } }); } catch (e2) {}
    return { ok: false, error: e.message };
  }
  try { await cfgStmt(db, "arbitrase", JSON.stringify(arbHitung(byEx))).run(); } catch (e) {}
  const srcLabel = src === "INDODAX" ? "Indodax" : "OKX/KuCoin/Gate";
  if (cfg.src !== src) {
    await db.prepare("DELETE FROM snap3").run();
    L("SCANNER", "SOURCE", "-", "sumber harga: " + srcLabel + " \xB7 data scanner dimulai ulang (pemanasan 60 menit)");
  }
  if ((srcNote || "") !== (cfg.src_note || "")) {
    if (srcNote) L("SCANNER", "ERROR", "-", "Indodax gagal: " + srcNote + " \xB7 sementara pakai OKX/KuCoin/Gate");
  }
  // universe = koin paling likuid + koin yang paling naik 24 jam (agar koin yang sedang ramai seperti EDEN ikut terbaca)
  const liquid = Object.values(tickers).filter((t) => t.vol >= (src === "INDODAX" ? CFG.MIN_VOL_IDR : CFG.MIN_VOL_BURSA));
  const byVol = liquid.slice().sort((a, b) => b.vol - a.vol).slice(0, CFG.TOP_N);
  const movers = liquid.filter((t) => t.p24 > 0 && !byVol.includes(t)).sort((a, b) => b.last / b.p24 - a.last / a.p24).slice(0, CFG.TOP_MOVERS);
  const universe = [...byVol, ...movers];
  const [qOpen, qKas] = await db.batch([db.prepare("SELECT * FROM trades WHERE status = 'OPEN'"), db.prepare("SELECT " + SQL_KAS + " AS kas")]);
  const qMtf = { results: await posisiLain(db, ["trades"]) };
  const mtfOpen = qMtf.results; // posisi trader 1J/1H/1M + Sistem HOLD // posisi trader 1J/1H/1M: ikut dihitung di ekuitas bersama
  const open = qOpen.results;
  // bursa sumber harga tiap koin yang dipegang: grafik & harga langsung memakai bursa yang SAMA dengan posisi
  try {
    const hx = {};
    for (const q of [...open, ...mtfOpen]) { const t = tickers[q.pair]; if (t && t.ex) hx[q.pair] = t.ex; }
    await cfgStmt(db, "harga_ex", JSON.stringify(hx)).run();
  } catch (e) {}
  const kasAwal = qKas.results[0].kas;
  const snapMap = new Map(universe.map((t) => [t.pair, t]));
  for (const p of open) if (tickers[p.pair]) snapMap.set(p.pair, tickers[p.pair]);
  if (tickers.btc_idr) snapMap.set("btc_idr", tickers.btc_idr);
  if (snapMap.size) {
    const d = {};
    for (const [exName, tk] of Object.entries(byEx || {})) {
      d[exName] = {};
      for (const pair of snapMap.keys()) if (tk[pair]) d[exName][pair] = [tk[pair].last, tk[pair].vol];
    }
    await db.prepare("INSERT OR REPLACE INTO snap3 (ts, d) VALUES (?, ?)").bind(now, JSON.stringify(d)).run();
  }
  // bandingkan hanya dengan data dari bursa yang SAMA (volume tiap bursa berbeda jauh)
  const hist = [];
  for (const row of (await db.prepare("SELECT ts, d FROM snap3 WHERE ts BETWEEN ? AND ? ORDER BY ts").bind(now - 260 * 6e4, now - 10 * 6e4).all()).results)
    for (const [exName, m] of Object.entries(JSON.parse(row.d))) for (const pair of Object.keys(m)) hist.push({ pair, ts: row.ts, ex: exName, last: m[pair][0], vol_idr: m[pair][1] });
  const byPair = {};
  for (const s of hist) if (s.ex === ((tickers[s.pair] && tickers[s.pair].ex) || ex)) (byPair[s.pair] ||= []).push(s);
  const pick = /* @__PURE__ */ __name((pair, target, tol) => {
    let best = null, bd = Infinity;
    for (const s of byPair[pair] || []) {
      const d = Math.abs(s.ts - target);
      if (d < bd) {
        bd = d;
        best = s;
      }
    }
    return bd <= tol ? best : null;
  }, "pick");
  const cands = universe.map((t) => {
    const s15 = pick(t.pair, now - 15 * 6e4, 6 * 6e4);
    const s60 = pick(t.pair, now - 60 * 6e4, 12 * 6e4);
    const chg15 = s15 ? t.last / s15.last - 1 : null;
    const chg1h = s60 ? t.last / s60.last - 1 : null;
    const mult = s60 && s60.vol_idr > 0 ? Math.max(0, 1 + 24 * (t.vol - s60.vol_idr) / s60.vol_idr) : null;
    const chg24 = t.p24 > 0 ? t.last / t.p24 - 1 : 0;
    const spread = (t.ask - t.bid) / t.last;
    const s240 = pick(t.pair, now - 240 * 6e4, 20 * 6e4);
    const chg4h = s240 ? t.last / s240.last - 1 : null;
    const hp = byPair[t.pair] || [];
    let rng4h = null;
    if (hp.length >= 20) {
      let lo = t.last, hi = t.last;
      for (const x of hp) { if (x.last < lo) lo = x.last; if (x.last > hi) hi = x.last; }
      rng4h = lo > 0 ? hi / lo - 1 : null;
    }
    return { ...t, chg15, chg1h, chg4h, mult, chg24, spread, rng4h };
  });
  const bt = tickers.btc_idr;
  const b15 = bt ? pick("btc_idr", now - 15 * 6e4, 6 * 6e4) : null;
  const b60 = bt ? pick("btc_idr", now - 60 * 6e4, 12 * 6e4) : null;
  const btc15 = b15 ? bt.last / b15.last - 1 : null;
  const btc1h = b60 ? bt.last / b60.last - 1 : null;
  const btcDay = (holdJ(cfg.hold_cache || "{}", {}) || {}).btc_idr;
  const btcDayOk = btcDay && !btcDay.err && btcDay.sma20 > 0 && now - btcDay.ts < 6 * 36e5 ? btcDay.last >= btcDay.sma20 : null;
  // ---------- AGEN MARKET REGIME: tren BTC harian + indeks Fear & Greed ----------
  let fng = holdJ(cfg.fng || "null", null);
  if (!fng || now - fng.ts > 36e5) {
    try {
      const fj = await (await fetch("https://api.alternative.me/fng/?limit=1", { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } })).json();
      const d0 = fj && fj.data && fj.data[0];
      if (d0 && +d0.value >= 0) fng = { v: +d0.value, cls: String(d0.value_classification || ""), ts: now };
    } catch (e) {}
  }
  const btcTrendUp = btcDayOk === true && !!btcDay.trendUp;
  const regime = btcDayOk === false ? "TURUN" : btcDayOk == null ? "BELUM TAHU" : btcTrendUp ? "NAIK" : "DATAR";
  let regimeSize = regime === "NAIK" ? 1 : regime === "DATAR" ? 0.6 : regime === "BELUM TAHU" ? 0.8 : CFG.TREN_SIZE;
  const fngHot = fng && fng.v >= 80;
  if (fngHot) regimeSize *= 0.6;
  const regimeNote = regime === "TURUN" ? "BTC harian di bawah SMA20 \xB7 hanya beli koin berpeluang naik 2%+ \xB7 ukuran 50%" : regime === "NAIK" ? "BTC harian tren naik \xB7 ukuran normal" : regime === "DATAR" ? "BTC di atas SMA20 tapi belum tren naik \xB7 ukuran 60%" : "data candle BTC belum ada \xB7 ukuran 80%";
  const marketBad = btc1h != null && btc1h <= CFG.BTC_DROP_1H || btc15 != null && btc15 <= CFG.BTC_DROP_15M;
  HOLD_CAD = +cfg.hold_cadangan || 0;
  K7 = (holdJ(cfg.mtf_cache || "{}", {}) || {})["1J"] || {};
  BTC_1J_STOP = btc1h != null && btc1h <= -0.005;
  {
    const btc24 = naik24(tickers.btc_idr), al = [];
    if (btcDayOk === false) al.push("BTC harian di bawah SMA20");
    if (btc24 <= -0.03) al.push("BTC " + pct(btc24) + " dalam 24 jam");
    if (btc1h != null && btc1h <= -0.005) al.push("BTC " + pct(btc1h) + " dalam 1 jam");
    const lama = holdJ(cfg.btc_hati || "null", null);
    BTC_HATI = { on: al.length > 0, alasan: al.join(" \xB7 "), ts: now, harian: btcDayOk === false, tajam: !!marketBad };
    if (!lama || lama.on !== BTC_HATI.on) {
      L("MARKET REGIME", BTC_HATI.on ? "HATI-HATI" : "NORMAL", "btc_idr", BTC_HATI.on ? "mode hati-hati: " + BTC_HATI.alasan + " \xB7 semua robot beli setengah ukuran, AI Score hanya BUY KUAT" : "BTC pulih \xB7 ukuran beli normal lagi");
      notif.push({ ts: now, agent: "MARKET REGIME", action: BTC_HATI.on ? "HATI-HATI" : "NORMAL", pair: "btc_idr", reason: BTC_HATI.on ? "[BTC TURUN] mode hati-hati: " + BTC_HATI.alasan + " \xB7 semua robot beli setengah ukuran" : "[BTC PULIH] ukuran beli robot kembali normal" });
    }
    if (!lama || lama.on !== BTC_HATI.on || lama.alasan !== BTC_HATI.alasan || lama.tajam !== BTC_HATI.tajam) await cfgStmt(db, "btc_hati", JSON.stringify(BTC_HATI)).run();
  }
  for (const c of cands) {
    c.score = scoreSignal(c, btc1h);
    c.lbl = scoreLabel(c.score);
  }
  const warm = cands.every((c) => c.mult === null);
  let cash = kasAwal;
  let closes = 0;
  const ovAll = (() => { try { return JSON.parse(cfg.override || '{}') || {}; } catch (e) { return {}; } })();
  const stmts = [];
  for (const p of open) {
    const t = tickers[p.pair];
    if (!t) continue;
    const bid = t.bid;
    if (p.tahan) { p.bid = bid; continue; } // DITAHAN pemilik: tidak pernah dijual robot
    const peak = Math.max(p.peak || p.entry, bid);
    const gain = bid / p.entry - 1;
    const peakGain = peak / p.entry - 1;
    const fromPeak = bid / peak - 1;
    const c = cands.find((x) => x.pair === p.pair);
    let reason = null;
    const ov = ovAll[p.pair] || {};
    const tahan = !!ov.tahan;
    const tpX = ov.tp ? ov.tp / 100 : CFG.TP;
    const holdX = ov.jam ? ov.jam * 36e5 : CFG.MAX_HOLD_MS;
    const slp = ov.sl ? ov.sl / 100 : (p.sl_pct || CFG.SL);
    if (!tahan && gain >= tpX) reason = `take profit ${pct(gain)}`;
    else if (!p.part && gain <= -slp) reason = `stop loss ${pct(gain)}`;
    else if (p.part && gain <= 0) reason = `impas: sisa posisi keluar di harga beli setelah separuh dijual`;
    else if (!tahan && peakGain >= CFG.TRAIL_START && fromPeak <= -CFG.TRAIL_GAP)
      reason = `trailing stop \xB7 puncak ${pct(peakGain)}, turun ${pct(fromPeak)}`;
    else if (!tahan && now - p.opened_at >= holdX) reason = `batas waktu 12 jam \xB7 ${pct(gain)}`;
    else if (c && c.mult !== null && c.mult < 0.8 && now - p.opened_at >= 60 * 6e4 && gain < 5e-3)
      reason = `volume pudar (${c.mult.toFixed(1)}\xD7) \xB7 ${pct(gain)}`;
    if (CFG.PART_TP > 0 && !reason && !tahan && !p.part && gain >= CFG.PART_TP) {
      const sq = p.qty * CFG.PART_FRAC;
      const pro = sq * bid * (1 - CFG.FEE);
      cash += pro;
      p.qty -= sq;
      p.part = 1;
      p.part_proceeds = (p.part_proceeds || 0) + pro;
      stmts.push(db.prepare("UPDATE trades SET qty = ?, part = 1, part_proceeds = ? WHERE id = ?").bind(p.qty, p.part_proceeds, p.id));
      L("EXIT MANAGER", "TAKE", p.pair, `jual separuh @ ${price(bid)} (${pct(gain)}) = ${idr(pro)} \xB7 sisa: SL pindah ke harga beli`);
      notif.push({ action: "TAKE", pair: p.pair, reason: `jual separuh ${pct(gain)} \xB7 sisa dijaga impas` });
    }
    if (reason) {
      const proceeds = (p.part_proceeds || 0) + p.qty * bid * (1 - CFG.FEE);
      const pnl = proceeds - p.cost;
      cash += proceeds - (p.part_proceeds || 0); // hasil jual separuh sudah masuk kas sebelumnya
      closes++;
      p.closed = true;
      if (ovAll[p.pair]) { delete ovAll[p.pair]; stmts.push(cfgStmt(db, 'override', JSON.stringify(ovAll))); }
      stmts.push(db.prepare(
        "UPDATE trades SET status = 'CLOSED', exit = ?, proceeds = ?, pnl = ?, pnl_pct = ?, peak = ?, exit_reason = ?, closed_at = ? WHERE id = ?"
      ).bind(bid, proceeds, pnl, pnl / p.cost, peak, reason, now, p.id));
      L("EXECUTOR", "EXIT", p.pair, `${reason} \xB7 PnL ${pnl >= 0 ? "+" : ""}${idr(pnl)}`);
    } else {
      p.bid = bid;
      if (peak > (p.peak || 0)) stmts.push(db.prepare("UPDATE trades SET peak = ? WHERE id = ?").bind(peak, p.id));
    }
  }
  const stillOpen = open.filter((p) => !p.closed);
  const posValue = /* @__PURE__ */ __name(() => stillOpen.reduce((s, p) => s + p.qty * (tickers[p.pair]?.bid ?? p.entry), 0) + mtfNilai(mtfOpen, tickers), "posValue");
  const equityBefore = cash + posValue();
  // ---------- PENGAMAN: rem harian, istirahat setelah rugi beruntun, belajar dari akurasi ----------
  const dayKey = new Date(now + 7 * 36e5).toISOString().slice(0, 10);
  let dayEq = +cfg.day_eq || equityBefore;
  if (cfg.day_key !== dayKey) dayEq = equityBefore;
  const dayPnl = dayEq > 0 ? equityBefore / dayEq - 1 : 0;
  const dayHit = dayPnl <= CFG.DAILY_LOSS;
  const lastTr = (await db.prepare("SELECT pnl, closed_at FROM trades WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT ?").bind(CFG.STREAK_N).all()).results;
  const streakLoss = lastTr.length >= CFG.STREAK_N && lastTr.every((t) => t.pnl <= 0);
  const streakUntil = streakLoss ? lastTr[0].closed_at + CFG.STREAK_PAUSE_MS : 0;
  const streakHit = streakUntil > now;
  const learn = await hitungBelajar(db);
  const flagged = cands.filter((c) => c.mult !== null && c.chg15 !== null && c.mult >= CFG.SPIKE_MULT && c.mult <= CFG.MAX_MULT && c.chg15 >= CFG.MIN_CHG15 && c.chg1h > 0 && c.rng4h != null && c.rng4h >= CFG.MIN_RNG4H).sort((a, b) => b.mult - a.mult);
  // ---------- AGEN BUY RADAR ----------
  // ---------- AGEN EARLY PUMP: volume mulai naik tapi harga belum lari (akumulasi diam-diam) ----------
  const earlyC = cands.filter((c) => c.mult != null && c.chg15 != null && c.mult >= 1.5 && c.mult < 3 && Math.abs(c.chg15) < 7e-3 && (c.chg1h || 0) > -0.01 && (c.chg1h || 0) < 0.02 && (c.chg24 || 0) < 0.15).sort((a, b) => b.mult - a.mult).slice(0, 3);
  const radarList = [];
  const openC = stillOpen.map((p) => cands.find((x) => x.pair === p.pair) || { pair: p.pair, mult: null, chg15: null });
  for (const c of [...openC, ...flagged, ...earlyC, ...cands.filter((c) => c.mult != null && c.mult >= 1.5 && (c.chg15 || 0) > 0).sort((a, b) => b.mult - a.mult)]) {
    if (radarList.length >= BUY_RADAR.MAX_COINS) break;
    if (holdStable.test(c.pair)) continue; // stablecoin (mis. RLUSD): volume besar bukan tanda naik
    if (!radarList.includes(c)) radarList.push(c);
  }
  let radar = {};
  try { radar = await buyRadarScan(radarList, byEx, now); } catch (e) {}
  const radarTop = Object.values(radar).sort((a, b) => (b.ratio || 0) - (a.ratio || 0));
  const alertMap = holdJ(cfg.buy_alert || "{}", {}) || {};
  let alertChanged = false;
  const alertOnce = (key, gap) => { if (alertMap[key] && now - alertMap[key] <= gap) return false; alertMap[key] = now; alertChanged = true; return true; };
  // ---------- NAIK 1-3% + PEMBELI RAMAI ----------
  const ramaiC = cands.map((c) => {
    const j = (c.chg1h ?? -1) > (c.chg15 ?? -1);
    return { ...c, naik: j ? c.chg1h : c.chg15, dlm: j ? "1 jam" : "15 menit" };
  }).filter((c) => c.naik != null && c.naik >= RAMAI.MIN && c.naik <= RAMAI.MAX && (c.chg15 || 0) >= 0 && c.mult != null && c.mult >= RAMAI.MIN_MULT).sort((a, b) => b.mult - a.mult);
  let radar2 = {};
  try { radar2 = await buyRadarScan(ramaiC.filter((c) => !radar[c.pair]).slice(0, RAMAI.MAX_SCAN), byEx, now); } catch (e) {}
  const ramai = [], ramaiBaru = [];
  for (const c of ramaiC) {
    const r = radar[c.pair] || radar2[c.pair];
    if (!r || r.ratio == null || r.ratio < RAMAI.RATIO || r.n < RAMAI.MIN_TRADES || r.buyUsd < RAMAI.MIN_USD) continue;
    const x = { pair: c.pair, ts: now, harga: c.last, naik: c.naik, dlm: c.dlm, chg24: c.chg24, mult: c.mult, ratio: r.ratio, n: r.n, mins: r.mins, buyUsd: r.buyUsd, sellUsd: r.sellUsd, ex: r.ex };
    ramai.push(x);
    if (alertOnce("ramai:" + c.pair, RAMAI.GAP_MS)) {
      ramaiBaru.push(x);
      L("BUY RADAR", "RAMAI", c.pair, `naik ${pct(c.naik)} dlm ${c.dlm} \xB7 ${Math.round(r.ratio * 100)}% beli \xB7 volume ${c.mult.toFixed(1)}\xD7 \xB7 ${r.n} transaksi / ${r.mins} mnt \xB7 ${r.ex}`);
    }
  }
  const ramaiLama = (holdJ(cfg.cycle || "null", null) || {}).ramaiHist || [];
  const ramaiHist = [...ramaiBaru, ...ramaiLama].filter((x) => now - x.ts < 864e5).slice(0, 6);
  // EARLY PUMP
  const early = earlyC.map((c) => {
    const r = radar[c.pair];
    const acc = r && r.ratio != null && r.ratio >= 0.6 && r.lbl !== "SEPI";
    return { pair: c.pair, mult: c.mult, chg15: c.chg15, chg1h: c.chg1h, ratio: r ? r.ratio : null, lbl: acc ? "AKUMULASI" : "PANTAU" };
  });
  for (const e of early) if (e.lbl === "AKUMULASI" && alertOnce("early:" + e.pair, 3 * 36e5)) {
    const why = `volume ${e.mult.toFixed(1)}\xD7 tapi harga baru ${pct(e.chg15)} dlm 15m \xB7 ${Math.round(e.ratio * 100)}% beli agresif`;
    L("EARLY PUMP", "EARLY", e.pair, why);
    notif.push({ action: "EARLY", pair: e.pair, reason: why + " (potensi, belum pasti)" });
  }
  // WHALE DETECTOR
  const whales = Object.values(radar).filter((r) => r.wBn + r.wSn > 0).map((r) => ({ pair: r.pair, wB: r.wB, wS: r.wS, wBn: r.wBn, wSn: r.wSn, net: r.wB - r.wS, maxT: r.maxT, mins: r.mins })).sort((a, b) => Math.abs(b.net) - Math.abs(a.net));
  for (const w of whales) if (Math.abs(w.net) >= 2e4 && alertOnce("whale:" + w.pair, 2 * 36e5)) {
    const why = `paus ${w.net > 0 ? "BELI" : "JUAL"} bersih $${Math.round(Math.abs(w.net)).toLocaleString("id-ID")} dlm ${w.mins} mnt \xB7 ${w.wBn} beli vs ${w.wSn} jual \u2265$10rb \xB7 terbesar $${Math.round(w.maxT.usd).toLocaleString("id-ID")} (${w.maxT.buy ? "beli" : "jual"})`;
    L("WHALE DETECTOR", "WHALE", w.pair, why);
    notif.push({ action: "WHALE", pair: w.pair, reason: why });
  }
  // VOLUME EXPLOSION
  const vexp = cands.filter((c) => c.mult != null && c.mult >= 5 && !holdStable.test(c.pair)).sort((a, b) => b.mult - a.mult).slice(0, 5).map((c) => ({ pair: c.pair, mult: c.mult, chg15: c.chg15, chg24: c.chg24 }));
  for (const v of vexp) if (alertOnce("vexp:" + v.pair, 2 * 36e5)) {
    const why = `volume ${v.mult.toFixed(1)}\xD7 rata-rata \xB7 harga ${pct(v.chg15 || 0)} dlm 15m \xB7 ${pct(v.chg24 || 0)} dlm 24j` + ((v.chg15 || 0) < 0 ? " \xB7 arah TURUN (aksi jual)" : "");
    L("VOLUME EXPLOSION", "BOOM", v.pair, why);
    notif.push({ action: "BOOM", pair: v.pair, reason: why });
  }
  // ---------- PEMANTAU KENAIKAN: beri tahu saat koin naik 1/2/5/10/20% (INFO SAJA, tidak ikut suara Dewan) ----------
  for (const k of Object.keys(alertMap)) if (now - alertMap[k] > 48 * 36e5) { delete alertMap[k]; alertChanged = true; }
  const NAIK_LVL = [0.2, 0.1, 0.05, 0.02, 0.01];
  const naikLvl = (x) => (x == null ? 0 : NAIK_LVL.find((l) => x >= l) || 0);
  const naikHit = [];
  for (const c of cands) {
    let best = null;
    for (const [w, v] of [["15 menit", c.chg15], ["1 jam", c.chg1h], ["24 jam", c.chg24]]) {
      const l = naikLvl(v);
      if (l && (!best || l > best.l)) best = { w, l, v };
    }
    if (best && alertOnce("naik:" + c.pair + ":" + best.l, 24 * 36e5)) naikHit.push({ pair: c.pair, ...best });
  }
  naikHit.sort((a, b) => b.l - a.l || Math.abs(b.v) - Math.abs(a.v));
  for (const h of naikHit.slice(0, 5)) {
    const note = h.l >= 0.1 ? " \xB7 sudah naik jauh, jangan dikejar (sering pucuk)" : "";
    const why = `naik ${pct(h.v)} dlm ${h.w} (ambang ${Math.round(h.l * 100)}%)` + note;
    L("PEMANTAU KENAIKAN", "NAIK", h.pair, why);
    notif.push({ action: "NAIK", pair: h.pair, reason: why + " \xB7 info saja, bukan sinyal beli" });
  }
  // AI PREDICTION
  const aiHist = (await db.prepare("SELECT mult, chg15, chg1h, chg24, max_gain, ret FROM signals WHERE status != 'PENDING' AND mult IS NOT NULL AND chg15 IS NOT NULL").all()).results.map((h) => ({ f: aiFeat(h), hit: (h.max_gain || 0) >= AI_PRED.TARGET, gain: h.max_gain || 0, ret: h.ret || 0 }));
  const aiBase = aiHist.length ? aiHist.filter((h) => h.hit).length / aiHist.length : null;
  const predOf = {};
  const preds = [...flagged, ...earlyC, ...cands.filter((c) => c.mult != null && c.mult >= 1.5).sort((a, b) => b.mult - a.mult)].filter((c, i, a) => a.indexOf(c) === i).slice(0, 10).map((c) => {
    const pr = aiPredict(c, aiHist);
    if (pr) predOf[c.pair] = pr.p;
    return pr ? { pair: c.pair, p: pr.p, ret: pr.ret, n: pr.n, mult: c.mult, chg15: c.chg15 } : null;
  }).filter(Boolean).sort((a, b) => b.p - a.p);
  // ===================== DEWAN AI: 14 agen memberi suara bersama =====================
  // BTC harian turun tidak lagi menahan semua pembelian: koin dengan peluang naik 2%+ yang cukup besar tetap boleh
  const hist2 = btcDayOk === false ? aiHist.map((h) => ({ ...h, hit: h.gain >= CFG.TREN_TARGET })) : [];
  const peluang2 = {};
  if (btcDayOk === false) for (const c of flagged) { const x = aiPredict(c, hist2); peluang2[c.pair] = x ? x.p : null; }
  const trenBoleh = (c) => CFG.BTC_WAJIB_NAIK ? btcDayOk === true : btcDayOk !== false || (peluang2[c.pair] == null ? CFG.TREN_NULL_OK : peluang2[c.pair] >= CFG.TREN_MIN_P);
  const learnAll = learn;
  const dewanBuy = (c) => {
    const v = [];
    const add = (a, n, why) => v.push({ a, n, why });
    add("SCANNER", c.score >= 70 ? 2 : c.score >= 50 ? 1 : -1, "skor " + c.score);
    const r = radar[c.pair];
    if (r && r.ratio != null && r.lbl !== "SEPI") add("BUY RADAR", r.ratio >= 0.65 ? 2 : r.ratio >= 0.6 ? 1 : r.ratio <= 0.45 ? -2 : 0, Math.round(r.ratio * 100) + "% beli");
    else add("BUY RADAR", 0, "data transaksi kurang");
    if (r && r.wBn + r.wSn > 0) { const net = r.wB - r.wS; add("WHALE DETECTOR", net >= 5e3 ? 1 : net <= -1e4 ? -2 : 0, (net >= 0 ? "+$" : "-$") + Math.round(Math.abs(net) / 1e3) + "rb paus"); }
    else add("WHALE DETECTOR", 0, "tidak ada paus");
    const e = early.find((x) => x.pair === c.pair);
    add("EARLY PUMP", e && e.lbl === "AKUMULASI" ? 1 : 0, e ? e.lbl.toLowerCase() : "-");
    add("VOLUME EXPLOSION", c.mult >= 5 ? -2 : 0, c.mult >= 5 ? "volume meledak (pucuk?)" : "normal");
    const pp = predOf[c.pair];
    add("AI PREDICTION", pp == null ? 0 : pp >= 0.6 ? 2 : pp >= 0.5 ? 1 : pp < 0.4 ? -2 : 0, pp == null ? "belum cukup data" : "peluang " + Math.round(pp * 100) + "%");
    add("MARKET REGIME", regime === "NAIK" ? 1 : regime === "TURUN" && !trenBoleh(c) ? -2 : 0, regime === "TURUN" && trenBoleh(c) ? (peluang2[c.pair] == null ? "turun, peluang belum diketahui" : `turun, tapi peluang naik 2%+ ${Math.round(peluang2[c.pair] * 100)}%`) : regime.toLowerCase());
    const lr0 = learnAll[c.lbl], lr = lr0 && lr0.n ? lr0 : null;
    add("EVALUATOR", lr && lr.n >= 10 ? (lr.exp > 0 ? 1 : -1) : 0, lr ? `${c.lbl} ${Math.round(lr.acc * 100)}% dari ${lr.n}` : "belum ada rapor");
    add("RUG CHECK", c.spread <= CFG.BOT_MAX_SPREAD && c.chg24 <= CFG.MAX_CHG24 ? 0 : -3, c.chg24 > CFG.MAX_CHG24 ? "kejar pucuk" : c.spread > CFG.BOT_MAX_SPREAD ? "spread lebar" : "aman");
    const total = v.reduce((a, x) => a + x.n, 0);
    return { total, v, ok: total >= CFG.DEWAN_MIN };
  };
  const dewanOf = {};
  for (const c of flagged) dewanOf[c.pair] = dewanBuy(c);
  const dewanTxt = (d) => d.v.filter((x) => x.n !== 0).map((x) => `${x.a} ${x.n > 0 ? "+" : ""}${x.n} (${x.why})`).join(", ");
  // ---------- DEWAN AI: suara JUAL untuk posisi terbuka ----------
  const dewanExits = [];
  for (const p of stillOpen.slice()) {
    const t = tickers[p.pair];
    if (!t || now - p.opened_at < 15 * 6e4) continue;
    const c = cands.find((x) => x.pair === p.pair) || {};
    const r = radar[p.pair];
    const v = [];
    if (r && r.ratio != null && r.lbl !== "SEPI" && r.ratio <= 0.45) v.push({ a: "BUY RADAR", n: r.ratio <= 0.4 ? 2 : 1, why: Math.round(r.ratio * 100) + "% beli" });
    if (r && r.wB - r.wS <= -3e3) v.push({ a: "WHALE DETECTOR", n: r.wB - r.wS <= -1e4 ? 2 : 1, why: "paus jual $" + Math.round((r.wS - r.wB) / 1e3) + "rb" });
    if (c.mult >= 5 && (c.chg15 || 0) <= -0.01) v.push({ a: "VOLUME EXPLOSION", n: 2, why: "volume meledak, harga turun" });
    if ((c.chg15 || 0) <= -0.01) v.push({ a: "SCANNER", n: 1, why: "momentum " + pct(c.chg15) + " 15m" });
    const pp = c.mult != null ? (aiPredict(c, aiHist) || {}).p : null;
    if (pp != null && pp < 0.35) v.push({ a: "AI PREDICTION", n: 1, why: "peluang " + Math.round(pp * 100) + "%" });
    if (marketBad) v.push({ a: "MARKET REGIME", n: 2, why: "BTC turun tajam" });
    const total = v.reduce((a, x) => a + x.n, 0);
    const gain = t.bid / p.entry - 1;
    dewanExits.push({ pair: p.pair, total, gain, v });
    if (p.tahan || total < CFG.DEWAN_EXIT) continue;
    const bid = t.bid;
    const proceeds = (p.part_proceeds || 0) + p.qty * bid * (1 - CFG.FEE);
    const pnl = proceeds - p.cost;
    const reason = `Dewan AI jual (suara bahaya ${total}): ` + v.map((x) => `${x.a} (${x.why})`).join(", ") + ` \xB7 ${pct(gain)}`;
    cash += proceeds - (p.part_proceeds || 0); // hasil jual separuh sudah masuk kas sebelumnya
    closes++;
    p.closed = true;
    stmts.push(db.prepare("UPDATE trades SET status = 'CLOSED', exit = ?, proceeds = ?, pnl = ?, pnl_pct = ?, peak = ?, exit_reason = ?, closed_at = ? WHERE id = ?").bind(bid, proceeds, pnl, pnl / p.cost, Math.max(p.peak || p.entry, bid), reason, now, p.id));
    L("EXECUTOR", "EXIT", p.pair, `${reason} \xB7 PnL ${pnl >= 0 ? "+" : ""}${idr(pnl)}`);
    stillOpen.splice(stillOpen.indexOf(p), 1);
  }
  for (const r of radarTop) {
    if (r.lbl !== "DIBORONG") continue;
    if (!alertMap[r.pair] || now - alertMap[r.pair] > BUY_RADAR.ALERT_GAP_MS) {
      L("BUY RADAR", "HOT", r.pair, `${Math.round(r.ratio * 100)}% transaksi beli agresif \xB7 ${r.n} transaksi / ${r.mins} mnt \xB7 paus beli ${r.bigB} vs jual ${r.bigS} \xB7 ${r.ex}`);
      alertMap[r.pair] = now;
      alertChanged = true;
      notif.push({ action: "HOT", pair: r.pair, reason: `${Math.round(r.ratio * 100)}% beli agresif \xB7 vol ${r.mult ? r.mult.toFixed(1) : "?"}\xD7 \xB7 paus beli ${r.bigB} vs jual ${r.bigS}` });
    }
  }
  if (alertChanged) {
    for (const k of Object.keys(alertMap)) if (now - alertMap[k] > 864e5) delete alertMap[k];
    stmts.push(cfgStmt(db, "buy_alert", JSON.stringify(alertMap)));
  }
  // AI SELLER DETECTOR: jaga posisi semua robot sebelum robot-robot dijalankan di siklus ini
  K7_RADAR = { ...(radar || {}), ...(radar2 || {}) };
  // ---------- RINGKASAN AI HARI INI (kartu Beranda) ----------
  try {
    const glob = null; // data pasar global diambil langsung oleh browser (hemat kuota permintaan worker)
    const likuid = Object.values(tickers).filter((t) => t.vol > 0 && t.p24 > 0 && t.last > 0 && !holdStable.test(t.pair)).sort((a, b) => b.vol - a.vol);
    const top = likuid.slice(0, 80), ringkas = (t) => t ? { pair: t.pair, chg: naik24(t), vol: t.vol, rank: likuid.indexOf(t) + 1 } : null;
    const mover = top.slice().sort((a, b) => naik24(b) - naik24(a))[0];
    const loser = top.slice().sort((a, b) => naik24(a) - naik24(b))[0];
    const hidden = likuid.slice(20, 150).filter((t) => naik24(t) >= 0.08 && t !== mover).sort((a, b) => naik24(b) - naik24(a))[0];
    const rd = Object.values(K7_RADAR).filter((r) => r && r.ratio != null && r.n >= 20 && !holdStable.test(r.pair)).sort((a, b) => b.ratio - a.ratio)[0];
    const brief = {
      ts: now, glob, fng, btc: naik24(tickers.btc_idr), hati: BTC_HATI.on ? BTC_HATI.alasan : "",
      mover: ringkas(mover), loser: ringkas(loser), hidden: ringkas(hidden),
      pembeli: rd ? { pair: rd.pair, ratio: rd.ratio, n: rd.n } : null,
      breadth: { naik: top.filter((t) => naik24(t) > 0).length, total: top.length }
    };
    await cfgStmt(db, "brief", JSON.stringify(brief)).run();
  } catch (e) {}
  try { await sellerCycle(env, { now, tickers, byEx, radar: { ...(radar || {}), ...(radar2 || {}) }, notif }); } catch (e) { galat.push(["seller", e.message]); try { await cfgStmt(db, "seller_error", e.message).run(); } catch (e2) {} }
  const cool = new Set((await db.prepare("SELECT DISTINCT pair FROM trades WHERE closed_at > ?").bind(now - CFG.COOLDOWN_MS).all()).results.map((r) => r.pair));
  const muted = new Set((await db.prepare("SELECT DISTINCT pair FROM log WHERE id > (SELECT COALESCE(MAX(id), 0) FROM log) - 1500 AND action = 'BLOCK' AND ts > ? AND reason NOT LIKE 'maks % posisi terbuka'").bind(now - CFG.BLOCK_MUTE_MS).all()).results.map((r) => r.pair));
  const pending = (await db.prepare("SELECT * FROM signals WHERE status = 'PENDING'").all()).results;
  let sigResolved = 0;
  for (const g of pending) {
    const t = (g.src || "INDODAX") === src ? tickers[g.pair] : null;
    if (!t || !(g.entry > 0)) continue;
    const r = t.bid / g.entry - 1;
    const age = now - g.ts;
    const maxGain = Math.max(g.max_gain || 0, r), maxDd = Math.min(g.max_dd || 0, r);
    const { fin, status } = nilaiSinyal(g, r, age);
    const r1 = g.ret1h == null && age >= 36e5 ? r : g.ret1h;
    const r4 = g.ret4h == null && age >= 4 * 36e5 ? r : g.ret4h;
    if (status !== "PENDING") sigResolved++;
    stmts.push(db.prepare("UPDATE signals SET status = ?, max_gain = ?, max_dd = ?, ret1h = ?, ret4h = ?, ret = ?, resolved_at = ? WHERE id = ?")
      .bind(status, maxGain, maxDd, r1 ?? null, r4 ?? null, status === "PENDING" ? r : fin, status === "PENDING" ? null : now, g.id));
  }
  const pendPairs = new Set(pending.map((g) => g.pair));
  let sigNew = 0;
  {
    for (const c of flagged) {
      if (pendPairs.has(c.pair)) continue;
      pendPairs.add(c.pair);
      sigNew++;
      const rugOk = c.spread <= CFG.BOT_MAX_SPREAD && c.chg24 <= CFG.MAX_CHG24 ? 1 : 0;
      stmts.push(db.prepare("INSERT INTO signals (pair, ts, entry, mult, chg15, chg1h, chg24, spread, grp, rug, src, score, lbl, ver, sl, btc_ok, buy_ratio, pred, vote) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(c.pair, now, c.ask, c.mult, c.chg15, c.chg1h, c.chg24, c.spread, sigGroup(c.mult), rugOk, src, c.score, c.lbl, CFG.SIG_VER, slFor(c), btcDayOk === false ? 0 : 1, radar[c.pair] && radar[c.pair].ratio != null ? radar[c.pair].ratio : null, predOf[c.pair] ?? null, dewanOf[c.pair] ? dewanOf[c.pair].total : null));
    }
  }
  const grpAcc = {};
  if (accMin > 0) {
    for (const r of (await db.prepare(`SELECT grp, COUNT(*) AS n, SUM(CASE WHEN status = 'WIN' THEN 1 ELSE 0 END) AS w FROM signals WHERE status != 'PENDING' AND rug = 1 AND COALESCE(ver, 1) >= ${CFG.SIG_VER} GROUP BY grp`).all()).results) grpAcc[r.grp] = r;
  }
  let filtered = 0, skipped = 0, entered = 0;
  const lolos = [];
  for (const c of flagged) {
    // usulan uang asli (Mode 3) tetap memakai aturan ketat: tidak ada usulan selama BTC harian turun
    if (c.spread <= CFG.BOT_MAX_SPREAD && c.chg24 <= CFG.MAX_CHG24 && c.mult <= CFG.AKURASI_MAX_MULT && c.chg15 <= CFG.AKURASI_MAX_CHG15 && (c.ask - c.last) / c.last <= CFG.SLIP_CAP && !marketBad && btcDayOk !== false && c.score >= CFG.MIN_SCORE && !(learn[c.lbl] && learn[c.lbl].blocked) && !(dewanOf[c.pair] && !dewanOf[c.pair].ok)) {
      lolos.push({ pair: c.pair, ask: c.ask, bid: c.bid, last: c.last, alasan: "skor " + c.score + " (" + c.lbl + ") \xB7 vol " + c.mult.toFixed(1) + "\xD7 \xB7 " + pct(c.chg15) + " dlm 15m \xB7 " + pct(c.chg1h) + " dlm 1j \xB7 spread " + pct(c.spread) });
    }
    if (stillOpen.some((p) => p.pair === c.pair)) continue;
    if (muted.has(c.pair)) {
      filtered++;
      continue;
    }
    L("SCANNER", "FLAG", c.pair, `skor ${c.score} ${c.lbl} \xB7 vol ${c.mult.toFixed(1)}\xD7 \xB7 ${pct(c.chg15)} dlm 15m \xB7 ${pct(c.chg1h)} dlm 1j` + (c.chg4h != null ? ` \xB7 ${pct(c.chg4h)} dlm 4j` : ""));
    if (!running) {
      skipped++;
      L("RUG CHECK", "SKIP", c.pair, "bot dijeda, tidak membuka posisi baru");
      continue;
    }
    const fails = [];
    if (c.spread > CFG.BOT_MAX_SPREAD) fails.push(`spread ${pct(c.spread)} terlalu lebar`);
    if (c.chg24 > CFG.MAX_CHG24) fails.push(`sudah ${pct(c.chg24)} dlm 24j (kejar pucuk)`);
    if (c.chg1h != null && c.chg1h > CFG.MAX_CHG1H) fails.push(`sudah ${pct(c.chg1h)} dlm 1j (kejar pucuk)`);
    if (c.mult > CFG.AKURASI_MAX_MULT) fails.push(`filter akurasi: volume ${c.mult.toFixed(1)}\xD7 > ${CFG.AKURASI_MAX_MULT}\xD7 (data: hanya menang 36%)`);
    if (c.chg15 > CFG.AKURASI_MAX_CHG15) fails.push(`filter akurasi: naik ${pct(c.chg15)} dlm 15m > ${pct(CFG.AKURASI_MAX_CHG15, 0)} (data: menang 41-45%)`);
    if (stillOpen.some((p) => p.pair === c.pair)) fails.push("sudah punya posisi");
    if (cool.has(c.pair)) fails.push("cooldown 60m setelah exit");
    if (stillOpen.length >= CFG.MAX_OPEN) fails.push(`maks ${CFG.MAX_OPEN} posisi terbuka`);
    if (c.score < CFG.MIN_SCORE) fails.push(`skor ${c.score} < ${CFG.MIN_SCORE} (sinyal lemah)`);
    if (marketBad) fails.push(`pasar BTC turun (${btc15 != null ? pct(btc15) + " 15m" : ""}${btc1h != null ? " \xB7 " + pct(btc1h) + " 1j" : ""})`);
    if (!trenBoleh(c)) fails.push(`BTC harian turun dan peluang naik 2%+ ${peluang2[c.pair] == null ? "belum diketahui" : "hanya " + Math.round(peluang2[c.pair] * 100) + "%"} (syarat ${Math.round(CFG.TREN_MIN_P * 100)}%)`);
    if (dayHit) fails.push(`rem harian: saldo ${pct(dayPnl)} hari ini (batas ${pct(CFG.DAILY_LOSS, 0)})`);
    if (streakHit) fails.push(`istirahat: ${CFG.STREAK_N}x rugi beruntun, lanjut ${new Date(streakUntil + 7 * 36e5).toISOString().slice(11, 16)}`);
    const ujiKecil = !!(learn[c.lbl] && learn[c.lbl].blocked); // MODE BELAJAR: label yang rugi tetap dibeli dengan ukuran kecil
    const dw = dewanOf[c.pair];
    if (dw && !dw.ok) fails.push(`Dewan AI menolak: suara ${dw.total} < ${CFG.DEWAN_MIN} \u2192 ${dewanTxt(dw)}`);
    if (accMin > 0) {
      const ga = grpAcc[sigGroup(c.mult)];
      if (!ga || ga.n < CFG.SIG_MIN_N) fails.push(`filter akurasi: kelompok vol ${sigGroup(c.mult)} baru ${ga ? ga.n : 0}/${CFG.SIG_MIN_N} sinyal`);
      else if (ga.w / ga.n < accMin) fails.push(`filter akurasi: kelompok vol ${sigGroup(c.mult)} ${(ga.w / ga.n * 100).toFixed(0)}% < ${(accMin * 100).toFixed(0)}%`);
    }
    if (mtfOpen.some((p) => p.pair === c.pair)) fails.push("sudah dipegang robot lain");
    { const k7 = konfirmasi7(c.pair); if (!k7.ok) fails.push(k7.note); }
    // Ω OMEGA: dicek terakhir, hanya untuk koin yang sudah lolos semua syarat lain (hemat permintaan)
    if (!fails.length) { const og = await omegaGate(env, c.pair, "4J"); c.omega = og.note; if (!og.ok) fails.push(og.note); }
    if (fails.length) {
      filtered++;
      L("RUG CHECK", "BLOCK", c.pair, fails.join(" \xB7 "));
      continue;
    }
    L("RUG CHECK", "PASS", c.pair, `spread ${pct(c.spread)} \xB7 vol 24j ${idrShort(c.vol)} \xB7 24j ${pct(c.chg24)}`);
    if (dw) L("DEWAN AI", "VOTE", c.pair, `setuju beli, suara ${dw.total} \u2192 ${dewanTxt(dw)}`);
    const equity = cash + posValue();
    const riskPct = (c.lbl === "KUAT" ? CFG.RISK_PCT : CFG.RISK_PCT * 0.6) * (regimeSize || 1) * (dw && dw.total < CFG.DEWAN_FULL ? 0.7 : 1) * (ujiKecil ? 0.4 : 1) * hatiX();
    const size = Math.min(equity * riskPct, cash - HOLD_CAD);
    if (size < CFG.MIN_ORDER) {
      skipped++;
      L("SIZER", "SKIP", c.pair, `kas tidak cukup (${idr(cash)})`);
      continue;
    }
    L("SIZER", "SIZE", c.pair, `${c.lbl} \xB7 regime ${regime} \xD7${(regimeSize || 1).toFixed(2)} \xB7 ${(riskPct * 100).toFixed(1)}% \xD7 saldo ${idr(equity)} = ${idr(size)}`);
    const slip = (c.ask - c.last) / c.last;
    if (slip > CFG.SLIP_CAP) {
      skipped++;
      L("EXECUTOR", "SKIP", c.pair, `slippage ${pct(slip)} > batas ${pct(CFG.SLIP_CAP)}`);
      continue;
    }
    const qty = size * (1 - CFG.FEE) / c.ask;
    const reason = (c.omega ? c.omega + " \xB7 " : "") + `skor ${c.score} ${c.lbl} \xB7 vol ${c.mult.toFixed(1)}\xD7 \xB7 ${pct(c.chg15)} 15m \xB7 spread ${pct(c.spread)}` + (dw ? ` \xB7 Dewan AI ${dw.total} suara` : "") + (btcDayOk === false ? ` \xB7 BTC turun, peluang 2%+ ${Math.round(peluang2[c.pair] * 100)}%` : "");
    cash -= size;
    stmts.push(db.prepare(
      "INSERT INTO trades (pair, status, entry, qty, cost, slip_pct, peak, entry_reason, opened_at, sl_pct) VALUES (?, 'OPEN', ?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(c.pair, c.ask, qty, size, slip, c.ask, reason + ` \xB7 SL ${pct(-slFor(c))}`, now, slFor(c)));
    stillOpen.push({ pair: c.pair, qty, entry: c.ask });
    cool.add(c.pair);
    entered++;
    stmts.push(db.prepare("UPDATE signals SET taken = 1 WHERE pair = ? AND status = 'PENDING'").bind(c.pair));
    L("EXECUTOR", "ENTER", c.pair, `beli @ ${price(c.ask)} \xB7 ${idr(size)} \xB7 slip ${pct(slip)}`);
  }
  const equityNow = cash + posValue();
  const lastEq = await db.prepare("SELECT ts FROM equity ORDER BY id DESC LIMIT 1").first();
  if (closes > 0 || !lastEq || now - lastEq.ts >= 30 * 6e4) {
    stmts.push(db.prepare("INSERT INTO equity (ts, equity) VALUES (?, ?)").bind(now, equityNow));
  }
  let pump = null;
  try { pump = JSON.parse(cfg.cycle || "{}").pump || null; } catch (e) {}
  let pumpSemua = [];
  if (byEx && byEx.Gate) try { pump = await pumpScan(db, byEx.Gate, now, cfg); pumpSemua = pump.semua; delete pump.semua; } catch (e) { pump = { ...(pump || {}), error: e.message }; }
  const cycle = {
    ts: now,
    pump,
    source,
    running,
    src,
    sigNew,
    sigResolved,
    ex,
    radar: radarTop.map((r) => ({ pair: r.pair, ratio: r.ratio, lbl: r.lbl, n: r.n, mins: r.mins, bigB: r.bigB, bigS: r.bigS, ex: r.ex, mult: r.mult })),
    dewan: flagged.slice(0, 4).map((c) => ({ pair: c.pair, total: dewanOf[c.pair].total, ok: dewanOf[c.pair].ok, v: dewanOf[c.pair].v })),
    dewanExit: dewanExits,
    ramai, ramaiHist,
    early, whales: whales.slice(0, 5), vexp, preds: preds.slice(0, 6), aiN: aiHist.length, aiBase,
    regime: { name: regime, size: regimeSize, note: regimeNote, fng, fngHot, btcTrendUp },
    guard: { btc15, btc1h, marketBad, btcDayOk, dayPnl, dayHit, streakHit, streakUntil, learn, minScore: CFG.MIN_SCORE, dailyLoss: CFG.DAILY_LOSS },
    warm,
    universe: universe.length,
    flagged: flagged.length,
    filtered,
    skipped,
    entered,
    closes,
    equityBefore,
    equityNow,
    bids: Object.fromEntries(stillOpen.map((p) => [p.pair, (tickers[p.pair] || {}).bid || null])),
    watch: ["btc", "eth", "sol", "xant", "pepe", "doge", "pol", "vet", "xrp"].map((k) => tickers[k + "_idr"]).filter(Boolean).map((t) => ({ pair: t.pair, last: t.last, chg24: t.p24 > 0 ? t.last / t.p24 - 1 : 0 })),
    top: cands.filter((c) => c.mult !== null).sort((a, b) => b.score - a.score || b.mult - a.mult).slice(0, 8).map((c) => ({ pair: c.pair, mult: c.mult, chg15: c.chg15, chg1h: c.chg1h, chg4h: c.chg4h, spread: c.spread, score: c.score, lbl: c.lbl, flag: flagged.includes(c) }))
  };
  if (warm) cycle.top = universe.slice(0, 6).map((c) => ({ pair: c.pair, mult: null, chg15: null, spread: (c.ask - c.bid) / c.last, flag: false }));
  // kas dihitung ulang dari trade, jadi beli/jual manual & reset selama siklus tidak tertimpa
  stmts.push(simpanKas(db));
  stmts.push(cfgStmt(db, "src", src));
  if (fng) stmts.push(cfgStmt(db, "fng", JSON.stringify(fng)));
  if ((cfg.regime || "") !== regime) {
    stmts.push(cfgStmt(db, "regime", regime));
    L("MARKET REGIME", "SET", "-", `kondisi pasar: ${regime} \xB7 ${regimeNote}` + (fng ? ` \xB7 Fear&Greed ${fng.v} (${fng.cls})` : ""));
  }
  stmts.push(cfgStmt(db, "day_key", dayKey));
  stmts.push(cfgStmt(db, "day_eq", dayEq));
  stmts.push(cfgStmt(db, "src_note", srcNote || ""));
  stmts.push(cfgStmt(db, "cycle", JSON.stringify(cycle)));
  stmts.push(cfgStmt(db, "last_error", ""));
  stmts.push(db.prepare("DELETE FROM snap3 WHERE ts < ?").bind(now - 6 * 36e5));
  if (cfg.day_key !== dayKey) { // bersih-bersih cukup sekali sehari
    stmts.push(db.prepare("DELETE FROM log WHERE ts < ?").bind(now - 14 * 864e5));
    stmts.push(db.prepare("DELETE FROM signals WHERE ts < ?").bind(now - 60 * 864e5));
    stmts.push(db.prepare("DELETE FROM pump_log WHERE ts < ?").bind(now - 30 * 864e5));
  }
  await db.batch([...stmts, ...logs]);
  try { POLA = await muatPola(db, now); } catch (e) {}
  try {
    await antreCycle(env, { now, tickers, notif, jeda: cfg.hold_run === "0" });
  } catch (e) {
    galat.push(["hold", "daftar tunggu: " + e.message]);
  }
  try {
    await holdCycle(env, (byEx && byEx[ex]) || tickers, notif, tickers);
    if (cfg.hold_error) await cfgStmt(db, "hold_error", "").run();
  } catch (e) {
    galat.push(["hold", e.message]);
    try { await cfgStmt(db, "hold_error", e.message).run(); } catch (e2) {}
  }
  try {
    await xdipCycle(env, tickers, notif);
  } catch (e) {
    galat.push(["xdip", e.message]);
  }
  // PRE-PUMP BUYER 3% DIHAPUS (22 Des 2026): dari 54 trade hanya 3 kena +3%, ekuitas -7,3%;
  // data Pump Detector 385 sinyal: tidak ada pola yang rata-rata untung. Robot tidak dijalankan lagi.
  try {
    await mtfCycle(env, { now, tickers, radar: [...radarTop, ...Object.values(radar2 || {})], marketBad, btcDayOk, dayHit, notif });
  } catch (e) {
    galat.push(["mtf", e.message]);
    try { await cfgStmt(db, "mtf_error", e.message).run(); } catch (e2) {}
  }
  try {
    await bbCycle(env, { now, tickers, marketBad, btcDayOk, dayHit, notif });
  } catch (e) {
    galat.push(["bb", e.message]);
    try { await cfgStmt(db, "bb_error", e.message).run(); } catch (e2) {}
  }
  try {
    await pausCycle(env, { now, tickers, radar: [...radarTop, ...Object.values(radar2 || {})], marketBad, dayHit, notif });
  } catch (e) {
    galat.push(["paus", e.message]);
    try { await cfgStmt(db, "paus_error", e.message).run(); } catch (e2) {}
  }
  try {
    await aisCycle(env, { now, tickers, marketBad, dayHit, notif });
  } catch (e) {
    galat.push(["ais", e.message]);
    try { await cfgStmt(db, "ais_error", e.message).run(); } catch (e2) {}
  }
  try {
    await macdCycle(env, { now, tickers, marketBad, btcDayOk, dayHit, notif });
  } catch (e) {
    galat.push(["macd", e.message]);
    try { await cfgStmt(db, "macd_error", e.message).run(); } catch (e2) {}
  }
  try {
    await sahamCycle(env, { now, tickers, dayHit, notif });
  } catch (e) {
    galat.push(["saham", e.message]);
    try { await cfgStmt(db, "saham_error", e.message).run(); } catch (e2) {}
  }
  try {
    await holdSahamCycle(env, { now, tickers, notif });
    if (cfg.hsaham_error) await cfgStmt(db, "hsaham_error", "").run();
  } catch (e) {
    galat.push(["hsaham", e.message]);
    try { await cfgStmt(db, "hsaham_error", e.message).run(); } catch (e2) {}
  }
  try {
    const stmtC = [], logC = [];
    await cicilCycle(env, { now, mulai: mulaiSiklus, tickers, notif, stmts: stmtC, logs: logC });
    if (stmtC.length || logC.length) await db.batch([...stmtC, ...logC, simpanKas(db)]);
  } catch (e) {
    galat.push(["cicil", e.message]);
  }
  try { await evaluatorRun(env, db, now, cfg); } catch (e) { galat.push(["eval", e.message]); }
  if (ramaiBaru.length) {
    const usd = (v) => "$" + Math.round(v).toLocaleString("id-ID");
    const isi = ramaiBaru.map((x) => `\u{1F525} <b>${sym(x.pair)}</b> naik <b>${pct(x.naik)}</b> dlm ${x.dlm}\nHarga: ${price(x.harga)}\nPembeli: <b>${Math.round(x.ratio * 100)}%</b> (beli ${usd(x.buyUsd)} vs jual ${usd(x.sellUsd)} \xB7 ${x.n} transaksi / ${x.mins} mnt)\nVolume: ${x.mult.toFixed(1)}\xD7 rata-rata \xB7 24 jam ${pct(x.chg24 || 0)} \xB7 ${x.ex}` + ((x.chg24 || 0) >= 0.15 ? "\n\u26A0\uFE0F Sudah naik jauh dlm 24 jam, rawan pucuk" : ""));
    await kirimTelegram(env, "\u{1F525} <b>NAIK 1-3% \xB7 PEMBELI RAMAI</b>\n\n" + isi.join("\n\n") + (env.PUBLIC_URL ? "\n" + env.PUBLIC_URL : ""));
    // koin yang sama tidak diulang di pesan umum
    for (let i = notif.length - 1; i >= 0; i--) if ((notif[i].action === "NAIK" || notif[i].action === "HOT") && ramaiBaru.some((x) => x.pair === notif[i].pair)) notif.splice(i, 1);
  }
  if (notif.length) {
    const em = { ENTER: "\u{1F7E2} BELI", EXIT: "\u{1F534} JUAL", TAKE: "\u{1F7E1} JUAL SEPARUH", HOT: "\u{1F433} DIBORONG", EARLY: "\u{1F680} POTENSI PUMP", WHALE: "\u{1F40B} PAUS", BOOM: "\u{1F4A5} VOLUME MELEDAK", NAIK: "\u{1F4C8} NAIK", ERROR: "\u26A0\uFE0F", INFO: "\u{1F514} KABAR", "HATI-HATI": "\u26A0\uFE0F HATI-HATI", NORMAL: "\u2705 NORMAL" };
    const txt = "\u{1F6A8} <b>" + APP_NAMA + " " + APP_VERSI + "</b>\n\n" + notif.map((n) => em[n.action] + (n.pair && n.pair !== "-" ? " <b>" + sym(n.pair) + "</b>" : " <b>Gangguan sumber harga</b>") + "\n" + String(n.reason).replace(/[<>&]/g, "")).join("\n\n") +
      "\n\nSaldo " + idr(equityNow) + (env.PUBLIC_URL ? "\n" + env.PUBLIC_URL : "");
    await kirimTelegram(env, txt);
  }
  try {
    await m3Siklus(env, tickers, lolos);
  } catch (e) {
    galat.push(["m3", e.message]);
    try { await cfgStmt(db, "m3_error", e.message).run(); } catch (e2) {}
  }
  try { await dokterRun(env, { now, tickers, galat, sebelum: (holdJ(cfg.cycle || "null", null) || {}).ts || 0 }); } catch (e) { console.error("dokter", e); }
  return { ok: true, ...cycle };
}
__name(runCycle, "runCycle");
// ===================== MODE 3: ORDER UANG ASLI DI INDODAX =====================
// AI menyiapkan order, KAMU yang menyetujui (halaman /order).
//   - Usulan BELI: dari pemindai (lonjakan volume + momentum) yang lolos cek spread/pucuk/slippage,
//     hanya untuk koin yang ada di Indodax (daftar dicek dari indodax.com/api/pairs, cache 24 jam).
//     Berlaku 15 menit (sinyal kripto cepat basi). Saat disetujui, harga dicek ulang:
//     kalau sudah naik > 1% dari harga usulan, order dibatalkan.
//   - Usulan JUAL: tiap 5 menit posisi asli dicek pakai aturan yang sama dengan paper
//     (TP +3%, SL -1,5%, trailing, maks 12 jam). Berlaku 60 menit, lalu dibuat ulang bila masih perlu.
//   - Eksekusi: bila INDODAX_KEY + INDODAX_SECRET ada DAN INDODAX_KIRIM = "1" → order market dikirim
//     ke Indodax Trade API. Selain itu → instruksi manual, lalu tekan "Sudah terisi".
//   - Opsi "Jual otomatis" (default MATI): usulan JUAL langsung dieksekusi tanpa menunggu persetujuan.
//   - Batas: risiko total (default 3% modal, dihitung dari SL), maks per posisi (default 25%),
//     maks posisi terbuka (default 3), order minimal Rp10.000.
// Kunci API Indodax cukup izin "view" + "trade". JANGAN beri izin "withdraw".
const M3 = {
  TTL_BELI_MS: 15 * 60e3,
  TTL_JUAL_MS: 60 * 60e3,
  MAKS_NAIK: 0.01,
  MIN_ORDER: 10000,
  MAKS_SIMPAN: 150,
};
const M3_AKTIF = ['MENUNGGU', 'DISETUJUI', 'DIKIRIM', 'TERISI'];
const m3Koin = (pair) => String(pair).split('_')[0];
const m3Id = () => crypto.randomUUID().slice(0, 8);
const escH = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const m3Salah = (pesan) => Object.assign(new Error(pesan), { status: 400 });
// Angka format Indonesia: "50.010.000", "1.234,5", "0,15", juga "0.15" (harga koin di bawah Rp1)
const m3Angka = (x) => {
  let t = String(x ?? '').trim().replace(/\s|rp/gi, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if ((t.match(/\./g) || []).length > 1 || /^[1-9]\d{0,2}\.\d{3}$/.test(t)) t = t.replace(/\./g, '');
  const v = Number(t);
  return Number.isFinite(v) && v > 0 ? v : null;
};
const m3Desimal = (x) => { const v = Number(String(x ?? '').replace(',', '.')); return Number.isFinite(v) && v > 0 ? v : null; };

function m3Mode(env) {
  return env.INDODAX_KEY && env.INDODAX_SECRET && String(env.INDODAX_KIRIM || '') === '1' ? 'indodax_api' : 'manual';
}
function m3Url(env) {
  return String(env.PUBLIC_URL || 'https://asetkripto.hendraperli7.workers.dev').replace(/\/+$/, '');
}

async function m3CfgBaca(db) {
  const r = await db.prepare("SELECT v FROM config WHERE k = 'm3_cfg'").first();
  let s = {};
  try { s = r && r.v ? JSON.parse(r.v) : {}; } catch { s = {}; }
  return {
    aktif: s.aktif !== false,
    modal_idr: +s.modal_idr > 0 ? +s.modal_idr : null,
    risiko_persen: +s.risiko_persen > 0 ? +s.risiko_persen : 3,
    maks_posisi_persen: +s.maks_posisi_persen > 0 ? +s.maks_posisi_persen : 25,
    maks_posisi_terbuka: +s.maks_posisi_terbuka > 0 ? +s.maks_posisi_terbuka : 3,
    jual_otomatis: s.jual_otomatis === true,
  };
}
async function m3Baca(db) {
  const r = await db.prepare("SELECT v FROM config WHERE k = 'm3_order'").first();
  try { const d = r && r.v ? JSON.parse(r.v) : null; return d && Array.isArray(d.order) ? d : { order: [] }; } catch { return { order: [] }; }
}
async function m3Simpan(db, data) {
  const aktif = data.order.filter((o) => M3_AKTIF.includes(o.status));
  const selesai = data.order.filter((o) => !M3_AKTIF.includes(o.status)).slice(-Math.max(0, M3.MAKS_SIMPAN - aktif.length));
  data.order = [...aktif, ...selesai].sort((a, b) => a.dibuat - b.dibuat);
  await cfgStmt(db, 'm3_order', JSON.stringify(data)).run();
}

// ---------- Indodax Trade API (POST https://indodax.com/tapi, tanda tangan HMAC-SHA512) ----------
async function indodax(env, method, params = {}) {
  const isi = { method, timestamp: String(Date.now()), recvWindow: '15000' };
  for (const [k, v] of Object.entries(params)) if (v != null) isi[k] = String(v);
  const body = new URLSearchParams(isi).toString();
  const kunci = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(env.INDODAX_SECRET).trim()),
    { name: 'HMAC', hash: 'SHA-512' }, false, ['sign']);
  const ttd = await crypto.subtle.sign('HMAC', kunci, new TextEncoder().encode(body));
  const sign = [...new Uint8Array(ttd)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const r = await fetch('https://indodax.com/tapi', {
    method: 'POST',
    headers: { Key: String(env.INDODAX_KEY).trim(), Sign: sign, 'content-type': 'application/x-www-form-urlencoded', 'User-Agent': 'asetkripto-bot' },
    body,
  });
  let j = null;
  try { j = await r.json(); } catch { j = null; }
  if (!r.ok || !j || Number(j.success) !== 1) {
    const ket = (j && (j.error || j.error_code)) || ('HTTP ' + r.status);
    throw Object.assign(new Error('Indodax menolak: ' + String(ket).slice(0, 200)), { status: 502 });
  }
  return j.return || {};
}

async function kirimTelegram(env, text) {
  if (!env.TELEGRAM_TOKEN || !env.TELEGRAM_CHAT_ID || !text) return false;
  try {
    const r = await fetch('https://api.telegram.org/bot' + String(env.TELEGRAM_TOKEN).trim() + '/sendMessage', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: String(env.TELEGRAM_CHAT_ID).trim(), text, parse_mode: 'HTML', disable_web_page_preview: true }),
    });
    return r.ok;
  } catch { return false; }
}

// Risiko = nilai posisi × jarak stop loss (1,5%), untuk semua beli yang masih berjalan
function m3RisikoTerpakai(data) {
  return data.order.filter((o) => o.sisi === 'BUY' && M3_AKTIF.includes(o.status))
    .reduce((s, o) => s + (o.terisi ? o.terisi.harga * o.terisi.jumlah : o.nilai) * CFG.SL, 0);
}
function m3Ukuran(cfg, data, kas) {
  const batas = (cfg.modal_idr * cfg.risiko_persen) / 100;
  const sisa = batas - m3RisikoTerpakai(data);
  if (sisa <= 0) return { alasan: 'batas risiko ' + cfg.risiko_persen + '% sudah terpakai' };
  let nilai = Math.min((cfg.modal_idr * cfg.maks_posisi_persen) / 100, sisa / CFG.SL);
  if (kas != null) nilai = Math.min(nilai, kas * 0.995);
  nilai = Math.floor(nilai / 1000) * 1000;
  if (nilai < M3.MIN_ORDER) return { alasan: 'nilai order di bawah ' + idr(M3.MIN_ORDER) + (kas != null ? ' (saldo Rupiah Indodax ' + idr(kas) + ')' : '') };
  return { nilai, risiko: Math.round(nilai * CFG.SL) };
}

function m3Tutup(data, jual) {
  const induk = data.order.find((x) => x.id === jual.induk);
  if (!induk || !induk.terisi) return;
  induk.status = 'DITUTUP';
  induk.hasil_persen = jual.terisi ? +(((jual.terisi.harga / induk.terisi.harga) - 1) * 100).toFixed(2) : null;
  induk.hasil_rp = jual.terisi ? Math.round((jual.terisi.harga - induk.terisi.harga) * jual.terisi.jumlah) : null;
}

// Kirim order ke Indodax (market). Mengubah objek o di memori.
async function m3KirimIndodax(env, data, o) {
  const k = m3Koin(o.pair);
  if (o.sisi === 'BUY') {
    const r = await indodax(env, 'trade', { pair: o.pair, type: 'buy', order_type: 'market', idr: Math.floor(o.nilai), client_order_id: 'm3b' + o.id });
    const terima = +r['receive_' + k];
    const bayar = +r.spend_rp || o.nilai;
    o.broker = { order_id: r.order_id || null };
    if (terima > 0) {
      o.status = 'TERISI';
      o.terisi = { harga: bayar / terima, jumlah: terima, waktu: Date.now() };
      o.puncak = o.terisi.harga;
    } else {
      o.status = 'DIKIRIM';
    }
  } else {
    let jumlah = o.jumlah;
    try {
      const info = await indodax(env, 'getInfo');
      const saldo = +((info.balance || {})[k]);
      if (Number.isFinite(saldo)) jumlah = Math.min(jumlah, saldo);
    } catch { /* pakai jumlah tercatat */ }
    if (!(jumlah > 0)) throw m3Salah('Saldo ' + k.toUpperCase() + ' di Indodax kosong. Mungkin sudah dijual manual.');
    const qty = Math.floor(jumlah * 1e8) / 1e8;
    const r = await indodax(env, 'trade', { pair: o.pair, type: 'sell', order_type: 'market', [k]: qty.toFixed(8), client_order_id: 'm3s' + o.id });
    const dapat = +r.receive_rp || +r.receive_idr;
    o.broker = { order_id: r.order_id || null };
    o.status = 'SELESAI';
    o.terisi = { harga: dapat > 0 ? dapat / qty : o.harga_ref, jumlah: qty, waktu: Date.now(), perkiraan: !(dapat > 0) };
    m3Tutup(data, o);
  }
}

async function m3SetujuiData(env, data, o, cfg, opsi = {}) {
  if (o.status !== 'MENUNGGU') throw m3Salah('Order berstatus ' + o.status + ', tidak bisa disetujui');
  if (Date.now() > o.kedaluwarsa) { o.status = 'KEDALUWARSA'; throw m3Salah('Usulan sudah kedaluwarsa'); }
  const mode = m3Mode(env);
  if (o.sisi === 'BUY') {
    if (!cfg.aktif) throw m3Salah('Mode 3 sedang dimatikan');
    const t = (opsi.tickers || (await fetchTickers(env.DB)))[o.pair];
    if (t) {
      if (t.ask > o.harga_ref * (1 + M3.MAKS_NAIK)) {
        o.status = 'DIBATALKAN';
        o.catatan_status = 'Harga sudah naik ' + pct(t.ask / o.harga_ref - 1) + ' dari usulan (batas +1%). Dibatalkan agar tidak kejar pucuk.';
        throw m3Salah(o.catatan_status);
      }
      o.harga_ref = t.ask;
    }
  }
  o.disetujui = Date.now();
  if (opsi.otomatis) o.otomatis = true;
  if (mode === 'indodax_api') {
    try {
      await m3KirimIndodax(env, data, o);
    } catch (e) {
      o.status = 'GAGAL';
      o.catatan_status = e.message;
      throw e;
    }
  } else {
    o.status = 'DISETUJUI';
    o.instruksi = o.sisi === 'BUY'
      ? 'Buka Indodax > ' + sym(o.pair) + '/IDR > Beli > Market. Nominal ' + idr(o.nilai) + '. Setelah terisi, isi harga rata-rata & jumlah koin di bawah lalu tekan "Sudah terisi".'
      : 'Buka Indodax > ' + sym(o.pair) + '/IDR > Jual > Market. Jumlah ' + o.jumlah + ' ' + sym(o.pair) + ' (semua). Setelah terjual, isi harga & jumlah lalu tekan "Sudah terisi".';
  }
  return { disetujui: true, mode, order: o };
}

// Daftar koin yang bisa diperdagangkan di Indodax (cache 24 jam). null = tidak bisa dicek.
async function m3PasanganIndodax(db) {
  const r = await db.prepare("SELECT v FROM config WHERE k = 'm3_pasangan'").first();
  let c = null;
  try { c = r && r.v ? JSON.parse(r.v) : null; } catch { c = null; }
  if (c && Date.now() - c.ts < 24 * 3600e3) return c.daftar ? new Set(c.daftar) : null;
  let daftar = null;
  try {
    const res = await fetch('https://indodax.com/api/pairs', { headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' } });
    if (res.ok) {
      const j = await res.json();
      const x = (Array.isArray(j) ? j : []).map((p) => String(p.ticker_id || p.id || '').toLowerCase()).filter((p) => p.endsWith('_idr'));
      if (x.length > 20) daftar = x;
    }
  } catch { daftar = null; }
  // gagal dicek → coba lagi 1 jam lagi
  await cfgStmt(db, 'm3_pasangan', JSON.stringify({ ts: daftar ? Date.now() : Date.now() - 23 * 3600e3, daftar })).run();
  return daftar ? new Set(daftar) : null;
}

// Dipanggil di akhir setiap siklus cron (tiap 5 menit)
async function m3Siklus(env, tickers, lolos) {
  const db = env.DB;
  const cfg = await m3CfgBaca(db);
  const data = await m3Baca(db);
  const mode = m3Mode(env);
  const now = Date.now();
  const pesan = [];
  let ubah = false;

  for (const o of data.order) {
    if (o.status === 'MENUNGGU' && now > o.kedaluwarsa) { o.status = 'KEDALUWARSA'; ubah = true; }
  }

  // Order DIKIRIM yang belum ada hasilnya: cek ke Indodax
  if (mode === 'indodax_api') {
    for (const o of data.order.filter((x) => x.status === 'DIKIRIM' && x.broker && x.broker.order_id)) {
      try {
        const r = await indodax(env, 'getOrder', { pair: o.pair, order_id: o.broker.order_id });
        const od = r.order || {};
        const st = String(od.status || '').toLowerCase();
        if (st === 'filled') {
          const jml = +od['receive_' + m3Koin(o.pair)] || (o.nilai / o.harga_ref);
          o.status = 'TERISI';
          o.terisi = { harga: o.nilai / jml, jumlah: jml, waktu: now, perkiraan: true };
          o.puncak = o.terisi.harga;
          ubah = true;
        } else if (st === 'cancelled' || st === 'canceled') {
          o.status = 'GAGAL'; o.catatan_status = 'Dibatalkan di Indodax'; ubah = true;
        }
      } catch (e) { o.broker.error = e.message; }
    }
  }

  // Cek posisi asli: perlu dijual?
  for (const o of data.order.filter((x) => x.sisi === 'BUY' && x.status === 'TERISI')) {
    if (data.order.some((x) => x.induk === o.id && M3_AKTIF.includes(x.status))) continue;
    const t = tickers[o.pair];
    if (!t) continue;
    const masuk = o.terisi.harga, bid = t.bid;
    const puncak = Math.max(o.puncak || masuk, bid);
    if (puncak !== o.puncak) { o.puncak = puncak; ubah = true; }
    const g = bid / masuk - 1, pg = puncak / masuk - 1, dariPuncak = bid / puncak - 1;
    let alasan = null;
    if (g >= CFG.TP) alasan = 'take profit ' + pct(g);
    else if (g <= -CFG.SL) alasan = 'stop loss ' + pct(g);
    else if (pg >= CFG.TRAIL_START && dariPuncak <= -CFG.TRAIL_GAP) alasan = 'trailing stop · puncak ' + pct(pg) + ', turun ' + pct(dariPuncak);
    else if (now - o.terisi.waktu >= CFG.MAX_HOLD_MS) alasan = 'batas waktu 12 jam · ' + pct(g);
    if (!alasan) continue;
    const u = {
      id: m3Id(), sisi: 'SELL', pair: o.pair, induk: o.id, dibuat: now, kedaluwarsa: now + M3.TTL_JUAL_MS,
      harga_ref: bid, jumlah: o.terisi.jumlah, nilai: Math.round(bid * o.terisi.jumlah), alasan: [alasan],
      perkiraan_persen: +(g * 100).toFixed(2), status: 'MENUNGGU',
    };
    data.order.push(u);
    ubah = true;
    if (cfg.jual_otomatis && mode === 'indodax_api') {
      try {
        await m3SetujuiData(env, data, u, cfg, { otomatis: true, tickers });
        pesan.push('🤖🔴 <b>JUAL OTOMATIS ' + sym(u.pair) + '</b> · ' + escH(alasan) + '\nTerjual ' + u.terisi.jumlah + ' @ ' + price(u.terisi.harga) +
          (u.hasil_persen != null ? '' : '') + ' (≈' + idr(u.terisi.harga * u.terisi.jumlah) + ')');
      } catch (e) {
        pesan.push('⚠️ <b>Jual otomatis ' + sym(u.pair) + ' GAGAL</b>: ' + escH(e.message) + '\nCek dan jual manual di Indodax!');
      }
    } else {
      pesan.push('🔴 <b>JUAL ' + sym(u.pair) + ' sekarang</b> · ' + escH(alasan) + '\n   ' + u.jumlah + ' ' + sym(u.pair) + ' ≈ ' + idr(u.nilai) + ' @ ' + price(bid));
    }
  }

  // Usulan BELI baru dari pemindai
  if (cfg.aktif && cfg.modal_idr && lolos.length) {
    const dipegang = new Set(data.order.filter((x) => M3_AKTIF.includes(x.status)).map((x) => x.pair));
    let slot = cfg.maks_posisi_terbuka - data.order.filter((x) => x.sisi === 'BUY' && M3_AKTIF.includes(x.status)).length;
    const diIndodax = slot > 0 ? await m3PasanganIndodax(db) : null;
    let kas = null;
    if (mode === 'indodax_api' && slot > 0) {
      try { kas = +((await indodax(env, 'getInfo')).balance || {}).idr; if (!Number.isFinite(kas)) kas = null; } catch { kas = null; }
    }
    for (const c of lolos) {
      if (slot <= 0) break;
      if (dipegang.has(c.pair)) continue;
      if (diIndodax && !diIndodax.has(c.pair)) continue; // koin tidak ada di Indodax
      const uk = m3Ukuran(cfg, data, kas);
      if (!uk.nilai) break;
      const u = {
        id: m3Id(), sisi: 'BUY', pair: c.pair, dibuat: now, kedaluwarsa: now + M3.TTL_BELI_MS,
        harga_ref: c.ask, nilai: uk.nilai, risiko: uk.risiko, tp: c.ask * (1 + CFG.TP), sl: c.ask * (1 - CFG.SL),
        alasan: diIndodax ? [c.alasan] : [c.alasan, 'Daftar koin Indodax tidak bisa dicek: pastikan ' + sym(c.pair) + '/IDR ada di Indodax'], status: 'MENUNGGU',
      };
      data.order.push(u);
      dipegang.add(c.pair);
      slot--;
      if (kas != null) kas -= uk.nilai;
      ubah = true;
      pesan.push('🟢 <b>BELI ' + sym(u.pair) + '</b> ' + idr(u.nilai) + ' @ ±' + price(u.harga_ref) + '\n   TP ' + price(u.tp) + ' · SL ' + price(u.sl) +
        ' · risiko ' + idr(u.risiko) + '\n   ' + escH(c.alasan));
    }
  }

  if (ubah) await m3Simpan(db, data);
  if (pesan.length) {
    await kirimTelegram(env, '🪙 <b>Mode 3 Kripto</b>\n' + pesan.join('\n\n') +
      '\n\nHarga acuan dari OKX/KuCoin/Gate (dikonversi ke Rupiah); harga di Indodax bisa sedikit beda.\nSetujui/tolak: ' + m3Url(env) + '/order\nUsulan beli berlaku 15 menit, jual 60 menit.');
  }
  return { pesan: pesan.length };
}

async function m3Status(env) {
  const db = env.DB;
  const cfg = await m3CfgBaca(db);
  const data = await m3Baca(db);
  const now = Date.now();
  let ubah = false;
  for (const o of data.order) if (o.status === 'MENUNGGU' && now > o.kedaluwarsa) { o.status = 'KEDALUWARSA'; ubah = true; }
  if (ubah) await m3Simpan(db, data);
  let harga = {};
  try { harga = await fetchTickers(db); } catch { harga = {}; }
  const terpakai = m3RisikoTerpakai(data);
  const batas = cfg.modal_idr ? (cfg.modal_idr * cfg.risiko_persen) / 100 : null;
  const tutup = data.order.filter((o) => o.status === 'DITUTUP' && o.hasil_persen != null);
  return {
    mode: m3Mode(env),
    indodax_kunci_ada: !!(env.INDODAX_KEY && env.INDODAX_SECRET),
    telegram_ada: !!(env.TELEGRAM_TOKEN && env.TELEGRAM_CHAT_ID),
    pengaturan: cfg,
    risiko: { batas_rp: batas, terpakai_rp: Math.round(terpakai), sisa_rp: batas == null ? null : Math.max(0, Math.round(batas - terpakai)) },
    statistik: {
      posisi_ditutup: tutup.length,
      menang: tutup.filter((o) => o.hasil_persen > 0).length,
      total_rp: tutup.reduce((s, o) => s + (o.hasil_rp || 0), 0),
    },
    order: data.order.slice().reverse().map((o) => ({ ...o, harga_kini: harga[o.pair] ? harga[o.pair].bid : null })),
  };
}

async function m3Ubah(env, b, aksi) {
  const db = env.DB;
  const data = await m3Baca(db);
  const cfg = await m3CfgBaca(db);
  const o = data.order.find((x) => x.id === String(b.id || ''));
  if (!o) throw m3Salah('Order tidak ditemukan');
  let hasil = { ok: true };
  try {
    if (aksi === 'setujui') hasil = await m3SetujuiData(env, data, o, cfg, {});
    else if (aksi === 'tolak') {
      if (o.status !== 'MENUNGGU') throw m3Salah('Hanya order MENUNGGU yang bisa ditolak');
      o.status = 'DITOLAK';
    } else if (aksi === 'batal') {
      if (o.status !== 'DISETUJUI') throw m3Salah('Hanya order DISETUJUI (manual) yang bisa dibatalkan');
      o.status = 'DIBATALKAN';
    } else if (aksi === 'terisi') {
      if (o.status !== 'DISETUJUI') throw m3Salah('Order harus disetujui dulu');
      const harga = m3Angka(b.harga), jumlah = m3Desimal(b.jumlah);
      if (!harga) throw m3Salah('Isi harga rata-rata (Rp per koin)');
      if (!jumlah) throw m3Salah('Isi jumlah koin');
      o.terisi = { harga, jumlah, waktu: Date.now() };
      if (o.sisi === 'BUY') { o.status = 'TERISI'; o.puncak = harga; }
      else { o.status = 'SELESAI'; m3Tutup(data, o); }
    } else if (aksi === 'hapus') {
      if (o.status !== 'TERISI' || (o.broker && o.broker.order_id)) throw m3Salah('Hanya catatan TERISI manual yang bisa dihapus');
      if (String(b.konfirmasi || '').trim().toUpperCase() !== sym(o.pair)) throw m3Salah('Ketik kode koin (' + sym(o.pair) + ') untuk konfirmasi');
      o.status = 'DIHAPUS';
      o.catatan_status = 'Dihapus manual (salah input)';
    } else if (aksi === 'pulihkan') {
      if (o.status !== 'DIHAPUS' || !o.terisi) throw m3Salah('Hanya catatan DIHAPUS yang bisa dipulihkan');
      o.status = 'TERISI';
      o.catatan_status = null;
    } else throw m3Salah('Aksi tidak dikenal');
  } finally {
    await m3Simpan(db, data);
  }
  return hasil;
}

async function m3Atur(env, b) {
  const r = await env.DB.prepare("SELECT v FROM config WHERE k = 'm3_cfg'").first();
  let c = {};
  try { c = r && r.v ? JSON.parse(r.v) : {}; } catch { c = {}; }
  if (b.modal_idr != null && b.modal_idr !== '') {
    const v = m3Angka(b.modal_idr);
    if (!v || v < M3.MIN_ORDER) throw m3Salah('Modal minimal Rp10.000');
    c.modal_idr = v;
  }
  const rentang = (k, min, maks, label, bulat) => {
    if (b[k] == null || b[k] === '') return;
    const v = Number(String(b[k]).replace(',', '.'));
    if (!(v >= min && v <= maks) || (bulat && !Number.isInteger(v))) throw m3Salah(label + ' harus ' + min + '-' + maks);
    c[k] = v;
  };
  rentang('risiko_persen', 0.5, 10, 'Batas risiko total (%)');
  rentang('maks_posisi_persen', 5, 100, 'Maks per posisi (%)');
  rentang('maks_posisi_terbuka', 1, 10, 'Maks posisi terbuka', true);
  if (b.aktif != null) c.aktif = !!b.aktif;
  if (b.jual_otomatis === true) {
    if (m3Mode(env) !== 'indodax_api') throw m3Salah('Jual otomatis butuh INDODAX_KEY, INDODAX_SECRET dan INDODAX_KIRIM = 1');
    c.jual_otomatis = true;
  } else if (b.jual_otomatis === false) c.jual_otomatis = false;
  await cfgStmt(env.DB, 'm3_cfg', JSON.stringify(c)).run();
  return { tersimpan: true, pengaturan: await m3CfgBaca(env.DB) };
}

// Darurat: matikan usulan, tolak semua yang menunggu, jual semua posisi asli (API)
async function m3JualSemua(env) {
  const db = env.DB;
  const r = await db.prepare("SELECT v FROM config WHERE k = 'm3_cfg'").first();
  let c = {};
  try { c = r && r.v ? JSON.parse(r.v) : {}; } catch { c = {}; }
  c.aktif = false;
  await cfgStmt(db, 'm3_cfg', JSON.stringify(c)).run();
  const cfg = await m3CfgBaca(db);
  const data = await m3Baca(db);
  const lap = { ditolak: 0, dijual: [], gagal: [] };
  for (const o of data.order) if (o.status === 'MENUNGGU') { o.status = 'DITOLAK'; lap.ditolak++; }
  if (m3Mode(env) === 'indodax_api') {
    const now = Date.now();
    for (const o of data.order.filter((x) => x.sisi === 'BUY' && x.status === 'TERISI')) {
      if (data.order.some((x) => x.induk === o.id && M3_AKTIF.includes(x.status))) continue;
      const u = { id: m3Id(), sisi: 'SELL', pair: o.pair, induk: o.id, dibuat: now, kedaluwarsa: now + M3.TTL_JUAL_MS,
        harga_ref: o.puncak || o.terisi.harga, jumlah: o.terisi.jumlah, nilai: 0, alasan: ['Darurat: jual semua'], status: 'MENUNGGU' };
      data.order.push(u);
      try { await m3SetujuiData(env, data, u, cfg, { otomatis: true }); lap.dijual.push(sym(o.pair)); }
      catch (e) { lap.gagal.push(sym(o.pair) + ': ' + e.message); }
    }
  }
  await m3Simpan(db, data);
  await kirimTelegram(env, '🛑 <b>Mode 3 Kripto dihentikan</b>' + (lap.dijual.length ? '\nDijual: ' + lap.dijual.join(', ') : '') +
    (lap.gagal.length ? '\n⚠️ Gagal: ' + escH(lap.gagal.join('; ')) + '\nCek langsung di Indodax!' : ''));
  return lap;
}

async function m3Api(request, env, url) {
  if (!env.ADMIN_KEY) return json({ error: 'ADMIN_KEY belum diatur di Cloudflare' }, 503);
  if (!authed(request, env)) return json({ error: 'Tidak diizinkan' }, 401);
  try {
    if (request.method === 'GET' && url.pathname === '/api/m3') return json(await m3Status(env));
    if (request.method !== 'POST') return json({ error: 'Rute tidak ditemukan' }, 404);
    let b = {};
    try { b = (await request.json()) || {}; } catch { b = {}; }
    const aksi = url.pathname.replace('/api/m3/', '');
    if (aksi === 'atur') return json(await m3Atur(env, b));
    if (aksi === 'jual_semua') return json(await m3JualSemua(env));
    if (['setujui', 'tolak', 'batal', 'terisi', 'hapus', 'pulihkan'].includes(aksi)) return json(await m3Ubah(env, b, aksi));
    return json({ error: 'Rute tidak ditemukan' }, 404);
  } catch (e) {
    return json({ error: e.message || 'Terjadi kesalahan' }, e.status || 500);
  }
}

const ORDER_HTML = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Order Mode 3 Kripto</title><meta name="theme-color" content="#0b1220">
<style>
*{box-sizing:border-box}body{margin:0;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#0b1220;color:#e5e9f0}
main{max-width:680px;margin:0 auto;padding:14px}h1{font-size:20px;margin:6px 0 2px}.mut{color:#93a1b8;font-size:13px}
.kartu{background:#121b2e;border:1px solid #22304a;border-radius:12px;padding:12px;margin:10px 0}
.baris{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.b{font-weight:700}
.buy{color:#34d399}.sell{color:#f87171}.tag{font-size:12px;padding:2px 8px;border-radius:99px;background:#22304a}
button{font:inherit;border:0;border-radius:9px;padding:10px 14px;margin:6px 6px 0 0;cursor:pointer;background:#2563eb;color:#fff}
button.ok{background:#059669}button.no{background:#374151}button.war{background:#b91c1c}button:disabled{opacity:.5}
input{font:inherit;padding:9px;border-radius:8px;border:1px solid #22304a;background:#0b1220;color:#e5e9f0;width:100%;margin:4px 0}
label{display:block;font-size:13px;color:#93a1b8;margin-top:6px}
.err{color:#fca5a5;margin:8px 0}.meter{height:8px;background:#22304a;border-radius:99px;overflow:hidden;margin:6px 0}.meter i{display:block;height:100%;background:#f59e0b}
ul{margin:6px 0 0 18px;padding:0}a{color:#93c5fd}.up{color:#34d399}.down{color:#f87171}
</style></head><body><main>
<a href="/">← Dashboard kripto</a><h1>Order Mode 3 · Kripto (Indodax)</h1><div class="mut">AI menyiapkan order uang asli, kamu yang menyetujui. Usulan beli berlaku 15 menit.</div>
<div id="isi"></div></main>
<script>
var K="";try{K=localStorage.getItem("ak_key")||""}catch(e){}
var $=function(s){return document.querySelector(s)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function rp(x){return x==null?"-":"Rp"+Math.round(x).toLocaleString("id-ID")}
function hg(x){return x==null?"-":(x>=1?"Rp"+Number(x).toLocaleString("id-ID",{maximumFractionDigits:x<100?4:0}):"Rp"+Number(x).toPrecision(4))}
function sym(p){return String(p||"").replace("_idr","").toUpperCase()}
function api(p,b){return fetch(p,{method:b?"POST":"GET",headers:{"x-key":K,"content-type":"application/json"},body:b?JSON.stringify(b):undefined})
 .then(function(r){return r.json().then(function(d){if(!r.ok){var e=new Error(d.error||("Galat "+r.status));e.status=r.status;throw e}return d})})}
function masuk(){var w=$("#isi");w.textContent="";var k=el("div","kartu");k.appendChild(el("div","b","Masukkan ADMIN_KEY"));
 var i=el("input");i.type="password";k.appendChild(i);var b=el("button",null,"Masuk");b.onclick=function(){K=i.value.trim();try{localStorage.setItem("ak_key",K)}catch(e){}muat()};k.appendChild(b);w.appendChild(k)}
function pesan(t,err){var d=el("div",err?"err":"mut",t);$("#isi").prepend(d);window.scrollTo(0,0);setTimeout(function(){d.remove()},9000)}
function aksi(p,b,btn){if(btn)btn.disabled=true;return api(p,b).then(function(r){muat();return r}).catch(function(e){if(btn)btn.disabled=false;pesan(e.message,true);muat()})}
function muat(){if(!K)return masuk();api("/api/m3").then(tampil).catch(function(e){if(e.status===401){K="";try{localStorage.removeItem("ak_key")}catch(x){}return masuk()}$("#isi").textContent=e.message})}
function inp(s,lbl,val,ph){s.appendChild(el("label",null,lbl));var i=el("input");i.inputMode="decimal";if(val!=null)i.value=val;if(ph)i.placeholder=ph;s.appendChild(i);return i}
function tampil(d){var w=$("#isi");w.textContent="";var c=d.pengaturan,r=d.risiko;
 var s=el("div","kartu");s.appendChild(el("div","b",d.mode==="indodax_api"?"Eksekusi: langsung ke Indodax API setelah kamu setujui":"Eksekusi: manual di aplikasi Indodax setelah disetujui"));
 if(!d.telegram_ada)s.appendChild(el("div","err","Telegram belum dipasang (TELEGRAM_TOKEN & TELEGRAM_CHAT_ID). Usulan hanya terlihat di halaman ini."));
 if(!c.modal_idr)s.appendChild(el("div","err","Isi modal dulu supaya AI bisa menghitung ukuran order."));
 s.appendChild(el("div","mut","Modal "+rp(c.modal_idr)+" · risiko total "+c.risiko_persen+"% · maks/posisi "+c.maks_posisi_persen+"% · maks "+c.maks_posisi_terbuka+" posisi · "+(c.aktif?"AKTIF":"DIMATIKAN")+(c.jual_otomatis?" · JUAL OTOMATIS":"")));
 if(r.batas_rp){var mt=el("div","meter"),f=el("i");f.style.width=Math.min(100,r.terpakai_rp/r.batas_rp*100)+"%";mt.appendChild(f);s.appendChild(mt);
  s.appendChild(el("div","mut","Risiko terpakai "+rp(r.terpakai_rp)+" dari "+rp(r.batas_rp)+" (sisa "+rp(r.sisa_rp)+")"))}
 var im=inp(s,"Modal untuk Mode 3 (Rupiah)",c.modal_idr,"mis. 500000");
 var ip=inp(s,"Maks per posisi (% modal, 5-100)",c.maks_posisi_persen);
 var io=inp(s,"Maks posisi terbuka (1-10)",c.maks_posisi_terbuka);
 var sv=el("button",null,"Simpan");sv.onclick=function(){aksi("/api/m3/atur",{modal_idr:im.value,maks_posisi_persen:ip.value,maks_posisi_terbuka:io.value},sv).then(function(x){if(x)pesan("Tersimpan.")})};s.appendChild(sv);
 var on=el("button",c.aktif?"no":"ok",c.aktif?"Matikan usulan baru":"Aktifkan usulan");on.onclick=function(){aksi("/api/m3/atur",{aktif:!c.aktif},on)};s.appendChild(on);
 if(d.mode==="indodax_api"){var ja=el("button",c.jual_otomatis?"no":"ok",c.jual_otomatis?"Matikan jual otomatis":"Nyalakan jual otomatis (TP/SL)");
  ja.onclick=function(){if(c.jual_otomatis||confirm("Usulan JUAL (take profit / stop loss / trailing) akan langsung dieksekusi di Indodax tanpa menunggu persetujuanmu. Lanjut?"))aksi("/api/m3/atur",{jual_otomatis:!c.jual_otomatis},ja)};s.appendChild(ja);
  var js=el("button","war","🛑 Hentikan + jual semua posisi bot");js.onclick=function(){if(confirm("Matikan usulan dan jual market SEMUA posisi Mode 3 di Indodax sekarang?"))aksi("/api/m3/jual_semua",{},js).then(function(x){if(x)pesan("Dijual: "+(x.dijual.join(", ")||"-")+(x.gagal.length?" · gagal: "+x.gagal.join("; "):""),!!x.gagal.length)})};s.appendChild(js)}
 w.appendChild(s);
 var st=d.statistik;if(st.posisi_ditutup)w.appendChild(el("div","mut","Posisi ditutup: "+st.posisi_ditutup+" · menang "+st.menang+" · total "+rp(st.total_rp)));
 var urut={MENUNGGU:0,DISETUJUI:1,DIKIRIM:1,TERISI:2};
 d.order.sort(function(a,b){var x=urut[a.status]==null?9:urut[a.status],y=urut[b.status]==null?9:urut[b.status];return x-y||b.dibuat-a.dibuat});
 if(!d.order.length)w.appendChild(el("div","kartu mut","Belum ada order. Usulan muncul otomatis saat pemindai menemukan lonjakan volume + momentum (dicek tiap 5 menit)."));
 d.order.slice(0,40).forEach(function(o){var k=el("div","kartu"),h=el("div","baris");
  h.appendChild(el("span","b "+(o.sisi==="BUY"?"buy":"sell"),(o.sisi==="BUY"?"BELI ":"JUAL ")+sym(o.pair)+(o.otomatis?" 🤖":"")));h.appendChild(el("span","tag",o.status));k.appendChild(h);
  if(o.sisi==="BUY")k.appendChild(el("div",null,rp(o.nilai)+" @ ±"+hg(o.harga_ref)));else k.appendChild(el("div",null,o.jumlah+" "+sym(o.pair)+" @ ±"+hg(o.harga_ref)+(o.perkiraan_persen!=null?" ("+(o.perkiraan_persen>0?"+":"")+o.perkiraan_persen+"%)":"")));
  if(o.sisi==="BUY"&&o.tp)k.appendChild(el("div","mut","TP "+hg(o.tp)+" · SL "+hg(o.sl)+" · risiko "+rp(o.risiko)));
  if(o.terisi){var g=o.sisi==="BUY"&&o.status==="TERISI"&&o.harga_kini?(o.harga_kini/o.terisi.harga-1)*100:null;
   k.appendChild(el("div","mut","Terisi "+hg(o.terisi.harga)+" × "+o.terisi.jumlah+(o.terisi.perkiraan?" (perkiraan)":"")+(g!=null?" · kini "+hg(o.harga_kini)+" ("+(g>0?"+":"")+g.toFixed(2)+"%)":"")+(o.hasil_persen!=null?" · hasil "+o.hasil_persen+"% ("+rp(o.hasil_rp)+")":"")))}
  if(o.alasan&&o.alasan.length){var u=el("ul","mut");o.alasan.forEach(function(a){u.appendChild(el("li",null,a))});k.appendChild(u)}
  if(o.instruksi&&o.status==="DISETUJUI")k.appendChild(el("div","kartu",o.instruksi));
  if(o.catatan_status)k.appendChild(el("div","err",o.catatan_status));
  if(o.status==="MENUNGGU"){var sisa=Math.max(0,Math.round((o.kedaluwarsa-Date.now())/60000));k.appendChild(el("div","mut","Berlaku "+sisa+" menit lagi"));
   var y=el("button","ok","Setujui");y.onclick=function(){if(confirm((o.sisi==="BUY"?"BELI "+sym(o.pair)+" "+rp(o.nilai):"JUAL "+o.jumlah+" "+sym(o.pair))+"?"))aksi("/api/m3/setujui",{id:o.id},y).then(function(x){if(x)pesan(x.mode==="indodax_api"?"Order dikirim ke Indodax.":"Disetujui. Jalankan di aplikasi Indodax.")})};
   var n=el("button","no","Tolak");n.onclick=function(){aksi("/api/m3/tolak",{id:o.id},n)};k.appendChild(y);k.appendChild(n)}
  if(o.status==="DISETUJUI"){var ih=inp(k,"Harga rata-rata (Rp per koin)",null,"lihat riwayat order Indodax"),ij=inp(k,"Jumlah koin",null,o.sisi==="SELL"?String(o.jumlah):"mis. 0.0123");
   var t=el("button","ok","Sudah terisi");t.onclick=function(){aksi("/api/m3/terisi",{id:o.id,harga:ih.value,jumlah:ij.value},t)};k.appendChild(t);
   var bt=el("button","no","Batalkan");bt.onclick=function(){if(confirm("Batalkan order ini?"))aksi("/api/m3/batal",{id:o.id},bt)};k.appendChild(bt)}
  if(o.status==="TERISI"&&!(o.broker&&o.broker.order_id)){var hp=el("button","no","Hapus catatan (salah input)");hp.onclick=function(){var t2=prompt("Hapus catatan "+sym(o.pair)+"? HANYA jika koin ini TIDAK dibeli di Indodax. Ketik "+sym(o.pair)+" untuk konfirmasi.");if(t2)aksi("/api/m3/hapus",{id:o.id,konfirmasi:t2},hp)};k.appendChild(hp)}
  if(o.status==="DIHAPUS"){var pl=el("button","ok","Pulihkan (koin ini memang dibeli)");pl.onclick=function(){aksi("/api/m3/pulihkan",{id:o.id},pl)};k.appendChild(pl)}
  w.appendChild(k)});
 w.appendChild(el("div","mut","Sinyal dari lonjakan volume + momentum, bukan jaminan untung. Kripto bergerak cepat: cek Telegram dan putuskan sendiri setiap order."))}
muat();setInterval(function(){if(K&&!document.querySelector("input:focus"))muat()},60000);
</script></body></html>`;


async function manualBuy(env, b) {
  const db = env.DB;
  await ensureSchema(db);
  let pair = String(b.pair || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  pair = pair.replace(/idr$/, "");
  if (!pair) return { ok: false, error: "isi nama koin, mis. BTC" };
  pair += "_idr";
  const now = Date.now();
  if (b.jenis === "asli") {
    const harga = m3Angka(b.harga), jumlah = m3Desimal(b.jumlah);
    if (!harga || !jumlah) return { ok: false, error: "isi harga beli rata-rata dan jumlah koin" };
    const data = await m3Baca(db);
    if (data.order.some((o) => o.pair === pair && M3_AKTIF.includes(o.status))) return { ok: false, error: sym(pair) + " sudah ada di daftar posisi Mode 3" };
    const nilai = Math.round(harga * jumlah);
    data.order.push({ id: m3Id(), sisi: "BUY", pair, dibuat: now, kedaluwarsa: now, harga_ref: harga, nilai, risiko: Math.round(nilai * CFG.SL),
      tp: harga * (1 + CFG.TP), sl: harga * (1 - CFG.SL), alasan: ["dibeli manual oleh Anda di Indodax"], status: "TERISI",
      terisi: { harga, jumlah, waktu: now }, puncak: harga, manual: true });
    await m3Simpan(db, data);
    await db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "YOU", "MANUAL", pair,
      `posisi asli dicatat: ${jumlah} ${sym(pair)} @ ${price(harga)} (${idr(nilai)}) \xB7 bot pantau TP/SL & usul jual`).run();
    return { ok: true };
  }
  let tk;
  try { tk = (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  const t = tk[pair];
  // bukan kripto: coba sebagai saham Amerika / Indonesia (dikelola Robot Saham)
  if (!t) return await sahamBeliManual(env, sym(pair), b.nominal);
  const cfg = await getCfg(db);
  let cash = await hitungKas(db);
  const open = (await db.prepare("SELECT t.pair, t.qty, t.entry FROM trades t WHERE status = 'OPEN'").all()).results;
  if (open.some((p) => p.pair === pair)) return { ok: false, error: "sudah punya posisi " + sym(pair) };
  const mtfOpen = (await posisiLain(db, ["trades"]));
  const equity = cash + open.reduce((s, p) => s + p.qty * ((tk[p.pair] || {}).bid || p.entry), 0) + mtfNilai(mtfOpen, tk);
  const size = Math.min(m3Angka(b.nominal) || equity * CFG.RISK_PCT, cash);
  if (size < CFG.MIN_ORDER) return { ok: false, error: "kas tidak cukup (" + idr(cash) + ")" };
  const slip = (t.ask - t.last) / t.last;
  const qty = size * (1 - CFG.FEE) / t.ask;
  await db.batch([
    db.prepare("INSERT INTO trades (pair, status, entry, qty, cost, slip_pct, peak, entry_reason, opened_at) VALUES (?, 'OPEN', ?, ?, ?, ?, ?, ?, ?)").bind(pair, t.ask, qty, size, slip, t.ask, "manual oleh Anda", now),
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "YOU", "MANUAL", pair, `beli manual @ ${price(t.ask)} \xB7 ${idr(size)} \xB7 bot pantau TP/SL`)
  ]);
  const bh = holdJ(cfg.btc_hati || "null", null);
  return bh && bh.on ? { ok: true, peringatan: "Hati-hati, BTC sedang turun (" + bh.alasan + "). Pertimbangkan nominal lebih kecil." } : { ok: true };
}
__name(manualBuy, "manualBuy");
// ===================== SUPER SISTEM HOLD (tangga support S1-S3 / resistance R1-R3) =====================
// MODAL BERSAMA dengan bot utama (kas dari SQL_KAS). Candle harian OKX -> Gate (cadangan).
// BELI bertahap: 30% di S1, 30% di S2, 40% di S3 (hanya kalau koin itu sendiri tren naik saat beli pertama; tidak lagi menunggu BTC).
// (hanya kalau HOLD.JUAL_MANUAL = false) JUAL bertahap: 1/3 di R1, 1/3 di R2, sisa di R3. Setelah R1 tercapai SL naik ke modal (impas), setelah R2 SL naik ke R1.
var HOLD = {
  START: 1e7,
  JUAL_MANUAL: true,      // atas permintaan pemilik (24 Des 2026): robot TIDAK menjual posisi HOLD. SL, R1-R3, batas hari dan Seller Detector hanya memberi kabar
  MAX_SL: 0.05,           // SL paling jauh 5% di bawah harga beli; support lebih jauh = tidak dibeli
  CADANGAN: 0.15,         // prioritas HOLD: kas cadangan yang tidak boleh dipakai robot lain
  BUDGET_PCT: 0.25,       // anggaran per koin = 25% ekuitas HOLD, dibagi 3 tahap
  SPLIT: [0.3, 0.3, 0.4], // porsi beli di S1, S2, S3
  MAX_OPEN: 3,            // maks 3 koin dipegang bersamaan
  NEAR: 0.02,             // beli kalau harga <= support +2%
  SL_BELOW: 0.03,         // SL 3% di bawah support terakhir yang dipakai
  MAX_DEPTH: 0.18,        // S2/S3 hanya dipakai kalau maks 18% di bawah harga
  MIN_R1: 0.04,           // R1 minimal +4% di atas harga beli pertama
  MERGE: 0.015,           // level yang berjarak < 1,5% digabung
  MAX_DAYS: 21,
  REFRESH_MS: 60 * 6e4,
  PER_CYCLE: 10,
  UNIVERSE: 25,
  COOLDOWN_MS: 24 * 36e5
};
var holdStable = /^(usdt|usdc|busd|dai|tusd|fdusd|usde|pyusd|idrt|bidr|eurt|xaut|paxg|wbtc|steth|weth|usdg|rlusd|usd1|usdd|usds|usdp|gusd|lusd|susd|crvusd|frax|eurc|eurs|usdq|usdr|usdx|usda|usdb|usd0|usdy|ousg|buidl|wsteth|cbbtc|weeth|xsgd|bfusd)_idr$/;
// DAFTAR TUNGGU BELI: pesanan Anda yang dibeli otomatis (virtual) begitu harga turun ke harga tunggu
var ANTRE = { MAKS: 15, CEK_SAHAM: 2, HARI: 14, MIN_X: 0.5 };
var ANTRE_TABLE = "CREATE TABLE IF NOT EXISTS hold_antre (id INTEGER PRIMARY KEY AUTOINCREMENT, pair TEXT, status TEXT, target REAL, nominal REAL, dari TEXT, note TEXT, created_at INTEGER, klaim_at INTEGER, done_at INTEGER)";
// JUAL TUNGGU: posisi HOLD yang dijual otomatis (semua sisa) begitu harga naik ke harga yang Anda tentukan. target saham AS dalam dolar
var JUAL_TUNGGU = { MAKS_X: 3 };
var JUAL_TABLE = "CREATE TABLE IF NOT EXISTS hold_jual (id INTEGER PRIMARY KEY AUTOINCREMENT, tabel TEXT, pos_id INTEGER, pair TEXT, status TEXT, target REAL, note TEXT, created_at INTEGER, done_at INTEGER)";
async function holdSchema(db) {
  await db.batch([db.prepare(HOLD_TABLE), db.prepare(ANTRE_TABLE), db.prepare(JUAL_TABLE)]);
}
__name(holdSchema, "holdSchema");
// kas HOLD = modal awal + (hasil jual - modal beli) semua posisi HOLD.
// Dihitung dari posisi, jadi beli manual yang terjadi di tengah siklus bot tidak tertimpa.
function simpanKasHold(db) {
  return db.prepare("INSERT INTO config (k, v) SELECT 'hold_cash', CAST((SELECT " + HOLD.START + " + COALESCE(SUM(COALESCE(proceeds, 0) - COALESCE(cost, 0)), 0) FROM hold_pos) AS TEXT) WHERE true ON CONFLICT(k) DO UPDATE SET v = excluded.v");
}
__name(simpanKasHold, "simpanKasHold");
async function holdCandles(sym) {
  const H = { headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" } };
  try {
    const r = await fetch("https://www.okx.com/api/v5/market/candles?instId=" + sym + "-USDT&bar=1Dutc&limit=90", H);
    if (r.ok) {
      const j = await r.json();
      const c = (j.data || []).map((k) => ({ t: +k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4] })).reverse();
      if (c.length >= 35) return { c, ex: "OKX" };
    }
  } catch (e) {}
  try {
    const r = await fetch("https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=" + kodeBursa(sym) + "_USDT&interval=1d&limit=90", H);
    if (r.ok) {
      const j = await r.json();
      const c = (Array.isArray(j) ? j : []).map((k) => ({ t: +k[0] * 1e3, o: +k[5], h: +k[3], l: +k[4], c: +k[2] }));
      if (c.length >= 35) return { c, ex: "Gate" };
    }
  } catch (e) {}
  return null;
}
__name(holdCandles, "holdCandles");
function holdMerge(levels, desc) {
  const out = [];
  for (const v of levels.sort((a, b) => desc ? b - a : a - b)) {
    if (!out.length || Math.abs(v / out[out.length - 1] - 1) > HOLD.MERGE) out.push(v);
  }
  return out;
}
function holdAnalyze(c) {
  const closes = c.map((k) => k.c);
  const n = closes.length;
  const sma = (len, end = n) => end >= len ? closes.slice(end - len, end).reduce((a, b) => a + b, 0) / len : null;
  const sma20 = sma(20), sma50 = n >= 50 ? sma(50) : sma(Math.min(n, 35)), sma20prev = sma(20, n - 5);
  let gain = 0, loss = 0;
  for (let i = n - 14; i < n; i++) {
    const d = closes[i] - closes[i - 1];
    if (d > 0) gain += d; else loss -= d;
  }
  const rsi = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
  const last = closes[n - 1];
  const lows = [], highs = [];
  for (let i = 2; i < n - 2; i++) {
    if (c[i].l <= c[i - 1].l && c[i].l <= c[i - 2].l && c[i].l <= c[i + 1].l && c[i].l <= c[i + 2].l) lows.push(c[i].l);
    if (c[i].h >= c[i - 1].h && c[i].h >= c[i - 2].h && c[i].h >= c[i + 1].h && c[i].h >= c[i + 2].h) highs.push(c[i].h);
  }
  const supCand = lows.filter((v) => v <= last * 1.005 && v >= last * (1 - HOLD.MAX_DEPTH));
  if (sma20 && sma20 <= last * 1.005 && sma20 >= last * (1 - HOLD.MAX_DEPTH)) supCand.push(sma20);
  if (sma50 && sma50 <= last * 1.005 && sma50 >= last * (1 - HOLD.MAX_DEPTH)) supCand.push(sma50);
  const sups = holdMerge(supCand, true).slice(0, 3);
  let ress = holdMerge(highs.filter((v) => v >= last * 1.02), false).slice(0, 3);
  const hi = Math.max(...c.map((k) => k.h));
  if (ress.length < 3 && hi >= last * 1.02 && !ress.some((v) => Math.abs(v / hi - 1) <= HOLD.MERGE)) ress = holdMerge([...ress, hi], false).slice(0, 3);
  const trendUp = sma20 != null && sma50 != null && last > sma50 && sma20 > sma50 && sma20prev != null && sma20 > sma20prev;
  return { last, sma20, sma50, rsi, sups, ress, trendUp };
}
__name(holdAnalyze, "holdAnalyze");
// ===================== AGEN S1·S2·S3: mencari support seluruh koin =====================
// Memeriksa koin bergiliran (yang belum pernah / paling lama dulu) karena jumlah permintaan per panggilan dibatasi.
// Level dari candle harian, disimpan dalam Rupiah, diperbarui setelah 12 jam.
var SR = { BASI: 12 * 36e5, HALAMAN: 15, CRON: 6 };
var SR_TABLE = "CREATE TABLE IF NOT EXISTS s123 (pair TEXT PRIMARY KEY, ts INTEGER, s1 REAL, s2 REAL, s3 REAL, err INTEGER DEFAULT 0)";
async function srCycle(env, jumlah) {
  const db = env.DB, now = Date.now();
  await db.prepare(SR_TABLE).run();
  const { tickers } = await fetchTickers(db);
  const ada = new Map((await db.prepare("SELECT * FROM s123").all()).results.map((r) => [r.pair, r]));
  const semua = Object.values(tickers).filter((t) => t.vol > 0 && !holdStable.test(t.pair));
  const umur = (t) => ada.has(t.pair) ? ada.get(t.pair).ts : 0;
  const antre = semua.filter((t) => now - umur(t) > SR.BASI).sort((a, b) => umur(a) - umur(b) || b.vol - a.vol).slice(0, jumlah);
  const simpan = [];
  await Promise.all(antre.map(async (t) => {
    const r = await holdCandles(sym(t.pair));
    let sups = [];
    if (r) {
      const usd = r.c[r.c.length - 1].c;
      sups = holdAnalyze(r.c).sups.map((v) => v * t.last / usd);
    }
    const lama = ada.get(t.pair) || {};
    // gagal ambil data: pertahankan level lama, coba lagi 1 jam kemudian
    const x = r ? { pair: t.pair, ts: now, s1: sups[0] ?? null, s2: sups[1] ?? null, s3: sups[2] ?? null, err: 0 }
      : { pair: t.pair, ts: now - SR.BASI + 36e5, s1: lama.s1 ?? null, s2: lama.s2 ?? null, s3: lama.s3 ?? null, err: 1 };
    ada.set(t.pair, x);
    simpan.push(db.prepare("INSERT OR REPLACE INTO s123 (pair, ts, s1, s2, s3, err) VALUES (?, ?, ?, ?, ?, ?)").bind(x.pair, x.ts, x.s1, x.s2, x.s3, x.err));
  }));
  if (simpan.length) await db.batch(simpan);
  const baris = [];
  let sudah = 0;
  for (const t of semua) {
    const x = ada.get(t.pair);
    if (!x) continue;
    sudah++;
    if (x.s1) baris.push({ k: sym(t.pair), px: t.last, vol: t.vol, s1: x.s1, s2: x.s2, s3: x.s3 });
  }
  return { total: semua.length, sudah, sisa: semua.filter((t) => now - umur(t) > SR.BASI).length, baris: baris.sort((a, b) => b.vol - a.vol) };
}
__name(srCycle, "srCycle");
var holdJ = (x, d) => { try { return JSON.parse(x); } catch (e) { return d; } };
async function holdCycle(env, tickers, notify, semua) {
  // harga untuk posisi yang dipegang: bursa utama dulu, lalu bursa lain (koin beli manual bisa hanya ada di Gate/KuCoin)
  const harga = { ...(semua || {}), ...tickers };
  const db = env.DB;
  await holdSchema(db);
  const now = Date.now();
  const cfg = await getCfg(db);
  // MODAL BERSAMA: kas HOLD = kas bot utama
  let cash = await hitungKas(db);
  const lain = (await posisiLain(db, ["hold_pos"]));
  const lainVal = mtfNilai(lain, harga);
  const cache = holdJ(cfg.hold_cache || "{}", {});
  const universe = Object.values(tickers).filter((t) => !holdStable.test(t.pair) && t.vol > 0).sort((a, b) => b.vol - a.vol).slice(0, HOLD.UNIVERSE);
  const open = (await db.prepare("SELECT * FROM hold_pos WHERE status = 'OPEN'").all()).results.map((p) => ({ ...p, cost0: p.cost, plan: holdJ(p.plan, {}), buys: holdJ(p.buys, []), sells: holdJ(p.sells, []) }));
  const want = ["btc_idr", ...open.map((p) => p.pair), ...universe.map((t) => t.pair)].filter((v, i, a) => a.indexOf(v) === i);
  const stale = want.filter((p) => !cache[p] || now - cache[p].ts > HOLD.REFRESH_MS).sort((a, b) => (cache[a] ? cache[a].ts : 0) - (cache[b] ? cache[b].ts : 0));
  const todo = [...new Set([...stale.filter((p) => p === "btc_idr" || open.some((o) => o.pair === p)), ...stale])].slice(0, HOLD.PER_CYCLE);
  await Promise.all(todo.map(async (pair) => {
    const k = await holdCandles(pair.replace("_idr", "").toUpperCase());
    // gagal ambil candle (mis. dibatasi bursa): pakai data lama yang masih bagus, coba lagi 10 menit lagi
    if (!k) { const lama = cache[pair]; cache[pair] = lama && !lama.err ? { ...lama, ts: now - HOLD.REFRESH_MS + 10 * 6e4 } : { ts: now - HOLD.REFRESH_MS + 10 * 6e4, err: 1 }; return; }
    const an = holdAnalyze(k.c);
    const t = tickers[pair];
    // faktor USDT -> IDR dikunci saat candle diambil (supaya level support/resistance tidak ikut bergeser dengan harga)
    cache[pair] = { ts: now, ex: k.ex, f: t && an.last > 0 ? t.last / an.last : null, ...an };
  }));
  for (const p of Object.keys(cache)) if (!want.includes(p) || now - cache[p].ts > 6 * 36e5) delete cache[p];
  const lvl = (pair) => {
    const a = cache[pair], t = tickers[pair];
    if (!a || a.err || !t || !(a.f > 0)) return null;
    const f = a.f;
    return { ...a, S: a.sups.map((v) => v * f), R: a.ress.map((v) => v * f), s20: a.sma20 * f, s50: a.sma50 * f };
  };
  const btc = lvl("btc_idr");
  const btcUp = !!(btc && btc.trendUp);
  const logs = [], stmts = [];
  const L = (action, pair, reason) => {
    logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "HOLD", action, pair, reason));
    if (["ENTER", "ADD", "TAKE", "EXIT"].includes(action)) notify.push({ action: action === "ENTER" || action === "ADD" ? "ENTER" : "EXIT", pair, reason: "[HOLD] " + reason });
  };
  const sellPart = (p, q, px, tag) => {
    const proceeds = q * px * (1 - CFG.FEE);
    cash += proceeds;
    p.qty -= q;
    p.proceeds = (p.proceeds || 0) + proceeds;
    p.sells.push({ tag, price: px, qty: q, proceeds, ts: now });
    return proceeds;
  };
  const buyPart = (p, k, px, size) => {
    const qty = size * (1 - CFG.FEE) / px;
    cash -= size;
    p.qty = (p.qty || 0) + qty;
    p.cost = (p.cost || 0) + size;
    p.buys.push({ tag: "S" + (k + 1), price: px, qty, cost: size, ts: now });
  };
  const avgOf = (p) => p.buys.reduce((s, b) => s + b.price * b.qty, 0) / Math.max(1e-12, p.buys.reduce((s, b) => s + b.qty, 0));
  // ---- KELOLA POSISI: tambah di S2/S3, jual di R1/R2/R3, SL ----
  for (const p of open) {
    const t = harga[p.pair];
    if (!t) continue;
    const bid = t.bid, ask = t.ask;
    p.peak = Math.max(p.peak || 0, bid);
    const days = (now - p.opened_at) / 864e5;
    let closeWhy = null;
    if (HOLD.JUAL_MANUAL && p.qty > 0) {
      // kabar sekali per level, tanpa menjual
      const kb = p.plan.kabar || {}, g = bid / avgOf(p) - 1, batasSl = p.plan.sl0 || p.sl, isi = [];
      if (batasSl > 0 && bid <= batasSl && !kb.SL) { kb.SL = now; isi.push(`harga ${price(bid)} turun melewati batas rugi ${price(batasSl)} (${pct(g)})`); }
      p.plan.R.forEach((v, k) => { if (bid >= v * 0.995 && !kb["R" + (k + 1)]) { kb["R" + (k + 1)] = now; isi.push(`harga ${price(bid)} sampai di R${k + 1} ${price(v)} (${pct(g)})`); } });
      if (isi.length) {
        p.plan.kabar = kb;
        stmts.push(db.prepare("UPDATE hold_pos SET plan = ? WHERE id = ? AND status = 'OPEN'").bind(JSON.stringify(p.plan), p.id));
        const teks = isi.join(" \xB7 ") + " \xB7 TIDAK dijual robot, keputusan di tangan Anda";
        L("INFO", p.pair, teks);
        notify.push({ action: "INFO", pair: p.pair, reason: "[HOLD] " + teks });
      }
    }
    if (!HOLD.JUAL_MANUAL && bid <= p.sl) {
      const g = bid / avgOf(p) - 1;
      sellPart(p, p.qty, bid, "SL");
      closeWhy = p.sells.length > 1 ? `SL terkunci ${price(p.sl)} setelah ambil untung (${pct(g)})` : `support jebol, SL ${price(p.sl)} (${pct(g)})`;
    } else {
      // jual bertahap di resistance
      const sold = p.sells.map((x) => x.tag);
      for (let k = 0; k < p.plan.R.length && !HOLD.JUAL_MANUAL; k++) {
        const tag = "R" + (k + 1);
        if (sold.includes(tag) || p.qty <= 0) continue;
        if (bid >= p.plan.R[k] * 0.995) {
          const left = p.plan.R.length - k;
          const q = left <= 1 ? p.qty : p.qty / left;
          const g = bid / avgOf(p) - 1;
          sellPart(p, q, bid, tag);
          if (k === 0) p.sl = Math.max(p.sl, avgOf(p) * (1 + 2 * CFG.FEE));
          if (k >= 1) p.sl = Math.max(p.sl, p.plan.R[k - 1] * 0.99);
          L("TAKE", p.pair, `jual ${left <= 1 ? "sisa" : "1/" + left} di ${tag} ${price(p.plan.R[k])} @ ${price(bid)} (${pct(g)}) \xB7 SL naik ke ${price(p.sl)}`);
          if (p.qty <= 1e-12) closeWhy = `semua terjual sampai ${tag}`;
        }
      }
      // tambah di S2/S3 (hanya kalau belum ada penjualan)
      if (!closeWhy && !p.sells.length && !p.plan.sekali) {
        const bought = p.buys.map((x) => x.tag);
        for (let k = 1; k < p.plan.S.length; k++) {
          const tag = "S" + (k + 1);
          if (bought.includes(tag)) continue;
          if (ask <= p.plan.S[k] * (1 + HOLD.NEAR / 2) && bid > p.sl) {
            // batas risiko: total modal koin ini tidak boleh melewati batas rugi 1% ekuitas bila kena SL
            const batas = batasRisikoHold(cash + lainVal + open.reduce((t, q) => t + (q.qty || 0) * ((harga[q.pair] || {}).bid || 0), 0), p.plan.S, p.sl);
            // cicilan pilihan Anda (plan.porsi) dibeli sesuai nominalnya, tidak dibatasi batas risiko robot
            const cic = p.plan.porsi && p.plan.porsi[tag] != null;
            if (cic && !(p.plan.porsi[tag] > 0)) continue;
            const size = cic ? Math.min(p.plan.porsi[tag], cash) : Math.min(p.plan.budget * HOLD.SPLIT[k], cash, Math.max(0, batas - p.cost));
            if (size < CFG.MIN_ORDER || (cic && size < p.plan.porsi[tag] * 0.98)) {
              if (!p.plan.sekali) { p.plan.sekali = true; stmts.push(db.prepare("UPDATE hold_pos SET plan = ? WHERE id = ?").bind(JSON.stringify(p.plan), p.id)); L("SKIP", p.pair, cic ? `cicilan ${tag} dibatalkan: kas bersama tidak cukup (butuh ${idr(p.plan.porsi[tag])}, sisa ${idr(cash)})` : `${tag} dibatalkan: modal koin ini sudah mencapai batas risiko (rugi maks 1% saldo bila kena SL)`); }
              break;
            }
            buyPart(p, k, ask, size);
            L("ADD", p.pair, `beli tahap ${tag} ${price(p.plan.S[k])} @ ${price(ask)} \xB7 ${idr(size)} \xB7 rata-rata kini ${price(avgOf(p))}`);
            break;
          }
        }
      }
      if (!HOLD.JUAL_MANUAL && !closeWhy && days >= HOLD.MAX_DAYS && p.qty > 0) {
        const g = bid / avgOf(p) - 1;
        sellPart(p, p.qty, bid, "WAKTU");
        closeWhy = `sudah ${HOLD.MAX_DAYS} hari (${pct(g)})`;
      }
    }
    if (closeWhy) {
      const pnl = p.proceeds - p.cost;
      p.closed = true;
      stmts.push(db.prepare("UPDATE hold_pos SET status = 'CLOSED', buys = ?, sells = ?, qty = 0, cost = ?, proceeds = ?, sl = ?, peak = ?, closed_at = ?, pnl = ?, pnl_pct = ?, exit_reason = ? WHERE id = ?")
        .bind(JSON.stringify(p.buys), JSON.stringify(p.sells), p.cost, p.proceeds, p.sl, p.peak, now, pnl, pnl / p.cost, closeWhy, p.id));
      L("EXIT", p.pair, `${closeWhy} \xB7 ${days.toFixed(1)} hari \xB7 PnL ${pnl >= 0 ? "+" : "-"}${idr(Math.abs(pnl))} (${pct(pnl / p.cost)})`);
    } else {
      // ABS(cost - cost0): kalau Anda menambah cicilan selama siklus ini berjalan, data Anda tidak ditimpa
      stmts.push(db.prepare("UPDATE hold_pos SET buys = ?, sells = ?, qty = ?, cost = ?, proceeds = ?, sl = ?, peak = ? WHERE id = ? AND status = 'OPEN' AND ABS(cost - ?) < 0.01")
        .bind(JSON.stringify(p.buys), JSON.stringify(p.sells), p.qty, p.cost, p.proceeds, p.sl, p.peak, p.id, p.cost0));
    }
  }
  const still = open.filter((p) => !p.closed);
  // batas MAX_OPEN hanya untuk koin yang dibeli robot; koin yang dibeli pemilik (manual) tidak dihitung
  const jatahRobot = () => still.filter((p) => !(p.plan || {}).manual).length;
  const recent = new Set((await db.prepare("SELECT DISTINCT pair FROM hold_pos WHERE closed_at > ?").bind(now - HOLD.COOLDOWN_MS).all()).results.map((r) => r.pair));
  for (const p of open) if (p.closed) recent.add(p.pair);
  const posVal = () => still.reduce((s, p) => s + p.qty * ((harga[p.pair] || {}).bid || 0), 0);
  // ---- KANDIDAT (beli pertama di S1) ----
  const cands = [];
  for (const t of universe) {
    const a = lvl(t.pair);
    if (!a) { cands.push({ pair: t.pair, status: "DATA", note: "menunggu data candle" }); continue; }
    const px = t.ask, S = a.S, R = a.R;
    const sl = S.length ? S[S.length - 1] * (1 - HOLD.SL_BELOW) : null;
    const dist = S.length ? px / S[0] - 1 : null;
    const c = { pair: t.pair, price: t.last, S, R, sl, dist, rsi: a.rsi, trendUp: a.trendUp };
    const spread = (t.ask - t.bid) / t.last;
    if (!a.trendUp) { c.status = "TREN TURUN"; c.note = "di bawah rata-rata 50 hari"; }
    else if (!S.length) { c.status = "TUNGGU"; c.note = "support belum terbentuk"; }
    else if (sl < px * (1 - HOLD.MAX_SL)) { c.status = "TUNGGU"; c.note = `SL ${pct(sl / px - 1)} terlalu jauh (maks -${HOLD.MAX_SL * 100}%)`; }
    else if (!R.length || R[0] / px - 1 < HOLD.MIN_R1) { c.status = "TUNGGU"; c.note = "resistance R1 terlalu dekat"; }
    else if (dist > HOLD.NEAR) { c.status = "TUNGGU TURUN"; c.note = `tunggu turun ke S1 ${price(S[0])}`; }
    else if (dist < -0.02) { c.status = "TUNGGU"; c.note = "harga di bawah S1, tunggu S2"; }
    else if (a.rsi > 62 || a.rsi < 30) { c.status = "TUNGGU"; c.note = `RSI ${a.rsi.toFixed(0)} di luar 30-62`; }
    else if (spread > CFG.MAX_SPREAD) { c.status = "TUNGGU"; c.note = `spread ${pct(spread)}`; }
    // atas permintaan pemilik: HOLD tidak lagi menunggu BTC naik, cukup sesuai pantauan koin itu sendiri
    else c.status = "SIAP BELI";
    cands.push(c);
  }
  const running = cfg.hold_run !== "0";
  let entered = 0;
  for (const c of cands.filter((x) => x.status === "SIAP BELI").sort((a, b) => a.dist - b.dist)) {
    const t = tickers[c.pair];
    if (!running) { c.note = "HOLD dijeda"; continue; }
    if (still.some((p) => p.pair === c.pair)) { c.note = "sudah dipegang"; continue; }
    if (lain.some((p) => p.pair === c.pair)) { c.note = "dipegang robot lain"; continue; }
    if (recent.has(c.pair)) { c.note = "jeda 24 jam setelah keluar"; continue; }
    if (jatahRobot() >= HOLD.MAX_OPEN) { c.note = `maks ${HOLD.MAX_OPEN} koin robot`; continue; }
    { const k7 = konfirmasi7(c.pair); if (!k7.ok) { c.note = k7.note; continue; } }
    { const og = await omegaGate(env, c.pair, "1H"); if (!og.ok) { c.note = og.note; continue; } c.omega = og.note; }
    const budget = Math.min((cash + posVal() + lainVal) * HOLD.BUDGET_PCT * hatiX(), batasRisikoHold(cash + posVal() + lainVal, c.S, c.sl));
    const size = Math.min(budget * HOLD.SPLIT[0], cash);
    if (size < CFG.MIN_ORDER) { c.note = "kas bersama tidak cukup"; continue; }
    const plan = { S: c.S, R: c.R, budget, sl0: c.sl };
    const p = { pair: c.pair, plan, buys: [], sells: [], qty: 0, cost: 0, proceeds: 0, sl: c.sl, peak: t.bid, opened_at: now };
    buyPart(p, 0, t.ask, size);
    stmts.push(db.prepare("INSERT INTO hold_pos (pair, status, plan, buys, sells, qty, cost, proceeds, sl, peak, opened_at) SELECT ?, 'OPEN', ?, ?, '[]', ?, ?, 0, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM hold_pos WHERE status = 'OPEN' AND pair = ?)")
      .bind(c.pair, JSON.stringify(plan), JSON.stringify(p.buys), p.qty, p.cost, p.sl, p.peak, now, c.pair));
    still.push(p);
    entered++;
    c.note = "DIBELI tahap S1";
    L("ENTER", c.pair, `beli tahap S1 @ ${price(t.ask)} \xB7 ${idr(size)} \xB7 S ${c.S.map((v) => price(v)).join(" / ")} \xB7 R ${c.R.map((v) => price(v)).join(" / ")} \xB7 tidak dijual robot, hanya Anda yang menjual`);
  }
  // prioritas HOLD: selama slot HOLD masih kosong, robot lain wajib menyisakan 15% ekuitas bersama di kas untuk HOLD
  {
    const cad = running && jatahRobot() < HOLD.MAX_OPEN ? Math.round((cash + posVal() + lainVal) * HOLD.CADANGAN) : 0;
    HOLD_CAD = cad;
    if (String(cad) !== String(cfg.hold_cadangan || "")) stmts.push(cfgStmt(db, "hold_cadangan", String(cad)));
  }
  // grafik HOLD = kinerja HOLD sendiri (modal acuan + hasil), bukan kas bersama
  // posisi di "open" (termasuk yang baru ditutup siklus ini) + posisi baru di "still" + yang sudah tutup sebelumnya
  const baru = still.filter((p) => !open.includes(p));
  const hasilHold = [...open, ...baru].reduce((s, p) => s + (p.proceeds || 0) - (p.cost || 0), 0) + posVal() + (await db.prepare("SELECT COALESCE(SUM(proceeds - cost), 0) AS x FROM hold_pos WHERE status = 'CLOSED'").first()).x;
  const equity = HOLD.START + hasilHold;
  let curve = holdJ(cfg.hold_curve || "[]", []);
  if (!curve.length || now - curve[curve.length - 1].ts >= 60 * 6e4 || logs.length) curve.push({ ts: now, equity });
  if (curve.length > 400) curve = curve.slice(-400);
  const order = { "SIAP BELI": 0, "TUNGGU TURUN": 1, "TUNGGU": 2, "TREN TURUN": 3, "DATA": 4 };
  const view = {
    ts: now, btcUp, btc: btc ? { price: tickers.btc_idr.last, s20: btc.s20, s50: btc.s50, rsi: btc.rsi } : null,
    prices: Object.fromEntries([...still.map((p) => [p.pair, (harga[p.pair] || {}).bid || null])]),
    cands: cands.sort((a, b) => order[a.status] - order[b.status] || (a.dist ?? 9) - (b.dist ?? 9)).slice(0, 25)
  };
  stmts.push(simpanKas(db), cfgStmt(db, "hold_cache", JSON.stringify(cache)), cfgStmt(db, "hold_curve", JSON.stringify(curve)), cfgStmt(db, "hold_view", JSON.stringify(view)));
  await db.batch([...stmts, ...logs]);
  return { entered, equity };
}
__name(holdCycle, "holdCycle");
// Beli manual di sistem HOLD (uang virtual). Melewati syarat tren koin, tren BTC, batas 3 koin, dan jeda HOLD,
// tapi setelah dibeli tetap dikelola seperti posisi HOLD biasa: jual di R1/R2/R3, SL, maks 21 hari.
// Nominal kosong = anggaran 25% ekuitas HOLD: 30% dibeli sekarang, sisanya otomatis di support berikutnya.
// Nominal diisi  = dibeli semua sekarang, tidak ditambah otomatis.
// Jual manual posisi HOLD (uang virtual): jual semua sisa di harga bid sekarang
// tombol "Jual sekarang" untuk posisi kripto semua robot (virtual)
async function robotJualManual(env, b) {
  const db = env.DB;
  await ensureSchema(db);
  const t = String(b.tabel || ""), id = +b.id;
  const NAMA = { trades: "BOT UTAMA", mtf_pos: "TRADER", macd_pos: "MACD", paus_pos: "ROBOT PAUS", bb_pos: "BOLLINGER", ais_pos: "AI SCORE", saham_pos: "ROBOT SAHAM" };
  if (!NAMA[t]) return { ok: false, error: "robot tidak dikenal" };
  if (t === "saham_pos") await db.prepare(SAHAM_TABLE).run();
  const p = await db.prepare("SELECT * FROM " + t + " WHERE id = ? AND status = 'OPEN'").bind(id).first();
  if (!p) return { ok: false, error: "posisi tidak ditemukan atau sudah dijual" };
  if ((t === "saham_pos" || t === "macd_pos") && String(p.pair).includes(":")) return sahamJualManualPos(db, t, NAMA[t], p);
  if (!/_idr$/.test(p.pair)) return { ok: false, error: "jual manual hanya untuk posisi kripto" };
  let tk;
  try { tk = (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  const tt = tk[p.pair];
  if (!tt || !(tt.bid > 0)) return { ok: false, error: "harga " + sym(p.pair) + " tidak tersedia, coba lagi" };
  const now = Date.now(), bid = tt.bid, hasil = p.qty * bid * (1 - CFG.FEE), why = "jual manual oleh Anda @ " + price(bid);
  let pnl, st;
  if (t === "trades") {
    pnl = (p.part_proceeds || 0) + hasil - p.cost;
    st = db.prepare("UPDATE trades SET status = 'CLOSED', exit = ?, proceeds = ?, pnl = ?, pnl_pct = ?, peak = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'")
      .bind(bid, p.cost + pnl, pnl, pnl / p.cost, Math.max(p.peak || p.entry, bid), why, now, id);
  } else if (t === "bb_pos" || t === "ais_pos") {
    const sells = holdJ(p.sells || "[]", []) || [];
    sells.push({ tag: "MANUAL", price: bid, qty: p.qty, proceeds: hasil, ts: now });
    const proceeds = (p.proceeds || 0) + hasil; pnl = proceeds - p.cost;
    st = db.prepare("UPDATE " + t + " SET status = 'CLOSED', qty = 0, proceeds = ?, sells = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'")
      .bind(proceeds, JSON.stringify(sells), pnl, pnl / p.cost, why, now, id);
  } else {
    pnl = hasil - p.cost;
    st = db.prepare("UPDATE " + t + " SET status = 'CLOSED', exit = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'")
      .bind(bid, pnl, pnl / p.cost, why, now, id);
  }
  const r = await st.run();
  if (r.meta && r.meta.changes === 0) return { ok: false, error: "posisi sudah dijual" };
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'MANUAL', ?, ?)").bind(now, p.pair, "jual manual " + NAMA[t] + " @ " + price(bid) + " \xB7 PnL " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")")
  ]);
  return { ok: true, pair: sym(p.pair), harga: bid, pnl, pnl_pct: pnl / p.cost };
}
// Jual manual posisi saham (Robot Saham / MACD saham): harga terbaru dari Yahoo, cadangan harga terakhir
async function sahamJualManualPos(db, t, nama, p) {
  const pasar = t === "saham_pos" ? p.pasar : p.tf, kode = String(p.pair).split(":")[1], now = Date.now();
  if (!SAHAM.FEE[pasar]) return { ok: false, error: "pasar saham tidak dikenal" };
  let px = null;
  try { const h = await hsahamHarga(db, pasar, kode, now); px = h && h.px; } catch (e) {}
  px = px || p.last || p.entry;
  if (!(px > 0)) return { ok: false, error: "harga " + kode + " belum tersedia, coba lagi" };
  const pnl = p.qty * px * (1 - SAHAM.FEE[pasar].jual) - p.cost, buka = sahamBuka(pasar, now);
  const r = await db.prepare("UPDATE " + t + " SET status = 'CLOSED', exit = ?, last = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'").bind(px, px, pnl, pnl / p.cost, "jual manual oleh Anda @ " + price(px), now, p.id).run();
  if (!r.meta || !r.meta.changes) return { ok: false, error: "posisi sudah dijual" };
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'MANUAL', ?, ?)").bind(now, p.pair, "jual manual " + nama + " " + kode + " @ " + price(px) + " \xB7 PnL " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")" + (buka ? "" : " \xB7 bursa tutup, harga penutupan terakhir"))
  ]);
  return { ok: true, pair: kode, harga: px, pnl, pnl_pct: pnl / p.cost, bursa_buka: buka };
}
// CICIL untuk posisi HOLD kripto yang sudah ada: tambahan nominal dibagi ke support yang belum dibeli (S2/S3).
// Robot hanya MEMBELI cicilan saat harga turun ke support itu; tetap tidak pernah menjual.
async function holdCicil(env, b) {
  const db = env.DB;
  await holdSchema(db);
  const p = await db.prepare("SELECT * FROM hold_pos WHERE id = ? AND status = 'OPEN'").bind(+b.id).first();
  if (!p) return { ok: false, error: "posisi tidak ditemukan atau sudah dijual" };
  const plan = holdJ(p.plan, {}) || {}, buys = holdJ(p.buys, []) || [], sells = holdJ(p.sells || "[]", []) || [], nama = sym(p.pair);
  if (b.batal) {
    if (!plan.porsi) return { ok: false, error: "tidak ada cicilan aktif" };
    plan.sekali = true; delete plan.porsi; delete plan.cicil;
    await db.batch([db.prepare("UPDATE hold_pos SET plan = ? WHERE id = ? AND status = 'OPEN'").bind(JSON.stringify(plan), p.id),
      db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'HOLD', 'MANUAL', ?, ?)").bind(Date.now(), p.pair, "cicilan " + nama + " yang belum terbeli dibatalkan oleh Anda")]);
    return { ok: true, batal: true, pair: nama };
  }
  if (sells.length) return { ok: false, error: nama + " sudah dijual sebagian, cicilan tidak bisa ditambah" };
  const S = plan.S || [], sisa = S.map((v, k) => ({ tag: "S" + (k + 1), v })).filter((x) => x.tag !== "S1" && !buys.some((y) => y.tag === x.tag));
  if (!sisa.length) return { ok: false, error: "semua tangga support " + nama + " sudah terbeli" };
  const nominal = m3Angka(b.nominal);
  if (!(nominal >= CFG.MIN_ORDER * sisa.length)) return { ok: false, error: "nominal cicilan minimal " + idr(CFG.MIN_ORDER * sisa.length) };
  const kas = await hitungKas(db);
  if (nominal > kas) return { ok: false, error: "kas bersama tidak cukup (sisa " + idr(kas) + ")" };
  // bobot mengikuti tangga HOLD (S2 30% : S3 40%), dinormalkan ke tangga yang tersisa
  const w = sisa.map((x) => HOLD.SPLIT[+x.tag.slice(1) - 1] || 0.3), tw = w.reduce((a, c) => a + c, 0);
  const porsi = Object.fromEntries(sisa.map((x, i) => [x.tag, Math.round(nominal * w[i] / tw)]));
  plan.porsi = porsi; plan.cicil = true; plan.sekali = false; plan.budget = (p.cost || 0) + nominal;
  await db.batch([db.prepare("UPDATE hold_pos SET plan = ? WHERE id = ? AND status = 'OPEN'").bind(JSON.stringify(plan), p.id),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'HOLD', 'MANUAL', ?, ?)").bind(Date.now(), p.pair,
      "cicilan " + nama + " diaktifkan oleh Anda: " + sisa.map((x) => x.tag + " " + price(x.v) + " " + idr(porsi[x.tag])).join(", ") + " \xB7 dibeli otomatis saat harga turun ke support itu, tetap tidak dijual robot")]);
  return { ok: true, pair: nama, porsi, level: Object.fromEntries(sisa.map((x) => [x.tag, x.v])) };
}
// CICIL MANUAL: Anda menambah beli posisi HOLD kripto kapan saja, nominal pilihan Anda, dibeli SEKARANG di harga ask.
async function holdTambah(env, b) {
  const db = env.DB;
  await ensureSchema(db);
  await holdSchema(db);
  const p = await db.prepare("SELECT * FROM hold_pos WHERE id = ? AND status = 'OPEN'").bind(+b.id).first();
  if (!p) return { ok: false, error: "posisi tidak ditemukan atau sudah dijual" };
  const nama = sym(p.pair), nominal = m3Angka(b.nominal);
  if (!nominal) return { ok: false, error: "nominal tidak terbaca, tulis angka saja mis. 1000000" };
  if (nominal < CFG.MIN_ORDER) return { ok: false, error: "nominal minimal " + idr(CFG.MIN_ORDER) };
  const kas = await hitungKas(db);
  if (nominal > kas) return { ok: false, error: "kas bersama tidak cukup (sisa " + idr(kas) + ")" };
  let tk;
  try { tk = (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  const t = tk[p.pair];
  if (!t || !(t.ask > 0)) return { ok: false, error: "harga " + nama + " tidak tersedia, coba lagi" };
  if ((t.ask - t.bid) / t.last > CFG.SLIP_CAP) return { ok: false, error: "selisih harga beli/jual " + nama + " terlalu lebar (" + pct((t.ask - t.bid) / t.last) + ")" };
  const now = Date.now(), ask = t.ask, qty = nominal * (1 - CFG.FEE) / ask;
  const buys = holdJ(p.buys, []) || [], plan = holdJ(p.plan, {}) || {};
  const n = buys.filter((x) => /^C\d+$/.test(x.tag)).length + 1;
  buys.push({ tag: "C" + n, price: ask, qty, cost: nominal, ts: now });
  plan.budget = (plan.budget || 0) + nominal;
  const r = await db.prepare("UPDATE hold_pos SET buys = ?, plan = ?, qty = qty + ?, cost = cost + ? WHERE id = ? AND status = 'OPEN' AND ABS(cost - ?) < 0.01")
    .bind(JSON.stringify(buys), JSON.stringify(plan), qty, nominal, p.id, p.cost).run();
  if (!r.meta || !r.meta.changes) return { ok: false, error: "posisi sedang diperbarui robot, coba lagi beberapa detik lagi" };
  const qTot = p.qty + qty, avg = buys.reduce((a, x) => a + x.price * x.qty, 0) / Math.max(1e-12, buys.reduce((a, x) => a + x.qty, 0));
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'HOLD', 'MANUAL', ?, ?)").bind(now, p.pair,
      "cicil beli ke-" + n + " oleh Anda " + nama + " @ " + price(ask) + " \xB7 " + idr(nominal) + " \xB7 modal kini " + idr(p.cost + nominal) + " \xB7 rata-rata " + price(avg) + " \xB7 tetap tidak dijual robot")
  ]);
  return { ok: true, pair: nama, harga: ask, nominal, ke: n, modal: p.cost + nominal, avg, qty: qTot };
}
async function holdJualManual(env, b, o = {}) {
  const db = env.DB;
  await ensureSchema(db);
  await holdSchema(db);
  const id = +b.id;
  const p = await db.prepare("SELECT * FROM hold_pos WHERE id = ? AND status = 'OPEN'").bind(id).first();
  if (!p) return { ok: false, error: "posisi tidak ditemukan atau sudah dijual" };
  let tk;
  try { tk = o.tickers || (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  const t = tk[p.pair];
  if (!t || !(t.bid > 0)) return { ok: false, error: "harga " + sym(p.pair) + " tidak tersedia, coba lagi" };
  if (o.tunggu && t.bid < o.tunggu) return { ok: false, error: "harga turun lagi sebelum sempat dijual" };
  const now = Date.now(), bid = t.bid, sells = holdJ(p.sells || "[]", []) || [];
  const hasil = p.qty * bid * (1 - CFG.FEE);
  sells.push({ tag: o.tunggu ? "TUNGGU" : "MANUAL", price: bid, qty: p.qty, proceeds: hasil, ts: now });
  const proceeds = (p.proceeds || 0) + hasil, pnl = proceeds - p.cost;
  const r = await db.prepare("UPDATE hold_pos SET status = 'CLOSED', qty = 0, proceeds = ?, sells = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'")
    .bind(proceeds, JSON.stringify(sells), pnl, pnl / p.cost, (o.tunggu ? "jual tunggu " + price(o.tunggu) + " tercapai @ " : "jual manual oleh Anda @ ") + price(bid), now, id).run();
  if (r.meta && r.meta.changes === 0) return { ok: false, error: "posisi sudah dijual" };
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'MANUAL', ?, ?)").bind(now, p.pair, (o.tunggu ? "JUAL TUNGGU Anda " + price(o.tunggu) + " tercapai, semua sisa @ " : "jual manual HOLD semua sisa @ ") + price(bid) + " \xB7 hasil " + idr(hasil) + " \xB7 PnL total " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")")
  ]);
  return { ok: true, pair: sym(p.pair), harga: bid, hasil, pnl, pnl_pct: pnl / p.cost };
}
// Harga tunggu saham AS disimpan dalam dolar (tidak ikut goyang karena kurs), saham Indonesia & kripto dalam Rupiah
const antreHarga = (pair, v) => String(pair).startsWith("US:") ? "$" + (v >= 1 ? v.toFixed(2) : v.toPrecision(4)) : price(v);
const antreNama = (pair) => /^(US|ID):/.test(pair) ? pair.slice(3) : sym(pair);
function usdAngka(x) {
  let t = String(x ?? "").replace(/[$\s]|usd/gi, "");
  if (t.lastIndexOf(",") > t.lastIndexOf(".")) t = t.replace(/\./g, "").replace(",", "."); else t = t.replace(/,/g, "");
  const v = Number(t);
  return Number.isFinite(v) && v > 0 ? v : null;
}
async function antreSahamTambah(env, b) {
  const db = env.DB, pasar = b.pasar, now = Date.now();
  await ensureSchema(db);
  await holdSchema(db);
  const kode = String(b.pair || "").toUpperCase().replace(/\.JK$/, "").replace(/[^A-Z0-9-]/g, "");
  if (!kode) return { ok: false, error: "isi kode saham" };
  const pair = pasar + ":" + kode, nominal = m3Angka(b.nominal), target = pasar === "US" ? usdAngka(b.target) : m3Angka(b.target);
  if (!nominal) return { ok: false, error: "isi nominal Rp yang mau dibeli" };
  if (nominal < CFG.MIN_ORDER) return { ok: false, error: "nominal minimal " + idr(CFG.MIN_ORDER) };
  if (!target) return { ok: false, error: "isi harga tunggu, mis. " + (pasar === "US" ? "338.22" : "5900") };
  const x = await sahamCandles(kode, pasar, now, sahamBuka(pasar, now));
  if (!x) return { ok: false, error: "harga " + kode + " belum bisa diambil" };
  if (target >= x.px) return { ok: false, error: `harga ${kode} sekarang ${antreHarga(pair, x.px)}, sudah di bawah atau sama dengan harga tunggu ${antreHarga(pair, target)}. Isi harga lebih rendah, atau pilih Beli sekarang` };
  if (target < x.px * ANTRE.MIN_X) return { ok: false, error: `harga tunggu ${antreHarga(pair, target)} terlalu jauh dari harga sekarang ${antreHarga(pair, x.px)} (maks 50% di bawah). Periksa titik/komanya` };
  if (pasar === "ID" && nominal < target * 100 * (1 + SAHAM.FEE.ID.beli)) return { ok: false, error: "nominal kurang untuk 1 lot " + kode + " di harga tunggu (" + idr(target * 100 * (1 + SAHAM.FEE.ID.beli)) + ")" };
  const s = await antreSimpan(db, { pair, target, nominal, dari: "MANUAL", now });
  if (!s.ok) return s;
  await db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'TUNGGU', ?, ?)").bind(now, pair,
    `${s.diganti ? "ubah" : "pasang"} daftar tunggu saham: beli ${kode} saat harga \u2264 ${antreHarga(pair, target)} \xB7 ${idr(nominal)} \xB7 berlaku ${ANTRE.HARI} hari`).run();
  return { ok: true, pair: kode, target, harga: x.px, teks: antreHarga(pair, target), kini: antreHarga(pair, x.px), jarak: target / x.px - 1, nominal, hari: ANTRE.HARI, diganti: s.diganti };
}
// satu koin/saham satu pesanan: pesanan lama untuk kode yang sama diganti
async function antreSimpan(db, { pair, target, nominal, dari, now }) {
  const nama = antreNama(pair);
  const lama = await db.prepare("SELECT id, status FROM hold_antre WHERE pair = ? AND status IN ('TUNGGU', 'PROSES')").bind(pair).first();
  if (lama && lama.status === "PROSES") return { ok: false, error: nama + " sedang dibeli, coba lagi sebentar" };
  if (lama) {
    const u = await db.prepare("UPDATE hold_antre SET target = ?, nominal = ?, dari = ?, note = '', created_at = ? WHERE id = ? AND status = 'TUNGGU'").bind(target, nominal, dari, now, lama.id).run();
    if (!u.meta || !u.meta.changes) return { ok: false, error: nama + " baru saja diproses, muat ulang halaman" };
  } else {
    const ins = await db.prepare("INSERT INTO hold_antre (pair, status, target, nominal, dari, note, created_at) SELECT ?, 'TUNGGU', ?, ?, ?, '', ? WHERE (SELECT COUNT(*) FROM hold_antre WHERE status IN ('TUNGGU', 'PROSES')) < ? AND NOT EXISTS (SELECT 1 FROM hold_antre WHERE pair = ? AND status IN ('TUNGGU', 'PROSES'))")
      .bind(pair, target, nominal, dari, now, ANTRE.MAKS, pair).run();
    if (!ins.meta || !ins.meta.changes) return { ok: false, error: `daftar tunggu penuh (maks ${ANTRE.MAKS} pesanan), batalkan salah satu dulu` };
  }
  return { ok: true, diganti: !!lama };
}
async function antreTambah(env, b) {
  if (b.pasar === "US" || b.pasar === "ID") return antreSahamTambah(env, b);
  const db = env.DB;
  await ensureSchema(db);
  await holdSchema(db);
  const kode = String(b.pair || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "").replace(/(idr|usdt)$/, "");
  if (!kode) return { ok: false, error: "isi nama koin, mis. SOL" };
  const pair = kode + "_idr", nama = sym(pair);
  const isiN = String(b.nominal ?? "").trim() !== "", nominal = isiN ? m3Angka(b.nominal) : null;
  if (isiN && !nominal) return { ok: false, error: "nominal tidak terbaca, tulis angka saja mis. 1000000" };
  if (isiN && nominal < CFG.MIN_ORDER) return { ok: false, error: "nominal minimal " + idr(CFG.MIN_ORDER) };
  const isiT = String(b.target ?? "").trim() !== "";
  let target = isiT ? m3Angka(b.target) : null, dari = "MANUAL";
  if (isiT && !target) return { ok: false, error: "harga tunggu tidak terbaca, mis. 39040 atau 0,07127" };
  let tk;
  try { tk = (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  const t = tk[pair];
  if (!t || !(t.ask > 0)) return { ok: false, error: nama + " tidak ditemukan di OKX/KuCoin/Gate" };
  // candle wajib ada: tanpa support & resistance, HOLD tidak bisa mengelola posisi setelah dibeli
  const k = await holdCandles(nama.toUpperCase());
  if (!k) return { ok: false, error: `candle harian ${nama} tidak tersedia (butuh minimal 35 hari), jadi support & resistance tidak bisa dihitung` };
  if (!target) {
    const an = holdAnalyze(k.c), f = t.last / an.last;
    const i = an.sups.findIndex((v) => v * f < t.ask);
    if (i < 0) return { ok: false, error: `support ${nama} belum terbentuk, isi harga tunggu sendiri` };
    target = an.sups[i] * f;
    dari = "S" + (i + 1);
  }
  if (target >= t.ask) return { ok: false, error: `harga ${nama} sekarang ${price(t.ask)}, sudah di bawah atau sama dengan harga tunggu ${price(target)}. Isi harga lebih rendah, atau tekan "Beli untuk HOLD" untuk beli sekarang` };
  if (target < t.ask * ANTRE.MIN_X) return { ok: false, error: `harga tunggu ${price(target)} terlalu jauh dari harga sekarang ${price(t.ask)} (maks 50% di bawah). Periksa titik/komanya` };
  const now = Date.now();
  const simpan = await antreSimpan(db, { pair, target, nominal, dari, now });
  if (!simpan.ok) return simpan;
  await db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'TUNGGU', ?, ?)").bind(now, pair,
    `${simpan.diganti ? "ubah" : "pasang"} daftar tunggu HOLD: beli saat harga \u2264 ${price(target)} (${dari}) \xB7 ${nominal ? idr(nominal) : "bertahap otomatis"} \xB7 berlaku ${ANTRE.HARI} hari`).run();
  return { ok: true, pair: nama, target, dari, harga: t.ask, jarak: target / t.ask - 1, nominal, hari: ANTRE.HARI, diganti: simpan.diganti };
}
async function antreBatal(env, b) {
  const db = env.DB;
  await ensureSchema(db);
  await holdSchema(db);
  const p = await db.prepare("SELECT * FROM hold_antre WHERE id = ?").bind(+b.id || 0).first();
  const now = Date.now();
  const u = p ? await db.prepare("UPDATE hold_antre SET status = 'BATAL', done_at = ?, note = 'dibatalkan Anda' WHERE id = ? AND status = 'TUNGGU'").bind(now, p.id).run() : null;
  if (!u || !u.meta || !u.meta.changes) return { ok: false, error: "pesanan tidak ditemukan atau sudah diproses" };
  await db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'BATAL', ?, ?)").bind(now, p.pair, "daftar tunggu dibatalkan (harga tunggu " + antreHarga(p.pair, p.target) + ")").run();
  return { ok: true, pair: antreNama(p.pair) };
}
async function jualTungguTambah(env, b) {
  const db = env.DB, now = Date.now(), tabel = b.tabel === "hsaham_pos" ? "hsaham_pos" : "hold_pos";
  await ensureSchema(db);
  await holdSchema(db);
  await db.prepare(HSAHAM_TABLE).run();
  const p = await db.prepare("SELECT id, pair FROM " + tabel + " WHERE id = ? AND status = 'OPEN'").bind(+b.id || 0).first();
  if (!p) return { ok: false, error: "posisi tidak ditemukan atau sudah dijual" };
  const psr = tabel === "hsaham_pos" ? p.pair.slice(0, 2) : null, nama = antreNama(p.pair), H = (v) => antreHarga(p.pair, v);
  const target = psr === "US" ? usdAngka(b.target) : m3Angka(b.target);
  if (!target) return { ok: false, error: "harga jual tidak terbaca, mis. " + (psr === "US" ? "45.50" : "941 atau 0,07127") };
  let kini;
  try {
    if (psr) { const x = await sahamCandles(nama, psr, now, sahamBuka(psr, now)); kini = x && x.px; }
    else { const t = (await fetchTickers(db)).tickers[p.pair]; kini = t && t.bid; }
  } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  if (!(kini > 0)) return { ok: false, error: "harga " + nama + " belum bisa diambil, coba lagi" };
  if (target <= kini) return { ok: false, error: `harga ${nama} sekarang ${H(kini)}, sudah di atas atau sama dengan ${H(target)}. Isi harga lebih tinggi, atau tekan Jual semua sekarang` };
  if (target > kini * JUAL_TUNGGU.MAKS_X) return { ok: false, error: `harga jual ${H(target)} terlalu jauh dari harga sekarang ${H(kini)} (maks 3 kali lipat). Periksa titik/komanya` };
  // satu posisi satu pesanan jual: pesanan lama diganti
  const u = await db.prepare("UPDATE hold_jual SET target = ?, note = '', created_at = ? WHERE tabel = ? AND pos_id = ? AND status = 'TUNGGU'").bind(target, now, tabel, p.id).run();
  const diganti = !!(u.meta && u.meta.changes);
  if (!diganti) await db.prepare("INSERT INTO hold_jual (tabel, pos_id, pair, status, target, note, created_at) SELECT ?, ?, ?, 'TUNGGU', ?, '', ? WHERE NOT EXISTS (SELECT 1 FROM hold_jual WHERE tabel = ? AND pos_id = ? AND status = 'TUNGGU')").bind(tabel, p.id, p.pair, target, now, tabel, p.id).run();
  await db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'TUNGGU', ?, ?)").bind(now, p.pair, `${diganti ? "ubah" : "pasang"} jual tunggu: jual semua ${nama} saat harga \u2265 ${H(target)}`).run();
  return { ok: true, pair: nama, target, teks: H(target), kini: H(kini), jarak: target / kini - 1, diganti };
}
async function jualTungguBatal(env, b) {
  const db = env.DB, now = Date.now();
  await ensureSchema(db);
  await holdSchema(db);
  const p = await db.prepare("SELECT * FROM hold_jual WHERE id = ?").bind(+b.id || 0).first();
  const u = p ? await db.prepare("UPDATE hold_jual SET status = 'BATAL', done_at = ?, note = 'dibatalkan Anda' WHERE id = ? AND status = 'TUNGGU'").bind(now, p.id).run() : null;
  if (!u || !u.meta || !u.meta.changes) return { ok: false, error: "jual tunggu tidak ditemukan atau sudah diproses" };
  await db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'BATAL', ?, ?)").bind(now, p.pair, "jual tunggu dibatalkan (harga " + antreHarga(p.pair, p.target) + ")").run();
  return { ok: true, pair: antreNama(p.pair) };
}
// dijalankan setiap siklus bot (5 menit), sebelum holdCycle
async function antreCycle(env, { now, tickers, notif, jeda }) {
  const db = env.DB;
  await holdSchema(db);
  // klaim yang menggantung (Worker mati di tengah jalan): selesai kalau posisinya terbentuk, kalau tidak tunggu lagi
  await db.prepare("UPDATE hold_antre SET status = CASE WHEN EXISTS (SELECT 1 FROM hold_pos h WHERE h.pair = hold_antre.pair AND h.opened_at >= hold_antre.klaim_at) OR EXISTS (SELECT 1 FROM hsaham_pos q WHERE q.pair = hold_antre.pair AND q.buys LIKE '%\"antre\":' || hold_antre.id || '}%') THEN 'DIBELI' ELSE 'TUNGGU' END, done_at = klaim_at WHERE status = 'PROSES' AND klaim_at < ?").bind(now - 10 * 6e4).run();
  const rows = (await db.prepare("SELECT * FROM hold_antre WHERE status = 'TUNGGU' ORDER BY created_at").all()).results;
  // jual tunggu yang posisinya sudah tertutup (SL, R3, jual manual) ikut selesai
  await db.prepare("UPDATE hold_jual SET status = 'SELESAI', done_at = ?, note = 'posisi sudah dijual lebih dulu' WHERE status = 'TUNGGU' AND NOT EXISTS (SELECT 1 FROM hold_pos h WHERE hold_jual.tabel = 'hold_pos' AND h.id = hold_jual.pos_id AND h.status = 'OPEN') AND NOT EXISTS (SELECT 1 FROM hsaham_pos q WHERE hold_jual.tabel = 'hsaham_pos' AND q.id = hold_jual.pos_id AND q.status = 'OPEN')").bind(now).run();
  const jualR = (await db.prepare("SELECT * FROM hold_jual WHERE status = 'TUNGGU' ORDER BY created_at").all()).results;
  if (!rows.length && !jualR.length) return;
  const catat = (id, lama, note) => note === (lama || "") ? null : db.prepare("UPDATE hold_antre SET note = ? WHERE id = ? AND status = 'TUNGGU'").bind(note, id).run();
  // saham: harga diambil langsung, bergiliran maks ANTRE.CEK_SAHAM per siklus dan hanya saat bursanya buka (hemat jatah permintaan)
  const cfgA = await getCfg(db), lamaH = holdJ(cfgA.antre_harga || "{}", {}) || {}, cekTs = holdJ(cfgA.antre_cek || "{}", {}) || {};
  const saham = [...jualR, ...rows].filter((p, i, a) => /^(US|ID):/.test(p.pair) && a.findIndex((q) => q.pair === p.pair) === i), giliran = new Set(saham.filter((p) => sahamBuka(p.pair.slice(0, 2), now)).sort((a, b) => (cekTs[a.pair] || 0) - (cekTs[b.pair] || 0)).slice(0, ANTRE.CEK_SAHAM).map((p) => p.pair));
  const harga = {}, sTk = {};
  for (const p of saham) if (lamaH[p.pair]) harga[p.pair] = lamaH[p.pair];
  await Promise.all([...giliran].map(async (pair) => {
    cekTs[pair] = now;
    const x = await sahamCandles(pair.slice(3), pair.slice(0, 2), now, true);
    // harga basi (mis. hari libur bursa) tidak boleh memicu pembelian
    if (x && now - x.pxTs < SAHAM.HARGA_BASI) { sTk[pair] = { ask: x.px, bid: x.px }; harga[pair] = x.px; }
  }));
  for (const k of Object.keys(cekTs)) if (!saham.some((p) => p.pair === k)) delete cekTs[k];
  // jual dulu, supaya kasnya bisa dipakai pesanan beli. Tetap jalan walau HOLD dijeda, karena ini pesanan Anda sendiri
  for (const p of jualR) {
    const psr = p.tabel === "hsaham_pos" ? p.pair.slice(0, 2) : null, tulis = (n) => n === (p.note || "") ? null : db.prepare("UPDATE hold_jual SET note = ? WHERE id = ? AND status = 'TUNGGU'").bind(n, p.id).run();
    if (psr && !sahamBuka(psr, now)) { await tulis("bursa tutup, dicek lagi saat buka"); continue; }
    if (psr && !giliran.has(p.pair)) continue;
    const t = psr ? sTk[p.pair] : tickers[p.pair];
    if (!t || !(t.bid > 0)) { await tulis("harga belum tersedia"); continue; }
    if (t.bid < p.target) { await tulis(""); continue; }
    let r;
    // posisi hanya bisa ditutup sekali (WHERE status = 'OPEN'), jadi dua siklus bersamaan tidak menjual dua kali
    try { r = psr ? await hsahamJualManual(env, { id: p.pos_id, persen: 100 }, { tunggu: p.target }) : await holdJualManual(env, { id: p.pos_id }, { tickers, tunggu: p.target }); }
    catch (e) { r = { ok: false, error: e.message }; }
    if (!r.ok) { await tulis("harga sampai, belum bisa jual: " + r.error); continue; }
    const di = psr === "US" ? antreHarga(p.pair, r.asli) : price(r.harga);
    await db.prepare("UPDATE hold_jual SET status = 'TERJUAL', done_at = ?, note = ? WHERE id = ?").bind(now, "terjual @ " + di, p.id).run();
    notif.push({ action: "EXIT", pair: p.pair, reason: `[JUAL TUNGGU] harga ${antreHarga(p.pair, p.target)} tercapai, semua terjual @ ${di} \xB7 ${r.pnl >= 0 ? "untung +" : "rugi -"}${idr(Math.abs(r.pnl))} (${pct(r.pnl_pct)}) setelah fee` });
  }
  for (const p of rows) {
    const psr = /^(US|ID):/.test(p.pair) ? p.pair.slice(0, 2) : null;
    const t = psr ? sTk[p.pair] : tickers[p.pair];
    if (t && t.ask > 0) harga[p.pair] = t.ask;
    if (now - p.created_at > ANTRE.HARI * 864e5) {
      await db.batch([
        db.prepare("UPDATE hold_antre SET status = 'HABIS', done_at = ?, note = ? WHERE id = ? AND status = 'TUNGGU'").bind(now, `lewat ${ANTRE.HARI} hari, harga tidak sampai`, p.id),
        db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'HOLD', 'BATAL', ?, ?)").bind(now, p.pair, `daftar tunggu habis masa berlaku (${ANTRE.HARI} hari), harga tidak sampai ${antreHarga(p.pair, p.target)}`)
      ]);
      continue;
    }
    if (psr && !sahamBuka(psr, now)) { await catat(p.id, p.note, "bursa tutup, dicek lagi saat buka"); continue; }
    if (psr && !giliran.has(p.pair)) continue;
    if (!t || !(t.ask > 0)) { await catat(p.id, p.note, "harga belum tersedia"); continue; }
    if (t.ask > p.target) { await catat(p.id, p.note, ""); continue; }
    if (jeda && !psr) { await catat(p.id, p.note, "harga sudah sampai, tapi HOLD dijeda"); continue; }
    // klaim dulu supaya dua siklus yang berjalan bersamaan tidak membeli dua kali
    const kl = await db.prepare("UPDATE hold_antre SET status = 'PROSES', klaim_at = ? WHERE id = ? AND status = 'TUNGGU' AND target >= ?").bind(now, p.id, t.ask).run();
    if (!kl.meta || !kl.meta.changes) continue;
    let r;
    try { r = psr ? await hsahamBeliManual(env, { kode: p.pair.slice(3), pasar: psr, nominal: String(Math.round(p.nominal)) }, { antre: p }) : await holdBuy(env, { pair: p.pair.replace(/_idr$/, ""), nominal: p.nominal ? String(Math.round(p.nominal)) : "" }, { tickers, antre: p }); }
    catch (e) { r = { ok: false, error: e.message }; }
    if (!r.ok) {
      await db.prepare("UPDATE hold_antre SET status = 'TUNGGU', note = ? WHERE id = ? AND status = 'PROSES'").bind("harga sampai, belum bisa beli: " + r.error, p.id).run();
      continue;
    }
    await db.prepare("UPDATE hold_antre SET status = 'DIBELI', done_at = ?, note = ? WHERE id = ?").bind(now, "dibeli @ " + (r.usd ? antreHarga(p.pair, r.usd) : price(r.harga)), p.id).run();
    if (psr) { notif.push({ action: "ENTER", pair: p.pair, reason: `[SAHAM \xB7 DAFTAR TUNGGU] harga tunggu ${antreHarga(p.pair, p.target)} tercapai, dibeli @ ${r.usd ? antreHarga(p.pair, r.usd) : price(r.harga)} \xB7 ${idr(r.nominal)} \xB7 HOLD manual, tidak dijual otomatis` }); continue; }
    notif.push({ action: "ENTER", pair: p.pair, reason: `[HOLD \xB7 DAFTAR TUNGGU] harga tunggu ${price(p.target)} tercapai, dibeli @ ${price(r.harga)} \xB7 ${idr(r.nominal)} \xB7 tidak dijual robot, hanya Anda yang menjual` });
  }
  await db.batch([cfgStmt(db, "antre_harga", JSON.stringify(harga)), cfgStmt(db, "antre_cek", JSON.stringify(cekTs))]);
}
async function holdBuy(env, b, o = {}) {
  const db = env.DB;
  await ensureSchema(db);
  await holdSchema(db);
  let pair = String(b.pair || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "").replace(/(idr|usdt)$/, "");
  if (!pair) return { ok: false, error: "isi nama koin, mis. BTC" };
  const isi = String(b.nominal ?? "").trim() !== "";
  const nominal = isi ? m3Angka(b.nominal) : null;
  if (isi && !nominal) return { ok: false, error: "nominal tidak terbaca, tulis angka saja mis. 1000000" };
  if (isi && nominal < CFG.MIN_ORDER) return { ok: false, error: "nominal minimal " + idr(CFG.MIN_ORDER) };
  pair += "_idr";
  const nama = sym(pair);
  let tk;
  try { tk = o.tickers || (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  const t = tk[pair];
  if (!t) return { ok: false, error: nama + " tidak ditemukan di OKX/KuCoin/Gate" };
  if ((t.ask - t.bid) / t.last > CFG.SLIP_CAP) return { ok: false, error: `selisih harga beli/jual ${nama} terlalu lebar (${pct((t.ask - t.bid) / t.last)})` };
  const k = await holdCandles(nama.toUpperCase());
  if (!k) return { ok: false, error: `candle harian ${nama} tidak tersedia (butuh minimal 35 hari), jadi support & resistance tidak bisa dihitung` };
  const an = holdAnalyze(k.c);
  const f = t.last / an.last;
  const ask = t.ask;
  // tahap 1 = harga beli sekarang; tahap 2 & 3 = support di bawahnya
  const bawah = an.sups.map((v) => v * f).filter((v) => v <= ask * (1 - HOLD.MERGE));
  const S = [ask, ...bawah].slice(0, 3);
  const sl = bawah.length ? S[S.length - 1] * (1 - HOLD.SL_BELOW) : ask * 0.9;
  let R = an.ress.map((v) => v * f).filter((v) => v >= ask * 1.02);
  if (!R.length) R = [ask * 1.05, ask * 1.1, ask * 1.15];
  const h = await holdState(env);
  if (h.open.some((p) => p.pair === pair)) return { ok: false, error: "HOLD sudah memegang " + nama };
  const kas = h.cash; // kas bersama bot utama
  const lain = (await posisiLain(db, []));
  // CICIL: nominal Anda dibagi ke tangga support. 3 tangga = 30% · 30% · 40%, 2 tangga = 50% · 50%
  const cicil = !!b.cicil && !!nominal;
  if (cicil && S.length < 2) return { ok: false, error: "belum ada support di bawah harga " + nama + ", jadi tidak bisa dicicil. Kosongkan pilihan cicil untuk beli sekaligus." };
  const bagi = S.length >= 3 ? HOLD.SPLIT : [0.5, 0.5];
  const porsi = cicil ? Object.fromEntries(S.slice(1).map((v, k) => ["S" + (k + 2), Math.round(nominal * bagi[k + 1])])) : null;
  const budget = nominal || (kas + mtfNilai(lain, tk)) * HOLD.BUDGET_PCT;
  // kalau tidak ada support di bawah harga, tidak ada tahap 2/3: tetap hanya 30% yang dibeli
  const sekali = (!!nominal && !cicil) || S.length < 2;
  const size = cicil ? Math.round(nominal * bagi[0]) : nominal || Math.min(budget * HOLD.SPLIT[0], kas);
  if (cicil && nominal > kas) return { ok: false, error: "kas bersama tidak cukup untuk seluruh cicilan " + idr(nominal) + " (sisa " + idr(kas) + ")" };
  if (size > kas || size < CFG.MIN_ORDER) return { ok: false, error: "kas bersama tidak cukup (sisa " + idr(kas) + ")" };
  const now = Date.now();
  const qty = size * (1 - CFG.FEE) / ask;
  const plan = { S, R, budget: sekali ? size : budget, sl0: sl, manual: true, sekali, ...(cicil ? { cicil: true, porsi } : {}), ...(o.antre ? { antre: o.antre.target } : {}) };
  const buys = [{ tag: "S1", price: ask, qty, cost: size, ts: now }];
  const ins = await db.prepare("INSERT INTO hold_pos (pair, status, plan, buys, sells, qty, cost, proceeds, sl, peak, opened_at) SELECT ?, 'OPEN', ?, ?, '[]', ?, ?, 0, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM hold_pos WHERE status = 'OPEN' AND pair = ?)")
    .bind(pair, JSON.stringify(plan), JSON.stringify(buys), qty, size, sl, t.bid, now, pair).run();
  if (!ins.meta || !ins.meta.changes) return { ok: false, error: "HOLD sudah memegang " + nama };
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "HOLD", "MANUAL", pair,
      `${o.antre ? "beli dari DAFTAR TUNGGU Anda, harga tunggu " + price(o.antre.target) + " tercapai" : "beli manual oleh Anda"}${cicil ? " CICIL" : ""} @ ${price(ask)} \xB7 ${idr(size)}${cicil ? " \xB7 sisa cicilan " + Object.entries(porsi).map(([t, v]) => t + " " + price(S[+t.slice(1) - 1]) + " " + idr(v)).join(", ") : ""} \xB7 R ${R.map((v) => price(v)).join(" / ")} \xB7 batas kabar rugi ${price(sl)} (${pct(sl / ask - 1)}) \xB7 tidak dijual robot`)
  ]);
  return { ok: true, pair: nama, harga: ask, nominal: size, sl, sl_pct: sl / ask - 1, R, S, sekali, cicil, porsi };
}
__name(holdBuy, "holdBuy");
async function holdState(env) {
  const db = env.DB;
  await holdSchema(db);
  const cfg = await getCfg(db);
  const cash = await hitungKas(db); // kas bersama bot utama
  const [open, closed, st, rc, antre, jual] = await Promise.all([
    db.prepare("SELECT * FROM hold_pos WHERE status = 'OPEN' ORDER BY opened_at DESC").all(),
    db.prepare("SELECT * FROM hold_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT 20").all(),
    db.prepare("SELECT COUNT(*) AS n, SUM(CASE WHEN pnl > 0 THEN 1 ELSE 0 END) AS w, SUM(pnl) AS pnl, AVG(pnl_pct) AS avg FROM hold_pos WHERE status = 'CLOSED'").first(),
    db.prepare("SELECT COALESCE(SUM(proceeds - cost), 0) AS x FROM hold_pos WHERE status = 'CLOSED'").first(),
    db.prepare("SELECT * FROM hold_antre WHERE status IN ('TUNGGU', 'PROSES') ORDER BY created_at DESC").all(),
    db.prepare("SELECT * FROM hold_jual WHERE status = 'TUNGGU' ORDER BY created_at DESC").all()
  ]);
  const view = holdJ(cfg.hold_view || "null", null);
  const curve = holdJ(cfg.hold_curve || "[]", []);
  const o = open.results.map((p) => {
    const buys = holdJ(p.buys, []), sells = holdJ(p.sells, []);
    const q = buys.reduce((s, b) => s + b.qty, 0);
    const avg = q > 0 ? buys.reduce((s, b) => s + b.price * b.qty, 0) / q : 0;
    const bid = (view && view.prices && view.prices[p.pair]) || avg;
    return { ...p, plan: holdJ(p.plan, {}), buys, sells, avg, bid, unreal: p.qty * bid * (1 - CFG.FEE) + p.proceeds - p.cost };
  });
  // "equity" HOLD = kinerja HOLD sendiri (modal acuan Rp10 juta + semua hasil HOLD); uangnya dari kas bersama
  const posValue = o.reduce((s, p) => s + p.qty * p.bid, 0);
  const equity = HOLD.START + rc.x + o.reduce((s, p) => s + (p.proceeds || 0) - (p.cost || 0), 0) + posValue;
  return { start: HOLD.START, cash, equity, posValue, bersama: true, running: cfg.hold_run !== "0", open: o, closed: closed.results, stats: st, view, curve, cfg: HOLD, antre: antre.results, jual: jual.results, antre_harga: holdJ(cfg.antre_harga || "{}", {}) || {}, antre_hari: ANTRE.HARI };
}
__name(holdState, "holdState");
async function holdReset(env) {
  const db = env.DB;
  await holdSchema(db);
  const now = Date.now();
  await db.batch([
    db.prepare("DELETE FROM hold_pos"),
    db.prepare("DELETE FROM log WHERE agent = 'HOLD'"),
    cfgStmt(db, "hold_cash", HOLD.START),
    cfgStmt(db, "hold_curve", JSON.stringify([{ ts: now, equity: HOLD.START }])),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "HOLD", "RESET", "-", "akun HOLD direset ke " + idr(HOLD.START))
  ]);
}
__name(holdReset, "holdReset");

// ===================== PRE-PUMP BUYER 3%: beli otomatis SEBELUM pump, jual di +3% (uang virtual) =====================
// Akun virtual TERPISAH. Sumber kandidat: Pump Detector (status PRE-PUMP & AKUMULASI, harga Gate).
// BREAKOUT sengaja tidak dibeli (harga sudah lari). Order uang asli tidak pernah dikirim dari sini.
var PPB = {
  START: 1e7,
  TP: 0.03,             // target jual +3% dari harga beli
  SL: 0.015,            // stop loss -1,5%
  KUNCI: 0.02,          // sempat +2% -> SL naik ke titik impas (harga beli + fee)
  MAX_MS: 4 * 36e5,     // maks tahan 4 jam
  MAX_OPEN: 5,
  PORSI: 0.2,          // 25% ekuitas per koin
  PORSI_UJI: 0.1,       // 10% kalau riwayat pola itu masih rugi
  MIN_SKOR: 50,
  MIN_BELI: 0.52,       // minimal 52% transaksi adalah pembelian (mode belajar)
  MIN_TRADES: 15,
  MAX_SCAN: 6,
  MAX_SPREAD: 5e-3,
  MAX_CHG24: 0.15,      // sudah naik > 15% dlm 24 jam = rawan pucuk
  MIN_RNG: 0.015,       // rentang 4 jam terlalu sempit = sulit mencapai +3%
  MAX_RNG: 0.12,        // rentang 4 jam terlalu liar = stop loss mudah terlewati
  COOLDOWN_MS: 2 * 36e5,
  RUGI_HARI: -0.03,
  BELAJAR_N: 20
};
var SQL_KAS_PPB = "(SELECT " + PPB.START + " + COALESCE(SUM(CASE WHEN status = 'CLOSED' THEN pnl ELSE -cost END), 0) FROM ppb_pos)";
async function ppbSchema(db) {
  await db.prepare("CREATE TABLE IF NOT EXISTS ppb_pos (id INTEGER PRIMARY KEY AUTOINCREMENT, pair TEXT, status TEXT, tipe TEXT, skor INTEGER, uji INTEGER DEFAULT 0, entry REAL, qty REAL, cost REAL, sl REAL, peak REAL, alasan TEXT, opened_at INTEGER, closed_at INTEGER, exit REAL, pnl REAL, pnl_pct REAL, exit_reason TEXT)").run();
}
// Skor 0-100: pola volume (40) + pembeli dominan (30) + paus (10) + jenis pola (10) + BTC (10)
function ppbSkor(k, r, btc1h) {
  const net = r.wB - r.wS;
  return Math.round(k.score * 0.4 + clamp01((r.ratio - 0.5) / 0.2) * 30 + (net > 0 ? 10 : 0) + (k.status === "PRE-PUMP" ? 10 : 5) + (btc1h == null ? 5 : btc1h >= 0 ? 10 : clamp01(1 + btc1h / 0.01) * 10));
}
// Belajar: hasil nyata setiap pola di pump_log, dihitung memakai aturan TP/SL/4 jam dan fee yang sama.
// Kalau harga sempat menyentuh SL dan TP sekaligus, dianggap rugi (urutannya tidak diketahui).
var ppbBelajarSql = "SELECT status, COUNT(*) AS n, SUM(CASE WHEN naik >= " + PPB.TP + " AND turun > -" + PPB.SL + " THEN 1 ELSE 0 END) AS menang, AVG(CASE WHEN turun <= -" + PPB.SL + " THEN -" + PPB.SL + " WHEN naik >= " + PPB.TP + " THEN " + PPB.TP + " ELSE akhir END) - " + 2 * CFG.FEE + " AS hasil FROM pump_log WHERE selesai = 1 GROUP BY status";
async function ppbCycle(env, o) {
  const db = env.DB, now = o.now;
  await ppbSchema(db);
  const cfg = await getCfg(db);
  const harga = (pair) => o.gate && o.gate[pair] || o.tickers[pair];
  const [qOpen, qKas, qBaru] = await db.batch([
    db.prepare("SELECT * FROM ppb_pos WHERE status = 'OPEN'"),
    db.prepare("SELECT " + SQL_KAS_PPB + " AS kas"),
    db.prepare("SELECT DISTINCT pair FROM ppb_pos WHERE closed_at > ?").bind(now - PPB.COOLDOWN_MS)
  ]);
  let kas = qKas.results[0].kas;
  const jeda = new Set(qBaru.results.map((r) => r.pair));
  const stmts = [], sisa = [];
  const L = (action, pair, reason) => {
    stmts.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'PRE-PUMP BUYER', ?, ?, ?)").bind(now, action, pair, reason));
    if (action === "ENTER" || action === "EXIT") o.notif.push({ action, pair, reason: "[PRE-PUMP 3%] " + reason });
  };
  // ---- JUAL ----
  for (const p of qOpen.results) {
    const t = harga(p.pair);
    if (!t || p.tahan) { sisa.push(p); continue; }
    const bid = t.bid, g = bid / p.entry - 1;
    const peak = Math.max(p.peak, bid);
    let why = null;
    if (g >= PPB.TP) why = `target tercapai ${pct(g)}`;
    else if (bid <= p.sl) why = p.sl > p.entry ? `SL impas terkunci ${pct(g)}` : `stop loss ${pct(g)}`;
    else if (now - p.opened_at >= PPB.MAX_MS) why = `4 jam tanpa pump ${pct(g)}`;
    if (why) {
      const pnl = p.qty * bid * (1 - CFG.FEE) - p.cost;
      kas += p.cost + pnl;
      jeda.add(p.pair);
      stmts.push(db.prepare("UPDATE ppb_pos SET status = 'CLOSED', exit = ?, peak = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'").bind(bid, peak, pnl, pnl / p.cost, why, now, p.id));
      L("EXIT", p.pair, `${why} \xB7 bersih ${pnl >= 0 ? "+" : "-"}${idr(Math.abs(pnl))} (${pct(pnl / p.cost)})`);
      continue;
    }
    const sl = peak / p.entry - 1 >= PPB.KUNCI ? Math.max(p.sl, p.entry * (1 + 2 * CFG.FEE)) : p.sl;
    if (peak > p.peak || sl > p.sl) stmts.push(db.prepare("UPDATE ppb_pos SET peak = ?, sl = ? WHERE id = ?").bind(peak, sl, p.id));
    sisa.push({ ...p, peak, sl });
  }
  const nilai = () => kas + sisa.reduce((s, p) => s + p.qty * ((harga(p.pair) || {}).bid || p.entry), 0);
  // ---- REM HARIAN ----
  const hari = new Date(now + 7 * 36e5).toISOString().slice(0, 10);
  const h0 = holdJ(cfg.ppb_hari || "null", null);
  const awal = h0 && h0.hari === hari ? h0.eq : nilai();
  if (!h0 || h0.hari !== hari) stmts.push(cfgStmt(db, "ppb_hari", JSON.stringify({ hari, eq: awal })));
  const pnlHari = awal > 0 ? nilai() / awal - 1 : 0;
  const rem = pnlHari <= PPB.RUGI_HARI;
  const jalan = cfg.ppb_run !== "0";
  // ---- BELI ----
  const belajar = o.belajar || [];
  const daftar = (o.pump || []).filter((k) => k.status === "PRE-PUMP" || k.status === "AKUMULASI").map((k) => {
    const t = o.gate && o.gate[k.pair];
    const c = { pair: k.pair, tipe: k.status, harga: k.harga, mult: k.mult, chg1h: k.chg1h, pola: k.score, skor: null, beli: null, note: "", k, t };
    const spread = t ? (t.ask - t.bid) / t.last : 1;
    if (!t) c.note = "harga Gate tidak ada";
    else if (sisa.some((p) => p.pair === k.pair)) c.note = "sudah dipegang";
    else if (jeda.has(k.pair)) c.note = "jeda 2 jam setelah jual";
    else if (spread > PPB.MAX_SPREAD) c.note = `selisih harga ${pct(spread)} terlalu lebar`;
    else if (k.chg24 > PPB.MAX_CHG24) c.note = `sudah ${pct(k.chg24, 0)} dlm 24 jam, rawan pucuk`;
    else if (k.rng < PPB.MIN_RNG) c.note = "gerak terlalu kecil untuk +3%";
    else if (k.rng > PPB.MAX_RNG) c.note = "gerak terlalu liar";
    else c.ok = true;
    return c;
  });
  const uji = daftar.filter((c) => c.ok).sort((a, b) => (a.tipe === "PRE-PUMP" ? 0 : 1) - (b.tipe === "PRE-PUMP" ? 0 : 1) || b.pola - a.pola).slice(0, PPB.MAX_SCAN);
  for (const c of daftar) if (c.ok && !uji.includes(c)) c.note = "antre dicek";
  let radar = {};
  if (uji.length) try { radar = await buyRadarScan(uji.map((c) => c.k), { Gate: o.gate }, now); } catch (e) {}
  for (const c of uji) {
    const r = radar[c.pair];
    if (!r || r.ratio == null || r.n < PPB.MIN_TRADES) { c.note = "transaksi terlalu sepi"; continue; }
    c.beli = r.ratio;
    c.skor = ppbSkor(c.k, r, o.btc1h);
    if (r.ratio < PPB.MIN_BELI) c.note = `pembeli baru ${Math.round(r.ratio * 100)}% (syarat ${Math.round(PPB.MIN_BELI * 100)}%)`;
    else if (c.skor < PPB.MIN_SKOR) c.note = `skor ${c.skor} < ${PPB.MIN_SKOR}`;
    else c.siap = true;
  }
  for (const c of uji.filter((x) => x.siap).sort((a, b) => b.skor - a.skor)) {
    if (!jalan) { c.note = "pembeli dijeda"; continue; }
    if (o.marketBad) { c.note = "ditahan: BTC turun tajam"; continue; }
    if (rem) { c.note = "rem harian -3% aktif"; continue; }
    if (sisa.length >= PPB.MAX_OPEN) { c.note = `maks ${PPB.MAX_OPEN} koin`; continue; }
    const b = belajar.find((x) => x.status === c.tipe);
    const kecil = !!(b && b.n >= PPB.BELAJAR_N && b.hasil < 0);
    const size = Math.min(nilai() * (kecil ? PPB.PORSI_UJI : PPB.PORSI), kas);
    if (size < CFG.MIN_ORDER) { c.note = "kas tidak cukup"; continue; }
    const ask = c.t.ask, qty = size * (1 - CFG.FEE) / ask, sl = ask * (1 - PPB.SL);
    const alasan = `${c.tipe} \xB7 skor ${c.skor} \xB7 volume ${c.mult.toFixed(1)}\xD7 \xB7 ${Math.round(c.beli * 100)}% pembeli \xB7 1 jam ${pct(c.chg1h)}` + (kecil ? " \xB7 ukuran uji" : "");
    stmts.push(db.prepare("INSERT INTO ppb_pos (pair, status, tipe, skor, uji, entry, qty, cost, sl, peak, alasan, opened_at) SELECT ?, 'OPEN', ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM ppb_pos WHERE status = 'OPEN' AND pair = ?)")
      .bind(c.pair, c.tipe, c.skor, kecil ? 1 : 0, ask, qty, size, sl, c.t.bid, alasan, now, c.pair));
    kas -= size;
    sisa.push({ pair: c.pair, entry: ask, qty, cost: size, sl, peak: c.t.bid, opened_at: now });
    c.note = "DIBELI";
    L("ENTER", c.pair, `beli @ ${price(ask)} \xB7 ${idr(size)} \xB7 target ${price(ask * (1 + PPB.TP))} \xB7 SL ${price(sl)} \xB7 ${alasan}`);
  }
  const view = {
    ts: now, rem, pnlHari, btcBuruk: !!o.marketBad, gate: !!o.gate, menit: o.menit || 0, belajar,
    bids: Object.fromEntries(sisa.map((p) => [p.pair, (harga(p.pair) || {}).bid || null])),
    kandidat: daftar.sort((a, b) => (b.skor ?? -1) - (a.skor ?? -1) || b.pola - a.pola).slice(0, 8).map((c) => ({ pair: c.pair, tipe: c.tipe, harga: c.harga, mult: c.mult, chg1h: c.chg1h, skor: c.skor, beli: c.beli, note: c.note }))
  };
  stmts.push(cfgStmt(db, "ppb_view", JSON.stringify(view)));
  if (cfg.ppb_error) stmts.push(cfgStmt(db, "ppb_error", ""));
  await db.batch(stmts);
}
async function ppbState(db, cfg) {
  await ppbSchema(db);
  const [o, c, s, k] = await db.batch([
    db.prepare("SELECT * FROM ppb_pos WHERE status = 'OPEN' ORDER BY opened_at DESC"),
    db.prepare("SELECT * FROM ppb_pos WHERE status = 'CLOSED' ORDER BY id DESC LIMIT 6"),
    db.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(exit >= entry * " + (1 + PPB.TP) + "), 0) AS kena, COALESCE(SUM(pnl), 0) AS pnl FROM ppb_pos WHERE status = 'CLOSED'"),
    db.prepare("SELECT " + SQL_KAS_PPB + " AS kas")
  ]);
  const view = holdJ(cfg.ppb_view || "null", null);
  const open = o.results.map((p) => ({ ...p, bid: view && view.bids && view.bids[p.pair] || p.entry }));
  const kas = k.results[0].kas;
  return { start: PPB.START, kas, equity: kas + open.reduce((a, p) => a + p.qty * p.bid, 0), running: cfg.ppb_run !== "0", open, closed: c.results, stats: s.results[0], view, cfg: PPB, error: cfg.ppb_error || "" };
}
async function ppbReset(db) {
  await ppbSchema(db);
  await db.batch([
    db.prepare("DELETE FROM ppb_pos"),
    cfgStmt(db, "ppb_hari", ""),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'PRE-PUMP BUYER', 'RESET', '-', ?)").bind(Date.now(), "akun Pre-Pump Buyer direset ke " + idr(PPB.START))
  ]);
}

// ===== PENGAMAN RISIKO SEMUA ROBOT (setelah kasus MMT: dibeli saat sudah +48%/24j lalu kena SL -10%, rugi Rp657rb) =====
//   1. Anti kejar pucuk: koin yang sudah naik > 15% dalam 24 jam tidak dibeli robot mana pun
//   2. Batas rugi per transaksi: ukuran posisi dibatasi supaya bila kena SL, rugi maks 0,5% ekuitas
// mode hati-hati BTC: dihitung tiap siklus; semua robot beli setengah ukuran saat BTC melemah
var BTC_HATI = { on: false, alasan: "" };
// GERBANG AKURASI: tiap pola (robot + timeframe + jenis sinyal) dinilai dari hasil 30 hari terakhir
var POLA = {}, POLA_SET = { MIN_N: 10, MIN_WR: 0.6, UJI: 0.25, HARI: 30 };
async function muatPola(db, now) {
  const t0 = now - POLA_SET.HARI * 864e5, W = "WHERE status = 'CLOSED' AND closed_at > ?";
  const r = await db.batch([
    db.prepare("SELECT 'MTF|' || tf AS k, pnl FROM mtf_pos " + W).bind(t0),
    db.prepare("SELECT 'BB|' || tf || '|' || det AS k, pnl FROM bb_pos " + W).bind(t0),
    db.prepare("SELECT 'MACD|' || tf AS k, pnl FROM macd_pos " + W).bind(t0),
    db.prepare("SELECT 'AIS|' || label AS k, pnl FROM ais_pos " + W).bind(t0),
    db.prepare("SELECT 'PAUS' AS k, pnl FROM paus_pos " + W).bind(t0)
  ]);
  const m = {};
  for (const x of r) for (const row of x.results || []) { const s = m[row.k] || (m[row.k] = { n: 0, w: 0 }); s.n++; if (row.pnl > 0) s.w++; }
  return m;
}
function polaGerbang(k) {
  const s = POLA[k] || { n: 0, w: 0 };
  if (s.n < POLA_SET.MIN_N) return { x: POLA_SET.UJI, note: "pola baru (" + s.n + "/" + POLA_SET.MIN_N + " trade) \xB7 ukuran uji 1/4" };
  const wr = s.w / s.n;
  if (wr < POLA_SET.MIN_WR) return { x: 0, note: "akurasi pola " + Math.round(wr * 100) + "% < " + POLA_SET.MIN_WR * 100 + "% (" + s.w + "/" + s.n + ") \xB7 diblokir" };
  return { x: 1, note: "akurasi pola " + Math.round(wr * 100) + "% (" + s.w + "/" + s.n + ")" };
}
// KONFIRMASI 7 INDIKATOR (candle 1 jam): syarat tambahan sebelum robot mana pun membeli.
// Volume wajib, lalu minimal 5 dari 7 terpenuhi.
var K7 = {}, K7_RADAR = {}, K7_MIN = 5, K7_MAX_ATR = 0.05;
function konfirmasi7(pair) {
  const x = K7[pair];
  if (!x || x.err || !x.a || !x.b) return { ok: false, note: "7 indikator: data candle 1 jam belum ada" };
  const a = x.a, b = x.b, m = a.macd || {}, r = K7_RADAR[pair];
  // filter volatilitas ekstrem: rata-rata rentang candle 1 jam (ATR14) > 5% harga = terlalu liar, SL mudah tersapu
  const atrPct = a.atr > 0 && a.close > 0 ? a.atr / a.close : 0;
  if (atrPct > K7_MAX_ATR) return { ok: false, note: "volatilitas ekstrem: ATR 1 jam " + (atrPct * 100).toFixed(1) + "% > " + K7_MAX_ATR * 100 + "%" };
  const cek = [
    ["RSI", a.rsi >= 50 && a.rsi <= 65 && a.rsi > (a.rsiP ?? a.rsi)],
    ["MACD", m.m > m.s && m.h > 0],
    ["EMA", a.e9 > a.e21 && a.e21 > a.e50],
    ["VOLUME", b.volX >= 1.5],
    ["BOLL", b.close > b.mb && b.volX >= 1],
    ["ORDERBOOK", r && r.ratio != null ? r.ratio > 0.5 : null],
    ["VWAP", b.vwap ? b.close > b.vwap : null]
  ];
  const lolos = cek.filter((q) => q[1] === true).map((q) => q[0]), gagal = cek.filter((q) => q[1] === false).map((q) => q[0]);
  const n = lolos.length, ringkas = "7 indikator " + n + "/7";
  if (!lolos.includes("VOLUME")) return { ok: false, n, note: ringkas + " \xB7 volume 1 jam belum 1,5\xD7 (wajib)" };
  if (n < K7_MIN) return { ok: false, n, note: ringkas + " \xB7 kurang: " + gagal.join(", ") };
  return { ok: true, n, note: ringkas + " \xB7 " + lolos.join(", ") };
}
var BTC_1J_STOP = false; // robot 1 Jam berhenti beli saat BTC turun >= 0,5% dalam 1 jam
function hatiX() { return BTC_HATI.on ? 0.5 : 1; }
var RISIKO = { MAX_RUGI: 0.005, MAX_NAIK24: 0.15, KEJAR_PORSI: 1 / 3, KEJAR_SL: 0.03 };
function naik24(t) { return t && t.p24 > 0 ? t.last / t.p24 - 1 : 0; }
// koin tren kuat (naik >15%/24j) boleh dibeli langsung, tapi ukuran 1/3 dan SL maks 3%
function kejarX(t) { return naik24(t) > RISIKO.MAX_NAIK24 ? RISIKO.KEJAR_PORSI : 1; }
function slKejar(t, sl) { return naik24(t) > RISIKO.MAX_NAIK24 ? Math.min(sl, RISIKO.KEJAR_SL) : sl; }
// prioritas HOLD: robot lain menyisakan kas cadangan untuk HOLD selama HOLD masih punya slot kosong
var HOLD_CAD = 0;
// HOLD: batas modal per koin supaya bila semua tahap S1-S3 terbeli lalu kena SL, rugi maks 1% ekuitas
function batasRisikoHold(ekuitas, S, sl) {
  const w = HOLD.SPLIT, rata = S.reduce((t, v, i) => t + v * (w[i] || 0), 0) / w.slice(0, S.length).reduce((t, x) => t + x, 0);
  const turun = rata > 0 ? Math.max(0.02, (rata - sl) / rata) : 0.1;
  return ekuitas * 0.01 / turun;
}
function batasRisiko(ekuitas, slPct) { return ekuitas * RISIKO.MAX_RUGI / Math.max(slPct, 0.005); }
// 3. Rem rugi beruntun: robot yang 3 transaksi terakhirnya rugi semua berhenti beli 12 jam sejak rugi terakhir
async function rugiBeruntun(db, tabel, now, n = 3, jam = 12) {
  const r = (await db.prepare("SELECT pnl, closed_at FROM " + tabel + " WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + n).all()).results;
  return r.length >= n && r.every((x) => (x.pnl || 0) <= 0) && now - r[0].closed_at < jam * 36e5;
}
// ===================== TRADER 1 JAM · 1 HARI · 1 MINGGU (uang virtual, MODAL BERSAMA bot utama) =====================
// Tiga trader dengan strategi sama ("beli saat koreksi di tren naik"), beda jangka waktu candle:
//   - Tren naik : harga candle terakhir > EMA50, EMA20 > EMA50, EMA50 naik dibanding 5 candle lalu
//   - Koreksi   : harga sekarang dekat EMA20 (antara EMA20 - 0,5 ATR dan EMA20 + 0,6 ATR), tetap di atas EMA50
//   - Pantulan  : candle terakhir yang sudah tutup berwarna hijau, RSI14 antara 40-65
//   - BTC       : 1 Jam = BTC tidak sedang jatuh tajam · 1 Hari = BTC harian di atas SMA20 · 1 Minggu = BTC mingguan juga tren naik
// Target bertingkat: 1 Jam TP +3% / SL -1,5% · 1 Hari TP +7% / SL -3,5% · 1 Minggu TP +15% / SL -7%.
// Kas diambil dari kas bot utama (SQL_KAS ikut menghitung mtf_pos), jadi ketiganya berbagi satu ekuitas.
var MTF = {
  UNIVERSE: 15,          // 15 koin paling likuid (tanpa stablecoin)
  FETCH_PER_CYCLE: 4,    // maks 4 permintaan candle per siklus 5 menit (hemat jatah permintaan Worker)
  MIN_CANDLE: 55,
  RSI_MIN: 40,
  RSI_MAX: 65,
  ATR_BAWAH: 0.5,
  ATR_ATAS: 0.6,
  MIN_SKOR: 60,
  TF: {
    // 1 Jam: sekarang hanya data (7 indikator, Bollinger/MACD 1J, AI Score); trader tidak lagi membeli di 1 jam
    "1J": { nama: "1 Jam", bar: "1H", gate: "1h", per: 36e5, ttl: 60 * 6e4, tp: 0.03, sl: 0.015, kunci: 0.02, maxMs: 12 * 36e5, porsi: 0.08, maxOpen: 2, jeda: 3 * 36e5, dataSaja: true },
    "1H": { nama: "1 Hari", bar: "1Dutc", gate: "1d", per: 864e5, ttl: 4 * 36e5, tp: 0.07, sl: 0.035, kunci: 0.045, maxMs: 5 * 864e5, porsi: 0.1, maxOpen: 2, jeda: 864e5 },
    "2H": { nama: "2 Hari", bar: "2Dutc", gate: "1d", agg: 2, per: 2 * 864e5, ttl: 6 * 36e5, tp: 0.09, sl: 0.045, kunci: 0.06, maxMs: 8 * 864e5, porsi: 0.1, maxOpen: 2, jeda: 2 * 864e5 },
    "3H": { nama: "3 Hari", bar: "3Dutc", gate: "1d", agg: 3, per: 3 * 864e5, ttl: 8 * 36e5, tp: 0.11, sl: 0.055, kunci: 0.075, maxMs: 12 * 864e5, porsi: 0.11, maxOpen: 2, jeda: 3 * 864e5 },
    "1M": { nama: "1 Minggu", bar: "1Wutc", gate: "7d", per: 7 * 864e5, ttl: 12 * 36e5, tp: 0.15, sl: 0.07, kunci: 0.1, maxMs: 28 * 864e5, porsi: 0.12, maxOpen: 2, jeda: 7 * 864e5 },
    // 4 Jam: hanya data untuk Robot AI Score (konfirmasi), tidak diperdagangkan trader 1J/1H/1M
    "4J": { nama: "4 Jam", bar: "4H", gate: "4h", per: 4 * 36e5, ttl: 2 * 36e5, dataSaja: true }
  }
};
async function mtfSchema(db) {
  await db.prepare(MTF_TABLE).run();
}
// nilai pasar posisi trader 1J/1H/1M yang masih terbuka (dipakai untuk ekuitas bersama)
function mtfNilai(rows, tickers, bids) {
  return rows.reduce((s, p) => s + p.qty * ((tickers && tickers[p.pair] && tickers[p.pair].bid) || (bids && bids[p.pair]) || p.entry), 0);
}
async function mtfCandles(symU, tf, now) {
  const H = { headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" } };
  const rapikan = (c) => {
    c.sort((a, b) => a.t - b.t);
    const live = c.length && c[c.length - 1].t + tf.per > now ? c.pop() : null; // candle yang belum tutup
    return { c, live };
  };
  try {
    const r = await fetch("https://www.okx.com/api/v5/market/candles?instId=" + symU + "-USDT&bar=" + tf.bar + "&limit=100", H);
    if (r.ok) {
      const j = await r.json();
      const x = rapikan((j.data || []).map((k) => ({ t: +k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5] })));
      if (x.c.length >= MTF.MIN_CANDLE) return { ...x, ex: "OKX" };
    }
  } catch (e) {}
  try {
    const r = await fetch("https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=" + kodeBursa(symU) + "_USDT&interval=" + tf.gate + "&limit=" + (tf.agg ? 300 : 100), H);
    if (r.ok) {
      const j = await r.json();
      let rows = (Array.isArray(j) ? j : []).map((k) => ({ t: +k[0] * 1e3, o: +k[5], h: +k[3], l: +k[4], c: +k[2], v: +k[6] }));
      if (tf.agg) { // Gate tidak punya candle 2/3 hari: gabungkan candle harian
        rows.sort((a, b) => a.t - b.t);
        const g = new Map();
        for (const k of rows) {
          const key = Math.floor(k.t / tf.per) * tf.per, x = g.get(key);
          if (!x) g.set(key, { t: key, o: k.o, h: k.h, l: k.l, c: k.c, v: k.v });
          else { x.h = Math.max(x.h, k.h); x.l = Math.min(x.l, k.l); x.c = k.c; x.v += k.v; }
        }
        rows = [...g.values()];
      }
      const x = rapikan(rows);
      if (x.c.length >= MTF.MIN_CANDLE) return { ...x, ex: "Gate" };
    }
  } catch (e) {}
  return null;
}
// Hitung EMA20/EMA50, RSI14, ATR14 dari candle yang sudah tutup. Level dikonversi ke Rupiah memakai
// rasio harga Rupiah sekarang / harga USDT candle berjalan, supaya bisa dibandingkan langsung dengan harga bot.
function mtfAnalisa(c, live, hargaIdr) {
  const cl = c.map((k) => k.c), n = cl.length;
  const ema = (len) => {
    const k = 2 / (len + 1), out = new Array(n).fill(null);
    let e = cl.slice(0, len).reduce((a, b) => a + b, 0) / len;
    out[len - 1] = e;
    for (let i = len; i < n; i++) { e = cl[i] * k + e * (1 - k); out[i] = e; }
    return out;
  };
  const e20 = ema(20), e50 = ema(50), e9 = ema(9), e21 = ema(21);
  let g = 0, l = 0, rsiP = 50;
  for (let i = 1; i <= 14; i++) { const d = cl[i] - cl[i - 1]; if (d > 0) g += d; else l -= d; }
  g /= 14; l /= 14;
  for (let i = 15; i < n; i++) {
    if (i === n - 1) rsiP = l === 0 ? 100 : 100 - 100 / (1 + g / l); // RSI candle sebelumnya
    const d = cl[i] - cl[i - 1]; g = (g * 13 + Math.max(d, 0)) / 14; l = (l * 13 + Math.max(-d, 0)) / 14;
  }
  const rsi = l === 0 ? 100 : 100 - 100 / (1 + g / l);
  const tr = (i) => Math.max(c[i].h - c[i].l, Math.abs(c[i].h - c[i - 1].c), Math.abs(c[i].l - c[i - 1].c));
  let atr = 0;
  for (let i = 1; i <= 14; i++) atr += tr(i);
  atr /= 14;
  for (let i = 15; i < n; i++) atr = (atr * 13 + tr(i)) / 14;
  const akhir = c[n - 1], f = hargaIdr / ((live && live.c) || akhir.c);
  // MACD 12/26/9 (garis MACD, garis sinyal, histogram 2 candle terakhir)
  const e12 = ema(12), e26 = ema(26), mline = [];
  for (let i = 25; i < n; i++) mline.push(e12[i] - e26[i]);
  const ks = 2 / 10, sig = [];
  let sv = mline.slice(0, 9).reduce((a2, b2) => a2 + b2, 0) / 9;
  for (let i = 0; i < mline.length; i++) { if (i >= 9) sv = mline[i] * ks + sv * (1 - ks); sig.push(i >= 8 ? sv : null); }
  const mL = mline.length - 1;
  const macd = { m: mline[mL] * f, s: sig[mL] * f, h: (mline[mL] - sig[mL]) * f, hp: (mline[mL - 1] - sig[mL - 1]) * f };
  return {
    macd, rsiP, e9: e9[n - 1] * f, e21: e21[n - 1] * f, e9p: e9[n - 2] * f, e21p: e21[n - 2] * f,
    close: akhir.c * f, e20: e20[n - 1] * f, e50: e50[n - 1] * f, atr: atr * f,
    rsi, hijau: akhir.c > akhir.o, tren: akhir.c > e50[n - 1] && e20[n - 1] > e50[n - 1] && e50[n - 1] > e50[n - 6], t: akhir.t
  };
}
function mtfNilaiSinyal(a, p, btcOk) {
  const bawah = a.e20 - MTF.ATR_BAWAH * a.atr, atas = a.e20 + MTF.ATR_ATAS * a.atr;
  const alasan = [];
  if (!a.tren) alasan.push("belum tren naik");
  if (p < bawah) alasan.push("turun terlalu dalam di bawah EMA20");
  else if (p > atas) alasan.push("belum koreksi (jauh di atas EMA20)");
  if (p <= a.e50) alasan.push("di bawah EMA50");
  if (a.rsi < MTF.RSI_MIN) alasan.push("RSI " + a.rsi.toFixed(0) + " terlalu lemah");
  else if (a.rsi > MTF.RSI_MAX) alasan.push("RSI " + a.rsi.toFixed(0) + " terlalu panas");
  if (!a.hijau) alasan.push("candle terakhir merah");
  const dekat = clamp01(1 - Math.abs(p - a.e20) / Math.max(a.atr, 1e-12));
  const skor = Math.round((a.tren ? 30 : 0) + dekat * 25 + clamp01(1 - Math.abs(a.rsi - 52) / 20) * 20 + (a.hijau ? 15 : 0) + (btcOk ? 10 : 0));
  if (alasan.length === 0 && skor < MTF.MIN_SKOR) alasan.push("skor " + skor + " < " + MTF.MIN_SKOR);
  return { ok: alasan.length === 0, skor, note: alasan.join(" \xB7 "), jarak: p / a.e20 - 1 };
}
// TRADER 1 HARI: selain koreksi EMA20, aktif membeli koin yang ramai pembeli (data Buy Radar).
var RAMAI_BELI = { MIN_RATIO: 0.6, MIN_TRADES: 50, MIN_USD: 5e3, MAX_NAIK24: 0.15, MAX_TURUN15: -0.01, MAX_OPEN: 5 };
function pilihRamai(radar, tickers) {
  return (radar || []).filter((r) => {
    const t = r && tickers[r.pair];
    return !!t && r.ratio >= RAMAI_BELI.MIN_RATIO && r.n >= RAMAI_BELI.MIN_TRADES && r.buyUsd >= RAMAI_BELI.MIN_USD && !holdStable.test(r.pair) && (r.chg15 ?? 0) >= RAMAI_BELI.MAX_TURUN15 && naik24(t) <= RAMAI_BELI.MAX_NAIK24 && (t.ask - t.bid) / t.last <= CFG.MAX_SPREAD;
  }).sort((a, b) => b.ratio - a.ratio);
}
__name(pilihRamai, "pilihRamai");
// TRADER 2 HARI: beli saat harga sudah naik 3% dari harga terendah 24 jam.
// Batas atas 5% supaya tidak membeli koin yang sudah jauh meninggalkan titik rendahnya.
var NAIK_LOW = { MIN: 0.03, MAKS: 0.05, MAX_NAIK24: 0.15, MAX_OPEN: 5 };
function pilihNaikLow(tickers) {
  return Object.values(tickers).filter((t) => {
    if (!(t.low > 0) || holdStable.test(t.pair) || !(t.vol >= CFG.MIN_VOL_BURSA)) return false;
    const naik = t.last / t.low - 1;
    return naik >= NAIK_LOW.MIN - 1e-9 && naik <= NAIK_LOW.MAKS && naik24(t) <= NAIK_LOW.MAX_NAIK24 && (t.ask - t.bid) / t.last <= CFG.MAX_SPREAD;
  }).sort((a, b) => b.vol - a.vol);
}
__name(pilihNaikLow, "pilihNaikLow");
// TRADER 3 HARI & 1 MINGGU: beli koin yang menyentuh Support 1 di candle jangka waktunya sendiri.
// "Menyentuh" = harga antara 1% di atas S1 sampai 3% di bawahnya (lebih dalam dari itu dianggap jebol).
var SENTUH_S1 = { TF: ["3H", "1M"], ATAS: 0.01, BAWAH: 0.03, MAX_OPEN: 5 };
function hitungS1(r, hargaIdr) {
  const usd = r.live ? r.live.c : r.c[r.c.length - 1].c;
  const s1 = holdAnalyze(r.c).sups[0];
  return s1 > 0 && usd > 0 ? s1 * hargaIdr / usd : null;
}
__name(hitungS1, "hitungS1");
function sentuhS1(t, s1) {
  return s1 > 0 && t.last <= s1 * (1 + SENTUH_S1.ATAS) && t.last >= s1 * (1 - SENTUH_S1.BAWAH) && (t.ask - t.bid) / t.last <= CFG.MAX_SPREAD;
}
__name(sentuhS1, "sentuhS1");
async function mtfCycle(env, o) {
  const db = env.DB, now = o.now, tickers = o.tickers || {};
  await mtfSchema(db);
  const cfg = await getCfg(db);
  const cache = holdJ(cfg.mtf_cache || "{}", {}) || {};
  const kode = Object.keys(MTF.TF);
  for (const k of kode) cache[k] = cache[k] || {};
  // ---- perbarui candle (bergiliran, yang paling lama dulu) ----
  const pairs = Object.values(tickers).filter((t) => t.vol > 0 && !holdStable.test(t.pair)).sort((a, b) => b.vol - a.vol).slice(0, MTF.UNIVERSE).map((t) => t.pair);
  if (tickers.btc_idr && !pairs.includes("btc_idr")) pairs.push("btc_idr");
  const basi = [];
  for (const k of kode) {
    const tf = MTF.TF[k];
    for (const pair of pairs) {
      const x = cache[k][pair];
      // data lama tanpa analisa Bollinger (b) ikut diperbarui lebih dulu
      const lengkap = x && (x.err || (x.b && x.a && x.a.macd && x.a.e9 != null && x.b.vwap !== undefined && (!SENTUH_S1.TF.includes(k) || x.s1 !== undefined)));
      if (!x || now - x.ts >= tf.ttl || !lengkap) basi.push({ k, pair, ts: lengkap ? x.ts : 0 });
    }
    for (const pair of Object.keys(cache[k])) if (!pairs.includes(pair)) delete cache[k][pair];
  }
  basi.sort((a, b) => a.ts - b.ts);
  await Promise.all(basi.slice(0, MTF.FETCH_PER_CYCLE).map(async (b) => {
    const t = tickers[b.pair];
    const r = t ? await mtfCandles(sym(b.pair), MTF.TF[b.k], now) : null;
    cache[b.k][b.pair] = r ? { ts: now, ex: r.ex, a: mtfAnalisa(r.c, r.live, t.last), b: bbAnalisa(r.c, r.live, t.last), s1: SENTUH_S1.TF.includes(b.k) ? hitungS1(r, t.last) : void 0 } : { ts: now, err: 1 };
  }));
  K7 = cache["1J"] || {};
  const [qOpen, qKas, qJeda] = await db.batch([
    db.prepare("SELECT * FROM mtf_pos WHERE status = 'OPEN'"),
    db.prepare("SELECT " + SQL_KAS + " AS kas"),
    db.prepare("SELECT tf, pair, MAX(closed_at) AS t FROM mtf_pos WHERE status = 'CLOSED' AND closed_at > ? GROUP BY tf, pair").bind(now - 7 * 864e5)
  ]);
  const qMain = { results: await posisiLain(db, ["mtf_pos"]) };
  let kas = qKas.results[0].kas;
  const jeda = new Map(qJeda.results.map((r) => [r.tf + "|" + r.pair, r.t]));
  const stmts = [], sisa = [];
  const L = (k, action, pair, reason) => {
    stmts.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "TRADER " + k, action, pair, reason));
    if (action === "ENTER" || action === "EXIT") o.notif.push({ action, pair, reason: "[TRADER " + MTF.TF[k].nama.toUpperCase() + "] " + reason });
  };
  // ---- JUAL ----
  for (const p of qOpen.results) {
    const tf = MTF.TF[p.tf], t = tickers[p.pair];
    if (!tf || !t || p.tahan) { sisa.push(p); continue; }
    const bid = t.bid, g = bid / p.entry - 1, peak = Math.max(p.peak || 0, bid);
    let why = null;
    if (bid >= p.tp) why = "target tercapai " + pct(g);
    else if (bid <= p.sl) why = p.sl > p.entry ? "SL impas terkunci " + pct(g) : "stop loss " + pct(g);
    else if (now - p.opened_at >= tf.maxMs) why = "batas waktu " + lama0(tf.maxMs) + " habis " + pct(g);
    if (why) {
      const pnl = p.qty * bid * (1 - CFG.FEE) - p.cost;
      kas += p.cost + pnl;
      jeda.set(p.tf + "|" + p.pair, now);
      stmts.push(db.prepare("UPDATE mtf_pos SET status = 'CLOSED', exit = ?, peak = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'").bind(bid, peak, pnl, pnl / p.cost, why, now, p.id));
      L(p.tf, "EXIT", p.pair, why + " \xB7 bersih " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")");
      continue;
    }
    const sl = peak / p.entry - 1 >= tf.kunci ? Math.max(p.sl, p.entry * (1 + 2 * CFG.FEE)) : p.sl;
    if (peak > (p.peak || 0) || sl > p.sl) stmts.push(db.prepare("UPDATE mtf_pos SET peak = ?, sl = ? WHERE id = ?").bind(peak, sl, p.id));
    sisa.push({ ...p, peak, sl });
  }
  // ekuitas bersama = kas + posisi bot utama + posisi trader 1J/1H/1M
  const ekuitas = () => kas + mtfNilai(qMain.results, tickers) + mtfNilai(sisa, tickers);
  const jalan = cfg.mtf_run !== "0";
  const remBeruntun = await rugiBeruntun(db, "mtf_pos", now);
  // BTC per jangka waktu
  const btcA = (k) => { const x = cache[k].btc_idr; return x && x.a ? x.a : null; };
  const btcOk = {
    "1J": !o.marketBad && !BTC_1J_STOP,
    "1H": !o.marketBad && o.btcDayOk !== false,
    "2H": !o.marketBad && o.btcDayOk !== false,
    "3H": !o.marketBad && o.btcDayOk !== false,
    "1M": !o.marketBad && o.btcDayOk !== false && !!(btcA("1M") && btcA("1M").tren)
  };
  const view = { ts: now, jalan, btcOk, dayHit: !!o.dayHit, siap: {}, kandidat: {}, bids: {} };
  // ---- PERINTAH SEKALI (1 Jan 2027, permintaan pemilik): Trader 1 Minggu beli ETH & SOL masing-masing Rp1jt, lalu ikut aturan cicil ----
  for (const koin of ["eth", "sol"]) {
    const pair = koin + "_idr", t = tickers[pair], size = CICIL.NOMINAL[0], kunci = "beli_" + koin + "_1m";
    if (!cfg[kunci] && t && t.ask > 0 && now < Date.parse("2027-01-03T00:00:00+07:00") && size <= kas - HOLD_CAD && !sisa.some((p) => p.pair === pair)) {
      const ask = t.ask, qty = size * (1 - CFG.FEE) / ask, tp = ask * (1 + CICIL.JUAL2);
      stmts.push(db.prepare("INSERT INTO mtf_pos (tf, pair, status, skor, entry, qty, cost, tp, sl, peak, alasan, opened_at) SELECT '1M', ?, 'OPEN', 0, ?, ?, ?, ?, 0, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM mtf_pos WHERE status = 'OPEN' AND pair = ?)")
        .bind(pair, ask, qty, size, tp, t.bid, "diminta pemilik", now, pair));
      stmts.push(cfgStmt(db, kunci, now));
      kas -= size;
      sisa.push({ tf: "1M", pair, entry: ask, qty, cost: size, tp, sl: 0, peak: t.bid, opened_at: now });
      L("1M", "ENTER", pair, "beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 diminta pemilik");
    }
  }
  // ---- BELI: TRADER 1 HARI, koin ramai pembeli ----
  if (jalan) for (const r of pilihRamai(o.radar, tickers)) {
    const k = "1H", tf = MTF.TF[k], pair = r.pair, t = tickers[pair], terakhir = jeda.get(k + "|" + pair);
    if (sisa.filter((p) => p.tf === k).length >= RAMAI_BELI.MAX_OPEN) break;
    if (sisa.some((p) => p.pair === pair) || qMain.results.some((p) => p.pair === pair)) continue;
    if (terakhir && now - terakhir < tf.jeda) continue;
    const size = CICIL.NOMINAL[0];
    if (size > kas - HOLD_CAD) break;
    const ask = t.ask, qty = size * (1 - CFG.FEE) / ask, tp = ask * (1 + CICIL.JUAL2);
    const alasan = "ramai pembeli " + Math.round(r.ratio * 100) + "% \xB7 " + r.n + " transaksi / " + r.mins + " mnt \xB7 " + (r.ex || "");
    stmts.push(db.prepare("INSERT INTO mtf_pos (tf, pair, status, skor, entry, qty, cost, tp, sl, peak, alasan, opened_at) SELECT ?, ?, 'OPEN', ?, ?, ?, ?, ?, 0, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM mtf_pos WHERE status = 'OPEN' AND pair = ?)")
      .bind(k, pair, Math.round(r.ratio * 100), ask, qty, size, tp, t.bid, alasan, now, pair));
    kas -= size;
    sisa.push({ tf: k, pair, entry: ask, qty, cost: size, tp, sl: 0, peak: t.bid, opened_at: now });
    L(k, "ENTER", pair, "beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 " + alasan);
  }
  // ---- BELI: TRADER 2 HARI, naik 3% dari harga low ----
  if (jalan) for (const t of pilihNaikLow(tickers)) {
    const k = "2H", tf = MTF.TF[k], pair = t.pair, terakhir = jeda.get(k + "|" + pair);
    if (sisa.filter((p) => p.tf === k).length >= NAIK_LOW.MAX_OPEN) break;
    if (sisa.some((p) => p.pair === pair) || qMain.results.some((p) => p.pair === pair)) continue;
    if (terakhir && now - terakhir < tf.jeda) continue;
    const size = CICIL.NOMINAL[0];
    if (size > kas - HOLD_CAD) break;
    const ask = t.ask, qty = size * (1 - CFG.FEE) / ask, tp = ask * (1 + CICIL.JUAL2);
    const alasan = "naik " + pct(t.last / t.low - 1, 1) + " dari low 24 jam " + price(t.low);
    stmts.push(db.prepare("INSERT INTO mtf_pos (tf, pair, status, skor, entry, qty, cost, tp, sl, peak, alasan, opened_at) SELECT ?, ?, 'OPEN', 0, ?, ?, ?, ?, 0, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM mtf_pos WHERE status = 'OPEN' AND pair = ?)")
      .bind(k, pair, ask, qty, size, tp, t.bid, alasan, now, pair));
    kas -= size;
    sisa.push({ tf: k, pair, entry: ask, qty, cost: size, tp, sl: 0, peak: t.bid, opened_at: now });
    L(k, "ENTER", pair, "beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 " + alasan);
  }
  // ---- BELI: TRADER 3 HARI & 1 MINGGU, koin yang menyentuh Support 1 ----
  if (jalan) for (const k of SENTUH_S1.TF) for (const [pair, x] of Object.entries(cache[k])) {
    const tf = MTF.TF[k], t = tickers[pair], terakhir = jeda.get(k + "|" + pair);
    if (sisa.filter((p) => p.tf === k).length >= SENTUH_S1.MAX_OPEN) break;
    if (!t || !x || !sentuhS1(t, x.s1)) continue;
    if (sisa.some((p) => p.pair === pair) || qMain.results.some((p) => p.pair === pair)) continue;
    if (terakhir && now - terakhir < tf.jeda) continue;
    const size = CICIL.NOMINAL[0];
    if (size > kas - HOLD_CAD) break;
    const ask = t.ask, qty = size * (1 - CFG.FEE) / ask, tp = ask * (1 + CICIL.JUAL2);
    const alasan = "menyentuh Support 1 " + price(x.s1) + " (candle " + tf.nama + ")";
    stmts.push(db.prepare("INSERT INTO mtf_pos (tf, pair, status, skor, entry, qty, cost, tp, sl, peak, alasan, opened_at) SELECT ?, ?, 'OPEN', 0, ?, ?, ?, ?, 0, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM mtf_pos WHERE status = 'OPEN' AND pair = ?)")
      .bind(k, pair, ask, qty, size, tp, t.bid, alasan, now, pair));
    kas -= size;
    sisa.push({ tf: k, pair, entry: ask, qty, cost: size, tp, sl: 0, peak: t.bid, opened_at: now });
    L(k, "ENTER", pair, "beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 " + alasan);
  }
  // ---- BELI ----
  for (const k of kode) {
    const tf = MTF.TF[k];
    if (tf.dataSaja) continue;
    const daftar = [];
    let siap = 0;
    for (const pair of pairs) {
      const x = cache[k][pair], t = tickers[pair];
      if (!x || !t) continue;
      if (x.err) { daftar.push({ pair, skor: null, note: "candle tidak tersedia" }); continue; }
      siap++;
      const s = mtfNilaiSinyal(x.a, t.ask, btcOk[k]);
      daftar.push({ pair, skor: s.skor, note: s.note, ok: s.ok, rsi: x.a.rsi, jarak: s.jarak, a: x.a, t });
    }
    view.siap[k] = siap;
    const calon = daftar.filter((c) => c.ok).sort((a, b) => b.skor - a.skor);
    for (const c of calon) {
      const buka = sisa.filter((p) => p.tf === k).length;
      const terakhir = jeda.get(k + "|" + c.pair);
      if (!jalan) { c.note = "trader dijeda"; continue; }
      if (!btcOk[k]) { c.note = k === "1J" ? "ditahan: BTC turun tajam" : k === "1M" ? "ditahan: BTC mingguan belum tren naik" : "ditahan: BTC harian di bawah SMA20"; continue; }
      if (o.dayHit) { c.note = "rem harian bot aktif"; continue; }
      if (sisa.some((p) => p.pair === c.pair)) { c.note = "sudah dipegang trader lain"; continue; }
      if (qMain.results.some((p) => p.pair === c.pair)) { c.note = "dipegang robot lain"; continue; }
      if (terakhir && now - terakhir < tf.jeda) { c.note = "jeda setelah jual"; continue; }
      if (buka >= tf.maxOpen) { c.note = "maks " + tf.maxOpen + " koin"; continue; }
      // penguatan sinyal: volume tidak melemah dan RSI sudah mulai naik (pantulan terkonfirmasi)
      const bx = (cache[k][c.pair] || {}).b;
      if (bx && (bx.volX || 0) < 1) { c.note = "volume melemah (" + (bx.volX || 0).toFixed(1) + "\xD7)"; continue; }
      if (c.a.rsiP != null && c.a.rsi <= c.a.rsiP) { c.note = "RSI belum mulai naik"; continue; }
      if (remBeruntun) { c.note = "jeda 12 jam: 3 kali rugi beruntun"; continue; }
      const k7 = konfirmasi7(c.pair);
      if (!k7.ok) { c.note = k7.note; continue; }
      const pg = polaGerbang("MTF|" + k);
      if (!pg.x) { c.note = pg.note; continue; }
      const slK = slKejar(c.t, tf.sl);
      const size = Math.min(ekuitas() * tf.porsi * hatiX() * kejarX(c.t) * pg.x, batasRisiko(ekuitas(), slK), kas - HOLD_CAD);
      if (size < CFG.MIN_ORDER) { c.note = "kas bersama tidak cukup"; continue; }
      const ask = c.t.ask, qty = size * (1 - CFG.FEE) / ask, tp = ask * (1 + tf.tp), sl = ask * (1 - slK);
      const alasan = (kejarX(c.t) < 1 ? "TREN KUAT " + pct(naik24(c.t), 0) + "/24j (ukuran 1/3, SL " + pct(-slK, 0) + ") \xB7 " : "") + "skor " + c.skor + " \xB7 tren naik \xB7 koreksi ke EMA20 (" + pct(c.jarak, 1) + ") \xB7 RSI " + c.rsi.toFixed(0) + " \xB7 candle " + tf.nama + " hijau";
      stmts.push(db.prepare("INSERT INTO mtf_pos (tf, pair, status, skor, entry, qty, cost, tp, sl, peak, alasan, opened_at) SELECT ?, ?, 'OPEN', ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM mtf_pos WHERE status = 'OPEN' AND pair = ?)")
        .bind(k, c.pair, c.skor, ask, qty, size, tp, sl, c.t.bid, alasan, now, c.pair));
      kas -= size;
      sisa.push({ tf: k, pair: c.pair, entry: ask, qty, cost: size, tp, sl, peak: c.t.bid, opened_at: now });
      c.note = "DIBELI";
      L(k, "ENTER", c.pair, "beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 target " + price(tp) + " (" + pct(tf.tp, 0) + ") \xB7 SL " + price(sl) + " (" + pct(sl / ask - 1, 1) + ") \xB7 " + alasan);
    }
    view.kandidat[k] = daftar.sort((a, b) => (b.ok ? 1 : 0) - (a.ok ? 1 : 0) || (b.skor ?? -1) - (a.skor ?? -1)).slice(0, 5)
      .map((c) => ({ pair: c.pair, skor: c.skor, note: c.note || "", rsi: c.rsi ?? null, jarak: c.jarak ?? null }));
  }
  for (const p of sisa) view.bids[p.pair] = (tickers[p.pair] || {}).bid || null;
  stmts.push(cfgStmt(db, "mtf_cache", JSON.stringify(cache)));
  stmts.push(cfgStmt(db, "mtf_view", JSON.stringify(view)));
  if (cfg.mtf_error) stmts.push(cfgStmt(db, "mtf_error", ""));
  stmts.push(simpanKas(db));
  await db.batch(stmts);
}
var lama0 = (ms) => ms >= 864e5 ? Math.round(ms / 864e5) + " hari" : Math.round(ms / 36e5) + " jam";
async function mtfState(db, cfg) {
  await mtfSchema(db);
  const [o, c, s] = await db.batch([
    db.prepare("SELECT * FROM mtf_pos WHERE status = 'OPEN' ORDER BY opened_at DESC"),
    db.prepare("SELECT * FROM mtf_pos WHERE status = 'CLOSED' ORDER BY id DESC LIMIT 8"),
    db.prepare("SELECT tf, COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(pnl), 0) AS pnl, COALESCE(SUM(cost), 0) AS modal FROM mtf_pos WHERE status = 'CLOSED' GROUP BY tf")
  ]);
  const view = holdJ(cfg.mtf_view || "null", null);
  const open = o.results.map((p) => ({ ...p, bid: view && view.bids && view.bids[p.pair] || p.entry }));
  return { running: cfg.mtf_run !== "0", open, closed: c.results, stats: s.results, view, cfg: MTF, error: cfg.mtf_error || "" };
}

// ===================== BOLLINGER DETECTOR · TANGGA BERGESER (uang virtual, MODAL BERSAMA bot utama) =====================
// Memakai candle yang sama dengan trader 1J/1H/1M (cache mtf_cache, tidak ada permintaan candle tambahan).
// Bollinger Band 20 candle, 2 deviasi: MB = garis tengah, UP = garis atas, DN = garis bawah.
// 4 detektor (satu saja menyala = boleh beli tahap 1):
//   SQUEEZE     : lebar band termasuk 20% tersempit dari 100 candle, makin sempit dibanding 5 candle lalu, harga >= MB
//   AKUMULASI   : volume rata-rata 3 candle terakhir >= 1,5x rata-rata 20 candle sebelumnya, minimal 2 dari 3 candle hijau
//   REVERSAL    : salah satu dari 3 candle terakhir menyentuh DN, candle terakhir hijau, tutup di atas DN dan di atas candle sebelumnya
//   BREAKOUT    : candle terakhir menembus MB dari bawah, atau menembus UP
// TANGGA BERGESER (resistance R1, R2, R3, ... di atas harga beli):
//   - Beli tahap 1 = 40% anggaran saat detektor menyala
//   - Harga menyentuh R berikutnya  -> jual 1/3 sisa, SL naik ke anak tangga sebelumnya (tangga pertama: titik impas)
//   - Harga menembus R itu >= 1%     -> tambah beli 20% anggaran (maks 3 kali), target bergeser ke R selanjutnya
//   - Menyentuh R terakhir           -> jual semua
var BB = {
  N: 20, K: 2,
  SQZ_RANK: 0.2,
  VOL_X: 1.5,
  TEMBUS: 0.01,
  TAHAP1: 0.4, TAMBAH: 0.2, MAKS_TAMBAH: 3,
  MAKS_R: 5,
  TF: {
    "1J": { porsi: 0.08, sl: 0.02, langkah: 0.02, maxMs: 24 * 36e5, maxOpen: 2, jeda: 3 * 36e5, stop: true }, // tidak beli lagi, hanya menjaga posisi lama
    "1H": { porsi: 0.1, sl: 0.05, langkah: 0.05, maxMs: 10 * 864e5, maxOpen: 2, jeda: 864e5 },
    "2H": { porsi: 0.1, sl: 0.06, langkah: 0.06, maxMs: 15 * 864e5, maxOpen: 2, jeda: 2 * 864e5 },
    "3H": { porsi: 0.11, sl: 0.07, langkah: 0.07, maxMs: 20 * 864e5, maxOpen: 2, jeda: 3 * 864e5 },
    "1M": { porsi: 0.12, sl: 0.1, langkah: 0.1, maxMs: 45 * 864e5, maxOpen: 2, jeda: 7 * 864e5 }
  }
};
// Analisa Bollinger dari candle yang sudah tutup. Level dalam Rupiah (f = rasio Rupiah/USDT).
function bbAnalisa(c, live, hargaIdr) {
  const n = c.length, N = BB.N;
  if (n < N + 30) return null;
  const f = hargaIdr / ((live && live.c) || c[n - 1].c);
  const band = (i) => {
    let s = 0, s2 = 0;
    for (let j = i - N + 1; j <= i; j++) { s += c[j].c; s2 += c[j].c * c[j].c; }
    const mb = s / N, sd = Math.sqrt(Math.max(0, s2 / N - mb * mb));
    return { mb, up: mb + BB.K * sd, dn: mb - BB.K * sd };
  };
  const B = [];
  for (let i = N - 1; i < n; i++) B[i] = band(i);
  const bw = (i) => (B[i].up - B[i].dn) / B[i].mb;
  const L = n - 1, a = c[L], b = c[L - 1];
  const daftarBw = [];
  for (let i = Math.max(N - 1, n - 100); i < n; i++) daftarBw.push(bw(i));
  const rank = daftarBw.filter((x) => x < bw(L)).length / daftarBw.length;
  const hijau = (k) => k.c > k.o;
  const det = [];
  if (rank <= BB.SQZ_RANK && bw(L) < bw(L - 5) && a.c >= B[L].mb) det.push("SQUEEZE");
  const vol = (i) => c[i].v || 0;
  let v3 = 0, v20 = 0;
  for (let i = L - 2; i <= L; i++) v3 += vol(i);
  for (let i = L - 22; i <= L - 3; i++) v20 += vol(i);
  v3 /= 3; v20 /= 20;
  const volX = v20 > 0 ? v3 / v20 : 0;
  const hijau3 = [c[L - 2], c[L - 1], a].filter(hijau).length;
  if (volX >= BB.VOL_X && hijau3 >= 2) det.push("AKUMULASI");
  const sentuhDn = [L - 2, L - 1, L].some((i) => c[i].l <= B[i].dn);
  if (sentuhDn && hijau(a) && a.c > B[L].dn && a.c > b.c) det.push("REVERSAL");
  const tembusMb = b.c < B[L - 1].mb && a.c > B[L].mb, tembusUp = b.c <= B[L - 1].up && a.c > B[L].up;
  if (tembusMb || tembusUp) det.push("BREAKOUT");
  // resistance: puncak (pivot 2 kiri/2 kanan) di atas harga + garis UP
  const highs = [];
  for (let i = 2; i < n - 2; i++) if (c[i].h >= c[i - 1].h && c[i].h >= c[i - 2].h && c[i].h >= c[i + 1].h && c[i].h >= c[i + 2].h) highs.push(c[i].h);
  if (B[L].up > a.c * 1.005) highs.push(B[L].up);
  const R = holdMerge(highs.filter((h) => h > a.c * 1.005), false).slice(0, BB.MAKS_R).map((h) => h * f);
  let pv = 0, vv = 0;
  for (let i = Math.max(0, L - 23); i <= L; i++) { pv += (c[i].h + c[i].l + c[i].c) / 3 * vol(i); vv += vol(i); }
  const vwap = vv > 0 ? pv / vv * f : null;
  return {
    t: a.t, close: a.c * f, mb: B[L].mb * f, up: B[L].up * f, dn: B[L].dn * f, bw: bw(L), rank, volX, det, vwap,
    tembus: tembusUp ? "UP" : tembusMb ? "MB" : null, R
  };
}
async function bbCycle(env, o) {
  const db = env.DB, now = o.now, tickers = o.tickers || {};
  await db.prepare(BB_TABLE).run();
  const cfg = await getCfg(db);
  const cache = holdJ(cfg.mtf_cache || "{}", {}) || {};
  const [qOpen, qKas, qJeda] = await db.batch([
    db.prepare("SELECT * FROM bb_pos WHERE status = 'OPEN'"),
    db.prepare("SELECT " + SQL_KAS + " AS kas"),
    db.prepare("SELECT pair, MAX(closed_at) AS t FROM bb_pos WHERE status = 'CLOSED' AND closed_at > ? GROUP BY pair").bind(now - 7 * 864e5)
  ]);
  const qLain = { results: await posisiLain(db, ["bb_pos"]) };
  let kas = qKas.results[0].kas;
  const jalan = cfg.bb_run !== "0";
  const remBeruntun = await rugiBeruntun(db, "bb_pos", now);
  // sinyal (koin + jangka waktu + candle) yang sudah pernah dipakai beli tidak dipakai lagi
  const dipakai = holdJ(cfg.bb_used || "{}", {}) || {};
  for (const key of Object.keys(dipakai)) if (now - dipakai[key] > 8 * 864e5 * 7) delete dipakai[key];
  const lainVal = mtfNilai(qLain.results, tickers);
  const jeda = new Map(qJeda.results.map((r) => [r.pair, r.t])); // jeda per koin, berlaku untuk semua jangka waktu
  const stmts = [], logs = [];
  const nama = (k) => MTF.TF[k].nama;
  const L = (k, action, pair, reason) => {
    logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "BOLLINGER " + k, action, pair, reason));
    if (["ENTER", "ADD", "TAKE", "EXIT"].includes(action)) o.notif.push({ action: action === "ENTER" || action === "ADD" ? "ENTER" : "EXIT", pair, reason: "[BOLLINGER " + nama(k).toUpperCase() + "] " + reason });
  };
  const open = qOpen.results.map((p) => ({ ...p, plan: holdJ(p.plan, {}), buys: holdJ(p.buys, []), sells: holdJ(p.sells, []) }));
  const jual = (p, q, px, tag) => {
    const hasil = q * px * (1 - CFG.FEE);
    kas += hasil; p.qty -= q; p.proceeds = (p.proceeds || 0) + hasil;
    p.sells.push({ tag, price: px, qty: q, proceeds: hasil, ts: now });
    return hasil;
  };
  const beli = (p, px, size, tag) => {
    const q = size * (1 - CFG.FEE) / px;
    kas -= size; p.qty = (p.qty || 0) + q; p.cost = (p.cost || 0) + size;
    p.buys.push({ tag, price: px, qty: q, cost: size, ts: now });
  };
  const nilaiBb = () => open.filter((p) => !p.tutup).reduce((s, p) => s + p.qty * ((tickers[p.pair] || {}).bid || 0), 0);
  const ekuitas = () => kas + lainVal + nilaiBb();
  // ---- KELOLA TANGGA ----
  for (const p of open) {
    const t = tickers[p.pair], tf = BB.TF[p.tf];
    if (!t || !tf || p.tahan) continue;
    const bid = t.bid, ask = t.ask, pl = p.plan, R = pl.R || [];
    p.peak = Math.max(p.peak || 0, bid);
    let tutup = null, ubah = false;
    if (bid <= p.sl) { jual(p, p.qty, bid, "SL"); tutup = p.sl > (pl.entry || 0) ? "SL tangga terkunci " + price(p.sl) : "stop loss " + price(p.sl); }
    else if (now - p.opened_at >= tf.maxMs) { jual(p, p.qty, bid, "WAKTU"); tutup = "batas waktu " + lama0(tf.maxMs) + " habis"; }
    else {
      for (let langkah = 0; langkah < 3 && !tutup; langkah++) {
        const lv = R[pl.k];
        if (lv == null) break;
        const tag = "R" + (pl.k + 1);
        if (pl.st === "target" && bid >= lv * 0.997) {
          if (pl.k >= R.length - 1) { jual(p, p.qty, bid, tag); tutup = "semua dijual di " + tag + " " + price(lv); break; }
          if (bid >= lv * (1 + BB.TEMBUS)) { pl.st = "tembus"; ubah = true; continue; } // langsung tembus: tidak dijual, lanjut tambah beli
          const q = p.qty / 3, hasil = jual(p, q, bid, tag);
          p.sl = Math.max(p.sl, pl.k === 0 ? pl.entry * (1 + 2 * CFG.FEE) : R[pl.k - 1]);
          pl.st = "tembus"; ubah = true;
          L(p.tf, "TAKE", p.pair, "jual 1/3 di " + tag + " " + price(bid) + " \xB7 " + idr(hasil) + " \xB7 SL naik ke " + price(p.sl));
          break;
        }
        if (pl.st === "tembus" && bid >= lv * (1 + BB.TEMBUS)) {
          p.sl = Math.max(p.sl, pl.k === 0 ? pl.entry * (1 + 2 * CFG.FEE) : R[pl.k - 1]);
          if ((pl.tambah || 0) < BB.MAKS_TAMBAH) {
            const size = Math.min(pl.budget * BB.TAMBAH, kas);
            if (size >= CFG.MIN_ORDER && jalan && !o.dayHit) {
              beli(p, ask, size, "tembus " + tag);
              pl.tambah = (pl.tambah || 0) + 1;
              L(p.tf, "ADD", p.pair, "tembus " + tag + " " + price(lv) + " \xB7 tambah beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 target berikutnya " + (R[pl.k + 1] ? "R" + (pl.k + 2) + " " + price(R[pl.k + 1]) : "-"));
            }
          }
          pl.k++; pl.st = "target"; ubah = true;
          continue;
        }
        break;
      }
      if (!tutup && p.qty * bid < 1000) { jual(p, p.qty, bid, "SISA"); tutup = "sisa posisi sangat kecil"; }
    }
    if (tutup) {
      const pnl = p.proceeds - p.cost;
      p.tutup = true;
      jeda.set(p.pair, now);
      stmts.push(db.prepare("UPDATE bb_pos SET status = 'CLOSED', plan = ?, buys = ?, sells = ?, qty = 0, cost = ?, proceeds = ?, sl = ?, peak = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'")
        .bind(JSON.stringify(pl), JSON.stringify(p.buys), JSON.stringify(p.sells), p.cost, p.proceeds, p.sl, p.peak, pnl, pnl / p.cost, tutup, now, p.id));
      L(p.tf, "EXIT", p.pair, tutup + " \xB7 hasil bersih " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")");
    } else {
      stmts.push(db.prepare("UPDATE bb_pos SET plan = ?, buys = ?, sells = ?, qty = ?, cost = ?, proceeds = ?, sl = ?, peak = ? WHERE id = ?")
        .bind(JSON.stringify(pl), JSON.stringify(p.buys), JSON.stringify(p.sells), p.qty, p.cost, p.proceeds, p.sl, p.peak, p.id));
    }
  }
  const masih = open.filter((p) => !p.tutup);
  // ---- DETEKSI & BELI TAHAP 1 ----
  const btcOk = { "1J": !o.marketBad && !BTC_1J_STOP, "1H": !o.marketBad && o.btcDayOk !== false, "2H": !o.marketBad && o.btcDayOk !== false, "3H": !o.marketBad && o.btcDayOk !== false, "1M": !o.marketBad && o.btcDayOk !== false };
  const view = { ts: now, jalan: jalan, dayHit: !!o.dayHit, btcOk, temuan: {}, hitung: {}, bids: {} };
  for (const k of Object.keys(BB.TF)) {
    if (BB.TF[k].stop) continue;
    const tf = BB.TF[k], per = MTF.TF[k].per;
    const temuan = [];
    const hit = { SQUEEZE: 0, AKUMULASI: 0, REVERSAL: 0, BREAKOUT: 0 };
    for (const [pair, x] of Object.entries(cache[k] || {})) {
      const b = x && x.b, t = tickers[pair];
      if (!b || !t || !b.det.length) continue;
      if (now - b.t > 2 * per + 10 * 6e4) continue; // sinyal hanya berlaku untuk candle yang baru tutup
      for (const d of b.det) hit[d]++;
      temuan.push({ pair, det: b.det, b, t, note: "" });
    }
    view.hitung[k] = hit;
    temuan.sort((a, b) => b.det.length - a.det.length || b.b.volX - a.b.volX);
    for (const c of temuan) {
      const terakhir = jeda.get(c.pair), kunci = k + "|" + c.pair + "|" + c.b.t, spread = (c.t.ask - c.t.bid) / c.t.last;
      const R = c.b.R.filter((v) => v > c.t.ask * 1.005);
      if (!jalan) { c.note = "detektor dijeda"; continue; }
      if (!btcOk[k]) { c.note = k === "1J" ? "ditahan: BTC turun tajam" : "ditahan: BTC harian di bawah SMA20"; continue; }
      if (o.dayHit) { c.note = "rem harian bot aktif"; continue; }
      if (masih.some((p) => p.pair === c.pair)) { c.note = "sudah dipegang"; continue; }
      if (qLain.results.some((p) => p.pair === c.pair)) { c.note = "dipegang robot lain"; continue; }
      if (terakhir && now - terakhir < tf.jeda) { c.note = "jeda setelah jual"; continue; }
      if (dipakai[kunci]) { c.note = "sinyal candle ini sudah dipakai"; continue; }
      if (spread > CFG.MAX_SPREAD) { c.note = "selisih harga " + pct(spread) + " terlalu lebar"; continue; }
      if (masih.filter((p) => p.tf === k).length >= tf.maxOpen) { c.note = "maks " + tf.maxOpen + " koin"; continue; }
      // tangga minimal 3 anak: kalau resistance kurang, ditambah tiap +langkah%
      while (R.length < 3) R.push((R.length ? R[R.length - 1] : c.t.ask) * (1 + tf.langkah));
      // penguatan sinyal: 1 detektor hanya boleh bila searah tren (harga > EMA50); melawan tren butuh minimal 2 detektor
      const ax = (cache[k][c.pair] || {}).a;
      if (c.det.length < 2 && !(ax && ax.close > ax.e50)) { c.note = "1 detektor di bawah EMA50 (butuh 2 detektor)"; continue; }
      if (remBeruntun) { c.note = "jeda 12 jam: 3 kali rugi beruntun"; continue; }
      const slK = slKejar(c.t, tf.sl);
      const k7 = konfirmasi7(c.pair);
      if (!k7.ok) { c.note = k7.note; continue; }
      const pg = polaGerbang("BB|" + k + "|" + c.det.join("+"));
      if (!pg.x) { c.note = pg.note; continue; }
      const budget = Math.min(ekuitas() * tf.porsi * hatiX() * kejarX(c.t) * pg.x, batasRisiko(ekuitas(), slK)), size = Math.min(budget * BB.TAHAP1, kas - HOLD_CAD);
      if (size < CFG.MIN_ORDER) { c.note = "kas bersama tidak cukup"; continue; }
      const ask = c.t.ask, sl = ask * (1 - slK);
      const p = { tf: k, pair: c.pair, det: c.det.join("+"), plan: { R, k: 0, st: "target", budget, entry: ask, tambah: 0 }, buys: [], sells: [], qty: 0, cost: 0, proceeds: 0, sl, peak: c.t.bid, opened_at: now };
      beli(p, ask, size, "tahap 1");
      stmts.push(db.prepare("INSERT INTO bb_pos (tf, pair, status, det, plan, buys, sells, qty, cost, proceeds, sl, peak, opened_at) SELECT ?, ?, 'OPEN', ?, ?, ?, '[]', ?, ?, 0, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM bb_pos WHERE status = 'OPEN' AND pair = ?)")
        .bind(k, c.pair, p.det, JSON.stringify(p.plan), JSON.stringify(p.buys), p.qty, p.cost, sl, p.peak, now, c.pair));
      masih.push(p);
      dipakai[kunci] = now;
      c.note = "DIBELI";
      L(k, "ENTER", c.pair, p.det + " \xB7 beli tahap 1 @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 tangga " + R.map((v, i) => "R" + (i + 1) + " " + price(v)).join(" / ") + " \xB7 SL " + price(sl));
    }
    view.temuan[k] = temuan.slice(0, 6).map((c) => ({ pair: c.pair, det: c.det, note: c.note, volX: c.b.volX, rank: c.b.rank, tembus: c.b.tembus, mb: c.b.mb, up: c.b.up, dn: c.b.dn }));
  }
  for (const p of masih) view.bids[p.pair] = (tickers[p.pair] || {}).bid || null;
  stmts.push(cfgStmt(db, "bb_view", JSON.stringify(view)), cfgStmt(db, "bb_used", JSON.stringify(dipakai)));
  if (cfg.bb_error) stmts.push(cfgStmt(db, "bb_error", ""));
  stmts.push(simpanKas(db));
  await db.batch([...stmts, ...logs]);
}
async function bbState(db, cfg) {
  await db.prepare(BB_TABLE).run();
  const [o, c, s, d] = await db.batch([
    db.prepare("SELECT * FROM bb_pos WHERE status = 'OPEN' ORDER BY opened_at DESC"),
    db.prepare("SELECT * FROM bb_pos WHERE status = 'CLOSED' ORDER BY id DESC LIMIT 8"),
    db.prepare("SELECT tf, COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(pnl), 0) AS pnl FROM bb_pos WHERE status = 'CLOSED' GROUP BY tf"),
    db.prepare("SELECT det, COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(pnl), 0) AS pnl FROM bb_pos WHERE status = 'CLOSED' GROUP BY det")
  ]);
  const view = holdJ(cfg.bb_view || "null", null);
  const open = o.results.map((p) => {
    const bid = view && view.bids && view.bids[p.pair] || null;
    const buys = holdJ(p.buys, []), q = buys.reduce((a, b) => a + b.qty, 0);
    const avg = q > 0 ? buys.reduce((a, b) => a + b.price * b.qty, 0) / q : 0;
    return { ...p, plan: holdJ(p.plan, {}), buys, sells: holdJ(p.sells, []), avg, bid: bid || avg };
  });
  const posValue = open.reduce((a, p) => a + p.qty * p.bid, 0);
  return { running: cfg.bb_run !== "0", open, closed: c.results, stats: s.results, perDet: d.results, view, posValue, cfg: BB, error: cfg.bb_error || "" };
}

// ===================== ROBOT SAHAM AMERIKA + INDONESIA (uang virtual, MODAL BERSAMA bot utama) =====================
// Data: Yahoo Finance candle harian (sama seperti trading-ai-api). Saham Indonesia memakai akhiran .JK (data tertunda ±10 menit).
// Strategi gaya 1 Hari: beli bila
//   (a) tren naik + koreksi ke EMA20 (aturan trader 1 Hari), atau
//   (b) detektor Bollinger BREAKOUT / REVERSAL menyala dan harga masih di atas EMA50.
// Jual: TP +6% · SL -3% · sempat +4% -> SL naik ke impas · maks 21 hari. Beli & jual hanya saat bursa buka.
// Saham Indonesia: beli per lot (100 lembar), fee beli 0,15% / jual 0,25%. Saham AS: fee 0,1% per sisi, harga dikonversi ke Rupiah.
var SAHAM = {
  US: ["AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "META", "TSLA", "AVGO", "JPM", "LLY", "V", "MA", "COST", "NFLX", "AMD", "ORCL", "CRM", "WMT", "KO", "XOM"],
  ID: ["BBCA", "BBRI", "BMRI", "BBNI", "TLKM", "ASII", "ICBP", "INDF", "UNVR", "ANTM", "ADRO", "PGAS", "PTBA", "KLBF", "CPIN", "GOTO", "AMRT", "MDKA", "INCO", "SMGR"],
  FETCH_PER_CYCLE: 4,
  SEGAR_BUKA: 30 * 6e4,     // saat bursa buka, harga tiap saham diperbarui tiap 30 menit
  SEGAR_TUTUP: 12 * 36e5,   // saat tutup cukup tiap 12 jam (untuk analisa)
  HARGA_BASI: 45 * 6e4,     // harga lebih tua dari 45 menit tidak dipakai untuk beli/jual
  TP: 0.06, SL: 0.03, KUNCI: 0.04, MAX_MS: 21 * 864e5,
  PORSI: 0.08, MAX_OPEN: { US: 3, ID: 3 },
  FEE: { US: { beli: 0.001, jual: 0.001 }, ID: { beli: 0.0015, jual: 0.0025 } },
  LOT: { US: 1, ID: 100 },
  JEDA: 3 * 864e5,
  // Pantauan khusus di paling atas daftar saham AS. ETF 3x harian: hanya dipantau, TIDAK dibeli otomatis (SL 3% terlalu sempit)
  KHUSUS_US: { SOXS: "ETF 3\xD7 kebalikan semikonduktor \xB7 naik saat chip turun", SOXL: "ETF 3\xD7 semikonduktor \xB7 naik saat chip naik" },
  SEGAR_KHUSUS: 15 * 6e4,
  INDEKS_US: "SPY",       // S&P 500: dipantau agen MARKET REGIME, tidak dibeli
  DEWAN_MIN_US: 2         // saham AS dibeli hanya bila suara Dewan AI >= 2 dan RUG CHECK lolos
};
var SAHAM_NAMA = { US: "Saham Amerika", ID: "Saham Indonesia" };
// jam bursa (tanpa daftar hari libur: harga yang tidak bergerak/basi otomatis menahan transaksi)
function sahamBuka(pasar, now) {
  const tz = pasar === "US" ? "America/New_York" : "Asia/Jakarta";
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(now)).map((x) => [x.type, x.value]));
  if (p.weekday === "Sat" || p.weekday === "Sun") return false;
  const m = +p.hour * 60 + +p.minute;
  if (pasar === "US") return m >= 9 * 60 + 30 && m < 16 * 60;
  if (p.weekday === "Fri") return m >= 9 * 60 && m < 11 * 60 + 30 || m >= 14 * 60 && m < 15 * 60 + 50;
  return m >= 9 * 60 && m < 12 * 60 || m >= 13 * 60 + 30 && m < 15 * 60 + 50;
}
async function sahamCandles(kode, pasar, now, buka) {
  const ticker = pasar === "ID" ? kode + ".JK" : kode;
  const path = "/v8/finance/chart/" + encodeURIComponent(ticker) + "?range=6mo&interval=1d";
  for (const host of ["query1.finance.yahoo.com", "query2.finance.yahoo.com"]) {
    try {
      const r = await fetch("https://" + host + path, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!r.ok) continue;
      const j = await r.json();
      const x = j && j.chart && j.chart.result && j.chart.result[0];
      if (!x || !x.timestamp) continue;
      const q = x.indicators.quote[0], c = [];
      x.timestamp.forEach((t, i) => {
        if (q.close[i] != null && q.open[i] != null && q.high[i] != null && q.low[i] != null) c.push({ t: t * 1e3, o: q.open[i], h: q.high[i], l: q.low[i], c: q.close[i], v: q.volume[i] || 0 });
      });
      const px = +x.meta.regularMarketPrice || (c.length ? c[c.length - 1].c : 0);
      const pxTs = (+x.meta.regularMarketTime || 0) * 1e3;
      // candle hari ini belum tutup selama bursa buka: dipisah sebagai harga berjalan
      const live = buka && c.length && pxTs - c[c.length - 1].t < 20 * 36e5 ? c.pop() : null;
      if (c.length < MTF.MIN_CANDLE || !(px > 0)) return null;
      // penutupan sebelumnya: candle terakhir yang tutup (saat buka) atau candle sebelum terakhir (saat tutup)
      // (setelah tutup, Yahoo kadang belum mengisi candle hari ini: candle terakhir = kemarin, jadi itulah pembandingnya)
      const adaHariIni = !live && c.length > 1 && pxTs - c[c.length - 1].t < 20 * 36e5;
      // persen resmi Yahoo paling tepat; candle hanya cadangan karena Yahoo kadang mengosongkan candle kemarin
      const persen = x.meta.regularMarketChangePercent;
      const prev = typeof persen === "number" && persen > -100 ? px / (1 + persen / 100) : adaHariIni ? c[c.length - 2].c : c.length ? c[c.length - 1].c : px;
      return { c, live: live || { c: px }, px, pxTs, prev, cur: x.meta.currency || (pasar === "ID" ? "IDR" : "USD") };
    } catch (e) {}
  }
  return null;
}
// ===== DEWAN AI SAHAM AS: 15 agen ikut memantau saham Amerika =====
// Suara +1 (mendukung beli) / -1 (bahaya). RUG CHECK = veto. Dipakai Robot Saham sebelum membeli saham AS.
function sahamDewanUS(x, spy) {
  const a = x && x.a, b = (x && x.b) || {};
  if (!a) return null;
  const det = b.det || [], volX = b.volX || 0, v = [];
  const pilih = (agent, nilai, alasan) => { if (nilai) v.push({ agent, n: nilai, r: alasan }); };
  pilih("SCANNER", volX >= 1.5 ? 1 : 0, "volume " + volX.toFixed(1) + "\xD7");
  pilih("BUY RADAR", det.includes("AKUMULASI") ? 1 : 0, "akumulasi pembeli");
  pilih("EARLY PUMP", det.includes("SQUEEZE") ? 1 : 0, "Bollinger menyempit");
  pilih("VOLUME EXPLOSION", volX >= 2.5 ? 1 : 0, "volume meledak " + volX.toFixed(1) + "\xD7");
  pilih("WHALE DETECTOR", volX >= 2 ? (a.hijau ? 1 : -1) : 0, volX >= 2 ? (a.hijau ? "dana besar masuk" : "dana besar keluar") : "");
  const skor = mtfNilaiSinyal(a, x.px, true).skor;
  pilih("AI PREDICTION", skor >= 70 ? 1 : skor < 40 ? -1 : 0, "skor " + skor);
  pilih("PRE-PUMP BUYER", det.includes("BREAKOUT") || det.includes("REVERSAL") ? 1 : 0, det.includes("BREAKOUT") ? "breakout" : "berbalik dari DN");
  pilih("MARKET REGIME", spy ? (spy.tren ? 1 : spy.close < spy.e50 ? -1 : 0) : 0, spy ? (spy.tren ? "S&P 500 tren naik" : "S&P 500 lemah") : "");
  pilih("EXIT MANAGER", a.close < a.e50 && a.e20 < a.e50 ? -1 : 0, "tren turun");
  const total = v.reduce((t, y) => t + y.n, 0);
  const nat = x.nat || 0, anjlok = x.chg != null && x.chg <= -0.08;
  const rug = !(nat > 0 && nat < 5) && !anjlok;
  return { total, v, rug, rugWhy: rug ? "" : nat > 0 && nat < 5 ? "harga di bawah $5" : "anjlok " + pct(x.chg) + " hari ini", skor };
}
// Perintah per saham untuk watchlist: BELI / JUAL / TAHAN + alasan singkat
//   Dipegang : JUAL bila dekat target/SL, tren berbalik turun, atau RSI > 75 (ambil untung); selain itu TAHAN
//   Tidak    : BELI bila sinyal robot saham terpenuhi; JUAL (hindari) bila tren turun; selain itu TAHAN (tunggu)
function sahamPerintah(x, p) {
  const a = x && x.a, px = x && x.px;
  if (!a || !(px > 0)) return null;
  const turun = a.close < a.e50 && a.e20 < a.e50;
  if (p) {
    if (px >= p.tp * 0.99) return { k: "JUAL", r: "dekat target +6%" };
    if (px <= p.sl * 1.01) return { k: "JUAL", r: "dekat stop loss" };
    if (turun) return { k: "JUAL", r: "tren berbalik turun" };
    if (a.rsi > 75) return { k: "JUAL", r: "RSI " + a.rsi.toFixed(0) + " panas, ambil untung" };
    return { k: "TAHAN", r: "dipegang · " + pct(px / p.entry - 1) + " · tren masih baik" };
  }
  const s = mtfNilaiSinyal(a, px, true);
  const det = (x.b && x.b.det || []).filter((d) => d === "BREAKOUT" || d === "REVERSAL");
  if (s.ok) return { k: "BELI", r: "koreksi ke EMA20 di tren naik · skor " + s.skor };
  if (det.length && px > a.e50) return { k: "BELI", r: "Bollinger " + det.join("+") + " di atas EMA50" };
  if (turun) return { k: "JUAL", r: "tren turun (di bawah EMA50) · hindari" };
  return { k: "TAHAN", r: "tunggu · " + (s.note.split(" \xB7 ")[0] || "belum ada sinyal") };
}
async function sahamCycle(env, o) {
  const db = env.DB, now = o.now;
  await db.prepare(SAHAM_TABLE).run();
  const cfg = await getCfg(db);
  const kurs = +cfg.kurs_usd > 0 ? +cfg.kurs_usd : null;
  const cache = holdJ(cfg.saham_cache || "{}", {}) || {};
  const buka = { US: sahamBuka("US", now), ID: sahamBuka("ID", now) };
  // ---- perbarui data (bergiliran, pasar yang sedang buka didahulukan) ----
  const antre = [];
  const dipegang = (await db.prepare("SELECT DISTINCT pasar, pair FROM saham_pos WHERE status = 'OPEN'").all()).results;
  const daftarKode = (pasar) => [...new Set([...SAHAM[pasar], ...(pasar === "US" ? [...Object.keys(SAHAM.KHUSUS_US), SAHAM.INDEKS_US] : []), ...dipegang.filter((p) => p.pasar === pasar).map((p) => String(p.pair).split(":")[1])])];
  for (const pasar of ["US", "ID"]) for (const kode of daftarKode(pasar)) {
    const key = pasar + ":" + kode, x = cache[key];
    const umur = x ? now - x.ts : Infinity, khusus = pasar === "US" && kode in SAHAM.KHUSUS_US, batas = buka[pasar] ? (khusus ? SAHAM.SEGAR_KHUSUS : SAHAM.SEGAR_BUKA) : SAHAM.SEGAR_TUTUP;
    const kurang = x && !x.err && (x.chg == null || !(x.a && x.a.macd) || !x.hs);
    if (umur >= batas || kurang) antre.push({ pasar, kode, key, prio: khusus ? -1 : (buka[pasar] ? 0 : 1e15) + (x && !kurang ? x.ts : 0) });
  }
  antre.sort((a, b) => a.prio - b.prio);
  await Promise.all(antre.slice(0, SAHAM.FETCH_PER_CYCLE).map(async (q) => {
    if (q.pasar === "US" && !kurs) return;
    const r = await sahamCandles(q.kode, q.pasar, now, buka[q.pasar]);
    if (!r) { cache[q.key] = { ...(cache[q.key] || {}), ts: now, err: 1 }; return; }
    const f = q.pasar === "US" ? kurs : 1;
    const an = holdAnalyze(r.c);
    cache[q.key] = { ts: now, px: r.px * f, nat: r.px, chg: r.prev > 0 ? r.px / r.prev - 1 : 0, pxTs: r.pxTs, a: mtfAnalisa(r.c, r.live, r.px * f), b: bbAnalisa(r.c, r.live, r.px * f),
      hs: { S: an.sups.map((v) => v * f), R: an.ress.map((v) => v * f), rsi: an.rsi, trendUp: an.trendUp } };
  }));
  const [qOpen, qKas, qJeda] = await db.batch([
    db.prepare("SELECT * FROM saham_pos WHERE status = 'OPEN'"),
    db.prepare("SELECT " + SQL_KAS + " AS kas"),
    db.prepare("SELECT pair, MAX(closed_at) AS t FROM saham_pos WHERE status = 'CLOSED' AND closed_at > ? GROUP BY pair").bind(now - 7 * 864e5)
  ]);
  const qLain = { results: await posisiLain(db, ["saham_pos"]) };
  let kas = qKas.results[0].kas;
  const lainVal = mtfNilai(qLain.results, o.tickers || {});
  const jeda = new Map(qJeda.results.map((r) => [r.pair, r.t]));
  const jalan = cfg.saham_run !== "0";
  const stmts = [], logs = [];
  const L = (pasar, action, pair, reason) => {
    logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "SAHAM " + pasar, action, pair, reason));
    if (action === "ENTER" || action === "EXIT") o.notif.push({ action, pair, reason: "[" + SAHAM_NAMA[pasar].toUpperCase() + "] " + reason });
  };
  const hargaSegar = (key) => { const x = cache[key]; return x && x.px > 0 && now - x.pxTs < SAHAM.HARGA_BASI ? x.px : null; };
  const sisa = [];
  // ---- JUAL ----
  for (const p of qOpen.results) {
    const key = p.pair, pasar = p.pasar, px = buka[pasar] ? hargaSegar(key) : null;
    const lastPx = (cache[key] && cache[key].px) || p.last || p.entry;
    if (!px) { if (lastPx !== p.last) stmts.push(db.prepare("UPDATE saham_pos SET last = ? WHERE id = ?").bind(lastPx, p.id)); sisa.push({ ...p, last: lastPx }); continue; }
    // DITAHAN pemilik: robot hanya memperbarui harga, tidak pernah menjual
    if (p.tahan) { stmts.push(db.prepare("UPDATE saham_pos SET last = ?, peak = ? WHERE id = ?").bind(px, Math.max(p.peak || 0, px), p.id)); sisa.push({ ...p, last: px }); continue; }
    const g = px / p.entry - 1, peak = Math.max(p.peak || 0, px);
    let why = null;
    if (px >= p.tp) why = "target tercapai " + pct(g);
    else if (px <= p.sl) why = p.sl > p.entry ? "SL impas terkunci " + pct(g) : "stop loss " + pct(g);
    else if (now - p.opened_at >= SAHAM.MAX_MS) why = "batas 21 hari habis " + pct(g);
    if (why) {
      const pnl = p.qty * px * (1 - SAHAM.FEE[pasar].jual) - p.cost;
      kas += p.cost + pnl;
      jeda.set(key, now);
      stmts.push(db.prepare("UPDATE saham_pos SET status = 'CLOSED', exit = ?, last = ?, peak = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'").bind(px, px, peak, pnl, pnl / p.cost, why, now, p.id));
      L(pasar, "EXIT", key, why + " \xB7 " + p.qty + " lembar \xB7 bersih " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")");
      continue;
    }
    const sl = peak / p.entry - 1 >= SAHAM.KUNCI ? Math.max(p.sl, p.entry * (1 + SAHAM.FEE[pasar].beli + SAHAM.FEE[pasar].jual)) : p.sl;
    stmts.push(db.prepare("UPDATE saham_pos SET last = ?, peak = ?, sl = ? WHERE id = ?").bind(px, peak, sl, p.id));
    sisa.push({ ...p, last: px, peak, sl });
  }
  const ekuitas = () => kas + lainVal + sisa.reduce((s, p) => s + p.qty * (p.last || p.entry), 0);
  // ---- BELI ----
  const view = { ts: now, jalan, buka, kurs, dayHit: !!o.dayHit, kandidat: { US: [], ID: [] }, siap: { US: 0, ID: 0 } };
  const spyX = cache["US:" + SAHAM.INDEKS_US], spyA = spyX && spyX.a ? spyX.a : null;
  const dewanUS = [];
  for (const pasar of ["US", "ID"]) {
    const daftar = [];
    for (const kode of SAHAM[pasar]) {
      const key = pasar + ":" + kode, x = cache[key];
      if (!x || x.err || !x.a) continue;
      view.siap[pasar]++;
      if (pasar === "US") dewanUS.push({ kode, ...(sahamDewanUS(x, spyA) || {}) });
      const px = x.px, s = mtfNilaiSinyal(x.a, px, true);
      const det = (x.b && x.b.det || []).filter((d) => d === "BREAKOUT" || d === "REVERSAL");
      const viaBb = det.length > 0 && px > x.a.e50;
      let ok = s.ok || viaBb, note = ok ? "" : s.note;
      const dw = pasar === "US" ? sahamDewanUS(x, spyA) : null;
      if (ok && dw && !dw.rug) { ok = false; note = "RUG CHECK: " + dw.rugWhy; }
      else if (ok && dw && dw.total < SAHAM.DEWAN_MIN_US) { ok = false; note = "Dewan AI " + dw.total + " suara (butuh " + SAHAM.DEWAN_MIN_US + ")"; }
      daftar.push({ key, kode, px, skor: s.skor, ok, det, dw, via: s.ok ? "koreksi EMA20" : viaBb ? "Bollinger " + det.join("+") : "", note, rsi: x.a.rsi, jarak: s.jarak });
    }
    const calon = daftar.filter((c) => c.ok).sort((a, b) => b.skor - a.skor);
    let ambilUlang = 2; // maks 2 permintaan harga tambahan per siklus
    for (const c of calon) {
      const terakhir = jeda.get(c.key);
      // harga sebelum beli harus segar (< 10 menit); kalau tidak, ambil ulang dan cek ulang sinyalnya
      if (buka[pasar] && jalan && !o.dayHit && cache[c.key] && now - cache[c.key].ts > 10 * 6e4 && ambilUlang > 0 && !sisa.some((p) => p.pair === c.key) && sisa.filter((p) => p.pasar === pasar).length < SAHAM.MAX_OPEN[pasar] && !(terakhir && now - terakhir < SAHAM.JEDA)) {
        ambilUlang--;
        const r = await sahamCandles(c.kode, pasar, now, true);
        if (r && (pasar === "ID" || kurs)) {
          const f = pasar === "US" ? kurs : 1;
          cache[c.key] = { ts: now, px: r.px * f, nat: r.px, chg: r.prev > 0 ? r.px / r.prev - 1 : 0, pxTs: r.pxTs, a: mtfAnalisa(r.c, r.live, r.px * f), b: bbAnalisa(r.c, r.live, r.px * f) };
          const x = cache[c.key], s2 = mtfNilaiSinyal(x.a, x.px, true), det2 = (x.b && x.b.det || []).filter((d) => d === "BREAKOUT" || d === "REVERSAL");
          if (!s2.ok && !(det2.length && x.px > x.a.e50)) { c.note = "batal: sinyal hilang di harga terbaru"; continue; }
        }
      }
      const px = hargaSegar(c.key);
      if (!jalan) { c.note = "robot saham dijeda"; continue; }
      if (!buka[pasar]) { c.note = "bursa tutup, beli saat buka"; continue; }
      if (!px) { c.note = "menunggu harga terbaru"; continue; }
      if (o.dayHit) { c.note = "rem harian bot aktif"; continue; }
      if (sisa.some((p) => p.pair === c.key)) { c.note = "sudah dipegang"; continue; }
      if (terakhir && now - terakhir < SAHAM.JEDA) { c.note = "jeda 3 hari setelah jual"; continue; }
      if (sisa.filter((p) => p.pasar === pasar).length >= SAHAM.MAX_OPEN[pasar]) { c.note = "maks " + SAHAM.MAX_OPEN[pasar] + " saham"; continue; }
      const anggaran = Math.min(ekuitas() * SAHAM.PORSI, kas), lot = SAHAM.LOT[pasar], fee = SAHAM.FEE[pasar].beli;
      const qty = Math.floor(anggaran / (px * (1 + fee)) / lot) * lot;
      const cost = qty * px * (1 + fee);
      if (qty <= 0 || cost < CFG.MIN_ORDER) { c.note = pasar === "ID" ? "kas tidak cukup untuk 1 lot" : "kas bersama tidak cukup"; continue; }
      const tp = px * (1 + SAHAM.TP), sl = px * (1 - SAHAM.SL);
      const alasan = c.via + " \xB7 skor " + c.skor + " \xB7 RSI " + c.rsi.toFixed(0) + (c.dw ? " \xB7 Dewan AI " + c.dw.total + " suara (" + c.dw.v.filter((y) => y.n > 0).map((y) => y.agent).join(", ") + ")" : "");
      stmts.push(db.prepare("INSERT INTO saham_pos (pasar, pair, status, entry, qty, cost, tp, sl, peak, last, alasan, opened_at) SELECT ?, ?, 'OPEN', ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM saham_pos WHERE status = 'OPEN' AND pair = ?)")
        .bind(pasar, c.key, px, qty, cost, tp, sl, px, px, alasan, now, c.key));
      kas -= cost;
      sisa.push({ pasar, pair: c.key, entry: px, qty, cost, tp, sl, peak: px, last: px, opened_at: now });
      c.note = "DIBELI";
      L(pasar, "ENTER", c.key, "beli " + (pasar === "ID" ? qty / 100 + " lot" : qty + " lembar") + " @ " + price(px) + " \xB7 " + idr(cost) + " \xB7 target " + price(tp) + " (+6%) \xB7 SL " + price(sl) + " (-3%) \xB7 " + alasan);
    }
    view.kandidat[pasar] = daftar.sort((a, b) => (b.ok ? 1 : 0) - (a.ok ? 1 : 0) || b.skor - a.skor).slice(0, 6)
      .map((c) => ({ kode: c.kode, px: c.px, skor: c.skor, via: c.via, note: c.note, rsi: c.rsi, jarak: c.jarak }));
  }
  // ringkasan tugas 15 agen untuk saham AS (ditampilkan di kartu agen)
  {
    const D = dewanUS.filter((d) => d.v), daftar = (f, n = 3) => D.filter(f).slice(0, n).map((d) => d.kode).join(", ") || "belum ada";
    const ada = (ag) => (d) => d.v.some((y) => y.agent === ag && y.n > 0);
    const vx = (k) => ((cache["US:" + k] || {}).b || {}).volX || 0;
    const topVol = D.slice().sort((a, b) => vx(b.kode) - vx(a.kode))[0];
    const topSkor = D.slice().sort((a, b) => b.skor - a.skor)[0];
    const usOpen = sisa.filter((p) => p.pasar === "US");
    const lolos = D.filter((d) => d.rug).length;
    view.agenUS = {
      SCANNER: D.length + "/" + SAHAM.US.length + " saham AS dipindai" + (topVol ? " \xB7 volume tertinggi " + topVol.kode + " " + vx(topVol.kode).toFixed(1) + "\xD7" : ""),
      "RUG CHECK": lolos + " lolos \xB7 " + (D.length - lolos) + " diblokir (harga < $5 / anjlok > 8%)",
      SIZER: "8% saldo bersama per saham \xB7 maks " + SAHAM.MAX_OPEN.US + " saham",
      EXECUTOR: usOpen.length + " posisi saham AS \xB7 bursa " + (buka.US ? "BUKA" : "tutup"),
      LOGGER: "mencatat semua beli/jual saham AS",
      EQUITY: "nilai saham AS " + idr(usOpen.reduce((t, p) => t + p.qty * (p.last || p.entry), 0)),
      "MARKET REGIME": spyA ? "S&P 500 (SPY) " + (spyA.tren ? "tren NAIK" : spyA.close < spyA.e50 ? "LEMAH" : "DATAR") : "menunggu data S&P 500",
      "EXIT MANAGER": "menjaga " + usOpen.length + " posisi \xB7 TP +6% \xB7 SL -3%",
      "BUY RADAR": "akumulasi: " + daftar(ada("BUY RADAR")),
      "EARLY PUMP": "squeeze: " + daftar(ada("EARLY PUMP")),
      "WHALE DETECTOR": "dana besar masuk: " + daftar(ada("WHALE DETECTOR")),
      "VOLUME EXPLOSION": "volume meledak: " + daftar(ada("VOLUME EXPLOSION")),
      "AI PREDICTION": topSkor ? "skor tertinggi " + topSkor.kode + " " + topSkor.skor + "/100" : "menunggu data",
      "PRE-PUMP BUYER": "breakout/berbalik: " + daftar(ada("PRE-PUMP BUYER")),
      EVALUATOR: "rapor harian memuat hasil saham AS"
    };
    view.dewanUS = D.slice().sort((a, b) => b.total - a.total).slice(0, 8).map((d) => ({ kode: d.kode, total: d.total, rug: d.rug, rugWhy: d.rugWhy, v: d.v.map((y) => ({ a: y.agent, n: y.n, r: y.r })) }));
  }
  // watchlist saham untuk Beranda: harga asli ($ / Rp) + perubahan dari penutupan sebelumnya
  view.watch = {};
  for (const pasar of ["US", "ID"]) view.watch[pasar] = SAHAM[pasar].map((kode) => {
    const key = pasar + ":" + kode, x = cache[key];
    if (!x || !(x.px > 0)) return { kode };
    const pr = sahamPerintah(x, sisa.find((p) => p.pair === key));
    return { kode, nat: x.nat ?? null, px: x.px, chg: x.chg ?? null, pxTs: x.pxTs, cmd: pr && pr.k, why: pr && pr.r };
  });
  view.watch.US.unshift(...Object.entries(SAHAM.KHUSUS_US).map(([kode, why]) => { const x = cache["US:" + kode] || {}; return { kode, khusus: 1, why, nat: x.nat ?? null, px: x.px > 0 ? x.px : null, chg: x.chg ?? null, pxTs: x.pxTs }; }));
  stmts.push(cfgStmt(db, "saham_cache", JSON.stringify(cache)), cfgStmt(db, "saham_view", JSON.stringify(view)));
  if (cfg.saham_error) stmts.push(cfgStmt(db, "saham_error", ""));
  stmts.push(simpanKas(db));
  await db.batch([...stmts, ...logs]);
}
// Beli manual saham (uang virtual) dari form "Beli manual". Setelah dibeli dikelola Robot Saham: TP +6%, SL -3%, maks 21 hari.
// Bursa tutup: dicatat di harga penutupan terakhir (ditandai di alasan). Saham AS boleh pecahan lembar, saham BEI per lot.
async function sahamBeliManual(env, kodeIn, nominalIn) {
  const db = env.DB;
  await db.prepare(SAHAM_TABLE).run();
  let kode = String(kodeIn || "").toUpperCase().replace(/[^A-Z0-9-]/g, "");
  let urutan = ["US", "ID"];
  if (/JK$/.test(kode) && kode.length > 4) { kode = kode.replace(/JK$/, ""); urutan = ["ID"]; }
  else if (SAHAM.ID.includes(kode)) urutan = ["ID", "US"];
  if (!kode) return { ok: false, error: "isi kode koin atau saham" };
  const now = Date.now();
  let r = null, pasar = null;
  for (const ps of urutan) { r = await sahamCandles(kode, ps, now, sahamBuka(ps, now)); if (r) { pasar = ps; break; } }
  if (!r) return { ok: false, error: kode + " tidak ditemukan di kripto (OKX/KuCoin/Gate) maupun saham Amerika/Indonesia" };
  const key = pasar + ":" + kode;
  if (await db.prepare("SELECT 1 AS x FROM saham_pos WHERE status = 'OPEN' AND pair = ?").bind(key).first()) return { ok: false, error: "Robot Saham sudah memegang " + kode };
  let kurs = 1;
  if (pasar === "US") { try { kurs = await ambilKurs(db); } catch (e) { return { ok: false, error: "kurs dolar belum bisa diambil" }; } }
  const px = r.px * kurs, buka = sahamBuka(pasar, now), fee = SAHAM.FEE[pasar].beli;
  const kas = await hitungKas(db);
  const lain = (await posisiLain(db, []));
  const ekuitas = kas + mtfNilai(lain, {});
  const nominal = m3Angka(nominalIn) || ekuitas * SAHAM.PORSI;
  if (nominal > kas) return { ok: false, error: "kas bersama tidak cukup (sisa " + idr(kas) + ")" };
  let qty = nominal / (px * (1 + fee));
  qty = pasar === "ID" ? Math.floor(qty / 100) * 100 : Math.floor(qty * 1e4) / 1e4;
  if (qty <= 0) return { ok: false, error: pasar === "ID" ? "nominal kurang untuk 1 lot " + kode + " (" + idr(px * 100 * (1 + fee)) + ")" : "nominal terlalu kecil" };
  const cost = qty * px * (1 + fee);
  if (cost < CFG.MIN_ORDER) return { ok: false, error: "nominal minimal " + idr(CFG.MIN_ORDER) };
  const tp = px * (1 + SAHAM.TP), sl = px * (1 - SAHAM.SL);
  const alasan = "manual oleh Anda" + (buka ? "" : " \xB7 bursa tutup, dicatat di harga penutupan terakhir");
  const ins = await db.prepare("INSERT INTO saham_pos (pasar, pair, status, entry, qty, cost, tp, sl, peak, last, alasan, opened_at) SELECT ?, ?, 'OPEN', ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM saham_pos WHERE status = 'OPEN' AND pair = ?)")
    .bind(pasar, key, px, qty, cost, tp, sl, px, px, alasan, now, key).run();
  if (!ins.meta || !ins.meta.changes) return { ok: false, error: "Robot Saham sudah memegang " + kode };
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "YOU", "MANUAL", key,
      "beli manual saham " + (pasar === "US" ? "Amerika" : "Indonesia") + " " + kode + " \xB7 " + (pasar === "ID" ? qty / 100 + " lot" : qty + " lembar") + " @ " + price(px) + (pasar === "US" ? " ($" + r.px.toFixed(2) + ")" : "") + " \xB7 " + idr(cost) + " \xB7 TP " + price(tp) + " \xB7 SL " + price(sl) + (buka ? "" : " \xB7 bursa tutup"))
  ]);
  return { ok: true, saham: true, pasar, kode, qty, harga: px, nominal: cost, bursa_buka: buka };
}
// ===================== HOLD SAHAM AS & INDONESIA (uang virtual, MODAL BERSAMA) =====================
// Sama dengan Super Sistem HOLD kripto: beli bertahap di support S1/S2/S3 (30/30/40%), jual bertahap di R1/R2/R3,
// SL di bawah support terakhir (maks 5%), hanya saat tren naik (di atas rata-rata 50 hari) dan bursa buka.
// Harga & candle harian memakai data Robot Saham (Yahoo), jumlah lembar dibulatkan per lot (BEI 100 lembar).
// lot: BEI 100 lembar; saham AS boleh pecahan (fractional share, 4 desimal) supaya saham mahal tetap bisa dibeli bertahap
var HSAHAM_LOT = { US: 0.0001, ID: 100 };
var HSAHAM = { MAX_OPEN: { US: 2, ID: 2 }, BUDGET_PCT: 0.12, SPLIT: [0.3, 0.3, 0.4], NEAR: 0.015, MAX_SL: 0.05, MAX_DAYS: 30, JEDA: 3 * 864e5 };
async function holdSahamCycle(env, o) {
  const db = env.DB, now = o.now;
  await db.prepare(HSAHAM_TABLE).run();
  const cfg = await getCfg(db);
  const cache = holdJ(cfg.saham_cache || "{}", {}) || {};
  const buka = { US: sahamBuka("US", now), ID: sahamBuka("ID", now) };
  const segar = (key) => { const x = cache[key]; return x && x.px > 0 && now - x.pxTs < SAHAM.HARGA_BASI ? x.px : null; };
  const [qOpen, qKas, qJeda] = await db.batch([
    db.prepare("SELECT * FROM hsaham_pos WHERE status = 'OPEN'"),
    db.prepare("SELECT " + SQL_KAS + " AS kas"),
    db.prepare("SELECT DISTINCT pair FROM hsaham_pos WHERE status = 'CLOSED' AND closed_at > ?").bind(now - HSAHAM.JEDA)
  ]);
  const lain = await posisiLain(db, ["hsaham_pos"]);
  let kas = qKas.results[0].kas;
  const lainVal = mtfNilai(lain, o.tickers || {});
  const jeda = new Set(qJeda.results.map((r) => r.pair));
  const open = qOpen.results.map((p) => ({ ...p, plan: holdJ(p.plan, {}), buys: holdJ(p.buys, []), sells: holdJ(p.sells, []) }));
  const stmts = [], logs = [];
  const L = (pasar, action, pair, reason) => {
    logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "HOLD SAHAM " + pasar, action, pair, reason));
    if (["ENTER", "ADD", "TAKE", "EXIT"].includes(action)) o.notif.push({ action: action === "ENTER" || action === "ADD" ? "ENTER" : "EXIT", pair, reason: "[HOLD " + SAHAM_NAMA[pasar].toUpperCase() + "] " + reason });
  };
  const avgOf = (p) => { const q = p.buys.reduce((t, b) => t + b.qty, 0); return q > 0 ? p.buys.reduce((t, b) => t + b.price * b.qty, 0) / q : 0; };
  const jual = (p, q, px, tag) => { const hasil = q * px * (1 - SAHAM.FEE[p.pasar].jual); kas += hasil; p.qty -= q; p.proceeds = (p.proceeds || 0) + hasil; p.sells.push({ tag, price: px, qty: q, proceeds: hasil, ts: now }); };
  const beli = (p, tag, px, budget) => {
    const fee = SAHAM.FEE[p.pasar].beli, lot = HSAHAM_LOT[p.pasar], q = +(Math.floor(budget / (px * (1 + fee)) / lot) * lot).toFixed(4);
    if (q <= 0) return 0;
    const biaya = q * px * (1 + fee);
    kas -= biaya; p.qty = (p.qty || 0) + q; p.cost = (p.cost || 0) + biaya;
    p.buys.push({ tag, price: px, qty: q, cost: biaya, ts: now });
    return biaya;
  };
  const nilaiOpen = () => open.filter((p) => !p.closed).reduce((t, p) => t + p.qty * (p.last || 0), 0);
  // ---- KELOLA POSISI ----
  for (const p of open) {
    // HOLD MANUAL: dibeli & dijual HANYA oleh Anda. Agen AI cuma memperbarui harga,
    // tidak pernah menjual (tanpa SL / R1-R3 / batas hari) dan tidak pernah menambah beli.
    if (p.plan && p.plan.manual) {
      let mpx = segar(p.pair);
      if (!mpx && now - (p.plan.pxTs || 0) > 10 * 6e4) {
        try {
          const r = await sahamCandles(p.pair.split(":")[1], p.pasar, now, buka[p.pasar]);
          if (r) { mpx = r.px * (p.pasar === "US" ? await ambilKurs(db) : 1); p.plan.pxTs = now; }
        } catch (e) {}
      }
      mpx = mpx || p.last;
      p.last = mpx; p.peak = Math.max(p.peak || 0, mpx || 0);
      stmts.push(db.prepare("UPDATE hsaham_pos SET last = ?, peak = ?, plan = ? WHERE id = ? AND status = 'OPEN'").bind(mpx, p.peak, JSON.stringify(p.plan), p.id));
      continue;
    }
    const px = buka[p.pasar] ? segar(p.pair) : null;
    const lastPx = (cache[p.pair] && cache[p.pair].px) || p.last;
    if (!px) { if (lastPx && lastPx !== p.last) stmts.push(db.prepare("UPDATE hsaham_pos SET last = ? WHERE id = ?").bind(lastPx, p.id)); p.last = lastPx; continue; }
    p.last = px; p.peak = Math.max(p.peak || 0, px);
    const days = (now - p.opened_at) / 864e5;
    let why = null;
    if (px <= p.sl) {
      const g = px / avgOf(p) - 1;
      jual(p, p.qty, px, "SL");
      why = p.sells.length > 1 ? "SL terkunci setelah ambil untung (" + pct(g) + ")" : "support jebol, SL " + price(p.sl) + " (" + pct(g) + ")";
    } else {
      const sold = p.sells.map((x) => x.tag);
      for (let k = 0; k < (p.plan.R || []).length; k++) {
        const tag = "R" + (k + 1);
        if (sold.includes(tag) || p.qty <= 0) continue;
        if (px >= p.plan.R[k] * 0.995) {
          const sisaR = p.plan.R.length - k, lot = HSAHAM_LOT[p.pasar];
          let q = sisaR <= 1 ? p.qty : +(Math.floor(p.qty / sisaR / lot) * lot).toFixed(4);
          if (q <= 0) q = p.qty;
          const g = px / avgOf(p) - 1;
          jual(p, q, px, tag);
          if (k === 0) p.sl = Math.max(p.sl, avgOf(p) * 1.006);
          if (k >= 1) p.sl = Math.max(p.sl, p.plan.R[k - 1] * 0.99);
          L(p.pasar, "TAKE", p.pair, "jual " + q + " lembar di " + tag + " " + price(p.plan.R[k]) + " @ " + price(px) + " (" + pct(g) + ") \xB7 SL naik ke " + price(p.sl));
          if (p.qty <= 1e-9) { p.qty = 0; why = "semua terjual sampai " + tag; }
        }
      }
      if (!why && !p.sells.length) {
        const sudah = p.buys.map((x) => x.tag);
        for (let k = 1; k < (p.plan.S || []).length; k++) {
          const tag = "S" + (k + 1);
          if (sudah.includes(tag)) continue;
          if (px <= p.plan.S[k] * (1 + HSAHAM.NEAR / 2) && px > p.sl) {
            const eq = kas + lainVal + nilaiOpen();
            const size = Math.min(p.plan.budget * HSAHAM.SPLIT[k], kas, Math.max(0, batasRisikoHold(eq, p.plan.S, p.sl) - p.cost));
            const b = size >= CFG.MIN_ORDER ? beli(p, tag, px, size) : 0;
            if (b) L(p.pasar, "ADD", p.pair, "beli tahap " + tag + " @ " + price(px) + " \xB7 " + idr(b) + " \xB7 rata-rata " + price(avgOf(p)));
            break;
          }
        }
      }
      if (!why && days >= HSAHAM.MAX_DAYS && p.qty > 0) { const g = px / avgOf(p) - 1; jual(p, p.qty, px, "WAKTU"); why = "sudah " + HSAHAM.MAX_DAYS + " hari (" + pct(g) + ")"; }
    }
    if (why) {
      const pnl = p.proceeds - p.cost;
      p.closed = true;
      stmts.push(db.prepare("UPDATE hsaham_pos SET status = 'CLOSED', buys = ?, sells = ?, qty = 0, cost = ?, proceeds = ?, sl = ?, peak = ?, last = ?, closed_at = ?, pnl = ?, pnl_pct = ?, exit_reason = ? WHERE id = ? AND status = 'OPEN'")
        .bind(JSON.stringify(p.buys), JSON.stringify(p.sells), p.cost, p.proceeds, p.sl, p.peak, px, now, pnl, pnl / p.cost, why, p.id));
      L(p.pasar, "EXIT", p.pair, why + " \xB7 " + days.toFixed(1) + " hari \xB7 PnL " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")");
    } else {
      stmts.push(db.prepare("UPDATE hsaham_pos SET buys = ?, sells = ?, qty = ?, cost = ?, proceeds = ?, sl = ?, peak = ?, last = ? WHERE id = ?")
        .bind(JSON.stringify(p.buys), JSON.stringify(p.sells), p.qty, p.cost, p.proceeds, p.sl, p.peak, px, p.id));
    }
  }
  const still = open.filter((p) => !p.closed);
  // ---- PANTAUAN & BELI TAHAP S1 ----
  const jalan = cfg.hsaham_run !== "0", kand = [];
  for (const pasar of ["US", "ID"]) for (const kd of SAHAM[pasar]) {
    const key = pasar + ":" + kd, x = cache[key], h = x && x.hs;
    const c = { pair: key, pasar, px: x && x.px };
    if (!h || !(x.px > 0)) { c.status = "DATA"; c.note = "menunggu data harian"; kand.push(c); continue; }
    const px = x.px, S = h.S, R = h.R, sl = S.length ? S[S.length - 1] * (1 - HOLD.SL_BELOW) : null, dist = S.length ? px / S[0] - 1 : null;
    Object.assign(c, { S, R, sl, dist, rsi: h.rsi });
    if (!h.trendUp) { c.status = "TREN TURUN"; c.note = "di bawah rata-rata 50 hari"; }
    else if (!S.length) { c.status = "TUNGGU"; c.note = "support belum terbentuk"; }
    else if (sl < px * (1 - HSAHAM.MAX_SL)) { c.status = "TUNGGU"; c.note = "SL " + pct(sl / px - 1) + " terlalu jauh (maks -5%)"; }
    else if (!R.length || R[0] / px - 1 < HOLD.MIN_R1) { c.status = "TUNGGU"; c.note = "resistance R1 terlalu dekat"; }
    else if (dist > HSAHAM.NEAR) { c.status = "TUNGGU TURUN"; c.note = "tunggu turun ke S1 " + price(S[0]); }
    else if (dist < -0.02) { c.status = "TUNGGU"; c.note = "harga di bawah S1, tunggu S2"; }
    else if (h.rsi > 62 || h.rsi < 30) { c.status = "TUNGGU"; c.note = "RSI " + h.rsi.toFixed(0) + " di luar 30-62"; }
    else c.status = "SIAP BELI";
    kand.push(c);
  }
  for (const c of kand.filter((x) => x.status === "SIAP BELI").sort((a, b) => a.dist - b.dist)) {
    if (!jalan) { c.note = "HOLD saham dijeda"; continue; }
    if (still.some((p) => p.pair === c.pair)) { c.note = still.some((p) => p.pair === c.pair && p.plan && p.plan.manual) ? "dipegang manual oleh Anda" : "sudah dipegang"; continue; }
    if (lain.some((p) => p.pair === c.pair)) { c.note = "dipegang Robot Saham"; continue; }
    if (!buka[c.pasar]) { c.note = "bursa tutup, beli saat buka"; continue; }
    const px = segar(c.pair);
    if (!px) { c.note = "harga belum diperbarui"; continue; }
    if (jeda.has(c.pair)) { c.note = "jeda 3 hari setelah keluar"; continue; }
    if (still.filter((p) => p.pasar === c.pasar && !(p.plan && p.plan.manual)).length >= HSAHAM.MAX_OPEN[c.pasar]) { c.note = "maks " + HSAHAM.MAX_OPEN[c.pasar] + " saham"; continue; }
    const eq = kas + lainVal + nilaiOpen();
    const budget = Math.min(eq * HSAHAM.BUDGET_PCT, batasRisikoHold(eq, c.S, c.sl));
    const size = Math.min(budget * HSAHAM.SPLIT[0], kas);
    const p = { pasar: c.pasar, pair: c.pair, plan: { S: c.S, R: c.R, budget, sl0: c.sl }, buys: [], sells: [], qty: 0, cost: 0, proceeds: 0, sl: c.sl, peak: px, last: px, opened_at: now };
    const b = size >= CFG.MIN_ORDER ? beli(p, "S1", px, size) : 0;
    if (!b) { c.note = c.pasar === "ID" ? "modal tahap 1 kurang dari 1 lot" : "kas tidak cukup"; continue; }
    stmts.push(db.prepare("INSERT INTO hsaham_pos (pasar, pair, status, plan, buys, sells, qty, cost, proceeds, sl, peak, last, opened_at) SELECT ?, ?, 'OPEN', ?, ?, '[]', ?, ?, 0, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM hsaham_pos WHERE status = 'OPEN' AND pair = ?)")
      .bind(c.pasar, c.pair, JSON.stringify(p.plan), JSON.stringify(p.buys), p.qty, p.cost, p.sl, px, px, now, c.pair));
    still.push(p);
    c.note = "DIBELI tahap S1";
    L(c.pasar, "ENTER", c.pair, "beli tahap S1 " + p.qty + " lembar @ " + price(px) + " \xB7 " + idr(b) + " \xB7 S " + c.S.map((v) => price(v)).join(" / ") + " \xB7 R " + c.R.map((v) => price(v)).join(" / ") + " \xB7 SL " + price(c.sl));
  }
  const urut = { "SIAP BELI": 0, "TUNGGU TURUN": 1, TUNGGU: 2, "TREN TURUN": 3, DATA: 4 };
  const view = { ts: now, buka, kandidat: kand.sort((a, b) => (urut[a.status] - urut[b.status]) || ((a.dist ?? 9) - (b.dist ?? 9))).map((c) => ({ pair: c.pair, pasar: c.pasar, px: c.px, S1: c.S && c.S[0], R1: c.R && c.R[0], dist: c.dist, status: c.status, note: c.note })) };
  stmts.push(cfgStmt(db, "hsaham_view", JSON.stringify(view)));
  await db.batch([...stmts, ...logs]);
}
// ===================== HOLD SAHAM MANUAL (uang virtual, modal bersama) =====================
// Beli manual: posisi ditandai plan.manual = true. Agen AI TIDAK PERNAH menjual atau menambah posisi ini
// (tanpa stop loss, tanpa jual di R1-R3, tanpa batas 30 hari). Hanya Anda yang menjual lewat tombol Jual.
async function hsahamHarga(db, pasar, kode, now) {
  const r = await sahamCandles(kode, pasar, now, sahamBuka(pasar, now));
  if (!r) return null;
  const kurs = pasar === "US" ? await ambilKurs(db) : 1;
  return { px: r.px * kurs, usd: pasar === "US" ? r.px : null };
}
async function hsahamBeliManual(env, b, o = {}) {
  const db = env.DB;
  await ensureSchema(db);
  await db.prepare(HSAHAM_TABLE).run();
  let kode = String(b.kode || "").toUpperCase().trim();
  let urutan = ["US", "ID"];
  if (/\.JK$/.test(kode)) { kode = kode.replace(/\.JK$/, ""); urutan = ["ID"]; }
  kode = kode.replace(/[^A-Z0-9-]/g, "");
  if (!kode) return { ok: false, error: "isi kode saham, mis. BBCA atau AAPL" };
  if (urutan.length > 1 && SAHAM.ID.includes(kode)) urutan = ["ID", "US"];
  if (b.pasar === "US" || b.pasar === "ID") urutan = [b.pasar];
  const now = Date.now();
  let h = null, pasar = null;
  try {
    for (const ps of urutan) { h = await hsahamHarga(db, ps, kode, now); if (h) { pasar = ps; break; } }
  } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  if (!h || !(h.px > 0)) return { ok: false, error: kode + " tidak ditemukan di saham Amerika maupun Indonesia (untuk BEI bisa tulis " + kode + ".JK)" };
  const key = pasar + ":" + kode;
  const ada = await db.prepare("SELECT * FROM hsaham_pos WHERE status = 'OPEN' AND pair = ?").bind(key).first();
  if (ada && !(holdJ(ada.plan, {}) || {}).manual) return { ok: false, error: "HOLD otomatis sedang memegang " + kode + ". Tunggu dijual, atau jual dulu posisinya." };
  const nominal = m3Angka(b.nominal);
  if (!(nominal > 0)) return { ok: false, error: "isi nominal Rp yang mau dibeli" };
  const kas = await hitungKas(db);
  if (nominal > kas) return { ok: false, error: "kas bersama tidak cukup (sisa " + idr(kas) + ")" };
  if (o.antre && (h.usd || h.px) > o.antre.target) return { ok: false, error: "harga naik lagi sebelum sempat dibeli" };
  const px = h.px, fee = SAHAM.FEE[pasar].beli, lot = HSAHAM_LOT[pasar], tanda = o.antre ? { antre: o.antre.id } : {};
  const qty = +(Math.floor(nominal / (px * (1 + fee)) / lot) * lot).toFixed(4);
  if (!(qty > 0)) return { ok: false, error: pasar === "ID" ? "nominal kurang untuk 1 lot " + kode + " (" + idr(px * 100 * (1 + fee)) + ")" : "nominal terlalu kecil" };
  const biaya = qty * px * (1 + fee);
  if (biaya < CFG.MIN_ORDER) return { ok: false, error: "nominal minimal " + idr(CFG.MIN_ORDER) };
  const buka = sahamBuka(pasar, now);
  let r;
  if (ada) {
    const buys = holdJ(ada.buys, []) || [];
    buys.push({ tag: "M" + (buys.length + 1), price: px, qty, cost: biaya, ts: now, ...tanda });
    r = await db.prepare("UPDATE hsaham_pos SET buys = ?, qty = qty + ?, cost = cost + ?, last = ? WHERE id = ? AND status = 'OPEN'").bind(JSON.stringify(buys), qty, biaya, px, ada.id).run();
  } else {
    const cache = holdJ((await getCfg(db)).saham_cache || "{}", {}) || {};
    const hs = cache[key] && cache[key].hs;
    const plan = { manual: true, S: hs ? hs.S : [], R: hs ? hs.R : [], pxTs: now };
    const buys = [{ tag: "M1", price: px, qty, cost: biaya, ts: now, ...tanda }];
    r = await db.prepare("INSERT INTO hsaham_pos (pasar, pair, status, plan, buys, sells, qty, cost, proceeds, sl, peak, last, opened_at) SELECT ?, ?, 'OPEN', ?, ?, '[]', ?, ?, 0, NULL, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM hsaham_pos WHERE status = 'OPEN' AND pair = ?)").bind(pasar, key, JSON.stringify(plan), JSON.stringify(buys), qty, biaya, px, px, now, key).run();
  }
  if (!r.meta || !r.meta.changes) return { ok: false, error: "posisi " + kode + " berubah, coba lagi" };
  const jml = pasar === "ID" ? qty / 100 + " lot" : qty + " lembar";
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'MANUAL', ?, ?)").bind(now, key,
      (o.antre ? "beli dari DAFTAR TUNGGU Anda (harga tunggu " + antreHarga(key, o.antre.target) + " tercapai)," : ada ? "tambah beli" : "beli") + " HOLD saham MANUAL " + kode + " · " + jml + " @ " + price(px) + (h.usd ? " ($" + h.usd.toFixed(2) + ")" : "") + " · " + idr(biaya) + " · tidak dijual otomatis" + (buka ? "" : " · bursa tutup, harga penutupan terakhir"))
  ]);
  return { ok: true, pasar, kode, qty, harga: px, usd: h.usd, nominal: biaya, bursa_buka: buka, tambah: !!ada };
}
async function hsahamJualManual(env, b, o = {}) {
  const db = env.DB;
  await ensureSchema(db);
  await db.prepare(HSAHAM_TABLE).run();
  const p = await db.prepare("SELECT * FROM hsaham_pos WHERE id = ? AND status = 'OPEN'").bind(+b.id).first();
  if (!p) return { ok: false, error: "posisi tidak ditemukan atau sudah dijual" };
  const pasar = p.pasar, kode = String(p.pair).split(":")[1], now = Date.now(), lot = HSAHAM_LOT[pasar];
  let px = null, asli = null;
  try { const h = await hsahamHarga(db, pasar, kode, now); px = h && h.px; asli = h && (h.usd || h.px); } catch (e) {}
  if (o.tunggu && !(asli >= o.tunggu)) return { ok: false, error: "harga turun lagi sebelum sempat dijual" };
  px = px || p.last;
  if (!(px > 0)) return { ok: false, error: "harga " + kode + " belum tersedia, coba lagi" };
  const persen = Math.min(100, Math.max(1, +b.persen || 100));
  let q = persen >= 100 ? p.qty : +(Math.floor(p.qty * persen / 100 / lot) * lot).toFixed(4);
  if (!(q > 0)) return { ok: false, error: pasar === "ID" ? "minimal jual 1 lot" : "jumlah terlalu kecil" };
  const semua = q >= p.qty - 1e-9;
  if (semua) q = p.qty;
  const hasil = q * px * (1 - SAHAM.FEE[pasar].jual);
  const sells = holdJ(p.sells || "[]", []) || [];
  sells.push({ tag: o.tunggu ? "TUNGGU" : "MANUAL", price: px, qty: q, proceeds: hasil, ts: now });
  const proceeds = (p.proceeds || 0) + hasil, buka = sahamBuka(pasar, now);
  let r, pnl = null;
  if (semua) {
    pnl = proceeds - p.cost;
    r = await db.prepare("UPDATE hsaham_pos SET status = 'CLOSED', qty = 0, proceeds = ?, sells = ?, last = ?, closed_at = ?, pnl = ?, pnl_pct = ?, exit_reason = ? WHERE id = ? AND status = 'OPEN'").bind(proceeds, JSON.stringify(sells), px, now, pnl, pnl / p.cost, (o.tunggu ? "jual tunggu " + antreHarga(p.pair, o.tunggu) + " tercapai @ " : "jual manual oleh Anda @ ") + price(px), p.id).run();
  } else {
    r = await db.prepare("UPDATE hsaham_pos SET qty = ?, proceeds = ?, sells = ?, last = ? WHERE id = ? AND status = 'OPEN' AND qty = ?").bind(+(p.qty - q).toFixed(4), proceeds, JSON.stringify(sells), px, p.id, p.qty).run();
  }
  if (!r.meta || !r.meta.changes) return { ok: false, error: "posisi berubah atau sudah dijual, muat ulang" };
  const jml = pasar === "ID" ? q / 100 + " lot" : q + " lembar";
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', 'MANUAL', ?, ?)").bind(now, p.pair,
      (o.tunggu ? "JUAL TUNGGU Anda " + antreHarga(p.pair, o.tunggu) + " tercapai " : "jual manual HOLD saham ") + kode + " " + (semua ? "semua " : persen + "% ") + jml + " @ " + price(px) + " · hasil " + idr(hasil) + (semua ? " · PnL total " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")" : "") + (buka ? "" : " · bursa tutup, harga penutupan terakhir"))
  ]);
  return { ok: true, kode, harga: px, asli, qty: q, hasil, semua, pnl, pnl_pct: semua ? pnl / p.cost : null, bursa_buka: buka };
}
// Tombol TAHAN: posisi saham/kripto milik robot dikunci (robot tidak menjual) atau dilepas lagi ke robot
async function sahamTahan(env, b) {
  const db = env.DB, t = String(b.tabel || ""), id = +b.id || 0, on = b.on ? 1 : 0, now = Date.now();
  if (t !== "hsaham_pos" && !TAHAN_TABEL.includes(t)) return { ok: false, error: "robot tidak dikenal" };
  await ensureSchema(db);
  const p = await db.prepare("SELECT * FROM " + t + " WHERE id = ? AND status = 'OPEN'").bind(id).first();
  if (!p) return { ok: false, error: "posisi tidak ditemukan atau sudah dijual" };
  let u;
  if (t === "hsaham_pos") {
    const plan = holdJ(p.plan, {}) || {};
    if (plan.manual && !plan.tahan) return { ok: false, error: "posisi ini Anda beli sendiri, robot memang tidak menjualnya" };
    if (on) { plan.manual = true; plan.tahan = 1; } else { delete plan.manual; delete plan.tahan; }
    u = await db.prepare("UPDATE hsaham_pos SET plan = ? WHERE id = ? AND status = 'OPEN'").bind(JSON.stringify(plan), id).run();
  } else u = await db.prepare("UPDATE " + t + " SET tahan = ? WHERE id = ? AND status = 'OPEN'").bind(on, id).run();
  if (!u.meta || !u.meta.changes) return { ok: false, error: "posisi baru saja dijual, muat ulang" };
  await db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'YOU', ?, ?, ?)").bind(now, on ? "TAHAN" : "LEPAS", p.pair, on ? "posisi ditahan: robot tidak menjual, stop loss tidak aktif, hanya Anda yang menjual" : "tahan dilepas: robot kembali mengelola posisi (target, stop loss, batas waktu)").run();
  return { ok: true, kode: p.pair.includes(":") ? p.pair.split(":")[1] : sym(p.pair), on: !!on };
}
async function hsahamState(db, cfg) {
  await db.prepare(HSAHAM_TABLE).run();
  const [o, c, st] = await db.batch([
    db.prepare("SELECT * FROM hsaham_pos WHERE status = 'OPEN' ORDER BY opened_at DESC"),
    db.prepare("SELECT * FROM hsaham_pos WHERE status = 'CLOSED' ORDER BY id DESC LIMIT 8"),
    db.prepare("SELECT pasar, COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(pnl), 0) AS pnl FROM hsaham_pos WHERE status = 'CLOSED' GROUP BY pasar")
  ]);
  const j = (p) => ({ ...p, plan: holdJ(p.plan, {}), buys: holdJ(p.buys, []), sells: holdJ(p.sells, []) });
  const open = o.results.map((p) => { const x = j(p), q = x.buys.reduce((t, b) => t + b.qty, 0); return { ...x, bid: p.last, avg: q > 0 ? x.buys.reduce((t, b) => t + b.price * b.qty, 0) / q : 0 }; });
  return { running: cfg.hsaham_run !== "0", open, closed: c.results.map(j), stats: st.results, view: holdJ(cfg.hsaham_view || "null", null), error: cfg.hsaham_error || "" };
}
async function sahamState(db, cfg) {
  await db.prepare(SAHAM_TABLE).run();
  const [o, c, s] = await db.batch([
    db.prepare("SELECT * FROM saham_pos WHERE status = 'OPEN' ORDER BY opened_at DESC"),
    db.prepare("SELECT * FROM saham_pos WHERE status = 'CLOSED' ORDER BY id DESC LIMIT 8"),
    db.prepare("SELECT pasar, COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(pnl), 0) AS pnl FROM saham_pos WHERE status = 'CLOSED' GROUP BY pasar")
  ]);
  const view = holdJ(cfg.saham_view || "null", null);
  const open = o.results.map((p) => ({ ...p, bid: p.last || p.entry }));
  const posValue = open.reduce((a, p) => a + p.qty * p.bid, 0);
  return { running: cfg.saham_run !== "0", open, closed: c.results, stats: s.results, view, posValue, cfg: { TP: SAHAM.TP, SL: SAHAM.SL, MAX_OPEN: SAHAM.MAX_OPEN, PORSI: SAHAM.PORSI }, error: cfg.saham_error || "" };
}
// ===================== ROBOT MACD (kripto 1 Jam · 1 Hari · 1 Minggu, uang virtual, MODAL BERSAMA) =====================
// MACD 12/26/9 dari candle yang sama dengan trader 1J/1H/1M (mtf_cache, tanpa permintaan tambahan).
//   BELI : candle terakhir yang tutup membuat MACD memotong garis sinyal ke ATAS (histogram dari <= 0 menjadi > 0)
//   JUAL : histogram candle terakhir yang tutup < 0 (MACD memotong ke BAWAH), atau stop loss, atau batas waktu
//   Sempat naik setinggi jarak SL -> SL naik ke titik impas.
var MACD = {
  TF: {
    "1J": { porsi: 0.08, sl: 0.02, maxMs: 48 * 36e5, maxOpen: 2, jeda: 3 * 36e5, stop: true }, // tidak beli lagi, hanya menjaga posisi lama
    "1H": { porsi: 0.1, sl: 0.05, maxMs: 20 * 864e5, maxOpen: 2, jeda: 864e5 },
    "2H": { porsi: 0.1, sl: 0.06, maxMs: 30 * 864e5, maxOpen: 2, jeda: 2 * 864e5 },
    "3H": { porsi: 0.11, sl: 0.07, maxMs: 45 * 864e5, maxOpen: 2, jeda: 3 * 864e5 },
    "1M": { porsi: 0.12, sl: 0.1, maxMs: 90 * 864e5, maxOpen: 2, jeda: 7 * 864e5 },
    // saham: candle harian dari Robot Saham, beli/jual hanya saat bursa buka
    US: { porsi: 0.08, sl: 0.04, maxMs: 30 * 864e5, maxOpen: 2, jeda: 5 * 864e5, saham: true },
    ID: { porsi: 0.08, sl: 0.04, maxMs: 30 * 864e5, maxOpen: 2, jeda: 5 * 864e5, saham: true }
  }
};
async function macdCycle(env, o) {
  const db = env.DB, now = o.now, tickers = o.tickers || {};
  await db.prepare(MACD_TABLE).run();
  const cfg = await getCfg(db);
  const cache = holdJ(cfg.mtf_cache || "{}", {}) || {};
  const [qOpen, qKas, qJeda] = await db.batch([
    db.prepare("SELECT * FROM macd_pos WHERE status = 'OPEN'"),
    db.prepare("SELECT " + SQL_KAS + " AS kas"),
    db.prepare("SELECT pair, MAX(closed_at) AS t FROM macd_pos WHERE status = 'CLOSED' AND closed_at > ? GROUP BY pair").bind(now - 7 * 864e5)
  ]);
  const qLain = { results: await posisiLain(db, ["macd_pos"]) };
  let kas = qKas.results[0].kas;
  const jalan = cfg.macd_run !== "0";
  const remBeruntun = await rugiBeruntun(db, "macd_pos", now);
  const lainVal = mtfNilai(qLain.results, tickers);
  const jeda = new Map(qJeda.results.map((r) => [r.pair, r.t]));
  const dipakai = holdJ(cfg.macd_used || "{}", {}) || {};
  for (const key of Object.keys(dipakai)) if (now - dipakai[key] > 60 * 864e5) delete dipakai[key];
  const stmts = [], logs = [], sisa = [];
  const nama = (k) => MTF.TF[k].nama;
  const L = (k, action, pair, reason) => {
    logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "MACD " + k, action, pair, reason));
    if (action === "ENTER" || action === "EXIT") o.notif.push({ action, pair, reason: "[MACD " + (k === "US" ? "SAHAM AMERIKA" : k === "ID" ? "SAHAM INDONESIA" : nama(k).toUpperCase()) + "] " + reason });
  };
  const segar = (k, x) => x && x.a && x.a.macd && now - x.a.t <= 2 * MTF.TF[k].per + 10 * 6e4;
  // ---- JUAL ----
  const sCache = holdJ(cfg.saham_cache || "{}", {}) || {};
  const sBuka = { US: sahamBuka("US", now), ID: sahamBuka("ID", now) };
  const sHarga = (key) => { const y = sCache[key]; return y && y.px > 0 && now - y.pxTs < SAHAM.HARGA_BASI ? y.px : null; };
  for (const p of qOpen.results) {
    const tf = MACD.TF[p.tf];
    if (tf && tf.saham) {
      const px = sBuka[p.tf] ? sHarga(p.pair) : null, y = sCache[p.pair];
      const lastPx = (y && y.px) || p.last || p.entry;
      if (!px) { if (lastPx !== p.last) stmts.push(db.prepare("UPDATE macd_pos SET last = ? WHERE id = ?").bind(lastPx, p.id)); sisa.push({ ...p, last: lastPx }); continue; }
      if (p.tahan) { stmts.push(db.prepare("UPDATE macd_pos SET last = ?, peak = ? WHERE id = ?").bind(px, Math.max(p.peak || 0, px), p.id)); sisa.push({ ...p, last: px }); continue; }
      const g = px / p.entry - 1, peak = Math.max(p.peak || 0, px);
      let why = null;
      if (px <= p.sl) why = p.sl > p.entry ? "SL impas terkunci " + pct(g) : "stop loss " + pct(g);
      else if (y && y.a && y.a.macd && y.a.t + 7 * 36e5 > p.opened_at && y.a.macd.h < 0) why = "MACD memotong ke bawah " + pct(g);
      else if (now - p.opened_at >= tf.maxMs) why = "batas 30 hari habis " + pct(g);
      if (why) {
        const pnl = p.qty * px * (1 - SAHAM.FEE[p.tf].jual) - p.cost;
        kas += p.cost + pnl;
        jeda.set(p.pair, now);
        stmts.push(db.prepare("UPDATE macd_pos SET status = 'CLOSED', exit = ?, last = ?, peak = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'").bind(px, px, peak, pnl, pnl / p.cost, why, now, p.id));
        L(p.tf, "EXIT", p.pair, why + " \xB7 " + p.qty + " lembar \xB7 bersih " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")");
        continue;
      }
      const sl = peak / p.entry - 1 >= tf.sl ? Math.max(p.sl, p.entry * (1 + SAHAM.FEE[p.tf].beli + SAHAM.FEE[p.tf].jual)) : p.sl;
      stmts.push(db.prepare("UPDATE macd_pos SET last = ?, peak = ?, sl = ? WHERE id = ?").bind(px, peak, sl, p.id));
      sisa.push({ ...p, last: px, peak, sl });
      continue;
    }
    const t = tickers[p.pair];
    if (!tf || !t || p.tahan) { sisa.push(p); continue; }
    const bid = t.bid, g = bid / p.entry - 1, peak = Math.max(p.peak || 0, bid);
    const x = (cache[p.tf] || {})[p.pair];
    let why = null;
    if (bid <= p.sl) why = p.sl > p.entry ? "SL impas terkunci " + pct(g) : "stop loss " + pct(g);
    else if (segar(p.tf, x) && x.a.t + MTF.TF[p.tf].per > p.opened_at && x.a.macd.h < 0) why = "MACD memotong ke bawah " + pct(g);
    else if (now - p.opened_at >= tf.maxMs) why = "batas waktu " + lama0(tf.maxMs) + " habis " + pct(g);
    if (why) {
      const pnl = p.qty * bid * (1 - CFG.FEE) - p.cost;
      kas += p.cost + pnl;
      jeda.set(p.pair, now);
      stmts.push(db.prepare("UPDATE macd_pos SET status = 'CLOSED', exit = ?, peak = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'").bind(bid, peak, pnl, pnl / p.cost, why, now, p.id));
      L(p.tf, "EXIT", p.pair, why + " \xB7 bersih " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")");
      continue;
    }
    const sl = peak / p.entry - 1 >= tf.sl ? Math.max(p.sl, p.entry * (1 + 2 * CFG.FEE)) : p.sl;
    if (peak > (p.peak || 0) || sl > p.sl) stmts.push(db.prepare("UPDATE macd_pos SET peak = ?, sl = ? WHERE id = ?").bind(peak, sl, p.id));
    sisa.push({ ...p, peak, sl });
  }
  const ekuitas = () => kas + lainVal + sisa.reduce((t2, p) => t2 + p.qty * (MACD.TF[p.tf] && MACD.TF[p.tf].saham ? (p.last || p.entry) : ((tickers[p.pair] || {}).bid || p.entry)), 0);
  // ---- BELI ----
  const btcOk = { "1J": !o.marketBad && !BTC_1J_STOP, "1H": !o.marketBad && o.btcDayOk !== false, "2H": !o.marketBad && o.btcDayOk !== false, "3H": !o.marketBad && o.btcDayOk !== false, "1M": !o.marketBad && o.btcDayOk !== false };
  const view = { ts: now, jalan, btcOk, dayHit: !!o.dayHit, daftar: {}, hitung: {}, bids: {} };
  for (const k of ["1H", "2H", "3H", "1M"]) {
    const tf = MACD.TF[k], semua = [];
    let naik = 0, turun = 0;
    for (const [pair, x] of Object.entries(cache[k] || {})) {
      const t = tickers[pair];
      if (!t || !x || !x.a || !x.a.macd) continue;
      const m = x.a.macd, cross = m.hp <= 0 && m.h > 0, crossDn = m.hp >= 0 && m.h < 0;
      if (m.h > 0) naik++; else turun++;
      semua.push({ pair, t, x, m, cross: cross && segar(k, x), crossDn, note: "" });
    }
    view.hitung[k] = { naik, turun };
    for (const c of semua.filter((y) => y.cross).sort((a, b) => b.m.h / b.t.last - a.m.h / a.t.last)) {
      const terakhir = jeda.get(c.pair), kunci = k + "|" + c.pair + "|" + c.x.a.t;
      if (!jalan) { c.note = "robot MACD dijeda"; continue; }
      if (!btcOk[k]) { c.note = k === "1J" ? "ditahan: BTC turun tajam" : "ditahan: BTC harian di bawah SMA20"; continue; }
      if (o.dayHit) { c.note = "rem harian bot aktif"; continue; }
      if (sisa.some((p) => p.pair === c.pair)) { c.note = "sudah dipegang"; continue; }
      if (qLain.results.some((p) => p.pair === c.pair)) { c.note = "dipegang robot lain"; continue; }
      if (terakhir && now - terakhir < tf.jeda) { c.note = "jeda setelah jual"; continue; }
      if (dipakai[kunci]) { c.note = "sinyal candle ini sudah dipakai"; continue; }
      if (sisa.filter((p) => p.tf === k).length >= tf.maxOpen) { c.note = "maks " + tf.maxOpen + " koin"; continue; }
      // penguatan sinyal: cross MACD hanya diambil bila searah tren (harga > EMA50 dan EMA20 > EMA50) dan volume tidak melemah
      const ax = c.x.a, bx = c.x.b || {};
      if (!(ax.close > ax.e50 && ax.e20 > ax.e50)) { c.note = "cross melawan tren (di bawah EMA50)"; continue; }
      if ((bx.volX || 0) < 1) { c.note = "volume melemah (" + (bx.volX || 0).toFixed(1) + "\xD7)"; continue; }
      if (remBeruntun) { c.note = "jeda 12 jam: 3 kali rugi beruntun"; continue; }
      const k7 = konfirmasi7(c.pair);
      if (!k7.ok) { c.note = k7.note; continue; }
      const pg = polaGerbang("MACD|" + k);
      if (!pg.x) { c.note = pg.note; continue; }
      const slK = slKejar(c.t, tf.sl);
      const size = Math.min(ekuitas() * tf.porsi * hatiX() * kejarX(c.t) * pg.x, batasRisiko(ekuitas(), slK), kas - HOLD_CAD);
      if (size < CFG.MIN_ORDER) { c.note = "kas bersama tidak cukup"; continue; }
      const ask = c.t.ask, qty = size * (1 - CFG.FEE) / ask, sl = ask * (1 - slK);
      const alasan = (kejarX(c.t) < 1 ? "TREN KUAT " + pct(naik24(c.t), 0) + "/24j (ukuran 1/3, SL " + pct(-slK, 0) + ") \xB7 " : "") + "MACD cross naik di candle " + nama(k) + " \xB7 histogram " + (c.m.h >= 0 ? "+" : "") + (c.m.h / c.t.last * 100).toFixed(3) + "% \xB7 MACD " + (c.m.m >= 0 ? "di atas" : "di bawah") + " nol";
      stmts.push(db.prepare("INSERT INTO macd_pos (tf, pair, status, entry, qty, cost, sl, peak, alasan, opened_at) SELECT ?, ?, 'OPEN', ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM macd_pos WHERE status = 'OPEN' AND pair = ?)")
        .bind(k, c.pair, ask, qty, size, sl, c.t.bid, alasan, now, c.pair));
      kas -= size;
      sisa.push({ tf: k, pair: c.pair, entry: ask, qty, cost: size, sl, peak: c.t.bid, opened_at: now });
      dipakai[kunci] = now;
      c.note = "DIBELI";
      L(k, "ENTER", c.pair, "beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 SL " + price(sl) + " (" + pct(-tf.sl, 0) + ") \xB7 jual saat MACD memotong ke bawah \xB7 " + alasan);
    }
    view.daftar[k] = semua.sort((a, b) => (b.cross ? 2 : b.m.h > 0 ? 1 : 0) - (a.cross ? 2 : a.m.h > 0 ? 1 : 0) || b.m.h / b.t.last - a.m.h / a.t.last).slice(0, 6)
      .map((c) => ({ pair: c.pair, cross: c.cross, crossDn: c.crossDn, h: c.m.h / c.t.last, m: c.m.m / c.t.last, note: c.note }));
  }
  // ---- SAHAM AS & INDONESIA (candle harian) ----
  view.buka = sBuka;
  for (const k of ["US", "ID"]) {
    const tf = MACD.TF[k], semua = [];
    let naik = 0, turun = 0;
    for (const kode of SAHAM[k]) {
      const key = k + ":" + kode, y = sCache[key];
      if (!y || !y.a || !y.a.macd || !(y.px > 0)) continue;
      const mm = y.a.macd, cross = mm.hp <= 0 && mm.h > 0 && now - y.a.t <= 4 * 864e5, crossDn = mm.hp >= 0 && mm.h < 0;
      if (mm.h > 0) naik++; else turun++;
      semua.push({ pair: key, y, m: mm, cross, crossDn, note: "" });
    }
    view.hitung[k] = { naik, turun };
    for (const c of semua.filter((z) => z.cross).sort((a, b) => b.m.h / b.y.px - a.m.h / a.y.px)) {
      const terakhir = jeda.get(c.pair), kunci = k + "|" + c.pair + "|" + c.y.a.t, px = sHarga(c.pair);
      if (!jalan) { c.note = "robot MACD dijeda"; continue; }
      if (!sBuka[k]) { c.note = "bursa tutup, beli saat buka"; continue; }
      if (!px) { c.note = "menunggu harga terbaru"; continue; }
      if (o.dayHit) { c.note = "rem harian bot aktif"; continue; }
      if (sisa.some((p) => p.pair === c.pair)) { c.note = "sudah dipegang"; continue; }
      if (qLain.results.some((p) => p.pair === c.pair)) { c.note = "dipegang robot lain"; continue; }
      if (terakhir && now - terakhir < tf.jeda) { c.note = "jeda setelah jual"; continue; }
      if (dipakai[kunci]) { c.note = "sinyal candle ini sudah dipakai"; continue; }
      if (sisa.filter((p) => p.tf === k).length >= tf.maxOpen) { c.note = "maks " + tf.maxOpen + " saham"; continue; }
      const fee = SAHAM.FEE[k].beli, lot = SAHAM.LOT[k];
      let qty = Math.min(ekuitas() * tf.porsi, kas) / (px * (1 + fee));
      qty = k === "ID" ? Math.floor(qty / lot) * lot : Math.floor(qty * 1e4) / 1e4;
      const cost = qty * px * (1 + fee);
      if (qty <= 0 || cost < CFG.MIN_ORDER) { c.note = k === "ID" ? "kas tidak cukup untuk 1 lot" : "kas bersama tidak cukup"; continue; }
      const sl = px * (1 - tf.sl), kode = c.pair.split(":")[1];
      const alasan = "MACD cross naik di candle harian \xB7 histogram +" + (c.m.h / c.y.px * 100).toFixed(3) + "% \xB7 MACD " + (c.m.m >= 0 ? "di atas" : "di bawah") + " nol";
      stmts.push(db.prepare("INSERT INTO macd_pos (tf, pair, status, entry, qty, cost, sl, peak, last, alasan, opened_at) SELECT ?, ?, 'OPEN', ?, ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM macd_pos WHERE status = 'OPEN' AND pair = ?)")
        .bind(k, c.pair, px, qty, cost, sl, px, px, alasan, now, c.pair));
      kas -= cost;
      sisa.push({ tf: k, pair: c.pair, entry: px, qty, cost, sl, peak: px, last: px, opened_at: now });
      dipakai[kunci] = now;
      c.note = "DIBELI";
      L(k, "ENTER", c.pair, "beli " + kode + " " + (k === "ID" ? qty / 100 + " lot" : qty + " lembar") + " @ " + price(px) + " \xB7 " + idr(cost) + " \xB7 SL " + price(sl) + " (-4%) \xB7 jual saat MACD memotong ke bawah");
    }
    view.daftar[k] = semua.sort((a, b) => (b.cross ? 2 : b.m.h > 0 ? 1 : 0) - (a.cross ? 2 : a.m.h > 0 ? 1 : 0) || b.m.h / b.y.px - a.m.h / a.y.px).slice(0, 6)
      .map((c) => ({ pair: c.pair, cross: c.cross, crossDn: c.crossDn, h: c.m.h / c.y.px, m: c.m.m / c.y.px, note: c.note }));
  }
  for (const p of sisa) view.bids[p.pair] = MACD.TF[p.tf] && MACD.TF[p.tf].saham ? (p.last || p.entry) : ((tickers[p.pair] || {}).bid || null);
  stmts.push(cfgStmt(db, "macd_view", JSON.stringify(view)), cfgStmt(db, "macd_used", JSON.stringify(dipakai)));
  if (cfg.macd_error) stmts.push(cfgStmt(db, "macd_error", ""));
  stmts.push(simpanKas(db));
  await db.batch([...stmts, ...logs]);
}
async function macdState(db, cfg) {
  await db.prepare(MACD_TABLE).run();
  const [o, c, s] = await db.batch([
    db.prepare("SELECT * FROM macd_pos WHERE status = 'OPEN' ORDER BY opened_at DESC"),
    db.prepare("SELECT * FROM macd_pos WHERE status = 'CLOSED' ORDER BY id DESC LIMIT 8"),
    db.prepare("SELECT tf, COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(pnl), 0) AS pnl FROM macd_pos WHERE status = 'CLOSED' GROUP BY tf")
  ]);
  const view = holdJ(cfg.macd_view || "null", null);
  const open = o.results.map((p) => ({ ...p, bid: view && view.bids && view.bids[p.pair] || p.entry }));
  return { running: cfg.macd_run !== "0", open, closed: c.results, stats: s.results, view, posValue: open.reduce((a, p) => a + p.qty * p.bid, 0), cfg: MACD, error: cfg.macd_error || "" };
}
// ===================== ROBOT AI SCORE · 3 TIMEFRAME (kripto, uang virtual, MODAL BERSAMA) =====================
// 1H = deteksi awal (BOLL menyempit, volume naik, RSI mulai naik, EMA9 mendekati EMA21)
// 4H = konfirmasi (harga di atas MB, MACD menguat, volume pembelian naik)
// 1D = filter tren (tidak bearish kuat, masih ada ruang naik, tidak mengejar harga jauh dari MB)
// Skor 0-100: BOLL 20 · Volume 20 · Orderbook 15 · RSI 10 · MACD 10 · EMA 10 · Akumulasi 15
//   >= 85 BUY KUAT (10% ekuitas) · 70-84 PERSIAPAN BUY (7% ekuitas, tetap dibeli) · 50-69 PANTAU · < 50 ABAIKAN
// Jual bertahap: 1/3 di +3% (SL ke impas) · 1/3 di +6% (SL ke +3%) · sisa di +10% · SL awal -3% · maks 72 jam
var AIS = {
  BELI: 70, KUAT: 85,
  PORSI_KUAT: 0.1, PORSI: 0.07,
  TP: [0.03, 0.06, 0.1], SL: 0.03, MAX_MS: 72 * 36e5, MAX_OPEN: 3, JEDA: 6 * 36e5,
  OB_PER_CYCLE: 3, OB_TTL: 10 * 6e4, OB_MIN_PRA: 55
};
// rasio orderbook: nilai antrean beli / (beli + jual) dalam rentang 2% dari harga tengah
async function aisOrderbook(symU) {
  const H = { headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" } };
  const hitung = (bids, asks) => {
    if (!bids.length || !asks.length) return null;
    const mid = (bids[0][0] + asks[0][0]) / 2;
    const b = bids.filter((x) => x[0] >= mid * 0.98).reduce((t, x) => t + x[0] * x[1], 0);
    const a = asks.filter((x) => x[0] <= mid * 1.02).reduce((t, x) => t + x[0] * x[1], 0);
    return b + a > 0 ? b / (b + a) : null;
  };
  try {
    const r = await fetch("https://www.okx.com/api/v5/market/books?instId=" + symU + "-USDT&sz=100", H);
    if (r.ok) { const j = await r.json(), d = j.data && j.data[0]; if (d) { const v = hitung(d.bids.map((x) => [+x[0], +x[1]]), d.asks.map((x) => [+x[0], +x[1]])); if (v != null) return v; } }
  } catch (e) {}
  try {
    const r = await fetch("https://api.gateio.ws/api/v4/spot/order_book?currency_pair=" + kodeBursa(symU) + "_USDT&limit=100", H);
    if (r.ok) { const j = await r.json(); const v = hitung((j.bids || []).map((x) => [+x[0], +x[1]]), (j.asks || []).map((x) => [+x[0], +x[1]])); if (v != null) return v; }
  } catch (e) {}
  return null;
}
// skor 7 komponen (tanpa orderbook dulu) + filter tren 1D
function aisNilai(x1, x4, xD, px) {
  const a1 = x1.a, b1 = x1.b || {}, a4 = x4.a, b4 = x4.b || {}, aD = xD.a, bD = xD.b || {};
  const k = {}, cat = [];
  // BOLL 20
  let boll = (b1.rank != null && b1.rank <= 0.2 ? 12 : b1.rank != null && b1.rank <= 0.35 ? 7 : 0) + (b1.mb && px >= b1.mb ? 3 : 0) + (b4.mb && a4.close > b4.mb ? 5 : 0);
  k.BOLL = Math.min(20, boll);
  if (b1.rank != null && b1.rank <= 0.35) cat.push("BOLL 1H menyempit");
  if (b4.mb && a4.close > b4.mb) cat.push("4H di atas MB");
  // Volume 20
  k.Volume = Math.min(20, ((b1.volX || 0) >= 1.5 ? 10 : (b1.volX || 0) >= 1.2 ? 6 : 0) + ((b4.volX || 0) >= 1.3 ? 10 : (b4.volX || 0) >= 1.1 ? 5 : 0));
  if ((b1.volX || 0) >= 1.2) cat.push("volume 1H " + b1.volX.toFixed(1) + "\xD7");
  // RSI 10 (1H mulai naik)
  const naik = a1.rsi > a1.rsiP;
  k.RSI = naik && a1.rsi >= 45 && a1.rsi <= 65 ? 10 : naik && a1.rsi >= 40 && a1.rsi <= 70 ? 6 : 0;
  if (naik) cat.push("RSI naik " + a1.rsiP.toFixed(0) + "\u2192" + a1.rsi.toFixed(0));
  // MACD 10 (4H menguat)
  const m = a4.macd || {};
  k.MACD = m.h > 0 && m.h > m.hp ? 10 : m.h > m.hp ? 6 : 0;
  if (m.h > m.hp) cat.push("MACD 4H menguat");
  // EMA 10 (1H: EMA9 mendekati / memotong EMA21)
  const silang = a1.e9p <= a1.e21p && a1.e9 > a1.e21, dekat = a1.e9 < a1.e21 && (a1.e21 - a1.e9) / a1.e21 < 0.003 && a1.e9 > a1.e9p;
  k.EMA = silang ? 10 : dekat ? 7 : a1.e9 > a1.e21 ? 5 : 0;
  if (silang) cat.push("EMA9 memotong EMA21"); else if (dekat) cat.push("EMA9 mendekati EMA21");
  // Akumulasi 15
  const ak1 = (b1.det || []).includes("AKUMULASI"), ak4 = (b4.det || []).includes("AKUMULASI");
  k.Akumulasi = Math.min(15, (ak1 ? 8 : (b1.volX || 0) >= 1.3 && a1.hijau ? 4 : 0) + (ak4 ? 7 : 0));
  if (ak1 || ak4) cat.push("akumulasi " + (ak1 ? "1H" : "") + (ak1 && ak4 ? "+" : "") + (ak4 ? "4H" : ""));
  // filter tren 1D
  const tolak = [];
  if (aD.close < aD.e50 && aD.e20 < aD.e50 && aD.rsi < 40) tolak.push("1D bearish kuat");
  if (bD.up && bD.up < px * 1.03) tolak.push("ruang naik ke UP 1D < 3%");
  if (bD.mb && px / bD.mb - 1 > 0.1) tolak.push("sudah " + pct(px / bD.mb - 1, 0) + " di atas MB 1D");
  if (b1.mb && px / b1.mb - 1 > 0.03) tolak.push("sudah " + pct(px / b1.mb - 1, 1) + " di atas MB 1H (kejar harga)");
  const pra = k.BOLL + k.Volume + k.RSI + k.MACD + k.EMA + k.Akumulasi;
  return { k, pra, cat, tolak };
}
function aisLabel(s) { return s >= AIS.KUAT ? "BUY KUAT" : s >= AIS.BELI ? "PERSIAPAN BUY" : s >= 50 ? "PANTAU" : "ABAIKAN"; }
async function aisCycle(env, o) {
  const db = env.DB, now = o.now, tickers = o.tickers || {};
  await db.prepare(AIS_TABLE).run();
  const cfg = await getCfg(db);
  const cache = holdJ(cfg.mtf_cache || "{}", {}) || {};
  const obc = holdJ(cfg.ais_ob || "{}", {}) || {};
  for (const p of Object.keys(obc)) if (now - obc[p].ts > 6 * AIS.OB_TTL) delete obc[p];
  const [qOpen, qKas, qJeda] = await db.batch([
    db.prepare("SELECT * FROM ais_pos WHERE status = 'OPEN'"),
    db.prepare("SELECT " + SQL_KAS + " AS kas"),
    db.prepare("SELECT pair, MAX(closed_at) AS t FROM ais_pos WHERE status = 'CLOSED' AND closed_at > ? GROUP BY pair").bind(now - 864e5)
  ]);
  const lain = await posisiLain(db, ["ais_pos"]);
  let kas = qKas.results[0].kas;
  const jalan = cfg.ais_run !== "0";
  const remBeruntun = await rugiBeruntun(db, "ais_pos", now);
  const lainVal = mtfNilai(lain, tickers);
  const jeda = new Map(qJeda.results.map((r) => [r.pair, r.t]));
  const stmts = [], logs = [], sisa = [];
  const L = (action, pair, reason) => {
    logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "AI SCORE", action, pair, reason));
    if (["ENTER", "TAKE", "EXIT"].includes(action)) o.notif.push({ action: action === "ENTER" ? "ENTER" : "EXIT", pair, reason: "[AI SCORE] " + reason });
  };
  // ---- JUAL BERTAHAP ----
  for (const p0 of qOpen.results) {
    const p = { ...p0, sells: holdJ(p0.sells || "[]", []) || [] }, t = tickers[p.pair];
    if (!t || p.tahan) { sisa.push(p); continue; }
    const bid = t.bid, peak = Math.max(p.peak || 0, bid);
    const jual = (q, tag) => { const h = q * bid * (1 - CFG.FEE); kas += h; p.qty -= q; p.proceeds = (p.proceeds || 0) + h; p.sells.push({ tag, price: bid, qty: q, proceeds: h, ts: now }); return h; };
    let tutup = null;
    if (bid <= p.sl) { jual(p.qty, "SL"); tutup = p.stage > 0 ? "SL terkunci setelah TP" + p.stage : "stop loss -3%"; }
    else if (now - p.opened_at >= AIS.MAX_MS) { jual(p.qty, "WAKTU"); tutup = "batas 72 jam habis"; }
    else {
      while (p.stage < 3 && bid >= p.entry * (1 + AIS.TP[p.stage])) {
        const tag = "TP" + (p.stage + 1);
        if (p.stage === 2) { jual(p.qty, tag); tutup = "semua target tercapai (+10%)"; p.stage = 3; break; }
        const h = jual(p.qty0 / 3, tag);
        p.stage++;
        p.sl = Math.max(p.sl, p.stage === 1 ? p.entry * (1 + 2 * CFG.FEE) : p.entry * (1 + AIS.TP[0]));
        L("TAKE", p.pair, tag + " +" + Math.round(AIS.TP[p.stage - 1] * 100) + "% \xB7 jual 1/3 @ " + price(bid) + " \xB7 " + idr(h) + " \xB7 SL naik ke " + price(p.sl));
      }
      if (!tutup && p.qty * bid < 1000) { jual(p.qty, "SISA"); tutup = "sisa posisi sangat kecil"; }
    }
    if (tutup) {
      const pnl = p.proceeds - p.cost;
      jeda.set(p.pair, now);
      stmts.push(db.prepare("UPDATE ais_pos SET status = 'CLOSED', qty = 0, proceeds = ?, stage = ?, sl = ?, peak = ?, sells = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'")
        .bind(p.proceeds, p.stage, p.sl, peak, JSON.stringify(p.sells), pnl, pnl / p.cost, tutup, now, p.id));
      L("EXIT", p.pair, tutup + " \xB7 hasil bersih " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")");
    } else {
      stmts.push(db.prepare("UPDATE ais_pos SET qty = ?, proceeds = ?, stage = ?, sl = ?, peak = ?, sells = ? WHERE id = ?").bind(p.qty, p.proceeds, p.stage, p.sl, peak, JSON.stringify(p.sells), p.id));
      sisa.push({ ...p, peak });
    }
  }
  const ekuitas = () => kas + lainVal + mtfNilai(sisa, tickers);
  // ---- SKOR SEMUA KOIN ----
  const daftar = [];
  for (const [pair, x1] of Object.entries(cache["1J"] || {})) {
    const t = tickers[pair], x4 = (cache["4J"] || {})[pair], xD = (cache["1H"] || {})[pair];
    if (!t || holdStable.test(pair)) continue;
    if (!x1 || !x1.a || x1.a.e9 == null || !x4 || !x4.a || !x4.a.macd || !xD || !xD.a) { daftar.push({ pair, skor: null, label: "DATA", note: "menunggu candle 1H/4H/1D" }); continue; }
    const n = aisNilai(x1, x4, xD, t.ask);
    daftar.push({ pair, t, ...n, ob: obc[pair] ? obc[pair].r : null, skor: null });
  }
  // orderbook hanya untuk kandidat yang menjanjikan (hemat permintaan)
  const perluOb = daftar.filter((c) => c.k && !c.tolak.length && c.pra >= AIS.OB_MIN_PRA && !(obc[c.pair] && now - obc[c.pair].ts < AIS.OB_TTL)).sort((a, b) => b.pra - a.pra).slice(0, AIS.OB_PER_CYCLE);
  await Promise.all(perluOb.map(async (c) => { const r = await aisOrderbook(sym(c.pair)); if (r != null) { obc[c.pair] = { ts: now, r }; c.ob = r; } }));
  for (const c of daftar) {
    if (!c.k) continue;
    c.k.Orderbook = c.ob == null ? 0 : c.ob >= 0.6 ? 15 : c.ob >= 0.55 ? 10 : c.ob >= 0.5 ? 5 : 0;
    if (c.ob != null && c.ob >= 0.55) c.cat.push("orderbook beli " + Math.round(c.ob * 100) + "%");
    c.skor = c.pra + c.k.Orderbook;
    c.label = aisLabel(c.skor);
    c.note = c.tolak.length ? "filter 1D: " + c.tolak.join(" \xB7 ") : "";
  }
  // ---- BELI ----
  for (const c of daftar.filter((y) => y.skor != null && y.skor >= AIS.BELI && !y.tolak.length).sort((a, b) => b.skor - a.skor)) {
    const terakhir = jeda.get(c.pair);
    if (!jalan) { c.note = "robot dijeda"; continue; }
    if (o.marketBad) { c.note = "ditahan: BTC turun tajam"; continue; }
    if (o.dayHit) { c.note = "rem harian bot aktif"; continue; }
    if (sisa.some((p) => p.pair === c.pair)) { c.note = "sudah dipegang"; continue; }
    if (lain.some((p) => p.pair === c.pair)) { c.note = "dipegang robot lain"; continue; }
    if (terakhir && now - terakhir < AIS.JEDA) { c.note = "jeda 6 jam setelah jual"; continue; }
    if ((c.t.ask - c.t.bid) / c.t.last > CFG.MAX_SPREAD) { c.note = "spread terlalu lebar"; continue; }
    if (sisa.length >= AIS.MAX_OPEN) { c.note = "maks " + AIS.MAX_OPEN + " posisi"; continue; }
    if (remBeruntun) { c.note = "jeda 12 jam: 3 kali rugi beruntun"; continue; }
    if (BTC_HATI.on && c.skor < AIS.KUAT) { c.note = "BTC turun: hanya beli skor " + AIS.KUAT + "+"; continue; }
    const k7 = konfirmasi7(c.pair);
    if (!k7.ok) { c.note = k7.note; continue; }
    const pg = polaGerbang("AIS|" + c.label);
    if (!pg.x) { c.note = pg.note; continue; }
    const size = Math.min(ekuitas() * (c.skor >= AIS.KUAT ? AIS.PORSI_KUAT : AIS.PORSI) * hatiX() * kejarX(c.t) * pg.x, batasRisiko(ekuitas(), AIS.SL), kas - HOLD_CAD);
    if (size < CFG.MIN_ORDER) { c.note = "kas bersama tidak cukup"; continue; }
    const ask = c.t.ask, qty = size * (1 - CFG.FEE) / ask, sl = ask * (1 - AIS.SL);
    const alasan = "skor " + c.skor + " " + c.label + " \xB7 " + c.cat.join(" \xB7 ");
    stmts.push(db.prepare("INSERT INTO ais_pos (pair, status, skor, label, komponen, entry, qty, qty0, cost, proceeds, stage, sl, peak, alasan, sells, opened_at) SELECT ?, 'OPEN', ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?, '[]', ? WHERE NOT EXISTS (SELECT 1 FROM ais_pos WHERE status = 'OPEN' AND pair = ?)")
      .bind(c.pair, c.skor, c.label, JSON.stringify(c.k), ask, qty, qty, size, sl, c.t.bid, alasan, now, c.pair));
    kas -= size;
    sisa.push({ pair: c.pair, entry: ask, qty, cost: size, opened_at: now });
    c.note = "DIBELI";
    L("ENTER", c.pair, "beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 TP +3/+6/+10% \xB7 SL " + price(sl) + " (-3%) \xB7 " + alasan);
  }
  const bids = {};
  for (const p of sisa) bids[p.pair] = (tickers[p.pair] || {}).bid || null;
  const view = { ts: now, jalan, marketBad: !!o.marketBad, dayHit: !!o.dayHit, bids,
    daftar: daftar.filter((c) => c.skor != null).sort((a, b) => b.skor - a.skor).slice(0, 12).map((c) => ({ pair: c.pair, skor: c.skor, label: c.label, k: c.k, cat: c.cat, note: c.note, ob: c.ob })),
    menunggu: daftar.filter((c) => c.skor == null).length,
    hitung: { kuat: daftar.filter((c) => c.skor >= AIS.KUAT).length, siap: daftar.filter((c) => c.skor >= AIS.BELI && c.skor < AIS.KUAT).length, pantau: daftar.filter((c) => c.skor >= 50 && c.skor < AIS.BELI).length } };
  stmts.push(cfgStmt(db, "ais_view", JSON.stringify(view)), cfgStmt(db, "ais_ob", JSON.stringify(obc)));
  if (cfg.ais_error) stmts.push(cfgStmt(db, "ais_error", ""));
  stmts.push(simpanKas(db));
  await db.batch([...stmts, ...logs]);
}
async function aisState(db, cfg) {
  await db.prepare(AIS_TABLE).run();
  const [o, c, s] = await db.batch([
    db.prepare("SELECT * FROM ais_pos WHERE status = 'OPEN' ORDER BY opened_at DESC"),
    db.prepare("SELECT * FROM ais_pos WHERE status = 'CLOSED' ORDER BY id DESC LIMIT 8"),
    db.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(pnl), 0) AS pnl FROM ais_pos WHERE status = 'CLOSED'")
  ]);
  const view = holdJ(cfg.ais_view || "null", null);
  const open = o.results.map((p) => ({ ...p, komponen: holdJ(p.komponen || "{}", {}), bid: view && view.bids && view.bids[p.pair] || p.entry }));
  return { running: cfg.ais_run !== "0", open, closed: c.results, stats: s.results[0] || {}, view, posValue: open.reduce((a, p) => a + p.qty * p.bid, 0), cfg: AIS, error: cfg.ais_error || "" };
}
// ===================== ROBOT PAUS (kripto, uang virtual, MODAL BERSAMA) =====================
// Beli otomatis bila BUY RADAR melihat pembelian hampir 100% agresif DAN paus membeli tanpa ada paus menjual.
//   Syarat: >= 95% transaksi beli agresif (min 20 transaksi) · paus beli (>= $2rb per transaksi) >= 1 dan paus jual 0
//           volume >= 1,3x · bukan stablecoin · belum naik > 15%/24j · harga 15 mnt antara -1% dan +2% · spread wajar
//   Jual: TP +3% · SL -1,5% · sempat +2% maka SL ke impas · maks 6 jam
var PAUS = { MIN_RATIO: 0.95, MIN_TRADES: 20, MIN_PAUS_BELI: 1, MIN_MULT: 1.3, TP: 0.03, SL: 0.015, KUNCI: 0.02, MAX_MS: 6 * 36e5, PORSI: 0.08, MAX_OPEN: 3, JEDA: 6 * 36e5 };
async function pausCycle(env, o) {
  const db = env.DB, now = o.now, tickers = o.tickers || {};
  await db.prepare(PAUS_TABLE).run();
  const cfg = await getCfg(db);
  const [qOpen, qKas, qJeda] = await db.batch([
    db.prepare("SELECT * FROM paus_pos WHERE status = 'OPEN'"),
    db.prepare("SELECT " + SQL_KAS + " AS kas"),
    db.prepare("SELECT pair, MAX(closed_at) AS t FROM paus_pos WHERE status = 'CLOSED' AND closed_at > ? GROUP BY pair").bind(now - 864e5)
  ]);
  const lain = await posisiLain(db, ["paus_pos"]);
  let kas = qKas.results[0].kas;
  const jalan = cfg.paus_run !== "0";
  const remBeruntun = await rugiBeruntun(db, "paus_pos", now);
  const lainVal = mtfNilai(lain, tickers);
  const jeda = new Map(qJeda.results.map((r) => [r.pair, r.t]));
  const stmts = [], logs = [], sisa = [];
  const L = (action, pair, reason) => {
    logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "ROBOT PAUS", action, pair, reason));
    if (action === "ENTER" || action === "EXIT") o.notif.push({ action, pair, reason: "[ROBOT PAUS] " + reason });
  };
  for (const p of qOpen.results) {
    const t = tickers[p.pair];
    if (!t || p.tahan) { sisa.push(p); continue; }
    const bid = t.bid, g = bid / p.entry - 1, peak = Math.max(p.peak || 0, bid);
    let why = null;
    if (bid >= p.tp) why = "target tercapai " + pct(g);
    else if (bid <= p.sl) why = p.sl > p.entry ? "SL impas terkunci " + pct(g) : "stop loss " + pct(g);
    else if (now - p.opened_at >= PAUS.MAX_MS) why = "batas 6 jam habis " + pct(g);
    if (why) {
      const pnl = p.qty * bid * (1 - CFG.FEE) - p.cost;
      kas += p.cost + pnl;
      jeda.set(p.pair, now);
      stmts.push(db.prepare("UPDATE paus_pos SET status = 'CLOSED', exit = ?, peak = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'").bind(bid, peak, pnl, pnl / p.cost, why, now, p.id));
      L("EXIT", p.pair, why + " \xB7 bersih " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)) + " (" + pct(pnl / p.cost) + ")");
      continue;
    }
    const sl = peak / p.entry - 1 >= PAUS.KUNCI ? Math.max(p.sl, p.entry * (1 + 2 * CFG.FEE)) : p.sl;
    if (peak > (p.peak || 0) || sl > p.sl) stmts.push(db.prepare("UPDATE paus_pos SET peak = ?, sl = ? WHERE id = ?").bind(peak, sl, p.id));
    sisa.push({ ...p, peak, sl });
  }
  const ekuitas = () => kas + lainVal + mtfNilai(sisa, tickers);
  const daftar = [];
  for (const r of o.radar || []) {
    if (!r || r.ratio == null || holdStable.test(r.pair)) continue;
    const t = tickers[r.pair];
    const c = { pair: r.pair, ratio: r.ratio, n: r.n, mins: r.mins, pb: r.bigB || 0, pj: r.bigS || 0, wB: r.wB || 0, mult: r.mult, chg15: r.chg15, note: "" };
    daftar.push(c);
    const gagal = [];
    if (r.ratio < PAUS.MIN_RATIO) gagal.push("beli agresif " + Math.round(r.ratio * 100) + "% (< 95%)");
    if ((r.n || 0) < PAUS.MIN_TRADES) gagal.push("transaksi sedikit");
    if (c.pb < PAUS.MIN_PAUS_BELI) gagal.push("belum ada paus beli");
    if (c.pj > 0) gagal.push("ada " + c.pj + " paus jual");
    if ((r.mult || 0) < PAUS.MIN_MULT) gagal.push("volume " + (r.mult || 0).toFixed(1) + "\xD7");
    if (gagal.length) { c.note = gagal.join(" \xB7 "); continue; }
    if (!t) { c.note = "harga tidak tersedia"; continue; }
    if ((r.chg15 || 0) > 0.02 || (r.chg15 || 0) < -0.01) { c.note = "harga 15 mnt " + pct(r.chg15 || 0) + " (di luar -1% s/d +2%)"; continue; }
    if ((t.ask - t.bid) / t.last > CFG.MAX_SPREAD) { c.note = "spread terlalu lebar"; continue; }
    if (!jalan) { c.note = "robot paus dijeda"; continue; }
    if (o.marketBad) { c.note = "ditahan: BTC turun tajam"; continue; }
    if (o.dayHit) { c.note = "rem harian bot aktif"; continue; }
    if (remBeruntun) { c.note = "jeda 12 jam: 3 kali rugi beruntun"; continue; }
    if (sisa.some((p) => p.pair === r.pair)) { c.note = "sudah dipegang"; continue; }
    if (lain.some((p) => p.pair === r.pair)) { c.note = "dipegang robot lain"; continue; }
    const terakhir = jeda.get(r.pair);
    if (terakhir && now - terakhir < PAUS.JEDA) { c.note = "jeda 6 jam setelah jual"; continue; }
    if (sisa.length >= PAUS.MAX_OPEN) { c.note = "maks " + PAUS.MAX_OPEN + " posisi"; continue; }
    const k7 = konfirmasi7(r.pair);
    if (!k7.ok) { c.note = k7.note; continue; }
    const pg = polaGerbang("PAUS");
    if (!pg.x) { c.note = pg.note; continue; }
    const size = Math.min(ekuitas() * PAUS.PORSI * hatiX() * kejarX(t) * pg.x, batasRisiko(ekuitas(), PAUS.SL), kas - HOLD_CAD);
    if (size < CFG.MIN_ORDER) { c.note = "kas bersama tidak cukup"; continue; }
    const ask = t.ask, qty = size * (1 - CFG.FEE) / ask, tp = ask * (1 + PAUS.TP), sl = ask * (1 - PAUS.SL);
    const alasan = Math.round(r.ratio * 100) + "% beli agresif \xB7 " + r.n + " transaksi / " + r.mins + " mnt \xB7 paus beli " + c.pb + " vs jual 0 \xB7 vol " + (r.mult || 0).toFixed(1) + "\xD7 \xB7 " + (r.ex || "");
    stmts.push(db.prepare("INSERT INTO paus_pos (pair, status, entry, qty, cost, tp, sl, peak, alasan, opened_at) SELECT ?, 'OPEN', ?, ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM paus_pos WHERE status = 'OPEN' AND pair = ?)")
      .bind(r.pair, ask, qty, size, tp, sl, t.bid, alasan, now, r.pair));
    kas -= size;
    sisa.push({ pair: r.pair, entry: ask, qty, cost: size, opened_at: now });
    c.note = "DIBELI";
    L("ENTER", r.pair, "beli @ " + price(ask) + " \xB7 " + idr(size) + " \xB7 TP " + price(tp) + " (+3%) \xB7 SL " + price(sl) + " (-1,5%) \xB7 " + alasan);
  }
  const bids = {};
  for (const p of sisa) bids[p.pair] = (tickers[p.pair] || {}).bid || null;
  const view = { ts: now, jalan, bids, daftar: daftar.sort((a, b) => (b.note === "DIBELI") - (a.note === "DIBELI") || b.ratio - a.ratio).slice(0, 8) };
  stmts.push(cfgStmt(db, "paus_view", JSON.stringify(view)));
  if (cfg.paus_error) stmts.push(cfgStmt(db, "paus_error", ""));
  stmts.push(simpanKas(db));
  await db.batch([...stmts, ...logs]);
}
async function pausState(db, cfg) {
  await db.prepare(PAUS_TABLE).run();
  const [o, c, s] = await db.batch([
    db.prepare("SELECT * FROM paus_pos WHERE status = 'OPEN' ORDER BY opened_at DESC"),
    db.prepare("SELECT * FROM paus_pos WHERE status = 'CLOSED' ORDER BY id DESC LIMIT 8"),
    db.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS menang, COALESCE(SUM(pnl), 0) AS pnl FROM paus_pos WHERE status = 'CLOSED'")
  ]);
  const view = holdJ(cfg.paus_view || "null", null);
  const open = o.results.map((p) => ({ ...p, bid: view && view.bids && view.bids[p.pair] || p.entry }));
  return { running: cfg.paus_run !== "0", open, closed: c.results, stats: s.results[0] || {}, view, posValue: open.reduce((a, p) => a + p.qty * p.bid, 0), cfg: PAUS, error: cfg.paus_error || "" };
}
// ===================== AI SELLER DETECTOR (menjaga posisi semua robot kripto) =====================
// Memindai transaksi 15 menit terakhir (Buy Radar) untuk setiap koin yang sedang dipegang robot mana pun.
//   BAHAYA  : beli agresif <= 35% DAN penjual besar mendominasi (transaksi >= $2rb jual > beli dan minimal 2, atau paus >= $10rb jual bersih)
//             -> SL dinaikkan tepat di atas harga sekarang, robot pemilik langsung menjual di siklus ini
//   WASPADA : beli agresif <= 45% DAN transaksi besar jual > beli
//             -> SL dikencangkan ke 1% di bawah harga sekarang (tidak pernah diturunkan)
// Bot utama sudah punya Dewan AI jual sendiri, saham tidak dipindai (data transaksi tidak tersedia).
var SELLER = { BAHAYA: 0.35, WASPADA: 0.45, MIN_TRADES: 20, SCAN_PER_CYCLE: 6, RESCAN_MS: 10 * 6e4, KETAT: 0.01 };
var SELLER_TABEL = { mtf_pos: "TRADER", bb_pos: "BOLLINGER", hold_pos: "HOLD", macd_pos: "MACD", ais_pos: "AI SCORE", paus_pos: "ROBOT PAUS" };
async function sellerCycle(env, o) {
  const db = env.DB, now = o.now, tickers = o.tickers || {};
  const cfg = await getCfg(db);
  const tabel = Object.keys(SELLER_TABEL);
  const r = await db.batch(tabel.map((t) => db.prepare("SELECT id, pair, sl" + (t === "macd_pos" ? ", tf" : "") + " FROM " + t + " WHERE status = 'OPEN'" + (TAHAN_TABEL.includes(t) ? " AND COALESCE(tahan, 0) != 2" : ""))));
  const pos = [];
  r.forEach((q, i) => { for (const p of q.results) if (!(tabel[i] === "macd_pos" && (p.tf === "US" || p.tf === "ID"))) pos.push({ ...p, tabel: tabel[i] }); });
  const pairs = [...new Set(pos.map((p) => p.pair))].filter((p) => tickers[p]);
  const last = holdJ(cfg.seller_ts || "{}", {}) || {};
  const hasil = {};
  for (const p of pairs) if (o.radar && o.radar[p] && o.radar[p].ratio != null) { hasil[p] = o.radar[p]; last[p] = now; }
  const perlu = pairs.filter((p) => !hasil[p] && !(last[p] && now - last[p] < SELLER.RESCAN_MS)).sort((a, b) => (last[a] || 0) - (last[b] || 0)).slice(0, SELLER.SCAN_PER_CYCLE);
  if (perlu.length) {
    let extra = {};
    try { extra = await buyRadarScan(perlu.map((p) => ({ pair: p, mult: null, chg15: null })), o.byEx, now); } catch (e) {}
    for (const p of perlu) { last[p] = now; if (extra[p]) hasil[p] = extra[p]; }
  }
  const lama = holdJ(cfg.seller_view || "null", null), lamaMap = {};
  for (const x of (lama && lama.daftar) || []) lamaMap[x.pair] = x;
  const stmts = [], daftar = [];
  for (const pair of pairs) {
    const x = hasil[pair], t = tickers[pair], bid = t.bid;
    const robot = [...new Set(pos.filter((p) => p.pair === pair).map((p) => SELLER_TABEL[p.tabel]))].join(", ");
    if (!x) { daftar.push({ ...(lamaMap[pair] || {}), pair, robot, status: lamaMap[pair] ? lamaMap[pair].status : "MENUNGGU", ts: lamaMap[pair] ? lamaMap[pair].ts : null }); continue; }
    const ratio = x.ratio, n = x.n || 0, bB = x.bigB || 0, bS = x.bigS || 0, paus = (x.wS || 0) - (x.wB || 0);
    let status = "AMAN", why = "";
    if (n < SELLER.MIN_TRADES || ratio == null) { status = "SEPI"; why = "transaksi sedikit"; }
    else if (ratio <= SELLER.BAHAYA && ((bS >= 2 && bS > bB) || paus >= 1e4)) { status = "BAHAYA"; why = Math.round(ratio * 100) + "% beli \xB7 penjual besar " + bS + " vs pembeli " + bB + (paus >= 1e4 ? " \xB7 paus jual bersih $" + Math.round(paus).toLocaleString("id-ID") : ""); }
    else if (ratio <= SELLER.WASPADA && bS > bB) { status = "WASPADA"; why = Math.round(ratio * 100) + "% beli \xB7 penjual besar " + bS + " vs pembeli " + bB; }
    else why = Math.round(ratio * 100) + "% beli \xB7 besar beli " + bB + " vs jual " + bS;
    let aksi = "";
    if (status === "BAHAYA" || status === "WASPADA") {
      const slBaru = status === "BAHAYA" ? bid * 1.0005 : bid * (1 - SELLER.KETAT);
      const milik = pos.filter((q) => q.pair === pair), hold = HOLD.JUAL_MANUAL && milik.some((q) => q.tabel === "hold_pos");
      for (const p of milik) {
        if (HOLD.JUAL_MANUAL && p.tabel === "hold_pos") continue;
        if (slBaru > (p.sl || 0)) {
          stmts.push(db.prepare("UPDATE " + p.tabel + " SET sl = ? WHERE id = ? AND status = 'OPEN'").bind(slBaru, p.id));
          aksi = status === "BAHAYA" ? "dijual sekarang" : "SL dikencangkan ke " + price(slBaru);
        }
      }
      const dijual = !!aksi;
      const lainnya = [...new Set(milik.filter((q) => q.tabel !== "hold_pos").map((q) => SELLER_TABEL[q.tabel]))].join(", ");
      if (hold) aksi = (dijual ? lainnya + " " + aksi + " \xB7 " : "") + "HOLD tidak dijual robot, keputusan di tangan Anda";
      if (aksi && !(lamaMap[pair] && lamaMap[pair].status === status && lamaMap[pair].ts && now - lamaMap[pair].ts < 30 * 6e4)) {
        stmts.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'SELLER DETECTOR', ?, ?, ?)").bind(now, status === "BAHAYA" && dijual ? "JUAL" : "WASPADA", pair, why + " \xB7 " + (hold ? "" : robot + ": ") + aksi));
        o.notif.push({ action: !dijual ? "INFO" : status === "BAHAYA" ? "EXIT" : "WHALE", pair, reason: "[SELLER DETECTOR] " + (status === "BAHAYA" ? "PENJUAL MENDOMINASI" : "WASPADA PENJUAL") + " \xB7 " + why + " \xB7 " + (hold ? "" : robot + ": ") + aksi });
      }
    }
    daftar.push({ pair, robot, status, why, aksi, ratio, n, bB, bS, ts: now });
  }
  for (const k of Object.keys(last)) if (now - last[k] > 864e5) delete last[k];
  stmts.push(cfgStmt(db, "seller_ts", JSON.stringify(last)), cfgStmt(db, "seller_view", JSON.stringify({ ts: now, daftar })));
  await db.batch(stmts);
}

// ===================== CICIL: semua robot beli bertahap & jual bertahap (uang virtual) =====================
// Beli Rp1jt -> turun 5% dari pembelian terakhir beli Rp3jt -> turun 5% lagi beli Rp10jt.
// Jual separuh saat +5% dari harga rata-rata, jual semua saat +10%. Jual semua bila turun 8% dari harga pembelian ketiga. Tanpa batas waktu.
// Posisi cicil ditandai tahan = 2 supaya aturan jual lama tiap robot tidak menyentuhnya.
// Posisi beli manual, posisi yang Anda "Tahan" (tahan = 1), dan sistem HOLD / XANT tidak ikut.
var CICIL = { NOMINAL: [1e6, 3e6, 1e7], TURUN: 0.05, JUAL1: 0.05, JUAL2: 0.1, BATAS_RUGI: 0.08 };
var CICIL_TABLE = "CREATE TABLE IF NOT EXISTS cicil (tabel TEXT, pos_id INTEGER, akhir REAL, tahap INTEGER, jual INTEGER DEFAULT 0, kurang INTEGER DEFAULT 0, PRIMARY KEY (tabel, pos_id))";
var CICIL_MANUAL = { trades: "entry_reason", saham_pos: "alasan" };
async function cicilCycle(env, o) {
  const db = env.DB, now = o.now, tickers = o.tickers || {};
  await db.prepare(CICIL_TABLE).run();
  await db.prepare("INSERT OR IGNORE INTO config (k, v) VALUES ('cicil_sejak', ?)").bind(String(o.mulai || now)).run();
  const cfg = await getCfg(db), sejak = +cfg.cicil_sejak;
  const saham = holdJ(cfg.saham_cache || "{}", {}) || {};
  let kas = await hitungKas(db) - (+cfg.hold_cadangan || 0);
  const ada = new Map((await db.prepare("SELECT * FROM cicil").all()).results.map((r) => [r.tabel + "|" + r.pos_id, r]));
  const L = (action, pair, reason) => {
    o.logs.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'CICIL', ?, ?, ?)").bind(now, action, pair, reason));
    o.notif.push({ action: action === "ADD" ? "ENTER" : action, pair, reason: "[CICIL] " + reason });
  };
  for (const tabel of TAHAN_TABEL) {
    const rows = (await db.prepare("SELECT * FROM " + tabel + " WHERE status = 'OPEN' AND COALESCE(tahan, 0) != 1").all()).results;
    for (const p of rows) {
      const alasanBeli = CICIL_MANUAL[tabel] ? String(p[CICIL_MANUAL[tabel]] || "") : "";
      if (alasanBeli.startsWith("manual oleh Anda")) continue;
      const pasar = String(p.pair).startsWith("US:") ? "US" : String(p.pair).startsWith("ID:") ? "ID" : null;
      let ask, bid;
      if (pasar) {
        const x = saham[p.pair];
        if (sahamBuka(pasar, now) && x && x.px > 0 && now - x.pxTs < SAHAM.HARGA_BASI) ask = bid = x.px;
      } else if (tickers[p.pair]) ({ ask, bid } = tickers[p.pair]);
      const feeB = pasar ? SAHAM.FEE[pasar].beli : CFG.FEE, feeJ = pasar ? SAHAM.FEE[pasar].jual : CFG.FEE;
      // harga rata-rata beli (tanpa fee), dari modal & jumlah
      const rata = () => (pasar ? p.cost / (1 + feeB) : p.cost * (1 - feeB)) / p.qty;
      // jumlah & modal untuk satu tahap; saham Indonesia dibulatkan per lot
      const porsi = (nominal, px) => {
        if (!pasar) return { qty: nominal * (1 - feeB) / px, cost: nominal };
        const lot = SAHAM.LOT[pasar];
        const qty = +(Math.max(1, Math.floor(nominal / (px * (1 + feeB)) / lot + 1e-9)) * lot).toFixed(4);
        return { qty, cost: qty * px * (1 + feeB) };
      };
      let st = ada.get(tabel + "|" + p.id);
      const simpan = () => o.stmts.push(
        db.prepare("INSERT INTO cicil (tabel, pos_id, akhir, tahap, jual, kurang) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(tabel, pos_id) DO UPDATE SET akhir = excluded.akhir, tahap = excluded.tahap, jual = excluded.jual, kurang = excluded.kurang").bind(tabel, p.id, st.akhir, st.tahap, st.jual, st.kurang));
      const catatBeli = (q) => {
        if (!("buys" in p)) return;
        p.buys = JSON.stringify([...(holdJ(p.buys || "[]", []) || []), q]);
      };
      // batas rugi baru berlaku setelah pembelian ketiga
      const batas = () => st.tahap >= CICIL.NOMINAL.length ? st.akhir * (1 - CICIL.BATAS_RUGI) : 0;
      const tulis = () => {
        if ("sl" in p) p.sl = batas();
        if ("tp" in p) p.tp = rata() * (1 + CICIL.JUAL2);
        const kol = ["qty", "cost", "tahan", ...["tp", "entry", "qty0", "buys", "sl"].filter((k) => k in p)];
        o.stmts.push(db.prepare("UPDATE " + tabel + " SET " + kol.map((k) => k + " = ?").join(", ") + " WHERE id = ? AND status = 'OPEN'").bind(...kol.map((k) => p[k] ?? null), p.id));
      };
      let ubah = p.tahan !== 2;
      p.tahan = 2;
      if (!st) {
        // posisi lama yang sudah terjual sebagian dibiarkan memakai aturan lamanya
        if ((p.proceeds || 0) > 0 || (p.part_proceeds || 0) > 0 || !(p.qty > 0) || !(p.cost > 0)) continue;
        st = { akhir: rata(), tahap: 1, jual: 0, kurang: 0 };
        if (p.opened_at >= sejak) {
          const n = porsi(CICIL.NOMINAL[0], st.akhir);
          if (n.cost - p.cost <= kas) {
            kas -= n.cost - p.cost;
            p.qty = n.qty; p.cost = n.cost;
            if ("qty0" in p) p.qty0 = n.qty;
            if ("buys" in p) p.buys = "[]";
            catatBeli({ tag: "cicil 1", price: st.akhir, qty: n.qty, cost: n.cost, ts: now });
            L("ADD", p.pair, "cicil 1 @ " + price(st.akhir) + " \xB7 " + idr(n.cost));
          }
        }
        if ("sl" in p) p.sl = 0;
        ubah = true;
        simpan();
      }
      if ("sl" in p && (p.sl || 0) !== batas() && batas() > 0) ubah = true;
      if (bid > 0 && ask > 0) {
        const g = bid / rata() - 1;
        // saham Indonesia 1 lot tidak bisa dijual separuh
        const rugi = batas() > 0 && bid <= batas() + 1e-9;
        let jualQty = 0;
        if (rugi || g >= CICIL.JUAL2 - 1e-9) jualQty = p.qty;
        else if (g >= CICIL.JUAL1 - 1e-9 && !st.jual) {
          const lot = pasar ? SAHAM.LOT[pasar] : 0;
          jualQty = lot ? +(Math.floor(p.qty / 2 / lot + 1e-9) * lot).toFixed(4) : p.qty / 2;
        }
        if (jualQty > 0) {
          const semua = jualQty >= p.qty, bagian = semua ? 1 : jualQty / p.qty;
          const modal = p.cost * bagian, hasil = jualQty * bid * (1 - feeJ), pnl = hasil - modal;
          const why = rugi ? "batas rugi: turun 8% dari pembelian ketiga, jual semua (" + pct(g) + " dari rata-rata)" : (semua ? "jual semua " : "jual separuh ") + pct(g) + " dari rata-rata";
          const tutup = { status: "CLOSED", qty: semua ? 0 : jualQty, cost: modal, pnl, pnl_pct: pnl / modal, exit_reason: "cicil: " + why, closed_at: now };
          if ("exit" in p) tutup.exit = bid;
          if ("proceeds" in p) tutup.proceeds = hasil;
          if (tabel === "trades") tutup.part_proceeds = null;
          if (semua) {
            const kol = Object.keys(tutup);
            o.stmts.push(db.prepare("UPDATE " + tabel + " SET " + kol.map((k) => k + " = ?").join(", ") + " WHERE id = ? AND status = 'OPEN'").bind(...kol.map((k) => tutup[k]), p.id));
          } else {
            // separuh yang terjual dicatat sebagai baris selesai tersendiri
            const baris = { ...p, ...tutup };
            delete baris.id;
            const kol = Object.keys(baris);
            o.stmts.push(db.prepare("INSERT INTO " + tabel + " (" + kol.join(", ") + ") VALUES (" + kol.map(() => "?").join(", ") + ")").bind(...kol.map((k) => baris[k] ?? null)));
            p.qty -= jualQty; p.cost -= modal;
            st.jual = 1;
            tulis();
            simpan();
          }
          kas += hasil;
          L(semua ? "EXIT" : "TAKE", p.pair, why + " @ " + price(bid) + " \xB7 bersih " + (pnl >= 0 ? "+" : "-") + idr(Math.abs(pnl)));
          continue;
        }
        if (!st.jual && st.tahap < CICIL.NOMINAL.length && ask <= st.akhir * (1 - CICIL.TURUN) + 1e-9) {
          const n = porsi(CICIL.NOMINAL[st.tahap], ask);
          if (n.cost <= kas) {
            kas -= n.cost;
            const lama = rata(), qtyLama = p.qty;
            p.qty += n.qty; p.cost += n.cost;
            if ("entry" in p) p.entry = (lama * qtyLama + ask * n.qty) / p.qty;
            if ("qty0" in p) p.qty0 = p.qty;
            st.tahap++; st.akhir = ask; st.kurang = 0;
            catatBeli({ tag: "cicil " + st.tahap, price: ask, qty: n.qty, cost: n.cost, ts: now });
            L("ADD", p.pair, "turun 5% \xB7 cicil " + st.tahap + " @ " + price(ask) + " \xB7 " + idr(n.cost));
            ubah = true;
            simpan();
          } else if (!st.kurang) {
            st.kurang = 1;
            L("INFO", p.pair, "cicil " + (st.tahap + 1) + " " + idr(n.cost) + " tertunda: kas bersama tidak cukup");
            simpan();
          }
        }
      }
      if (ubah) tulis();
    }
  }
}
__name(cicilCycle, "cicilCycle");
// ===================== AGEN EVALUATOR: rapor harian ke Telegram (sekitar pukul 21.00 WIB) =====================
async function evaluatorRun(env, db, now, cfg, force = false) {
  const wib = new Date(now + 7 * 36e5);
  const day = wib.toISOString().slice(0, 10);
  if (!force && (wib.getUTCHours() < 21 || cfg.eval_day === day)) return null;
  const V = `COALESCE(ver, 1) >= ${CFG.SIG_VER} AND status != 'PENDING'`;
  const since = now - 864e5;
  const [d, all, tr] = await Promise.all([
    db.prepare(`SELECT pair, status, ret, mult, chg15, lbl, btc_ok FROM signals WHERE ${V} AND resolved_at > ?`).bind(since).all(),
    db.prepare(`SELECT status, ret, mult, chg15, lbl, btc_ok, buy_ratio, pred, vote FROM signals WHERE ${V}`).all(),
    db.prepare("SELECT pair, pnl, pnl_pct, exit_reason FROM trades WHERE status = 'CLOSED' AND closed_at > ?").bind(since).all()
  ]);
  const P = (x) => x == null ? "\u2013" : pct(x);
  const st = (rows) => {
    const n = rows.length, w = rows.filter((r) => r.status === "WIN").length;
    const avg = n ? rows.reduce((a, r) => a + (r.ret || 0), 0) / n : null;
    return { n, w, acc: n ? w / n : null, avg, net: avg == null ? null : avg - 2 * CFG.FEE };
  };
  const today = st(d.results), tot = st(all.results);
  const trades = tr.results, tPnl = trades.reduce((a, t) => a + (t.pnl || 0), 0), tWin = trades.filter((t) => t.pnl > 0).length;
  const groups = [
    ["volume 2\u20133,5\xD7", (r) => r.mult < 3.5], ["volume 3,5\u20135\xD7", (r) => r.mult >= 3.5],
    ["naik 1\u20132% dlm 15m", (r) => r.chg15 < 0.02], ["naik \u22652% dlm 15m", (r) => r.chg15 >= 0.02],
    ["skor KUAT", (r) => r.lbl === "KUAT"], ["skor SEDANG", (r) => r.lbl === "SEDANG"], ["skor LEMAH", (r) => r.lbl === "LEMAH"],
    ["saat BTC sehat", (r) => r.btc_ok !== 0], ["saat BTC turun", (r) => r.btc_ok === 0],
    ["tekanan beli \u226560%", (r) => r.buy_ratio != null && r.buy_ratio >= 0.6], ["tekanan beli <60%", (r) => r.buy_ratio != null && r.buy_ratio < 0.6],
    ["prediksi AI \u226550%", (r) => r.pred != null && r.pred >= 0.5], ["prediksi AI <50%", (r) => r.pred != null && r.pred < 0.5],
    ["Dewan AI setuju (\u22653)", (r) => r.vote != null && r.vote >= 3], ["Dewan AI menolak (<3)", (r) => r.vote != null && r.vote < 3]
  ].map(([name, f]) => ({ name, ...st(all.results.filter(f)) })).filter((g) => g.n >= 5);
  const tips = [];
  for (const g of groups) {
    if (g.net < -3e-3) tips.push(`\u26A0\uFE0F ${g.name}: rugi rata-rata ${P(g.net)} setelah fee (${g.n} sinyal) \u2192 pertimbangkan dimatikan`);
    else if (g.net > 5e-3 && g.acc >= 0.55) tips.push(`\u2705 ${g.name}: ${Math.round(g.acc * 100)}% menang, ${P(g.net)} setelah fee (${g.n} sinyal) \u2192 pertahankan`);
  }
  if (tot.n < CFG.SIG_MIN_N) tips.push(`\u2139\uFE0F Data v${CFG.SIG_VER} baru ${tot.n}/${CFG.SIG_MIN_N} sinyal, belum cukup untuk kesimpulan.`);
  const best = trades.slice().sort((a, b) => b.pnl - a.pnl)[0], worst = trades.slice().sort((a, b) => a.pnl - b.pnl)[0];
  const lines = [
    "\u{1F4CB} <b>Rapor Harian \u2014 " + APP_NAMA + "</b> (" + day + ")",
    "",
    "<b>Sinyal 24 jam:</b> " + today.n + " selesai \xB7 " + today.w + " menang" + (today.n ? " (" + Math.round(today.acc * 100) + "%) \xB7 rata-rata " + P(today.avg) : ""),
    "<b>Trade 24 jam:</b> " + trades.length + " ditutup \xB7 " + tWin + " untung \xB7 PnL " + (tPnl >= 0 ? "+" : "") + idr(tPnl),
    best && best.pnl > 0 ? "Terbaik: " + sym(best.pair) + " " + P(best.pnl_pct) : null,
    worst && worst.pnl < 0 ? "Terburuk: " + sym(worst.pair) + " " + P(worst.pnl_pct) + " (" + String(worst.exit_reason || "").replace(/[<>&]/g, "").slice(0, 40) + ")" : null,
    "<b>Total v" + CFG.SIG_VER + ":</b> " + tot.n + " sinyal \xB7 akurasi " + (tot.n ? Math.round(tot.acc * 100) + "%" : "\u2013") + " \xB7 " + P(tot.net) + " / sinyal setelah fee",
    "",
    "<b>Pola & usulan:</b>",
    ...(tips.length ? tips : ["Belum ada pola yang menonjol."]),
    ...(await (async () => {
      try {
        const sh = (await db.prepare("SELECT pasar, COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS w, COALESCE(SUM(pnl), 0) AS pnl FROM saham_pos WHERE status = 'CLOSED' AND closed_at > ? GROUP BY pasar").bind(since).all()).results;
        const op = (await db.prepare("SELECT pasar, COUNT(*) AS n FROM saham_pos WHERE status = 'OPEN' GROUP BY pasar").all()).results;
        const baris = (k, nm) => { const x = sh.find((y) => y.pasar === k) || { n: 0, w: 0, pnl: 0 }, o = op.find((y) => y.pasar === k); return nm + ": " + x.n + " ditutup \xB7 " + x.w + " untung \xB7 PnL " + (x.pnl >= 0 ? "+" : "") + idr(x.pnl) + " \xB7 dipegang " + (o ? o.n : 0); };
        return ["", "<b>Saham (24 jam):</b>", baris("US", "🇺🇸 Amerika"), baris("ID", "🇮🇩 Indonesia")];
      } catch (e) { return []; }
    })()),
    ...(await (async () => {
      try {
        const jml = (b) => Object.values(b.total).reduce((a, x) => ({ n: a.n + x.n, w: a.w + x.w, u: a.u + x.u, r: a.r + x.r }), { n: 0, w: 0, u: 0, r: 0 });
        const h = jml(await bukuManual(db, since)), t = jml(await bukuManual(db));
        const rp = (x) => (x >= 0 ? "+" : "-") + idr(Math.abs(x));
        const teks = (x) => x.n + " dijual \xB7 " + x.w + " untung \xB7 " + (x.n - x.w) + " rugi \xB7 bersih " + rp(x.u + x.r);
        return ["", "<b>\u{1F4D2} Pencatat Manual (pembelian Anda):</b>", "24 jam: " + teks(h), "Total: " + teks(t)];
      } catch (e) { return []; }
    })())
  ].filter((x) => x != null);
  const txt = lines.join("\n") + (env.PUBLIC_URL ? "\n\n" + env.PUBLIC_URL : "");
  const brief = `${day}: ${today.n} sinyal \xB7 ${today.w} menang \xB7 trade PnL ${(tPnl >= 0 ? "+" : "") + idr(tPnl)} \xB7 ${tips.length} usulan`;
  await db.batch([cfgStmt(db, "eval_day", day), cfgStmt(db, "eval_brief", brief), cfgStmt(db, "eval_text", lines.join("\n").replace(/<[^>]+>/g, "")),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "EVALUATOR", "REPORT", "-", brief)]);
  await kirimTelegram(env, txt);
  return txt;
}
__name(evaluatorRun, "evaluatorRun");
// ===================== AGEN AI DOKTER: mendeteksi kesalahan sistem & membetulkan otomatis =====================
// Berjalan di akhir setiap siklus. Yang boleh dibetulkan sendiri hanya data yang jawabannya PASTI (dihitung dari catatan yang ada)
// dan simpanan sementara (cache) yang bisa dibuat ulang. Tidak pernah: beli/jual, mengubah aturan robot, menyentuh Mode 3 (uang asli).
var DOKTER = { MACET_MS: 20 * 6e4, BATAS_ROBOT: 2, BATAS_LAPOR: 3, JEDA_TG: 6 * 36e5, JEDA_CACHE: 6 * 36e5, HARGA_HILANG: 6, SINYAL_BASI: 2 * 864e5, LONJAK: 0.15 };
var DOKTER_ROBOT = {
  hold: ["HOLD kripto", "hold_view", "hold_run", "hold_cache"], mtf: ["Trader", "mtf_view", "mtf_run", "mtf_cache"], bb: ["Bollinger", "bb_view", "bb_run", "mtf_cache"],
  paus: ["Robot Paus", "paus_view", "paus_run", null], ais: ["AI Score", "ais_view", "ais_run", "ais_ob"], macd: ["MACD", "macd_view", "macd_run", "mtf_cache"],
  saham: ["Robot Saham", "saham_view", "saham_run", "saham_cache"], hsaham: ["HOLD Saham", "hsaham_view", "hsaham_run", "saham_cache"],
  seller: ["Seller Detector", "seller_view", null, "seller_ts"], eval: ["Evaluator", null, null, null], m3: ["Mode 3", null, null, null]
};
// tabel posisi: b = dijual bertahap (untung = proceeds - cost), selain itu untung = qty x harga jual - cost
var DOKTER_TABEL = { trades: ["Bot utama", 1], mtf_pos: ["Trader", 0], bb_pos: ["Bollinger", 1], hold_pos: ["HOLD", 1], saham_pos: ["Saham", 0], macd_pos: ["MACD", 0], ais_pos: ["AI Score", 1], paus_pos: ["Paus", 0], hsaham_pos: ["HOLD Saham", 1] };
var DOKTER_JSON = ["antre_harga", "antre_cek", "ais_ob", "ais_view", "bb_used", "bb_view", "brief", "btc_hati", "buy_alert", "cycle", "fng", "hold_cache", "hold_curve", "hold_view", "hsaham_view", "koin_kembar", "macd_used", "macd_view", "mtf_cache", "mtf_view", "paus_view", "pump_rekap", "saham_cache", "saham_view", "seller_ts", "seller_view", "sig_cache"];
function dokterLuar(m) { return /subrequest|exceeded|429|rate limit|fetch|network|timed? ?out|bursa|kurs|internal error|D1_ERROR: (network|storage)/i.test(String(m || "")); }
// Menentukan perbaikan satu baris posisi. Hasil: { set: {kolom: nilai}, ket } atau { lapor } bila jawabannya tidak pasti.
function dokterPosisi(tabel, p, now) {
  const bertahap = DOKTER_TABEL[tabel][1], pasar = p.pasar || p.tf, fee = pasar === "US" || pasar === "ID" ? SAHAM.FEE[pasar].jual : CFG.FEE;
  const angka = (x) => typeof x === "number" && Number.isFinite(x), set = {}, ket = [];
  if (p.status === "CLOSED") {
    if (!p.closed_at) { set.closed_at = now; ket.push("tanggal jual kosong diisi"); }
    if (!angka(p.pnl)) {
      let pnl = null;
      if (bertahap && p.proceeds > 0 && p.cost > 0) pnl = p.proceeds - p.cost;
      else if (!bertahap && p.exit > 0 && p.qty > 0 && p.cost > 0) pnl = p.qty * p.exit * (1 - fee) - p.cost;
      if (pnl == null) return { lapor: "untung/rugi kosong dan tidak bisa dihitung" };
      set.pnl = pnl; set.pnl_pct = pnl / p.cost; ket.push("untung/rugi kosong dihitung ulang " + idr(pnl));
    }
    return Object.keys(set).length ? { set, ket: ket.join(", ") } : null;
  }
  if (bertahap && tabel !== "trades" && angka(p.qty) && p.qty <= 1e-12 && p.proceeds > 0 && p.cost > 0) {
    const pnl = p.proceeds - p.cost;
    return { set: { status: "CLOSED", qty: 0, pnl, pnl_pct: pnl / p.cost, closed_at: now, exit_reason: "ditutup AI Dokter: semua sudah terjual" }, ket: "semua sudah terjual tapi masih tercatat terbuka, ditutup " + idr(pnl) };
  }
  if (!(p.qty > 0) || !(p.cost > 0)) return { lapor: "jumlah atau modal posisi terbuka tidak wajar" };
  if (!p.opened_at || p.opened_at > now + 36e5) { set.opened_at = now; ket.push("tanggal beli salah dibetulkan"); }
  if ("entry" in p && !(p.entry > 0)) { set.entry = p.cost / p.qty; ket.push("harga beli kosong dihitung dari modal"); }
  return Object.keys(set).length ? { set, ket: ket.join(", ") } : null;
}
// Titik grafik saldo yang melompat sendirian (tetangga kiri & kanan sama) = salah baca harga
function dokterLonjak(rows) {
  const buang = [];
  for (let i = 1; i < rows.length - 1; i++) {
    const a = rows[i - 1].equity, e = rows[i].equity, b = rows[i + 1].equity;
    if (a > 0 && b > 0 && Math.abs(a / b - 1) < 0.02 && (!(e > 0) || Math.abs(e / a - 1) > DOKTER.LONJAK)) { buang.push(rows[i].id); i++; }
  }
  return buang;
}
async function dokterRun(env, o) {
  const db = env.DB, now = o.now, manual = !!o.manual;
  const cfg = await getCfg(db);
  const lama = holdJ(cfg.dokter || "null", null) || {};
  const D = { ts: now, gagal: lama.gagal || {}, hilang: lama.hilang || {}, tg: lama.tg || {}, cache: lama.cache || {}, riwayat: lama.riwayat || [], total: lama.total || 0 };
  const stmts = [], periksa = [], baru = [], kirim = [];
  const catat = (nama, ok, ket) => periksa.push({ nama, ok, ket });
  const temuan = (beres, masalah, tindakan, kunci) => {
    // masalah yang belum beres tidak dicatat berulang tiap 5 menit
    if (kunci) { if (D.tg[kunci] && now - D.tg[kunci] < DOKTER.JEDA_TG) return; D.tg[kunci] = now; }
    const x = { ts: now, beres, masalah: String(masalah).slice(0, 220), tindakan };
    baru.push(x); kirim.push(x); if (beres) D.total++;
    stmts.push(db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'AI DOKTER', ?, '-', ?)").bind(now, beres ? "FIX" : "ALERT", x.masalah + " \u2192 " + tindakan));
  };
  const cek = async (nama, f) => { try { await f(); } catch (e) { catat(nama, false, "pemeriksaan gagal: " + String(e.message).slice(0, 120)); } };

  // 1. harga pasar & siklus
  if (!manual) {
    if (o.darurat) {
      const g = D.gagal[o.darurat.k] = { n: ((D.gagal[o.darurat.k] || {}).n || 0) + 1, msg: String(o.darurat.msg).slice(0, 200), ts: now };
      catat("Siklus & harga pasar", false, g.n + "\u00D7 gagal: " + g.msg);
      if (g.n >= DOKTER.BATAS_LAPOR) temuan(false, (o.darurat.k === "harga" ? "harga pasar gagal diambil " : "siklus utama berhenti ") + g.n + "\u00D7 berturut-turut: " + g.msg, "dicoba lagi otomatis tiap 5 menit", "utama:" + o.darurat.k);
    } else {
      const pulih = ["harga", "siklus"].filter((k) => (D.gagal[k] || {}).n >= DOKTER.BATAS_LAPOR);
      for (const k of pulih) temuan(true, (k === "harga" ? "harga pasar" : "siklus utama") + " sempat gagal " + D.gagal[k].n + "\u00D7", "sudah normal lagi");
      for (const k of ["harga", "siklus"]) { delete D.gagal[k]; delete D.tg["utama:" + k]; }
      const jeda = o.sebelum > 0 ? now - o.sebelum : 0;
      if (jeda > DOKTER.MACET_MS && !pulih.length) temuan(false, "bot sempat tidak berjalan " + Math.round(jeda / 6e4) + " menit", "siklus sudah berjalan lagi");
      catat("Siklus & harga pasar", true, "harga terbaca, siklus berjalan");
    }
  } else {
    const c = holdJ(cfg.cycle || "null", null), t = c && c.ts ? now - c.ts : null;
    catat("Siklus & harga pasar", t != null && t < DOKTER.MACET_MS && !cfg.last_error, cfg.last_error ? cfg.last_error : t == null ? "belum ada siklus" : "siklus terakhir " + Math.round(t / 6e4) + " menit lalu");
  }

  // 2. simpanan data (JSON) rusak: dikosongkan, dibuat ulang sendiri oleh robot
  await cek("Simpanan data", async () => {
    const rusak = [];
    for (const k of DOKTER_JSON) if (cfg[k]) try { JSON.parse(cfg[k]); } catch (e) { rusak.push(k); }
    for (const k of rusak) { stmts.push(cfgStmt(db, k, "")); temuan(true, "simpanan " + k + " rusak", "dikosongkan, dibuat ulang otomatis"); }
    let ov = true; if (cfg.override) try { JSON.parse(cfg.override); } catch (e) { ov = false; }
    if (!ov) temuan(false, "aturan posisi buatan Anda (TP/SL/Tahan) tidak terbaca", "atur ulang di halaman Perintah AI", "override");
    catat("Simpanan data", ov, rusak.length ? rusak.length + " dibetulkan" : ov ? DOKTER_JSON.length + " simpanan terbaca" : "aturan posisi perlu diatur ulang");
  });

  // 3. robot gagal atau macet
  await cek("Robot", async () => {
    const sakit = [], galat = Object.fromEntries(o.galat || []);
    for (const [k, [nama, view, run, cache]] of Object.entries(DOKTER_ROBOT)) {
      const kunci = "robot:" + k;
      let msg = galat[k] || null;
      if (!msg && (manual || o.darurat) && D.gagal[k]) { sakit.push(nama); continue; }
      if (!msg && !o.darurat && view && !(run && cfg[run] === "0")) {
        const v = holdJ(cfg[view] || "null", null), t = v && v.ts;
        if (t && now - t > DOKTER.MACET_MS) msg = "tidak melapor " + Math.round((now - t) / 6e4) + " menit";
      }
      if (!msg) {
        if (manual || o.darurat) continue;
        const g = D.gagal[k];
        if (g && g.n >= DOKTER.BATAS_ROBOT) temuan(true, nama + " sempat gagal " + g.n + "\u00D7: " + g.msg, "sudah bekerja lagi");
        delete D.gagal[k]; delete D.tg[kunci];
        if (cfg[k + "_error"]) stmts.push(cfgStmt(db, k + "_error", ""));
        continue;
      }
      sakit.push(nama);
      if (manual) continue;
      const g = D.gagal[k] = { n: ((D.gagal[k] || {}).n || 0) + 1, msg: String(msg).slice(0, 200), ts: now };
      // gangguan dari luar (bursa, jatah permintaan) tidak sembuh dengan mengosongkan cache
      if (g.n >= DOKTER.BATAS_ROBOT && cache && !dokterLuar(msg) && !(D.cache[cache] && now - D.cache[cache] < DOKTER.JEDA_CACHE)) {
        D.cache[cache] = now; stmts.push(cfgStmt(db, cache, ""));
        temuan(false, nama + " gagal " + g.n + "\u00D7: " + g.msg, "simpanan " + cache + " dikosongkan, dicoba lagi siklus berikutnya");
      } else if (g.n >= DOKTER.BATAS_LAPOR) temuan(false, nama + " gagal " + g.n + "\u00D7: " + g.msg, dokterLuar(msg) ? "gangguan dari luar, dicoba lagi otomatis" : "perlu perbaikan kode, kirim pesan ini ke Claude", kunci);
    }
    catat("Robot", !sakit.length, sakit.length ? "bermasalah: " + sakit.join(", ") : Object.keys(DOKTER_ROBOT).length + " bagian tanpa error");
  });

  // 4. catatan posisi
  let hitungUlang = false;
  await cek("Catatan posisi", async () => {
    const T = Object.keys(DOKTER_TABEL);
    const res = await db.batch(T.map((t) => db.prepare("SELECT * FROM " + t + " WHERE (status = 'CLOSED' AND (pnl IS NULL OR closed_at IS NULL)) OR (status = 'OPEN' AND (qty IS NULL OR qty <= 1e-12 OR cost IS NULL OR cost <= 0 OR opened_at IS NULL OR opened_at > ?" + (/^(trades|mtf_pos|saham_pos|macd_pos|ais_pos|paus_pos)$/.test(t) ? " OR entry IS NULL OR entry <= 0" : "") + ")) LIMIT 20").bind(now + 36e5)));
    let beres = 0, sisa = 0;
    res.forEach((q, i) => { for (const p of q.results) {
      const h = dokterPosisi(T[i], p, now); if (!h) continue;
      const nama = DOKTER_TABEL[T[i]][0] + " " + sym(p.pair);
      if (h.lapor) { sisa++; temuan(false, nama + ": " + h.lapor, "perlu Anda cek", "pos:" + T[i] + ":" + p.id); continue; }
      const kol = Object.keys(h.set);
      // syarat status: tidak menimpa posisi yang baru saja diubah robot atau Anda
      stmts.push(db.prepare("UPDATE " + T[i] + " SET " + kol.map((c) => c + " = ?").join(", ") + " WHERE id = ? AND status = ?").bind(...kol.map((c) => h.set[c]), p.id, p.status));
      beres++; hitungUlang = true; temuan(true, nama + ": catatan tidak lengkap", h.ket);
    } });
    const dobel = (await db.prepare("SELECT pair, COUNT(*) AS n FROM trades WHERE status = 'OPEN' GROUP BY pair HAVING n > 1").all()).results;
    for (const x of dobel) { sisa++; temuan(false, "Bot utama memegang " + sym(x.pair) + " " + x.n + "\u00D7", "perlu Anda cek", "dobel:" + x.pair); }
    catat("Catatan posisi", !sisa, sisa ? sisa + " perlu dicek" : beres ? beres + " dibetulkan" : "9 robot, semua lengkap");
  });

  // 5. kas dihitung ulang dari riwayat transaksi
  await cek("Kas", async () => {
    const k = await db.prepare("SELECT " + SQL_KAS + " AS kas, (SELECT CAST(v AS REAL) FROM config WHERE k = 'cash') AS simpan").first();
    const selisih = Math.abs((k.simpan || 0) - k.kas);
    if (selisih > 1 || hitungUlang) stmts.push(simpanKas(db));
    if (selisih > 1000) temuan(true, "kas tercatat " + idr(k.simpan || 0) + " padahal seharusnya " + idr(k.kas), "dihitung ulang dari riwayat transaksi");
    if (k.kas < -1) temuan(false, "kas minus " + idr(k.kas), "robot tidak bisa beli sampai ada posisi dijual", "kasminus");
    catat("Kas", k.kas >= -1, k.kas < -1 ? "kas minus " + idr(k.kas) : selisih > 1000 ? "dibetulkan jadi " + idr(k.kas) : "cocok dengan riwayat " + idr(k.kas));
  });

  // 6. posisi kripto yang harganya hilang (robot tidak bisa menjualnya)
  if (o.tickers) await cek("Harga posisi", async () => {
    const pos = (await posisiLain(db, ["saham_pos", "hsaham_pos"])).filter((p) => !/^(US|ID):/.test(p.pair)), pasang = [...new Set(pos.map((p) => p.pair))], h = {};
    for (const p of pasang) if (!o.tickers[p]) h[p] = (D.hilang[p] || 0) + 1;
    D.hilang = h;
    const lamaH = Object.keys(h).filter((p) => h[p] >= DOKTER.HARGA_HILANG);
    for (const p of lamaH) temuan(false, "harga " + sym(p) + " tidak ada di OKX/KuCoin/Gate lebih dari 30 menit", "robot belum bisa menjual, cek koinnya", "harga:" + p);
    catat("Harga posisi", !lamaH.length, lamaH.length ? "hilang: " + lamaH.map(sym).join(", ") : pasang.length + " koin dipegang, harga terbaca");
  });

  // 7. sinyal menggantung & titik palsu di grafik saldo
  await cek("Sinyal & grafik saldo", async () => {
    const [q1, q2] = await db.batch([
      db.prepare("SELECT id FROM signals WHERE status = 'PENDING' AND ts < ?").bind(now - DOKTER.SINYAL_BASI),
      db.prepare("SELECT id, equity FROM equity ORDER BY id DESC LIMIT 48")
    ]);
    if (q1.results.length) { stmts.push(db.prepare("DELETE FROM signals WHERE status = 'PENDING' AND ts < ?").bind(now - DOKTER.SINYAL_BASI)); temuan(true, q1.results.length + " sinyal menggantung lebih dari 2 hari", "dihapus supaya tidak merusak akurasi"); }
    const b = dokterLonjak(q2.results);
    for (const id of b) stmts.push(db.prepare("DELETE FROM equity WHERE id = ?").bind(id));
    if (b.length) temuan(true, b.length + " titik palsu di grafik saldo", "dibuang, saldo sebelum dan sesudahnya sama");
    catat("Sinyal & grafik saldo", true, q1.results.length || b.length ? "dibetulkan" : "bersih");
  });

  for (const k of Object.keys(D.tg)) if (now - D.tg[k] > 2 * 864e5) delete D.tg[k];
  D.riwayat = [...baru.reverse(), ...D.riwayat].slice(0, 20);
  D.periksa = periksa;
  D.status = periksa.some((x) => !x.ok) ? "PERLU DICEK" : baru.some((x) => x.beres) ? "DIBETULKAN" : "SEHAT";
  stmts.push(cfgStmt(db, "dokter", JSON.stringify(D)));
  await db.batch(stmts);
  if (kirim.length && !manual) await kirimTelegram(env, "\u{1FA7A} <b>AI DOKTER</b>\n\n" + kirim.slice(0, 8).map((x) => (x.beres ? "\u2705 " : "\u26A0\uFE0F ") + escH(x.masalah) + "\n\u2192 " + escH(x.tindakan)).join("\n\n") + (env.PUBLIC_URL ? "\n\n" + env.PUBLIC_URL : ""));
  return D;
}
async function signalStats(db) {
  const agg = "COUNT(*) AS n, SUM(CASE WHEN status = 'WIN' THEN 1 ELSE 0 END) AS w, SUM(CASE WHEN status = 'LOSS' THEN 1 ELSE 0 END) AS l, SUM(CASE WHEN status = 'TIMEOUT' THEN 1 ELSE 0 END) AS t, AVG(ret) AS avg_ret, AVG(CASE WHEN status = 'WIN' THEN ret END) AS avg_win, AVG(CASE WHEN status != 'WIN' THEN ret END) AS avg_loss";
  const done = `status != 'PENDING' AND COALESCE(ver, 1) >= ${CFG.SIG_VER}`;
  const akurSql = `CASE WHEN mult <= ${CFG.AKURASI_MAX_MULT} AND chg15 >= ${CFG.MIN_CHG15} AND chg15 <= ${CFG.AKURASI_MAX_CHG15} AND spread <= ${CFG.BOT_MAX_SPREAD} THEN 1 ELSE 0 END`;
  const fak = (await db.prepare(`SELECT ${akurSql} AS ok, ${agg} FROM signals WHERE status != 'PENDING' GROUP BY ok`).all()).results;
  const [all, rug, grp, pend, recent, lbl] = await Promise.all([
    db.prepare(`SELECT ${agg} FROM signals WHERE ${done}`).first(),
    db.prepare(`SELECT rug, ${agg} FROM signals WHERE ${done} GROUP BY rug`).all(),
    db.prepare(`SELECT grp, ${agg} FROM signals WHERE ${done} GROUP BY grp`).all(),
    db.prepare("SELECT pair, ts, entry, mult, grp, rug, taken, max_gain, max_dd, ret, score, lbl FROM signals WHERE status = 'PENDING' ORDER BY ts DESC LIMIT 15").all(),
    db.prepare(`SELECT pair, ts, entry, mult, grp, rug, taken, status, max_gain, max_dd, ret, resolved_at, score, lbl FROM signals WHERE ${done} ORDER BY resolved_at DESC LIMIT 15`).all(),
    db.prepare(`SELECT lbl, ${agg} FROM signals WHERE ${done} AND lbl IS NOT NULL GROUP BY lbl`).all()
  ]);
  return { all, rug: rug.results, grp: grp.results, pending: pend.results, recent: recent.results, lbl: lbl.results, fak };
}
__name(signalStats, "signalStats");
// ===================== AGEN PENCATAT MANUAL: buku untung/rugi semua pembelian manual Anda =====================
// Dibaca langsung dari tabel posisi, jadi riwayat lama ikut tercatat dan angkanya selalu sama dengan "Semua Transaksi".
// Posisi robot yang cuma Anda "tahan" (plan.tahan) bukan pembelian manual, jadi tidak ikut.
const BUKU_BARIS = 300;
const SQL_BUKU = [
  ["KRIPTO", "HOLD", "hold_pos", "json_extract(plan, '$.manual') = 1 AND json_extract(plan, '$.tahan') IS NULL"],
  [null, "HOLD SAHAM", "hsaham_pos", "json_extract(plan, '$.manual') = 1 AND json_extract(plan, '$.tahan') IS NULL"],
  ["KRIPTO", "BOT UTAMA", "trades", "entry_reason LIKE 'manual oleh Anda%'"],
  [null, "ROBOT SAHAM", "saham_pos", "alasan LIKE 'manual oleh Anda%'"]
];
async function bukuManual(db, sejak = 0) {
  const r = await db.batch(SQL_BUKU.flatMap(([, , t, w]) => [
    db.prepare("SELECT pair, cost, pnl, opened_at, closed_at, exit_reason FROM " + t + " WHERE status = 'CLOSED' AND closed_at > ? AND " + w + " ORDER BY closed_at DESC LIMIT " + BUKU_BARIS).bind(sejak),
    db.prepare("SELECT substr(pair, 1, 3) AS p, COUNT(*) AS n, COALESCE(SUM(pnl > 0), 0) AS w, COALESCE(SUM(CASE WHEN pnl > 0 THEN pnl END), 0) AS u, COALESCE(SUM(CASE WHEN pnl <= 0 THEN pnl END), 0) AS r, COALESCE(SUM(cost), 0) AS m FROM " + t + " WHERE status = 'CLOSED' AND closed_at > ? AND " + w + " GROUP BY 1").bind(sejak)
  ]));
  const kosong = () => ({ n: 0, w: 0, u: 0, r: 0, m: 0 }), total = { KRIPTO: kosong(), US: kosong(), ID: kosong() }, baris = [];
  SQL_BUKU.forEach(([pasar, sumber], i) => {
    for (const p of r[i * 2].results || []) baris.push({ pair: p.pair, ps: pasar || String(p.pair).slice(0, 2), sumber, cost: p.cost || 0, pnl: p.pnl || 0, buka: p.opened_at, tutup: p.closed_at, why: p.exit_reason || "" });
    for (const g of r[i * 2 + 1].results || []) { const t = total[pasar || String(g.p).slice(0, 2)]; if (t) for (const k of ["n", "w", "u", "r", "m"]) t[k] += +g[k] || 0; }
  });
  baris.sort((a, b) => (b.tutup || 0) - (a.tutup || 0));
  return { total, baris: baris.slice(0, BUKU_BARIS) };
}
// ===== Semua transaksi selesai dari semua robot satu modal (untuk daftar "Semua Transaksi") =====
async function semuaTransaksiSelesai(env) {
  const db = env.DB;
  await ensureSchema(db);
  const L = 60, j = (x) => holdJ(x || "[]", []) || [];
  // rincian beli: [harga, jumlah koin/lembar, waktu] per pembelian
  const RB = (p, b) => Array.isArray(b) && b.length ? b.map((x) => [x.price, x.qty, x.ts]) : (p.qty > 0 && p.entry > 0 ? [[p.entry, p.qty, p.opened_at]] : []);
  const rata = (arr, k) => { const q = arr.reduce((a, b) => a + (b.qty || 0), 0); return q > 0 ? arr.reduce((a, b) => a + (b.price || 0) * (b.qty || 0), 0) / q : null; };
  const NM = { "1J": "1 Jam", "1H": "1 Hari", "2H": "2 Hari", "3H": "3 Hari", "1M": "1 Minggu", US: "Saham Amerika", ID: "Saham Indonesia" };
  const r = await db.batch([
    db.prepare("SELECT * FROM trades WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L),
    db.prepare("SELECT * FROM mtf_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L),
    db.prepare("SELECT * FROM bb_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L),
    db.prepare("SELECT * FROM hold_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L),
    db.prepare("SELECT * FROM saham_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L),
    db.prepare("SELECT * FROM macd_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L),
    db.prepare("SELECT * FROM ais_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L),
    db.prepare("SELECT * FROM paus_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L),
    db.prepare("SELECT * FROM hsaham_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT " + L)
  ]);
  const out = [];
  for (const p of r[0].results) out.push({ rb: RB(p, null), robot: "BOT UTAMA", pair: p.pair, entry: p.entry, exit: p.exit, cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, alasan: p.entry_reason, why: p.exit_reason });
  for (const p of r[1].results) out.push({ rb: RB(p, null), robot: "TRADER " + (NM[p.tf] || p.tf).toUpperCase(), pair: p.pair, entry: p.entry, exit: p.exit, cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, alasan: p.alasan, why: p.exit_reason });
  for (const p of r[2].results) { const b = j(p.buys), se = j(p.sells); out.push({ rb: RB(p, b), robot: "BOLLINGER " + (NM[p.tf] || p.tf).toUpperCase(), pair: p.pair, entry: rata(b), exit: rata(se), cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, alasan: p.det, why: p.exit_reason }); }
  for (const p of r[3].results) { const b = j(p.buys), se = j(p.sells); out.push({ rb: RB(p, b), robot: "HOLD", pair: p.pair, entry: rata(b), exit: rata(se), cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, alasan: "beli bertahap support", why: p.exit_reason }); }
  for (const p of r[4].results) out.push({ rb: RB(p, null), robot: (NM[p.pasar] || p.pasar).toUpperCase(), pair: p.pair, entry: p.entry, exit: p.exit, cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, alasan: p.alasan, why: p.exit_reason });
  for (const p of r[5].results) out.push({ rb: RB(p, null), robot: "MACD " + (NM[p.tf] || p.tf).toUpperCase(), pair: p.pair, entry: p.entry, exit: p.exit, cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, alasan: p.alasan, why: p.exit_reason });
  for (const p of r[6].results) { const se = j(p.sells); out.push({ rb: RB(p, null), robot: "AI SCORE", pair: p.pair, entry: p.entry, exit: rata(se), cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, alasan: p.alasan, why: p.exit_reason }); }
  for (const p of r[7].results) out.push({ rb: RB(p, null), robot: "ROBOT PAUS", pair: p.pair, entry: p.entry, exit: p.exit, cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, alasan: p.alasan, why: p.exit_reason });
  for (const p of (r[8] && r[8].results) || []) { const b = j(p.buys), se = j(p.sells); out.push({ rb: RB(p, b), robot: "HOLD " + (NM[p.pasar] || p.pasar).toUpperCase(), pair: p.pair, entry: rata(b), exit: rata(se), cost: p.cost, pnl: p.pnl, pnl_pct: p.pnl_pct, opened_at: p.opened_at, closed_at: p.closed_at, why: p.exit_reason }); }
  out.sort((a, b) => (b.closed_at || 0) - (a.closed_at || 0));
  return { closed: out.slice(0, 200) };
}
// Posisi terbuka semua robot satu modal, dihitung per tabel (D1 membatasi jumlah UNION dalam satu query).
// kecuali = daftar tabel yang tidak ikut dihitung (biasanya tabel robot itu sendiri).
async function posisiLain(db, kecuali = []) {
  const Q = {
    trades: "SELECT pair, qty, entry FROM trades WHERE status = 'OPEN'",
    mtf_pos: "SELECT pair, qty, entry FROM mtf_pos WHERE status = 'OPEN'",
    macd_pos: "SELECT pair, qty, COALESCE(last, entry) AS entry FROM macd_pos WHERE status = 'OPEN'",
    hold_pos: SQL_HOLD_OPEN,
    bb_pos: SQL_BB_OPEN,
    saham_pos: SQL_SAHAM_OPEN,
    hsaham_pos: SQL_HSAHAM_OPEN,
    xdip_pos: "SELECT pair, qty, CASE WHEN qty > 0 THEN cost / qty ELSE 0 END AS entry FROM xdip_pos WHERE status = 'OPEN'"
  };
  if (typeof SQL_AIS_OPEN !== "undefined") Q.ais_pos = SQL_AIS_OPEN;
  Q.paus_pos = "SELECT pair, qty, entry FROM paus_pos WHERE status = 'OPEN'";
  const k = Object.keys(Q).filter((t) => !kecuali.includes(t));
  const r = await db.batch(k.map((t) => db.prepare(Q[t])));
  return r.flatMap((x) => x.results || []);
}
// ===================== XANT DIP: beli manual, robot menambah saat turun 3% (koin XANT saja) =====================
// Posisi terpisah dari HOLD. Robot menambah saat harga turun 3% dari harga beli terakhir; jumlahnya dihitung
// supaya kerugian posisi kembali ke 0,50% (biaya transaksi tidak dihitung dalam rumus, sesuai permintaan).
// Maks 5 tambahan robot. Robot TIDAK PERNAH menjual: penjualan hanya manual.
// BUDGET = saldo khusus XANT: cukup untuk 5 tambahan robot dari modal Rp1 juta (1 + 5 + 30 + 180 + 1.080 + 6.480 juta)
var XDIP = { PAIR: "xant_idr", TURUN: 0.03, RUGI: 0.005, MAX_ROBOT: 5, BUDGET: 10000000 };
function xdipBuys(p) { return holdJ(p.buys, []) || []; }
// Angka untuk saldo: boleh singkatan m (miliar), jt/j (juta), atau angka penuh
function saldoAngka(x) {
  let t = String(x ?? "").trim().toLowerCase().replace(/\s|rp/g, "");
  let kali = 1;
  if (/m$/.test(t)) { kali = 1e9; t = t.slice(0, -1); }
  else if (/(jt|j)$/.test(t)) { kali = 1e6; t = t.replace(/(jt|j)$/, ""); }
  const dasar = m3Angka(t);
  return dasar ? dasar * kali : null;
}
// Tambah, tarik, atau catat pengeluaran dari saldo virtual. Tarik dan pengeluaran hanya dari saldo bebas
// (cadangan XANT tidak ikut). Grafik saldo dan patokan rem harian ikut digeser, supaya perubahan ini
// tidak terbaca sebagai untung atau rugi. Jenis dan keterangan dicatat di log.
async function saldoUbah(env, b, jenis) {
  const db = env.DB;
  await ensureSchema(db);
  const arah = jenis === "tambah" ? 1 : -1;
  const n = saldoAngka(b.nominal);
  if (!n) return { ok: false, error: "nominal tidak terbaca, mis. 5m (Rp5 miliar) atau 500jt" };
  if (arah < 0) {
    const bebas = await hitungKas(db);
    if (n > bebas) return { ok: false, error: "saldo bebas tidak cukup (bisa diambil " + idr(Math.max(0, bebas)) + ")" };
  }
  const ket = String(b.keterangan ?? "").trim().slice(0, 80);
  if (jenis === "keluar" && !ket) return { ok: false, error: "isi keterangan pengeluaran, mis. bayar listrik" };
  const label = { tambah: "saldo ditambah ", tarik: "penarikan ", keluar: "pengeluaran " }[jenis];
  const alasan = label + idr(n) + (ket ? " · " + ket : "") + " atas permintaan pemilik";
  const d = arah * n;
  await db.batch([
    db.prepare("UPDATE config SET v = CAST(CAST(v AS REAL) + ? AS TEXT) WHERE k = 'start_equity'").bind(d),
    db.prepare("UPDATE config SET v = CAST(CAST(v AS REAL) + ? AS TEXT) WHERE k = 'day_eq' AND CAST(v AS REAL) > 0").bind(d),
    db.prepare("UPDATE equity SET equity = equity + ?").bind(d),
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'LOGGER', 'MANUAL', '-', ?)").bind(Date.now(), alasan)
  ]);
  const sisa = await hitungKasMentah(db);
  return { ok: true, pesan: alasan.replace(" atas permintaan pemilik", "") + ". Kas bersama sekarang " + idr(sisa) };
}
async function xdipBeli(env, b, o = {}) {
  const db = env.DB;
  await ensureSchema(db);
  const nominal = m3Angka(b.nominal);
  if (!nominal) return { ok: false, error: "nominal tidak terbaca, tulis angka saja mis. 1000000" };
  if (nominal < CFG.MIN_ORDER) return { ok: false, error: "nominal minimal " + idr(CFG.MIN_ORDER) };
  const kas = await hitungKasMentah(db);
  if (nominal > kas) return { ok: false, error: "kas bersama tidak cukup (sisa " + idr(kas) + ")" };
  const open = await db.prepare("SELECT * FROM xdip_pos WHERE status = 'OPEN' AND pair = ?").bind(XDIP.PAIR).first();
  const terpakai = open ? open.cost : 0;
  if (nominal > XDIP.BUDGET - terpakai) return { ok: false, error: "melebihi saldo khusus XANT (sisa " + idr(Math.max(0, XDIP.BUDGET - terpakai)) + ")" };
  let tk;
  try { tk = o.tickers || (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  const t = tk[XDIP.PAIR];
  if (!t || !(t.ask > 0)) return { ok: false, error: "harga XANT tidak tersedia, coba lagi" };
  if ((t.ask - t.bid) / t.last > CFG.SLIP_CAP) return { ok: false, error: "selisih harga beli/jual XANT terlalu lebar" };
  const now = Date.now(), ask = t.ask, qty = nominal / ask;
  if (!open) {
    const buys = [{ tag: "M1", by: "MANUAL", price: ask, qty, cost: nominal, ts: now }];
    await db.batch([
      db.prepare("INSERT INTO xdip_pos (pair, status, buys, qty, cost, proceeds, opened_at) VALUES (?, 'OPEN', ?, ?, ?, 0, ?)").bind(XDIP.PAIR, JSON.stringify(buys), qty, nominal, now),
      simpanKas(db),
      db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'XDIP', 'MANUAL', ?, ?)").bind(now, XDIP.PAIR, "posisi XANT baru: beli manual " + idr(nominal) + " @ " + price(ask))
    ]);
    return { ok: true, baru: true, harga: ask, nominal, qty, modal: nominal };
  }
  const buys = xdipBuys(open), n = buys.length + 1;
  buys.push({ tag: "M" + n, by: "MANUAL", price: ask, qty, cost: nominal, ts: now });
  const qTot = open.qty + qty, modal = open.cost + nominal;
  const r = await db.prepare("UPDATE xdip_pos SET buys = ?, qty = ?, cost = ? WHERE id = ? AND status = 'OPEN' AND ABS(cost - ?) < 0.01")
    .bind(JSON.stringify(buys), qTot, modal, open.id, open.cost).run();
  if (!r.meta || !r.meta.changes) return { ok: false, error: "posisi sedang diperbarui, coba lagi beberapa detik lagi" };
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'XDIP', 'MANUAL', ?, ?)").bind(now, XDIP.PAIR, "tambah manual " + idr(nominal) + " @ " + price(ask) + " · modal " + idr(modal))
  ]);
  return { ok: true, baru: false, harga: ask, nominal, modal, qty: qTot };
}
// Dipanggil tiap siklus bot. Hanya MENAMBAH; tidak pernah menjual.
async function xdipCycle(env, tickers, notif) {
  const db = env.DB, now = Date.now();
  const t = tickers[XDIP.PAIR];
  if (t && t.bid > 0) await cfgStmt(db, "xdip_view", JSON.stringify({ ts: now, bid: t.bid, ask: t.ask })).run();
  const open = (await db.prepare("SELECT * FROM xdip_pos WHERE status = 'OPEN' AND pair = ?").bind(XDIP.PAIR).all()).results;
  if (!t || !(t.ask > 0)) return;
  for (const p of open) {
    const buys = xdipBuys(p);
    if (!buys.length) continue;
    const robot = buys.filter((x) => x.by === "ROBOT").length;
    if (robot >= XDIP.MAX_ROBOT) continue;
    const last = buys[buys.length - 1].price, P = t.ask;
    if (P > last * (1 - XDIP.TURUN)) continue;
    // jumlah tambahan: (0,995 x modal - nilai sekarang) / 0,005  -> kerugian kembali 0,50%
    let x = Math.floor(((1 - XDIP.RUGI) * p.cost - p.qty * P) / XDIP.RUGI);
    x = Math.min(x, Math.floor(await hitungKasMentah(db)), Math.floor(XDIP.BUDGET - p.cost));
    if (!(x >= CFG.MIN_ORDER)) continue;
    const qty = x / P, ke = robot + 1;
    buys.push({ tag: "R" + ke, by: "ROBOT", price: P, qty, cost: x, ts: now });
    const r = await db.prepare("UPDATE xdip_pos SET buys = ?, qty = qty + ?, cost = cost + ? WHERE id = ? AND status = 'OPEN' AND ABS(cost - ?) < 0.01")
      .bind(JSON.stringify(buys), qty, x, p.id, p.cost).run();
    if (!r.meta || !r.meta.changes) continue;
    const modal = p.cost + x, qAll = buys.reduce((a, b) => a + b.qty, 0);
    const avg = buys.reduce((a, b) => a + b.price * b.qty, 0) / Math.max(1e-12, qAll);
    await db.batch([
      simpanKas(db),
      db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'XDIP', 'ROBOT', ?, ?)").bind(now, XDIP.PAIR,
        "robot tambah ke-" + ke + " dari " + XDIP.MAX_ROBOT + " @ " + price(P) + " · " + idr(x) + " · modal " + idr(modal) + " · rata-rata " + price(avg) + " · tidak dijual robot")
    ]);
    try {
      await kirimTelegram(env, "\u{1F7E2} <b>XANT DIP · robot tambah ke-" + ke + " dari " + XDIP.MAX_ROBOT + "</b>\nBeli " + idr(x) + " @ " + price(P) + "\nModal total " + idr(modal) + " · rata-rata " + price(avg) + "\nRobot tidak menjual; jual manual bila mau.");
    } catch (e) {}
  }
}
async function xdipJual(env, b, o = {}) {
  const db = env.DB;
  await ensureSchema(db);
  const id = +b.id;
  const p = await db.prepare("SELECT * FROM xdip_pos WHERE id = ? AND status = 'OPEN'").bind(id).first();
  if (!p) return { ok: false, error: "posisi tidak ditemukan atau sudah dijual" };
  let tk;
  try { tk = o.tickers || (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
  const t = tk[XDIP.PAIR];
  if (!t || !(t.bid > 0)) return { ok: false, error: "harga XANT tidak tersedia, coba lagi" };
  const now = Date.now(), bid = t.bid, hasil = p.qty * bid * (1 - CFG.FEE), pnl = hasil - p.cost;
  const r = await db.prepare("UPDATE xdip_pos SET status = 'CLOSED', qty = 0, proceeds = ?, pnl = ?, pnl_pct = ?, exit_reason = ?, closed_at = ? WHERE id = ? AND status = 'OPEN'")
    .bind(hasil, pnl, pnl / p.cost, "jual manual oleh Anda @ " + price(bid), now, id).run();
  if (r.meta && r.meta.changes === 0) return { ok: false, error: "posisi sudah dijual" };
  await db.batch([
    simpanKas(db),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'XDIP', 'MANUAL', ?, ?)").bind(now, XDIP.PAIR,
      "jual manual XANT @ " + price(bid) + " · hasil " + idr(hasil) + " · " + (pnl >= 0 ? "untung " : "rugi ") + idr(Math.abs(pnl)))
  ]);
  return { ok: true, pair: "XANT", harga: bid, hasil, pnl, pnl_pct: pnl / p.cost };
}
async function xdipState(env) {
  const db = env.DB;
  await ensureSchema(db);
  const cfg = await getCfg(db);
  const view = holdJ(cfg.xdip_view || "null", null);
  const open = (await db.prepare("SELECT * FROM xdip_pos WHERE status = 'OPEN' ORDER BY opened_at DESC").all()).results.map((p) => {
    const buys = xdipBuys(p), q = buys.reduce((a, b) => a + b.qty, 0);
    const avg = q > 0 ? buys.reduce((a, b) => a + b.price * b.qty, 0) / q : 0;
    const bid = view && view.bid ? view.bid : avg;
    const robot = buys.filter((b) => b.by === "ROBOT").length;
    const last = buys.length ? buys[buys.length - 1].price : avg;
    const unreal = p.qty * bid * (1 - CFG.FEE) + (p.proceeds || 0) - p.cost;
    return { ...p, buys, avg, bid, robot, sisa: XDIP.MAX_ROBOT - robot, pemicu: last * (1 - XDIP.TURUN), unreal, rugi_pct: p.cost ? unreal / p.cost : 0 };
  });
  const closed = (await db.prepare("SELECT * FROM xdip_pos WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT 10").all()).results;
  const posValue = open.reduce((a, p) => a + p.qty * p.bid, 0);
  const terpakai = open.reduce((a, p) => a + p.cost, 0);
  return { open, closed, view, posValue, budget: XDIP.BUDGET, terpakai, sisa_budget: Math.max(0, XDIP.BUDGET - terpakai), cfg: XDIP };
}
async function getState(env) {
  const db = env.DB;
  await ensureSchema(db);
  const cfg = await getCfg(db);
  let cycle = null;
  try { cycle = cfg.cycle ? JSON.parse(cfg.cycle) : null; } catch { cycle = null; }
  // statistik sinyal hanya berubah tiap siklus: hitung sekali per siklus, lalu pakai simpanannya
  const cts = cycle ? cycle.ts : 0;
  let sig = holdJ(cfg.sig_cache || "null", null);
  if (sig && cts && sig.cts === cts) sig = sig.v;
  else {
    sig = await signalStats(db);
    if (cts) await cfgStmt(db, "sig_cache", JSON.stringify({ cts, v: sig })).run();
  }
  let ppb = null;
  // PRE-PUMP BUYER dihapus: data lama di tabel ppb_pos dibiarkan, tidak dibaca lagi
  let mtf = null;
  try { mtf = await mtfState(db, cfg); } catch (e) { mtf = { error: e.message }; }
  let bb = null;
  try { bb = await bbState(db, cfg); } catch (e) { bb = { error: e.message }; }
  let saham = null;
  try { saham = await sahamState(db, cfg); } catch (e) { saham = { error: e.message }; }
  let hsaham = null;
  try { hsaham = await hsahamState(db, cfg); } catch (e) { hsaham = { error: e.message }; }
  let macd = null;
  try { macd = await macdState(db, cfg); } catch (e) { macd = { error: e.message }; }
  let ais = null;
  try { ais = await aisState(db, cfg); } catch (e) { ais = { error: e.message }; }
  let paus = null;
  try { paus = await pausState(db, cfg); } catch (e) { paus = { error: e.message }; }
  let buku = null;
  try { buku = await bukuManual(db); } catch (e) { buku = { error: e.message }; }
  let xdip = null;
  try { xdip = await xdipState(env); } catch (e) { xdip = { error: e.message }; }
  let hold = null;
  try { hold = await holdState(env); hold.error = cfg.hold_error || ""; } catch (e) { hold = { error: e.message }; }
  const [stats, open, closed, logs, eq, logCount] = await Promise.all([
    db.prepare("SELECT COUNT(*) AS n, SUM(CASE WHEN pnl > 0 THEN 1 ELSE 0 END) AS wins, SUM(CASE WHEN pnl <= 0 THEN 1 ELSE 0 END) AS losses, COALESCE(SUM(pnl),0) AS pnl FROM trades WHERE status = 'CLOSED'").first(),
    db.prepare("SELECT t.* FROM trades t WHERE status = 'OPEN' ORDER BY opened_at DESC").all(),
    db.prepare("SELECT * FROM trades WHERE status = 'CLOSED' ORDER BY closed_at DESC LIMIT 5").all(),
    db.prepare("SELECT * FROM log ORDER BY id DESC LIMIT 60").all(),
    db.prepare("SELECT ts, equity FROM equity ORDER BY id DESC LIMIT 300").all(),
    db.prepare("SELECT COALESCE((SELECT MAX(id) FROM log) - (SELECT MIN(id) FROM log) + 1, 0) AS n").first()
  ]);
  const cash = await hitungKasMentah(db); // saldo tampil: termasuk cadangan XANT
  const openRows = open.results.map((p) => ({ ...p, bid: (cycle && cycle.bids && cycle.bids[p.pair]) || p.entry }));
  const equity = cash + openRows.reduce((s, p) => s + p.qty * p.bid, 0) + (mtf && mtf.open ? mtf.open.reduce((s, p) => s + p.qty * p.bid, 0) : 0) + (hold && hold.posValue ? hold.posValue : 0) + (xdip && xdip.posValue ? xdip.posValue : 0) + (bb && bb.posValue ? bb.posValue : 0) + (saham && saham.posValue ? saham.posValue : 0) + (macd && macd.posValue ? macd.posValue : 0) + (ais && ais.posValue ? ais.posValue : 0) + (paus && paus.posValue ? paus.posValue : 0) + (hsaham && hsaham.open ? hsaham.open.reduce((s, p) => s + (p.qty || 0) * (p.bid || p.avg || 0), 0) : 0);
  return {
    running: cfg.running === "1",
    started_at: +cfg.started_at * 1e3,
    start_equity: +cfg.start_equity,
    cash,
    equity,
    stats: { trades: stats.n || 0, wins: stats.wins || 0, losses: stats.losses || 0, pnl: stats.pnl || 0 },
    statsAll: await (async () => {
      // semua robot yang satu modal: bot utama + trader 1J/1H/1M + Bollinger + HOLD + saham + MACD (dihitung per tabel, lalu dijumlah)
      const T = ["trades", "mtf_pos", "bb_pos", "hold_pos", "saham_pos", "macd_pos", "ais_pos", "paus_pos", "hsaham_pos"], a = { trades: 0, wins: 0, losses: 0, pnl: 0, open: 0 };
      const r = await db.batch(T.map((x) => db.prepare("SELECT SUM(status = 'CLOSED') AS n, COALESCE(SUM(status = 'CLOSED' AND pnl > 0), 0) AS w, COALESCE(SUM(status = 'CLOSED' AND pnl <= 0), 0) AS l, COALESCE(SUM(CASE WHEN status = 'CLOSED' THEN pnl END), 0) AS p, COALESCE(SUM(status = 'OPEN'), 0) AS o FROM " + x)));
      for (const q of r) { const y = q.results[0] || {}; a.trades += +y.n || 0; a.wins += +y.w || 0; a.losses += +y.l || 0; a.pnl += +y.p || 0; a.open += +y.o || 0; }
      return a;
    })().catch(() => null),
    open: openRows,
    closed: closed.results,
    log: logs.results,
    log_count: logCount.n,
    equity_curve: eq.results.reverse(),
    cycle,
    last_error: cfg.last_error || "",
    kurs_usd: +cfg.kurs_usd > 0 ? +cfg.kurs_usd : null,
    sig,
    hold,
    xdip,
    ppb,
    mtf,
    bb,
    saham,
    hsaham,
    macd,
    ais,
    paus,
    buku,
    seller: holdJ(cfg.seller_view || "null", null),
    btc_hati: holdJ(cfg.btc_hati || "null", null),
    brief: holdJ(cfg.brief || "null", null),
    src_note: cfg.src_note || "",
    eval_brief: cfg.eval_brief || "",
    dokter: holdJ(cfg.dokter || "null", null),
    acc_min: +cfg.acc_min || 0,
    cfg: CFG
  };
}
__name(getState, "getState");
async function resetAccount(env) {
  const db = env.DB;
  const cfg = await getCfg(db);
  const start = +cfg.start_equity || 1e7;
  const now = Date.now();
  await db.batch([
    db.prepare("DELETE FROM trades"),
    db.prepare(MTF_TABLE),
    db.prepare("DELETE FROM mtf_pos"),
    cfgStmt(db, "mtf_view", ""),
    db.prepare(HOLD_TABLE),
    db.prepare("DELETE FROM hold_pos"),
    db.prepare(ANTRE_TABLE),
    db.prepare("DELETE FROM hold_antre"),
    db.prepare(JUAL_TABLE),
    db.prepare("DELETE FROM hold_jual"),
    db.prepare(BB_TABLE),
    db.prepare("DELETE FROM bb_pos"),
    db.prepare(SAHAM_TABLE),
    db.prepare("DELETE FROM saham_pos"),
    db.prepare(HSAHAM_TABLE),
    db.prepare("DELETE FROM hsaham_pos"),
    db.prepare(MACD_TABLE),
    db.prepare("DELETE FROM macd_pos"),
    db.prepare(AIS_TABLE),
    db.prepare("DELETE FROM ais_pos"),
    db.prepare(PAUS_TABLE),
    db.prepare("DELETE FROM paus_pos"),
    db.prepare(XDIP_TABLE),
    db.prepare("DELETE FROM xdip_pos"),
    cfgStmt(db, "paus_view", ""),
    cfgStmt(db, "ais_view", ""),
    cfgStmt(db, "macd_view", ""),
    cfgStmt(db, "saham_view", ""),
    cfgStmt(db, "bb_view", ""),
    cfgStmt(db, "hold_curve", JSON.stringify([{ ts: now, equity: HOLD.START }])),
    db.prepare("DELETE FROM log"),
    db.prepare("DELETE FROM equity"),
    cfgStmt(db, "cash", start),
    cfgStmt(db, "started_at", Math.floor(now / 1e3)),
    cfgStmt(db, "cycle", ""),
    cfgStmt(db, "day_key", ""), // rem harian dihitung ulang dari modal baru
    db.prepare("INSERT INTO equity (ts, equity) VALUES (?, ?)").bind(now, start),
    db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "LOGGER", "RESET", "-", "akun paper direset ke " + idr(start))
  ]);
}
__name(resetAccount, "resetAccount");
// ===================== PERINTAH MANUAL KE AI (akun virtual saja) =====================
// BELI  : beli virtual (pakai manualBuy) + atur aturan opsional (tp, sl, jam, tahan)
// JUAL  : tutup posisi virtual sekarang di harga bid
// ATUR  : ganti aturan posisi terbuka (tp % · sl % · jam · tahan)
// CEK   : lihat posisi terbuka dan aturannya
// Perintah ini TIDAK mengirim order uang asli.
const PERINTAH_HTML = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Perintah AI</title>
<style>body{font-family:system-ui,sans-serif;background:#0b0f14;color:#e8eef5;margin:0;padding:16px;max-width:480px}
h1{font-size:18px}label{display:block;font-size:13px;margin-top:10px;color:#9fb0c0}
input,select{width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #2a3644;background:#121a23;color:#e8eef5;font-size:15px}
button{width:100%;margin-top:14px;padding:12px;border:0;border-radius:8px;background:#19d3c5;color:#04100f;font-size:15px;font-weight:600}
pre{white-space:pre-wrap;background:#121a23;padding:10px;border-radius:8px;font-size:12px;overflow-x:auto}
.mut{color:#9fb0c0;font-size:12px}</style></head><body>
<a href="/" style="display:inline-block;color:#19d3c5;text-decoration:none;font-weight:600;padding:8px 0">&larr; Kembali ke dashboard</a>
<h1>Perintah ke AI</h1>
<p class="mut">Hanya simulasi. Halaman ini tidak mengirim order uang asli.</p>
<label>Aksi</label><select id="aksi"><option value="BELI">BELI</option><option value="JUAL">JUAL sekarang</option><option value="ATUR">ATUR aturan posisi</option><option value="CEK">CEK posisi</option></select>
<label>Koin (mis. BTC)</label><input id="pair" autocomplete="off">
<label>Nominal beli (Rp), kosongkan = otomatis</label><input id="nominal" inputmode="numeric">
<label>Take profit (%), kosongkan = aturan bot</label><input id="tp" inputmode="decimal">
<label>Stop loss (%, maks 10), kosongkan = aturan bot</label><input id="sl" inputmode="decimal">
<label>Batas tahan (jam), kosongkan = 12 jam</label><input id="jam" inputmode="decimal">
<label><input type="checkbox" id="tahan" style="width:auto"> Tahan: jangan jual otomatis (stop loss tetap aktif)</label>
<button id="kirim">Kirim perintah</button>
<pre id="hasil"></pre>
<script>
function g(i){return document.getElementById(i)}
var Q=new URLSearchParams(location.search),A=(Q.get("aksi")||"").toUpperCase();
if(["BELI","JUAL","ATUR","CEK"].indexOf(A)>=0)g("aksi").value=A;
if(Q.get("pair"))g("pair").value=Q.get("pair");
var K="";try{K=localStorage.getItem("ak_key")||""}catch(e){}
if(!K){K=prompt("ADMIN_KEY")||"";try{localStorage.setItem("ak_key",K)}catch(e){}}
g("kirim").onclick=function(){
  var b={aksi:g("aksi").value,pair:g("pair").value,nominal:g("nominal").value,tp:g("tp").value,sl:g("sl").value,jam:g("jam").value,tahan:g("tahan").checked};
  g("hasil").textContent="mengirim...";
  fetch("/api/perintah",{method:"POST",headers:{"x-key":K,"content-type":"application/json"},body:JSON.stringify(b)})
   .then(function(r){return r.json().then(function(j){if(r.status===401){try{localStorage.removeItem("ak_key")}catch(e){}}return j})})
   .then(function(j){g("hasil").textContent=JSON.stringify(j,null,2)})
   .catch(function(e){g("hasil").textContent="Galat: "+e.message});
};
</script></body></html>`;
async function perintahAksi(env, b) {
  const db = env.DB;
  await ensureSchema(db);
  const aksiCmd = String(b.aksi || "").toUpperCase();
  const cfg = await getCfg(db);
  let ovAll = {};
  try { ovAll = JSON.parse(cfg.override || "{}") || {}; } catch (e) {}
  const now = Date.now();
  const angka = (v) => { const q = parseFloat(String(v ?? "").replace(",", ".")); return isFinite(q) && q > 0 ? q : null; };
  const aturIsi = (x) => {
    const o = {};
    if (angka(x.tp) != null) o.tp = angka(x.tp);
    if (angka(x.sl) != null) o.sl = Math.min(angka(x.sl), 10);
    if (angka(x.jam) != null) o.jam = angka(x.jam);
    if (x.tahan === true || x.tahan === "1") o.tahan = true;
    return o;
  };
  if (aksiCmd === "CEK") {
    const open = (await db.prepare("SELECT pair, opened_at FROM trades WHERE status = 'OPEN'").all()).results;
    return { ok: true, posisi: open.map((p) => ({ pair: p.pair, aturan: ovAll[p.pair] || {}, umur_jam: +((now - p.opened_at) / 36e5).toFixed(1) })) };
  }
  let pair = String(b.pair || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "").replace(/idr$/, "");
  if (!pair) return { ok: false, error: "isi nama koin, mis. BTC" };
  pair += "_idr";
  const posOf = async () => (await db.prepare("SELECT * FROM trades WHERE status = 'OPEN' AND pair = ?").bind(pair).all()).results[0];
  if (aksiCmd === "BELI") {
    const r = await manualBuy(env, { pair, nominal: b.nominal });
    if (!r.ok || r.saham) return r;
    const o = aturIsi(b);
    delete ovAll[pair];
    if (Object.keys(o).length) ovAll[pair] = o;
    await cfgStmt(db, "override", JSON.stringify(ovAll)).run();
    return r.peringatan ? { ok: true, peringatan: r.peringatan, aturan: o } : { ok: true, aturan: o };
  }
  if (aksiCmd === "ATUR") {
    if (!(await posOf())) return { ok: false, error: sym(pair) + " tidak punya posisi terbuka" };
    const o = aturIsi(b);
    if (Object.keys(o).length) ovAll[pair] = o; else delete ovAll[pair];
    await cfgStmt(db, "override", JSON.stringify(ovAll)).run();
    return { ok: true, aturan: o };
  }
  if (aksiCmd === "JUAL") {
    const p = await posOf();
    if (!p) return { ok: false, error: sym(pair) + " tidak punya posisi terbuka" };
    let tk;
    try { tk = (await fetchTickers(db)).tickers; } catch (e) { return { ok: false, error: "gagal ambil harga: " + e.message }; }
    const t = tk[pair];
    if (!t) return { ok: false, error: sym(pair) + " tidak ditemukan di sumber harga" };
    const bid = t.bid;
    const sisa = p.qty * bid * (1 - CFG.FEE);
    const proceeds = (p.part_proceeds || 0) + sisa;
    const pnl = proceeds - p.cost;
    delete ovAll[pair];
    await db.batch([
      db.prepare("UPDATE trades SET status = 'CLOSED', exit = ?, proceeds = ?, pnl = ?, pnl_pct = ?, peak = ?, exit_reason = ?, closed_at = ? WHERE id = ?")
        .bind(bid, proceeds, pnl, pnl / p.cost, Math.max(p.peak || p.entry, bid), "dijual manual oleh Anda", now, p.id),
      simpanKas(db),
      cfgStmt(db, "override", JSON.stringify(ovAll)),
      db.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "YOU", "EXIT", pair, `dijual manual oleh Anda @ ${price(bid)} · PnL ${pnl >= 0 ? "+" : ""}${idr(pnl)}`)
    ]);
    return { ok: true, pnl };
  }
  return { ok: false, error: "aksi tidak dikenal: pakai BELI, JUAL, ATUR, atau CEK" };
}
__name(perintahAksi, "perintahAksi");
function authed(request, env) {
  const u = new URL(request.url);
  const k = u.searchParams.get("key") || request.headers.get("x-key");
  return Boolean(env.ADMIN_KEY) && k === env.ADMIN_KEY;
}
__name(authed, "authed");
// ===================== GRAFIK HARGA (diketuk dari watchlist) =====================
// Kripto: candle OKX (cadangan Gate) dalam USDT, dikonversi ke Rupiah. Saham: candle Yahoo.
var GRAFIK_TF = {
  "15m": { okx: "15m", gate: "15m", kc: "15min", yRange: "1mo", yInt: "15m", agg: 1 },
  "1J": { okx: "1H", gate: "1h", kc: "1hour", yRange: "3mo", yInt: "60m", agg: 1 },
  "4J": { okx: "4H", gate: "4h", kc: "4hour", yRange: "1y", yInt: "60m", agg: 4 },
  "1H": { okx: "1Dutc", gate: "1d", kc: "1day", yRange: "2y", yInt: "1d", agg: 1 }
};
function grafikGabung(rows, n) {
  if (n <= 1) return rows;
  const out = [];
  for (let i = 0; i < rows.length; i += n) {
    const g = rows.slice(i, i + n);
    out.push({ t: g[0].t, o: g[0].o, h: Math.max(...g.map((k) => k.h)), l: Math.min(...g.map((k) => k.l)), c: g[g.length - 1].c, v: g.reduce((a, k) => a + k.v, 0) });
  }
  return out;
}
// ===================== SINYAL KOMBINASI: KDJ + BOLL + RSI + MACD =====================
// Tiap indikator diberi nilai -2..+2, dijumlah jadi skor -8..+8:
//   >= +5 KUAT BELI · +2..+4 BELI · -1..+1 TAHAN · -4..-2 JUAL · <= -5 KUAT JUAL
// Jenuh beli / jenuh jual dicatat terpisah (RSI > 70 / < 30, J > 100 / < 0, harga di luar band).
// skor -11..+11 (KDJ, BOLL, RSI, MACD, EMA masing-masing ±2, Fibonacci ±1)
var KOMB_LABEL = [[6, "KUAT BELI"], [3, "BELI"], [-2, "TAHAN"], [-5, "JUAL"], [-99, "KUAT JUAL"]];
function kombEma(v, n) { const a = 2 / (n + 1), out = []; v.forEach((x, i) => out.push(i ? a * x + (1 - a) * out[i - 1] : x)); return out; }
function kombinasi(rows) {
  const n = rows.length;
  if (n < 35) return null;
  const C = rows.map((k) => k.c), Hh = rows.map((k) => k.h), Lw = rows.map((k) => k.l), z = n - 1;
  // KDJ (9,3,3)
  let K = 50, D = 50; const KK = [], DD = [];
  for (let i = 0; i < n; i++) {
    const lo = Math.min(...Lw.slice(Math.max(0, i - 8), i + 1)), hi = Math.max(...Hh.slice(Math.max(0, i - 8), i + 1));
    const rsv = hi > lo ? (C[i] - lo) / (hi - lo) * 100 : 50;
    K = K * 2 / 3 + rsv / 3; D = D * 2 / 3 + K / 3; KK.push(K); DD.push(D);
  }
  const k = KK[z], d = DD[z], j = 3 * k - 2 * d, naikKD = KK[z - 1] <= DD[z - 1] && k > d, turunKD = KK[z - 1] >= DD[z - 1] && k < d;
  // Konfirmasi: area jenuh baru dihitung kuat kalau arah sudah berbalik (hindari "menangkap pisau jatuh")
  let sK, tK;
  if (k < 20 || j < 0) { if (k > d + 1) { sK = 2; tK = naikKD ? "golden cross di area jenuh jual" : "jenuh jual dan K mulai naik"; } else { sK = 0; tK = "jenuh jual tapi masih turun, tunggu K memotong D"; } }
  else if (k > 80 || j > 100) { if (k < d - 1) { sK = -2; tK = turunKD ? "death cross di area jenuh beli" : "jenuh beli dan K mulai turun"; } else { sK = 0; tK = "jenuh beli tapi tren masih kuat"; } }
  else if (k > d) { sK = 1; tK = naikKD ? "K memotong D ke atas" : "K di atas D (naik)"; }
  else { sK = -1; tK = turunKD ? "K memotong D ke bawah" : "K di bawah D (turun)"; }
  // BOLL (20,2)
  const g = C.slice(-20), m = g.reduce((a, b) => a + b, 0) / 20, sd = Math.sqrt(g.reduce((a, b) => a + (b - m) * (b - m), 0) / 20);
  const up = m + 2 * sd, lo = m - 2 * sd, pb = up > lo ? (C[z] - lo) / (up - lo) : 0.5, lebar = m ? (up - lo) / m : 0;
  let sB, tB;
  const naikC = C[z] > C[z - 1], turunC = C[z] < C[z - 1];
  if (pb <= 0.05) { if (naikC && k > d + 1) { sB = 2; tB = "memantul dari band bawah"; } else { sB = 0; tB = "di band bawah tapi belum memantul"; } }
  else if (pb >= 0.95) { if (turunC && k < d - 1) { sB = -2; tB = "berbalik turun dari band atas"; } else { sB = 0; tB = "menempel band atas, tren masih kuat"; } }
  else if (pb < 0.4) { sB = 1; tB = "di bawah garis tengah, dekat band bawah"; }
  else if (pb > 0.6) { sB = -1; tB = "di atas garis tengah, dekat band atas"; }
  else { sB = 0; tB = "di sekitar garis tengah"; }
  if (lebar < 0.04) tB += " · band menyempit (siap bergerak besar)";
  // RSI (14) Wilder
  let ag = 0, al = 0; const RR = [];
  for (let i = 1; i < n; i++) {
    const ch = C[i] - C[i - 1], gn = Math.max(ch, 0), ls = Math.max(-ch, 0);
    if (i <= 14) { ag += gn / 14; al += ls / 14; } else { ag = (ag * 13 + gn) / 14; al = (al * 13 + ls) / 14; }
    RR.push(al === 0 ? 100 : 100 - 100 / (1 + ag / al));
  }
  const rsi = RR[RR.length - 1], rsiNaik = rsi > RR[RR.length - 4];
  let sR, tR;
  if (rsi < 30) { if (rsiNaik) { sR = 2; tR = "di bawah 30 dan mulai naik"; } else { sR = 0; tR = "di bawah 30 (jenuh jual) tapi masih turun"; } }
  else if (rsi > 70) { if (!rsiNaik) { sR = -2; tR = "di atas 70 dan mulai turun"; } else { sR = 0; tR = "di atas 70 (jenuh beli) tapi masih naik"; } }
  else if (rsiNaik) { sR = 1; tR = rsi >= 50 ? "di atas 50 dan naik (kuat)" : "naik dari area lemah"; }
  else { sR = -1; tR = rsi < 50 ? "di bawah 50 dan turun (lemah)" : "turun dari area kuat"; }
  // MACD (12,26,9)
  const e12 = kombEma(C, 12), e26 = kombEma(C, 26), DIF = C.map((_, i) => e12[i] - e26[i]), DEA = kombEma(DIF, 9), HI = DIF.map((x, i) => x - DEA[i]);
  const hist = HI[z], cross = [1, 2, 3].map((b) => Math.sign(HI[z - b + 1]) !== Math.sign(HI[z - b]) ? Math.sign(HI[z - b + 1]) : 0).find((x) => x) || 0;
  let sM, tM;
  if (cross > 0) { sM = 2; tM = "golden cross baru (DIF memotong DEA ke atas)"; }
  else if (cross < 0) { sM = -2; tM = "death cross baru (DIF memotong DEA ke bawah)"; }
  else if (hist > 0) { const bsr = hist > HI[z - 1]; sM = bsr ? (DIF[z] > 0 ? 2 : 1) : 1; tM = bsr ? "histogram positif dan membesar" + (DIF[z] > 0 ? "" : " (masih di bawah garis nol)") : "histogram positif tapi mengecil"; }
  else { const bsr = hist < HI[z - 1]; sM = bsr ? (DIF[z] < 0 ? -2 : -1) : -1; tM = bsr ? "histogram negatif dan membesar" + (DIF[z] < 0 ? "" : " (masih di atas garis nol)") : "histogram negatif tapi mengecil"; }
  // Filter tren EMA50: sinyal KUAT tidak boleh melawan tren besar
  const e50 = kombEma(C, 50);
  // EMA 50/200: golden cross / death cross & struktur tren (EMA200 butuh >= 200 candle; kalau kurang pakai EMA20/50)
  const ada200 = n >= 200, eL = ada200 ? kombEma(C, 200) : kombEma(C, 50), eS = ada200 ? e50 : kombEma(C, 20), nmS = ada200 ? "EMA50" : "EMA20", nmL = ada200 ? "EMA200" : "EMA50", mx = ada200 ? 2 : 1;
  let gc = 0, gcLalu = null;
  for (let b = 0; b < Math.min(10, n - 2); b++) { const a1 = eS[z - b] - eL[z - b], a0 = eS[z - b - 1] - eL[z - b - 1]; if (a1 > 0 && a0 <= 0) { gc = 1; gcLalu = b; break; } if (a1 < 0 && a0 >= 0) { gc = -1; gcLalu = b; break; } }
  let sE, tE;
  if (gc > 0) { sE = mx; tE = "GOLDEN CROSS " + nmS + "/" + nmL + (gcLalu ? " " + gcLalu + " candle lalu" : " baru terjadi"); }
  else if (gc < 0) { sE = -mx; tE = "DEATH CROSS " + nmS + "/" + nmL + (gcLalu ? " " + gcLalu + " candle lalu" : " baru terjadi"); }
  else if (eS[z] > eL[z]) { if (C[z] > eS[z]) { sE = mx; tE = "harga > " + nmS + " > " + nmL + " (tren naik)"; } else { sE = 0; tE = nmS + " > " + nmL + " tapi harga koreksi di bawah " + nmS; } }
  else { if (C[z] < eS[z]) { sE = -mx; tE = "harga < " + nmS + " < " + nmL + " (tren turun)"; } else { sE = 0; tE = nmS + " < " + nmL + " tapi harga mencoba naik di atas " + nmS; } }
  if (!ada200) tE += " · EMA200 belum cukup data";
  const tren = ada200 ? (eS[z] > eL[z] && C[z] > eS[z] ? "NAIK" : eS[z] < eL[z] && C[z] < eS[z] ? "TURUN" : "DATAR")
    : (C[z] > e50[z] && e50[z] > e50[z - 5] ? "NAIK" : C[z] < e50[z] && e50[z] < e50[z - 5] ? "TURUN" : "DATAR");
  // Fibonacci retracement dari ayunan 100 candle terakhir
  const w0 = Math.max(0, n - 100); let iH = w0, iL = w0;
  for (let i = w0; i < n; i++) { if (Hh[i] > Hh[iH]) iH = i; if (Lw[i] < Lw[iL]) iL = i; }
  const fH = Hh[iH], fL = Lw[iL], naikF = iL < iH, rng = fH - fL, RAS = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
  const fibLv = RAS.map((q) => [q, naikF ? fH - rng * q : fL + rng * q]);
  let sF = 0, tF = "harga tidak di zona Fibonacci penting";
  if (rng > 0) {
    const ret = naikF ? (fH - C[z]) / rng : (C[z] - fL) / rng;
    if (ret >= 0.37 && ret <= 0.63) {
      if (naikF && C[z] > C[z - 1]) { sF = 1; tF = "memantul di zona Fib 38,2–61,8% setelah naik"; }
      else if (!naikF && C[z] < C[z - 1]) { sF = -1; tF = "tertahan di zona Fib 38,2–61,8% setelah turun"; }
      else tF = "di zona Fib 38,2–61,8%, tunggu arah";
    } else if (ret > 0.786 && ret <= 1.02) { sF = naikF ? -1 : 1; tF = naikF ? "turun melewati Fib 78,6%, pantulan gagal" : "naik melewati Fib 78,6%, penurunan tertahan"; }
    else if (ret < 0.236) tF = naikF ? "dekat puncak ayunan (Fib 0–23,6%)" : "dekat dasar ayunan (Fib 0–23,6%)";
  }
  const skor = sK + sB + sR + sM + sE + sF;
  let label = KOMB_LABEL.find(([b]) => skor >= b)[1], catatan = "";
  if (tren === "TURUN" && label === "KUAT BELI") { label = "BELI"; catatan = "Skor kuat beli, tapi tren besar masih TURUN (" + nmS + " di bawah " + nmL + "): diturunkan jadi BELI, rawan pantulan sesaat."; }
  if (tren === "NAIK" && label === "KUAT JUAL") { label = "JUAL"; catatan = "Skor kuat jual, tapi tren besar masih NAIK (" + nmS + " di atas " + nmL + "): diturunkan jadi JUAL, bisa hanya koreksi."; }
  const jb = [rsi > 70 && "RSI", (k > 80 || j > 100) && "KDJ", pb >= 0.95 && "BOLL"].filter(Boolean), jj = [rsi < 30 && "RSI", (k < 20 || j < 0) && "KDJ", pb <= 0.05 && "BOLL"].filter(Boolean);
  const jenuh = jb.length >= 2 ? "JENUH BELI" : jj.length >= 2 ? "JENUH JUAL" : jb.length ? "MULAI JENUH BELI" : jj.length ? "MULAI JENUH JUAL" : "";
  const r = (x) => +x.toFixed(2);
  return { skor, label, tren, catatan, jenuh, jenuhOleh: jb.length ? jb : jj, harga: C[z], t: rows[z].t, maks: 11,
    ema: { s: sE, t: tE, cross: gc, lalu: gcLalu, ada200, pendek: eS[z], panjang: eL[z], nmS, nmL },
    fib: { s: sF, t: tF, naik: naikF, hi: fH, lo: fL, lv: fibLv, tH: rows[iH].t, tL: rows[iL].t },
    kdj: { k: r(k), d: r(d), j: r(j), s: sK, t: tK }, boll: { atas: up, tengah: m, bawah: lo, pb: r(pb * 100), lebar: r(lebar * 100), s: sB, t: tB },
    rsi: { v: r(rsi), s: sR, t: tR }, macd: { dif: DIF[z], dea: DEA[z], hist, s: sM, t: tM } };
}
// Laporan: daftar koin / saham dengan sinyal kombinasi (dipakai kartu Laporan Sinyal Kombinasi)
var KOMB_DAFTAR = {
  KRIPTO: ["BTC", "ETH", "SOL", "BNB", "XRP", "DOGE", "ADA", "TRX", "LTC", "PEPE", "POL", "VET", "SUI", "LINK", "AVAX", "DOT", "NEAR", "UNI", "TON", "HYPE"],
  US: SAHAM.US.slice(0, 20), ID: SAHAM.ID.slice(0, 20)
};
async function kombLaporan(env, url) {
  const pasar = ["KRIPTO", "US", "ID"].includes(url.searchParams.get("pasar")) ? url.searchParams.get("pasar") : "KRIPTO";
  const tf = GRAFIK_TF[url.searchParams.get("tf")] ? url.searchParams.get("tf") : pasar === "KRIPTO" ? "4J" : "1H";
  let daftar = KOMB_DAFTAR[pasar].slice();
  if (pasar === "KRIPTO") {
    try { const h = (await env.DB.prepare("SELECT DISTINCT pair FROM hold_pos WHERE status = 'OPEN'").all()).results || []; for (const x of h) { const kd = String(x.pair).replace(/_idr$/, "").toUpperCase(); if (!daftar.includes(kd)) daftar.push(kd); } } catch (e) {}
    daftar = daftar.slice(0, 32);
  }
  // dipecah per 8 kode (parameter b) supaya tiap permintaan jauh di bawah batas 50 sub-permintaan Cloudflare
  const UK = 8, jml = Math.ceil(daftar.length / UK), b = Math.max(0, Math.min(jml - 1, +url.searchParams.get("b") || 0));
  daftar = daftar.slice(b * UK, b * UK + UK);
  // kurs diambil SEKALI untuk semua koin (batas jumlah permintaan per proses Cloudflare)
  let kurs = 0;
  if (pasar !== "ID") { try { kurs = await ambilKurs(env.DB); } catch (e) {} }
  const hasil = [], gagal = [];
  for (let i = 0; i < daftar.length; i += 4) {
    await Promise.all(daftar.slice(i, i + 4).map(async (kode) => {
      try {
        const g = await grafikHarga(env, new URL("https://x/api/grafik?kode=" + encodeURIComponent(kode) + "&pasar=" + pasar + "&tf=" + tf), { kurs });
        if (!g.ok || !g.komb) { gagal.push(kode); return; }
        const kali = g.usd && pasar === "KRIPTO" ? g.kurs || 0 : 1;
        hasil.push({ kode, skor: g.komb.skor, label: g.komb.label, tren: g.komb.tren, cross: g.komb.ema ? g.komb.ema.cross : 0, jenuh: g.komb.jenuh, rsi: g.komb.rsi.v, j: g.komb.kdj.j, pb: g.komb.boll.pb, macd: g.komb.macd.s, harga: g.komb.harga * kali, usd: pasar === "US" });
      } catch (e) { gagal.push(kode); }
    }));
  }
  hasil.sort((a, b) => b.skor - a.skor);
  return { ok: true, pasar, tf, ts: Date.now(), b, jml, n: hasil.length, gagal, d: hasil };
}
// ===================== ANALISA 1 MINGGU · 2 MINGGU · 1 BULAN (otomatis, setiap grafik) =====================
// Dasar: candle harian (tren besar, EMA50/200, Bollinger, Fibonacci, volatilitas) + candle 4 jam (momentum jangka pendek).
// ===================== BLOCKCHAIN (hanya membaca, tanpa private key) =====================
// BTC: mempool.space (jaringan, biaya, alamat) + blockchain.info (transaksi besar yang sedang lewat / paus)
// ETH: node publik (gas, blok, saldo alamat). Tidak ada kunci dompet yang disimpan; tidak bisa memindahkan dana.
var CHAIN_H = { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } };
var ETH_RPC = ["https://ethereum-rpc.publicnode.com", "https://eth.llamarpc.com"];
async function ethRpc(method, params) {
  for (const u of ETH_RPC) {
    try {
      const r = await fetch(u, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) });
      if (!r.ok) continue;
      const j = await r.json();
      if (j && j.result != null) return j.result;
    } catch (e) {}
  }
  return null;
}
function jenisAlamat(a) {
  a = String(a || "").trim();
  if (/^0x[0-9a-fA-F]{40}$/.test(a)) return "ETH";
  if (/^(bc1[02-9ac-hj-np-z]{11,87}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/.test(a)) return "BTC";
  return null;
}
async function saldoAlamat(a) {
  const j = jenisAlamat(a);
  if (j === "BTC") {
    const r = await fetch("https://mempool.space/api/address/" + a, CHAIN_H);
    if (!r.ok) throw new Error("mempool.space " + r.status);
    const x = await r.json(), c = x.chain_stats || {}, m = x.mempool_stats || {};
    return { jenis: "BTC", saldo: ((c.funded_txo_sum || 0) - (c.spent_txo_sum || 0)) / 1e8, pending: ((m.funded_txo_sum || 0) - (m.spent_txo_sum || 0)) / 1e8, tx: (c.tx_count || 0) + (m.tx_count || 0) };
  }
  if (j === "ETH") {
    const [b, n] = await Promise.all([ethRpc("eth_getBalance", [a, "latest"]), ethRpc("eth_getTransactionCount", [a, "latest"])]);
    if (b == null) throw new Error("node ETH tidak menjawab");
    return { jenis: "ETH", saldo: Number(BigInt(b)) / 1e18, pending: 0, tx: n != null ? parseInt(n, 16) : null };
  }
  throw new Error("alamat tidak dikenali");
}
async function chainData(env, url) {
  const db = env.DB, out = { ok: true, ts: Date.now(), btc: {}, eth: {}, paus: [], dompet: [], catatan: [] };
  const tanpaPaus = url && url.searchParams.get("tanpaPaus");
  let kurs = 0, pxBtc = 0, pxEth = 0;
  try { kurs = await ambilKurs(db); } catch (e) {}
  const kerja = [
    (async () => { try { const r = await fetch("https://mempool.space/api/v1/fees/recommended", CHAIN_H); if (r.ok) out.btc.fee = await r.json(); } catch (e) {} })(),
    (async () => { try { const r = await fetch("https://mempool.space/api/mempool", CHAIN_H); if (r.ok) { const m = await r.json(); out.btc.mempool = { n: m.count, vMB: +(m.vsize / 1e6).toFixed(1) }; } } catch (e) {} })(),
    (async () => { try { const r = await fetch("https://mempool.space/api/blocks/tip/height", CHAIN_H); if (r.ok) out.btc.blok = +(await r.text()); } catch (e) {} })(),
    (async () => { try { const r = await fetch("https://mempool.space/api/v1/difficulty-adjustment", CHAIN_H); if (r.ok) { const d = await r.json(); out.btc.diff = { ubah: +(+d.difficultyChange).toFixed(2), sisa: d.remainingBlocks, tgl: d.estimatedRetargetDate, progres: +(+d.progressPercent).toFixed(1) }; } } catch (e) {} })(),
    (async () => { try { const [g, b] = await Promise.all([ethRpc("eth_gasPrice", []), ethRpc("eth_blockNumber", [])]); if (g) out.eth.gasGwei = +(parseInt(g, 16) / 1e9).toFixed(2); if (b) out.eth.blok = parseInt(b, 16); } catch (e) {} })(),
    (async () => { try { const r = await fetch("https://www.okx.com/api/v5/market/ticker?instId=BTC-USDT", CHAIN_H); if (r.ok) pxBtc = +((await r.json()).data || [{}])[0].last || 0; } catch (e) {} })(),
    (async () => { try { const r = await fetch("https://www.okx.com/api/v5/market/ticker?instId=ETH-USDT", CHAIN_H); if (r.ok) pxEth = +((await r.json()).data || [{}])[0].last || 0; } catch (e) {} })(),
    (async () => { try { const r = await fetch("https://mempool.space/api/blocks/tip/hash", CHAIN_H); if (r.ok) out.btc.hash = (await r.text()).trim(); } catch (e) {} })()
  ];
  await Promise.all(kerja);
  // harga cadangan dari Gate bila OKX sedang membatasi
  for (const [k, set] of [["BTC", (v) => (pxBtc = v)], ["ETH", (v) => (pxEth = v)]]) {
    if ((k === "BTC" ? pxBtc : pxEth) > 0) continue;
    try { const r = await fetch("https://api.gateio.ws/api/v4/spot/tickers?currency_pair=" + k + "_USDT", CHAIN_H); if (r.ok) set(+((await r.json())[0] || {}).last || 0); } catch (e) {}
  }
  out.kurs = kurs; out.btc.harga = pxBtc; out.eth.harga = pxEth;
  // PAUS: transaksi >= 50 BTC di blok terbaru (sekali per blok baru), disimpan 24 jam
  let ps = { d: [] };
  try { ps = tanpaPaus ? ps : (await pausPerbarui(env, out.btc.hash, out.btc.blok)).ps; } catch (e) { out.catatan.push("paus: " + e.message); }
  out.paus = (ps.d || []).slice(0, 12); out.pausDicek = ps.cek || 0;
  try { const x = await env.DB.prepare("SELECT v FROM config WHERE k = 'paus_eth'").first(); const pe = x ? JSON.parse(x.v) : null; out.pausEth = pe ? (pe.d || []).slice(0, 10) : []; out.pausEthCek = pe ? pe.cek || 0 : 0; } catch (e) { out.pausEth = []; }
  // dompet milik Anda (alamat publik, disimpan di config)
  let daftar = [];
  try { const x = await db.prepare("SELECT v FROM config WHERE k = 'dompet_pantau'").first(); daftar = x ? JSON.parse(x.v) || [] : []; } catch (e) {}
  out.dompet = await Promise.all(daftar.slice(0, 8).map(async (d) => {
    try { const s = await saldoAlamat(d.alamat); const px = s.jenis === "BTC" ? pxBtc : pxEth; return { ...d, ...s, nilai: px && kurs ? s.saldo * px * kurs : null }; }
    catch (e) { return { ...d, jenis: jenisAlamat(d.alamat), error: e.message }; }
  }));
  return out;
}
async function dompetUbah(env, b) {
  const db = env.DB;
  let daftar = [];
  try { const x = await db.prepare("SELECT v FROM config WHERE k = 'dompet_pantau'").first(); daftar = x ? JSON.parse(x.v) || [] : []; } catch (e) {}
  const alamat = String(b.alamat || "").trim();
  if (b.hapus) { daftar = daftar.filter((d) => d.alamat !== alamat); }
  else {
    if (!jenisAlamat(alamat)) return { ok: false, error: "alamat tidak dikenali. Masukkan alamat PUBLIK BTC (bc1…, 1…, 3…) atau ETH (0x…, 42 karakter). JANGAN masukkan seed phrase / private key." };
    if (daftar.some((d) => d.alamat === alamat)) return { ok: false, error: "alamat sudah dipantau" };
    if (daftar.length >= 8) return { ok: false, error: "maksimal 8 alamat" };
    try { await saldoAlamat(alamat); } catch (e) { return { ok: false, error: "alamat belum bisa dibaca: " + e.message }; }
    daftar.push({ alamat, nama: String(b.nama || "").slice(0, 30) || jenisAlamat(alamat) + " " + alamat.slice(0, 6) + "…" + alamat.slice(-4), ts: Date.now() });
  }
  await cfgStmt(db, "dompet_pantau", JSON.stringify(daftar)).run();
  return { ok: true, n: daftar.length };
}
// ===================== Ω OMEGA MASTER BRAIN: keputusan gabungan, rapor akurasi, notifikasi =====================
// Ω = 0,6 × skor kombinasi 4 jam + 0,6 × skor kombinasi harian (masing-masing -11..+11) + konteks pasar:
//   kripto selain BTC: tren BTC harian NAIK +1 / TURUN -1 · Fear & Greed <= 20 (takut ekstrem) +1 bila harian tidak negatif · >= 80 (euforia) -1
//   >= +6 KUAT BELI · +3..+5 BELI · -2..+2 TAHAN · -5..-3 JUAL · <= -6 KUAT JUAL
// Keyakinan TINGGI bila 4 jam & harian searah dan masing-masing |skor| >= 3.
var OMEGA_TABLE = "CREATE TABLE IF NOT EXISTS omega_cache (pasar TEXT, kode TEXT, data TEXT, ts INTEGER, PRIMARY KEY (pasar, kode))";
var OMEGA_SIG_TABLE = "CREATE TABLE IF NOT EXISTS omega_sinyal (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, pasar TEXT, kode TEXT, label TEXT, skor REAL, harga REAL, r1 REAL, r7 REAL, r30 REAL, selesai INTEGER DEFAULT 0)";
// skor desimal: TAHAN -2,9..+2,9 · JUAL -3..-5,9 · KUAT JUAL <= -6 (simetris dengan BELI / KUAT BELI)
var OMEGA_LABEL = [[6, "KUAT BELI"], [3, "BELI"], [-2.95, "TAHAN"], [-5.95, "JUAL"], [-99, "KUAT JUAL"]];
async function omegaSchema(db) { await db.batch([db.prepare(OMEGA_TABLE), db.prepare(OMEGA_SIG_TABLE)]); }
// REZIM PASAR (Market Regime) dari candle harian: BULL / BEAR / SIDEWAYS / KRISIS
// KRISIS: jatuh >= 15% dalam 7 hari, atau turun >= 35% dari puncak 90 hari sambil -15% sebulan, atau volatilitas 2x normal sambil -8% seminggu
// (ambang saham setengahnya). BULL: harga & EMA50 di atas EMA200 (EMA100 bila data < 200) dan sebulan tidak jatuh. BEAR: kebalikannya.
function rezimPasar(c, pasar) {
  if (!c || c.length < 60) return null;
  const C = c.map((k) => k[4]), n = C.length, z = n - 1, px = C[z], sk = pasar === "KRIPTO" ? 1 : 0.5;
  const ema = (p) => { const a = 2 / (p + 1); let e = C[0]; for (const x of C) e = x * a + e * (1 - a); return e; };
  const e50 = ema(50), pL = n >= 200 ? 200 : 100, eL = ema(pL);
  const ret = (d) => px / C[Math.max(0, z - d)] - 1, r7 = ret(7), r30 = ret(30);
  const hi90 = Math.max(...C.slice(-90)), dd = px / hi90 - 1;
  const sdev = (a) => { const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.sqrt(a.reduce((x, y) => x + (y - m) * (y - m), 0) / a.length); };
  const lr = []; for (let i = 1; i < n; i++) lr.push(Math.log(C[i] / C[i - 1]));
  const v20 = sdev(lr.slice(-20)), vL = sdev(lr.slice(-120, -20).length > 20 ? lr.slice(-120, -20) : lr);
  let r, t;
  if (r7 <= -0.15 * sk || (dd <= -0.35 * sk && r30 <= -0.15 * sk) || (v20 > 2 * vL && r7 <= -0.08 * sk)) { r = "KRISIS"; t = "jatuh tajam: " + (r7 * 100).toFixed(1) + "% seminggu, " + (dd * 100).toFixed(1) + "% dari puncak 90 hari"; }
  else if (px > eL && e50 > eL && r30 > -0.05 * sk) { r = "BULL"; t = "harga & EMA50 di atas EMA" + pL + ", sebulan " + (r30 * 100).toFixed(1) + "%"; }
  else if (px < eL && e50 < eL && r30 < 0.05 * sk) { r = "BEAR"; t = "harga & EMA50 di bawah EMA" + pL + ", sebulan " + (r30 * 100).toFixed(1) + "%"; }
  else { r = "SIDEWAYS"; t = "belum ada arah besar yang jelas, sebulan " + (r30 * 100).toFixed(1) + "%"; }
  return { r, t, r7: +r7.toFixed(4), r30: +r30.toFixed(4), dd: +dd.toFixed(4), vol: +(v20 * 100).toFixed(2), volX: vL > 0 ? +(v20 / vL).toFixed(2) : null };
}
function omegaHitung(kD, kH, ctx, pasar, kode, rez) {
  if (!kD && !kH) return null;
  const sD = kD ? kD.skor : 0, sH = kH ? kH.skor : 0, bagian = [];
  let adj = 0;
  if (pasar === "KRIPTO" && kode !== "BTC" && ctx && ctx.btcTren) {
    const a = ctx.btcTren === "NAIK" ? 1 : ctx.btcTren === "TURUN" ? -1 : 0;
    if (a) { adj += a; bagian.push(["BTC harian " + ctx.btcTren.toLowerCase(), a]); }
  }
  if (pasar === "KRIPTO" && ctx && ctx.fng != null) {
    if (ctx.fng <= 20 && sD >= 0) { adj += 1; bagian.push(["Fear & Greed " + ctx.fng + " (takut ekstrem, peluang)", 1]); }
    else if (ctx.fng >= 80) { adj -= 1; bagian.push(["Fear & Greed " + ctx.fng + " (euforia, rawan)", -1]); }
  }
  const skor = Math.round((0.6 * sH + 0.6 * sD + adj) * 10) / 10;
  let label = OMEGA_LABEL.find(([b]) => skor >= b)[1], catatan = "";
  // pengaman: KUAT tidak diberikan kalau tren harian berlawanan
  if (label === "KUAT BELI" && kD && kD.tren === "TURUN") label = "BELI";
  if (label === "KUAT JUAL" && kD && kD.tren === "NAIK") label = "JUAL";
  // pengaman rezim: saat KRISIS (koin ini, atau BTC untuk semua kripto) tidak ada keputusan BELI
  const btcKrisis = pasar === "KRIPTO" && kode !== "BTC" && ctx && ctx.btcRezim === "KRISIS";
  if (/BELI/.test(label) && ((rez && rez.r === "KRISIS") || btcKrisis)) { label = "TAHAN"; catatan = "Sinyal beli ditahan: " + (btcKrisis ? "pasar kripto (BTC)" : kode) + " sedang KRISIS."; }
  else if (label === "KUAT BELI" && rez && rez.r === "BEAR") { label = "BELI"; catatan = "Diturunkan dari KUAT BELI karena rezim BEAR."; }
  const searah = kD && kH && Math.sign(sD) === Math.sign(sH) && Math.abs(sD) >= 3 && Math.abs(sH) >= 3;
  const lawan = kD && kH && Math.sign(sD) * Math.sign(sH) < 0;
  const yakin = searah ? "TINGGI" : lawan ? "RENDAH" : "SEDANG";
  // DEBAT AI BULL vs AI BEAR: setiap indikator 4 jam & harian jadi argumen salah satu pihak
  const bull = [], bear = [];
  const IND = [["kdj", "KDJ"], ["boll", "BOLL"], ["rsi", "RSI"], ["macd", "MACD"], ["ema", "EMA"], ["fib", "FIB"]];
  for (const [k, nm, w] of [[kH, "4j", 0.6], [kD, "harian", 0.6]]) {
    if (!k) continue;
    for (const [f, n] of IND) { const x = k[f]; if (!x || !x.s) continue; (x.s > 0 ? bull : bear).push([nm + " " + n + ": " + x.t, +(Math.abs(x.s) * w).toFixed(1)]); }
  }
  for (const [t, v] of bagian) (v > 0 ? bull : bear).push([t, Math.abs(v)]);
  if (rez) { if (rez.r === "BULL") bull.push(["rezim BULL: " + rez.t, 1]); else if (rez.r === "BEAR") bear.push(["rezim BEAR: " + rez.t, 1]); else if (rez.r === "KRISIS") bear.push(["rezim KRISIS: " + rez.t, 2]); }
  if (btcKrisis) bear.push(["BTC sedang KRISIS, seluruh pasar kripto rawan", 2]);
  const jh = (kH && kH.jenuh) || (kD && kD.jenuh) || "";
  if (/JENUH BELI/.test(jh)) bear.push([jh.toLowerCase() + " (rawan koreksi)", 0.5]);
  if (/JENUH JUAL/.test(jh)) bull.push([jh.toLowerCase() + " (peluang memantul)", 0.5]);
  bull.sort((a, b) => b[1] - a[1]); bear.sort((a, b) => b[1] - a[1]);
  const vB = +bull.reduce((a, x) => a + x[1], 0).toFixed(1), vR = +bear.reduce((a, x) => a + x[1], 0).toFixed(1);
  const kk = (x) => String(x).replace(".", ","), putusan = Math.abs(vB - vR) < 1.5 ? "Argumen seimbang, hakim OMEGA memilih menunggu" : vB > vR ? "AI Bull lebih kuat (" + kk(vB) + " lawan " + kk(vR) + ")" : "AI Bear lebih kuat (" + kk(vR) + " lawan " + kk(vB) + ")";
  return { skor, label, yakin, sH, sD, lH: kH && kH.label, lD: kD && kD.label, tren: kD && kD.tren, jenuh: jh, catatan,
    rezim: rez ? rez.r : null, rezimT: rez ? rez.t : "", cross: kD && kD.ema ? kD.ema.cross : 0, crossLalu: kD && kD.ema ? kD.ema.lalu : null,
    harga: kD ? kD.harga : kH.harga, bagian, debat: { bull: bull.slice(0, 6), bear: bear.slice(0, 6), vB, vR, putusan }, ts: Date.now() };
}
async function omegaKonteks(env) {
  const db = env.DB, cfg = await getCfg(db), now = Date.now();
  let ctx = holdJ(cfg.omega_ctx || "null", null);
  if (ctx && now - ctx.ts < 30 * 6e4) return ctx;
  ctx = { ts: now, btcTren: null, fng: null };
  try { const g = await grafikHarga(env, new URL("https://x/api/grafik?kode=BTC&pasar=KRIPTO&tf=1H"), {}); if (g.ok && g.komb) { ctx.btcTren = g.komb.tren; const rz = rezimPasar(g.c, "KRIPTO"); if (rz) { ctx.btcRezim = rz.r; ctx.btcRezimT = rz.t; } } } catch (e) {}
  const fng = holdJ(cfg.fng || "null", null); if (fng && fng.v >= 0) ctx.fng = fng.v;
  await cfgStmt(db, "omega_ctx", JSON.stringify(ctx)).run().catch(() => null);
  return ctx;
}
async function omegaKode(env, pasar, kode, ctx, kurs) {
  const ambil = (tf) => grafikHarga(env, new URL("https://x/api/grafik?kode=" + encodeURIComponent(kode) + "&pasar=" + pasar + "&tf=" + tf), { kurs });
  const [gD, gH] = await Promise.all([ambil("1H"), ambil("4J")]);
  const o = omegaHitung(gD.ok ? gD.komb : null, gH.ok ? gH.komb : null, ctx, pasar, kode, gD.ok ? rezimPasar(gD.c, pasar) : null);
  if (!o) return null;
  o.pasar = pasar; o.kode = kode; o.kurs = pasar === "ID" ? 1 : kurs;
  return o;
}
function omegaDaftar() {
  return [...KOMB_DAFTAR.KRIPTO.map((k) => ["KRIPTO", k]), ...KOMB_DAFTAR.US.map((k) => ["US", k]), ...KOMB_DAFTAR.ID.map((k) => ["ID", k])];
}
// paus BTC: diperbarui sekali per blok baru, dipakai kartu Blockchain & notifikasi
async function pausPerbarui(env, tipHash, blok) {
  const db = env.DB;
  let ps = { hash: "", d: [] };
  try { const x = await db.prepare("SELECT v FROM config WHERE k = 'paus_btc'").first(); ps = x ? JSON.parse(x.v) || ps : ps; } catch (e) {}
  if (!tipHash) { try { const r = await fetch("https://mempool.space/api/blocks/tip/hash", CHAIN_H); if (r.ok) tipHash = (await r.text()).trim(); } catch (e) {} }
  if (!blok) { try { const r = await fetch("https://mempool.space/api/blocks/tip/height", CHAIN_H); if (r.ok) blok = +(await r.text()); } catch (e) {} }
  const baru = [];
  if (tipHash && tipHash !== ps.hash) {
    const r = await fetch("https://mempool.space/api/v1/block/" + tipHash + "/summary", CHAIN_H);
    if (r.ok) {
      const tx = await r.json(), now = Date.now();
      const besar = (Array.isArray(tx) ? tx : []).filter((t) => t.fee > 0 && t.value >= 50e8).sort((a, b) => b.value - a.value).slice(0, 8)
        .map((t) => ({ hash: t.txid, btc: +(t.value / 1e8).toFixed(4), ts: t.time ? t.time * 1e3 : now, blok }));
      const lama = new Set((ps.d || []).map((x) => x.hash));
      for (const t of besar) if (!lama.has(t.hash)) baru.push(t);
      ps = { hash: tipHash, cek: Array.isArray(tx) ? tx.length : 0, d: besar.concat(ps.d || []).filter((t) => now - t.ts < 864e5).slice(0, 30) };
      await cfgStmt(db, "paus_btc", JSON.stringify(ps)).run().catch(() => null);
    }
  }
  return { ps, baru };
}
// ARBITRASE ANTAR BURSA (hanya info, bot tidak melakukan arbitrase): beli di ask termurah, jual di bid termahal.
// Dihitung dari harga yang sudah diambil siklus bot (tanpa permintaan tambahan). Biaya 0,1% x 2 diperhitungkan.
function arbHitung(byEx) {
  const ex = Object.keys(byEx || {}), ts = Date.now();
  if (ex.length < 2) return { ts, ex, n: 0, d: [] };
  const pairs = new Set(); for (const e of ex) for (const p of Object.keys(byEx[e])) pairs.add(p);
  const out = [];
  for (const p of pairs) {
    const L = ex.map((e) => [e, byEx[e][p]]).filter(([, t]) => t && t.vol >= 2e9 && t.bid > 0 && t.ask >= t.bid && (t.ask - t.bid) / t.ask < 0.01);
    if (L.length < 2) continue;
    const beli = L.reduce((a, b) => b[1].ask < a[1].ask ? b : a), jual = L.reduce((a, b) => b[1].bid > a[1].bid ? b : a);
    if (beli[0] === jual[0]) continue;
    const kotor = jual[1].bid / beli[1].ask - 1;
    if (kotor < 0.003) continue;
    out.push({ kode: p.replace(/_idr$/, "").toUpperCase(), beli: beli[0], hb: beli[1].ask, jual: jual[0], hj: jual[1].bid, kotor: +kotor.toFixed(5), bersih: +(kotor - 0.002).toFixed(5), curiga: kotor > 0.08, vol: Math.min(beli[1].vol, jual[1].vol) });
  }
  out.sort((a, b) => b.bersih - a.bersih);
  return { ts, ex, n: pairs.size, d: out.slice(0, 15) };
}
// PAUS ETH: transfer ETH asli >= 500 ETH di 4 blok terbaru tiap 15 menit (sampel, node publik tidak sanggup semua blok)
async function pausEthPerbarui(env) {
  const db = env.DB, now = Date.now();
  let ps = { blok: 0, d: [], cek: 0 };
  try { const x = await db.prepare("SELECT v FROM config WHERE k = 'paus_eth'").first(); ps = x ? JSON.parse(x.v) || ps : ps; } catch (e) {}
  const bn = await ethRpc("eth_blockNumber", []);
  if (!bn) return { ps, baru: [] };
  const top = parseInt(bn, 16), dari = Math.max(top - 3, (ps.blok || 0) + 1), lama = new Set((ps.d || []).map((x) => x.hash)), baru = [];
  const nomor = []; for (let b = top; b >= dari; b--) nomor.push(b);
  const blok = await Promise.all(nomor.map((b) => ethRpc("eth_getBlockByNumber", ["0x" + b.toString(16), true]).catch(() => null)));
  const MIN = 500n * 10n ** 18n;
  let cek = 0;
  for (const B of blok) {
    if (!B || !Array.isArray(B.transactions)) continue;
    cek++;
    const t0 = parseInt(B.timestamp, 16) * 1e3, nb = parseInt(B.number, 16);
    for (const t of B.transactions) {
      let v; try { v = BigInt(t.value || "0x0"); } catch (e) { continue; }
      if (v < MIN || lama.has(t.hash)) continue;
      baru.push({ hash: t.hash, eth: Number(v / 10n ** 14n) / 1e4, dari: t.from, ke: t.to, blok: nb, ts: t0 || now });
    }
  }
  ps = { blok: top, cek: (ps.cek || 0) + cek, d: baru.concat(ps.d || []).filter((t) => now - t.ts < 864e5).sort((a, b) => b.ts - a.ts).slice(0, 30) };
  await cfgStmt(db, "paus_eth", JSON.stringify(ps)).run().catch(() => null);
  return { ps, baru };
}
// Siklus OMEGA (cron terpisah tiap 15 menit, supaya tidak membebani siklus bot):
// 1) hitung OMEGA 6 kode bergiliran -> omega_cache  2) catat sinyal BELI/JUAL (sekali per 24 jam per kode & label)
// 3) nilai hasil sinyal di +1 / +7 / +30 hari dari candle harian  4) Telegram: KUAT BELI/JUAL baru, golden/death cross harian, paus >= 1000 BTC
async function omegaCycle(env) {
  const db = env.DB, now = Date.now(), cfg = await getCfg(db);
  await omegaSchema(db);
  let kurs = 0; try { kurs = await ambilKurs(db); } catch (e) {}
  const ctx = await omegaKonteks(env);
  const daftar = omegaDaftar();
  try { const h = (await db.prepare("SELECT DISTINCT pair FROM hold_pos WHERE status = 'OPEN'").all()).results || []; for (const x of h) { const kd = String(x.pair).replace(/_idr$/, "").toUpperCase(); if (!daftar.some(([p, k]) => p === "KRIPTO" && k === kd)) daftar.push(["KRIPTO", kd]); } } catch (e) {}
  const mulai = (+cfg.omega_giliran || 0) % daftar.length, batch = [];
  for (let i = 0; i < 6; i++) batch.push(daftar[(mulai + i) % daftar.length]);
  const hasil = (await Promise.all(batch.map(([p, k]) => omegaKode(env, p, k, ctx, kurs).catch(() => null)))).filter(Boolean);
  const st = [cfgStmt(db, "omega_giliran", (mulai + 6) % daftar.length), cfgStmt(db, "omega_run", now)];
  for (const o of hasil) st.push(db.prepare("INSERT INTO omega_cache (pasar, kode, data, ts) VALUES (?, ?, ?, ?) ON CONFLICT(pasar, kode) DO UPDATE SET data = excluded.data, ts = excluded.ts").bind(o.pasar, o.kode, JSON.stringify(o), now));
  // catat sinyal
  const pesan = [];
  for (const o of hasil) {
    if (o.label === "TAHAN") continue;
    const ada = await db.prepare("SELECT id FROM omega_sinyal WHERE pasar = ? AND kode = ? AND label = ? AND ts > ?").bind(o.pasar, o.kode, o.label, now - 864e5).first();
    if (ada) continue;
    st.push(db.prepare("INSERT INTO omega_sinyal (ts, pasar, kode, label, skor, harga) VALUES (?, ?, ?, ?, ?, ?)").bind(now, o.pasar, o.kode, o.label, o.skor, o.harga));
    if (/KUAT/.test(o.label)) pesan.push((o.label === "KUAT BELI" ? "\u{1F7E2}" : "\u{1F534}") + " <b>" + o.label + "</b> " + (o.pasar === "KRIPTO" ? "" : o.pasar === "US" ? "\u{1F1FA}\u{1F1F8} " : "\u{1F1EE}\u{1F1E9} ") + "<b>" + o.kode + "</b> \xB7 \u03A9 " + o.skor + " \xB7 keyakinan " + o.yakin.toLowerCase() + "\n4 jam " + o.lH + " (" + o.sH + ") \xB7 harian " + o.lD + " (" + o.sD + ") \xB7 tren " + String(o.tren || "").toLowerCase() + (o.jenuh ? " \xB7 " + o.jenuh.toLowerCase() : ""));
  }
  // golden / death cross harian (sekali per 7 hari per kode)
  let cr = holdJ(cfg.omega_cross || "{}", {}) || {};
  for (const o of hasil) {
    if (!o.cross || o.crossLalu == null || o.crossLalu > 1) continue;
    const key = o.pasar + ":" + o.kode;
    if (cr[key] && now - cr[key] < 7 * 864e5) continue;
    cr[key] = now;
    pesan.push((o.cross > 0 ? "\u2B50 <b>GOLDEN CROSS</b>" : "\u{1F480} <b>DEATH CROSS</b>") + " harian <b>" + o.kode + "</b> \xB7 EMA50 memotong EMA200 ke " + (o.cross > 0 ? "atas" : "bawah"));
  }
  st.push(cfgStmt(db, "omega_cross", JSON.stringify(cr)));
  // nilai hasil sinyal: maks 4 kode per siklus, pakai candle harian (close di hari ke-1 / 7 / 30)
  try {
    const due = (await db.prepare("SELECT * FROM omega_sinyal WHERE selesai = 0 AND ((r1 IS NULL AND ts < ?) OR (r7 IS NULL AND ts < ?) OR (r30 IS NULL AND ts < ?)) ORDER BY ts LIMIT 40").bind(now - 864e5, now - 7 * 864e5, now - 30 * 864e5).all()).results || [];
    const kel = {}; for (const x of due) (kel[x.pasar + ":" + x.kode] = kel[x.pasar + ":" + x.kode] || []).push(x);
    for (const key of Object.keys(kel).slice(0, 4)) {
      const [pasar, kode] = key.split(":");
      const g = await grafikHarga(env, new URL("https://x/api/grafik?kode=" + kode + "&pasar=" + pasar + "&tf=1H"), { kurs });
      if (!g.ok) continue;
      const C = g.c; // [t, o, h, l, c]
      const tutupPada = (t) => { let v = null; for (const k of C) { if (k[0] <= t) v = k[4]; else break; } return v; };
      for (const x of kel[key]) {
        const upd = {};
        for (const [kol, d] of [["r1", 1], ["r7", 7], ["r30", 30]]) if (x[kol] == null && now - x.ts > d * 864e5) { const v = tutupPada(x.ts + d * 864e5); if (v && x.harga) upd[kol] = v / x.harga - 1; }
        if (!Object.keys(upd).length) continue;
        const r30 = upd.r30 != null ? upd.r30 : x.r30;
        st.push(db.prepare("UPDATE omega_sinyal SET r1 = COALESCE(?, r1), r7 = COALESCE(?, r7), r30 = COALESCE(?, r30), selesai = ? WHERE id = ?").bind(upd.r1 ?? null, upd.r7 ?? null, upd.r30 ?? null, r30 != null ? 1 : 0, x.id));
      }
    }
  } catch (e) { console.error("omega nilai", e); }
  // paus BTC >= 1000 BTC
  try {
    const { baru } = await pausPerbarui(env);
    for (const t of baru.filter((t) => t.btc >= 1000)) pesan.push("\u{1F40B} <b>PAUS BTC</b> " + t.btc.toLocaleString("id-ID", { maximumFractionDigits: 0 }) + " BTC berpindah (blok #" + t.blok + ")\nhttps://mempool.space/tx/" + t.hash);
  } catch (e) {}
  try {
    const { baru } = await pausEthPerbarui(env);
    for (const t of baru.filter((t) => t.eth >= 5000)) pesan.push("\u{1F40B} <b>PAUS ETH</b> " + t.eth.toLocaleString("id-ID", { maximumFractionDigits: 0 }) + " ETH berpindah (blok #" + t.blok + ")\nhttps://etherscan.io/tx/" + t.hash);
  } catch (e) {}
  await db.batch(st);
  if (pesan.length) await kirimTelegram(env, "\u03A9 <b>" + APP_NAMA + " " + APP_VERSI + "</b>\n\n" + pesan.join("\n\n") + "\n\n<i>Alat bantu, bukan saran investasi.</i>" + (env.PUBLIC_URL ? "\n" + env.PUBLIC_URL : ""));
  return { n: hasil.length, pesan: pesan.length };
}
// ringkasan untuk kartu Ω di Beranda: hasil terbaru + rapor akurasi
async function omegaRingkas(env) {
  const db = env.DB, now = Date.now();
  await omegaSchema(db);
  const cache = ((await db.prepare("SELECT data FROM omega_cache WHERE ts > ?").bind(now - 6 * 36e5).all()).results || []).map((r) => holdJ(r.data, null)).filter(Boolean);
  const sig = (await db.prepare("SELECT label, COUNT(*) n, SUM(r1 IS NOT NULL) n1, SUM(r7 IS NOT NULL) n7, SUM(r30 IS NOT NULL) n30, " +
    "SUM(CASE WHEN r1 IS NULL THEN 0 WHEN label LIKE '%BELI' THEN (r1 > 0.01) ELSE (r1 < -0.01) END) b1, AVG(r1) a1, " +
    "SUM(CASE WHEN r7 IS NULL THEN 0 WHEN label LIKE '%BELI' THEN (r7 > 0.01) ELSE (r7 < -0.01) END) b7, AVG(r7) a7, " +
    "SUM(CASE WHEN r30 IS NULL THEN 0 WHEN label LIKE '%BELI' THEN (r30 > 0.01) ELSE (r30 < -0.01) END) b30, AVG(r30) a30 FROM omega_sinyal GROUP BY label").all()).results || [];
  const terbaru = (await db.prepare("SELECT ts, pasar, kode, label, skor, harga, r1, r7, r30 FROM omega_sinyal ORDER BY ts DESC LIMIT 12").all()).results || [];
  const cfg = await getCfg(db);
  return { ok: true, ts: now, run: +cfg.omega_run || 0, ctx: holdJ(cfg.omega_ctx || "null", null), arb: holdJ(cfg.arbitrase || "null", null), d: cache.sort((a, b) => b.skor - a.skor), rapor: sig, terbaru };
}
// pengaman beli bot: OMEGA cepat dari candle 4 jam (bot utama) / harian (HOLD). Maks 3 pengecekan per siklus.
var OMEGA_GATE = { n: 0, ts: 0 };
async function omegaGate(env, pair, tf) {
  const now = Date.now();
  if (now - OMEGA_GATE.ts > 6e4) { OMEGA_GATE.ts = now; OMEGA_GATE.n = 0; }
  if (OMEGA_GATE.n >= 3) return { ok: true, note: "OMEGA belum dicek (batas per siklus)" };
  OMEGA_GATE.n++;
  const kode = String(pair).replace(/_idr$/, "").toUpperCase();
  try {
    const g = await grafikHarga(env, new URL("https://x/api/grafik?kode=" + kode + "&pasar=KRIPTO&tf=" + tf), {});
    if (!g.ok || !g.komb) return { ok: true, note: "OMEGA: data candle belum ada" };
    const k = g.komb;
    let blok = k.skor <= -3 || (k.tren === "TURUN" && k.skor < 2), krisis = "";
    try { const x = await env.DB.prepare("SELECT v FROM config WHERE k = 'omega_ctx'").first(); const cx = x ? JSON.parse(x.v) : null; if (cx && cx.btcRezim === "KRISIS" && Date.now() - cx.ts < 2 * 36e5) krisis = "BTC KRISIS"; } catch (e) {}
    if (!krisis && tf === "1H") { const rz = rezimPasar(g.c, "KRIPTO"); if (rz && rz.r === "KRISIS") krisis = kode + " KRISIS"; }
    if (krisis) return { ok: false, skor: k.skor, label: k.label, note: "OMEGA Risk Guardian: rezim " + krisis + " \u2192 tidak beli" };
    return { ok: !blok, skor: k.skor, label: k.label, note: "OMEGA " + (tf === "4J" ? "4 jam" : "harian") + " " + k.label + " (" + k.skor + ", tren " + k.tren.toLowerCase() + ")" + (blok ? " \u2192 tidak beli" : "") };
  } catch (e) { return { ok: true, note: "OMEGA gagal dicek: " + e.message }; }
}
async function analisaHarga(env, url) {
  const pasar = ["US", "ID"].includes(url.searchParams.get("pasar")) ? url.searchParams.get("pasar") : "KRIPTO";
  const kode = String(url.searchParams.get("kode") || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 15);
  if (!kode) return { ok: false, error: "kode kosong" };
  let kurs = 0;
  if (pasar !== "ID") { try { kurs = await ambilKurs(env.DB); } catch (e) {} }
  const ambil = (tf) => grafikHarga(env, new URL("https://x/api/grafik?kode=" + kode + "&pasar=" + pasar + "&tf=" + tf), { kurs });
  const [gd, g4] = await Promise.all([ambil("1H"), ambil("4J")]);
  if (!gd.ok || !gd.komb) return { ok: false, error: "data harian " + kode + " belum cukup untuk analisa" };
  const C = gd.c.map((k) => k[4]), H = gd.c.map((k) => k[2]), L = gd.c.map((k) => k[3]), n = C.length, px = C[n - 1];
  const d = gd.komb, h = g4.ok && g4.komb ? g4.komb : null;
  // volatilitas harian 30 candle -> rentang wajar (±1 simpangan baku, ~68% kemungkinan)
  const ret = []; for (let i = Math.max(1, n - 30); i < n; i++) ret.push(Math.log(C[i] / C[i - 1]));
  const mu = ret.reduce((a, b) => a + b, 0) / ret.length, sd = Math.sqrt(ret.reduce((a, b) => a + (b - mu) * (b - mu), 0) / ret.length);
  const hari = pasar === "KRIPTO" ? [7, 14, 30] : [5, 10, 21];
  const rentang = hari.map((k) => [px * Math.exp(-sd * Math.sqrt(k)), px * Math.exp(sd * Math.sqrt(k))]);
  // kumpulan level dari berbagai alat, lalu digabung bila berdekatan (< 1%)
  const maxA = (a, k) => Math.max(...a.slice(-k)), minA = (a, k) => Math.min(...a.slice(-k));
  const cal = [];
  const tambah = (v, nm) => { if (v > 0 && isFinite(v)) cal.push({ v, nm }); };
  tambah(d.boll.atas, "BB atas harian"); tambah(d.boll.tengah, "BB tengah harian"); tambah(d.boll.bawah, "BB bawah harian");
  if (d.ema) { tambah(d.ema.pendek, d.ema.nmS + " harian"); tambah(d.ema.panjang, d.ema.nmL + " harian"); }
  if (d.fib) d.fib.lv.forEach(([q, v]) => { if (q > 0 && q < 1) tambah(v, "Fib " + (q * 100).toFixed(1).replace(".0", "").replace(".", ",") + "% harian"); });
  tambah(maxA(H, 30), "puncak 30 hari"); tambah(minA(L, 30), "dasar 30 hari"); tambah(maxA(H, 90), "puncak 90 hari"); tambah(minA(L, 90), "dasar 90 hari");
  if (h) { tambah(h.ema && h.ema.pendek, (h.ema ? h.ema.nmS : "EMA") + " 4 jam"); if (h.fib) { tambah(h.fib.hi, "puncak ayunan 4 jam"); tambah(h.fib.lo, "dasar ayunan 4 jam"); tambah(h.fib.lv[2][1], "Fib 38,2% 4 jam"); tambah(h.fib.lv[4][1], "Fib 61,8% 4 jam"); } }
  const gab = (arr, naik) => { const o = []; for (const x of arr.sort((a, b) => naik ? a.v - b.v : b.v - a.v)) { const t = o[o.length - 1]; if (t && Math.abs(x.v / t.v - 1) < 0.01) { if (!t.nm.includes(x.nm)) t.nm += " + " + x.nm; } else o.push({ ...x }); } return o; };
  const R = gab(cal.filter((x) => x.v > px * 1.003), true).slice(0, 4), S = gab(cal.filter((x) => x.v < px * 0.997), false).slice(0, 4);
  const trD = d.tren === "NAIK" ? 2 : d.tren === "TURUN" ? -2 : 0, cr = d.ema ? d.ema.cross : 0;
  const condong = (w) => w >= 2.5 ? "NAIK" : w <= -2.5 ? "TURUN" : "DATAR";
  const w1 = (h ? h.skor : 0) + d.skor * 0.5, w2 = d.skor + (h ? h.skor * 0.5 : 0) + trD * 0.5, w4 = d.skor * 0.5 + trD * 2 + cr * 2;
  // bila level di atas/bawah kurang, target berikutnya diproyeksikan dari volatilitas 2 minggu
  const r1 = R[0], s1 = S[0];
  const r2 = R[1] || (r1 && { v: r1.v * Math.exp(sd * Math.sqrt(hari[1])), nm: "proyeksi volatilitas (belum ada level di atasnya)" });
  const s2 = S[1] || (s1 && { v: s1.v * Math.exp(-sd * Math.sqrt(hari[1])), nm: "proyeksi volatilitas (belum ada level di bawahnya)" });
  const s3 = S.length > 2 ? S[S.length - 1] : s2;
  const lewat = (p) => R.find((x) => p && x.v > p * 1.01) || (p ? { v: Math.max(p, px) * Math.exp(sd * Math.sqrt(hari[2])), nm: "proyeksi volatilitas 1 bulan" } : R[R.length - 1]); // target harus di atas level pemicu
  const em = d.ema || {};
  const hz = [
    { judul: "1 minggu", hari: hari[0], arah: condong(w1), bobot: +w1.toFixed(1), rentang: rentang[0],
      dasar: "momentum candle 4 jam" + (h ? " (skor " + h.skor + ", " + h.label + ")" : "") + " + candle harian (skor " + d.skor + ")",
      naik: r1 ? { syarat: "harga bertahan di atas " + (s1 ? "support terdekat" : "harga sekarang"), target: r1 } : null,
      turun: s1 ? { syarat: "gagal menembus " + (r1 ? "resistance terdekat" : "puncak terdekat"), target: s1 } : null },
    { judul: "2 minggu", hari: hari[1], arah: condong(w2), bobot: +w2.toFixed(1), rentang: rentang[1],
      dasar: "candle harian (skor " + d.skor + ", " + d.label + ") + tren " + d.tren.toLowerCase(),
      naik: r1 && r2 ? { syarat: "candle harian ditutup di atas " + r1.nm, pemicu: r1.v, target: r2 } : null,
      turun: s1 && s2 ? { syarat: "candle harian ditutup di bawah " + s1.nm, pemicu: s1.v, target: s2 } : null },
    { judul: "1 bulan", hari: hari[2], arah: condong(w4), bobot: +w4.toFixed(1), rentang: rentang[2],
      dasar: "tren besar " + (em.nmS || "EMA") + "/" + (em.nmL || "") + " (" + d.tren.toLowerCase() + ")" + (cr ? (cr > 0 ? " · golden cross baru" : " · death cross baru") : ""),
      naik: R.length ? (d.tren === "NAIK" ? { syarat: "tren naik berlanjut selama harga bertahan di atas " + (em.nmS || "EMA50") + " harian", pemicu: em.pendek, target: R.length > 2 ? R[2] : lewat(R[R.length - 1].v) }
        : px < (em.pendek || 0) ? { syarat: "tren baru dianggap berbalik naik bila harga bertahan di atas " + (em.nmS || "EMA50") + " harian", pemicu: em.pendek, target: lewat(em.pendek) }
        : { syarat: "harga sudah di atas " + (em.nmS || "EMA") + ", tren besar baru berbalik naik bila juga menembus " + (em.nmL || "EMA panjang") + " harian", pemicu: em.panjang, target: lewat(em.panjang) }) : null,
      turun: S.length ? { syarat: "bila " + (s2 ? s2.nm : "support") + " jebol, penurunan bisa berlanjut", pemicu: s2 && s2.v, target: s3 } : null }
  ];
  let omega = null;
  try { const ctx = await omegaKonteks(env); omega = omegaHitung(d, h, ctx, pasar, kode, rezimPasar(gd.c, pasar)); } catch (e) {}
  return { ok: true, kode, pasar, kurs, usd: pasar !== "ID", ts: Date.now(), harga: px, volHarian: +(sd * 100).toFixed(2), omega,
    harian: { skor: d.skor, label: d.label, tren: d.tren, jenuh: d.jenuh, rsi: d.rsi.v }, empatJam: h ? { skor: h.skor, label: h.label, tren: h.tren, rsi: h.rsi.v } : null,
    R, S, hz, ubah7: n > 7 ? px / C[n - 8] - 1 : null, ubah30: n > 30 ? px / C[n - 31] - 1 : null };
}
async function bacaHargaEx(db) {
  try { const x = await db.prepare("SELECT v FROM config WHERE k = 'harga_ex'").first(); return x ? JSON.parse(x.v) || {} : {}; } catch (e) { return {}; }
}
// Harga terbaru koin yang sedang dipegang, masing-masing dari bursa yang sama dengan hitungan posisinya.
// Hanya untuk tampilan: keputusan beli/jual robot tetap di siklus 5 menit.
async function hargaDipegang(env) {
  const peta = Object.entries(await bacaHargaEx(env.DB)).slice(0, 30), harga = {};
  if (!peta.length) return { ok: true, ts: Date.now(), harga };
  const kurs = await ambilKurs(env.DB), H = { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } };
  await Promise.all(peta.map(async ([pair, ex]) => {
    const kode = sym(pair);
    try {
      let bid = 0;
      if (ex === "OKX") { const r = await fetch("https://www.okx.com/api/v5/market/ticker?instId=" + kode + "-USDT", H); if (r.ok) bid = +((await r.json()).data || [{}])[0].bidPx; }
      else if (ex === "Gate") { const r = await fetch("https://api.gateio.ws/api/v4/spot/tickers?currency_pair=" + kodeBursa(kode) + "_USDT", H); if (r.ok) bid = +((await r.json())[0] || {}).highest_bid; }
      else if (ex === "KuCoin") { const r = await fetch("https://api.kucoin.com/api/v1/market/orderbook/level1?symbol=" + kodeBursa(kode) + "-USDT", H); if (r.ok) bid = +((await r.json()).data || {}).bestBid; }
      if (bid > 0) harga[pair] = { bid: bid * kurs, ex };
    } catch (e) {}
  }));
  return { ok: true, ts: Date.now(), harga };
}
async function grafikHarga(env, url, o = {}) {
  const tfKey = GRAFIK_TF[url.searchParams.get("tf")] ? url.searchParams.get("tf") : "1J", tf = GRAFIK_TF[tfKey];
  const pasar = url.searchParams.get("pasar") || "KRIPTO";
  const kode = String(url.searchParams.get("kode") || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 15);
  if (!kode) return { ok: false, error: "kode kosong" };
  const H = { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } };
  let rows = null, sumber = "";
  if (pasar === "US" || pasar === "ID") {
    const ticker = pasar === "ID" ? kode + ".JK" : kode;
    for (const host of ["query1.finance.yahoo.com", "query2.finance.yahoo.com"]) {
      try {
        const r = await fetch("https://" + host + "/v8/finance/chart/" + encodeURIComponent(ticker) + "?range=" + tf.yRange + "&interval=" + tf.yInt, H);
        if (!r.ok) continue;
        const x = (await r.json()).chart.result[0], q = x.indicators.quote[0];
        rows = [];
        x.timestamp.forEach((t, i) => { if (q.close[i] != null && q.open[i] != null) rows.push({ t: t * 1e3, o: q.open[i], h: q.high[i], l: q.low[i], c: q.close[i], v: q.volume[i] || 0 }); });
        sumber = "Yahoo";
        break;
      } catch (e) {}
    }
  } else {
    const ambil = {
      OKX: async () => {
        const r = await fetch("https://www.okx.com/api/v5/market/candles?instId=" + kode + "-USDT&bar=" + tf.okx + "&limit=300", H);
        const d = r.ok ? (await r.json()).data || [] : [];
        return d.map((k) => ({ t: +k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5] }));
      },
      Gate: async () => {
        const r = await fetch("https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=" + kodeBursa(kode) + "_USDT&interval=" + tf.gate + "&limit=300", H);
        const d = r.ok ? await r.json() : [];
        return (Array.isArray(d) ? d : []).map((k) => ({ t: +k[0] * 1e3, o: +k[5], h: +k[3], l: +k[4], c: +k[2], v: +k[6] }));
      },
      KuCoin: async () => {
        const det = { "15min": 900, "1hour": 3600, "4hour": 14400, "1day": 86400 }[tf.kc], kini = Math.floor(Date.now() / 1e3);
        const r = await fetch("https://api.kucoin.com/api/v1/market/candles?type=" + tf.kc + "&symbol=" + kodeBursa(kode) + "-USDT&startAt=" + (kini - det * 305) + "&endAt=" + kini, H);
        const d = r.ok ? ((await r.json()) || {}).data || [] : [];
        return d.slice(0, 300).map((k) => ({ t: +k[0] * 1e3, o: +k[1], c: +k[2], h: +k[3], l: +k[4], v: +k[5] }));
      }
    };
    // o.ex = bursa yang dipakai posisi: dicoba dulu (dan sekali lagi bila dibatasi sesaat), baru bursa lain sebagai cadangan
    const urut = o.ex && ambil[o.ex] ? [o.ex, o.ex, ...["OKX", "Gate", "KuCoin"].filter((n) => n !== o.ex)] : ["OKX", "Gate", "KuCoin", "OKX"];
    for (let i = 0; i < urut.length && !rows; i++) {
      if (urut.indexOf(urut[i]) < i) await tunggu(400);
      try { const d = await ambil[urut[i]](); if (d.length > 5) { rows = d; sumber = urut[i]; } } catch (e) {}
    }
  }
  if (!rows || rows.length < 3) return { ok: false, error: "grafik " + kode + " belum tersedia" };
  rows.sort((a, b) => a.t - b.t);
  // penggabungan candle (agg) hanya untuk saham: Yahoo tidak punya candle 4 jam (60m x 4). Kripto sudah 4H asli dari bursa.
  rows = grafikGabung(rows, pasar === "US" || pasar === "ID" ? tf.agg : 1).slice(-300);
  let kurs = 1;
  if (pasar !== "ID") { if (o.kurs) kurs = o.kurs; else { try { kurs = await ambilKurs(env.DB); } catch (e) { kurs = 0; } } }
  let komb = null;
  try { komb = kombinasi(rows); } catch (e) {}
  return { ok: true, kode, pasar, tf: tfKey, sumber, kurs, usd: pasar !== "ID", komb, c: rows.map((k) => [k.t, k.o, k.h, k.l, k.c, k.v]) };
}
// ===================== DAFTAR PASAR: saham Indonesia, kripto, saham AS, dan terlaris =====================
// Nama ditulis "KODE:Nama". Kode yang tidak ada datanya di Yahoo otomatis tidak ditampilkan.
var PASAR_ID = "BBCA:Bank Central Asia|BBRI:Bank Rakyat Indonesia|BMRI:Bank Mandiri|BBNI:Bank Negara Indonesia|TLKM:Telkom Indonesia|ASII:Astra International|GOTO:GoTo Gojek Tokopedia|ANTM:Aneka Tambang|ADRO:Alamtri Resources|BUMI:Bumi Resources|BRMS:Bumi Resources Minerals|AMMN:Amman Mineral|BREN:Barito Renewables|BRPT:Barito Pacific|TPIA:Chandra Asri Pacific|CUAN:Petrindo Jaya Kreasi|PTRO:Petrosea|DEWA:Darma Henwa|PGAS:Perusahaan Gas Negara|PTBA:Bukit Asam|MDKA:Merdeka Copper Gold|INCO:Vale Indonesia|UNTR:United Tractors|UNVR:Unilever Indonesia|ICBP:Indofood CBP|INDF:Indofood Sukses Makmur|KLBF:Kalbe Farma|CPIN:Charoen Pokphand|AMRT:Sumber Alfaria Trijaya|SMGR:Semen Indonesia|INTP:Indocement|ISAT:Indosat|EXCL:XLSmart Telecom|MEDC:Medco Energi|AKRA:AKR Corporindo|ITMG:Indo Tambangraya|HRUM:Harum Energy|INDY:Indika Energy|RAJA:Rukun Raharja|ENRG:Energi Mega Persada|ESSA:Essa Industries|TINS:Timah|PSAB:J Resources|ARCI:Archi Indonesia|MBMA:Merdeka Battery|NCKL:Trimegah Bangun Persada|AADI:Adaro Andalan|DSSA:Dian Swastatika Sentosa|PANI:Pantai Indah Kapuk Dua|BRIS:Bank Syariah Indonesia|BBTN:Bank Tabungan Negara|BDMN:Bank Danamon|BNGA:Bank CIMB Niaga|NISP:Bank OCBC NISP|PNBN:Bank Pan Indonesia|ARTO:Bank Jago|BBYB:Bank Neo Commerce|BBKP:KB Bank|BJBR:Bank BJB|BJTM:Bank Jatim|BTPS:Bank BTPN Syariah|AGRO:Bank Raya|MAPI:Mitra Adiperkasa|MAPA:Map Aktif Adiperkasa|ACES:Aspirasi Hidup|ERAA:Erajaya Swasembada|LPPF:Matahari Department Store|RALS:Ramayana Lestari|MIDI:Midi Utama|BUKA:Bukalapak|EMTK:Elang Mahkota Teknologi|SCMA:Surya Citra Media|MNCN:Media Nusantara Citra|WIFI:Solusi Sinergi Digital|TOWR:Sarana Menara|TBIG:Tower Bersama|MTEL:Mitratel|JSMR:Jasa Marga|WIKA:Wijaya Karya|PTPP:PP|ADHI:Adhi Karya|CTRA:Ciputra Development|BSDE:Bumi Serpong Damai|PWON:Pakuwon Jati|SMRA:Summarecon Agung|LPKR:Lippo Karawaci|GGRM:Gudang Garam|HMSP:HM Sampoerna|MYOR:Mayora Indah|SIDO:Sido Muncul|ULTJ:Ultrajaya|ROTI:Nippon Indosari|JPFA:Japfa Comfeed|MAIN:Malindo Feedmill|AALI:Astra Agro Lestari|LSIP:London Sumatra|SSMS:Sawit Sumbermas|TAPG:Triputra Agro|DSNG:Dharma Satya Nusantara|SIMP:Salim Ivomas|MIKA:Mitra Keluarga|HEAL:Medikaloka Hermina|SILO:Siloam Hospitals|KAEF:Kimia Farma|INKP:Indah Kiat|TKIM:Tjiwi Kimia|AUTO:Astra Otoparts|SMSM:Selamat Sempurna|GJTL:Gajah Tunggal|BIRD:Blue Bird|ASSA:Adi Sarana Armada|GIAA:Garuda Indonesia|SRTG:Saratoga|BMTR:Global Mediacom|ELSA:Elnusa|DOID:BUMA Internasional|KRAS:Krakatau Steel|WSKT:Waskita Karya|PGEO:Pertamina Geothermal|CDIA:Chandra Daya Investasi|COIN:Indokripto Koin";
var PASAR_US = "AAPL:Apple|MSFT:Microsoft|NVDA:NVIDIA|AMZN:Amazon|GOOGL:Alphabet|META:Meta Platforms|TSLA:Tesla|AVGO:Broadcom|TSM:Taiwan Semiconductor|BRK-B:Berkshire Hathaway|JPM:JPMorgan Chase|LLY:Eli Lilly|V:Visa|MA:Mastercard|UNH:UnitedHealth|XOM:Exxon Mobil|WMT:Walmart|COST:Costco|HD:Home Depot|PG:Procter & Gamble|JNJ:Johnson & Johnson|KO:Coca-Cola|PEP:PepsiCo|MCD:McDonald's|NKE:Nike|SBUX:Starbucks|DIS:Walt Disney|NFLX:Netflix|ORCL:Oracle|CRM:Salesforce|ADBE:Adobe|AMD:AMD|INTC:Intel|QCOM:Qualcomm|MU:Micron|ARM:Arm Holdings|ASML:ASML|SMCI:Super Micro|DELL:Dell|IBM:IBM|CSCO:Cisco|PLTR:Palantir|SNOW:Snowflake|NET:Cloudflare|CRWD:CrowdStrike|PANW:Palo Alto Networks|SHOP:Shopify|UBER:Uber|ABNB:Airbnb|PYPL:PayPal|COIN:Coinbase|HOOD:Robinhood|MSTR:Strategy|MARA:MARA Holdings|RIOT:Riot Platforms|BABA:Alibaba|PDD:PDD Holdings|NIO:NIO|BA:Boeing|CAT:Caterpillar|GE:GE Aerospace|F:Ford|GM:General Motors|BAC:Bank of America|WFC:Wells Fargo|GS:Goldman Sachs|C:Citigroup|CVX:Chevron|PFE:Pfizer|MRNA:Moderna|MRK:Merck|ABBV:AbbVie|NVO:Novo Nordisk|T:AT&T|VZ:Verizon|SOFI:SoFi|RIVN:Rivian|SPOT:Spotify|RBLX:Roblox|NDAQ:Nasdaq Inc";
var PASAR_ETF = "SOXS:Semikonduktor 3\xD7 kebalikan|SOXL:Semikonduktor 3\xD7|QQQ:Nasdaq 100|SPY:S&P 500|TQQQ:Nasdaq 100 3\xD7|SQQQ:Nasdaq 100 3\xD7 kebalikan|GLD:Emas|SLV:Perak";
var pasarPeta = (t) => new Map(t.split("|").map((x) => [x.slice(0, x.indexOf(":")), x.slice(x.indexOf(":") + 1)]));
var YH = { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } };
async function yahooAmbil(path) {
  for (const host of ["query1.finance.yahoo.com", "query2.finance.yahoo.com"]) {
    try { const r = await fetch("https://" + host + path, YH); if (r.ok) return await r.json(); if (r.body) await r.body.cancel().catch(() => null); } catch (e) {}
  }
  return null;
}
// ringkas garis kecil jadi maks n titik
function garisKecil(c, n = 24) {
  const v = (c || []).filter((x) => x != null && x > 0);
  if (v.length <= n) return v.map((x) => +x.toPrecision(6));
  return Array.from({ length: n }, (_, i) => +v[Math.round(i * (v.length - 1) / (n - 1))].toPrecision(6));
}
// harga + garis kecil banyak saham sekaligus (20 kode per permintaan)
async function sahamBanyak(kode, akhiran) {
  const out = {}, bagian = [];
  for (let i = 0; i < kode.length; i += 20) bagian.push(kode.slice(i, i + 20));
  await Promise.all(bagian.map(async (b) => {
    const j = await yahooAmbil("/v8/finance/spark?symbols=" + b.map((k) => encodeURIComponent(k + akhiran)).join(",") + "&range=1d&interval=30m");
    for (const k of b) {
      const x = j && j[k + akhiran], c = x && (x.close || []).filter((v) => v > 0);
      const prev = x && (x.previousClose || x.chartPreviousClose);
      if (c && c.length) out[k] = { px: c[c.length - 1], prev: prev > 0 ? prev : null, g: garisKecil(c) };
      else if (prev > 0) out[k] = { px: prev, prev, g: [] };
    }
  }));
  return out;
}
// satu saham lengkap dengan volumenya (untuk urutan terlaris)
async function sahamVolume(kode, akhiran) {
  const j = await yahooAmbil("/v8/finance/chart/" + encodeURIComponent(kode + akhiran) + "?range=1d&interval=30m");
  const x = j && j.chart && j.chart.result && j.chart.result[0], m = x && x.meta;
  if (!m || !(m.regularMarketPrice > 0)) return null;
  const prev = m.previousClose || m.chartPreviousClose;
  return { px: m.regularMarketPrice, prev: prev > 0 ? prev : null, g: garisKecil(((x.indicators && x.indicators.quote[0]) || {}).close), n: (m.regularMarketVolume || 0) * m.regularMarketPrice };
}
async function daftarPasar(env, jenis, now) {
  const baris = (k, nama, x) => ({ k, nama: nama || "", px: x.px, prev: x.prev, chg: x.prev > 0 ? x.px / x.prev - 1 : null, g: x.g, n: x.n || null });
  if (jenis === "KRIPTO") {
    const { tickers } = await fetchTickers(env.DB);
    const pin = tickers.xant_idr; // selalu tampil paling atas
    const L = [...(pin ? [pin] : []), ...Object.values(tickers).filter((t) => t !== pin && t.vol >= 1e9 && !holdStable.test(t.pair)).sort((a, b) => b.vol - a.vol).slice(0, 300)];
    const garis = {};
    // garis kecil dari catatan harga bot (6 jam terakhir), hanya koin yang dipantau
    for (const row of (await env.DB.prepare("SELECT d FROM snap3 WHERE ts > ? ORDER BY ts").bind(now - 6 * 36e5).all()).results) {
      const d = JSON.parse(row.d);
      for (const t of L) { const x = d[t.ex] && d[t.ex][t.pair]; if (x) (garis[t.pair] ||= []).push(x[0]); }
    }
    return L.map((t) => baris(sym(t.pair), t === pin ? "Token saham Anthropic (xStock)" : "", { px: t.last, prev: t.p24, g: garisKecil(garis[t.pair]), n: t.vol }));
  }
  if (jenis === "ID" || jenis === "LARIS_ID") {
    const peta = pasarPeta(PASAR_ID), kode = [...peta.keys()];
    if (jenis === "ID") { const h = await sahamBanyak(kode, ".JK"); return kode.filter((k) => h[k]).map((k) => baris(k, peta.get(k), h[k])); }
    const r = await Promise.all(kode.slice(0, 36).map(async (k) => [k, await sahamVolume(k, ".JK")]));
    return r.filter(([, x]) => x && x.n > 0).sort((a, b) => b[1].n - a[1].n).map(([k, x]) => baris(k, peta.get(k), x));
  }
  const peta = pasarPeta(PASAR_US), etf = pasarPeta(PASAR_ETF), vol = {};
  const [aktif, e] = await Promise.all([
    yahooAmbil("/v1/finance/screener/predefined/saved?scrIds=most_actives&count=100"),
    Promise.all([...etf.keys()].map(async (k) => [k, await sahamVolume(k, "")]))
  ]);
  const Q = (aktif && aktif.finance && aktif.finance.result && aktif.finance.result[0] && aktif.finance.result[0].quotes) || [];
  for (const q of Q) {
    if (!/^[A-Z]{1,5}(-[A-Z])?$/.test(q.symbol || "")) continue;
    if (!peta.has(q.symbol)) peta.set(q.symbol, String(q.shortName || q.longName || "").slice(0, 40));
    vol[q.symbol] = (q.regularMarketVolume || 0) * (q.regularMarketPrice || 0);
  }
  const kode = [...peta.keys()].slice(0, 180), h = await sahamBanyak(kode, "");
  return [...e.filter(([, x]) => x).map(([k, x]) => baris(k, etf.get(k), x)), ...kode.filter((k) => h[k]).map((k) => baris(k, peta.get(k), { ...h[k], n: vol[k] }))].sort((a, b) => (b.n || 0) - (a.n || 0));
}
// Saran BELI / JUAL / TAHAN untuk saham Indonesia di luar 20 saham pantauan robot (yang 20 sudah ada di saham_view).
// Rumusnya sama (sahamPerintah). Dibagi per 20 saham supaya tidak melewati batas permintaan keluar Worker.
var SINYAL_PER = 20;
async function sinyalID(b, now) {
  const kode = [...pasarPeta(PASAR_ID).keys()].filter((k) => !SAHAM.ID.includes(k)), jml = Math.ceil(kode.length / SINYAL_PER);
  if (!(Number.isInteger(b) && b >= 0 && b < jml)) return null;
  const isi = kode.slice(b * SINYAL_PER, (b + 1) * SINYAL_PER), buka = sahamBuka("ID", now), d = {};
  await Promise.all(isi.map(async (k) => {
    try {
      const x = await sahamCandles(k, "ID", now, buka);
      const pr = x && sahamPerintah({ px: x.px, a: mtfAnalisa(x.c, x.live, x.px), b: bbAnalisa(x.c, x.live, x.px) });
      if (pr) d[k] = pr;
    } catch (e) {}
  }));
  return { ok: true, ts: now, b, jml, buka, lengkap: Object.keys(d).length >= isi.length * 0.6, d };
}
// Saran yang sama untuk kripto, dari candle harian OKX (cadangan Gate). Maks 15 koin per permintaan.
async function sinyalKripto(kode, now) {
  const d = {};
  await Promise.all(kode.map(async (k) => {
    try {
      const x = await mtfCandles(k, MTF.TF["1H"], now);
      if (!x) return;
      const px = (x.live || x.c[x.c.length - 1]).c, pr = sahamPerintah({ px, a: mtfAnalisa(x.c, x.live, px), b: bbAnalisa(x.c, x.live, px) });
      if (pr) d[k] = pr;
    } catch (e) {}
  }));
  return { ok: true, ts: now, lengkap: Object.keys(d).length >= kode.length * 0.6, d };
}
// Saran untuk saham AS & ETF di luar pantauan robot (yang dipantau sudah ada di saham_view). Maks 15 kode per permintaan.
async function sinyalAS(kode, now) {
  const d = {}, buka = sahamBuka("US", now);
  await Promise.all(kode.map(async (k) => {
    try {
      const x = await sahamCandles(k, "US", now, buka);
      const pr = x && sahamPerintah({ px: x.px, a: mtfAnalisa(x.c, x.live, x.px), b: bbAnalisa(x.c, x.live, x.px) });
      if (pr) d[k] = pr;
    } catch (e) {}
  }));
  return { ok: true, ts: now, buka, lengkap: Object.keys(d).length >= kode.length * 0.6, d };
}
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/perintah") return new Response(PERINTAH_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    if (url.pathname === "/order") return new Response(ORDER_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    if (url.pathname === "/api/m3" || url.pathname.startsWith("/api/m3/")) {
      const cors = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type, x-key", "access-control-max-age": "86400" };
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
      const r = await m3Api(request, env, url);
      const h = new Headers(r.headers);
      for (const [k, v] of Object.entries(cors)) h.set(k, v);
      return new Response(r.body, { status: r.status, headers: h });
    }
    if (url.pathname === "/manifest.webmanifest") {
      return new Response(JSON.stringify(MANIFEST), { headers: { "content-type": "application/manifest+json", "cache-control": "public, max-age=3600" } });
    }
    if (url.pathname === "/icon-192.png" || url.pathname === "/icon-512.png") {
      const b64 = url.pathname === "/icon-192.png" ? ICON_192 : ICON_512;
      const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      return new Response(bin, { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
    }
    if (url.pathname === "/sw.js") {
      return new Response(SW_JS, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" } });
    }
    if (!env.DB) return new Response('Binding D1 "DB" belum dipasang.', { status: 500 });
    if (url.pathname === "/" || url.pathname === "/dashboard") {
      return new Response(DASHBOARD_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (url.pathname === "/api/s123") {
      try { return json(await srCycle(env, SR.HALAMAN)); } catch (e) { return json({ error: e.message }); }
    }
    if (url.pathname === "/api/transaksi") return json(await semuaTransaksiSelesai(env));
    if (url.pathname === "/api/sinyal") {
      const koin = url.searchParams.has("koin") ? [...new Set(url.searchParams.get("koin").split(","))].filter((k) => /^[A-Z0-9]{1,15}$/.test(k)).sort().slice(0, 15) : null;
      const saham = url.searchParams.has("saham") ? [...new Set(url.searchParams.get("saham").split(","))].filter((k) => /^[A-Z0-9]{1,6}(-[A-Z])?$/.test(k)).sort().slice(0, 15) : null;
      if ((koin && !koin.length) || (saham && !saham.length)) return json({ ok: false, error: "kode tidak dikenal" }, 400);
      const b = Number(url.searchParams.get("b") || 0), kunci = new Request(url.origin + "/api/sinyal?" + (koin ? "koin=" + koin.join(",") : saham ? "saham=" + saham.join(",") : "b=" + b)), cache = caches.default;
      const lama = await cache.match(kunci).catch(() => null);
      if (lama) return lama;
      const x = koin ? await sinyalKripto(koin, Date.now()) : saham ? await sinyalAS(saham, Date.now()) : await sinyalID(b, Date.now());
      if (!x) return json({ ok: false, error: "bagian tidak dikenal" }, 400);
      const res = new Response(JSON.stringify(x), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=" + (!x.lengkap ? 120 : koin || x.buka ? 1800 : 3600) } });
      if (ctx && ctx.waitUntil) ctx.waitUntil(cache.put(kunci, res.clone()).catch(() => null));
      return res;
    }
    if (url.pathname === "/api/daftar") { // daftar pasar, disimpan bersama supaya banyak ketukan tidak menambah permintaan ke bursa
      const jenis = url.searchParams.get("jenis");
      if (!["ID", "US", "KRIPTO", "LARIS_ID"].includes(jenis)) return json({ ok: false, error: "jenis tidak dikenal" }, 400);
      const kunci = new Request(url.origin + "/api/daftar?jenis=" + jenis), cache = caches.default;
      const lama = await cache.match(kunci).catch(() => null);
      if (lama) return lama;
      const now = Date.now(), buka = jenis === "KRIPTO" ? true : sahamBuka(jenis === "US" ? "US" : "ID", now);
      try {
        const d = await daftarPasar(env, jenis, now);
        if (!d.length) return json({ ok: false, error: "harga belum bisa diambil, coba lagi sebentar" }, 503);
        const umur = !buka ? 600 : jenis === "LARIS_ID" ? 180 : 60;
        const res = new Response(JSON.stringify({ ok: true, ts: now, buka, d }), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=" + umur } });
        if (ctx && ctx.waitUntil) ctx.waitUntil(cache.put(kunci, res.clone()).catch(() => null));
        return res;
      } catch (e) { return json({ ok: false, error: e.message }, 503); }
    }
    if (url.pathname === "/api/khusus") { // harga langsung pantauan khusus (SOXS, SOXL), disimpan 20 detik supaya hemat permintaan
      const kunci = new Request(url.origin + "/api/khusus"), cache = caches.default;
      const lama = await cache.match(kunci).catch(() => null);
      if (lama) return lama;
      const now = Date.now(), harga = {};
      await Promise.all(Object.keys(SAHAM.KHUSUS_US).map(async (kode) => {
        const x = await sahamCandles(kode, "US", now, sahamBuka("US", now));
        if (x) harga[kode] = { nat: x.px, chg: x.prev > 0 ? x.px / x.prev - 1 : null, pxTs: x.pxTs };
      }));
      const res = new Response(JSON.stringify({ ok: true, ts: now, harga }), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=20" } });
      if (Object.keys(harga).length && ctx && ctx.waitUntil) ctx.waitUntil(cache.put(kunci, res.clone()).catch(() => null));
      return res;
    }
    if (url.pathname === "/api/omega") {
      try { return json(await omegaRingkas(env)); } catch (e) { return json({ ok: false, error: e.message }, 500); }
    }
    if (url.pathname === "/api/chain") {
      const kunci = new Request(url.origin + "/api/chain?" + url.searchParams.toString()), cache = caches.default;
      const lama = url.searchParams.get("segar") ? null : await cache.match(kunci).catch(() => null);
      if (lama) return lama;
      let isi; try { isi = await chainData(env, url); } catch (e) { isi = { ok: false, error: "blockchain: " + (e && e.message || e) }; }
      const res = new Response(JSON.stringify(isi), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": isi.ok ? "public, max-age=120" : "no-store" } });
      ctx && ctx.waitUntil && ctx.waitUntil(cache.put(kunci, res.clone()).catch(() => null));
      return res;
    }
    if (url.pathname === "/api/analisa") {
      const kunci = new Request(url.origin + "/api/analisa?" + url.searchParams.toString()), cache = caches.default;
      const lama = await cache.match(kunci).catch(() => null);
      if (lama) return lama;
      const res = new Response(JSON.stringify(await analisaHarga(env, url)), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=900" } });
      ctx && ctx.waitUntil && ctx.waitUntil(cache.put(kunci, res.clone()).catch(() => null));
      return res;
    }
    if (url.pathname === "/api/kombinasi") {
      const kunci = new Request(url.origin + "/api/kombinasi?" + url.searchParams.toString()), cache = caches.default;
      const lama = await cache.match(kunci).catch(() => null);
      if (lama) return lama;
      const res = new Response(JSON.stringify(await kombLaporan(env, url)), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=600" } });
      ctx && ctx.waitUntil && ctx.waitUntil(cache.put(kunci, res.clone()).catch(() => null));
      return res;
    }
    if (url.pathname === "/api/harga-dipegang") {
      const kunci = new Request(url.origin + "/api/harga-dipegang"), cache = caches.default;
      const lama = await cache.match(kunci).catch(() => null);
      if (lama) return lama;
      let x; try { x = await hargaDipegang(env); } catch (e) { return json({ ok: false, error: e.message }, 503); }
      const res = new Response(JSON.stringify(x), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=15" } });
      ctx && ctx.waitUntil && ctx.waitUntil(cache.put(kunci, res.clone()).catch(() => null));
      return res;
    }
    if (url.pathname === "/api/grafik") {
      const kunci = new Request(url.origin + "/api/grafik?" + url.searchParams.toString()), cache = caches.default;
      const lama = await cache.match(kunci).catch(() => null);
      if (lama) return lama;
      const kd = String(url.searchParams.get("kode") || "").toLowerCase(), hx = (url.searchParams.get("pasar") || "KRIPTO") === "KRIPTO" ? await bacaHargaEx(env.DB) : {};
      const res = new Response(JSON.stringify(await grafikHarga(env, url, { ex: hx[kd + "_idr"] })), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=20" } });
      ctx && ctx.waitUntil && ctx.waitUntil(cache.put(kunci, res.clone()).catch(() => null));
      return res;
    }
    if (url.pathname === "/api/state") {
      try { return json(await getState(env)); } catch (e) {
        const habis = /daily row|exceeded D1|free tier/i.test(e.message);
        return json({ error: habis ? "Jatah harian database Cloudflare (D1 gratis) habis. Bot berhenti dan lanjut sendiri pukul 07.00 WIB." : e.message }, 503);
      }
    }
    if (request.method === "POST" && url.pathname.startsWith("/api/")) {
      if (!authed(request, env)) return json({ error: "kunci salah atau ADMIN_KEY belum dipasang" }, 401);
      if (url.pathname === "/api/dompet") return json(await dompetUbah(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/toggle") {
        const cfg = await getCfg(env.DB);
        const next = cfg.running === "1" ? "0" : "1";
        const now = Date.now();
        await env.DB.batch([
          cfgStmt(env.DB, "running", next),
          env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(now, "YOU", next === "1" ? "RESUME" : "PAUSE", "-", next === "1" ? "bot dijalankan lagi" : "bot dijeda (exit tetap dikelola)")
        ]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/dokter") { await ensureSchema(env.DB); return json({ ok: true, dokter: await dokterRun(env, { now: Date.now(), manual: true }) }); }
      if (url.pathname === "/api/run") return json(await runCycle(env, "manual"));
      if (url.pathname === "/api/eval") { const db = env.DB; await ensureSchema(db); const txt = await evaluatorRun(env, db, Date.now(), await getCfg(db), true); return json({ ok: true, terkirim_ke_telegram: !!(env.TELEGRAM_TOKEN && env.TELEGRAM_CHAT_ID), rapor: String(txt || "").replace(/<[^>]+>/g, "") }); }
      if (url.pathname === "/api/tgtest") {
        if (!env.TELEGRAM_TOKEN) return json({ ok: false, error: "secret TELEGRAM_TOKEN belum ada di Cloudflare" });
        if (!env.TELEGRAM_CHAT_ID) return json({ ok: false, error: "secret TELEGRAM_CHAT_ID belum ada di Cloudflare" });
        try {
          const r = await fetch("https://api.telegram.org/bot" + String(env.TELEGRAM_TOKEN).trim() + "/sendMessage", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ chat_id: String(env.TELEGRAM_CHAT_ID).trim(), parse_mode: "HTML",
              text: "\u{1F6A8} <b>TES ALARM \u2014 " + APP_NAMA + "</b>\n\nKalau HP Anda berbunyi, notifikasi sudah siap.\nPesan seperti ini akan masuk setiap bot BELI / JUAL." })
          });
          const j = await r.json().catch(() => ({}));
          if (r.ok && j.ok) return json({ ok: true });
          const d = String(j.description || "HTTP " + r.status);
          const hint = /chat not found/i.test(d) ? " \u2192 TELEGRAM_CHAT_ID salah, atau Anda belum menekan Start di bot" : /unauthorized|not found/i.test(d) ? " \u2192 TELEGRAM_TOKEN salah, salin ulang dari BotFather" : /blocked/i.test(d) ? " \u2192 bot diblokir (Stop), buka bot lalu tekan Start" : "";
          return json({ ok: false, error: d + hint });
        } catch (e) {
          return json({ ok: false, error: e.message });
        }
      }
      if (url.pathname === "/api/hold/reset") return json({ ok: false, error: "HOLD sudah satu modal dengan bot utama. Reset lewat tombol reset akun utama." });
      if (url.pathname === "/api/hold/buy") return json(await holdBuy(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/hold/antre") return json(await antreTambah(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/hold/antre/batal") return json(await antreBatal(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/jual-tunggu") return json(await jualTungguTambah(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/jual-tunggu/batal") return json(await jualTungguBatal(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/jual") return json(await robotJualManual(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/hold/jual") return json(await holdJualManual(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/xdip/beli") return json(await xdipBeli(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/xdip/jual") return json(await xdipJual(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/saldo/tambah") return json(await saldoUbah(env, await request.json().catch(() => ({})), "tambah"));
      if (url.pathname === "/api/saldo/tarik") return json(await saldoUbah(env, await request.json().catch(() => ({})), "tarik"));
      if (url.pathname === "/api/saldo/keluar") return json(await saldoUbah(env, await request.json().catch(() => ({})), "keluar"));
      if (url.pathname === "/api/hold/cicil") return json(await holdCicil(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/hold/tambah") return json(await holdTambah(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/hold/toggle") {
        const c = await getCfg(env.DB);
        const next = c.hold_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "hold_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(Date.now(), "HOLD", next === "1" ? "RESUME" : "PAUSE", "-", next === "1" ? "HOLD dijalankan" : "HOLD dijeda (tidak beli baru, posisi tetap dipantau)")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/ppb/reset") { await ppbReset(env.DB); return json({ ok: true }); }
      if (url.pathname === "/api/ppb/toggle") {
        const next = (await getCfg(env.DB)).ppb_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "ppb_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'PRE-PUMP BUYER', ?, '-', ?)").bind(Date.now(), next === "1" ? "RESUME" : "PAUSE", next === "1" ? "pembeli dijalankan" : "pembeli dijeda (tidak beli baru, posisi tetap dijaga)")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/paus/toggle") {
        const next = (await getCfg(env.DB)).paus_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "paus_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'ROBOT PAUS', ?, '-', ?)").bind(Date.now(), next === "1" ? "RESUME" : "PAUSE", next === "1" ? "Robot Paus dijalankan" : "Robot Paus dijeda (tidak beli baru, posisi tetap dijaga)")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/ais/toggle") {
        const next = (await getCfg(env.DB)).ais_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "ais_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'AI SCORE', ?, '-', ?)").bind(Date.now(), next === "1" ? "RESUME" : "PAUSE", next === "1" ? "Robot AI Score dijalankan" : "Robot AI Score dijeda (tidak beli baru, posisi tetap dijaga)")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/macd/toggle") {
        const next = (await getCfg(env.DB)).macd_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "macd_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'MACD', ?, '-', ?)").bind(Date.now(), next === "1" ? "RESUME" : "PAUSE", next === "1" ? "robot MACD dijalankan" : "robot MACD dijeda (tidak beli baru, posisi tetap dijaga)")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/saham/toggle") {
        const next = (await getCfg(env.DB)).saham_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "saham_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'SAHAM', ?, '-', ?)").bind(Date.now(), next === "1" ? "RESUME" : "PAUSE", next === "1" ? "robot saham dijalankan" : "robot saham dijeda (tidak beli baru, posisi tetap dijaga)")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/saham/tahan") return json(await sahamTahan(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/hsaham/beli") return json(await hsahamBeliManual(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/hsaham/jual") return json(await hsahamJualManual(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/hsaham/toggle") {
        const next = (await getCfg(env.DB)).hsaham_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "hsaham_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'HOLD SAHAM', ?, '-', ?)").bind(Date.now(), next === "1" ? "RESUME" : "PAUSE", next === "1" ? "HOLD saham dijalankan" : "HOLD saham dijeda")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/bb/toggle") {
        const next = (await getCfg(env.DB)).bb_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "bb_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'BOLLINGER', ?, '-', ?)").bind(Date.now(), next === "1" ? "RESUME" : "PAUSE", next === "1" ? "Bollinger detector dijalankan" : "Bollinger detector dijeda (tidak beli baru, tangga posisi tetap dijaga)")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/mtf/toggle") {
        const next = (await getCfg(env.DB)).mtf_run === "0" ? "1" : "0";
        await env.DB.batch([cfgStmt(env.DB, "mtf_run", next), env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, 'TRADER 1H/2H/3H/1M', ?, '-', ?)").bind(Date.now(), next === "1" ? "RESUME" : "PAUSE", next === "1" ? "trader 1 jam/1 hari/1 minggu dijalankan" : "trader 1 jam/1 hari/1 minggu dijeda (tidak beli baru, posisi tetap dijaga)")]);
        return json({ running: next === "1" });
      }
      if (url.pathname === "/api/manual") return json(await manualBuy(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/perintah") return json(await perintahAksi(env, await request.json().catch(() => ({}))));
      if (url.pathname === "/api/accfilter") {
        const cfg = await getCfg(env.DB);
        const cur = +cfg.acc_min || 0;
        const next = cur === 0 ? 0.7 : cur < 0.8 ? 0.8 : 0;
        await env.DB.batch([
          cfgStmt(env.DB, "acc_min", next),
          env.DB.prepare("INSERT INTO log (ts, agent, action, pair, reason) VALUES (?, ?, ?, ?, ?)").bind(Date.now(), "YOU", "FILTER", "-", next ? `filter akurasi aktif: hanya masuk kalau kelompok sinyal terbukti >= ${next * 100}% (min ${CFG.SIG_MIN_N} sinyal)` : "filter akurasi dimatikan")
        ]);
        return json({ acc_min: next });
      }
      if (url.pathname === "/api/reset") {
        await resetAccount(env);
        return json({ ok: true });
      }
    }
    return new Response("Not found", { status: 404 });
  },
  async scheduled(event, env, ctx) {
    // cron OMEGA terpisah (menit 7/22/37/52) supaya beban siklus bot tidak bertambah
    if (event && event.cron && event.cron !== "*/5 * * * *") { ctx.waitUntil(omegaCycle(env).catch((e) => console.error("omega", e)).then(() => srCycle(env, SR.CRON)).catch((e) => console.error("s123", e))); return; }
    ctx.waitUntil(runCycle(env, "cron").catch(async (e) => {
      console.error("siklus", e);
      try { await dokterRun(env, { now: Date.now(), darurat: { k: "siklus", msg: e.message } }); } catch (e2) { console.error("dokter", e2); }
    }));
  }
};
// ===================== VERSI APLIKASI =====================
var APP_VERSI = "v100";
var APP_NAMA = "OMEGA MASTER BRAIN";
var APP_TGL = "28 Des 2026";
var APP_BARU = [
  ["Ω", "Nama baru: OMEGA MASTER BRAIN v100 (sebelumnya Bot Kripto Brain v10)"],
  ["🧠", "Keputusan OMEGA: satu keputusan KUAT BELI / BELI / TAHAN / JUAL / KUAT JUAL per koin & saham, gabungan 4 jam + harian + tren BTC + Fear & Greed, dengan tingkat keyakinan"],
  ["📊", "Rapor akurasi OMEGA: setiap sinyal dicatat dan dinilai otomatis setelah 1, 7, 30 hari"],
  ["🛡️", "Bot utama & HOLD otomatis hanya membeli bila OMEGA tidak menolak (skor 4 jam / harian tidak negatif & tidak melawan tren)"],
  ["📲", "Telegram otomatis: KUAT BELI / KUAT JUAL baru, golden / death cross harian, paus BTC ≥ 1.000 BTC & ETH ≥ 5.000 ETH"],
  ["🐂", "Market Regime: setiap aset diberi rezim BULL / BEAR / SIDEWAYS / KRISIS. Saat KRISIS tidak ada keputusan beli, dan bot berhenti membeli kripto bila BTC krisis"],
  ["⚔️", "Debat AI Bull vs AI Bear di panel analisa grafik: semua argumen naik & turun ditimbang sebelum keputusan OMEGA"],
  ["⚖️", "Arbitrase antar bursa: selisih harga OKX / KuCoin / Gate setelah biaya (info)"],
  ["🐋", "Paus ETH: transfer ≥ 500 ETH di kartu Blockchain"],
  ["🥧", "Portofolio: alokasi kripto / saham AS / Indonesia / kas, aset terbesar, peringatan konsentrasi"],
  ["⛓️", "Terhubung ke blockchain Bitcoin & Ethereum (baca saja): jaringan, transaksi paus ≥ 50 BTC, saldo dompet dari alamat publik"],
  ["🔭", "Analisa otomatis 1 minggu · 2 minggu · 1 bulan di setiap grafik: rentang wajar, skenario naik/turun, level R/S"],
  ["🧭", "Sinyal kombinasi KDJ + BOLL + RSI + MACD + EMA 50/200 + Fibonacci, filter tren, jenuh beli/jual, laporan kuat beli/jual"],
  ["📈", "Grafik harga di semua tempat (watchlist, HOLD, transaksi, pembeli ramai): Bollinger, S1–S3/R1–R3, EMA 50/200 + golden/death cross, Fibonacci, tombol lapisan"],
  ["➕", "Cicil beli manual dengan jumlah pilihan sendiri (kripto, saham AS & Indonesia)"],
  ["✋", "HOLD manual saham AS & Indonesia: hanya Anda yang menjual; tombol Jual manual di setiap posisi"],
  ["📋", "Semua Transaksi: urut modal terbesar, jumlah koin per harga beli, ketuk untuk buka grafik"],
  ["🛠️", "Perbaikan: harga koin memakai bursa paling ramai (XANT dll. tidak lagi rugi palsu), grafik kripto 4 jam asli, PRE-PUMP BUYER dihapus, filter spread bot utama 0,3%"]
];
var MANIFEST = {
  name: APP_NAMA + " " + APP_VERSI + " \xB7 Hendra Perli",
  short_name: "Robot AI",
  description: "Pusat komando robot AI: kripto, saham Amerika & Indonesia (uang virtual)",
  start_url: "/?src=app",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  background_color: "#060a18",
  theme_color: "#070b1a",
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
};
var SW_JS = `
const C = 'kb-v2';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['/', '/icon-192.png']))); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && e.request.mode === 'navigate' && u.pathname === '/') { const cp = r.clone(); caches.open(C).then((c) => c.put('/', cp)); }
    return r;
  }).catch(() => caches.match(e.request.mode === 'navigate' ? '/' : e.request)));
});
`;
var ICON_192 = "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";
var ICON_512 = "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";
var DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>OMEGA MASTER BRAIN ${APP_VERSI}</title>
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
<meta name="theme-color" content="#070b1a">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Kripto Brain">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,500;0,600;0,700;0,800;1,800&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#060a18;--panel:#0d1430;--panel2:#111a3d;--ink:#eef2ff;--mute:#8d97bd;--line:#26346b;
  --scan:#ffb21c;--rug:#ff3b5c;--size:#9b6bff;--exec:#2fe36b;--logr:#ff7a1a;--eq:#2f8bff;
  --green:#2fe36b;--red:#ff4d5e;--gold:#ffd23f;--cyan:#38e1ff;
  --font:"Exo 2",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html{background:var(--bg)}
body{color:var(--ink);font:500 13px/1.4 var(--font);max-width:1180px;margin:0 auto;
  padding:calc(12px + env(safe-area-inset-top)) 12px 40px;
  background:radial-gradient(900px 500px at 85% -10%,#1b2a7a55,transparent 60%),radial-gradient(700px 500px at 0% 30%,#3a136055,transparent 60%),var(--bg);min-height:100vh}
button{font-family:var(--font)}
.up{color:var(--green)}.down{color:var(--red)}

/* ===== HEADER ===== */
.top{display:flex;align-items:center;gap:10px;margin-bottom:12px;position:relative}
.bot{flex:none;width:64px;height:64px;filter:drop-shadow(0 0 10px #38e1ff88)}
.brand{min-width:0;flex:1}
.brand h1{font:italic 800 25px/1.05 var(--font);letter-spacing:.3px;white-space:nowrap}
.brand h1 b{color:var(--gold);text-shadow:0 0 14px #ffd23f88}
.brand .s1{font-weight:600;font-size:14px;display:flex;align-items:center;gap:6px;margin-top:3px}
.brand .s1 i{display:inline-flex;gap:2px;align-items:flex-end;height:12px}
.brand .s1 i u{display:block;width:3px;background:var(--cyan);border-radius:1px}
.brand .s2{color:#c5cbe6;font-size:11.5px;margin-top:2px}
.coins{display:flex;gap:6px;flex:none}
.tright{display:flex;flex-direction:column;align-items:flex-end;gap:7px;flex:none}
.ceo{text-align:right;line-height:1.15;white-space:nowrap}
.ceo b{display:block;font:800 13px var(--font);color:var(--gold);text-shadow:0 0 10px #ffd23f66}
.ceo span{display:block;font:800 11px var(--font);letter-spacing:2.5px;color:var(--cyan);text-shadow:0 0 10px #38e1ff66;margin-top:2px}
.coin{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:800 17px var(--font);color:#fff;
  border:2px solid #ffffff30;box-shadow:0 0 14px var(--c),inset 0 -4px 8px #0004;background:var(--c)}

/* ===== KARTU ===== */
.card{background:linear-gradient(180deg,#111a3dcc,#0b1129ee);border:1.5px solid var(--line);border-radius:18px;padding:14px;
  box-shadow:0 0 0 1px #ffffff08 inset,0 0 22px #2f8bff22}
.hero{border-color:#3b56c8;box-shadow:0 0 24px #2f6bff44,0 0 0 1px #ffffff10 inset;position:relative;overflow:hidden}
.hrow{display:flex;gap:14px;align-items:center}
#toggle{flex:none;width:74px;height:74px;border-radius:50%;border:4px solid var(--gold);background:#05070f;color:#fff;font-size:26px;cursor:pointer;
  box-shadow:0 0 18px #ffd23f99,inset 0 0 14px #ffd23f33;transition:.2s}
#toggle.off{border-color:var(--mute);box-shadow:none;color:var(--mute)}
.hmid{flex:1;min-width:0}
.st{display:flex;align-items:center;gap:8px;font-weight:700;font-size:19px;flex-wrap:wrap}
.dot{width:11px;height:11px;border-radius:50%;background:var(--green);box-shadow:0 0 10px var(--green)}
.off .dot{background:var(--mute);box-shadow:none}
.paper{font-size:13px;font-weight:800;color:#fff;background:#5b2bd6;border:1.5px solid #b48cff;border-radius:999px;padding:1px 12px;box-shadow:0 0 12px #9b6bff88}
.tag{display:inline-block;margin-top:7px;font-size:11.5px;font-weight:700;letter-spacing:.4px;color:var(--gold);border:1.5px solid var(--gold);border-radius:8px;padding:2px 9px;box-shadow:0 0 10px #ffd23f44}
.sub{color:#c5cbe6;font-size:12px;margin-top:6px}
#spark{flex:none;width:130px;height:62px}
.stats{display:grid;grid-template-columns:1.7fr 1fr 1fr 1fr 1.5fr;margin-top:14px;background:#0a1026;border:1.5px solid #2c3d85;border-radius:14px;padding:10px 4px}
.stat{text-align:center;border-left:1px solid #2c3d85;padding:0 4px;min-width:0}
.stat:first-child{border:none;text-align:left;padding-left:10px}
.stat b{display:block;font-size:24px;font-weight:800;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stat:first-child b{font-size:26px}
.stat small{color:#c5cbe6;font-size:11.5px}
.err{background:#3a0f1c;color:#ff9aa6;border:1px solid #ff4d5e;border-radius:10px;padding:8px;margin-top:10px;font-size:12px;display:none}
#install{display:none;font-weight:700;font-size:12px;margin-top:10px;width:100%;padding:10px;border-radius:12px;border:1.5px solid var(--gold);background:#2a2208;color:var(--gold);cursor:pointer}

/* ===== KPI ===== */
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}
.kpi{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;border:1.5px solid var(--k);background:linear-gradient(135deg,color-mix(in srgb,var(--k) 14%,#0b1129),#0b1129);box-shadow:0 0 14px color-mix(in srgb,var(--k) 35%,transparent)}
.kpi svg{flex:none;width:30px;height:30px;color:#dfe6ff}
.kpi small{display:block;font-size:12px;font-weight:600;color:#dfe6ff}
.kpi b{font-size:21px;font-weight:800;line-height:1.1}

/* ===== GRID ===== */
.grid{display:grid;grid-template-columns:1.15fr 1fr;gap:12px;margin-top:12px;align-items:start}
.col{display:grid;gap:12px;min-width:0}
.sec{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:18px;font-weight:700;margin-bottom:10px}
.sec span:last-child{font-size:12px;color:var(--mute);font-weight:600}
.sec svg{width:22px;height:22px;vertical-align:-4px;margin-right:6px}

/* ===== AGEN ===== */
.agent{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:16px;margin-bottom:9px;border:2px solid var(--a);
  background:linear-gradient(90deg,color-mix(in srgb,var(--a) 22%,#0b1129),#0b1129 80%);box-shadow:0 0 14px color-mix(in srgb,var(--a) 40%,transparent)}
.txov{position:fixed;inset:0;z-index:80;background:#050816f2;display:none;flex-direction:column}
.txov.on{display:flex}
.swkh{border:1.5px solid #ffd23f;border-radius:14px;padding:4px 10px;margin:8px 0 10px;background:#ffd23f0d}.swkh .sh{margin:6px 0 2px;color:#ffd23f}.dpc{display:flex;gap:5px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}.dpc::-webkit-scrollbar{display:none}.dpc button{flex:1 0 auto;padding:10px 8px;border-radius:11px;border:1.5px solid #2c3d85;background:#0a1026;color:#c5cbe6;font:700 12.5px var(--font)}.dpc button.on{border-color:var(--cyan);background:#0c2a3c;color:#fff}.dpf{display:grid;grid-template-columns:1fr auto;gap:7px;margin:8px 0 4px}.dpf input,.dpf select{min-width:0;font:600 14px var(--font);padding:9px 11px;border-radius:10px;border:1.5px solid #2c3d85;background:#0a1026;color:#fff}.dpr{display:grid;grid-template-columns:32px minmax(0,1fr) 62px auto;align-items:center;gap:9px;padding:10px 2px;border-bottom:1px solid #1d2856;cursor:pointer}.dpr:last-child{border:none}.dpr .ci{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-size:9.5px;font-weight:800;color:#fff;background:var(--c)}.dpr b{display:block;font-size:14.5px}.dpr small{display:block;color:var(--mute);font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dpr .r{text-align:right;font-variant-numeric:tabular-nums}.dpr .r small{font-weight:700}.dpr .r small.up{color:var(--green)}.dpr .r small.down{color:var(--red)}.dpr svg{width:62px;height:28px;display:block}.belc{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}#blN{margin-top:0}.belc button{flex:1 1 auto;padding:8px 10px;border-radius:10px;border:1.5px solid #22306a;background:#0a1026;color:#c5cbe6;font:700 12.5px var(--font)}.zmbar{display:flex;justify-content:flex-end;align-items:center;gap:6px;margin:0 0 6px}.zmbar span{margin-right:auto;font-size:12px;color:var(--mute)}.zmbar button{min-width:44px;height:38px;padding:0 12px;background:#0a1026;border:1.5px solid #22306a;color:#fff;border-radius:10px;font-weight:800;font-size:17px;touch-action:manipulation}.zmbar button:disabled{opacity:.35}.zmbar button[data-z="0"]{font-size:13px}#curve{touch-action:pan-y}.grbox{position:relative;margin:4px 0 8px}.grbox canvas{width:100%;height:300px;display:block;touch-action:none}
.grtf{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 10px}.grtf button{background:#0a1026;border:1.5px solid #22306a;color:#c5cbe6;border-radius:10px;padding:8px 0;font-weight:800;font-size:14px}.grtf button.on{border-color:#2fe36b;color:#fff;background:#0c2418}
.grtop{display:flex;justify-content:space-between;align-items:flex-end;gap:8px;margin:2px 0 8px}.grtop b{font-size:24px}.grly{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}.grly button{background:#0a1026;border:1.5px solid #22306a;color:#7f8bb8;border-radius:999px;padding:5px 11px;font-size:12.5px;font-weight:700}.grly button.on{border-color:#38e1ff;color:#fff;background:#0c1d33}
.an .anh{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}.an .anh button{background:#0a1026;border:1.5px solid #22306a;color:#c5cbe6;border-radius:10px;padding:8px 0;font-weight:800;font-size:13.5px}.an .anh button.on{border-color:#38e1ff;color:#fff;background:#0c1d33}
.an .anl{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;margin-top:8px}.an .anl div{background:#0a1026;border-radius:10px;padding:6px 8px}.an .anl b{display:block;font-size:13px}
.an .ans{margin-top:8px;padding:8px 10px;border-radius:10px;font-size:12.5px;line-height:1.45}
.kb{margin:4px 0 10px;padding:12px;border-radius:14px;border:1.5px solid #22306a;background:#0a1026}
.kb .kbh{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.kb .kbl{font-size:20px;font-weight:900;letter-spacing:.3px}
.kb .kbj{font-size:11.5px;font-weight:800;padding:3px 8px;border-radius:8px;background:#ffd23f;color:#1a1400}
.kb .kbbar{position:relative;height:10px;border-radius:6px;margin:10px 0 4px;background:linear-gradient(90deg,#ff4d6d,#ff9a5a 30%,#ffd23f 50%,#8fe36b 70%,#2fe36b)}.kb .kbbar i{position:absolute;top:-4px;width:4px;height:18px;border-radius:2px;background:#fff;box-shadow:0 0 6px #fff}
.kb .kbsc{display:flex;justify-content:space-between;font-size:10.5px;color:var(--mute)}
.kb .kbr{display:grid;grid-template-columns:52px 1fr auto;gap:8px;align-items:center;padding:7px 0;border-top:1px solid #1d2856;font-size:12.5px}.kb .kbr b{font-size:13px}.kb .kbr em{font-style:normal;font-weight:800;font-size:12px;padding:2px 7px;border-radius:7px}
.kbp{background:rgba(47,227,107,.16);color:#2fe36b}.kbn{background:rgba(255,77,109,.16);color:#ff6b8a}.kb0{background:#1d2856;color:#c5cbe6}
.kl .klg{margin:10px 0 2px;font-size:12.5px;font-weight:800;letter-spacing:.3px}.kl .klr{display:grid;grid-template-columns:minmax(0,1fr) 70px 54px 46px;gap:6px;align-items:center;padding:8px 2px;border-bottom:1px solid #1d2856;font-size:13px;cursor:pointer}
.kl .klr:active{background:#16204a}.kl .klr small{color:var(--mute);font-size:11px}
.grsr{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:12.5px;margin:0 0 8px}.grsr span{display:flex;justify-content:space-between;padding:4px 8px;border-radius:8px;background:#0a1026}.grsr .s b{color:#2fe36b}.grsr .r b{color:#ff6b8a}
.grinfo{font-size:12.5px;color:var(--mute);min-height:34px;line-height:1.4}
.dpo{padding:0 2px 11px;border-bottom:1px solid #1d2856}.dpo:last-child{border:none}.dpr.id{border:none;padding-bottom:5px}.dpo small{display:block;font-size:11.5px;line-height:1.4;color:#a9b2d8;margin-bottom:6px}.dpo div{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.dpa{min-height:40px;border-radius:10px;border:1.5px solid #2c3d85;background:#0a1026;color:#c5cbe6;font:800 13px var(--font);touch-action:manipulation}.dpa.BELI.on{background:#2fe36b;border-color:#2fe36b;color:#04150a}.dpa.JUAL.on{background:#ff4d5e;border-color:#ff4d5e;color:#1a0205}.dpa.TAHAN.on{background:#ffd23f;border-color:#ffd23f;color:#1a1400}.dpa:disabled{opacity:.5}
.gklik:active{background:#16204a}.wl .wrow.klik{cursor:pointer}.wl .wrow.klik:active{background:#16204a}
.jtov{position:fixed;inset:0;z-index:95;background:#050816c9;display:none;align-items:flex-end;justify-content:center}.jtov.on{display:flex}
.jtbox{width:100%;max-width:560px;background:#0b1129;border:1.5px solid var(--gold);border-bottom:0;border-radius:20px 20px 0 0;padding:16px 16px 26px;font-size:14px;line-height:1.45}.jtbox .hd{display:flex;justify-content:space-between;align-items:center;font-size:18px;font-weight:800;margin-bottom:6px}.jtbox .hd button{background:none;border:1.5px solid #3b4a8a;color:#fff;border-radius:10px;padding:6px 12px;font-size:15px}
.jtbox input{width:100%;box-sizing:border-box;margin:10px 0 8px;padding:13px 12px;border-radius:12px;border:1.5px solid #3b4a8a;background:#0a1026;color:#fff;font-size:18px;font-weight:700}#jtC{display:flex;flex-wrap:wrap;gap:6px}#jtC button{background:#0a1026;border:1.5px solid #22306a;color:#fff;border-radius:10px;padding:9px 10px;font-size:13px;font-weight:700}
#jtEst{margin:10px 0;min-height:40px}#jtNote{color:var(--mute);font-size:12.5px;margin-top:10px}#jtGo{width:100%;padding:14px;border-radius:13px;border:0;background:var(--gold);color:#141414;font-weight:800;font-size:16px}#jtGo:disabled{opacity:.6}
.btns .jtBuka{border-color:var(--gold);color:#fff}.txrow .jtBuka{display:block;width:100%;margin-top:8px;padding:9px 10px;border-radius:10px;border:1.5px solid var(--gold);background:#ffd23f1a;color:#fff;font-weight:800;font-size:13.5px}
.jtin{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding:8px 10px;border:1.5px dashed var(--gold);border-radius:11px;font-size:13px}.jtin small{color:var(--gold)}.jtin .jtX{flex:none;background:none;border:1.5px solid #3b4a8a;color:#fff;border-radius:9px;padding:6px 10px;font-size:12.5px;font-weight:700}
.txhd{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #22306a}
.txhd b{font-size:18px}.txhd button{background:none;border:1.5px solid #3b4a8a;color:#fff;border-radius:10px;padding:6px 12px;font-size:15px}
.txbody{overflow:auto;padding:10px 14px 40px;flex:1}
.txsum{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
.txsum div{background:#0a1026;border:1px solid #22306a;border-radius:10px;padding:8px;text-align:center}.txsum b{display:block;font-size:16px}.txsum small{color:var(--mute);font-size:11px}
.txrow{background:#0a1026;border:1px solid #22306a;border-left:4px solid var(--c,#3b4a8a);border-radius:12px;padding:9px 11px;margin-bottom:8px}
.txrow .a{display:flex;justify-content:space-between;align-items:center;gap:8px}.txrow .a b{font-size:15px}
.txrow .rb{font-size:10.5px;font-weight:800;letter-spacing:.4px;padding:1px 7px;border-radius:6px;background:#1a2350;color:#c5cbe6}
.txrow .m{font-size:12px;color:var(--mute);margin-top:3px;line-height:1.35}
.txrow .txJual{display:block;width:100%;margin-top:8px;padding:9px 10px;border-radius:10px;border:1.5px solid var(--red,#ff4d6d);background:rgba(255,77,109,.12);color:#fff;font-weight:800;font-size:13.5px}
.txrow .txJual:disabled{opacity:.55}
.agent:last-child{margin-bottom:0}
/* ===== Robot avatar (Pusat Komando) ===== */
.rbot{flex:none;width:66px;height:72px;filter:drop-shadow(0 0 10px var(--a))}
.rbot svg{width:100%;height:100%;overflow:visible}
.rbot .mata{transform-box:fill-box;transform-origin:center;animation:kedip 4.2s infinite}
.rbot .mata2{animation-delay:.08s}
.rbot .ant{animation:nyala 1.4s ease-in-out infinite}
.rbot.gerak svg{animation:goyang 2.2s ease-in-out infinite}
.rbot.tidur .ant{animation:none;opacity:.25}
.rbot.tidur svg{opacity:.75}
@keyframes kedip{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}
@keyframes nyala{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes goyang{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-2px) rotate(-3deg)}75%{transform:translateY(-1px) rotate(3deg)}}
.bubble{position:relative;margin-top:5px;background:#0a1026;border:1.5px solid var(--a);border-radius:10px;padding:5px 8px;font-size:12px;color:#fff;line-height:1.3}
.bubble:before{content:"";position:absolute;left:-7px;top:9px;border:6px solid transparent;border-right-color:var(--a);border-left:0}
.rnum{font-size:10.5px;color:var(--mute);font-weight:700;letter-spacing:.5px}
[data-sub].subhide{display:none !important}
.agent.pilih{cursor:pointer}.agent.aktif{outline:2px solid #fff;outline-offset:2px}
.agent .ang{font-size:15px;font-weight:800}
.trseg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px}
.trseg button{padding:9px 4px;border-radius:11px;border:1.5px solid #2c3d85;background:#0a1026;color:#c5cbe6;font-size:12px;font-weight:700}
.trseg button.on{background:#ff3fd8;border-color:#ff3fd8;color:#fff;box-shadow:0 0 12px #ff3fd877}
.col>*,.grid>*{min-width:0}
.agent .ico{flex:none;width:54px;height:54px;border-radius:13px;display:grid;place-items:center;background:var(--a);box-shadow:0 0 14px var(--a),inset 0 -6px 10px #0003}
.agent .ico svg{width:30px;height:30px;color:#fff}
.agent .bd{flex:1;min-width:0}
.agent h3{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:18px;font-weight:800;letter-spacing:.3px}
.badge{font-size:11px;font-weight:700;color:var(--a);border:1.5px solid var(--a);border-radius:7px;padding:0 7px;letter-spacing:.5px}
.agent p{font-size:12px;color:#dfe6ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.agent .rule{color:var(--a);font-weight:700}
.agent .now{color:#fff;white-space:normal}
.agent .chev{flex:none;color:#fff;font-size:22px;opacity:.85}

/* ===== WATCHLIST ===== */
.wl{display:grid;gap:2px}
.wrow{display:grid;grid-template-columns:30px 1fr auto 62px;align-items:center;gap:8px;padding:6px 2px;border-bottom:1px solid #1d2856}
.wrow:last-child{border:none}
.pk{font-size:10px;font-weight:800;border-radius:6px;padding:1px 6px;margin-left:4px;vertical-align:2px;letter-spacing:.4px}
.pk.BELI{background:#2fe36b;color:#04150a;box-shadow:0 0 8px #2fe36b88}.pk.JUAL{background:#ff4d5e;color:#fff;box-shadow:0 0 8px #ff4d5e88}.pk.TAHAN{background:#ffd23f;color:#1a1400}
.pkw{display:block;font-size:10.5px;color:var(--mute);font-weight:600;margin-top:1px;line-height:1.25}
.wrow .ci{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:10px;font-weight:800;color:#fff;background:var(--c);box-shadow:0 0 8px var(--c)}
.wrow b{font-size:14px;font-weight:700}
.wrow .px{font-weight:700;font-size:13.5px;text-align:right;font-variant-numeric:tabular-nums}
.wrow .ch{font-weight:800;font-size:13.5px;text-align:right}
.empty{color:var(--mute);font-size:12.5px;padding:6px 0}

/* ===== KURVA ===== */
.curvebox{display:grid;grid-template-columns:58px 1fr;gap:6px;height:170px}
.yax{display:flex;flex-direction:column;justify-content:space-between;font-size:11.5px;font-weight:700;color:#dfe6ff;text-align:right}
#curve{width:100%;height:170px;display:block;border-left:1px solid #33427c;border-bottom:1px solid #33427c}
.cfoot{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mute);margin-top:6px}

/* ===== TOMBOL CEPAT ===== */
.quick{display:grid;grid-template-columns:repeat(9,1fr);gap:10px;margin-top:12px}
.quick a{text-decoration:none}
.quick button,.quick a{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 8px;border-radius:14px;border:2px solid var(--q);
  background:linear-gradient(135deg,color-mix(in srgb,var(--q) 16%,#0b1129),#0b1129);color:#fff;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 0 12px color-mix(in srgb,var(--q) 40%,transparent)}
.quick svg{width:24px;height:24px;color:var(--q);flex:none}
.quick button:disabled{opacity:.5}

/* ===== KANTOR AI ===== */
.kantor{position:relative;border-radius:14px;overflow:hidden;background:linear-gradient(#dcdfd9 0 86px,#8ba7bb 86px);color:#15232f;margin-bottom:12px}
.kantor svg{display:block;width:100%}
.kmeja{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));row-gap:10px;margin-top:-14px;position:relative}
.kmeja button{all:unset;box-sizing:border-box;cursor:pointer;min-width:0;-webkit-tap-highlight-color:transparent}
.kmeja button span{display:flex;align-items:center;justify-content:center;gap:4px;font-size:11px;font-weight:700;padding:3px 1px;background:#f3f6f7;color:#15232f;white-space:nowrap}
.kmeja button i{flex:none;width:7px;height:7px;border-radius:50%;background:#0fa563}
.kmeja button.diam i{background:#8b9aa7}
.kmeja button.on span{background:#12303f;color:#fff}
.kmeja button:focus-visible{outline:3px solid #12303f;outline-offset:-3px}
.kkata{position:relative;margin:14px 12px 8px;background:#fff;border-radius:14px;padding:10px 13px;min-height:88px;box-sizing:border-box}
.kkata:after{content:'';position:absolute;left:50%;bottom:-9px;margin-left:-10px;border:10px solid transparent;border-bottom:0;border-top-color:#fff}
.kkata div{display:flex;justify-content:space-between;align-items:center;gap:8px}
.kkata b{font-size:15px}.kkata small{display:block;font-size:12px;color:#4d606f}
.kkata p{margin:5px 0 0;font-size:13.5px;line-height:1.4;overflow-wrap:anywhere}
#kStat{font-size:11px;font-weight:800;color:#fff;border-radius:99px;padding:3px 9px;white-space:nowrap}
.kantor .kof,.kantor .diam .kon{display:none}.kantor .diam .kof{display:inline}
.kantor.malam:before{content:'';position:absolute;inset:0;background:#0a1430;opacity:.6;z-index:1;pointer-events:none}
.kantor.malam .kkata{z-index:2}
.kantor.malam .kmeja button span{position:relative;z-index:2}
@keyframes kKetik{50%{transform:translateY(-3px)}}
@keyframes kKedip{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes kToleh{0%,60%,100%{transform:none}70%,90%{transform:translateX(2.5px) rotate(3deg)}}
@keyframes kBatang{50%{transform:scaleY(.6)}}
.kl{animation:kKetik .5s infinite}.kr{animation:kKetik .5s .25s infinite}
.km{animation:kKedip 4s var(--d,0s) infinite;transform-box:fill-box;transform-origin:center}
.kh{animation:kToleh 6s var(--d,0s) infinite}
.kb rect{animation:kBatang 2.4s infinite;transform-box:fill-box;transform-origin:bottom}.kb rect:nth-child(2n){animation-delay:.9s}
.diam .kl,.diam .kr,.diam .kh,.diam .kb rect{animation:none}
.kdaftar summary{cursor:pointer;font-size:13.5px;font-weight:700;padding:11px 12px;border:1.5px solid #2c3d85;border-radius:12px;background:#0a1026;margin-bottom:10px}
@media(prefers-reduced-motion:reduce){.kantor *{animation:none !important}}

/* ===== KANTOR 3D ===== */
.k3{border-radius:14px;overflow:hidden;background:#070b1a;margin-bottom:12px;border:1.5px solid #2c3d85}
.k3[hidden]{display:none}
#k3v{position:relative;height:min(126vw,570px);overflow:hidden}
#k3c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}
#k3l{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.k3t,.k3b{position:absolute;left:0;top:0;white-space:nowrap}
.k3t{font-size:9.5px;font-weight:700;color:#15232f;background:#ffffffe8;border-radius:5px;padding:0 4px}
.k3b{font-size:11.5px;font-weight:700;color:#fff;background:#0b7a4b;border-radius:9px;padding:4px 8px;opacity:0;transition:opacity .25s;max-width:230px;overflow:hidden;text-overflow:ellipsis}
#k3Beli{position:absolute;left:12px;right:12px;top:12px;background:#0b7a4b;color:#fff;border:2px solid #5dffa5;border-radius:14px;padding:10px 14px;text-align:center;opacity:0;transform:translateY(-130%);transition:.4s;pointer-events:none}
#k3Beli.on{opacity:1;transform:none}
#k3Beli b{display:block;font-size:20px}#k3Beli span{font-size:12px}
#k3Info{padding:11px 13px 4px;min-height:76px;box-sizing:border-box}
#k3Info b{display:flex;align-items:center;gap:8px;font-size:15px}#k3Info span{font-size:12px;color:var(--mute)}
#k3Info em{font-style:normal;font-size:10.5px;color:#fff;border-radius:99px;padding:2px 8px}
#k3Info p{margin:3px 0 0;font-size:13px;line-height:1.4;overflow-wrap:anywhere}
.k3r{display:flex;gap:6px;padding:8px 10px 10px}
.k3r button{flex:1;font:700 12px var(--font);color:#fff;background:#14204c;border:1.5px solid #2c3d85;border-radius:10px;padding:10px 4px;white-space:nowrap;cursor:pointer}
.k3.penuh{position:fixed;inset:0;z-index:60;margin:0;border:0;border-radius:0;display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom)}
.k3.penuh #k3v{flex:1;height:auto;min-height:0}.k3.penuh #k3c{touch-action:none}
.kantor[hidden],.note[hidden]{display:none}

/* ===== FLOW / TRADE / LOG ===== */
.flow{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
.chip{border:1.5px solid #2c3d85;border-radius:12px;padding:9px;background:#0a1026}
.chip b{font-size:15px}
.chip.flag{border-color:var(--scan);box-shadow:0 0 12px #ffb21c55}
.chip small{display:block;color:var(--mute);font-size:11.5px}
.pipe{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}
.pipe div{border:1.5px solid #2c3d85;border-radius:12px;padding:9px;background:#0a1026}
.pipe small{font-size:10.5px;color:var(--mute);display:block}
.pipe b{font-size:18px}
.trade{border:1.5px solid #2c3d85;border-radius:14px;padding:11px;background:#0a1026;margin-bottom:9px}
.pbtn{display:block;text-align:center;text-decoration:none;font:800 14px var(--font);padding:12px;margin-bottom:10px;border-radius:12px;border:2px solid var(--cyan);background:#0c1d2e;color:var(--cyan)}
.laba{display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding:8px 10px;border-radius:10px;border:1.5px solid currentColor;background:#0b1430;font-weight:800;font-size:13px}
.laba b{font-size:18px;text-align:right}.laba small{display:block;font-size:10.5px;font-weight:600;color:var(--mute)}.laba b small{font-size:12px;color:inherit}
.pact{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.pact a{text-align:center;text-decoration:none;font:800 13px var(--font);padding:10px;border-radius:10px;border:1.5px solid var(--red);color:var(--red);background:#2a0e16}
.pact a+a{border-color:var(--gold);color:var(--gold);background:#2a2208}
.trade.live{border-color:var(--exec);box-shadow:0 0 12px #2fe36b44}
.trade .t{display:flex;justify-content:space-between;align-items:center}
.trade .t b{font-size:18px}
.kv{display:grid;grid-template-columns:70px 1fr;font-size:12.5px;margin-top:6px;row-gap:3px}
.kv span:nth-child(odd){color:var(--mute)}
.why{color:var(--logr) !important}
.lbadge{font-size:10px;font-weight:700;color:var(--size);border:1.5px solid var(--size);border-radius:6px;padding:0 5px;vertical-align:2px}
.log{max-height:520px;overflow:auto}
.row{display:grid;grid-template-columns:44px 66px 1fr;gap:8px;padding:8px 0;border-bottom:1px solid #1d2856;font-size:12.5px}
.row .a{font-size:10px;font-weight:700;border:1.5px solid currentColor;border-radius:6px;text-align:center;height:max-content;padding:1px 0}
.row em{display:block;font-style:normal;color:var(--mute);font-size:11.5px}
.btns{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.btns button{font-size:12.5px;font-weight:700;border:1.5px solid #2c3d85;background:#0a1026;color:#fff;border-radius:10px;padding:8px 12px;cursor:pointer}
.foot{color:var(--mute);font-size:11px;text-align:center;margin-top:16px}
.m3link{display:flex;justify-content:center;align-items:center;gap:8px;margin:0 0 12px;padding:12px;border-radius:14px;border:2px solid var(--green);
  background:linear-gradient(90deg,#0f3a1d,#0b1129);color:#fff;font-weight:800;font-size:14.5px;text-decoration:none;box-shadow:0 0 14px #2fe36b66}
.m3link span{color:var(--green);font-size:20px;line-height:1}
.grow{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #1d2856}
.grow:last-child{border:none}
.grow .gi{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:15px;background:#0a1026;border:1.5px solid var(--g);box-shadow:0 0 8px var(--g)}
.grow .gb{flex:1;min-width:0}
.grow b{font-size:13.5px}
.grow small{display:block;color:var(--mute);font-size:11.5px}
.grow .gs{font-size:10.5px;font-weight:800;color:var(--g);border:1.5px solid var(--g);border-radius:7px;padding:1px 7px;flex:none}
.sc{font-weight:800;font-size:11px;border-radius:6px;padding:0 5px;margin-left:4px}
.sc.KUAT{color:#04210e;background:var(--green)}.sc.SEDANG{color:#2a1d00;background:var(--gold)}.sc.LEMAH{color:#fff;background:#4a5380}
.phead{display:flex;justify-content:space-between;align-items:center;gap:8px}
.phead b{display:block;font-size:20px;font-weight:800;letter-spacing:.3px}.phead small{color:var(--mute);font-size:11px}
.pdon{font-size:11px;font-weight:700;border-radius:999px;padding:4px 10px;background:#0f3a24;color:var(--green);white-space:nowrap}
.pdon.off{background:#3a2c0f;color:var(--gold)}
.pdk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
.pdk div{background:#16224a;border-radius:12px;padding:10px}.pdk b{display:block;font-size:24px}.pdk small{color:#c5cbe6;font-size:11.5px}
.pdc{background:#16224a;border-radius:12px;padding:11px 12px;margin-top:8px}
.pdc .r{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;color:#c5cbe6}
.pdc .r+.r{margin-top:6px}.pdc .r>b{font-size:16px;color:#fff}.pdc .sk{font-size:20px !important}
.pdc .bd{font-size:11px;font-weight:800;border-radius:999px;padding:3px 10px;color:var(--b);background:color-mix(in srgb,var(--b) 18%,transparent)}
.pdc .bar{height:7px;border-radius:4px;background:#33406e;margin:7px 0;overflow:hidden}.pdc .bar i{display:block;height:100%;background:var(--green);border-radius:4px}
.mform{display:grid;gap:8px;margin-top:6px}
.holdc{border-color:#2a7fa8;box-shadow:0 0 22px #38e1ff33}
.holdc .sbig b{font-size:22px}
.hbtc{margin-top:10px;padding:9px 11px;border-radius:12px;border:1.5px solid var(--g);background:#0a1026;font-size:12.5px;box-shadow:0 0 10px color-mix(in srgb,var(--g) 40%,transparent)}
.hbtc b{color:var(--g)}
.hrow4{grid-template-columns:minmax(0,1fr) 74px 50px 74px}
.hc{display:grid;grid-template-columns:minmax(0,1fr) 74px 50px 74px;gap:6px;align-items:center;padding:7px 0;border-bottom:1px solid #1d2856;font-size:12px}
.hc span:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}
.hc small{display:block;color:var(--mute);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hs{font-size:9.5px;font-weight:800;border-radius:5px;padding:0 5px;margin-left:4px;border:1.2px solid currentColor}
.supbar{position:relative;height:6px;border-radius:3px;background:linear-gradient(90deg,#ff4d5e 0 18%,#2fe36b 18% 45%,#1d2856 45%);margin-top:4px}
.lad{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:8px}
.lad div{border:1.5px solid #2c3d85;border-radius:9px;padding:5px 6px;background:#070d22;font-size:11px;text-align:center}
.lad div b{display:block;font-size:11.5px}
.lad .ok{border-color:var(--g2);box-shadow:0 0 8px var(--g2)}
.lad small{color:var(--mute);font-size:10px}
.supbar i{position:absolute;top:-3px;width:3px;height:12px;border-radius:2px;background:#fff;box-shadow:0 0 6px #fff}
.mform input{width:100%;font:600 14px var(--font);padding:10px 12px;border-radius:10px;border:1.5px solid #2c3d85;background:#0a1026;color:#fff}
.mform input::placeholder{color:#6b75a0}
.mform #mGo,.mform .mgo{font:800 14px var(--font);padding:11px;border-radius:12px;border:2px solid var(--gold);background:#2a2208;color:var(--gold);cursor:pointer}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.seg button{font:700 12px var(--font);padding:9px 6px;border-radius:10px;border:1.5px solid #2c3d85;background:#0a1026;color:#c5cbe6;cursor:pointer}
.seg button.on{border-color:var(--cyan);color:#fff;background:#0c1d2e;box-shadow:0 0 10px #38e1ff55}
.sbig{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.sbig b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sbig div{border:1.5px solid #ff3fd8;border-radius:14px;padding:10px;background:#1a0f2e;box-shadow:0 0 12px #ff3fd844}
.sbig div:last-child{border-color:#38e1ff;background:#0c1d2e;box-shadow:0 0 12px #38e1ff44}
.sbig b{display:block;font-size:26px;font-weight:800}
.sbig small{font-size:11px;color:#c5cbe6}
.sh{font-size:12px;font-weight:700;color:#c5cbe6;margin:12px 0 4px;letter-spacing:.3px}
.srow{display:grid;grid-template-columns:minmax(0,1fr) 52px 58px 62px;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid #1d2856;font-size:12.5px}
.srow span:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}
.srow.h{color:var(--mute);font-size:10.5px;border-bottom:1px solid #2c3d85}
.bar2{height:5px;border-radius:3px;background:#1d2856;margin-top:3px;overflow:hidden}
.bar2 i{display:block;height:100%;background:linear-gradient(90deg,#ff3fd8,#2fe36b)}
.st2{font-size:10px;font-weight:800;border:1.5px solid currentColor;border-radius:6px;padding:0 5px}
.note{font-size:11.5px;color:var(--mute);margin-top:10px;line-height:1.45}
.nav{display:none}

/* ===== HP ===== */
@media(max-width:759px){
  html,body{overflow-x:hidden}
  body{padding:calc(10px + env(safe-area-inset-top)) 10px calc(86px + env(safe-area-inset-bottom))}
  .bot{width:52px;height:52px}
  .brand h1{font-size:21px}
  .brand .s1{font-size:12.5px}
  .brand .s2{font-size:10.5px}
  .tright{position:absolute;right:0;top:0;gap:6px}
  .coins{gap:4px}
  .ceo b{font-size:11.5px}
  .ceo span{font-size:10px;letter-spacing:2px}
  .coin{width:24px;height:24px;font-size:12px;border-width:1.5px}
  .top{padding-right:4px}
  .brand .s1{padding-right:0}
  .hrow{gap:11px}
  #toggle{width:58px;height:58px;font-size:20px;border-width:3px}
  .st{font-size:16px;gap:6px}
  .paper{font-size:11px;padding:0 8px}
  .tag{font-size:9.5px;padding:1px 6px}
  .sub{font-size:11px}
  #spark{display:none}
  .stats{grid-template-columns:.8fr .8fr .8fr 1.6fr;row-gap:8px;padding:10px 2px}
  .stat:last-child b{font-size:16px;line-height:1.45}
  .stat:first-child{grid-column:1 / -1;text-align:center;padding:0 0 8px;border-bottom:1px solid #2c3d85}
  .stat:first-child b{font-size:28px}
  .stat:nth-child(2){border:none}
  .stat b{font-size:19px}
  .stat small{font-size:10.5px}
  .kpis{grid-template-columns:1fr 1fr;gap:8px}
  .kpi{padding:9px 10px;gap:8px}
  .kpi svg{width:24px;height:24px}
  .kpi small{font-size:11px}
  .kpi b{font-size:18px}
  .grid{grid-template-columns:minmax(0,1fr);gap:10px;margin-top:10px}
  .col{gap:10px}
  .agent{padding:9px 10px;gap:10px}
  .agent .ico{width:44px;height:44px;border-radius:11px}
  .agent .ico svg{width:24px;height:24px}
  .agent h3{font-size:15.5px}
  .badge{font-size:10px}
  .agent p{font-size:11.5px}
  .quick{grid-template-columns:1fr 1fr 1fr;gap:8px}
  .nav button{font-size:10.5px}
  .quick button,.quick a{font-size:13.5px;padding:10px 6px}
  .pipe{grid-template-columns:1fr 1fr}
  .flow{grid-template-columns:1fr 1fr}
  .log{max-height:none}
  .row{grid-template-columns:40px 60px 1fr;gap:6px}
  [data-tab]:not(.on){display:none !important}
  .col:not(:has(.on)){display:none}
  .nav{display:flex;position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:20;background:#0b1129f2;
    border:1.5px solid #2c3d85;border-radius:18px;padding:6px;gap:4px;box-shadow:0 0 20px #2f8bff33,0 -4px 18px #0008;backdrop-filter:blur(8px)}
  .nav button{flex:1;border:1.5px solid transparent;background:none;color:#dfe6ff;font-size:11.5px;font-weight:600;padding:6px 0;border-radius:13px;
    display:flex;flex-direction:column;align-items:center;gap:2px;position:relative;cursor:pointer}
  .nav svg{width:22px;height:22px}
  .nav button.on{border-color:var(--green);background:#0f3a1d;color:#fff;box-shadow:0 0 12px #2fe36b66}
  .nav i{position:absolute;top:1px;right:calc(50% - 22px);font-style:normal;background:var(--green);color:#04210e;font-weight:800;font-size:10px;border-radius:8px;padding:0 5px;display:none}
}
@media(display-mode:standalone){#install{display:none !important}}
</style>
</head>
<body>

<div class="top" data-tab="home">
  <svg class="bot" viewBox="0 0 64 64" aria-hidden="true">
    <defs><linearGradient id="bg1" x1="0" x2="1"><stop offset="0" stop-color="#e9f1ff"/><stop offset="1" stop-color="#9fb2d8"/></linearGradient>
    <linearGradient id="vz" x1="0" x2="1"><stop offset="0" stop-color="#ff3fd8"/><stop offset="1" stop-color="#38e1ff"/></linearGradient></defs>
    <path d="M12 30c0-12 9-21 20-21s20 9 20 21v6c0 9-7 16-16 16h-8c-9 0-16-7-16-16z" fill="url(#bg1)"/>
    <rect x="15" y="24" width="34" height="13" rx="6.5" fill="#0a0f24"/>
    <rect x="18" y="27" width="28" height="7" rx="3.5" fill="url(#vz)"/>
    <circle cx="10" cy="32" r="5" fill="#2f8bff" stroke="#e9f1ff" stroke-width="2"/>
    <text x="10" y="34.5" font-size="5.5" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">AI</text>
    <path d="M24 52h16l3 8H21z" fill="#7f93bd"/>
  </svg>
  <div class="brand">
    <h1 style="font-size:clamp(17px,5.2vw,24px);line-height:1.02">Ω OMEGA<br><b>MASTER BRAIN</b></h1>
    <div class="s1"><i><u style="height:5px"></u><u style="height:8px"></u><u style="height:12px"></u></i>Trading AI Otomatis <button id="verBtn" type="button" style="margin-left:6px;padding:1px 8px;border-radius:999px;border:1.5px solid #ffd23f;background:#1a1400;color:#ffd23f;font-weight:900;font-size:12px;vertical-align:middle">${APP_VERSI}</button></div>
    <div class="s2">Analisis · Sinyal · Eksekusi · 15 Agen AI</div>
  </div>
  <div class="tright">
  <div class="coins" aria-hidden="true">
    <span class="coin" style="--c:#f7931a">₿</span>
    <span class="coin" style="--c:#6c7cff">Ξ</span>
    <span class="coin" style="--c:#1a1f3a;color:#3df5c4">≋</span>
    <span class="coin" style="--c:#c9a227">Ð</span>
  </div>
  <div class="ceo"><b>CEO Hendra Perli</b><span>ROBOT AI</span></div>
  </div>
</div>


<div class="card hero" id="hdr" data-tab="home">
  <div class="hrow">
    <button id="toggle" aria-label="Jeda / jalankan">❚❚</button>
    <div class="hmid">
      <div class="st" id="status"><span class="dot"></span><span id="stxt">memuat…</span><span class="paper">PAPER</span></div>
      <div class="tag" id="srcTag">EXECUTOR · OKX/KUCOIN/GATE</div>
      <div class="sub">Setiap trade punya alasan</div>
    </div>
    <svg id="spark" viewBox="0 0 130 62" preserveAspectRatio="none"></svg>
  </div>
  <div class="stats">
    <div class="stat"><b id="eq">–</b><small>Saldo</small></div>
    <div class="stat" id="trBox" style="cursor:pointer"><b id="tr">–</b><small>Trades ›</small></div>
    <div class="stat" id="wnBox" style="cursor:pointer"><b id="wn" class="up">–</b><small>Menang ›</small></div>
    <div class="stat" id="lsBox" style="cursor:pointer"><b id="ls" class="down">–</b><small>Kalah ›</small></div>
    <div class="stat"><b id="pl">–</b><small>Total PnL</small></div>
  </div>
  <div style="display:flex;gap:8px;margin:6px 0"><button style="flex:1;padding:8px;border-radius:8px;border:0;background:#2a6b4f;color:#fff;font-weight:600" onclick="saldoUbah(1)">+ Tambah saldo</button><button style="flex:1;padding:8px;border-radius:8px;border:0;background:#6b2a2a;color:#fff;font-weight:600" onclick="saldoUbah(-1)">Tarik saldo</button><button style="flex:1;padding:8px;border-radius:8px;border:0;background:#5a4a1e;color:#fff;font-weight:600" onclick="saldoKeluar()">Pengeluaran</button></div>
  <div class="err" id="err"></div>
  <button id="install">⬇ Pasang di layar utama HP</button>
</div>

<div id="brief" data-tab="home" style="display:none;margin:0 0 12px"></div>
<div id="btcHati" data-tab="home" style="display:none;margin:0 0 12px;padding:12px 14px;border:1.5px solid #ff4d6d;border-radius:16px;background:rgba(255,77,109,.12);font-size:13px;line-height:1.45"></div>
<div class="kpis" data-tab="home">
  <div class="kpi" style="--k:#ff3fd8">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="M15 9l6-6M17 3h4v4"/></svg>
    <div><small>Akurasi Sinyal</small><b id="kAcc" style="color:#ff7ae6">–</b><small id="kAccN" style="font-size:10px;color:var(--mute)"></small></div></div>
  <div class="kpi" style="--k:#38e1ff">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20v-5M9 20v-8M14 20v-6M19 20v-11M3 11l6-5 4 3 8-6M17 3h4v4"/></svg>
    <div><small>PnL Hari Ini</small><b id="kDay">–</b></div></div>
  <div class="kpi" style="--k:#9fb2d8">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2"/></svg>
    <div><small>Total Trade ›</small><b id="kTot">–</b></div></div>
  <div class="kpi" style="--k:#2fe3c8">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v4c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 10v4c0 1.7 3.6 3 8 3s8-1.3 8-3v-4M4 14v4c0 1.7 3.6 3 8 3s8-1.3 8-3v-4"/></svg>
    <div><small>Win Rate ›</small><b id="kWr" style="color:#2fe3c8">–</b></div></div>
</div>

<div class="grid">
  <div class="col">
    <div class="card" data-tab="home" style="border-color:#ffd23f;box-shadow:0 0 22px rgba(255,210,63,.18)">
      <div class="sec"><span>Ω Keputusan OMEGA</span><button id="omRef" style="background:none;border:1px solid #22306a;color:#c5cbe6;border-radius:8px;padding:3px 9px;font-size:12px">↻ muat ulang</button></div>
      <div class="note" style="margin:0 0 8px">Satu keputusan per koin/saham dari gabungan sinyal 4 jam + harian (KDJ, BOLL, RSI, MACD, EMA 50/200, Fibonacci) + tren BTC + Fear &amp; Greed. Dicatat & dinilai otomatis.</div>
      <div class="trseg" id="omSeg" style="grid-template-columns:repeat(3,1fr)"><button type="button" data-p="KRIPTO">Kripto</button><button type="button" data-p="US">Saham AS</button><button type="button" data-p="ID">Indonesia</button></div>
      <div class="kl" id="omIsi"><div class="empty">Memuat…</div></div>
    </div>
    <div class="card" data-tab="home" style="border-color:#38e1ff">
      <div class="sec"><span>🥧 Portofolio · alokasi &amp; eksposur</span></div>
      <div class="note" style="margin:0 0 6px">Semua posisi dari semua robot dan beli manual, dikelompokkan per pasar dan per aset.</div>
      <div id="ptIsi"><div class="empty">Memuat…</div></div>
    </div>
    <div class="card" data-tab="home" style="border-color:#b07aff">
      <div class="sec"><span>⚖️ Arbitrase antar bursa</span></div>
      <div class="note" style="margin:0 0 6px">Selisih harga koin yang sama di OKX, KuCoin dan Gate (volume ≥ Rp2 miliar di kedua bursa).</div>
      <div class="kl" id="arIsi"><div class="empty">Memuat…</div></div>
    </div>
    <div class="card" data-tab="home" style="border-color:#f7931a">
      <div class="sec"><span>⛓️ Blockchain</span><button id="chRef" style="background:none;border:1px solid #22306a;color:#c5cbe6;border-radius:8px;padding:3px 9px;font-size:12px">↻ muat ulang</button></div>
      <div class="note" style="margin:0 0 8px">Data langsung dari jaringan Bitcoin & Ethereum. Hanya membaca: tidak ada private key, tidak bisa memindahkan dana.</div>
      <div id="chIsi"><div class="empty">Memuat data blockchain…</div></div>
      <div class="sh" style="margin-top:12px">👛 Dompet saya (alamat publik)</div>
      <div id="chDompet"></div>
      <div class="mform" style="margin-top:8px">
        <input id="chAlamat" aria-label="Alamat dompet" placeholder="Alamat publik BTC (bc1…) atau ETH (0x…)" autocomplete="off" autocapitalize="off" spellcheck="false">
        <input id="chNama" aria-label="Nama dompet" placeholder="Nama (opsional), mis. Dompet Trust">
        <button id="chTambah" class="mgo">Pantau dompet ini</button>
        <div class="note">⚠️ Masukkan <b>alamat publik</b> saja. JANGAN PERNAH memasukkan seed phrase (12/24 kata) atau private key di aplikasi mana pun.</div>
      </div>
    </div>
    <div class="card" data-tab="home" style="border-color:#38e1ff">
      <div class="sec"><span>🧭 Laporan Sinyal Kombinasi</span><button id="klRefresh" style="background:none;border:1px solid #22306a;color:#c5cbe6;border-radius:8px;padding:3px 9px;font-size:12px">↻ muat ulang</button></div>
      <div class="note" style="margin:0 0 8px">KDJ + BOLL + RSI + MACD + EMA 50/200 + Fibonacci digabung jadi satu skor BUY / HOLD / SELL, plus deteksi jenuh beli, jenuh jual, dan golden / death cross.</div>
      <div class="trseg" id="klSeg" style="grid-template-columns:repeat(3,1fr)"><button type="button" data-p="KRIPTO">Kripto</button><button type="button" data-p="US">Saham AS</button><button type="button" data-p="ID">Indonesia</button></div>
      <div class="kl" id="klIsi"><div class="empty">Memuat…</div></div>
    </div>
    <div class="card" data-tab="home" style="border-color:#ff7a1a">
      <div class="sec"><span>🔥 Naik 1–3% · Pembeli Ramai</span><span id="rmAge"></span></div>
      <div id="rmNow"></div>
      <div id="rmHist"></div>
      <div class="note">Dicek tiap 5 menit: naik 1–3% (15 menit / 1 jam), pembeli ≥ 60%, volume di atas rata-rata.</div>
    </div>
    <div class="card" data-tab="home">
      <div class="sec"><span><svg viewBox="0 0 24 24" fill="none" stroke="#38e1ff" stroke-width="2"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M2 12h3M19 12h3"/></svg>KANTOR AI</span><span>16 karyawan</span></div>
      <div class="k3" id="k3" hidden>
        <div id="k3v"><canvas id="k3c" role="img" aria-label="Kantor 3D berisi 16 karyawan robot AI"></canvas><div id="k3l"></div><div id="k3Beli"></div></div>
        <div id="k3Info"></div>
        <div class="k3r"><button id="k3Penuh">⛶ Layar penuh</button><button id="k3Demo">▶ Contoh BUY</button><button id="k3Reset">↺ Kamera</button></div>
      </div>
      <div class="kantor" id="kantor">
        <svg viewBox="0 0 360 88" aria-hidden="true"><defs><linearGradient id="kHd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd8de"/></linearGradient><linearGradient id="kBd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c4ced6"/></linearGradient></defs>
          <rect x="12" y="9" width="88" height="54" rx="3" fill="#bfe0ee"/><path d="M14 15h84" stroke="#fff" stroke-width="2.5"/><path d="M14 21h84" stroke="#fff" stroke-width="2.5"/><path d="M14 27h84" stroke="#fff" stroke-width="2.5"/><path d="M14 33h84" stroke="#fff" stroke-width="2.5"/><path d="M14 39h84" stroke="#fff" stroke-width="2.5"/><path d="M14 45h84" stroke="#fff" stroke-width="2.5"/><path d="M14 51h84" stroke="#fff" stroke-width="2.5"/><path d="M14 57h84" stroke="#fff" stroke-width="2.5"/><rect x="12" y="9" width="88" height="54" rx="3" fill="none" stroke="#a5adab" stroke-width="3"/>
          <rect x="114" y="8" width="132" height="60" rx="5" fill="#12303f"/><text id="kSaldo" x="124" y="25" font-size="13" font-weight="800" fill="#fff"></text><polyline id="kGaris" fill="none" stroke="#5dffa5" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="257" y="9" width="90" height="54" rx="2" fill="#a88a63"/><path d="M260 12h84v21h-84zM260 36h84v21h-84z" fill="#7d6545"/><rect x="262" y="14" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="271" y="14" width="7" height="18" rx="1" fill="#8fc4dc"/><rect x="280" y="14" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="289" y="14" width="7" height="18" rx="1" fill="#c9b79a"/><rect x="298" y="14" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="307" y="14" width="7" height="18" rx="1" fill="#8fc4dc"/><rect x="316" y="14" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="325" y="14" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="334" y="14" width="7" height="18" rx="1" fill="#c9b79a"/><rect x="262" y="38" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="271" y="38" width="7" height="18" rx="1" fill="#c9b79a"/><rect x="280" y="38" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="289" y="38" width="7" height="18" rx="1" fill="#8fc4dc"/><rect x="298" y="38" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="307" y="38" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="316" y="38" width="7" height="18" rx="1" fill="#c9b79a"/><rect x="325" y="38" width="7" height="18" rx="1" fill="#f1f4f5"/><rect x="334" y="38" width="7" height="18" rx="1" fill="#8fc4dc"/>
        </svg>
        <div class="kmeja" id="kMeja"></div>
        <div class="kkata"><div><b id="kNama"></b><span id="kStat"></span></div><small id="kTugas"></small><p id="kKata"></p></div>
        <svg id="kDepan" viewBox="0 -8 360 188" aria-hidden="true"></svg>
      </div>
      <div class="note" style="margin:-4px 0 12px"><span id="kInfo"></span> · ketuk karyawan untuk melihat pekerjaannya</div>
      <div id="dewan"></div>
      <details class="kdaftar"><summary>Rincian kerja semua agen</summary><div id="agents"></div></details>
    </div>

    <div class="card holdc" data-tab="hold">
      <div class="sec"><span><svg viewBox="0 0 24 24" fill="none" stroke="#38e1ff" stroke-width="2.2"><path d="M3 20h18M5 16l4-5 4 3 6-8"/><path d="M4 13h16" stroke-dasharray="2 2"/></svg>Super Sistem HOLD</span><span id="hAge"></span></div>
      <div class="note" style="margin:-4px 0 10px">Beli bertahap di <b style="color:var(--green)">support S1 · S2 · S3</b> (30% · 30% · 40%), <b style="color:var(--gold)">dijual hanya oleh Anda</b> (Jual semua sekarang atau 🎯 Jual tunggu). R1 · R2 · R3 cuma acuan. Satu modal dengan bot utama.</div>
      <div class="sbig"><div style="border-color:#38e1ff;background:#0c1d2e"><b id="hEq" style="font-size:20px;line-height:31px">–</b><small>dana bot bersama · <span id="hPnl"></span></small></div><div><b id="hAcc">–</b><small id="hAccN">akurasi (trade untung)</small></div></div>
      <div class="hbtc" id="hBtc"></div>
      <div class="sh">Posisi dipegang (<span id="hOn">0</span>)</div><div id="hOpen"></div>
      <div class="sh">Beli manual HOLD</div>
      <div class="mform">
        <input id="hbPair" aria-label="Koin" placeholder="Koin, mis. SOL (atau ketuk di daftar bawah)" autocapitalize="characters" autocomplete="off">
        <input id="hbNom" aria-label="Nominal" inputmode="numeric" placeholder="Nominal Rp (kosong = beli bertahap otomatis)">
        <button id="hbGo" class="mgo">Beli untuk HOLD</button>
        <input id="hbTgt" aria-label="Harga tunggu" inputmode="decimal" placeholder="Harga tunggu Rp (kosong = support S1)">
        <button id="hbAntre" class="mgo" style="border-color:var(--cyan);background:#0c1d2e;color:var(--cyan)">⏳ Masuk daftar tunggu</button>
        <div class="note">Nominal diisi: dibeli semua sekarang, lalu bisa Anda cicil (tambah beli) kapan saja dengan jumlah pilihan sendiri lewat tombol ➕ Cicil beli di kartu posisi. Dikosongkan: anggaran 25% saldo bersama, 30% dibeli sekarang dan sisanya otomatis di support berikutnya. Robot tidak menjual, hanya Anda yang menjual (tanpa stop loss). Beli manual tidak menunggu tren naik.<br><b style="color:var(--cyan)">Daftar tunggu</b>: belum dibeli sekarang. Bot mengecek tiap 5 menit dan membeli otomatis begitu harga turun ke harga tunggu, walau tren koin turun. Berlaku 14 hari, bisa dibatalkan.</div>
      </div>
      <div class="sh">⏳ Daftar tunggu beli (<span id="hAn">0</span>)</div><div id="hAntre"></div>
      <div class="sh">Pantauan area support</div>
      <div class="srow h hrow4"><span>koin · status</span><span>S1</span><span>ke S1</span><span>R1</span></div>
      <div id="hCand"></div>
      <div class="sh">Riwayat HOLD</div><div id="hHist"></div>
      <div class="btns"><button id="hTog">jeda HOLD</button></div>
      <div class="note" id="hNote"></div>
    </div>
    <div class="card holdc" data-tab="hold" style="border-color:#ff8a3d">
      <div class="sec"><span>📈 HOLD Saham AS &amp; Indonesia</span><small id="hsTs"></small></div>
      <div class="note" style="margin:-4px 0 10px">Beli bertahap di <b style="color:var(--green)">support S1 · S2 · S3</b> (30% · 30% · 40%), jual bertahap di <b style="color:var(--gold)">resistance R1 · R2 · R3</b>. Hanya saham tren naik, hanya saat bursa buka. Satu modal dengan bot utama.</div>
      <div id="hsInfo" class="note"></div>
      <div class="sh">Posisi dipegang (<span id="hsN">0</span>)</div><div id="hsOpen"></div>
      <div class="sh">✋ Beli HOLD manual</div>
      <div class="mform">
        <input id="hsKode" aria-label="Kode saham" placeholder="Kode saham, mis. BBCA atau AAPL (atau ketuk di daftar bawah)" autocapitalize="characters" autocomplete="off">
        <input id="hsNom" aria-label="Nominal" inputmode="numeric" placeholder="Nominal Rp, mis. 2.000.000">
        <button id="hsGo" class="mgo">Beli HOLD manual</button>
        <div class="note">Posisi manual <b>hanya dijual oleh Anda</b> lewat tombol Jual. Agen AI tidak akan menjual (tanpa stop loss, tanpa jual otomatis di R1·R2·R3, tanpa batas hari) dan tidak menambah beli. Beli lagi kode yang sama = tambah posisi. Saham Indonesia dibeli per lot (100 lembar). Bursa tutup: dicatat di harga penutupan terakhir. Satu modal dengan bot utama.</div>
      </div>
      <div class="sh">Pantauan area support</div>
      <div class="srow h hrow4"><span>saham · status</span><span>S1</span><span>ke S1</span><span>R1</span></div>
      <div id="hsCand"></div>
      <div class="sh">Riwayat HOLD saham</div><div id="hsHist"></div>
      <div class="btns"><button id="hsTog">jeda HOLD saham</button></div>
      <div class="note" id="hsNote"></div>
    </div>

    <div class="card" data-tab="flow" id="srCard" style="border-color:#4ff0c0">
      <div class="sec"><span>🧭 Agen S1 · S2 · S3</span><span id="srInfo"></span></div>
      <div class="trseg" id="srSeg" style="grid-template-columns:repeat(4,1fr)"><button type="button" data-f="0" class="on">Semua</button><button type="button" data-f="1">Dekat S1</button><button type="button" data-f="2">Dekat S2</button><button type="button" data-f="3">Dekat S3</button></div>
      <input id="srCari" placeholder="cari koin, mis. BTC" style="width:100%;box-sizing:border-box;margin:8px 0">
      <div id="srList"><div class="empty">Memuat…</div></div>
      <div class="note">Support dari candle harian. "Dekat" = harga paling jauh 2% dari level itu. Merah = sudah ditembus harga. Ketuk koin untuk membuka grafik.</div>
    </div>

    <div class="card" data-tab="flow">
      <div class="phead"><div><b>PUMP DETECTOR</b><small>HARGA RUPIAH · DATA GATE</small></div><span id="pdOn" class="pdon"></span></div>
      <div class="pdk">
        <div><b id="pdN">–</b><small>Koin dipindai</small></div>
        <div><b id="pdP" style="color:var(--green)">–</b><small>Pre-pump</small></div>
        <div><b id="pdB" style="color:var(--gold)">–</b><small>Breakout</small></div>
      </div>
      <div class="sh">Kandidat pump teratas</div>
      <div id="pdList"></div>
      <div class="sh">Hasil nyata setelah 4 jam</div>
      <div id="pdStat"></div>
      <div class="note"><b>PRE-PUMP</b>: volume melonjak, harga mulai naik dekat puncak 4 jam. <b>BREAKOUT</b>: menembus puncak 4 jam. <b>AKUMULASI</b>: volume naik, harga masih diam. <b>PANTAU</b>: baru mulai ramai. Skor bukan persen peluang untung. PRE-PUMP dan AKUMULASI menjadi kandidat Pre-Pump Buyer 3% di atas.</div>
    </div>
    <div class="card" data-tab="flow">
      <div class="sec"><span>Screener · Live Flow</span><span id="age"></span></div>
      <div class="flow" id="flow"></div>
      <div class="pipe">
        <div><small>⚠ DIFILTER</small><b id="pf">–</b><small id="pf2"></small></div>
        <div><small>◆ SIZER</small><b id="ps">–</b><small id="ps2"></small></div>
        <div><small>✎ LOGGER</small><b id="pl2">–</b><small>tiap baris ada alasan</small></div>
        <div><small>● SALDO</small><b id="pe">–</b><small>sejak mulai</small></div>
      </div>
    </div>

    <div class="card" data-tab="log">
      <div class="sec"><span>Log</span><span id="lc"></span></div>
      <div class="log" id="log"></div>
      <div class="btns">
        <button id="runNow">▶ jalankan 1 siklus sekarang</button>
        <button id="reset">↺ reset akun paper</button>
        <button id="tgTest">🔔 kirim tes Telegram</button>
      </div>
    </div>
  </div>

  <div class="col">
    <div class="card" data-tab="home">
      <div class="sec"><span><svg viewBox="0 0 24 24" fill="none" stroke="#2fe36b" stroke-width="2.2"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>Proteksi Super Sistem</span><span id="gStat"></span></div>
      <div id="guards"></div>
    </div>

    <div class="card" data-tab="home" style="border-color:#4ff0c0">
      <div class="phead"><div><b>🩺 AI DOKTER</b><small>MENDETEKSI & MEMBETULKAN KESALAHAN · TIAP 5 MENIT</small></div><span id="dkOn" class="pdon off">MENUNGGU</span></div>
      <div class="note" id="dkInfo"></div>
      <div id="dkCek"></div>
      <details class="kdaftar" style="margin-top:12px"><summary>📜 Temuan & perbaikan (<span id="dkN">0</span>)</summary><div id="dkHist"></div></details>
      <details class="kdaftar"><summary>⚙️ Apa yang boleh dibetulkan sendiri</summary><div class="note">Dibetulkan sendiri: kas yang tidak cocok dengan riwayat transaksi, catatan posisi yang tidak lengkap, posisi yang sudah habis terjual tapi masih terbuka, simpanan data rusak, sinyal menggantung, dan titik palsu di grafik saldo. Robot yang gagal 2× dikosongkan simpanannya lalu dicoba lagi. Hanya dilaporkan: hal yang jawabannya tidak pasti, harga koin yang hilang, dan error di kode. Tidak pernah: membeli atau menjual, mengubah aturan robot, atau menyentuh order uang asli.</div></details>
      <div class="btns"><button id="dkGo">Periksa sekarang</button></div>
    </div>

    <div class="card" data-tab="home" style="border-color:var(--cyan)">
      <div class="sec"><span>⏳ Daftar Harga Tunggu</span><span id="anN"></span></div>
      <div id="anList"></div>
    </div>

    <div class="card" data-tab="home" id="dpCard">
      <div class="sec"><span>📋 Daftar Pasar</span><span id="dpJam"></span></div>
      <div class="dpc" id="dpSeg"><button data-d="ID">Saham</button><button data-d="KRIPTO">Kripto</button><button data-d="US">Saham AS</button><button data-d="LARIS">🔥 Terlaris</button></div>
      <div class="dpf" id="dpAlat"><input id="dpCari" aria-label="Cari kode atau nama" placeholder="Cari kode atau nama" autocomplete="off" autocapitalize="characters"><select id="dpUrut" aria-label="Urutkan"><option value="n">Teramai</option><option value="up">Naik</option><option value="dn">Turun</option><option value="az">A-Z</option></select></div>
      <div id="dpList"></div>
      <div class="btns"><button id="dpLagi" style="display:none;flex:1">Tampilkan lebih banyak</button></div>
      <div class="note" id="dpInfo"></div>
    </div>

    <div class="card" data-tab="home">
      <div class="sec"><span><svg viewBox="0 0 24 24" fill="#ffd23f"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z"/></svg>Watchlist Kripto (IDR)</span><span id="wage"></span></div>
      <div class="wl" id="watch"></div>
    </div>

    <div class="card" data-tab="home">
      <div class="sec"><span><svg viewBox="0 0 24 24" fill="#ff8a3d"><path d="M3 20h18v-2H3zM5 16h3V9H5zm5.5 0h3V4h-3zM16 16h3v-5h-3z"/></svg>Watchlist Saham</span><span id="swage"></span></div>
      <div class="trseg" id="swSeg" style="grid-template-columns:1fr 1fr;margin:0 0 8px"><button data-w="US">🇺🇸 Amerika</button><button data-w="ID">🇮🇩 Indonesia</button></div>
      <div class="note" id="swInfo" style="margin:0 0 6px"></div>
      <div class="wl" id="swatch"></div>
      <details class="kdaftar" style="margin-top:8px"><summary id="swMore">Lihat semua</summary><div class="wl" id="swatch2"></div></details>
    </div>

    <div class="card" data-tab="home">
      <div class="sec"><span><svg viewBox="0 0 24 24" fill="none" stroke="#dfe6ff" stroke-width="2.4"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>Kurva Saldo</span><b id="cpct" style="font-size:20px">–</b></div>
      <div class="zmbar" id="kvZm"><span></span><button data-z="-1" aria-label="Perkecil grafik">−</button><button data-z="1" aria-label="Perbesar grafik">+</button><button data-z="0">Reset</button></div>
      <div class="curvebox"><div class="yax" id="yax"></div><svg id="curve" viewBox="0 0 300 170" preserveAspectRatio="none"></svg></div>
      <div class="cfoot"><span id="c0"></span><span id="c1"></span></div>
    </div>

    <div class="card" data-tab="sinyal">
      <div class="sec"><span>Akurasi Sinyal</span><span id="sgAge"></span></div>
      <div class="sbig"><div><b id="sgAcc">–</b><small>akurasi (untung setelah fee · target +<span id="sgTp"></span>)</small></div><div><b id="sgExp">–</b><small>rata-rata hasil / sinyal</small></div></div>
      <div class="pipe" style="margin-top:8px">
        <div><small>SELESAI</small><b id="sgN">–</b><small id="sgN2"></small></div>
        <div><small>MENANG</small><b id="sgW" class="up">–</b><small id="sgW2"></small></div>
        <div><small>KALAH</small><b id="sgL" class="down">–</b><small id="sgL2"></small></div>
        <div><small>HABIS WAKTU</small><b id="sgT">–</b><small>12 jam tanpa TP/SL</small></div>
      </div>
      <div class="sh">Per skor sinyal (KUAT ≥70 · SEDANG 50–69 · LEMAH &lt;50)</div><div id="sgLbl"></div>
      <div class="sh">Per kekuatan lonjakan volume</div><div id="sgGrp"></div>
      <div class="sh">Lolos vs gagal Rug Check</div><div id="sgRug"></div>
      <div class="sh">Filter Akurasi v6 (volume 2–3× · naik 1–2% dlm 15m · semua data)</div><div id="sgFak"></div>
      <div class="sh">Sedang dipantau (<span id="sgPn">0</span>)</div><div id="sgPend"></div>
      <div class="sh">Hasil terakhir</div><div id="sgRec"></div>
      <div class="btns"><button id="accBtn">filter akurasi: –</button></div>
      <div class="note" id="sgNote"></div>
    </div>

    <div class="card" data-tab="trade" style="border-color:#ff3fd8">
      <div class="phead"><div><b>🤖 PUSAT KOMANDO TRANSAKSI</b><small>CEO HENDRA PERLI · ROBOT AI · BEKERJA SECARA OTOMATIS</small></div><span id="trOn" class="pdon"></span></div>
      <div class="sbig" style="margin-top:12px"><div><b id="trEq" style="font-size:20px;line-height:31px">–</b><small>saldo bersama · <span id="trPnl"></span></small></div><div><b id="trPos">–</b><small id="trPosN">posisi dipegang semua robot</small></div></div>
      <div class="sh">🤖 Tim robot trader (ketuk robot untuk lihat kerjanya)</div>
      <div id="trBots"></div>
      <div class="trseg" id="trSeg"><button data-s="all">Semua</button><button data-s="main">Bot Utama</button><button data-s="mtf">1H·2H·3H·1M</button><button data-s="bb">Bollinger</button><button data-s="saham">Saham</button><button data-s="macd">MACD</button><button data-s="ais">AI Score</button><button data-s="paus">Paus</button><button data-s="seller">Seller 🛡️</button><button data-s="buku">Manual 📒</button></div>
    </div>

    <div class="card" data-tab="trade" data-sub="buku" style="border-color:#ffb300">
      <div class="phead"><div><b>📒 PENCATAT MANUAL</b><small>BUKU UNTUNG RUGI PEMBELIAN ANDA SENDIRI</small></div><span class="pdon">MENCATAT</span></div>
      <div class="trseg" id="bkWaktu"><button data-w="hari">Hari ini</button><button data-w="7">7 hari</button><button data-w="30">30 hari</button><button data-w="all">Semua</button></div>
      <div class="sbig" style="margin-top:12px"><div><b id="bkBersih" style="font-size:20px;line-height:31px">–</b><small>bersih, sudah dijual</small></div><div><b id="bkWin">–</b><small id="bkWinN"></small></div></div>
      <div id="bkIsi"></div>
      <details class="kdaftar" style="margin-top:12px"><summary>📅 Rekap per hari</summary><div id="bkHari"></div></details>
      <details class="kdaftar"><summary>📜 Catatan penjualan (<span id="bkN">0</span>)</summary><div id="bkList"></div></details>
      <details class="kdaftar"><summary>🟢 Belum dijual (<span id="bkON">0</span>)</summary><div id="bkOpen"></div></details>
      <div class="note">Mencatat semua yang Anda beli sendiri: HOLD kripto, HOLD saham, dan form Beli manual, termasuk yang dibeli dari daftar tunggu. Pembelian robot tidak ikut. Untung/rugi sudah dipotong fee.</div>
    </div>

    <div class="card" data-tab="trade" data-sub="mtf" style="border-color:var(--cyan)">
      <div class="phead"><div><b>TRADER 1 HARI · 2 HARI · 3 HARI · 1 MINGGU</b><small>BEKERJA SECARA OTOMATIS · MODAL BERSAMA</small></div><span id="mtOn" class="pdon off"></span></div>
      <div class="note" id="mtInfo"></div>
      <div id="mtStat"></div>
      <div class="sh">Posisi dipegang (<span id="mtN">0</span>)</div><div id="mtOpen"></div>
      <details class="kdaftar" style="margin-top:12px"><summary>🔎 Kandidat per jangka waktu</summary><div id="mtCand"></div></details>
      <details class="kdaftar"><summary>📜 Riwayat</summary><div id="mtHist"></div></details>
      <details class="kdaftar"><summary>⚙️ Aturan robot</summary><div class="note" id="mtNote"></div></details>
      <div class="btns"><button id="mtTog">jeda trader</button></div>
    </div>

    <div class="card" data-tab="trade" data-sub="bb" style="border-color:#b07aff">
      <div class="phead"><div><b>BOLLINGER DETECTOR</b><small>4 DETEKTOR · TANGGA BERGESER · MODAL BERSAMA</small></div><span id="bbOn" class="pdon off"></span></div>
      <div class="note" id="bbInfo"></div>
      <div id="bbDet"></div>
      <div class="sh">Posisi tangga (<span id="bbN">0</span>)</div><div id="bbOpen"></div>
      <details class="kdaftar" style="margin-top:12px"><summary>🔎 Temuan detektor per jangka waktu</summary><div id="bbTemu"></div></details>
      <details class="kdaftar"><summary>🎯 Akurasi per detektor</summary><div id="bbAkur"></div></details>
      <details class="kdaftar"><summary>📜 Riwayat</summary><div id="bbHist"></div></details>
      <details class="kdaftar"><summary>⚙️ Aturan robot</summary><div class="note" id="bbNote"></div></details>
      <div class="btns"><button id="bbTog">jeda detektor</button></div>
    </div>
    <div class="card" data-tab="trade" data-sub="seller" style="border-color:#ff4d5e">
      <div class="phead"><div><b>🛡️ AI SELLER DETECTOR</b><small>MENJAGA POSISI SEMUA ROBOT · BEKERJA SECARA OTOMATIS</small></div><span id="slOn" class="pdon off"></span></div>
      <div class="note" id="slInfo"></div>
      <div id="slList"></div>
      <details class="kdaftar"><summary>⚙️ Aturan</summary><div class="note">Setiap koin yang dipegang robot (Trader 1H/2H/3H/1M, Bollinger, HOLD, MACD, AI Score, Paus) dipindai transaksinya 15 menit terakhir, bergiliran tiap ±10 menit. BAHAYA: beli agresif ≤35% dan penjual besar mendominasi (transaksi ≥$2.000 jual lebih banyak, minimal 2, atau paus ≥$10.000 jual bersih) → robot pemilik langsung menjual. WASPADA: beli agresif ≤45% dan transaksi besar jual lebih banyak → SL dikencangkan ke 1% di bawah harga (tidak pernah diturunkan). AMAN: tidak ada tindakan. HOLD: hanya diberi kabar, tidak dijual dan SL tidak diubah. Bot utama memakai Dewan AI jual sendiri; saham tidak dipindai.</div></details>
    </div>

    <div class="card" data-tab="trade" data-sub="paus" style="border-color:#3d9bff">
      <div class="phead"><div><b>ROBOT PAUS 🐋</b><small>~100% BELI AGRESIF + PAUS BELI · BEKERJA SECARA OTOMATIS</small></div><span id="paOn" class="pdon off"></span></div>
      <div class="note" id="paInfo"></div>
      <div id="paStat"></div>
      <div class="sh">Posisi Robot Paus (<span id="paN">0</span>)</div><div id="paOpen"></div>
      <details class="kdaftar" style="margin-top:12px" open><summary>🐋 Pantauan paus (Buy Radar)</summary><div id="paList"></div></details>
      <details class="kdaftar"><summary>📜 Riwayat</summary><div id="paHist"></div></details>
      <details class="kdaftar"><summary>⚙️ Aturan robot</summary><div class="note" id="paNote"></div></details>
      <div class="btns"><button id="paTog">jeda Robot Paus</button></div>
    </div>

    <div class="card" data-tab="trade" data-sub="ais" style="border-color:#9dff3d">
      <div class="phead"><div><b>ROBOT AI SCORE</b><small>3 TIMEFRAME 1H · 4H · 1D · BEKERJA SECARA OTOMATIS</small></div><span id="aiOn" class="pdon off"></span></div>
      <div class="note" id="aiInfo"></div>
      <div id="aiStat"></div>
      <div class="sh">Posisi AI Score (<span id="aiN">0</span>)</div><div id="aiOpen"></div>
      <details class="kdaftar" style="margin-top:12px" open><summary>🧠 Skor AI per koin</summary><div id="aiList"></div></details>
      <details class="kdaftar"><summary>📜 Riwayat</summary><div id="aiHist"></div></details>
      <details class="kdaftar"><summary>⚙️ Aturan robot</summary><div class="note" id="aiNote"></div></details>
      <div class="btns"><button id="aiTog">jeda robot AI Score</button></div>
    </div>

    <div class="card" data-tab="trade" data-sub="macd" style="border-color:#19d3c5">
      <div class="phead"><div><b>ROBOT MACD</b><small>KRIPTO 1H · 2H · 3H · 1M + SAHAM AS & INDONESIA · MODAL BERSAMA</small></div><span id="mcOn" class="pdon off"></span></div>
      <div class="note" id="mcInfo"></div>
      <div id="mcStat"></div>
      <div class="sh">Posisi MACD (<span id="mcN">0</span>)</div><div id="mcOpen"></div>
      <details class="kdaftar" style="margin-top:12px"><summary>📈 Status MACD per koin</summary><div id="mcList"></div></details>
      <details class="kdaftar"><summary>📜 Riwayat</summary><div id="mcHist"></div></details>
      <details class="kdaftar"><summary>⚙️ Aturan robot</summary><div class="note" id="mcNote"></div></details>
      <div class="btns"><button id="mcTog">jeda robot MACD</button></div>
    </div>

    <div class="card" data-tab="trade" data-sub="saham" style="border-color:#ff8a3d">
      <div class="phead"><div><b>ROBOT SAHAM AS + INDONESIA</b><small>BEKERJA SECARA OTOMATIS · MODAL BERSAMA</small></div><span id="shOn" class="pdon off"></span></div>
      <div class="note" id="shInfo"></div>
      <div id="shStat"></div>
      <div class="sh">Posisi saham (<span id="shN">0</span>)</div><div id="shOpen"></div>
      <details class="kdaftar" style="margin-top:12px"><summary>🏛️ Dewan AI Saham AS (15 agen)</summary><div id="shDewan"></div></details>
      <details class="kdaftar"><summary>🔎 Kandidat saham</summary><div id="shCand"></div></details>
      <details class="kdaftar"><summary>📜 Riwayat</summary><div id="shHist"></div></details>
      <details class="kdaftar"><summary>⚙️ Aturan robot</summary><div class="note" id="shNote"></div></details>
      <div class="btns"><button id="shTog">jeda robot saham</button></div>
    </div>

    <div class="card" data-tab="trade" data-sub="main">
      <div class="sec"><span>Trade · Entry vs Exit</span><span id="opn"></span></div>
      <a class="pbtn" href="/perintah">🎛️ Perintah AI · Beli / Jual / Atur</a>
      <div id="trades"></div>
      <div class="cfoot"><span>Rekap</span><span id="wl"></span></div>
      <div class="sh">Beli manual (koin pilihan Anda, tetap dipantau bot)</div>
      <div class="mform">
        <div class="seg"><button data-j="paper" class="on">Bot (paper)</button><button data-j="asli">Uang asli (sudah beli di Indodax)</button></div>
        <input id="mPair" placeholder="Koin atau saham, mis. BTC · NVDA · BBCA" autocapitalize="characters">
        <input id="mNom" inputmode="decimal" placeholder="Nominal Rp (kosong = 25% saldo)">
        <div id="mAturan" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <input id="mTp" inputmode="decimal" placeholder="Take profit % (kosong = bot)">
          <input id="mSl" inputmode="decimal" placeholder="Stop loss % (maks 10)">
          <input id="mJam" inputmode="decimal" placeholder="Batas tahan jam (kosong = 12)">
          <label style="display:flex;align-items:center;gap:6px;font-size:13px"><input id="mTahan" type="checkbox" style="width:auto"> Tahan (tanpa jual otomatis)</label>
        </div>
        <input id="mHarga" inputmode="decimal" placeholder="Harga beli rata-rata (Rp per koin)" style="display:none">
        <input id="mJml" inputmode="decimal" placeholder="Jumlah koin yang dibeli" style="display:none">
        <button id="mGo">Catat beli manual</button>
        <div class="note" id="mNote">Bot: dibeli di harga sekarang. Kosongkan aturan = pakai aturan bot (TP/SL/trailing/12 jam). Stop loss tetap aktif walau Tahan dicentang.</div>
      </div>
    </div>
  </div>
</div>

<div class="quick" data-tab="home">
  <button data-q="hold" style="--q:#38e1ff"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 20h18M5 16l4-5 4 3 6-8"/></svg>Hold</button>
  <button data-q="sinyal" style="--q:#ff3fd8"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>Akurasi</button>
  <button data-q="flow" style="--q:#9b6bff"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 20v-6M10 20V9M15 20v-4M20 20V5"/></svg>Screener</button>
  <button id="qTg" style="--q:#2fe36b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/></svg>Tes Alarm</button>
  <button id="qRun" style="--q:#38e1ff"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/></svg>Jalankan Siklus</button>
  <button data-q="trade" style="--q:#ffd23f"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3"/></svg>Posisi</button>
  <button data-q="log" style="--q:#dfe6ff"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>Log</button>
  <a id="qAjaib" href="intent://ajaib.onelink.me/SgM5#Intent;scheme=https;package=ajaib.co.id;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dajaib.co.id;end" style="--q:#4f8cff"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>Ajaib</a>
  <a id="qOkx" href="intent://main#Intent;scheme=okx;package=com.okinc.okex.gp;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.okinc.okex.gp;end" style="--q:#dfe6ff"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>OKX</a>
</div>

<div class="foot" id="foot">Paper trading · uang virtual · bukan saran investasi</div>

<div class="txov" id="grOv" style="background:#050816;z-index:90"><div class="txhd"><b id="grJudul">📈 Grafik</b><button id="grX">✕ tutup</button></div>
<div class="txbody"><div class="grtop"><div><b id="grHarga">–</b><div id="grUsd" style="color:var(--mute);font-size:13px"></div><div id="grPos" style="color:var(--mute);font-size:13px"></div></div><b id="grChg" style="font-size:17px">–</b></div>
<div class="grtf" id="grTf"><button data-tf="15m">15m</button><button data-tf="1J">1 Jam</button><button data-tf="4J">4 Jam</button><button data-tf="1H">1 Hari</button></div>
<div class="grly" id="grLy"><button data-l="bb">BB</button><button data-l="ema">EMA 50/200</button><button data-l="fib">Fibonacci</button><button data-l="sr">S/R</button></div><div class="zmbar" id="grZm"><span></span><button data-z="-1" aria-label="Perkecil grafik">−</button><button data-z="1" aria-label="Perbesar grafik">+</button><button data-z="0">Reset</button></div><div class="grbox"><canvas id="grCv"></canvas></div><div class="grsr" id="grSr"></div><div class="kb" id="grKb" style="display:none"></div><div class="kb an" id="grAn" style="display:none"></div><div class="grinfo" id="grInfo">Cubit untuk zoom, geser untuk melihat candle lama, ketuk (atau tahan lalu geser) untuk melihat harga tiap candle.</div><div class="mform bel" id="grBeli"><div class="trseg" id="blSeg" style="grid-template-columns:1fr 1fr;margin:14px 0 0"><button type="button" data-b="kini">🛒 Beli sekarang</button><button type="button" data-b="tunggu">⏳ Harga tunggu</button></div>
<div id="blTgtBox"><input id="blTgt" aria-label="Harga tunggu" inputmode="decimal" autocomplete="off"><div class="belc" id="blS"></div></div>
<div id="blRek" style="display:none;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0"><button type="button" data-r="utama">Rekening Utama</button><button type="button" data-r="xant">Rekening XANT</button></div><div id="blRekInfo" style="display:none;color:#9fb0be;font-size:12px;margin-bottom:6px"></div><input id="blNom" aria-label="Nominal Rupiah" inputmode="numeric" autocomplete="off"><div class="belc" id="blN"><button type="button" data-v="500.000">500 rb</button><button type="button" data-v="1.000.000">1 jt</button><button type="button" data-v="2.000.000">2 jt</button><button type="button" data-v="5.000.000">5 jt</button></div>
<button type="button" id="blGo" class="mgo" style="border-color:#2fe36b;background:#0c2418;color:#fff;font-size:15px;padding:13px"></button><div class="note" id="blNote"></div><div id="blAntre"></div></div><button id="grAksi" style="display:none;width:100%;margin-top:14px;padding:13px 10px;border-radius:12px;border:1.5px solid #2fe36b;background:#0c2418;color:#fff;font-weight:800;font-size:15px"></button></div></div>
<div class="jtov" id="jtOv"><div class="jtbox"><div class="hd"><span id="jtJudul"></span><button id="jtTutup" type="button">✕</button></div><div id="jtKini"></div><input id="jtTgt" aria-label="Harga jual" inputmode="decimal" autocomplete="off"><div id="jtC"></div><div id="jtEst"></div><button id="jtGo" type="button"></button><div id="jtNote"></div></div></div>
<div class="txov" id="txOv"><div class="txhd"><b id="txJudul">📋 Semua Transaksi</b><button id="txX">✕ tutup</button></div>
<div class="txbody"><div class="txsum" id="txSum"></div><div id="xdBar" style="margin:0 0 10px;padding:10px;border:1px solid #2a3766;border-radius:12px"><div style="font-weight:700;margin-bottom:6px">XANT · beli manual (robot menambah saat turun 3%)</div><div style="display:flex;gap:8px"><input id="xdNom" inputmode="decimal" placeholder="Nominal Rp, mis. 1000000" style="flex:1;min-width:0"><button id="xdBeli" type="button">+ Beli</button></div><div id="xdInfo" style="color:#9fb0be;font-size:12px;margin-top:6px"></div></div><div class="trseg" id="txSeg" style="margin:0 0 10px;grid-template-columns:repeat(3,1fr)"><button data-f="all">Semua</button><button data-f="open">Dipegang</button><button data-f="closed">Selesai</button><button data-f="menang">✅ Menang</button><button data-f="kalah">❌ Kalah</button></div><div id="txList"></div></div></div>
<nav class="nav" id="nav">
  <button data-go="home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>Beranda</button>
  <button data-go="flow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 4v16M12 4v16M18 4v16"/><rect x="4" y="7" width="4" height="4" rx="1" fill="currentColor"/><rect x="10" y="12" width="4" height="4" rx="1" fill="currentColor"/><rect x="16" y="6" width="4" height="4" rx="1" fill="currentColor"/></svg>Screener</button>
  <button data-go="sinyal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>Sinyal</button>
  <button data-go="hold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 20h18M5 16l4-5 4 3 6-8"/></svg>Hold<i id="nHold"></i></button>
  <button data-go="trade"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>Transaksi<i id="nOpen"></i></button>
  <button data-go="log"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/></svg>Log</button>
</nav>

<script>
// ===================== KANTOR AI 3D (WebGL2, tanpa pustaka luar) =====================
// 16 karyawan = 15 agen bot + CEO Hendra Perli. Laporan & BUY dipicu catatan log asli; data disuapkan oleh K3.update(s).
window.K3 = (() => {
  const $ = (i) => document.getElementById(i), PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const HX = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.substr(i, 2), 16) / 255, 2.2));
  // [kunci agen, emoji, nama, papan nama, tugas, warna]
  const ORANG = [
    ['CEO', '👨‍💼', 'CEO Hendra Perli', 'CEO Hendra Perli', 'Menerima laporan dan memimpin Dewan AI', '#f2b632'],
    ['SCANNER', '🔎', 'Market Scanner', 'Scanner', 'Mencari koin yang mulai ramai', '#ffb21c'],
    ['WHALE DETECTOR', '🐋', 'Whale Hunter', 'Whale', 'Memburu transaksi besar', '#1e9be0'],
    ['BUY RADAR', '📊', 'Buyer Analyst', 'Buyer', 'Menganalisis pembeli', '#3d6fff'],
    ['VOLUME EXPLOSION', '📈', 'Volume Analyst', 'Volume', 'Memantau lonjakan volume', '#ff3d6e'],
    ['MARKET REGIME', '🌦️', 'Market Analyst', 'Market', 'Membaca cuaca pasar', '#19c3b5'],
    ['EARLY PUMP', '🔭', 'Early Scout', 'Scout', 'Mencari koin yang diam-diam diborong', '#ff7a1a'],
    ['PRE-PUMP BUYER', '🤖', 'Pre-Pump Predictor', 'Pre-Pump', 'Mencari sinyal sebelum naik 3%', '#25c45a'],
    ['AI PREDICTION', '🔮', 'AI Forecaster', 'Forecast', 'Meramal peluang dari sinyal lama', '#9b5cff'],
    ['RUG CHECK', '🛡️', 'Risk Manager', 'Risk', 'Menjaga modal dari koin berisiko', '#e0364a'],
    ['SIZER', '💰', 'Money Manager', 'Money', 'Menentukan besar pembelian', '#c79a1e'],
    ['EXECUTOR', '💹', 'AI Trader', 'Trader', 'Melakukan transaksi', '#16a34a'],
    ['EXIT MANAGER', '🚪', 'Exit Manager', 'Exit', 'Menjaga target dan stop loss', '#f04fb0'],
    ['LOGGER', '🕵️', 'AI Auditor', 'Auditor', 'Memeriksa dan mencatat transaksi', '#8a6a4a'],
    ['EVALUATOR', '📋', 'AI Reporter', 'Reporter', 'Membuat laporan harian', '#7fb800'],
    ['AI DOKTER', '🩺', 'AI Dokter', 'Dokter', 'Mendeteksi dan membetulkan kesalahan', '#1fc9a0']
  ];
  const BARIS = [-2.9, 0.6, 4.1, 7.6], KOL = [-4.7, -1.8, 1.8, 4.7];
  const R = ORANG.map(([k, emoji, nama, papan, tugas, w], i) => {
    const b = i ? Math.floor((i - 1) / 4) : -1, x = i ? (b < 3 ? KOL[(i - 1) % 4] : [-1.8, 1.8, 4.7][(i - 1) % 4]) : 0, d = i ? BARIS[b] : -7.9;
    return { i, k, emoji, nama, papan, tugas, w: HX(w), hex: w, x: x - (i ? 0.35 : 0), z: d - 0.95, dx: x, dz: d, yaw: i ? 0.18 : 0, st: 'duduk', f: i * 1.7, aktif: true, kata: '', cap: '', baca: 0, senang: 0, duduk: 1 };
  });
  for (const r of R) { r.sx = r.x; r.sz = r.z; r.syaw = r.yaw; }
  const cari = (k) => R.find((r) => r.k === k);
  let gl, P, PS, box, cv, L3, tags = [], siap = false, data = null, malam = false, demo = 0, lastId = null, fokus = null, antre = [], pesta = null, koin = [], terbang = [], rutin = 0, jeda = 2, T = 0, tampak = true, fs = false;
  const kam = { yaw: 0, pitch: 0.93, zum: 1, tx: 0, ty: 0.4, tz: 0.1, mx: 0, mz: 0 }, VP = new Float32Array(16), eye = [0, 0, 0];
  let W = 1, H = 1, padam = '';

  // ---------- matriks ----------
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 16; c += 4) for (let r = 0; r < 4; r++) o[c + r] = a[r] * b[c] + a[4 + r] * b[c + 1] + a[8 + r] * b[c + 2] + a[12 + r] * b[c + 3]; return o; };
  const trs = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => {
    const a = cos(rx), b = sin(rx), c = cos(ry), d = sin(ry), e = cos(rz), f = sin(rz);
    return new Float32Array([(c * e + d * b * f) * sx, a * f * sx, (c * b * f - d * e) * sx, 0, (d * b * e - c * f) * sy, a * e * sy, (d * f + c * b * e) * sy, 0, d * a * sz, -b * sz, c * a * sz, 0, x, y, z, 1]);
  };
  const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const look = (e, c) => { const z = norm([e[0] - c[0], e[1] - c[1], e[2] - c[2]]), x = norm(cross([0, 1, 0], z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); };
  // ---------- bentuk dasar ----------
  const putar = (prof, n) => { // benda putar: prof = [r, y, nr, ny]
    const v = [], ix = [], m = prof.length;
    for (let j = 0; j <= n; j++) { const a = j / n * 2 * PI; for (const [r, y, nr, ny] of prof) v.push(r * cos(a), y, r * sin(a), nr * cos(a), ny, nr * sin(a)); }
    for (let j = 0; j < n; j++) for (let i = 0; i < m - 1; i++) { const a = j * m + i, b = a + m; ix.push(a, a + 1, b, b, a + 1, b + 1); }
    return [v, ix];
  };
  const bola = (m, n) => putar(Array.from({ length: m + 1 }, (_, i) => { const a = -PI / 2 + i / m * PI; return [cos(a) / 2, sin(a) / 2, cos(a), sin(a)]; }), n);
  const kapsul = () => putar(Array.from({ length: 14 }, (_, i) => { const h = i > 6, a = h ? (i - 7) / 6 * PI / 2 : -PI / 2 + i / 6 * PI / 2; return [cos(a) / 2, (h ? .28 : -.28) + sin(a) * .22, cos(a), sin(a)]; }), 14);
  const tabung = (at) => putar([[0, -.5, 0, -1], [.5, -.5, 0, -1], [.5, -.5, 1, 0], [at, .5, 1, 0], [at, .5, 0, 1], [0, .5, 0, 1]], 22);
  const cincin = () => putar(Array.from({ length: 11 }, (_, i) => { const a = i / 10 * 2 * PI; return [.44 + cos(a) * .06, sin(a) * .06, cos(a), sin(a)]; }), 26);
  const kotak = () => {
    const g = [-.5, -.485, -.45, .45, .485, .5], v = [], ix = [], r = .05;
    for (const [u, w, n, s] of [[0, 1, 2, 1], [1, 0, 2, -1], [1, 2, 0, 1], [2, 1, 0, -1], [2, 0, 1, 1], [0, 2, 1, -1]]) {
      const o = v.length / 6;
      for (const a of g) for (const b of g) { const p = [0, 0, 0]; p[u] = a; p[w] = b; p[n] = s / 2; const q = p.map((x) => Math.max(-.5 + r, Math.min(.5 - r, x))), m = norm(p.map((x, i) => x - q[i])); v.push(...q.map((x, i) => x + m[i] * r), ...m); }
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const a = o + i * 6 + j; ix.push(a, a + 6, a + 1, a + 1, a + 6, a + 7); }
    }
    return [v, ix];
  };
  const bidang = () => [[-.5, -.5, 0, 0, 0, 1, .5, -.5, 0, 0, 0, 1, .5, .5, 0, 0, 0, 1, -.5, .5, 0, 0, 0, 1], [0, 1, 2, 0, 2, 3]];
  let MESH = {};
  class Daftar { // instans per bentuk
    constructor(tetap) { this.t = tetap; this.l = {}; }
    add(m, M, c, e = 0) { const q = this.l[m] || (this.l[m] = { a: new Float32Array(20 * 64), n: 0 }); if ((q.n + 1) * 20 > q.a.length) { const b = new Float32Array(q.a.length * 2); b.set(q.a); q.a = b; } q.a.set(M, q.n * 20); q.a.set([c[0], c[1], c[2], e], q.n * 20 + 16); q.n++; }
    nol() { for (const m in this.l) this.l[m].n = 0; }
    kirim() { for (const m in this.l) { const q = this.l[m]; if (!q.vao) {
        const g = MESH[m]; q.vao = gl.createVertexArray(); gl.bindVertexArray(q.vao); gl.bindBuffer(gl.ARRAY_BUFFER, g.v); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.i);
        q.b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q.b); for (let i = 0; i < 5; i++) { gl.enableVertexAttribArray(2 + i); gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, 80, i * 16); gl.vertexAttribDivisor(2 + i, 1); } gl.bindVertexArray(null); }
      gl.bindBuffer(gl.ARRAY_BUFFER, q.b); gl.bufferData(gl.ARRAY_BUFFER, q.a.subarray(0, q.n * 20), this.t ? gl.STATIC_DRAW : gl.DYNAMIC_DRAW); } }
    gambar() { for (const m in this.l) { const q = this.l[m]; if (!q.n) continue; gl.bindVertexArray(q.vao); gl.drawElementsInstanced(gl.TRIANGLES, MESH[m].n, gl.UNSIGNED_SHORT, 0, q.n); } }
  }
  const diam = new Daftar(true), gerak = new Daftar(false), kaca = new Daftar(true), layar = new Daftar(true);
  const VS = \`#version 300 es
  layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec4 a; layout(location=3) in vec4 b; layout(location=4) in vec4 c; layout(location=5) in vec4 d; layout(location=6) in vec4 w;
  uniform mat4 vp, lvp; out vec3 N, X; out vec4 C, S; out vec2 uv;
  void main(){ mat4 M=mat4(a,b,c,d); vec4 q=M*vec4(p,1.); X=q.xyz; mat3 m=mat3(M); N=m*(n/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))); C=w; S=lvp*q; uv=w.xy+(vec2(p.x,-p.y)+.5)*w.zw; gl_Position=vp*q; }\`;
  const FS = \`#version 300 es
  precision highp float; precision highp sampler2DShadow; in vec3 N, X; in vec4 C, S; in vec2 uv; uniform sampler2DShadow sh; uniform sampler2D tx; uniform vec3 mata; uniform float mode, terang; uniform vec4 pesta; out vec4 o;
  void main(){
    if(mode>1.5){ vec3 t=texture(tx,uv).rgb; o=vec4(t*(.35+.65*terang),1.); return; }
    vec3 n=normalize(N), L=normalize(vec3(-.5,1.,.55)), V=normalize(mata-X), h=normalize(L+V);
    vec3 s=S.xyz/S.w*.5+.5; float k=0.; for(int i=0;i<9;i++) k+=texture(sh,vec3(s.xy+(vec2(i%3,i/3)-1.)/1400., s.z-.0022)); k/=9.;
    float d=max(dot(n,L),0.)*k;
    vec3 am=mix(vec3(.30,.29,.31),vec3(.62,.70,.80),n.y*.5+.5);
    vec3 c=C.rgb*(am*mix(.22,1.,terang)+vec3(1.25,1.16,1.0)*d*terang+vec3(.02,.05,.14)*(1.-terang));
    c+=(pow(max(dot(n,h),0.),42.)*.32*k+pow(1.-max(dot(n,V),0.),4.)*.14)*mix(.25,1.,terang);
    float g=pesta.w*exp(-.12*dot(X-pesta.xyz,X-pesta.xyz)); c+=vec3(.05,.75,.25)*g*(.35+.65*max(n.y,0.))*(C.rgb*.7+.3);
    c=mix(c,C.rgb*1.25,C.w);
    if(mode>.5){ o=vec4(pow(c,vec3(.4545)),.2+.5*pow(1.-abs(dot(n,V)),2.)); return; }
    c=c/(1.+c*.18)*1.06; o=vec4(pow(c,vec3(.4545)),1.); }\`;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return new Proxy({ p, u: {} }, { get: (t, k) => k === 'p' ? p : k in t.u ? t.u[k] : (t.u[k] = gl.getUniformLocation(p, k)) }); };

  // ---------- perabot ----------
  const PUTIH = HX('#f4f7fa'), GELAP = HX('#2b3845'), KAYU = HX('#d9ac72'), KAYU2 = HX('#a87845'), EMAS = HX('#f2b632'), CYAN = HX('#66e6ff'), HIJAU = HX('#2fe36b'), MERAH = HX('#ff3d4f'), DAUN = HX('#3f9a55'), ABU = HX('#9fb0be');
  const D = (L, m, x, y, z, sx, sy, sz, c, e = 0, rx = 0, ry = 0, rz = 0) => L.add(m, trs(x, y, z, rx, ry, rz, sx, sy, sz), c, e);
  const U = (i) => [(i % 4) * .25, Math.floor(i / 4) * 160 / 1024, .25, 160 / 1024];
  function tanaman(x, z, s = 1) { D(diam, 'tabung', x, .28 * s, z, .5 * s, .56 * s, .5 * s, HX('#e9ecee')); for (let i = 0; i < 9; i++) { const a = i * 2.4; D(diam, 'bola', x + cos(a) * .2 * s, (.85 + i * .06) * s, z + sin(a) * .2 * s, .2 * s, .75 * s, .2 * s, i % 2 ? DAUN : HX('#57b36b'), 0, sin(a) * .5, 0, -cos(a) * .5); } }
  function perabot() {
    const B = (...a) => D(diam, 'kotak', ...a);
    B(0, -.15, -.1, 13, .3, 20.8, HX('#6f8ea6')); B(0, .012, 2.2, 1.5, .03, 13.4, HX('#8fb0c8')); // karpet & lorong
    B(0, .015, -8.1, 6.4, .03, 4.7, HX('#b98d5a'));
    B(0, 1.7, -10.55, 13, 3.4, .2, HX('#e6e3dc')); B(-6.55, .55, -.1, .16, 1.1, 20.8, HX('#dcd9d1')); B(6.55, .55, -.1, .16, 1.1, 20.8, HX('#dcd9d1'));
    for (const x of [-4.95, 4.95]) { B(x, 1.95, -10.42, 2.5, 1.9, .08, HX('#ffffff')); B(x, 1.95, -10.39, 2.3, 1.7, .08, HX('#bfe3f5'), .55); for (let i = 0; i < 7; i++) B(x, 1.25 + i * .24, -10.32, 2.3, .05, .05, HX('#ffffff')); }
    B(0, 2.4, -10.4, 5.3, 1.95, .12, GELAP); layar.add('bidang', trs(0, 2.4, -10.32, 0, 0, 0, 5.1, 1.75, 1), [0, 640 / 1024, 1], 384 / 1024);
    // dinding kaca ruang direktur
    for (const s of [-1, 1]) { D(kaca, 'kotak', s * 2.15, 1, -5.65, 2.3, 2, .06, HX('#bfe6f5')); D(kaca, 'kotak', s * 3.3, 1, -8.05, .06, 2, 4.8, HX('#bfe6f5')); B(s * 2.15, 2.02, -5.65, 2.4, .07, .1, GELAP); B(s * 3.3, 2.02, -8.05, .1, .07, 4.8, GELAP); B(s * 1, 1, -5.65, .08, 2.05, .1, GELAP); B(s * 3.3, 1, -5.65, .1, 2.05, .1, GELAP); }
    // server (kanan) & pojok kopi (kiri)
    for (let i = 0; i < 3; i++) { B(4.15 + i * .85, .95, -8.9, .76, 1.9, .9, GELAP); for (let j = 0; j < 5; j++) B(4.15 + i * .85, .35 + j * .32, -8.44, .6, .2, .04, HX('#41525f')); }
    B(-4.95, .45, -9.4, 2.4, .9, .8, KAYU2); B(-4.95, .93, -9.4, 2.5, .07, .9, HX('#eef1f3')); B(-5.6, 1.3, -9.45, .55, .7, .5, GELAP); B(-5.6, 1.12, -9.18, .3, .1, .05, MERAH, .8); for (let i = 0; i < 3; i++) D(diam, 'tabung', -4.8 + i * .28, 1.06, -9.3, .17, .2, .17, PUTIH);
    B(-5.2, .3, -6.9, 1.9, .42, .95, HX('#4f7fb0')); B(-5.2, .68, -7.32, 1.9, .75, .26, HX('#5b8dc0')); for (const x of [-6.1, -4.3]) B(x, .48, -6.9, .22, .55, .95, HX('#5b8dc0'));
    for (const [x, z, s] of [[-2.8, -9.8, 1.05], [2.8, -9.8, 1.05], [6, -6.4, 1], [-5.9, 7.2, 1.3], [-4.7, 8.9, .9], [4.7, 8.9, .9]]) tanaman(x, z, s);
    B(-4.6, .3, 7.1, 1.5, .4, .8, HX('#e0a24a')); B(-4.6, .6, 6.78, 1.5, .6, .22, HX('#ecb461')); // kanan: meja AI Dokter
    for (const r of R) meja(r);
  }
  function meja(r) {
    const x = r.dx, z = r.dz, ceo = !r.i, w = ceo ? 2.9 : 2.25, c = ceo ? HX('#7a4a26') : KAYU, B = (...a) => D(diam, 'kotak', ...a);
    B(x, .84, z, w, .1, 1.02, c); B(x, .46, z + .42, w - .16, .66, .07, ceo ? HX('#69401f') : HX('#eef1f3')); for (const s of [-1, 1]) B(x + s * (w / 2 - .09), .42, z, .1, .8, .9, ceo ? HX('#69401f') : HX('#eef1f3'));
    B(x, .6, z + .47, w - .5, .1, .02, r.w, .25);
    const sx = r.sx, sz = r.sz - .12; B(sx, .5, sz, .78, .14, .72, HX('#3f6790')); B(sx, 1.02, sz - .36, .78, .95, .14, HX('#4b77a5')); D(diam, 'tabung', sx, .25, sz, .12, .46, .12, GELAP); D(diam, 'tabung', sx, .06, sz, .75, .07, .75, GELAP);
    const mx = x + (ceo ? .95 : .62), y = 1.3, ry = -.2; B(mx, .93, z - .1, .42, .04, .28, GELAP); D(diam, 'tabung', mx, 1.02, z - .12, .08, .25, .08, GELAP); diam.add('kotak', trs(mx, y + .08, z - .08, -.12, ry, 0, 1.02, .68, .07), GELAP);
    layar.add('bidang', mul(trs(mx, y + .08, z - .08, -.12, ry), trs(0, 0, .041, 0, 0, 0, .94, .6, 1)), U(r.i).slice(0, 3), U(r.i)[3]);
    B(sx, .905, z + .02, .66, .035, .22, HX('#dfe5ea')); B(sx, .93, z + .02, .58, .012, .15, HX('#b5c2cc'));
    const px = x - w / 2 + .28; // benda khas di meja
    if (r.k === 'SIZER') for (let i = 0; i < 5; i++) D(diam, 'tabung', px + (i % 2) * .02, .92 + i * .05, z + .2, .26, .045, .26, EMAS);
    else if (r.k === 'EARLY PUMP') { D(diam, 'tabung', px, .98, z + .2, .22, .2, .22, HX('#b5643a')); D(diam, 'bola', px - .08, 1.2, z + .2, .2, .07, .12, HIJAU, .1, 0, 0, -.5); D(diam, 'bola', px + .08, 1.23, z + .2, .2, .07, .12, HIJAU, .1, 0, 0, .5); D(diam, 'tabung', px, 1.13, z + .2, .03, .16, .03, DAUN); }
    else if (r.k === 'EVALUATOR' || r.k === 'LOGGER') for (let i = 0; i < 6; i++) B(px, .91 + i * .035, z + .12, .36, .03, .46, i % 3 ? PUTIH : r.w, 0, 0, i * .09 - .2);
    else if (ceo) { B(x - .95, .93, z + .28, .75, .1, .13, EMAS, .15); D(diam, 'tabung', x - 1.15, .98, z - .15, .17, .2, .17, PUTIH); }
    else if (r.k === 'SCANNER' || r.k === 'BUY RADAR' || r.k === 'EXECUTOR') D(diam, 'tabung', px, .99, z + .22, .17, .2, .17, r.w);
  }

  // ---------- robot ----------
  function robot(r, t) {
    const s = !r.i ? 1.34 : 1.27, jalan = r.st === 'jalan', f = t * 8.5 + r.f, tidur = malam, L = gerak, w = r.w, ceo = !r.i;
    const pesta1 = r.senang > 0, loncat = pesta1 ? Math.abs(sin(t * 7 + r.f)) * .22 * Math.min(1, r.senang) : 0;
    const B = mul(trs(r.x, r.duduk * .02 + loncat + (jalan ? Math.abs(sin(f)) * .05 : 0), r.z, 0, r.yaw, jalan ? sin(f) * .045 : 0, s), trs(0, 0, 0, r.duduk * .07));
    const a = (M, m, x, y, z, sx, sy, sz, c, e = 0, rx = 0, ry = 0, rz = 0) => L.add(m, mul(M, trs(x, y, z, rx, ry, rz, sx, sy, sz)), c, e);
    const fase = (t + r.f * 2.1) % 13, khas = !tidur && r.st === 'duduk' && !r.baca && fase > 8, ketik = !tidur && r.st === 'duduk' && !khas && r.aktif && !r.baca, bawa = r.kertas;
    // kaki
    for (const q of [-1, 1]) { const th = jalan ? sin(f + (q > 0 ? PI : 0)) * .62 : -1.45 * r.duduk, K = mul(B, trs(q * .15, .5, 0, th)); a(K, 'kapsul', 0, -.2, 0, .18, .46, .18, GELAP); a(K, 'kotak', 0, -.42, .06, .21, .14, .33, ceo ? HX('#1a1a22') : w); }
    // badan
    a(B, 'bola', 0, .82, 0, .7, .8, .56, ceo ? HX('#1f2a44') : PUTIH); a(B, 'tabung', 0, .58, 0, .64, .09, .52, w);
    if (ceo) { a(B, 'kotak', 0, .93, .25, .2, .34, .07, PUTIH, 0, -.12); a(B, 'kerucut', 0, .85, .3, .12, .34, .06, MERAH, .1, PI); }
    else { a(B, 'kotak', 0, .86, .255, .34, .24, .07, GELAP, 0, -.1); const g = .35 + .65 * (tidur ? 0 : .5 + .5 * sin(t * 3 + r.f)); for (let i = 0; i < 4; i++) { const h = .05 + .11 * (tidur ? .2 : .5 + .5 * sin(t * 2.4 + i * 1.8 + r.f)); a(B, 'kotak', -.1 + i * .067, .78 + h / 2, .3, .042, h, .02, w, g); } }
    a(B, 'tabung', 0, 1.2, 0, .2, .12, .2, GELAP);
    // kepala
    let hx = 0, hy = 0, hz = 0;
    if (tidur) { hx = .38 + sin(t * 1.3 + r.f) * .03; hz = .1; }
    else if (r.baca > 0) { hx = .28 + sin(t * 7) * .1; }
    else if (ketik) { hx = .1 + sin(t * 2 + r.f) * .03; hy = sin(t * .8 + r.f) * .22; }
    else if (khas) { if (r.k === 'SCANNER' || r.k === 'EARLY PUMP' || r.k === 'WHALE DETECTOR') hy = sin(t * 1.7) * .8; else if (r.k === 'VOLUME EXPLOSION') { hx = sin(t * 8) * .13; } else if (r.k === 'LOGGER') { hx = .35; hy = sin(t * 2) * .35; } else { hy = sin(t * 1.2 + r.f) * .45; hz = sin(t * 1.6) * .1; } }
    else if (!jalan) { hy = sin(t * .6 + r.f) * .5; }
    if (!tidur && !fokus && !jalan) hx -= .34;
    const Hh = mul(B, trs(0, 1.23, 0, hx, hy, hz));
    a(Hh, 'kepala', 0, .31, 0, .86, .74, .76, PUTIH); a(Hh, 'kepala', 0, .3, .16, .7, .5, .52, HX('#0c1826'));
    for (const q of [-1, 1]) a(Hh, 'tabung', q * .42, .3, 0, .27, .12, .27, w, .12, 0, 0, PI / 2);
    const kd = (t * .9 + r.f) % 4 < .13 || tidur ? .12 : 1, gb = pesta1 ? 1.25 : 1;
    for (const q of [-1, 1]) a(Hh, 'bola', q * .155, .335, .395, .13 * gb, .17 * kd * gb, .06, CYAN, 1);
    if (!tidur) for (let i = -2; i <= 2; i++) a(Hh, 'butir', i * .038, .175 + i * i * .0085 + (pesta1 ? -.01 : 0), .39, .042, .036, .04, CYAN, 1);
    topi(r, Hh, a, t);
    // lengan
    const lengan = (q, sx, ex, sz = .16, alat) => { const A = mul(B, trs(q * .35, 1.02, .02, sx, 0, q * sz)); a(A, 'kapsul', 0, -.15, 0, .17, .4, .17, ceo ? HX('#1f2a44') : GELAP); const E = mul(A, trs(0, -.31, 0, ex)); a(E, 'kapsul', 0, -.14, 0, .18, .38, .18, ceo ? HX('#1f2a44') : PUTIH); a(E, 'butir', 0, -.34, 0, .18, .18, .18, w); if (alat) alat(mul(E, trs(0, -.38, 0))); };
    if (pesta1) { const g = sin(t * 11 + r.f) * .25; lengan(-1, -2.75 + g, -.25, .3); lengan(1, -2.75 - g, -.25, .3); }
    else if (bawa || r.baca > 0) { lengan(-1, -.75, -.85, -.12); lengan(1, -.75, -.85, -.12); a(B, 'kotak', 0, .95, .62, .42, .03, .54, PUTIH, .15, r.baca ? .9 : .5); a(B, 'kotak', 0, .99, .6, .3, .02, .07, w, .2, r.baca ? .9 : .5); }
    else if (tidur) { lengan(-1, -.55, -.9); lengan(1, -.55, -.9); }
    else if (jalan) { lengan(-1, sin(f + PI) * .6, -.35); lengan(1, sin(f) * .6, -.35); }
    else if (khas) {
      const teropong = (M) => { a(M, 'tabung', 0, -.12, 0, .13, .42, .13, w); a(M, 'tabung', 0, -.36, 0, .18, .12, .18, GELAP); };
      const lup = (M) => { a(M, 'tabung', 0, -.1, 0, .05, .26, .05, KAYU2); a(M, 'cincin', 0, -.36, 0, .36, .5, .36, GELAP, 0, PI / 2); a(M, 'bola', 0, -.36, 0, .28, .28, .05, CYAN, .5); };
      if (r.k === 'WHALE DETECTOR' || r.k === 'EARLY PUMP') { lengan(1, -1.75, -.35, -.35, teropong); lengan(-1, -1.4, -.7, -.3); }
      else if (r.k === 'SCANNER' || r.k === 'LOGGER') { lengan(1, -1.25 + sin(t * 2) * .15, -.5, -.1, lup); lengan(-1, -.7, -.7); }
      else if (r.k === 'RUG CHECK') { lengan(1, -1.1, -.4, .1, (M) => { a(M, 'bola', 0, -.05, .1, .55, .66, .13, w, .05); a(M, 'bola', 0, -.05, .16, .32, .4, .1, PUTIH); }); lengan(-1, -.4, -1.2, .3); }
      else if (r.k === 'VOLUME EXPLOSION' || r.k === 'BUY RADAR') { const g = sin(t * 4); lengan(1, -2 + g * .35, -.3, .1); lengan(-1, -2 - g * .35, -.3, .1); }
      else if (r.k === 'AI PREDICTION') { const g = sin(t * 2.5) * .2; lengan(1, -1.15 + g, -.5, -.05); lengan(-1, -1.15 - g, -.5, -.05); }
      else { lengan(1, -1.35, -1.25 + sin(t * 1.5) * .25, -.05, (M) => a(M, 'tabung', 0, -.06, .05, .16, .2, .16, w)); lengan(-1, -.6, -.75); }
    }
    else if (ketik) { const g = t * (r.k === 'EXECUTOR' ? 17 : 11) + r.f; lengan(-1, -.72 + sin(g) * .07, -.72 - sin(g) * .16, -.08); lengan(1, -.72 + sin(g + 2) * .07, -.72 - sin(g + 2) * .16, -.08); }
    else { lengan(-1, -.6, -.75); lengan(1, -.6, -.75); }
  }
  function topi(r, M, a, t) {
    const w = r.w;
    switch (r.k) {
      case 'CEO': a(M, 'cincin', 0, .67, 0, .5, .9, .5, EMAS, .12); for (let i = 0; i < 6; i++) { const g = i / 6 * 2 * PI; a(M, 'kerucut', cos(g) * .22, .78, sin(g) * .22, .11, .2, .11, EMAS, .12); } break;
      case 'SCANNER': { const R2 = mul(M, trs(0, .78, 0, 0, t * 2.2)); a(M, 'tabung', 0, .72, 0, .05, .2, .05, GELAP); L3x(a, R2, w); break; }
      case 'WHALE DETECTOR': a(M, 'tabung', 0, .68, 0, .64, .14, .64, PUTIH); a(M, 'tabung', 0, .62, 0, .68, .07, .68, HX('#12365e')); a(M, 'bola', 0, .61, .32, .5, .05, .3, HX('#12365e')); a(M, 'bola', 0, .7, .31, .12, .12, .05, EMAS, .2); break;
      case 'BUY RADAR': for (const q of [-1, 1]) a(M, 'cincin', q * .16, .335, .42, .3, .4, .3, w, .1, PI / 2); a(M, 'kotak', 0, .35, .44, .08, .03, .03, w); break;
      case 'VOLUME EXPLOSION': a(M, 'cincin', 0, .36, 0, .98, .9, .86, GELAP, 0, PI / 2); for (const q of [-1, 1]) a(M, 'tabung', q * .47, .3, 0, .36, .14, .36, w, .1, 0, 0, PI / 2); break;
      case 'MARKET REGIME': { const n = data && data.cycle && data.cycle.regime ? data.cycle.regime.name : ''; const y = .95 + sin(t * 1.6) * .05; if (n !== 'TURUN') a(M, 'bola', .12, y + .07, -.05, .3, .3, .3, EMAS, .9); const c = n === 'TURUN' ? HX('#7c8ea0') : PUTIH; a(M, 'bola', 0, y, .05, .34, .24, .26, c, .15); a(M, 'bola', -.17, y - .03, .05, .24, .18, .22, c, .15); a(M, 'bola', .17, y - .03, .07, .24, .18, .22, c, .15); break; }
      case 'EARLY PUMP': a(M, 'tabung', 0, .6, 0, 1, .045, .95, HX('#c9a062')); a(M, 'bola', 0, .62, 0, .62, .42, .6, HX('#d9b377')); a(M, 'tabung', 0, .645, 0, .63, .07, .61, w); break;
      case 'PRE-PUMP BUYER': { const y = .86 + sin(t * 2.6) * .06; a(M, 'kapsul', 0, y, 0, .17, .38, .17, PUTIH); a(M, 'kerucut', 0, y + .2, 0, .15, .16, .15, MERAH); for (let i = 0; i < 3; i++) { const g = i * 2.1; a(M, 'kotak', cos(g) * .1, y - .12, sin(g) * .1, .1, .12, .03, w, 0, 0, -g); } if (!malam) a(M, 'kerucut', 0, y - .27, 0, .11, .16 + .07 * sin(t * 30), .11, HX('#ffb02e'), 1, PI); break; }
      case 'AI PREDICTION': a(M, 'tabung', 0, .6, 0, .9, .04, .86, HX('#4a2a8a')); a(M, 'kerucut', 0, .9, -.03, .56, .62, .54, HX('#5d36ad'), 0, -.12); a(M, 'bola', .02, .82, .2, .11, .11, .04, EMAS, .9); break;
      case 'RUG CHECK': a(M, 'bola', 0, .47, -.03, .94, .7, .88, w); a(M, 'bola', 0, .3, .17, .72, .52, .56, HX('#0c1826')); a(M, 'kotak', 0, .82, -.03, .1, .12, .62, PUTIH); break;
      case 'SIZER': a(M, 'tabung', 0, .63, 0, .8, .05, .76, HX('#1b1b22')); a(M, 'tabung', 0, .83, 0, .5, .4, .48, HX('#1b1b22')); a(M, 'tabung', 0, .69, 0, .52, .09, .5, w); break;
      case 'EXECUTOR': a(M, 'cincin', 0, .56, 0, .86, .9, .8, w, .1); a(M, 'bola', 0, .55, .34, .62, .05, .42, HX('#39d774'), .35, .12); break;
      case 'EXIT MANAGER': a(M, 'bola', 0, .52, -.02, .84, .46, .78, w); a(M, 'bola', 0, .55, .34, .5, .06, .4, w); break;
      case 'LOGGER': a(M, 'tabung', 0, .6, 0, 1, .045, .94, HX('#5e4630')); a(M, 'tabung', 0, .75, 0, .58, .3, .54, HX('#6f5439')); a(M, 'tabung', 0, .655, 0, .6, .08, .56, HX('#2a1f15')); break;
      case 'EVALUATOR': a(M, 'bola', .05, .63, 0, .8, .24, .74, w, 0, 0, 0, -.14); a(M, 'bola', .08, .76, 0, .08, .08, .08, w); break;
      case 'AI DOKTER': a(M, 'tabung', 0, .68, 0, .62, .2, .58, PUTIH); a(M, 'kotak', 0, .69, .29, .16, .05, .03, MERAH, .3); a(M, 'kotak', 0, .69, .29, .05, .16, .03, MERAH, .3); break;
    }
  }
  const L3x = (a, M, w) => { a(M, 'kerucut', 0, .1, .05, .38, .16, .38, w, .15, -PI / 2 - .5); a(M, 'bola', 0, .16, .18, .09, .09, .09, MERAH, 1); };
  function hiasan(t) { // benda bergerak di meja & ruangan
    const G = (...a) => D(gerak, ...a), m = malam;
    let r = cari('WHALE DETECTOR'), x = r.dx - .82, z = r.dz + .22, y = 1.06 + (m ? 0 : sin(t * 2) * .05); G('bola', x, y, z, .42, .24, .24, r.w); G('bola', x + .02, y - .04, z + .03, .36, .16, .2, PUTIH); G('bola', x - .25, y + .06, z, .1, .05, .26, r.w, 0, 0, 0, .6); if (!m && t % 3 < 1.2) for (let i = 0; i < 3; i++) G('bola', x + .08 + (i - 1) * .05, y + .18 + (t % 3) * .12, z, .05, .08, .05, CYAN, .8);
    r = cari('AI PREDICTION'); x = r.dx - .82; z = r.dz + .2; const g = m ? .1 : .55 + .35 * sin(t * 2.4); G('tabung', x, .93, z, .26, .1, .26, GELAP); G('bola', x, 1.14, z, .36, .36, .36, HX('#b58cff'), g);
    r = cari('VOLUME EXPLOSION'); for (let i = 0; i < 4; i++) { const h = .1 + .32 * (m ? .2 : Math.abs(sin(t * 1.6 + i * 1.1))); G('kotak', r.dx - .98 + i * .13, .89 + h / 2, r.dz + .25, .1, h, .1, i % 2 ? r.w : HIJAU, .3); }
    r = cari('EXIT MANAGER'); x = r.dx - .85; z = r.dz + .22; G('kotak', x, 1.13, z, .2, .48, .16, GELAP); const lampu = data && data.open && data.open.length ? 1 : 0; [MERAH, EMAS, HIJAU].forEach((c, i) => G('bola', x, 1.28 - i * .145, z + .08, .12, .12, .06, c, !m && i === (lampu ? 1 : 2) ? 1 : .05));
    r = cari('PRE-PUMP BUYER'); x = r.dx - .85; z = r.dz + .22; for (let i = 0; i < 3; i++) { const p = m ? 0 : (t * .6 + i / 3) % 1; G('kerucut', x, .98 + p * .5, z, .2 * (1 - p * .5), .13, .2 * (1 - p * .5), HIJAU, .9 * (1 - p)); }
    r = cari('MARKET REGIME'); G('bola', r.dx - .85, 1.1, r.dz + .22, .34, .34, .34, HX('#2c8fd6'), .1); G('cincin', r.dx - .85, 1.1, r.dz + .22, .46, .4, .46, EMAS, .1, .4, t * .8); 
    r = cari('RUG CHECK'); G('kotak', r.dx - .85, 1.06, r.dz + .2, .4, .34, .3, ABU); G('cincin', r.dx - .85, 1.06, r.dz + .36, .24, .5, .24, GELAP, 0, PI / 2);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) G('butir', 3.95 + i * .85 + (j % 3) * .1, .35 + j * .32, -8.4, .06, .06, .04, m ? MERAH : HIJAU, m ? .4 : sin(t * 5 + i * 3 + j * 2) > 0 ? 1 : .1);
    for (const p of terbang) { const k = p.u, a = p.dari, b = p.ke, e = k * k * (3 - 2 * k); G('kotak', a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e + sin(k * PI) * .55, a[2] + (b[2] - a[2]) * e, .42, .03, .54, PUTIH, .3, k * 6.28, k * 2); }
    for (const c of koin) c.j ? G('kotak', c.x, c.y, c.z, .13, .02, .09, c.c, .5, c.r, c.r * 1.3) : G('tabung', c.x, c.y, c.z, .24, .05, .24, EMAS, .3, c.r, 0, c.r * .7);
    if (pesta && pesta.beli) { const q = pesta.r, k = pesta.u, yy = 1.6 + Math.pow(k, 2.2) * 1.4; const px = q.dx - .85; if (k < 2.2) { G('kapsul', px, yy, q.dz, .34, .8, .34, PUTIH); G('kerucut', px, yy + .46, q.dz, .3, .36, .3, MERAH); for (let i = 0; i < 3; i++) G('kotak', px + cos(i * 2.1) * .2, yy - .28, q.dz + sin(i * 2.1) * .2, .2, .24, .05, HIJAU, .2, 0, -i * 2.1); G('kerucut', px, yy - .62, q.dz, .24, .5 + .15 * sin(t * 40), .24, HX('#ffb02e'), 1, PI); } }
  }

  // ---------- layar monitor: nama, harga, % 24 jam asli; bentuk lilin hanya hiasan ----------
  let c2, x2, tex, acak = Array.from({ length: 16 }, (_, i) => Array.from({ length: 40 }, (_, j) => sin(j * .55 + i * 2) * .25 + sin(j * 1.7 + i) * .16 + ((j * 37 + i * 91) % 23) / 60));
  function gambarLayar(t) {
    const wt = (data && data.cycle && data.cycle.watch) || [];
    x2.textBaseline = 'alphabetic';
    for (let i = 0; i < 16; i++) {
      const X = (i % 4) * 256, Y = Math.floor(i / 4) * 160, q = wt.length ? wt[i % wt.length] : null, g = (n) => acak[i][((n % 40) + 40) % 40];
      x2.save(); x2.beginPath(); x2.rect(X, Y, 256, 160); x2.clip(); x2.fillStyle = malam ? '#050a12' : '#081a2b'; x2.fillRect(X, Y, 256, 160);
      if (!malam) {
        x2.strokeStyle = '#17344d'; x2.lineWidth = 2; for (let k = 1; k < 4; k++) { x2.beginPath(); x2.moveTo(X, Y + 40 * k); x2.lineTo(X + 256, Y + 40 * k); x2.stroke(); }
        const g0 = t * .8, n0 = Math.floor(g0); for (let k = 0; k < 15; k++) { const a = g(n0 + k), b = g(n0 + k + 1), px = X + (k - (g0 - n0)) * 19, y = (v) => Y + 118 - v * 62, up = b >= a; x2.fillStyle = up ? '#2fe36b' : '#ff4d5e'; x2.fillRect(px + 8, Math.min(y(a), y(b)) - 9, 3, Math.abs(y(a) - y(b)) + 18); x2.fillRect(px + 3, Math.min(y(a), y(b)), 13, Math.max(5, Math.abs(y(a) - y(b)))); }
        if (q) { x2.fillStyle = '#081a2bd0'; x2.fillRect(X, Y, 256, 44); x2.fillStyle = '#fff'; x2.font = '800 30px sans-serif'; x2.textAlign = 'left'; x2.fillText(String(q.pair).replace('_idr', '').toUpperCase(), X + 10, Y + 33); x2.textAlign = 'right'; x2.fillStyle = q.chg24 >= 0 ? '#5dffa5' : '#ff8a96'; x2.fillText((q.chg24 >= 0 ? '+' : '') + (q.chg24 * 100).toFixed(1) + '%', X + 246, Y + 33); }
      }
      x2.restore();
    }
    x2.fillStyle = '#06131f'; x2.fillRect(0, 640, 1024, 384); x2.textAlign = 'left';
    if (data) {
      const e = data.equity_curve.map((v) => v.equity).concat(data.equity).slice(-120), lo = Math.min(...e), hi = Math.max(...e), p = data.equity / data.start_equity - 1, col = p >= 0 ? '#2fe36b' : '#ff4d5e';
      x2.fillStyle = '#9fc3dc'; x2.font = '700 40px sans-serif'; x2.fillText('SALDO VIRTUAL', 36, 702); x2.fillStyle = '#fff'; x2.font = '800 78px sans-serif'; x2.fillText('Rp' + Math.round(data.equity).toLocaleString('id-ID'), 36, 782); x2.textAlign = 'right'; x2.fillStyle = col; x2.fillText((p >= 0 ? '+' : '') + (p * 100).toFixed(2) + '%', 990, 782);
      x2.strokeStyle = col; x2.lineWidth = 7; x2.lineJoin = 'round'; x2.beginPath(); e.forEach((v, i) => x2.lineTo(36 + i / Math.max(1, e.length - 1) * 952, hi > lo ? 990 - (v - lo) / (hi - lo) * 165 : 900)); x2.stroke();
    }
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c2); gl.generateMipmap(gl.TEXTURE_2D);
  }

  // ---------- perilaku ----------
  const depan = (r) => r.i ? [r.dx - .3, r.dz + 1.05] : [0, -6.75];
  function jalur(r, ke, pulang) {
    const naik = (ke.i ? ke.dz : -9) < r.dz, l = naik !== !!pulang ? .36 : -.36, c0 = r.sz - .82, d = depan(ke), c1 = ke.i ? ke.dz + 1.75 : -4.6, p = [[r.sx, r.sz], [r.sx, c0], [l, c0], [l, c1]];
    if (ke.i) p.push([d[0], c1]); else p.push([0, -5.4]);
    p.push(d); return pulang ? p.reverse() : p;
  }
  function kirim(a, b, teks, contoh) {
    if (!a || !b || a === b || a.st !== 'duduk' || a.senang > 0 || b.st !== 'duduk') return false;
    Object.assign(a, { st: 'jalan', ke: b, p: jalur(a, b), n: 1, kertas: true, pesan: (contoh ? 'CONTOH · ' : '') + teks, pulang: false }); return true;
  }
  function langkah(r, dt) {
    r.baca = Math.max(0, r.baca - dt); r.senang = Math.max(0, r.senang - dt);
    if (r.st === 'jalan') {
      r.duduk = Math.max(0, r.duduk - dt * 4);
      const q = r.p[r.n]; let dx = q[0] - r.x, dz = q[1] - r.z; const j = Math.hypot(dx, dz), v = 2.5 * dt;
      if (j <= v) { r.x = q[0]; r.z = q[1]; r.n++; } else { r.x += dx / j * v; r.z += dz / j * v; let d = Math.atan2(dx, dz) - r.yaw; d = Math.atan2(sin(d), cos(d)); r.yaw += d * Math.min(1, dt * 10); }
      if (r.n >= r.p.length) { if (r.pulang) { r.st = 'duduk'; r.yaw = r.syaw; r.pesan = ''; } else { r.st = 'serah'; r.w0 = 0; } }
    } else if (r.st === 'serah') {
      r.w0 += dt; let d = PI - r.yaw; d = Math.atan2(sin(d), cos(d)); r.yaw += d * Math.min(1, dt * 10);
      if (r.w0 > .5 && r.kertas) { r.kertas = false; terbang.push({ u: 0, dari: [r.x, 1.15, r.z - .5], ke: [r.ke.x, 1.2, r.ke.z + .6], r: r.ke }); }
      if (r.w0 > 1.9) { r.st = 'jalan'; r.p = jalur(r, r.ke, true); r.n = 1; r.pulang = true; r.pesan = ''; }
    } else r.duduk = Math.min(1, r.duduk + dt * 4);
  }
  const TEKS = (l) => { const k = l.pair && l.pair !== '-' ? sym(l.pair) : ''; return { FLAG: k + ' mulai ramai', PASS: k + ' lolos cek risiko', BLOCK: k + ' ditolak', SIZE: 'Modal ' + k + ' siap', EXIT: k + ' sudah dijual', TAKE: k + ' dijual sebagian', WHALE: 'Ada paus di ' + k, HOT: k + ' sedang diborong', RAMAI: k + ' ramai pembeli', EARLY: k + ' berpotensi pump', BOOM: 'Volume ' + k + ' meledak', NAIK: k + ' sedang naik', REPORT: 'Rapor harian selesai', SET: 'Cuaca pasar berubah', VOTE: 'Dewan setuju beli ' + k, FIX: 'Kesalahan sudah dibetulkan', ALERT: 'Ada yang perlu dicek' }[l.action]; };
  const RUTE = { FLAG: ['SCANNER', 'RUG CHECK'], PASS: ['RUG CHECK', 'CEO'], BLOCK: ['RUG CHECK', 'CEO'], SIZE: ['SIZER', 'EXECUTOR'], EXIT: ['EXIT MANAGER', 'CEO'], TAKE: ['EXIT MANAGER', 'CEO'], WHALE: ['WHALE DETECTOR', 'BUY RADAR'], HOT: ['BUY RADAR', 'CEO'], RAMAI: ['BUY RADAR', 'CEO'], EARLY: ['EARLY PUMP', 'PRE-PUMP BUYER'], BOOM: ['VOLUME EXPLOSION', 'RUG CHECK'], NAIK: ['SCANNER', 'BUY RADAR'], REPORT: ['EVALUATOR', 'CEO'], SET: ['MARKET REGIME', 'CEO'], VOTE: ['LOGGER', 'EXECUTOR'], FIX: ['AI DOKTER', 'CEO'], ALERT: ['AI DOKTER', 'CEO'] };
  const RUTIN = [['EVALUATOR', 'CEO'], ['VOLUME EXPLOSION', 'BUY RADAR'], ['LOGGER', 'EVALUATOR'], ['SCANNER', 'PRE-PUMP BUYER'], ['MARKET REGIME', 'CEO'], ['WHALE DETECTOR', 'RUG CHECK'], ['AI PREDICTION', 'EXECUTOR'], ['SIZER', 'CEO'], ['BUY RADAR', 'AI PREDICTION'], ['EXIT MANAGER', 'LOGGER'], ['PRE-PUMP BUYER', 'CEO'], ['EARLY PUMP', 'SCANNER']];
  function kejadian(l, contoh) {
    if (l.action === 'ENTER' || l.action === 'ADD') antre.unshift({ beli: true, l, contoh });
    else if (RUTE[l.action]) antre.push({ a: RUTE[l.action][0], b: RUTE[l.action][1], teks: TEKS(l) + (contoh ? '' : ' · ' + tm(l.ts)), contoh });
  }
  function rayakan(o) {
    const r = cari(o.l.agent === 'PRE-PUMP BUYER' ? 'PRE-PUMP BUYER' : 'EXECUTOR'); pesta = { u: 0, beli: true, r, teks: o }; fokus = null;
    for (const q of R) if (q.st === 'duduk') q.senang = q === r ? 6.5 : !q.i ? 5.5 : 3.6 + (q.i % 4) * .4;
    for (let i = 0; i < 90; i++) { const a = i * 2.4, v = 1 + (i % 9) * .35; koin.push({ x: r.dx, y: 1.4, z: r.dz, vx: cos(a) * v, vy: 5 + (i % 7) * .6, vz: sin(a) * v, r: i, j: i % 3 > 0, c: [HIJAU, CYAN, MERAH, EMAS, r.w][i % 5], d: (i % 6) * .25 }); }
    const b = $('k3Beli'); b.innerHTML = '<b>🚀 ' + (o.contoh ? 'CONTOH BUY' : 'BUY ' + esc(sym(o.l.pair))) + '</b><span>' + esc(o.contoh ? 'Semangat berusaha! 💪' : tm(o.l.ts) + ' · ' + String(o.l.reason).replace(/ \\(virtual\\)/g, '').slice(0, 90)) + '</span>'; b.classList.add('on');
  }
  function urus(dt) {
    for (const r of R) langkah(r, dt);
    terbang = terbang.filter((p) => { p.u += dt * 1.5; if (p.u < 1) return true; p.r.baca = 2.6; return false; });
    koin = koin.filter((c) => { if ((c.d -= dt) > 0) return true; c.vy -= 9.5 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.r += dt * 6; return c.y > 0; });
    if (pesta && (pesta.u += dt) > 6.5) { pesta = null; $('k3Beli').classList.remove('on'); }
    if (malam) return;
    jeda -= dt;
    if (jeda > 0 || pesta) return;
    const jalan = R.filter((r) => r.st !== 'duduk').length;
    if (antre.length) { const o = antre[0]; if (o.beli) { antre.shift(); rayakan(o); jeda = 4; return; } if (jalan < 4) { if (kirim(cari(o.a), cari(o.b), o.teks, o.contoh)) antre.shift(); else if ((o.c = (o.c || 0) + 1) > 12) antre.shift(); else antre.push(antre.shift()); } jeda = 1.4; return; }
    if (jalan < 2 && !tenang) { const [a, b] = RUTIN[rutin++ % RUTIN.length]; kirim(cari(a), cari(b), 'Laporan rutin ' + cari(a).papan); }
    jeda = 3;
  }

  // ---------- kamera & gambar ----------
  function kamera(dt) {
    const f = fokus, k = Math.min(1, dt * 4), asp = W / H, fov = .48, tn = Math.tan(fov / 2);
    const jauh = Math.max(7.2 / (tn * asp), 8.4 / tn) + 2;
    const g = f ? { x: f.x + .15, y: 1.3, z: f.z + .3, d: 10.5 / Math.min(1, asp * 1.25) } : { x: kam.mx, y: .4, z: -.15 + kam.mz, d: jauh / kam.zum };
    kam.d = kam.d ? kam.d + (g.d - kam.d) * k : g.d; kam.tx += (g.x - kam.tx) * k; kam.ty += (g.y - kam.ty) * k; kam.tz += (g.z - kam.tz) * k;
    const p = f ? .64 : kam.pitch; kam.p = (kam.p ?? p) + (p - (kam.p ?? p)) * k;
    eye[0] = kam.tx + sin(kam.yaw) * cos(kam.p) * kam.d; eye[1] = kam.ty + sin(kam.p) * kam.d; eye[2] = kam.tz + cos(kam.yaw) * cos(kam.p) * kam.d;
    const n = Math.max(1, kam.d - 20), z = kam.d + 24, pr = new Float32Array([1 / (tn * asp), 0, 0, 0, 0, 1 / tn, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, 2 * z * n / (n - z), 0]);
    VP.set(mul(pr, look(eye, [kam.tx, kam.ty, kam.tz])));
  }
  const proj = (x, y, z) => { const w = VP[3] * x + VP[7] * y + VP[11] * z + VP[15]; return [(VP[0] * x + VP[4] * y + VP[8] * z + VP[12]) / w * .5 * W + W / 2, H / 2 - (VP[1] * x + VP[5] * y + VP[9] * z + VP[13]) / w * .5 * H]; };
  let fb, dt2, lvp, terang = 1, tl = 0, lalu = 0, hit = 0, rata = 33, mutu = 1.8;
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function bingkai(now) {
    requestAnimationFrame(bingkai);
    if (document.hidden || !tampak || !box.offsetParent && !fs) { lalu = now; return; }
    if (now - lalu < 30) return;
    const sela = now - lalu, dt = Math.min(.06, sela / 1000); lalu = now;
    if (sela < 400 && ++hit > 0) { rata += (sela - rata) * .05; if (hit > 60 && rata > 55 && mutu > .9) { mutu = mutu > 1.3 ? 1.2 : .9; hit = -20; rata = 33; W = 0; } }
    gambar(dt);
  }
  function gambar(dt) {
    T += dt;
    const w = L3.clientWidth, h = L3.clientHeight, pr = Math.min(mutu, devicePixelRatio || 1);
    if (w !== W || h !== H) { W = w; H = h; cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); kam.d = 0; }
    const m = demo > 0 ? false : (data ? data._malam : !!padam); if (demo > 0 && (demo -= dt) <= 0) { antre = []; status(); }
    if (m !== malam) { malam = m; tl = 0; if (m) for (const r of R) { if (r.st !== 'duduk') Object.assign(r, { st: 'duduk', x: r.sx, z: r.sz, yaw: r.syaw, kertas: false, pesan: '' }); } }
    terang += ((malam ? .16 : 1) - terang) * Math.min(1, dt * 3);
    urus(dt); kamera(dt);
    if ((tl -= dt) <= 0) { gambarLayar(T); tl = malam ? 5 : .3; }
    gerak.nol(); for (const r of R) robot(r, T); hiasan(T); gerak.kirim();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, 2048, 2048); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(PS.p); gl.uniformMatrix4fv(PS.vp, false, lvp); gl.uniformMatrix4fv(PS.lvp, false, lvp); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 3); diam.gambar(); gerak.gambar(); gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(.027, .043, .1, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(P.p); gl.uniformMatrix4fv(P.vp, false, VP); gl.uniformMatrix4fv(P.lvp, false, lvp); gl.uniform3fv(P.mata, eye); gl.uniform1f(P.terang, terang); gl.uniform1i(P.sh, 0); gl.uniform1i(P.tx, 1);
    const g = pesta ? Math.min(1, pesta.u * 2, (6.5 - pesta.u)) * (.6 + .4 * sin(T * 9)) : 0; gl.uniform4f(P.pesta, pesta ? pesta.r.dx : 0, 1.2, pesta ? pesta.r.dz : 0, Math.max(0, g));
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, dt2); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1f(P.mode, 0); diam.gambar(); gerak.gambar(); gl.uniform1f(P.mode, 2); layar.gambar();
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniform1f(P.mode, 1); kaca.gambar(); gl.depthMask(true); gl.disable(gl.BLEND);
    const isi = [];
    for (const r of R) {
      const a = proj(r.dx, .3, r.dz + .56), e = tags[r.i]; e.t.style.transform = 'translate(' + a[0].toFixed(1) + 'px,' + a[1].toFixed(1) + 'px) translate(-50%,-50%)';
      const q = r.pesan && r.st !== 'duduk'; e.b.style.opacity = q ? 1 : 0;
      if (q) { if (e.b.textContent !== r.pesan) e.b.textContent = r.pesan; const c = proj(r.x, 2.75, r.z), bw = e.b.offsetWidth / 2 + 4, bh = e.b.offsetHeight + 4, X = Math.max(bw, Math.min(W - bw, c[0])); let Y = Math.max(bh, c[1]); for (const o of isi) if (Math.abs(o[0] - X) < o[2] + bw && Math.abs(o[1] - Y) < bh) Y = o[1] + (Y > o[1] ? bh : -bh); isi.push([X, Y, bw]); e.b.style.transform = 'translate(' + X.toFixed(1) + 'px,' + Y.toFixed(1) + 'px) translate(-50%,-100%)'; }
    }
  }
  function status() {
    const i = $('k3Info'), f = fokus;
    if (!data && demo <= 0) { i.innerHTML = '<b>' + (padam ? '🌙 Kantor tutup sementara' : '⏳ Memuat…') + '</b><p>' + esc(padam) + '</p>'; return; }
    if (f) { i.innerHTML = '<b>' + f.emoji + ' ' + esc(f.nama) + '<em style="background:' + (malam || !f.aktif ? '#5b6c7d' : '#0b7a4b') + '">' + esc(malam ? 'ISTIRAHAT' : f.cap) + '</em></b><span>' + esc(f.tugas) + '</span><p>' + esc(f.kata) + '</p>'; return; }
    const c = data && data.cycle, n = R.filter((r) => r.aktif).length;
    i.innerHTML = demo > 0 ? '<b>🎬 Mode contoh</b><p>Semangat berusaha! 💪</p>' : data._malam ? '<b>🌙 ' + (data._telat ? 'Bot belum melapor' : 'Bot dijeda') + '</b><p>' + (data._telat && c ? 'Laporan terakhir ' + tglS(c.ts) + '. ' : '') + 'Semua karyawan istirahat.</p>' : '<b>🏢 ' + n + ' sibuk · ' + (15 - n) + ' siaga</b><p>Ketuk karyawan untuk melihat pekerjaannya. Geser untuk memutar, cubit untuk memperbesar.</p>';
  }
  function update(s) {
    if (!siap) return; const c = s.cycle; data = s; s._telat = !c || Date.now() - c.ts > 16 * 6e4; s._malam = s._telat || !s.running;
    for (const r of R) {
      const a = AG.find((x) => x[0] === r.k);
      if (a) { r.kata = a[3]; r.cap = a[4] === 'IDLE' ? 'SIAGA' : a[4]; r.aktif = a[4] !== 'IDLE'; }
      else { const d = ((c && c.dewan) || [])[0]; r.kata = 'Saldo virtual ' + idr(s.equity) + ' · ' + (d ? 'Dewan AI ' + (d.ok ? 'setuju beli ' : 'menolak ') + sym(d.pair) + ' (suara ' + d.total + ')' : 'menunggu usulan dari tim'); r.cap = d ? 'RAPAT' : 'MEMIMPIN'; r.aktif = true; }
    }
    const L = s.log.slice().reverse(), baru = lastId == null ? L.filter((l) => Date.now() - l.ts < 30 * 6e4).slice(-8) : L.filter((l) => l.id > lastId);
    if (L.length) lastId = L[L.length - 1].id;
    if (!s._malam) for (const l of baru.slice(-12)) kejadian(l);
    tl = 0; status();
  }
  function mati(pesan) { if (!siap || data) return; padam = pesan || 'Data bot belum bisa dimuat.'; status(); }
  function contoh() {
    demo = 45; antre = []; fokus = null; jeda = .8; const l = (agent, action) => ({ agent, action, pair: 'KOIN_idr', reason: '', ts: Date.now() });
    for (const x of [l('EARLY PUMP', 'EARLY'), l('SCANNER', 'FLAG'), l('RUG CHECK', 'PASS'), l('SIZER', 'SIZE')]) kejadian(x, true);
    antre.push({ beli: true, l: l('EXECUTOR', 'ENTER'), contoh: true }, { a: 'EVALUATOR', b: 'CEO', teks: 'Laporan pembelian', contoh: true }); status();
  }
  function sentuh() {
    const p = new Map(); let j0 = 0, gs = 0, x0 = 0, y0 = 0;
    const jarak = () => { const [a, b] = [...p.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    cv.onpointerdown = (e) => { p.set(e.pointerId, [e.clientX, e.clientY]); if (p.size === 1) { gs = 0; x0 = e.clientX; y0 = e.clientY; } else if (p.size === 2) { j0 = jarak(); gs = 99; } };
    cv.onpointermove = (e) => { const q = p.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; gs = Math.max(gs, Math.hypot(e.clientX - x0, e.clientY - y0)); p.set(e.pointerId, [e.clientX, e.clientY]);
      if (p.size === 2) { const j = jarak(); kam.zum = Math.max(.8, Math.min(3, kam.zum * j / j0)); j0 = j; }
      else if (gs > 6) { cv.setPointerCapture(e.pointerId); kam.yaw = Math.max(-.75, Math.min(.75, kam.yaw - dx * .006)); if (fs) kam.pitch = Math.max(.45, Math.min(1.25, kam.pitch + dy * .005)); } };
    const lepas = (e) => { if (!p.delete(e.pointerId) || e.type === 'pointercancel' || gs > 6) return; const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let m = null, d = 34; for (const r of R) { const c = proj(r.x, 1.7, r.z), k = Math.hypot(c[0] - x, c[1] - y); if (k < Math.max(d, fokus ? 60 : 0)) { d = k; m = r; } } fokus = m === fokus ? null : m; status(); };
    cv.onpointerup = lepas; cv.onpointercancel = lepas;
    cv.onwheel = (e) => { if (!fs) return; e.preventDefault(); kam.zum = Math.max(.8, Math.min(3, kam.zum * (1 - e.deltaY * .001))); };
  }
  function mulai() {
    box = $('k3'); cv = $('k3c'); L3 = $('k3v');
    try {
      gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' }); if (!gl) throw new Error('WebGL2 tidak ada');
      P = prog(VS, FS); PS = prog(VS, '#version 300 es\\nprecision mediump float; void main(){}');
      for (const [n, [v, ix]] of Object.entries({ bola: bola(12, 20), kepala: bola(40, 56), butir: bola(6, 10), kapsul: kapsul(), tabung: tabung(.5), kerucut: tabung(.01), cincin: cincin(), kotak: kotak(), bidang: bidang() })) { const a = gl.createBuffer(), b = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, a); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); MESH[n] = { v: a, i: b, n: ix.length }; }
      perabot(); diam.kirim(); kaca.kirim(); layar.kirim();
      dt2 = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, dt2); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, 2048, 2048); for (const [k, v] of [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, dt2, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('bayangan gagal');
      const q = norm([-.5, 1, .55]), o = new Float32Array([1 / 13, 0, 0, 0, 0, 1 / 13, 0, 0, 0, 0, -1 / 22, 0, 0, 0, -1, 1]); lvp = mul(o, look(q.map((x) => x * 22), [0, 0, 0]));
      c2 = document.createElement('canvas'); c2.width = c2.height = 1024; x2 = c2.getContext('2d'); tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    } catch (e) { console.warn('Kantor 3D:', e.message); return; }
    for (const r of R) { const t = document.createElement('div'), b = document.createElement('div'); t.className = 'k3t'; t.textContent = r.emoji + ' ' + r.papan; b.className = 'k3b'; $('k3l').append(t, b); tags.push({ t, b }); }
    box.hidden = false; $('kantor').hidden = true; $('kInfo').parentNode.hidden = true; siap = true; sentuh();
    cv.addEventListener('webglcontextlost', () => { siap = false; box.hidden = true; $('kantor').hidden = false; $('kInfo').parentNode.hidden = false; layarPenuh(false); });
    new IntersectionObserver((e) => { tampak = e[0].isIntersecting; }).observe(box);
    $('k3Demo').onclick = contoh; $('k3Penuh').onclick = () => layarPenuh(!fs); $('k3Reset').onclick = () => { Object.assign(kam, { yaw: 0, pitch: .93, zum: 1 }); fokus = null; status(); };
    requestAnimationFrame(bingkai);
  }
  function layarPenuh(v) { fs = v; box.classList.toggle('penuh', v); document.body.style.overflow = v ? 'hidden' : ''; $('k3Penuh').textContent = v ? '✕ Tutup' : '⛶ Layar penuh'; if (!v) kam.pitch = .93; }
  mulai();
  return { update, mati, uji: { R, gambar, contoh, kam, pilih: (i) => { fokus = i == null ? null : R[i]; status(); }, get pesta() { return pesta; }, get antre() { return antre; }, get malam() { return malam; } } };
})();
<\/script>
<script>
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const idr = (x) => 'Rp' + Math.round(x).toLocaleString('id-ID');
const sidr = (x) => (x >= 0 ? '+' : '-') + 'Rp' + Math.abs(Math.round(x)).toLocaleString('id-ID');
const pct = (x, d = 2) => x == null ? '–' : (x >= 0 ? '+' : '') + (x * 100).toFixed(d) + '%';
const price = (x) => x >= 1 ? 'Rp' + Number(x).toLocaleString('id-ID', {maximumFractionDigits: x < 100 ? 4 : 0}) : 'Rp' + Number(x).toPrecision(4);
// Saham Amerika ditampilkan dalam DOLAR. Harga disimpan dalam Rupiah (satu modal bersama), dibagi kurs USD terbaru.
let KURS = null;
const isUS = (p) => /^US(:|$)/.test(String(p || ''));
const usd2 = (x) => '$' + Number(x).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const gAttr = (p) => { const s = String(p || ''), i = s.indexOf(':'); return ' data-gk="' + esc(i > 0 ? s.slice(i + 1) : sym(s)) + '" data-gp="' + (i > 0 ? s.slice(0, i) : 'KRIPTO') + '"'; };
const hp = (x, p) => x == null ? '–' : x === 0 ? 'belum aktif' : isUS(p) && KURS ? usd2(x / KURS) : price(x);
const mUS = (x, p) => isUS(p) && KURS ? ' <small style="color:var(--mute)">(' + (x < 0 ? '-' : '') + usd2(Math.abs(x) / KURS) + ')</small>' : '';
const wprice = (x) => x >= 100 ? Math.round(x).toLocaleString('id-ID') : Number(x).toLocaleString('id-ID', {maximumSignificantDigits: 4});
const sym = (p) => String(p || '').replace('_idr', '').toUpperCase();
// tanggal + jam WIB, mis. "Rab, 16 Des 2026 · 12.49"
const tgl = (ts) => ts ? new Date(ts).toLocaleDateString('id-ID', {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta'}) + ' · ' + tm(ts) : '–';
const tglS = (ts) => ts ? new Date(ts).toLocaleDateString('id-ID', {day: 'numeric', month: 'short', timeZone: 'Asia/Jakarta'}) + ' ' + tm(ts) : '–';
const lama = (ms) => { const m = Math.max(0, Math.floor(ms / 6e4)), h = Math.floor(m / 60), d = Math.floor(h / 24); return d ? d + ' hari ' + h % 24 + ' jam' : h ? h + ' jam ' + m % 60 + ' mnt' : m + ' mnt'; };
const tm = (ts) => new Date(ts).toLocaleTimeString('id-ID', {hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta'});
const ACT_COLORS = {RAMAI:'#ff7a1a',VOTE:'#ffd23f',HOT:'#3d9bff',EARLY:'#ff7a1a',WHALE:'#2fc8ff',BOOM:'#ff3d6e',NAIK:'#19d3c5',TAKE:'var(--gold)',SET:'var(--cyan)',REPORT:'var(--green)',RESUME:'var(--green)',PAUSE:'var(--mute)',MANUAL:'var(--gold)',FILTER:'var(--gold)',SOURCE:'var(--cyan)',PASS:'var(--green)',ENTER:'var(--green)',EXIT:'var(--cyan)',BLOCK:'var(--red)',ERROR:'var(--red)',SKIP:'var(--mute)'};
const COLORS = {SCANNER:'var(--scan)','RUG CHECK':'var(--rug)',SIZER:'var(--size)',EXECUTOR:'var(--exec)',LOGGER:'var(--logr)',EQUITY:'var(--eq)','MARKET REGIME':'#19d3c5','EXIT MANAGER':'#ff4fb8',EVALUATOR:'#c6e83a','BUY RADAR':'#3d9bff','DEWAN AI':'#ffd23f','EARLY PUMP':'#ff7a1a','WHALE DETECTOR':'#2fc8ff','VOLUME EXPLOSION':'#ff3d6e','AI PREDICTION':'#a66bff','PRE-PUMP BUYER':'#2fe36b','AI DOKTER':'#4ff0c0','PEMANTAU KENAIKAN':'#19d3c5',YOU:'var(--ink)'};
const COIN = {BTC:'#f7931a',ETH:'#6c7cff',SOL:'#14b88f',PEPE:'#3c9a3c',DOGE:'#c9a227',POL:'#8247e5',VET:'#2a5bd7',XRP:'#3b4a63',BNB:'#d9a400',TRX:'#d32f2f',ADA:'#2a6bd1',LTC:'#7d8ea8'};
const ICONS = {
  SCANNER:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  'RUG CHECK':'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  SIZER:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  EXECUTOR:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
  LOGGER:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h3"/>',
  EQUITY:'<path d="M5 20V12M12 20V6M19 20v-9" stroke-width="4"/>',
  'MARKET REGIME':'<circle cx="12" cy="12" r="9"/><path d="M12 12l5-4M12 3v2M3 12h2M19 12h2"/>',
  'EXIT MANAGER':'<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
  'BUY RADAR':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  'EARLY PUMP':'<path d="M12 3c3 2 5 6 5 10l-2 3H9l-2-3c0-4 2-8 5-10zM9 19l-2 2M15 19l2 2M12 19v3"/><circle cx="12" cy="10" r="1.6"/>',
  'WHALE DETECTOR':'<path d="M3 13c2-4 7-5 11-3 2 1 3 3 5 2l2-2v4c-1 3-4 5-8 5H8c-3 0-5-2-5-6z"/><path d="M16 6c0-2 2-3 3-2M19 4c1-1 2 0 2 1"/>',
  'VOLUME EXPLOSION':'<path d="M12 2l2 6 6-2-4 5 5 3-6 1 1 6-4-4-4 4 1-6-6-1 5-3-4-5 6 2z"/>',
  'AI PREDICTION':'<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 7V4M9 12h.01M15 12h.01M9 15h6M3 11v3M21 11v3"/>',
  'PRE-PUMP BUYER':'<path d="M4 17l5-5 4 3 7-9M15 6h5v5"/><path d="M4 21h16"/>',
  EVALUATOR:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16l2 2 4-4"/>',
  'AI DOKTER':'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M9 6V4h6v2M12 10v6M9 13h6"/>'
};

var GLOB = null, GLOB_TS = 0;
function renderHSaham(m){
  if (!m || !m.open) { $('hsInfo').textContent = m && m.error ? 'Error: ' + m.error : 'Aktif setelah siklus berikutnya.'; return; }
  const v = m.view, nm = (pair) => String(pair).split(':')[1], bendera = (ps) => ps === 'US' ? '🇺🇸' : '🇮🇩';
  const warna = (x) => x >= 0 ? 'up' : 'down';
  $('hsTs').textContent = v ? tm(v.ts) : '';
  const tot = (m.stats || []).reduce((a, x) => ({ n: a.n + x.n, w: a.w + x.menang, p: a.p + x.pnl }), { n: 0, w: 0, p: 0 });
  $('hsInfo').innerHTML = (v ? '🇺🇸 bursa AS ' + (v.buka.US ? '<b class="up">BUKA</b>' : 'tutup') + ' · 🇮🇩 BEI ' + (v.buka.ID ? '<b class="up">BUKA</b>' : 'tutup') + ' · ' : '') +
    (tot.n ? tot.w + ' menang dari ' + tot.n + ' · <b class="' + warna(tot.p) + '">' + sidr(tot.p) + '</b>' : 'belum ada trade selesai') + (m.error ? ' · Error: ' + esc(m.error) : '');
  $('hsN').textContent = m.open.length;
  $('hsOpen').innerHTML = m.open.map((p) => {
    const fee = p.pasar === 'ID' ? 0.0025 : 0.001, laba = p.qty * p.bid * (1 - fee) + (p.proceeds || 0) - p.cost, g = p.avg ? p.bid / p.avg - 1 : 0;
    const man = p.plan && p.plan.manual;
    return '<div class="trade live gklik"' + gAttr(p.pair) + '' + (man ? ' style="border-color:#38e1ff"' : '') + '><div class="t"><b>' + bendera(p.pasar) + ' ' + esc(nm(p.pair)) + ' <span class="bd"' + (man ? ' style="color:#38e1ff;border-color:#38e1ff"' : '') + '>' + (man ? 'HOLD MANUAL' : 'HOLD SAHAM') + '</span></b><span class="' + warna(g) + '" style="font-weight:800">' + pct(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b> · ' + p.buys.map((b) => b.tag).join('+') + '</span><span>jumlah</span><span>' + p.qty.toLocaleString('id-ID') + ' lembar' + (p.pasar === 'ID' ? ' (' + Math.round(p.qty / 100) + ' lot)' : '') + '</span>' +
      '<span>harga</span><span>rata-rata ' + hp(p.avg, p.pair) + ' · kini ' + hp(p.bid, p.pair) + '</span>' +
      ((p.plan.S || []).length ? '<span>support</span><span class="up">' + p.plan.S.map((x) => hp(x, p.pair)).join(' / ') + '</span>' : '') + ((p.plan.R || []).length ? '<span>resistance</span><span style="color:var(--gold)">' + p.plan.R.map((x) => hp(x, p.pair)).join(' / ') + '</span>' : '') +
      (man ? '<span>jual</span><span style="color:#38e1ff"><b>hanya manual oleh Anda</b> · AI tidak menjual</span>' : '<span>SL</span><span class="down">' + hp(p.sl, p.pair) + '</span>') + '<span>modal</span><span>' + idr(p.cost) + mUS(p.cost, p.pair) + '</span>' +
      ((p.proceeds || 0) > 0 ? '<span>sudah dijual</span><span>' + idr(p.proceeds) + mUS(p.proceeds, p.pair) + '</span>' : '') +
      '<span>hasil</span><span class="' + warna(laba) + '">' + sidr(laba) + mUS(laba, p.pair) + ' setelah fee</span></div>' +
      '<div class="btns" style="margin-top:8px">' + (p.pasar === 'US' || p.qty >= 200 ? '<button class="hsJual" data-id="' + p.id + '" data-persen="50" data-kode="' + esc(nm(p.pair)) + '" data-pair="' + esc(p.pair) + '" data-kini="' + (p.bid || 0) + '" style="border-color:var(--gold);color:#fff">Jual 50%</button>' : '') +
      '<button class="hsJual" data-id="' + p.id + '" data-persen="100" data-kode="' + esc(nm(p.pair)) + '" data-pair="' + esc(p.pair) + '" data-kini="' + (p.bid || 0) + '" data-hasil="' + laba + '" style="border-color:var(--red);color:#fff">\u{1F534} Jual semua</button>' + jtTombol('hsaham_pos', p.id) + '</div>' + jtInfo('hsaham_pos', p.id) + '</div>';
  }).join('') || '<div class="empty">Belum ada. Membeli otomatis saat saham tren naik turun ke support S1 dan bursa buka, atau beli manual di bawah.</div>';
  const W = {'SIAP BELI': 'var(--green)', 'TUNGGU TURUN': '#38e1ff', TUNGGU: 'var(--gold)', 'TREN TURUN': 'var(--red)', DATA: 'var(--mute)'};
  $('hsCand').innerHTML = v && v.kandidat ? v.kandidat.slice(0, 24).map((c) => '<div class="srow hrow4 hsPick" data-kode="' + esc(nm(c.pair)) + '" data-pasar="' + c.pasar + '" style="cursor:pointer"><span><b>' + bendera(c.pasar) + ' ' + esc(nm(c.pair)) + '</b> <span class="bd" style="color:' + (W[c.status] || '#fff') + ';border-color:' + (W[c.status] || '#fff') + '">' + esc(c.status) + '</span><br><small style="color:var(--mute)">' + esc(c.note || '') + '</small></span>' +
    '<span>' + (c.S1 ? hp(c.S1, c.pair) : '–') + '</span><span class="' + (c.dist != null && c.dist <= 0.015 ? 'up' : '') + '">' + (c.dist != null ? pct(c.dist, 1) : '–') + '</span><span>' + (c.R1 ? hp(c.R1, c.pair) : '–') + '</span></div>').join('') : '<div class="empty">Menunggu data harian.</div>';
  $('hsHist').innerHTML = m.closed.map((p) => '<div class="pdc gklik"' + gAttr(p.pair) + '><div class="r"><b>' + bendera(p.pasar) + ' ' + esc(nm(p.pair)) + '</b><b class="' + warna(p.pnl) + '">' + pct(p.pnl_pct) + '</b></div><div class="r"><span>' + esc(p.exit_reason || '') + '</span><b class="' + warna(p.pnl) + '">' + sidr(p.pnl) + '</b></div></div>').join('') || '<div class="empty">Belum ada.</div>';
  $('hsTog').textContent = m.running ? '❚❚ jeda HOLD saham' : '▶ jalankan HOLD saham';
  $('hsNote').textContent = 'Saham AS: 20 saham besar (AAPL, MSFT, NVDA, dll). Saham Indonesia: 20 saham LQ45 (BBCA, BBRI, TLKM, dll), dibeli per lot 100 lembar; saham AS boleh pecahan lembar. SL di bawah support terakhir, maksimal -5%. Setelah R1 terjual, SL naik ke titik impas. Maks 2 saham AS + 2 saham Indonesia, anggaran 12% saldo per saham, maks 30 hari. Fee AS 0,1%, BEI beli 0,15% / jual 0,25%.';
}
function renderBrief(b){
  const el = $('brief'); if (!el) return;
  if (!b || !b.ts) { el.style.display = 'none'; return; }
  if (!GLOB_TS || Date.now() - GLOB_TS > 10 * 6e4) {
    GLOB_TS = Date.now();
    fetch('https://api.coingecko.com/api/v3/global').then((r) => r.json()).then((j) => { const d = j && j.data; if (d && d.total_market_cap) { GLOB = { mcap: d.total_market_cap.usd, dom: (d.market_cap_percentage || {}).btc, chg: d.market_cap_change_percentage_24h_usd }; renderBrief(b); } })
      .catch(() => fetch('https://api.coinpaprika.com/v1/global').then((r) => r.json()).then((p) => { if (p && p.market_cap_usd) { GLOB = { mcap: p.market_cap_usd, dom: p.bitcoin_dominance_percentage, chg: p.market_cap_change_24h }; renderBrief(b); } }).catch(() => {}));
  }
  const g = GLOB || b.glob || {}, f = b.fng || {};
  const usd = (x) => x >= 1e12 ? '$' + (x / 1e12).toFixed(2).replace('.', ',') + ' T' : x >= 1e9 ? '$' + (x / 1e9).toFixed(1).replace('.', ',') + ' M' : '$' + Math.round(x).toLocaleString('id-ID');
  const rpS = (x) => x >= 1e12 ? 'Rp' + (x / 1e12).toFixed(1).replace('.', ',') + ' T' : x >= 1e9 ? 'Rp' + (x / 1e9).toFixed(1).replace('.', ',') + ' M' : 'Rp' + (x / 1e6).toFixed(0) + ' jt';
  const fv = f.v, fNama = fv == null ? '–' : fv < 25 ? 'Takut Ekstrem' : fv < 45 ? 'Takut' : fv < 55 ? 'Netral' : fv < 75 ? 'Serakah' : 'Serakah Ekstrem';
  const fWarna = fv == null ? 'var(--mute)' : fv < 45 ? '#ffb02e' : fv < 55 ? '#cfd8ff' : '#5dffa5';
  const fKet = fv == null ? '' : fv < 25 ? 'Pasar sangat takut. Sering jadi zona peluang, tapi bot tetap beli selektif.' : fv < 45 ? 'Pasar waspada. Bot beli selektif dengan ukuran kecil.' : fv < 55 ? 'Pasar seimbang, belum ada arah kuat.' : fv < 75 ? 'Pasar optimis. Waspadai koin yang sudah naik tinggi.' : 'Pasar terlalu serakah. Risiko koreksi tinggi, bot memperkecil ukuran.';
  const kotak = (lbl, val, w) => '<div style="flex:1;min-width:0;padding:8px 6px;border:1px solid var(--line,#2a3644);border-radius:12px;text-align:center"><small style="display:block;font-size:10px;color:var(--mute)">' + lbl + '</small><b style="font-size:14px;color:' + (w || '#fff') + '">' + val + '</b></div>';
  const baris = (ik, w, judul, isi, ket) => '<div style="display:flex;gap:10px;padding:9px 0;border-top:1px solid rgba(255,255,255,.06)"><span style="color:' + w + ';font-weight:800">' + ik + '</span><div style="min-width:0"><small style="color:var(--mute);font-size:10.5px">' + judul + '</small><div style="font-weight:700">' + isi + '</div>' + (ket ? '<small style="color:var(--mute)">' + ket + '</small>' : '') + '</div></div>';
  let h = '<div style="display:flex;gap:6px;margin-bottom:10px">' +
    kotak('Total MCap', g.mcap ? usd(g.mcap) : '–') + kotak('BTC Dom', g.dom != null ? g.dom.toFixed(1).replace('.', ',') + '%' : '–', '#ffb02e') +
    kotak('24j', g.chg != null ? (g.chg >= 0 ? '+' : '') + g.chg.toFixed(1).replace('.', ',') + '%' : '–', g.chg >= 0 ? '#5dffa5' : '#ff6b8a') +
    kotak('Fear&Greed', fv != null ? fv : '–', fWarna) + '</div>';
  h += '<div style="padding:12px 14px;border:1.5px solid rgba(47,227,200,.35);border-radius:16px;background:linear-gradient(160deg,rgba(47,227,200,.10),rgba(0,0,0,0))">' +
    '<div style="display:flex;justify-content:space-between;align-items:center"><b style="color:#2fe3c8;letter-spacing:1px;font-size:12px">🧠 RINGKASAN AI HARI INI</b><small style="color:var(--mute)">' + tm(b.ts) + '</small></div>';
  if (b.mover) h += baris('↗', '#5dffa5', 'Kenaikan teratas', '$' + esc(sym(b.mover.pair)) + ' memimpin ' + pct(b.mover.chg), 'volume 24j ' + rpS(b.mover.vol) + ' · peringkat volume #' + b.mover.rank);
  h += baris(fv != null && fv < 45 ? '↘' : '↗', fWarna, 'Sentimen pasar', 'Fear & Greed ' + (fv ?? '–') + ' · ' + fNama, fKet + (b.breadth ? ' ' + b.breadth.naik + ' dari ' + b.breadth.total + ' koin likuid naik dalam 24 jam.' : ''));
  h += baris(b.btc >= 0 ? '↗' : '↘', b.btc >= 0 ? '#5dffa5' : '#ff6b8a', 'Bitcoin', 'BTC ' + pct(b.btc) + ' dalam 24 jam', b.hati ? '⚠️ Mode hati-hati: ' + esc(b.hati) : 'Kondisi BTC normal, robot beli ukuran biasa.');
  if (b.hidden) h += baris('↗', '#38e1ff', 'Momentum tersembunyi', '$' + esc(sym(b.hidden.pair)) + ' · perhatian rendah, naik kuat', pct(b.hidden.chg) + ' · volume ' + rpS(b.hidden.vol) + ' · peringkat volume #' + b.hidden.rank);
  if (b.pembeli) h += baris('🐋', '#3d9bff', 'Tekanan pembeli terkuat', '$' + esc(sym(b.pembeli.pair)) + ' · ' + Math.round(b.pembeli.ratio * 100) + '% beli agresif', b.pembeli.n + ' transaksi terakhir');
  if (b.loser) h += baris('↘', '#ff6b8a', 'Penurunan terdalam', '$' + esc(sym(b.loser.pair)) + ' ' + pct(b.loser.chg), 'hindari menangkap pisau jatuh');
  el.innerHTML = h + '</div>'; el.style.display = '';
}
function jualBtn(t, p, laba){
  if (!p || p.id == null || !/_idr$/.test(String(p.pair))) return '';
  return '<div class="btns" style="margin-top:8px"><button class="rJual" data-t="' + t + '" data-id="' + p.id + '" data-koin="' + esc(sym(p.pair)) + '" data-kini="' + (p.bid || 0) + '" data-hasil="' + (laba || 0) + '" style="border-color:var(--red);color:#fff;width:100%">🔴 Jual sekarang</button></div>';
}
document.addEventListener('click', async (ev) => {
  const btn = ev.target.closest ? ev.target.closest('.rJual') : null; if (!btn) return;
  const koin = btn.dataset.koin, hs = +btn.dataset.hasil || 0;
  if (!confirm('Jual SEMUA ' + koin + ' sekarang di sekitar harga ' + price(+btn.dataset.kini) + '?\\nPerkiraan hasil: ' + (hs >= 0 ? '+' : '-') + idr(Math.abs(hs)) + ' setelah fee.')) return;
  const k = getKey(); if (!k) return;
  btn.disabled = true; btn.textContent = 'Menjual…';
  try {
    const r = await fetch('/api/jual?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({tabel: btn.dataset.t, id: +btn.dataset.id})});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
    if (!r.ok || !j.ok) { alert(j.error || 'gagal menjual'); btn.disabled = false; btn.textContent = '🔴 Jual sekarang'; }
    else { alert(j.pair + ' terjual @ ' + price(j.harga) + '.\\nHasil: ' + (j.pnl >= 0 ? 'untung +' : 'rugi -') + idr(Math.abs(j.pnl)) + ' (' + pct(j.pnl_pct) + ') setelah fee.'); load(); }
  } catch (e) { alert('gagal: ' + e.message); btn.disabled = false; btn.textContent = '🔴 Jual sekarang'; }
});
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
// ===================== KANTOR AI: 16 karyawan robot, gerak & ucapan mengikuti status asli tiap agen =====================
const KERJA = {SCANNER:['Scanner','Pemindai pasar'],'RUG CHECK':['Rug','Petugas keamanan koin'],SIZER:['Sizer','Pengatur modal'],EXECUTOR:['Executor','Kasir beli & jual'],LOGGER:['Logger','Sekretaris pencatat'],
  EQUITY:['Equity','Bagian keuangan'],'MARKET REGIME':['Regime','Pengamat cuaca pasar'],'EXIT MANAGER':['Exit Mgr','Penjaga posisi'],'BUY RADAR':['Radar','Pengintai pembeli'],'EARLY PUMP':['Early','Pencari koin awal'],
  'WHALE DETECTOR':['Whale','Pelacak paus'],'VOLUME EXPLOSION':['Volume','Alarm volume'],'AI PREDICTION':['Prediksi','Peramal peluang'],'PRE-PUMP BUYER':['Pre-Pump','Pembeli sebelum pump'],EVALUATOR:['Evaluator','Pembuat rapor'],'AI DOKTER':['Dokter','Pembetul kesalahan']};
let AG = [], kPilih = null, kDiam = 0;
function robot(n, x, y, z){
  const c = COLORS[n];
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' +
    '<rect x="-25" y="30" width="50" height="46" rx="11" fill="#6f93b3"/><rect x="-25" y="30" width="50" height="12" rx="6" fill="#86a8c5"/>' +
    '<path d="M-19 78V52q0-15 19-15t19 15v26z" fill="url(#kBd)"/>' +
    '<rect x="-11" y="48" width="22" height="16" rx="4" fill="#12303f"/><rect x="-9.500" y="49.500" width="19" height="13" rx="3" fill="' + c + '" opacity=".28"/>' +
    '<g transform="translate(-6 50) scale(.5)" style="color:' + c + '" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</g>' +
    '<g class="kl"><path d="M-19 50q-10 8-9 19l11 8" fill="none" stroke="#33414e" stroke-width="8" stroke-linecap="round"/><path d="M-28 68l11 9" stroke="#f4f7f9" stroke-width="8" stroke-linecap="round"/></g>' +
    '<g class="kr"><path d="M19 50q10 8 9 19l-11 8" fill="none" stroke="#33414e" stroke-width="8" stroke-linecap="round"/><path d="M28 68l-11 9" stroke="#f4f7f9" stroke-width="8" stroke-linecap="round"/></g>' +
    '<g class="kh"><rect x="-5" y="30" width="10" height="9" fill="#33414e"/>' +
    '<rect x="-30" y="5" width="9" height="17" rx="4.500" fill="' + c + '"/><rect x="21" y="5" width="9" height="17" rx="4.500" fill="' + c + '"/>' +
    '<ellipse cx="0" cy="13" rx="25.500" ry="22" fill="url(#kHd)"/><rect x="-19" y="1" width="38" height="26" rx="12.500" fill="#0d1c2b"/>' +
    '<g class="kon"><ellipse class="km" cx="-8" cy="12" rx="4" ry="5" fill="#6fe9ff"/><ellipse class="km" cx="8" cy="12" rx="4" ry="5" fill="#6fe9ff"/><path d="M-4.500 20q4.500 3.800 9 0" fill="none" stroke="#6fe9ff" stroke-width="1.800" stroke-linecap="round"/></g>' +
    '<g class="kof" fill="none" stroke="#6fe9ff" stroke-width="2" stroke-linecap="round" opacity=".75"><path d="M-12 13q4 3 8 0M4 13q4 3 8 0M-2 20h4"/></g></g></g>';
}
function layar(n, x, y, z){
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M9 22h8l2 6H7z" fill="#4a5662"/><rect width="26" height="22" rx="2.500" fill="#2a3540"/><rect x="2" y="2" width="22" height="18" rx="1" fill="#d5eef7"/>' +
    '<g class="kb" fill="' + COLORS[n] + '"><rect x="4" y="12" width="3.500" height="6"/><rect x="9" y="9" width="3.500" height="9"/><rect x="14" y="11" width="3.500" height="7"/><rect x="19" y="5" width="3.500" height="13"/></g></g>';
}
function kantorPilih(n){
  const a = AG.find((x) => x[0] === n); if (!a) return;
  if (kPilih !== n) {
    kPilih = n;
    $('kDepan').innerHTML = '<rect y="150" width="360" height="60" fill="#7b98ae"/>' + robot(n, 180, 12, 1.7) +
      '<path d="M8 136h344l8 16H0z" fill="#e3c08d"/><rect y="152" width="360" height="11" fill="#c69d66"/><rect x="18" y="163" width="13" height="47" fill="#33414e"/><rect x="329" y="163" width="13" height="47" fill="#33414e"/>' +
      '<g><rect x="30" y="93" width="15" height="48" rx="2" fill="#f1f4f5"/><rect x="46" y="93" width="15" height="48" rx="2" fill="#8fc4dc"/><rect x="62" y="93" width="15" height="48" rx="2" fill="#f1f4f5"/><g fill="#33414e"><circle cx="37.500" cy="131" r="2.600"/><circle cx="53.500" cy="131" r="2.600"/><circle cx="69.500" cy="131" r="2.600"/></g></g>' +
      '<path d="M88 112h17v27a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4z" fill="#f4f1ec"/><path d="M105 118q8 0 8 7t-8 7" fill="none" stroke="#f4f1ec" stroke-width="3"/>' + layar(n, 266, 74, 2.45) +
      '<path d="M128 140h36l-3 8h-38z" fill="#fff"/><path d="M196 140h36l5 8h-38z" fill="#fff"/><path d="M133 143h24M131 145.500h16M203 143h24M205 145.500h14" stroke="#7fb3c8" stroke-width="1.300"/>';
  }
  const tidur = $('kantor').classList.contains('malam');
  $('kDepan').classList.toggle('diam', tidur || a[4] === 'IDLE');
  $('kNama').textContent = n; $('kTugas').textContent = KERJA[n][1];
  $('kStat').textContent = tidur ? 'ISTIRAHAT' : a[4] === 'IDLE' ? 'SIAGA' : a[4];
  $('kStat').style.background = tidur || a[4] === 'IDLE' ? '#66788a' : '#0b7a4b';
  $('kKata').textContent = a[3];
  document.querySelectorAll('#kMeja button').forEach((b) => b.classList.toggle('on', b.dataset.n === n));
}
function renderKantor(s){
  if (!$('kMeja').children.length) {
    $('kMeja').innerHTML = AG.map(([n], i) => '<button data-n="' + n + '" style="--d:' + (i * 0.37 % 2).toFixed(2) + 's" aria-label="' + esc(n + ', ' + KERJA[n][1]) + '"><svg viewBox="0 -5 100 101" aria-hidden="true">' + robot(n, 41, 6, 1) + '<path d="M0 78h100v9H0z" fill="#e3c08d"/><path d="M0 87h100v9H0z" fill="#c69d66"/>' + layar(n, 72, 50, 1) + '</svg><span><i></i>' + KERJA[n][0] + '</span></button>').join('');
    $('kMeja').onclick = (ev) => { const b = ev.target.closest('button'); if (b) { kDiam = Date.now() + 45000; kantorPilih(b.dataset.n); } };
    setInterval(() => {
      if (document.hidden || Date.now() < kDiam || !$('kantor').offsetParent) return;
      const L = AG.filter((a) => a[4] !== 'IDLE'), D = L.length ? L : AG;
      kantorPilih(D[(D.findIndex((a) => a[0] === kPilih) + 1) % D.length][0]);
    }, 7000);
  }
  const c = s.cycle, telat = !c || Date.now() - c.ts > 16 * 6e4, malam = telat || !s.running;
  $('kantor').classList.toggle('malam', malam);
  for (const a of AG) document.querySelector('#kMeja [data-n="' + a[0] + '"]').classList.toggle('diam', malam || a[4] === 'IDLE');
  const aktif = AG.filter((a) => a[4] !== 'IDLE').length;
  $('kInfo').textContent = telat ? 'Lampu padam: bot belum melapor' + (c ? ' sejak ' + tglS(c.ts) : '') : !s.running ? 'Lampu padam: bot dijeda' : aktif + ' bekerja · ' + (AG.length - aktif) + ' siaga';
  const e = s.equity_curve.map((x) => x.equity).concat(s.equity).slice(-60), lo = Math.min(...e), hi = Math.max(...e);
  $('kGaris').setAttribute('points', (e.length > 1 ? e : [e[0], e[0]]).map((v, i, q) => (124 + i / (q.length - 1) * 112).toFixed(1) + ',' + (hi > lo ? 61 - (v - lo) / (hi - lo) * 25 : 48).toFixed(1)).join(' '));
  $('kSaldo').textContent = idr(s.equity);
  kantorPilih(kPilih || (AG.find((a) => a[4] !== 'IDLE') || AG[0])[0]);
}

function dewanPanel(s){
  const c = s.cycle || {}, D = c.dewan || [], X = c.dewanExit || [];
  const chip = (x) => '<span style="display:inline-block;margin:2px 3px 0 0;padding:1px 6px;border-radius:7px;font-size:10.5px;font-weight:700;background:' + (x.n > 0 ? '#1fd17a33;color:#5dffa5' : x.n < 0 ? '#ff3d6e33;color:#ff8aa5' : '#ffffff14;color:#aab3d6') + '">' + x.a.replace(' DETECTOR','').replace('AI PREDICTION','AI').trim() + ' ' + (x.n > 0 ? '+' : '') + x.n + '</span>';
  let h = '<div style="border:2px solid #ffd23f;border-radius:16px;padding:11px 12px;margin-bottom:10px;background:linear-gradient(135deg,#ffd23f14,#0000)">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:16px">🏛️ Dewan AI · keputusan bersama<span style="font-size:11px;color:#ffd23f">beli ≥ ' + (s.cfg.DEWAN_MIN || 3) + ' · jual bahaya ≥ ' + (s.cfg.DEWAN_EXIT || 4) + '</span></div>';
  if (!D.length && !X.length) h += '<div style="font-size:12px;color:#c5cbe6;margin-top:6px">Belum ada sinyal untuk dirapatkan. Agen menunggu Scanner menandai koin.</div>';
  for (const d of D) h += '<div style="margin-top:8px;font-size:12.5px"><b>' + sym(d.pair) + '</b> · suara <b style="color:' + (d.ok ? '#5dffa5' : '#ff8aa5') + '">' + (d.total > 0 ? '+' : '') + d.total + ' ' + (d.ok ? 'SETUJU BELI' : 'TOLAK') + '</b><div>' + d.v.map(chip).join('') + '</div></div>';
  for (const x of X) h += '<div style="margin-top:8px;font-size:12.5px"><b>' + sym(x.pair) + '</b> (posisi ' + pct(x.gain, 1) + ') · suara bahaya <b style="color:' + (x.total >= (s.cfg.DEWAN_EXIT || 4) ? '#ff8aa5' : '#5dffa5') + '">' + x.total + (x.total >= (s.cfg.DEWAN_EXIT || 4) ? ' → JUAL' : ' → TAHAN') + '</b><div>' + x.v.map((y) => chip({ a: y.a, n: -y.n })).join('') + '</div></div>';
  $('dewan').innerHTML = h + '</div>';
}
function agentCards(s){
  try { dewanPanel(s); } catch (e) {}
  const c = s.cycle || {};
  const last = (agent) => s.log.find((l) => l.agent === agent);
  const lr = last('RUG CHECK'), le = last('EXECUTOR'), lx = last('EXIT MANAGER');
  const rg = c.regime || null;
  const rd = c.radar || [];
  const el = c.early || [], wh = c.whales || [], vx = c.vexp || [], pd = c.preds || [];
  const top = (c.top || [])[0];
  const A = [
    ['SCANNER','Pair likuid + lonjakan volume','Hanya menandai, tidak pernah trade',
      c.warm ? 'Pemanasan: butuh data 60 menit' : (top ? 'Teratas: ' + sym(top.pair) + ' · Vol ' + (top.mult != null ? top.mult.toFixed(1) + '×' : '–') : 'Menunggu data'), 'SCAN'],
    ['RUG CHECK','Menyaring koin berisiko','Tidak ada eksekusi sebelum lolos',
      lr ? (lr.action === 'PASS' ? 'Pass: ' : lr.action === 'BLOCK' ? 'Blok: ' : lr.action + ': ') + sym(lr.pair) : 'Belum ada kandidat', lr ? lr.action : 'IDLE'],
    ['SIZER','Ukuran dari saldo akun','Tidak pernah pakai nominal tetap',
      Math.round(s.cfg.RISK_PCT * 100) + '% dari ' + idr(s.equity), c.entered > 0 ? 'SIZE' : 'IDLE'],
    ['EXECUTOR','Buka + tutup, pantau slippage','Batas slippage ≤ ' + (s.cfg.SLIP_CAP * 100).toFixed(1) + '%',
      s.open.length ? s.open.length + ' posisi terbuka · ' + s.open.map((p) => sym(p.pair)).join(', ') : (le ? le.action.toLowerCase() + ' ' + sym(le.pair) : 'Tidak ada posisi'), s.open.length ? 'LIVE' : 'IDLE'],
    ['LOGGER','Mencatat setiap keputusan','Tidak ada trade tanpa alasan',
      'Baris #' + s.log_count + (s.log[0] ? ' · ' + s.log[0].action.charAt(0) + s.log[0].action.slice(1).toLowerCase() + ' ' + sym(s.log[0].pair) : ''), 'WRITE'],
    ['EQUITY','Saldo + kurva','Update tiap posisi ditutup',
      idr(s.equity) + ' · ' + s.stats.trades + ' penutupan', c.closes > 0 ? 'UPDATE' : 'IDLE'],
    ['MARKET REGIME','Membaca kondisi pasar','Pasar turun = beli selektif, ukuran 50%',
      rg ? rg.note + ' · ukuran ×' + (rg.size || 0).toFixed(2) + (rg.fng ? ' · Fear&Greed ' + rg.fng.v + ' (' + rg.fng.cls + ')' : '') : 'Aktif setelah siklus berikutnya', rg ? rg.name : 'IDLE'],
    ['EXIT MANAGER','Jual utuh di +' + (s.cfg.TP * 100).toFixed(0) + '% atau trailing','SL ' + (s.cfg.SL_MAX * 100).toFixed(1).replace('.', ',') + '% · trailing aktif mulai +' + (s.cfg.TRAIL_START * 100).toFixed(1).replace('.', ',') + '%',
      s.open.length ? s.open.map((p) => sym(p.pair) + ' ' + pct(p.bid / p.entry - 1, 1) + (p.part ? ' ½✓ impas' : ' SL ' + pct(-(p.sl_pct || s.cfg.SL), 1))).join(' · ') : (lx ? 'Terakhir: ' + lx.action.toLowerCase() + ' ' + sym(lx.pair) : 'Tidak ada posisi dijaga'), s.open.length ? 'JAGA' : 'IDLE'],
    ['BUY RADAR','Deteksi koin yang banyak dibeli','Baca transaksi beli vs jual + paus',
      rd.length ? rd.slice(0, 3).map((r) => sym(r.pair) + ' ' + (r.ratio == null ? '–' : Math.round(r.ratio * 100) + '% beli') + (r.lbl === 'DIBORONG' ? ' 🐋' : '')).join(' · ') : 'Belum ada koin berlonjakan volume', rd.some((r) => r.lbl === 'DIBORONG') ? 'DIBORONG' : rd.length ? 'SCAN' : 'IDLE'],
    ['EARLY PUMP','Potensi lonjakan sebelum terjadi','Volume naik, harga diam, pembeli dominan',
      el.length ? el.map((e) => sym(e.pair) + ' vol ' + e.mult.toFixed(1) + '×' + (e.ratio != null ? ' ' + Math.round(e.ratio * 100) + '% beli' : '') + (e.lbl === 'AKUMULASI' ? ' 🚀' : '')).join(' · ') : 'Belum ada pola akumulasi', el.some((e) => e.lbl === 'AKUMULASI') ? 'AKUMULASI' : el.length ? 'PANTAU' : 'IDLE'],
    ['WHALE DETECTOR','Deteksi transaksi besar ≥ $10.000','Paus beli vs jual 15 menit',
      wh.length ? wh.slice(0, 3).map((w) => sym(w.pair) + ' ' + (w.net >= 0 ? '+' : '−') + '$' + Math.round(Math.abs(w.net) / 1e3) + 'rb ' + (w.net >= 0 ? 'beli' : 'jual')).join(' · ') : 'Belum ada transaksi paus', wh.some((w) => Math.abs(w.net) >= 2e4) ? 'PAUS' : wh.length ? 'SCAN' : 'IDLE'],
    ['VOLUME EXPLOSION','Deteksi volume meledak ≥ 5×','Bukan sinyal beli (sering pucuk)',
      vx.length ? vx.slice(0, 3).map((v) => sym(v.pair) + ' ' + v.mult.toFixed(1) + '× ' + pct(v.chg15 || 0, 1)).join(' · ') : 'Tidak ada volume meledak', vx.length ? 'BOOM' : 'IDLE'],
    ['AI PREDICTION','Peluang naik +1,5% (12 jam)','Belajar dari ' + (c.aiN || 0) + ' sinyal lama yang mirip',
      pd.length ? pd.slice(0, 3).map((p) => sym(p.pair) + ' ' + Math.round(p.p * 100) + '%').join(' · ') + (c.aiBase != null ? ' · rata-rata ' + Math.round(c.aiBase * 100) + '%' : '') : ((c.aiN || 0) < 15 ? 'Butuh minimal 15 sinyal selesai' : 'Belum ada kandidat'), pd.length ? 'PREDICT' : 'IDLE'],
    ['PRE-PUMP BUYER','Robot dihapus 22 Des 2026','Hanya 3 dari 54 trade kena +3% (saldo -7,3%)',
      'Tidak membeli lagi. Pola pump tidak terbukti menguntungkan.', 'IDLE'],
    ['EVALUATOR','Rapor harian ke Telegram','Tiap malam ±21.00 WIB',
      s.eval_brief || 'Rapor pertama malam ini pukul 21.00', s.eval_brief ? 'REPORT' : 'IDLE'],
    ['AI DOKTER','Mendeteksi & membetulkan kesalahan','Tidak pernah beli/jual atau mengubah aturan',
      s.dokter ? (s.dokter.status === 'PERLU DICEK' ? 'Perlu dicek: ' + (s.dokter.periksa || []).filter((x) => !x.ok).map((x) => x.nama).join(', ') : 'Semua ' + (s.dokter.periksa || []).length + ' pemeriksaan baik') + ' · ' + (s.dokter.total || 0) + ' dibetulkan' : 'Pemeriksaan pertama di siklus berikutnya', s.dokter ? s.dokter.status : 'IDLE'],
  ];
  AG = A;
  try { renderKantor(s); } catch (e) { $('kInfo').textContent = 'Kantor gagal dimuat: ' + e.message; }
  try { K3.update(s); } catch (e) { console.error(e); }
  const US = (s.saham && s.saham.view && s.saham.view.agenUS) || {};
  $('agents').innerHTML = A.map(([n, d, r, now, b]) =>
    '<div class="agent" style="--a:' + COLORS[n] + '">' +
      '<div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</svg></div>' +
      '<div class="bd"><h3>' + esc(n) + '<span class="badge">' + esc(b) + '</span></h3>' +
      '<p>' + esc(d) + '</p><p class="rule">' + esc(r) + '</p><p class="now">' + esc(now) + '</p>' +
      (US[n] ? '<p class="now" style="color:#ffb27a">🇺🇸 ' + esc(US[n]) + '</p>' : '') + '</div>' +
      '<span class="chev">›</span></div>'
  ).join('');
}

// ===== Daftar harga tunggu: kripto + saham AS + saham Indonesia =====
var AN_KINI = {};
const anP = (pair, x) => String(pair).startsWith('US:') ? usd2(x) : price(x);
const anN = (pair) => /^(US|ID):/.test(pair) ? pair.slice(3) : sym(pair);
const anB = (pair) => pair.startsWith('US:') ? '🇺🇸 ' : pair.startsWith('ID:') ? '🇮🇩 ' : '🪙 ';
function antreKartu(p, h){
  const kini = (h.antre_harga || {})[p.pair] || AN_KINI[p.pair], sisa = Math.max(0, Math.ceil((p.created_at + h.antre_hari * 864e5 - Date.now()) / 864e5));
  return '<div class="trade gklik"' + gAttr(p.pair) + ' style="border-color:var(--cyan)"><div class="t"><b>' + anB(p.pair) + esc(anN(p.pair)) + ' <span class="lbadge" style="color:var(--cyan);border-color:var(--cyan)">' + (p.status === 'PROSES' ? 'SEDANG DIBELI' : 'MENUNGGU') + '</span></b><span style="font-weight:800">' + (kini ? pct(p.target / kini - 1, 1) : '–') + '</span></div>' +
    '<div class="kv"><span>beli di</span><span><b>≤ ' + anP(p.pair, p.target) + '</b>' + (p.dari && p.dari !== 'MANUAL' ? ' (support ' + esc(p.dari) + ')' : '') + '</span><span>kini</span><span>' + (kini ? anP(p.pair, kini) : 'menunggu siklus bot') + '</span><span>nominal</span><span>' + (p.nominal ? idr(p.nominal) : 'bertahap otomatis') + '</span><span>berlaku</span><span>' + sisa + ' hari lagi</span>' + (p.note ? '<span>catatan</span><span style="color:var(--gold)">' + esc(p.note) + '</span>' : '') + '</div>' +
    '<div class="btns"><button class="hAnX" data-id="' + p.id + '" data-koin="' + esc(anN(p.pair)) + '">✕ Batalkan</button></div></div>';
}
function renderAntre(s){
  const h = s.hold || {}, L = h.antre || [], JL = h.jual || [];
  $('anN').textContent = L.length + JL.length ? L.length + JL.length + ' menunggu' : '';
  $('anList').innerHTML = (JL.length ? '<div class="sh">🎯 Menunggu dijual</div>' + JL.map(jtKartu).join('') : '') + (L.length ? [['🪙 Kripto', (p) => !/^(US|ID):/.test(p.pair)], ['🇺🇸 Saham Amerika', (p) => p.pair.startsWith('US:')], ['🇮🇩 Saham Indonesia', (p) => p.pair.startsWith('ID:')]].map(([n, f]) => { const x = L.filter(f); return x.length ? '<div class="sh">' + n + '</div>' + x.map((p) => antreKartu(p, h)).join('') : ''; }).join('') : JL.length ? '' : '<div class="empty">Kosong. Beli tunggu: ketuk koin atau saham di watchlist, pilih ⏳ Harga tunggu. Jual tunggu: tombol 🎯 di posisi yang dipegang.</div>');
  belAntre();
}
document.addEventListener('click', async (ev) => {
  const btn = ev.target.closest ? ev.target.closest('.hAnX') : null; if (!btn) return;
  if (!confirm('Batalkan daftar tunggu ' + btn.dataset.koin + '?')) return;
  btn.disabled = true;
  const j = await antreKirim('/api/hold/antre/batal', {id: +btn.dataset.id});
  btn.disabled = false;
  if (j) load();
});
// ===== Jual tunggu: jual otomatis saat harga naik ke harga yang ditentukan =====
var JT = null;
const jtAda = (t, id) => (((S && S.hold) || {}).jual || []).find((x) => x.tabel === t && x.pos_id === +id);
const jtPos = (t, id) => ((((S && (t === 'hold_pos' ? S.hold : S.hsaham)) || {}).open) || []).find((x) => x.id === +id);
const jtKurs = (pair) => String(pair).startsWith('US:') ? KURS || null : 1;
const jtKini = (p) => p && p.bid && jtKurs(p.pair) ? p.bid / jtKurs(p.pair) : null;
const jtFee = (t, p) => t === 'hold_pos' ? S.cfg.FEE : p.pasar === 'ID' ? 0.0025 : 0.001;
const jtTombol = (t, id) => '<button class="jtBuka" data-t="' + t + '" data-id="' + id + '">🎯 ' + (jtAda(t, id) ? 'Ubah jual tunggu' : 'Jual tunggu') + '</button>';
function jtInfo(t, id){
  const j = jtAda(t, id); if (!j) return '';
  const k = jtKini(jtPos(t, id));
  return '<div class="jtin"><span>🎯 dijual otomatis di <b>≥ ' + anP(j.pair, j.target) + '</b>' + (k ? ' (' + pct(j.target / k - 1, 1) + ' lagi)' : '') + (j.note ? '<br><small>' + esc(j.note) + '</small>' : '') + '</span><button class="jtX" data-id="' + j.id + '" data-koin="' + esc(anN(j.pair)) + '">✕ Batal</button></div>';
}
function jtKartu(j){
  const p = jtPos(j.tabel, j.pos_id), k = jtKini(p);
  return '<div class="trade gklik"' + gAttr(j.pair) + ' style="border-color:var(--gold)"><div class="t"><b>' + anB(j.pair) + esc(anN(j.pair)) + ' <span class="lbadge" style="color:var(--gold);border-color:var(--gold)">JUAL TUNGGU</span></b><span style="font-weight:800">' + (k ? pct(j.target / k - 1, 1) : '–') + '</span></div>' +
    '<div class="kv"><span>jual di</span><span><b>≥ ' + anP(j.pair, j.target) + '</b></span><span>kini</span><span>' + (k ? anP(j.pair, k) : '–') + '</span>' + (p ? '<span>perkiraan</span><span>' + jtHasil(j.tabel, p, j.target) + '</span>' : '') + (j.note ? '<span>catatan</span><span style="color:var(--gold)">' + esc(j.note) + '</span>' : '') + '</div>' +
    '<div class="btns">' + jtTombol(j.tabel, j.pos_id) + '<button class="jtX" data-id="' + j.id + '" data-koin="' + esc(anN(j.pair)) + '">✕ Batalkan</button></div></div>';
}
function jtHasil(t, p, v){
  const ks = jtKurs(p.pair); if (!ks) return '–';
  const h = p.qty * v * ks * (1 - jtFee(t, p)) + (p.proceeds || 0) - p.cost;
  return '<b class="' + (h >= 0 ? 'up' : 'down') + '">' + (h >= 0 ? 'untung +' : 'rugi -') + idr(Math.abs(h)) + '</b> (' + pct(h / p.cost) + ')';
}
// cara baca angka sama dengan server: saham AS dolar, lainnya Rupiah
function jtBaca(x, us){
  let t = x.replace(/[$\\s]|rp|usd/gi, '');
  if (us) { if (t.lastIndexOf(',') > t.lastIndexOf('.')) t = t.replace(/\\./g, '').replace(',', '.'); else t = t.replace(/,/g, ''); }
  else if (t.includes(',')) t = t.replace(/\\./g, '').replace(',', '.');
  else if ((t.match(/\\./g) || []).length > 1 || /^[1-9]\\d{0,2}\\.\\d{3}$/.test(t)) t = t.replace(/\\./g, '');
  const v = Number(t); return Number.isFinite(v) && v > 0 ? v : null;
}
const jtTulis = (v, us) => us ? v.toFixed(2) : v >= 1000 ? String(Math.round(v)) : v.toFixed(Math.min(14, Math.max(0, 4 - Math.floor(Math.log10(v))))).replace(/0+$/, '').replace(/\\.$/, '').replace('.', ',');
function jtTutup(){ JT = null; $('jtOv').classList.remove('on'); }
function jtHitung(){
  if (!JT) return;
  const p = jtPos(JT.t, JT.id), us = p && p.pair.startsWith('US:'), v = jtBaca($('jtTgt').value.trim(), us), k = jtKini(p);
  $('jtEst').innerHTML = !p ? 'Posisi ini sudah dijual.' : !v ? 'Isi harga, atau ketuk salah satu pilihan di atas.' : k && v <= k ? '<span class="down">Harus lebih tinggi dari harga kini ' + anP(p.pair, k) + '.</span>' : 'Dijual di ≥ ' + anP(p.pair, v) + (k ? ' (' + pct(v / k - 1, 1) + ' dari kini)' : '') + '<br>Perkiraan hasil: ' + jtHasil(JT.t, p, v);
}
document.addEventListener('click', async (ev) => {
  const el = ev.target.closest ? ev.target : null; if (!el) return;
  const bk = el.closest('.jtBuka'), x = el.closest('.jtX');
  if (bk) {
    const t = bk.dataset.t, id = +bk.dataset.id, p = jtPos(t, id); if (!p) return;
    const us = p.pair.startsWith('US:'), k = jtKini(p), ks = jtKurs(p.pair), j = jtAda(t, id);
    JT = {t, id};
    $('jtJudul').textContent = '🎯 Jual tunggu ' + anN(p.pair);
    $('jtKini').innerHTML = 'Harga kini <b>' + (k ? anP(p.pair, k) : '–') + '</b> · rata-rata beli <b>' + (ks ? anP(p.pair, p.avg / ks) : '–') + '</b>';
    $('jtTgt').value = j ? jtTulis(j.target, us) : '';
    $('jtTgt').placeholder = us ? 'Harga jual dalam dolar, mis. 45.50' : 'Harga jual Rp';
    const R = ks ? ((p.plan || {}).R || []).map((v, i) => ['R' + (i + 1), v / ks]).filter((r) => k && r[1] > k) : [];
    $('jtC').innerHTML = R.concat(k ? [3, 5, 10].map((n) => ['+' + n + '%', k * (1 + n / 100)]) : []).map((r) => '<button type="button" data-v="' + jtTulis(r[1], us) + '">' + r[0] + ' · ' + anP(p.pair, r[1]) + '</button>').join('');
    $('jtNote').textContent = (t === 'hold_pos' ? 'Dicek tiap 5 menit. Semua sisa koin dijual sekaligus. Selain pesanan ini, robot tidak menjual posisi HOLD.' : 'Dicek bergiliran saat bursa buka, 2 saham tiap 5 menit. Semua sisa saham dijual sekaligus.') + ' Berlaku sampai terjual atau dibatalkan.';
    $('jtGo').textContent = j ? 'Simpan perubahan' : 'Pasang jual tunggu';
    $('jtOv').classList.add('on'); jtHitung();
  } else if (x) {
    if (!confirm('Batalkan jual tunggu ' + x.dataset.koin + '?')) return;
    x.disabled = true; const r = await antreKirim('/api/jual-tunggu/batal', {id: +x.dataset.id}); x.disabled = false;
    if (r) { await load(); if ($('txOv').classList.contains('on')) txRender(); }
  } else if (el.closest('#jtC button')) { $('jtTgt').value = el.closest('button').dataset.v; jtHitung(); }
  else if (el.id === 'jtOv' || el.closest('#jtTutup')) jtTutup();
  else if (el.closest('#jtGo') && JT) {
    const b = $('jtGo'), lama = b.textContent; if (!$('jtTgt').value.trim()) { alert('Isi harga jual dulu'); return; }
    b.disabled = true; b.textContent = 'Memproses…';
    const r = await antreKirim('/api/jual-tunggu', {tabel: JT.t, id: JT.id, target: $('jtTgt').value.trim()});
    b.disabled = false; b.textContent = lama; if (!r) return;
    jtTutup(); await load(); if ($('txOv').classList.contains('on')) txRender();
    alert('Jual tunggu ' + r.pair + (r.diganti ? ' diperbarui' : ' dipasang') + '.\\nDijual semua saat harga ≥ ' + r.teks + ' (' + pct(r.jarak, 1) + ' dari harga kini ' + r.kini + ').');
  }
});
$('jtTgt').addEventListener('input', jtHitung);
// ===== Panel beli di bawah grafik =====
var BEL = 'kini';
const belPair = () => GR.pasar === 'KRIPTO' ? GR.kode.toLowerCase() + '_idr' : GR.pasar + ':' + GR.kode;
// posisi yang sudah Anda pegang di HOLD -> tombol beli menjadi CICIL (tambah beli sekarang)
function belPos(){
  if (!GR.kode || !S) return null;
  const pr = belPair();
  if (GR.pasar === 'KRIPTO') { const p = ((S.hold && S.hold.open) || []).find((x) => x.pair === pr); return p ? { t: 'hold_pos', p, n: p.buys.filter((b) => /^C\\d+$/.test(b.tag)).length } : null; }
  const p = ((S.hsaham && S.hsaham.open) || []).find((x) => x.pair === pr && x.plan && x.plan.manual);
  return p ? { t: 'hsaham_pos', p, n: Math.max(0, p.buys.length - 1) } : null;
}
function belAntre(){
  const h = (S && S.hold) || {}, x = GR.kode ? (h.antre || []).filter((p) => p.pair === belPair()) : [];
  $('blAntre').innerHTML = x.map((p) => antreKartu(p, h)).join('');
}
var XDR = 'utama'; // rekening untuk beli XANT: 'utama' (kas bersama) atau 'xant' (saldo khusus)
function belGambar(){
  const kr = GR.pasar === 'KRIPTO', us = GR.pasar === 'US', tg = BEL === 'tunggu';
  document.querySelectorAll('#blSeg button').forEach((b) => b.classList.toggle('on', b.dataset.b === BEL));
  $('blTgtBox').style.display = tg ? '' : 'none';
  const xa = kr && GR.kode === 'XANT' && !tg;
  $('blRek').style.display = xa ? 'grid' : 'none';
  $('blRekInfo').style.display = xa ? '' : 'none';
  if (xa) {
    document.querySelectorAll('#blRek button').forEach((b) => b.classList.toggle('on', b.dataset.r === XDR));
    const sisa = S && S.xdip ? S.xdip.sisa_budget : 0;
    $('blRekInfo').textContent = XDR === 'xant' ? 'Saldo khusus XANT tersisa ' + idr(sisa) + '. Robot menambah di posisi ini saat turun 3%.' : 'Rekening Utama: kas bersama. Posisi XANT ini masuk HOLD, TIDAK dijual robot.';
  }
  $('blTgt').placeholder = 'Harga tunggu ' + (us ? 'dalam dolar, mis. 338.22' : 'Rp') + (kr ? ' (kosong = support S1)' : '');
  $('blNom').placeholder = 'Nominal Rp' + (kr ? ' (kosong = bertahap otomatis)' : ', mis. 2.000.000');
  const pos = tg ? null : belPos();
  $('blGo').textContent = tg ? '⏳ Pasang harga tunggu ' + GR.kode : pos ? '➕ Cicil beli ' + GR.kode + ' sekarang' : '🛒 Beli ' + GR.kode + ' sekarang';
  if (pos) $('blNom').placeholder = 'Jumlah cicilan Rp, mis. 1.000.000';
  const S3 = (GR.sr && GR.sr.S) || [];
  $('blS').innerHTML = S3.map((v, i) => '<button type="button" data-v="' + (us ? v.toFixed(2) : v >= 1000 ? Math.round(v) : String(+v.toPrecision(5)).replace('.', ',')) + '">S' + (i + 1) + ' ' + grRp(v) + '</button>').join('');
  $('blNote').textContent = (tg ? 'Dibeli otomatis saat harga turun ke harga tunggu, berlaku 14 hari. ' + (kr ? 'Dicek tiap 5 menit. ' : 'Dicek bergiliran saat bursa buka, 2 saham tiap 5 menit. ') : '') + (kr ? 'Masuk Sistem HOLD: TIDAK dijual robot dan tanpa stop loss, hanya Anda yang menjual.' : 'Masuk HOLD manual: TIDAK dijual otomatis dan tanpa stop loss, hanya Anda yang menjual.') + '';
  if (pos) { const p = pos.p; $('blNote').innerHTML = '<b style="color:#2fe36b">Sudah dipegang</b> · modal ' + idr(p.cost) + ' · rata-rata ' + (kr ? price(p.avg) : hp(p.avg, GR.pasar)) + (pos.n ? ' · ' + pos.n + '× cicil' : '') + '. Isi jumlah lalu tekan Cicil beli: langsung dibeli sekarang dan ditambahkan ke posisi ini. Tetap TIDAK dijual robot, hanya Anda yang menjual.'; }
  belAntre();
}
async function belKirim(){
  const kr = GR.pasar === 'KRIPTO', tg = BEL === 'tunggu', kode = GR.kode, pasar = GR.pasar, nom = $('blNom').value.trim(), tgt = $('blTgt').value.trim(), b = $('blGo');
  if (!kr && !nom) { alert('Isi nominal Rp yang mau dibeli'); return; }
  if (!kr && tg && !tgt) { alert('Isi harga tunggu dulu, atau ketuk S1 / S2 / S3'); return; }
  if (kr && kode === 'XANT' && !tg && XDR === 'xant') {
    if (!nom) { alert('Isi nominal dulu, mis. 1000000'); return; }
    if (!confirm('Beli XANT Rp' + nom + ' dari Rekening XANT?\\n\\nRobot menambah saat turun 3%, dan hanya dari saldo khusus XANT.')) return;
    b.disabled = true; b.textContent = 'Memproses…';
    const jx = await antreKirim('/api/xdip/beli', {nominal: nom});
    b.disabled = false; belGambar();
    if (!jx) return;
    $('blNom').value = ''; load();
    alert('XANT dibeli @ ' + price(jx.harga) + ' dari Rekening XANT · modal ' + idr(jx.modal) + '.');
    return;
  }
  const pos = tg ? null : belPos();
  if (pos) {
    if (!nom) { alert('Isi jumlah cicilan Rp, mis. 1000000'); return; }
    if (!confirm('Cicil beli ' + kode + ' Rp' + nom + ' sekarang?\\n\\nModal kini ' + idr(pos.p.cost) + '. Ditambahkan ke posisi yang sudah ada, tetap tidak dijual robot.')) return;
    b.disabled = true; b.textContent = 'Membeli…';
    const j = kr ? await antreKirim('/api/hold/tambah', {id: pos.p.id, nominal: nom}) : await antreKirim('/api/hsaham/beli', {kode, pasar, nominal: nom});
    b.disabled = false; belGambar();
    if (!j) return;
    $('blNom').value = ''; await load(); belGambar();
    alert(kr ? 'Cicilan ke-' + j.ke + ' ' + j.pair + ': ' + idr(j.nominal) + ' @ ' + price(j.harga) + '.\\nModal kini ' + idr(j.modal) + ' · rata-rata ' + price(j.avg) + '.' : j.kode + ' ditambah ' + (j.pasar === 'ID' ? (j.qty / 100) + ' lot' : j.qty + ' lembar') + ' = ' + idr(j.nominal) + '.' + (j.bursa_buka ? '' : '\\nBursa tutup: harga penutupan terakhir.'));
    return;
  }
  const uang = nom ? 'Rp' + nom : 'bertahap otomatis';
  if (!confirm(tg ? 'Pasang harga tunggu ' + kode + '?\\n\\nDibeli saat harga ≤ ' + (tgt ? (pasar === 'US' ? '$' : 'Rp') + tgt : 'support S1') + '\\nNominal: ' + uang : 'Beli ' + kode + ' sekarang?\\n\\nNominal: ' + uang + (kr ? '' : '\\nTidak dijual otomatis, hanya Anda yang menjual.'))) return;
  b.disabled = true; b.textContent = 'Memproses…';
  const j = tg ? await antreKirim('/api/hold/antre', {pair: kode, pasar, nominal: nom, target: tgt}) : kr ? await antreKirim('/api/hold/buy', {pair: kode, nominal: nom}) : await antreKirim('/api/hsaham/beli', {kode, pasar, nominal: nom});
  b.disabled = false; belGambar();
  if (!j) return;
  $('blNom').value = ''; $('blTgt').value = ''; load();
  alert(tg ? kode + (j.diganti ? ': harga tunggu diperbarui' : ' masuk daftar harga tunggu') + '.\\nDibeli saat harga ≤ ' + (j.teks || price(j.target)) + ' (' + (j.jarak * 100).toFixed(1) + '% dari harga kini).\\nBerlaku ' + j.hari + ' hari.' : kode + ' dibeli @ ' + (j.usd ? usd2(j.usd) : price(j.harga)) + ' = ' + idr(j.nominal) + '.' + (j.bursa_buka === false ? '\\nBursa tutup: dicatat di harga penutupan terakhir.' : ''));
}
async function antreKirim(path, body){
  const k = getKey(); if (!k) return null;
  try {
    const r = await fetch(path + '?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
    if (!r.ok || !j.ok) { alert(j.error || 'gagal'); return null; }
    return j;
  } catch (e) { alert('Gagal: ' + e.message); return null; }
}
async function saldoUbah(arah){
  if (!getKey()) return;
  const teks = prompt(arah > 0 ? 'Tambah saldo berapa? (mis. 5m = Rp5 miliar, 500jt = Rp500 juta)' : 'Tarik saldo berapa? (mis. 5m = Rp5 miliar, 500jt = Rp500 juta)');
  if (!teks) return;
  const j = await antreKirim(arah > 0 ? '/api/saldo/tambah' : '/api/saldo/tarik', {nominal: teks});
  if (j) { alert(j.pesan || 'Saldo diperbarui'); load(); }
}
async function saldoKeluar(){
  if (!getKey()) return;
  const teks = prompt('Pengeluaran berapa? (mis. 500jt)');
  if (!teks) return;
  const ket = prompt('Keterangan pengeluaran? (mis. bayar listrik)');
  if (!ket) return;
  const j = await antreKirim('/api/saldo/keluar', {nominal: teks, keterangan: ket});
  if (j) { alert(j.pesan || 'Pengeluaran dicatat'); load(); }
}
function renderHold(s){
  const h = s.hold;
  if (!h || h.equity == null) { $('hNote').textContent = 'HOLD belum aktif' + (h && h.error ? ': ' + h.error : '') + '.'; return; }
  const P = (x, d = 2) => x == null ? '–' : (x >= 0 ? '+' : '') + (x * 100).toFixed(d) + '%';
  // kartu kiri = DANA BOT BERSAMA (satu modal dengan semua robot)
  $('hEq').textContent = idr(s.equity);
  const tot = s.start_equity > 0 ? s.equity / s.start_equity - 1 : 0;
  $('hPnl').innerHTML = '<span class="' + (tot >= 0 ? 'up' : 'down') + '">' + P(tot) + '</span> · kas ' + idr(s.cash);
  // kartu kanan = hasil HOLD sendiri (Rp) + akurasi
  const st = h.stats || {}, hasil = h.equity - h.start;
  $('hAcc').textContent = (hasil >= 0 ? '+' : '-') + 'Rp' + Math.abs(Math.round(hasil)).toLocaleString('id-ID');
  $('hAcc').className = hasil >= 0 ? 'up' : 'down';
  $('hAccN').textContent = 'hasil HOLD · ' + (st.n ? st.w + ' untung dari ' + st.n + ' trade' + (st.n < 20 ? ' (belum cukup)' : '') : 'belum ada trade selesai');
  const v = h.view;
  $('hAge').textContent = v ? tm(v.ts) : '';
  const hb = $('hBtc');
  if (v && v.btc) {
    hb.style.setProperty('--g', v.btcUp ? 'var(--green)' : 'var(--gold)');
    hb.innerHTML = '₿ BTC tren harian: <b>' + (v.btcUp ? 'NAIK' : 'BELUM NAIK') + ' · HOLD tetap beli sesuai pantauan koin</b><br><span style="color:var(--mute)">harga ' + idr(v.btc.price) + ' · SMA20 ' + idr(v.btc.s20) + ' · SMA50 ' + idr(v.btc.s50) + ' · RSI ' + v.btc.rsi.toFixed(0) + '</span>';
  } else { hb.style.setProperty('--g', 'var(--mute)'); hb.textContent = 'Mengambil candle harian… (butuh 2–3 siklus)'; }
  $('hOn').textContent = h.open.length;
  $('nHold').textContent = h.open.length; $('nHold').style.display = h.open.length ? 'block' : 'none';
  $('hOpen').innerHTML = h.open.length ? h.open.map((p) => {
    const g = p.avg > 0 ? p.bid / p.avg - 1 : 0;
    const bt = p.buys.map((b) => b.tag), st = p.sells.map((x) => x.tag);
    const S = p.plan.S || [], R = p.plan.R || [];
    const ladS = S.map((v, k) => { const tag = 'S' + (k + 1); const b = p.buys.find((x) => x.tag === tag);
      return '<div class="' + (b ? 'ok' : '') + '" style="--g2:var(--green)"><b>' + tag + ' ' + (b ? '✓' : '') + '</b>' + wprice(v) + '<br><small>' + (b ? 'beli ' + idr(b.cost) + '<br>' + tglS(b.ts) : (p.plan.sekali ? 'tidak dipakai' : st.length ? 'batal' : p.plan.porsi && p.plan.porsi[tag] ? 'cicil ' + idr(p.plan.porsi[tag]) : 'menunggu ' + Math.round(h.cfg.SPLIT[k] * 100) + '%')) + '</small></div>'; }).join('');
    const ladR = R.map((v, k) => { const tag = 'R' + (k + 1); const x = p.sells.find((y) => y.tag === tag);
      return '<div class="' + (x ? 'ok' : '') + '" style="--g2:var(--gold)"><b>' + tag + ' ' + (x ? '✓' : '') + '</b>' + wprice(v) + '<br><small>' + (x ? 'jual ' + idr(x.proceeds) + '<br>' + tglS(x.ts) : (p.plan.kabar && p.plan.kabar[tag] ? 'sudah tersentuh' : 'acuan')) + '</small></div>'; }).join('');
    return '<div class="trade live gklik"' + gAttr(p.pair) + '><div class="t"><b>$' + esc(sym(p.pair)) + ' <span class="lbadge" style="color:var(--cyan);border-color:var(--cyan)">HOLD' + (p.plan.manual ? ' · MANUAL' : '') + '</span></b><span class="' + (g >= 0 ? 'up' : 'down') + '" style="font-weight:800">' + P(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span><span>terjual</span><span><b>' + (p.sells.length ? 'sebagian, ' + tgl(p.sells[p.sells.length - 1].ts) : 'belum dijual') + '</b></span><span>lama</span><span>' + lama(Date.now() - p.opened_at) + '</span><span>rata-rata</span><span>' + price(p.avg) + '</span><span>kini</span><span>' + price(p.bid) + '</span>' +
      '<span>modal</span><span>' + idr(p.cost) + ' (anggaran ' + idr(p.plan.budget) + ')</span><span>jual</span><span style="color:var(--cyan)"><b>hanya oleh Anda</b> · robot tidak menjual</span><span>kabar rugi</span><span class="down">' + hp(p.plan.sl0 || p.sl, p.pair) + ' (pesan saja)</span>' +
      hcRiwayat(p) + '<span>hasil</span><span class="' + (p.unreal >= 0 ? 'up' : 'down') + '">' + (p.unreal >= 0 ? '+' : '-') + idr(Math.abs(p.unreal)) + ' termasuk yg sudah dijual</span></div>' +
      '<div class="sh" style="margin-top:10px">Tangga beli (support)</div><div class="lad">' + (ladS || '<div>–</div>') + '</div>' +
      '<div class="sh">Acuan jual (resistance) · tidak dijual robot</div><div class="lad">' + (ladR || '<div>–</div>') + '</div>' +
      '<div class="btns"><button class="hJual" data-id="' + p.id + '" data-koin="' + esc(sym(p.pair)) + '" data-kini="' + p.bid + '" data-hasil="' + p.unreal + '" style="border-color:var(--red);color:#fff">🔴 Jual semua sekarang</button>' + jtTombol('hold_pos', p.id) + hcTombol(p) + '</div>' + jtInfo('hold_pos', p.id) + '</div>';
  }).join('') : '<div class="empty">Belum ada. HOLD membeli otomatis saat koin tren naik turun ke support S1, atau beli manual di bawah ini.</div>';
  document.querySelectorAll('.hJual').forEach((btn) => btn.onclick = async () => {
    const koin = btn.dataset.koin, hs = +btn.dataset.hasil || 0;
    if (!confirm('Jual SEMUA sisa ' + koin + ' sekarang di sekitar harga ' + price(+btn.dataset.kini) + '?\\nPerkiraan hasil posisi: ' + (hs >= 0 ? '+' : '-') + idr(Math.abs(hs)) + '.')) return;
    const k = getKey(); if (!k) return;
    btn.disabled = true; btn.textContent = 'Menjual…';
    try {
      const r = await fetch('/api/hold/jual?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({id: +btn.dataset.id})});
      const j = await r.json().catch(() => ({}));
      if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
      if (!r.ok || !j.ok) { alert(j.error || 'gagal menjual'); btn.disabled = false; btn.textContent = '🔴 Jual semua sekarang'; }
      else { alert(j.pair + ' terjual @ ' + price(j.harga) + '.\\nHasil penjualan ' + idr(j.hasil) + ' · total ' + (j.pnl >= 0 ? 'untung +' : 'rugi -') + idr(Math.abs(j.pnl)) + ' (' + P(j.pnl_pct) + ').'); load(); }
    } catch (e) { alert('gagal: ' + e.message); btn.disabled = false; btn.textContent = '🔴 Jual semua sekarang'; }
  });
  ((v && v.cands) || []).forEach((c) => { AN_KINI[c.pair] = c.price; });
  const an = (h.antre || []).filter((p) => !/^(US|ID):/.test(p.pair));
  $('hAn').textContent = an.length;
  $('hAntre').innerHTML = an.length ? an.map((p) => antreKartu(p, h)).join('') : '<div class="empty">Kosong. Isi koin di atas lalu tekan "Masuk daftar tunggu".</div>';
  const SC = {'SIAP BELI': 'var(--green)', 'TUNGGU TURUN': 'var(--cyan)', 'TUNGGU': 'var(--gold)', 'TREN TURUN': 'var(--mute)', 'DATA': 'var(--mute)', 'DIPEGANG': 'var(--cyan)'};
  const sp = (x) => x >= 1e9 ? (x / 1e9).toFixed(2).replace('.', ',') + 'M' : x >= 1e6 ? (x / 1e6).toFixed(2).replace('.', ',') + 'jt' : wprice(x);
  const held = new Set(h.open.map((p) => p.pair));
  $('hCand').innerHTML = v && v.cands && v.cands.length ? v.cands.map((c) =>
    '<div class="hc" data-koin="' + esc(sym(c.pair)) + '"><span><b>$' + esc(sym(c.pair)) + '</b><span class="hs" style="color:' + SC[held.has(c.pair) ? 'DIPEGANG' : c.status] + '">' + esc(held.has(c.pair) ? 'DIPEGANG' : c.status) + '</span><small>' + esc(held.has(c.pair) ? 'lihat tangga di atas' : (c.note || '')) +
    (c.S && c.S.length ? ' · S ' + c.S.map(sp).join(' / ') : '') + (c.R && c.R.length ? ' · R ' + c.R.map(sp).join(' / ') : '') + '</small></span>' +
    '<span>' + (c.S && c.S[0] ? sp(c.S[0]) : '–') + '</span>' +
    '<span class="' + (c.dist != null && c.dist <= h.cfg.NEAR && c.dist >= -0.02 ? 'up' : '') + '">' + (c.dist != null ? P(c.dist, 1) : '–') + '</span>' +
    '<span>' + (c.R && c.R[0] ? sp(c.R[0]) : '–') + '</span></div>').join('') : '<div class="empty">Mengambil candle harian 25 koin teratas (10 koin per siklus)…</div>';
  $('hHist').innerHTML = h.closed.length ? h.closed.map((p) =>
    '<div class="srow"><span><b>$' + esc(sym(p.pair)) + '</b> <span style="color:var(--mute);font-size:10.5px">' + ((p.closed_at - p.opened_at) / 864e5).toFixed(1) + ' hari · beli ' + (JSON.parse(p.buys || '[]').map((b) => b.tag).join('+') || '–') + ' · jual ' + (JSON.parse(p.sells || '[]').map((b) => b.tag).join('+') || '–') + ' · ' + esc(p.exit_reason) + '<br>beli ' + tgl(p.opened_at) + '<br>jual ' + tgl(p.closed_at) + '</span></span><span></span><span></span>' +
    '<span class="' + (p.pnl >= 0 ? 'up' : 'down') + '">' + P(p.pnl_pct) + '</span></div>').join('') : '<div class="empty">Belum ada.</div>';
  $('hTog').textContent = h.running ? '❚❚ jeda HOLD' : '▶ jalankan HOLD';
  $('hNote').textContent = 'Aturan: koin tren naik (harga & SMA20 di atas SMA50), tidak menunggu BTC · beli 1 saat harga ≤ S1 +' + (h.cfg.NEAR * 100) + '% · beli 2 & 3 kalau turun ke S2 & S3 · SL tidak dipakai · robot tidak pernah menjual: R1-R3 dan batas rugi hanya dikabarkan lewat Telegram · tanpa batas hari · anggaran ' + (h.cfg.BUDGET_PCT * 100) + '% saldo per koin, maks ' + h.cfg.MAX_OPEN + ' koin dari robot; koin yang Anda beli sendiri tidak dihitung (kalau jatah robot penuh, robot berhenti membeli sampai Anda menjual koinnya).' + (h.error ? ' Error: ' + h.error : '');
}

function robotSvg(col, st, pnl, no){
  const tidur = st === 'TUTUP' || st === 'DIJEDA';
  const waspada = st === 'TAHAN';
  const mulut = pnl > 0 ? '<path d="M24 45q8 7 16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : pnl < 0 ? '<path d="M24 48q8-6 16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : '<path d="M25 46h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  const mata = tidur
    ? '<path d="M18 34h9M37 34h9" stroke="#9fe8ff" stroke-width="3" stroke-linecap="round"/>'
    : waspada
    ? '<rect class="mata" x="18" y="31" width="9" height="5" rx="2" fill="#ffd23f"/><rect class="mata mata2" x="37" y="31" width="9" height="5" rx="2" fill="#ffd23f"/>'
    : '<circle class="mata" cx="22.5" cy="33.5" r="5" fill="#9fe8ff"/><circle class="mata mata2" cx="41.5" cy="33.5" r="5" fill="#9fe8ff"/><circle cx="24" cy="32" r="1.6" fill="#fff"/><circle cx="43" cy="32" r="1.6" fill="#fff"/>';
  return '<svg viewBox="0 0 64 70">' +
    '<line x1="32" y1="4" x2="32" y2="14" stroke="' + col + '" stroke-width="3"/>' +
    '<circle class="ant" cx="32" cy="5" r="4.5" fill="' + (tidur ? '#556' : col) + '"/>' +
    '<rect x="3" y="26" width="6" height="16" rx="3" fill="' + col + '"/><rect x="55" y="26" width="6" height="16" rx="3" fill="' + col + '"/>' +
    '<rect x="8" y="14" width="48" height="44" rx="13" fill="' + col + '"/>' +
    '<rect x="13" y="22" width="38" height="31" rx="9" fill="#0a1026"/>' + mata + mulut +
    '<rect x="20" y="60" width="24" height="8" rx="3" fill="' + col + '" opacity=".8"/>' +
    '<text x="32" y="66.5" text-anchor="middle" font-size="7" font-weight="800" fill="#0a1026">AI-' + no + '</text></svg>';
}
var TR_SUB = 'all';
try { TR_SUB = localStorage.getItem('kb_trsub') || 'all'; } catch (e) {}
function trPilih(x){
  TR_SUB = x; try { localStorage.setItem('kb_trsub', x); } catch (e) {}
  document.querySelectorAll('[data-sub]').forEach((el) => el.classList.toggle('subhide', x !== 'all' && el.dataset.sub !== x));
  document.querySelectorAll('#trSeg button').forEach((b) => b.classList.toggle('on', b.dataset.s === x));
  document.querySelectorAll('#trBots .agent').forEach((a) => a.classList.toggle('aktif', a.dataset.s === x));
}
function renderTrans(s){
  const m = s.mtf || {}, b = s.bb || {}, mo = m.open || [], bo = b.open || [];
  const sh = s.saham || {}, so = sh.open || [], sv = sh.view;
  const mc = s.macd || {}, mco = mc.open || [];
  const ai = s.ais || {}, aio = ai.open || [], aiSt = ai.stats || {}, aiH = (ai.view && ai.view.hitung) || {};
  const pa = s.paus || {}, pao = pa.open || [], paSt = pa.stats || {};
  const paLolos = pa.view && pa.view.daftar ? pa.view.daftar.filter((d) => d.ratio >= 0.95).length : 0;
  const mcSum = (mc.stats || []).reduce((a, x) => a + (+x.pnl || 0), 0), mcN = (mc.stats || []).reduce((a, x) => a + (+x.n || 0), 0);
  const mcNaik = mc.view && mc.view.hitung ? Object.values(mc.view.hitung).reduce((a, h) => a + (h.naik || 0), 0) : 0;
  const sumS = (k) => (sh.stats || []).filter((x) => x.pasar === k).reduce((a, x) => a + (+x.pnl || 0), 0);
  const cntS = (k) => (sh.stats || []).filter((x) => x.pasar === k).reduce((a, x) => a + (+x.n || 0), 0);
  const warna = (x) => x >= 0 ? 'up' : 'down';
  const tot = s.start_equity > 0 ? s.equity / s.start_equity - 1 : 0;
  $('trEq').textContent = idr(s.equity);
  $('trPnl').innerHTML = '<span class="' + warna(tot) + '">' + pct(tot) + '</span>';
  const n = s.open.length + mo.length + bo.length + so.length + mco.length + aio.length + pao.length + ((s.hsaham && s.hsaham.open) || []).length;
  $('trPos').textContent = n;
  $('trPosN').textContent = 'posisi · kas ' + idr(s.cash);
  $('trOn').textContent = s.running ? 'BOT AKTIF' : 'BOT DIJEDA'; $('trOn').className = 'pdon' + (s.running ? '' : ' off');
  const sum = (arr, k) => (arr || []).filter((x) => !k || x.tf === k).reduce((a, x) => a + (+x.pnl || 0), 0);
  const cnt = (arr, k) => (arr || []).filter((x) => !k || x.tf === k).reduce((a, x) => a + (+x.n || 0), 0);
  const ok = (k) => !m.view || !m.view.btcOk || m.view.btcOk[k];
  const bbHit = b.view && b.view.hitung ? Object.values(b.view.hitung).reduce((a, h) => a + Object.values(h).reduce((x, y) => x + y, 0), 0) : 0;
  const R = [
    ['main', 'BOT UTAMA', '#ff3fd8', 'EXECUTOR', 'Cicil 1→3→10 jt · jual +5% / +10%', s.open.length + ' posisi · ' + (s.stats.trades || 0) + ' trade selesai', s.stats.pnl || 0, !s.running ? 'DIJEDA' : s.open.length ? 'PEGANG' : 'PANTAU'],
    ['mtf', 'TRADER 1 HARI', '#2fe36b', 'MARKET REGIME', 'Beli koin ramai pembeli ≥60% · cicil 1→3→10 jt', mo.filter((p) => p.tf === '1H').length + ' posisi · ' + cnt(m.stats, '1H') + ' trade selesai', sum(m.stats, '1H'), m.running === false ? 'DIJEDA' : mo.some((p) => p.tf === '1H') ? 'PEGANG' : 'PANTAU'],
    ['mtf', 'TRADER 2 HARI', '#38e1ff', 'SCANNER', 'Beli saat naik 3% dari low · cicil 1→3→10 jt', mo.filter((p) => p.tf === '2H').length + ' posisi · ' + cnt(m.stats, '2H') + ' trade selesai', sum(m.stats, '2H'), m.running === false ? 'DIJEDA' : mo.some((p) => p.tf === '2H') ? 'PEGANG' : 'PANTAU'],
    ['mtf', 'TRADER 3 HARI', '#19c3b5', 'AI PREDICTION', 'Beli saat menyentuh Support 1 · cicil 1→3→10 jt', mo.filter((p) => p.tf === '3H').length + ' posisi · ' + cnt(m.stats, '3H') + ' trade selesai', sum(m.stats, '3H'), m.running === false ? 'DIJEDA' : mo.some((p) => p.tf === '3H') ? 'PEGANG' : 'PANTAU'],
    ['mtf', 'TRADER 1 MINGGU', '#ffd23f', 'EVALUATOR', 'Beli saat menyentuh Support 1 · cicil 1→3→10 jt', mo.filter((p) => p.tf === '1M').length + ' posisi · ' + cnt(m.stats, '1M') + ' trade selesai', sum(m.stats, '1M'), m.running === false ? 'DIJEDA' : mo.some((p) => p.tf === '1M') ? 'PEGANG' : 'PANTAU'],
    ['saham', 'SAHAM AMERIKA', '#ff8a3d', 'EQUITY', 'Cicil 1→3→10 jt · jual +5% / +10%', so.filter((p) => p.pasar === 'US').length + ' posisi · ' + cntS('US') + ' trade selesai · ' + (sv && sv.buka && sv.buka.US ? 'bursa BUKA' : 'bursa tutup'), sumS('US'), sh.running === false ? 'DIJEDA' : so.some((p) => p.pasar === 'US') ? 'PEGANG' : sv && sv.buka && sv.buka.US ? 'PANTAU' : 'TUTUP'],
    ['saham', 'SAHAM INDONESIA', '#ff5d8f', 'LOGGER', 'Cicil 1→3→10 jt · jual +5% / +10%', so.filter((p) => p.pasar === 'ID').length + ' posisi · ' + cntS('ID') + ' trade selesai · ' + (sv && sv.buka && sv.buka.ID ? 'BEI BUKA' : 'BEI tutup'), sumS('ID'), sh.running === false ? 'DIJEDA' : so.some((p) => p.pasar === 'ID') ? 'PEGANG' : sv && sv.buka && sv.buka.ID ? 'PANTAU' : 'TUTUP'],
    ['paus', 'ROBOT PAUS', '#3d9bff', 'WHALE DETECTOR', 'Cicil 1→3→10 jt · jual +5% / +10%', pao.length + ' posisi · ' + paLolos + ' koin ≥95% beli · ' + (paSt.n || 0) + ' selesai', +paSt.pnl || 0, pa.running === false ? 'DIJEDA' : pao.length ? 'PEGANG' : 'PANTAU'],
    ['ais', 'ROBOT AI SCORE', '#9dff3d', 'AI PREDICTION', 'Cicil 1→3→10 jt · jual +5% / +10%', aio.length + ' posisi · ' + ((aiH.kuat || 0) + (aiH.siap || 0)) + ' koin skor ≥70 · ' + (aiSt.n || 0) + ' selesai', +aiSt.pnl || 0, ai.running === false ? 'DIJEDA' : aio.length ? 'PEGANG' : 'PANTAU'],
    ['macd', 'ROBOT MACD', '#19d3c5', 'AI PREDICTION', 'Cicil 1→3→10 jt · jual +5% / +10%', mco.length + ' posisi · ' + mcNaik + ' koin MACD positif · ' + mcN + ' selesai', mcSum, mc.running === false ? 'DIJEDA' : mco.length ? 'PEGANG' : 'PANTAU'],
    ['bb', 'BOLLINGER', '#b07aff', 'VOLUME EXPLOSION', 'Cicil 1→3→10 jt · jual +5% / +10%', bo.length + ' posisi · ' + bbHit + ' detektor menyala · ' + cnt(b.stats) + ' selesai', sum(b.stats), b.running === false ? 'DIJEDA' : bo.length ? 'PEGANG' : 'PANTAU'],
    ['buku', 'PENCATAT MANUAL', '#ffb300', 'LOGGER', 'Untung & rugi pembelian Anda', bkRingkas(s), bkJumlah(s).bersih, 'MENCATAT']
  ];
  const ucap = (st, pnl) => st === 'MENCATAT' ? (pnl >= 0 ? 'Semua pembelian manual Anda saya catat.' : 'Saya catat, pembelian manual masih rugi.') : st === 'DIJEDA' ? 'Saya sedang dijeda.' : st === 'TUTUP' ? 'Bursa tutup, saya istirahat dulu.' : st === 'TAHAN' ? 'Pasar belum aman, saya menunggu.' : st === 'PEGANG' ? (pnl >= 0 ? 'Posisi saya jaga, target menunggu!' : 'Posisi saya jaga ketat.') : 'Saya terus memantau peluang.';
  $('trBots').innerHTML = R.map(([sub, nm, col, ico, rule, now, pnl, st], i) =>
    '<div class="agent pilih" data-s="' + sub + '" style="--a:' + col + '">' +
      '<div class="rbot' + (st === 'PEGANG' || st === 'PANTAU' || st === 'MENCATAT' ? ' gerak' : '') + (st === 'TUTUP' || st === 'DIJEDA' ? ' tidur' : '') + '">' + robotSvg(col, st, pnl, i + 1) + '</div>' +
      '<div class="bd"><h3>' + esc(nm) + '<span class="badge">' + st + '</span></h3>' +
      '<p class="rule">' + esc(rule) + '</p>' +
      '<div class="bubble">💬 ' + esc(ucap(st, pnl)) + '<br><span style="color:#c5cbe6">' + esc(now) + '</span> · <span class="ang ' + warna(pnl) + '">' + sidr(pnl) + '</span></div></div>' +
      '<span class="chev">›</span></div>').join('');
  document.querySelectorAll('#trBots .agent').forEach((a) => a.onclick = () => { trPilih(TR_SUB === a.dataset.s ? 'all' : a.dataset.s); });
  trPilih(TR_SUB);
  renderBuku(s);
}

// ===== PENCATAT MANUAL: buku untung/rugi pembelian Anda sendiri =====
var BK_W = 'all';
const BK_NM = {KRIPTO: '🪙 Kripto', US: '🇺🇸 Saham Amerika', ID: '🇮🇩 Saham Indonesia'};
const bkNama = (p) => String(p).includes(':') ? String(p).slice(3) : String(p).replace(/_idr$/, '').toUpperCase();
const bkTgl = (ts) => new Date(ts).toLocaleDateString('id-ID', {weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Asia/Jakarta'});
function bkHitung(arr){ const o = {n: 0, w: 0, u: 0, r: 0, m: 0}; for (const x of arr) { o.n++; o.m += x.cost; if (x.pnl > 0) { o.w++; o.u += x.pnl; } else o.r += x.pnl; } return o; }
function bkJumlah(s){
  const o = {n: 0, w: 0, u: 0, r: 0, m: 0};
  for (const t of Object.values((s.buku && s.buku.total) || {})) for (const k in o) o[k] += t[k];
  o.bersih = o.u + o.r; return o;
}
function bkRingkas(s){ if (!s.buku || s.buku.error) return 'data belum terbaca'; const t = bkJumlah(s); return t.n + ' dijual · ' + t.w + ' untung · ' + (t.n - t.w) + ' rugi · ' + bkTerbuka(s).length + ' belum dijual'; }
function bkTerbuka(s){
  const punya = {};
  for (const p of (s.hold && s.hold.open) || []) if (p.plan && p.plan.manual && !p.plan.tahan) punya['hold_pos' + p.id] = 1;
  for (const p of (s.hsaham && s.hsaham.open) || []) if (p.plan && p.plan.manual && !p.plan.tahan) punya['hsaham_pos' + p.id] = 1;
  for (const p of s.open || []) if (String(p.entry_reason).startsWith('manual oleh Anda')) punya['trades' + p.id] = 1;
  for (const p of (s.saham && s.saham.open) || []) if (String(p.alasan).startsWith('manual oleh Anda')) punya['saham_pos' + p.id] = 1;
  return txDipegang(s).filter((x) => punya[x.tabel + x.id]);
}
function renderBuku(s){
  document.querySelectorAll('#bkWaktu button').forEach((b) => { b.classList.toggle('on', b.dataset.w === BK_W); b.onclick = () => { BK_W = b.dataset.w; renderBuku(S || s); }; });
  const B = s.buku || {}, warna = (x) => x >= 0 ? 'up' : 'down';
  if (!B.baris) { $('bkIsi').innerHTML = '<div class="empty">' + esc(B.error || 'Memuat…') + '</div>'; return; }
  const hari = (ts) => new Date(ts + 7 * 36e5).toISOString().slice(0, 10), kini = Date.now();
  const masuk = (x) => BK_W === 'all' || (BK_W === 'hari' ? hari(x.tutup) === hari(kini) : x.tutup > kini - BK_W * 864e5);
  const baris = B.baris.filter(masuk), per = {};
  for (const k of ['KRIPTO', 'US', 'ID']) per[k] = BK_W === 'all' ? B.total[k] : bkHitung(baris.filter((x) => x.ps === k));
  const T = {n: 0, w: 0, u: 0, r: 0, m: 0}; for (const t of Object.values(per)) for (const k in T) T[k] += t[k];
  const bersih = T.u + T.r, buka = bkTerbuka(s), apung = buka.reduce((a, x) => a + x.pnl, 0);
  $('bkBersih').innerHTML = '<span class="' + warna(bersih) + '">' + sidr(bersih) + '</span>';
  $('bkWin').textContent = T.n ? Math.round(T.w / T.n * 100) + '%' : '–';
  $('bkWinN').textContent = 'menang · ' + T.w + ' untung, ' + (T.n - T.w) + ' rugi';
  const kotak = (c, a, b, m) => '<div class="txrow" style="--c:' + c + ';margin:8px 0 0"><div class="a"><b>' + a + '</b><b class="' + warna(b) + '">' + sidr(b) + '</b></div>' + (m ? '<div class="m">' + m + '</div>' : '') + '</div>';
  const urut = baris.slice().sort((a, b) => b.pnl - a.pnl), top = urut[0], low = urut[urut.length - 1];
  $('bkIsi').innerHTML = kotak('#2fe36b', '📈 Total untung', T.u, T.w + ' penjualan untung' + (top && top.pnl > 0 ? ' · terbesar ' + esc(bkNama(top.pair)) + ' ' + sidr(top.pnl) : '')) +
    kotak('#ff4d5e', '📉 Total rugi', T.r, (T.n - T.w) + ' penjualan rugi' + (low && low.pnl <= 0 ? ' · terbesar ' + esc(bkNama(low.pair)) + ' ' + sidr(low.pnl) : '')) +
    kotak('#ffd23f', '⏳ Belum dijual', apung, buka.length + ' posisi · modal ' + idr(buka.reduce((a, x) => a + x.cost, 0)) + ' · perkiraan kalau dijual sekarang') +
    '<div class="sh">Per pasar</div>' + Object.keys(per).map((k) => { const t = per[k]; return kotak('#38e1ff', BK_NM[k], t.u + t.r, t.n ? t.n + ' dijual · ' + t.w + ' untung · ' + (t.n - t.w) + ' rugi · ' + pct((t.u + t.r) / t.m) + ' dari modal' : 'belum ada penjualan'); }).join('');
  const H = {}; for (const x of baris) (H[hari(x.tutup)] = H[hari(x.tutup)] || []).push(x);
  $('bkHari').innerHTML = Object.keys(H).length ? Object.values(H).map((a) => { const t = bkHitung(a); return kotak(t.u + t.r >= 0 ? '#2fe36b' : '#ff4d5e', bkTgl(a[0].tutup), t.u + t.r, t.w + ' untung · ' + (t.n - t.w) + ' rugi'); }).join('') : '<div class="empty">Belum ada penjualan.</div>';
  $('bkN').textContent = baris.length;
  $('bkList').innerHTML = baris.length ? baris.map((x) => kotak(x.pnl > 0 ? '#2fe36b' : '#ff4d5e', esc(bkNama(x.pair)) + ' <span class="rb">' + esc(x.sumber) + '</span>', x.pnl, 'modal ' + idr(x.cost) + ' · ' + pct(x.pnl / x.cost) + '<br>' + tglS(x.buka) + ' → ' + tglS(x.tutup) + (x.why ? '<br>' + esc(x.why) : ''))).join('') : '<div class="empty">Belum ada penjualan.</div>';
  $('bkON').textContent = buka.length;
  $('bkOpen').innerHTML = buka.length ? buka.slice().sort((a, b) => b.pnl - a.pnl).map((x) => kotak(x.pnl >= 0 ? '#2fe36b' : '#ff4d5e', esc(bkNama(x.pair)) + ' <span class="rb">' + esc(x.robot) + '</span>', x.pnl, 'modal ' + idr(x.cost) + ' · ' + pct(x.pnl / x.cost) + ' · beli ' + tglS(x.opened_at) + '<br>' + hp(x.entry, x.pair) + ' → kini ' + hp(x.bid, x.pair))).join('') : '<div class="empty">Tidak ada posisi manual.</div>';
}

// ===== Daftar Pasar: Saham / Kripto / Saham AS / Terlaris =====
var DP = 'ID', DP_N = 15, DP_D = {}, DP_ERR = {};
try { DP = localStorage.getItem('kb_dp') || 'ID'; } catch (e) {}
const dpNilai = (p, x) => p === 'US' ? '$' + (x >= 1e9 ? (x / 1e9).toFixed(1) + ' miliar' : (x / 1e6).toFixed(0) + ' juta') : 'Rp' + (x >= 1e12 ? (x / 1e12).toFixed(1).replace('.', ',') + ' T' : (x / 1e9).toFixed(1).replace('.', ',') + ' M');
function dpGaris(t){
  const g = t.g || []; if (g.length < 2) return '<span></span>';
  const dasar = t.prev, mn = Math.min(...g, dasar || Infinity), mx = Math.max(...g, dasar || 0), y = (v) => (25 - (v - mn) / ((mx - mn) || 1) * 22).toFixed(1), c = (t.chg || 0) >= 0 ? '#2fe36b' : '#ff4d5e';
  return '<svg viewBox="0 0 62 28" aria-hidden="true">' + (dasar ? '<line x1="0" x2="62" y1="' + y(dasar) + '" y2="' + y(dasar) + '" stroke="#5a6596" stroke-dasharray="3 3"/>' : '') + '<polyline fill="none" stroke="' + c + '" stroke-width="1.6" stroke-linejoin="round" points="' + g.map((v, i) => (i / (g.length - 1) * 62).toFixed(1) + ',' + y(v)).join(' ') + '"/></svg>';
}
function dpBaris(t, p){
  const uang = (x) => p === 'US' ? usd2(x) : p === 'ID' ? 'Rp' + Math.round(x).toLocaleString('id-ID') : price(x), beda = t.prev > 0 ? t.px - t.prev : null;
  const ket = p === 'KRIPTO' ? 'Vol ' + dpNilai(p, t.n || 0) + (t.nama ? ' · ' + esc(t.nama) : '') : (DP === 'LARIS' && t.n ? dpNilai(p, t.n) + ' · ' : '') + esc(t.nama);
  return '<div class="dpr gklik' + ' id' + '" data-gk="' + esc(t.k) + '" data-gp="' + p + '"><span class="ci" style="--c:' + (p === 'US' ? '#d9651a' : p === 'ID' ? '#d63a6c' : COIN[t.k] || '#3b4a8a') + '">' + esc(t.k.slice(0, 4)) + '</span><span><b>' + esc(t.k) + (p === 'KRIPTO' ? '/IDR' : '') + '</b><small>' + ket + '</small></span>' + dpGaris(t) +
    '<span class="r"><b>' + uang(t.px) + '</b><small class="' + ((t.chg || 0) >= 0 ? 'up' : 'down') + '">' + (t.chg == null ? '–' : (t.chg > 0 ? '▲ ' : t.chg < 0 ? '▼ ' : '') + pct(t.chg)) + '</small></span></div>' + dpPilihan(t.k, p);
}
// ===== Pilihan BELI / JUAL / TAHAN di setiap saham Indonesia, saham AS & kripto. Tombol berwarna = saran robot =====
var SN = {}, SN_T = {}, SN_JML = 1, SN_AKTIF = false;
const snAmbil = (k, ps) => { const w = (((((S && S.saham) || {}).view || {}).watch || {})[ps] || []).find((t) => t.kode === k); return w && w.cmd ? { k: w.cmd, r: w.why } : ps === 'US' ? SNK['US:' + k] : SN[k]; };
function idPos(k, ps){
  const out = [], s = S || {}, kunci = ps + ':' + k, sisa = ps === 'US' ? 0.999 : 0.9975;
  for (const [t, m, nama] of [['saham_pos', s.saham, 'Robot Saham'], ['macd_pos', s.macd, 'Robot MACD'], ['hsaham_pos', s.hsaham, 'HOLD']])
    for (const p of (m && m.open) || []) if (p.pair === kunci) { const pl = p.plan || {}; out.push({ t, id: p.id, nama: t === 'hsaham_pos' && pl.manual && !pl.tahan ? 'HOLD manual' : nama, qty: p.qty, bid: p.bid, cost: p.cost, hasil: p.qty * (p.bid || 0) * sisa + (p.proceeds || 0) - p.cost, tahan: !!(p.tahan || pl.tahan), manual: t === 'hsaham_pos' && !!pl.manual && !pl.tahan }); }
  return out;
}
// Saran kripto & saham AS diambil hanya untuk yang sedang tampil (15 per permintaan). null = candle harian tidak cukup
var SNK = {}, SNK_T = {}, SNK_AKTIF = false, SNK_J = 0;
function krPos(k){
  const out = [], s = S || {}, kunci = k.toLowerCase() + '_idr', fee = (s.cfg && s.cfg.FEE) || 0;
  for (const [t, o, nama] of [['trades', s.open, 'Bot utama'], ['mtf_pos', s.mtf && s.mtf.open, 'Trader'], ['bb_pos', s.bb && s.bb.open, 'Bollinger'], ['hold_pos', s.hold && s.hold.open, 'HOLD'], ['macd_pos', s.macd && s.macd.open, 'Robot MACD'], ['ais_pos', s.ais && s.ais.open, 'AI Score'], ['paus_pos', s.paus && s.paus.open, 'Robot Paus']])
    for (const p of o || []) if (p.pair === kunci) out.push({ t, id: p.id, nama, qty: p.qty, bid: p.bid, cost: p.cost, hasil: p.qty * (p.bid || 0) * (1 - fee) + (p.proceeds || 0) + (p.part_proceeds || 0) - p.cost, tahan: p.tahan == 1, manual: t === 'hold_pos' });
  return out;
}
const dpPos = (k, ps) => ps === 'KRIPTO' ? krPos(k) : idPos(k, ps);
const dpJml = (p, ps) => ps === 'KRIPTO' ? idr(p.qty * (p.bid || 0)) : ps === 'US' ? p.qty.toLocaleString('id-ID', {maximumFractionDigits: 4}) + ' lembar' : Math.round(p.qty / 100) + ' lot';
function snkJadwal(){ clearTimeout(SNK_J); SNK_J = setTimeout(snkMuat, 400); }
async function snkMuat(){
  if (SNK_AKTIF || document.hidden) return;
  // kunci simpanan: kripto = kode koin, saham AS = 'US:' + kode (kodenya bisa sama, mis. COIN)
  const perlu = (ps) => [...new Set([...document.querySelectorAll('#dpList .dpo button[data-a="BELI"][data-p="' + ps + '"]')].map((e) => e.dataset.k))].filter((k) => (ps === 'US' ? /^[A-Z0-9]{1,6}(-[A-Z])?$/ : /^[A-Z0-9]{1,15}$/).test(k) && !(SNK_T[(ps === 'US' ? 'US:' : '') + k] > Date.now()) && !(ps === 'US' && (snAmbil(k, ps) || {}).k && !SNK['US:' + k]));
  SNK_AKTIF = true;
  try {
    for (const ps of ['KRIPTO', 'US']) for (let i = 0, L; i < 25 && (L = perlu(ps).slice(0, 15)).length; i++) {
      let x = null; try { x = await (await fetch('/api/sinyal?' + (ps === 'US' ? 'saham=' : 'koin=') + L.sort().join(','))).json(); } catch (e) {}
      const ok = x && x.ok;
      for (const k of L) { const q = (ps === 'US' ? 'US:' : '') + k; if (ok) SNK[q] = x.d[k] || SNK[q] || null; SNK_T[q] = Date.now() + (ok && x.d[k] ? 15 : 3) * 6e4; }
      dpRender();
    }
  } finally { SNK_AKTIF = false; }
}
function dpPilihan(k, ps){
  const kr = ps !== 'ID', x = ps === 'KRIPTO' ? SNK[k] : snAmbil(k, ps), P = dpPos(k, ps), saran = x ? 'Saran robot <b style="display:inline;font-size:11.5px">' + x.k + '</b>: ' + esc(P.length ? String(x.r).replace('hindari', 'pertimbangkan jual') : x.r) : (kr ? x === undefined && !SNK_T[(ps === 'US' ? 'US:' : '') + k] : SN_AKTIF) ? 'Menghitung saran robot…' : 'Saran robot belum tersedia' + (kr && x === null ? ' (data harian belum cukup)' : '');
  const pg = P.map((p) => '<br><span class="' + (p.hasil >= 0 ? 'up' : 'down') + '">● Dipegang ' + p.nama + ' ' + dpJml(p, ps) + ' · ' + pct(p.hasil / p.cost) + '</span>' + (p.tahan == 1 ? ' · 🔒 ditahan' : p.tahan == 2 ? ' · 🔁 cicil' : p.manual && ps === 'KRIPTO' ? ' · robot tidak menjual' : '')).join('');
  const b = (a, teks) => '<button type="button" class="dpa ' + a + (x && x.k === a ? ' on' : '') + '" data-a="' + a + '" data-k="' + esc(k) + '" data-p="' + ps + '">' + teks + '</button>';
  return '<div class="dpo"><small>' + saran + pg + '</small><div>' + b('BELI', 'Beli') + b('JUAL', 'Jual') + b('TAHAN', P.some((p) => p.tahan == 1) ? '🔒 Ditahan' : 'Tahan') + '</div></div>';
}
async function snMuat(){
  if (SN_AKTIF || (DP !== 'ID' && DP !== 'LARIS')) return;
  SN_AKTIF = true;
  try {
    for (let b = 0; b < SN_JML; b++) {
      if (SN_T[b] > Date.now()) continue;
      try {
        const x = await (await fetch('/api/sinyal?b=' + b)).json();
        if (x.ok) { Object.assign(SN, x.d); SN_JML = x.jml; SN_T[b] = Date.now() + (x.lengkap ? 15 : 3) * 6e4; } else SN_T[b] = Date.now() + 3 * 6e4;
      } catch (e) { SN_T[b] = Date.now() + 6e4; }
      dpRender();
    }
  } finally { SN_AKTIF = false; dpRender(); }
}
document.addEventListener('click', async (ev) => {
  const btn = ev.target.closest ? ev.target.closest('.dpa') : null; if (!btn) return;
  const a = btn.dataset.a, k = btn.dataset.k, ps = btn.dataset.p, kr = ps === 'KRIPTO', P = dpPos(k, ps);
  if (a === 'BELI') { grBuka(k, ps); setTimeout(() => $('grBeli').scrollIntoView({behavior: 'smooth', block: 'center'}), 350); return; }
  if (!P.length) { alert('Anda belum memegang ' + k + '.\\n' + (a === 'JUAL' ? 'Tombol Jual dipakai setelah ' + (kr ? 'koinnya' : 'sahamnya') + ' dibeli.' : 'Tombol Tahan mengunci ' + (kr ? 'koin' : 'saham') + ' yang sudah dibeli supaya robot tidak menjualnya.')); return; }
  btn.disabled = true;
  try {
    for (const p of P) {
      const nama = k + ' (' + p.nama + ', ' + dpJml(p, ps) + ')';
      if (a === 'JUAL') {
        if (!confirm('Jual SEMUA ' + nama + ' sekarang di sekitar ' + (kr ? price(p.bid) : hp(p.bid, ps)) + '?\\nPerkiraan hasil: ' + sidr(p.hasil) + ' setelah fee.')) continue;
        const j = p.t === 'hold_pos' ? await antreKirim('/api/hold/jual', {id: p.id}) : p.t === 'hsaham_pos' ? await antreKirim('/api/hsaham/jual', {id: p.id, persen: 100}) : await antreKirim('/api/jual', {tabel: p.t, id: p.id});
        if (j) alert(k + ' terjual @ ' + (kr ? price(j.harga) : hp(j.harga, ps)) + '.\\nHasil: ' + sidr(j.pnl) + ' (' + pct(j.pnl_pct) + ') setelah fee.' + (j.bursa_buka === false ? '\\nBursa tutup: harga penutupan terakhir.' : ''));
      } else if (p.manual) alert(nama + ' sudah aman: ' + (kr ? 'robot tidak menjual posisi HOLD, hanya Anda yang menjual.' : 'posisi ini Anda beli sendiri, robot tidak menjualnya.'));
      else {
        if (!confirm(p.tahan ? 'Lepas tahan ' + nama + '?\\nRobot kembali boleh menjual sesuai target, stop loss, dan batas waktu. Kalau salah satunya sudah terlewati, posisi bisa langsung dijual.' : 'Tahan ' + nama + '?\\nRobot TIDAK akan menjual dan stop loss tidak aktif. Hanya Anda yang menjual.')) continue;
        const j = await antreKirim('/api/saham/tahan', {tabel: p.t, id: p.id, on: !p.tahan});
        if (j) alert(j.on ? k + ' ditahan. Hanya Anda yang bisa menjualnya.' : k + ' dilepas. Robot kembali mengelolanya.');
      }
    }
    await load();
  } finally { btn.disabled = false; }
});
function dpRender(){
  if (DP !== 'ID') snkJadwal();
  document.querySelectorAll('#dpSeg button').forEach((b) => b.classList.toggle('on', b.dataset.d === DP));
  const laris = DP === 'LARIS'; $('dpAlat').style.display = laris ? 'none' : '';
  const tunggu = (j) => '<div class="empty">' + (DP_ERR[j] ? 'Belum bisa dimuat: ' + esc(DP_ERR[j]) : 'Memuat harga…') + '</div>';
  if (laris) {
    $('dpList').innerHTML = [['LARIS_ID', 'ID', '🇮🇩 Saham Indonesia'], ['KRIPTO', 'KRIPTO', '🪙 Kripto'], ['US', 'US', '🇺🇸 Saham Amerika']].map(([j, p, n]) => '<div class="sh">' + n + '</div>' + (DP_D[j] ? DP_D[j].d.filter((t) => t.n > 0).sort((a, b) => b.n - a.n).slice(0, 10).map((t) => dpBaris(t, p)).join('') : tunggu(j))).join('');
    $('dpLagi').style.display = 'none'; $('dpInfo').textContent = '10 teratas menurut nilai transaksi hari ini (kripto: 24 jam). Saham Indonesia dihitung dari 36 saham besar. Ramai diperdagangkan bukan berarti sinyal beli.';
    const t = ['LARIS_ID', 'KRIPTO', 'US'].map((j) => DP_D[j] && DP_D[j].ts).filter(Boolean); $('dpJam').textContent = t.length ? tm(Math.min(...t)) : ''; return;
  }
  $('dpUrut').options[0].textContent = DP === 'ID' ? 'Utama' : 'Teramai';
  const J = DP_D[DP]; $('dpJam').textContent = J ? tm(J.ts) : '';
  const c = $('dpCari').value.trim().toUpperCase(), u = $('dpUrut').value;
  let L = J ? J.d.slice() : [];
  if (c) L = L.filter((t) => t.k.includes(c) || (t.nama || '').toUpperCase().includes(c)).sort((a, b) => (b.k === c) - (a.k === c) || (b.k.startsWith(c)) - (a.k.startsWith(c)));
  else if (u === 'up') L.sort((a, b) => (b.chg ?? -9) - (a.chg ?? -9)); else if (u === 'dn') L.sort((a, b) => (a.chg ?? 9) - (b.chg ?? 9)); else if (u === 'az') L.sort((a, b) => a.k < b.k ? -1 : 1);
  const kode = c.replace(/[^A-Z0-9-]/g, ''), lain = kode && !L.some((t) => t.k === kode) ? '<div class="dpr gklik" data-gk="' + esc(kode) + '" data-gp="' + DP + '" style="grid-template-columns:1fr auto"><span><b>Buka ' + esc(kode) + '</b><small>tidak ada di daftar, coba buka grafiknya langsung</small></span><b>›</b></div>' : '';
  $('dpList').innerHTML = J ? L.slice(0, DP_N).map((t) => dpBaris(t, DP)).join('') + lain : tunggu(DP);
  $('dpLagi').style.display = L.length > DP_N ? '' : 'none'; $('dpLagi').textContent = 'Tampilkan lebih banyak (' + (L.length - DP_N) + ' lagi)';
  $('dpInfo').textContent = J ? J.d.length + (DP === 'KRIPTO' ? ' koin teramai · volume & perubahan 24 jam · garis 6 jam terakhir, hanya koin yang dipantau bot' : (DP === 'US' ? ' saham & ETF' : ' saham') + ' · bursa ' + (J.buka ? 'BUKA' : 'tutup, harga penutupan') + ' · perubahan dari penutupan sebelumnya') + (DP !== 'KRIPTO' ? '. Tombol berwarna = saran robot dari candle harian, diperbarui sekitar tiap 30 menit saat bursa buka. Bukan saran investasi' : '. Tombol berwarna = saran robot dari candle harian, diperbarui sekitar tiap 30 menit. Bukan saran investasi') + '. Kode lain bisa dicari di atas.' : '';
}
async function dpMuat(){
  if (document.hidden || !$('dpCard').offsetParent) return;
  snMuat();
  await Promise.all((DP === 'LARIS' ? ['LARIS_ID', 'KRIPTO', 'US'] : [DP]).map(async (j) => {
    if (DP_D[j] && Date.now() - DP_D[j].ts < 55000) return;
    try { const x = await (await fetch('/api/daftar?jenis=' + j)).json(); if (x.ok) { DP_D[j] = x; delete DP_ERR[j]; } else DP_ERR[j] = x.error || 'gagal'; } catch (e) { DP_ERR[j] = 'periksa koneksi internet'; }
    dpRender();
  }));
}
document.querySelectorAll('#dpSeg button').forEach((b) => b.onclick = () => { DP = b.dataset.d; DP_N = 15; $('dpCari').value = ''; try { localStorage.setItem('kb_dp', DP); } catch (e) {} dpRender(); dpMuat(); });
$('dpCari').oninput = () => { DP_N = 15; dpRender(); };
$('dpUrut').onchange = () => { DP_N = 15; dpRender(); };
$('dpLagi').onclick = () => { DP_N += 25; dpRender(); };

var SW_PASAR = 'US';
try { SW_PASAR = localStorage.getItem('kb_swp') || 'US'; } catch (e) {}
var KH_LIVE = {};
async function muatKhusus(){
  if (document.hidden || SW_PASAR !== 'US' || !$('swatch').offsetParent) return;
  try { const j = await (await fetch('/api/khusus')).json(); if (j.ok) { KH_LIVE = { ...KH_LIVE, ...j.harga }; if (S) renderWatchSaham(S); } } catch (e) {}
}
function renderWatchSaham(s){
  const sh = s.saham || {}, v = sh.view, W0 = v && v.watch ? v.watch[SW_PASAR] || [] : [], KH = W0.filter((t) => t.khusus).map((t) => { const h = KH_LIVE[t.kode]; return h && h.pxTs >= (t.pxTs || 0) ? { ...t, nat: h.nat, chg: h.chg, px: h.nat * (v.kurs || 0) || t.px, pxTs: h.pxTs } : t; }), W = W0.filter((t) => !t.khusus);
  document.querySelectorAll('#swSeg button').forEach((b) => b.classList.toggle('on', b.dataset.w === SW_PASAR));
  const held = new Set([...(sh.open || []), ...((s.hsaham && s.hsaham.open) || [])].map((p) => String(p.pair).split(':')[1]));
  const usd = (x) => '$' + Number(x).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const rp = (x) => Math.round(x).toLocaleString('id-ID');
  const row = (t) => '<div class="wrow klik" data-gk="' + esc(t.kode) + '" data-gp="' + SW_PASAR + '"><span class="ci" style="--c:' + (SW_PASAR === 'US' ? '#ff8a3d' : '#ff5d8f') + '">' + esc(t.kode.slice(0, 4)) + '</span>' +
    '<span><b>' + esc(t.kode) + (held.has(t.kode) ? ' <span style="color:var(--green);font-size:11px">●</span>' : '') + (t.cmd ? ' <span class="pk ' + t.cmd + '">' + t.cmd + '</span>' : '') + '</b>' +
    (t.why ? '<small class="pkw">' + esc(t.why) + '</small>' : '') + '</span>' +
    '<span class="px">' + (t.px == null ? '–' : SW_PASAR === 'US' ? usd(t.nat != null ? t.nat : t.px / (v.kurs || 1)) + '<br><small style="color:var(--mute);font-weight:600">Rp' + rp(t.px) + '</small>' : 'Rp' + rp(t.px)) + '</span>' +
    '<span class="ch ' + ((t.chg || 0) >= 0 ? 'up' : 'down') + '">' + (t.chg == null ? '–' : pct(t.chg)) + '</span></div>';
  $('swatch').innerHTML = (KH.length ? '<div class="swkh"><div class="sh">⭐ Pantauan khusus · tidak dibeli otomatis' + (KH[0].pxTs ? ' · harga ' + tm(Math.max(...KH.map((t) => t.pxTs || 0))) : '') + '</div>' + KH.map(row).join('') + '</div>' : '') + (W.length ? W.slice(0, 8).map(row).join('') : '<div class="empty">Menunggu data saham (sekitar 1 jam setelah robot saham aktif)…</div>');
  $('swatch2').innerHTML = W.slice(8).map(row).join('');
  $('swMore').textContent = 'Lihat semua ' + W.length + ' saham ' + (SW_PASAR === 'US' ? 'Amerika' : 'Indonesia');
  const buka = v && v.buka ? v.buka[SW_PASAR] : false;
  $('swInfo').textContent = v ? (SW_PASAR === 'US' ? 'Bursa AS ' : 'BEI ') + (buka ? 'BUKA · harga berjalan' : 'tutup · harga penutupan terakhir') + ' · perubahan dari penutupan sebelumnya' + (SW_PASAR === 'ID' ? ' · tertunda ±10 menit' : '') + '. BELI = sinyal robot terpenuhi · JUAL = tren turun / ambil untung · TAHAN = tunggu atau tetap pegang. Bukan saran investasi.' : '';
  $('swage').textContent = v && v.ts ? tm(v.ts) : '';
}

// ===== Daftar Semua Transaksi (semua robot satu modal) =====
var TX_F = 'all', TX_SELESAI = null;
function txBuka(f){ if (typeof f === 'string') TX_F = f; $('txOv').classList.add('on'); document.body.style.overflow = 'hidden'; txRender(); hlMuat(); fetch('/api/transaksi', {cache: 'no-store'}).then((r) => r.json()).then((j) => { TX_SELESAI = j.closed || []; txRender(); }).catch(() => {}); }
function txTutup(){ $('txOv').classList.remove('on'); document.body.style.overflow = ''; }
function txDipegang(s){
  const NM = {'1J': '1 JAM', '1H': '1 HARI', '2H': '2 HARI', '3H': '3 HARI', '1M': '1 MINGGU', US: 'SAHAM AMERIKA', ID: 'SAHAM INDONESIA'}, out = [];
  const add = (robot, p, entry, nilai, tabel) => out.push({ robot, pair: p.pair, entry, bid: p.bid, exL: p.exL, cost: p.cost, pnl: nilai - p.cost, opened_at: p.opened_at, alasan: p.alasan || p.entry_reason || p.det || '', open: true, id: p.id, tabel,
    qty: p.qty, rb: Array.isArray(p.buys) && p.buys.length ? p.buys.map((x) => [x.price, x.qty, x.ts]) : [[entry, p.qty, p.opened_at]] });
  for (const p of s.open || []) add('BOT UTAMA', p, p.entry, p.qty * p.bid * (1 - s.cfg.FEE) + (p.part_proceeds || 0), 'trades');
  for (const p of (s.mtf && s.mtf.open) || []) add('TRADER ' + NM[p.tf], p, p.entry, p.qty * p.bid * (1 - s.cfg.FEE), 'mtf_pos');
  for (const p of (s.bb && s.bb.open) || []) add('BOLLINGER ' + NM[p.tf], p, p.avg, p.qty * p.bid * (1 - s.cfg.FEE) + (p.proceeds || 0), 'bb_pos');
  for (const p of (s.hold && s.hold.open) || []) add('HOLD', p, p.avg || (p.qty ? p.cost / p.qty : 0), p.qty * p.bid * (1 - s.cfg.FEE) + (p.proceeds || 0), 'hold_pos');
  for (const p of (s.xdip && s.xdip.open) || []) add('XANT DIP', p, p.avg, p.qty * p.bid * (1 - s.cfg.FEE) + (p.proceeds || 0), 'xdip_pos');
  for (const p of (s.saham && s.saham.open) || []) add(NM[p.pasar], p, p.entry, p.qty * p.bid * (1 - (p.pasar === 'ID' ? 0.0025 : 0.001)), 'saham_pos');
  for (const p of (s.hsaham && s.hsaham.open) || []) add('HOLD ' + NM[p.pasar], p, p.avg, p.qty * p.bid * (1 - (p.pasar === 'ID' ? 0.0025 : 0.001)) + (p.proceeds || 0), 'hsaham_pos');
  for (const p of (s.ais && s.ais.open) || []) add('AI SCORE', p, p.entry, p.qty * p.bid * (1 - s.cfg.FEE) + (p.proceeds || 0), 'ais_pos');
  for (const p of (s.paus && s.paus.open) || []) add('ROBOT PAUS', p, p.entry, p.qty * p.bid * (1 - s.cfg.FEE), 'paus_pos');
  for (const p of (s.macd && s.macd.open) || []) add('MACD ' + NM[p.tf], p, p.entry, p.qty * p.bid * (1 - (p.tf === 'ID' ? 0.0025 : p.tf === 'US' ? 0.001 : s.cfg.FEE)), 'macd_pos');
  // urut dari modal pembelian terbesar (sama besar: yang terbaru dulu)
  return out.sort((a, b) => (b.cost || 0) - (a.cost || 0) || (b.opened_at || 0) - (a.opened_at || 0));
}
// Harga langsung koin yang dipegang (bursa sama dengan posisi), supaya daftar transaksi & grafik tidak beda harga
var HL = null;
function hlPasang(s){
  if (!s || !HL || Date.now() - HL.ts > 12e4 || (s.cycle && s.cycle.ts > HL.ts)) return;
  for (const o of [s.open, s.mtf && s.mtf.open, s.bb && s.bb.open, s.hold && s.hold.open, s.macd && s.macd.open, s.ais && s.ais.open, s.paus && s.paus.open])
    for (const p of o || []) { const h = HL.harga[p.pair]; if (!h) continue; p.bid = h.bid; p.exL = h.ex; if (p.unreal != null) p.unreal = p.qty * h.bid * (1 - s.cfg.FEE) + (p.proceeds || 0) - p.cost; }
}
async function hlMuat(){
  try { const j = await (await fetch('/api/harga-dipegang')).json(); if (j.ok) { HL = j; hlPasang(S); if ($('txOv').classList.contains('on')) txRender(); hlGrafik(); } } catch (e) {}
}
// di grafik: harga jual posisi Anda + bursanya
function hlGrafik(){
  const el = $('grPos'); if (!el) return;
  const h = GR.pasar === 'KRIPTO' && HL && Date.now() - HL.ts < 12e4 ? HL.harga[String(GR.kode).toLowerCase() + '_idr'] : null;
  el.textContent = h ? 'harga jual posisi Anda ' + grRp(h.bid) + ' · ' + h.ex : '';
}
setInterval(() => { if (!document.hidden && ($('txOv').classList.contains('on') || $('grOv').classList.contains('on'))) hlMuat(); }, 20000);
function txRender(){
  if (!S) return;
  try {
    const xd = S.xdip && S.xdip.open && S.xdip.open[0], inf = $('xdInfo');
    if (inf) inf.textContent = xd ? 'Modal ' + idr(xd.cost) + ' · rata-rata ' + price(xd.avg) + ' · harga kini ' + price(xd.bid) + ' · rugi ' + pct(xd.rugi_pct) + ' · robot akan tambah di ' + price(xd.pemicu) + ' (sisa tambahan robot ' + xd.sisa + ' · sisa saldo khusus ' + idr(S.xdip.sisa_budget) + ')' : 'Saldo khusus XANT ' + idr(S.xdip && S.xdip.budget || 0) + '. Belum ada posisi. Beli manual dulu; robot menambah saat harga turun 3% dari harga beli terakhir.';
  } catch (e) {}
  const W = {'BOT UTAMA': '#ff3fd8', HOLD: '#38e1ff'}, warnaR = (r) => W[r] || (r.startsWith('TRADER') ? '#2fe36b' : r.startsWith('BOLLINGER') ? '#b07aff' : r.startsWith('MACD') ? '#19d3c5' : r.startsWith('AI SCORE') ? '#9dff3d' : r.startsWith('ROBOT PAUS') ? '#3d9bff' : r.startsWith('SAHAM') ? '#ff8a3d' : '#3b4a8a');
  const nmP = (pair) => String(pair).includes(':') ? String(pair).split(':')[1] : '$' + sym(pair);
  const op = txDipegang(S), cl = TX_SELESAI || [];
  const menang = cl.filter((x) => x.pnl > 0).length, pnlC = cl.reduce((a, x) => a + (+x.pnl || 0), 0), pnlO = op.reduce((a, x) => a + x.pnl, 0);
  $('txSum').innerHTML = '<div><b>' + (op.length + cl.length) + '</b><small>total transaksi</small></div><div><b>' + op.length + '</b><small>dipegang · <span class="' + (pnlO >= 0 ? 'up' : 'down') + '">' + sidr(pnlO) + '</span></small></div><div><b>' + cl.length + '</b><small>selesai · ' + menang + ' untung</small><small class="' + (pnlC >= 0 ? 'up' : 'down') + '" style="display:block;font-weight:800">' + sidr(pnlC) + '</small></div>';
  document.querySelectorAll('#txSeg button').forEach((b) => b.classList.toggle('on', b.dataset.f === TX_F));
  const daftar = TX_F === 'menang' ? cl.filter((x) => x.pnl > 0) : TX_F === 'kalah' ? cl.filter((x) => !(x.pnl > 0)) : (TX_F === 'closed' ? [] : op).concat(TX_F === 'open' ? [] : cl);
  $('txJudul').textContent = TX_F === 'menang' ? '✅ Transaksi Menang' : TX_F === 'kalah' ? '❌ Transaksi Kalah' : '📋 Semua Transaksi';
  if (TX_F === 'menang' || TX_F === 'kalah') {
    const tot = daftar.reduce((a, x) => a + (+x.pnl || 0), 0);
    const per = {}; daftar.forEach((x) => { per[x.robot] = (per[x.robot] || 0) + 1; });
    $('txSum').innerHTML += '<div style="grid-column:1/-1"><b class="' + (tot >= 0 ? 'up' : 'down') + '">' + daftar.length + ' transaksi · ' + sidr(tot) + '</b><small>win rate ' + (cl.length ? Math.round(menang / cl.length * 100) : 0) + '% (' + menang + ' dari ' + cl.length + ' selesai) · ' + Object.entries(per).map(([k, n]) => k + ' ' + n).join(' · ') + '</small></div>';
  }
  $('txList').innerHTML = daftar.length ? daftar.map((x) => {
    const g = x.cost > 0 ? x.pnl / x.cost : (x.pnl_pct || 0); // persen setelah fee, sama dengan hasil Rp
    return '<div class="txrow txGr" data-pair="' + esc(x.pair) + '" style="--c:' + warnaR(x.robot) + ';cursor:pointer"><div class="a"><b>' + esc(nmP(x.pair)) + ' <span class="rb">' + esc(x.robot) + '</span></b><b class="' + (x.pnl >= 0 ? 'up' : 'down') + '">' + pct(g) + '</b></div>' +
      '<div class="m">' + (x.open ? '🟢 DIPEGANG · beli ' + tglS(x.opened_at) + ' · ' + hp(x.entry, x.pair) + ' → kini ' + hp(x.bid, x.pair) + (x.exL ? ' (' + x.exL + ')' : '') : '✔ SELESAI · ' + tglS(x.opened_at) + ' → ' + tglS(x.closed_at) + ' · ' + hp(x.entry, x.pair) + ' → ' + hp(x.exit, x.pair)) + '</div>' +
      '<div class="m">modal ' + idr(x.cost) + ' · hasil <b class="' + (x.pnl >= 0 ? 'up' : 'down') + '">' + sidr(x.pnl) + '</b>' + (x.open ? ' (belum dijual)' : '') + '</div>' + txJumlah(x) +
      ((x.why || x.alasan) ? '<div class="m">' + esc(x.open ? x.alasan : (x.why || '')) + '</div>' : '') +
      (x.open && x.id != null && x.tabel ? '<button class="txJual" data-t="' + x.tabel + '" data-id="' + x.id + '" data-nama="' + esc(nmP(x.pair)) + '" data-kini="' + (x.bid || 0) + '" data-hasil="' + x.pnl + '">\u{1F534} Jual manual</button>' + (x.tabel === 'hold_pos' || x.tabel === 'hsaham_pos' ? jtTombol(x.tabel, x.id) + jtInfo(x.tabel, x.id) : '') : '') + '</div>';
  }).join('') : '<div class="empty">' + (TX_SELESAI == null && TX_F !== 'open' ? 'Memuat…' : 'Belum ada transaksi.') + '</div>';
}

document.addEventListener('click', async (ev) => {
  const bx = ev.target && ev.target.closest ? ev.target.closest('#xdBeli') : null;
  if (bx) {
    const nom = ($('xdNom').value || '').trim();
    if (!nom) { alert('Isi nominal dulu, mis. 1000000'); return; }
    if (!confirm('Beli XANT ' + nom + ' sekarang (saldo virtual)?')) return;
    const j = await antreKirim('/api/xdip/beli', {nominal: nom});
    if (j) { $('xdNom').value = ''; alert('XANT dibeli @ ' + price(j.harga) + ' · modal ' + idr(j.modal)); load(); }
    return;
  }
  const btn = ev.target.closest ? ev.target.closest('.txJual') : null; if (!btn) return;
  const t = btn.dataset.t, id = +btn.dataset.id, nama = btn.dataset.nama, hs = +btn.dataset.hasil || 0;
  if (!confirm('Jual SEMUA ' + nama + ' sekarang di sekitar harga ' + price(+btn.dataset.kini) + '?\\nPerkiraan hasil: ' + (hs >= 0 ? '+' : '-') + idr(Math.abs(hs)) + ' setelah fee.')) return;
  const k = getKey(); if (!k) return;
  const url = t === 'xdip_pos' ? '/api/xdip/jual' : t === 'hold_pos' ? '/api/hold/jual' : t === 'hsaham_pos' ? '/api/hsaham/jual' : '/api/jual';
  const body = t === 'hold_pos' || t === 'xdip_pos' ? {id} : t === 'hsaham_pos' ? {id, persen: 100} : {tabel: t, id};
  btn.disabled = true; btn.textContent = 'Menjual\u2026';
  try {
    const r = await fetch(url + '?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
    if (!r.ok || !j.ok) { alert(j.error || 'gagal menjual'); btn.disabled = false; btn.textContent = '\u{1F534} Jual manual'; return; }
    alert((j.pair || j.kode || nama) + ' terjual @ ' + price(j.harga) + '.' + (j.pnl != null ? '\\nHasil: ' + (j.pnl >= 0 ? 'untung +' : 'rugi -') + idr(Math.abs(j.pnl)) + ' (' + pct(j.pnl_pct) + ') setelah fee.' : '') + (j.bursa_buka === false ? '\\nBursa tutup: harga penutupan terakhir.' : ''));
    try { await load(); } catch (e) {}
    TX_SELESAI = null; txBuka();
  } catch (e) { alert('gagal: ' + e.message); btn.disabled = false; btn.textContent = '\u{1F534} Jual manual'; }
});

// ===== Grafik harga (ketuk koin / saham di watchlist) =====
// Zoom bersama untuk semua grafik. Z: a = titik kiri (boleh pecahan), n = jumlah titik terlihat, len = total, def = tampilan awal, min = zoom terdekat
function zoomBatas(Z){ Z.n = Math.max(Math.min(Z.min, Z.len), Math.min(Z.len, Z.n)); Z.a = Math.max(0, Math.min(Z.len - Z.n, Z.a)); }
function zoomReset(Z){ Z.n = Z.def; Z.a = Z.len - Z.n; zoomBatas(Z); }
function zoomPasang(el, bar, Z, o){
  const P = new Map(); let g = null, tahan = 0, antre = 0;
  const gambar = () => { if (!antre) antre = requestAnimationFrame(() => { antre = 0; o.gambar(); }); };
  const px = (e) => e.clientX - el.getBoundingClientRect().left;
  const kali = (f, x) => { const L = o.lebar(), w = Z.a + x / L * Z.n; Z.n *= f; Z.n = Math.max(Math.min(Z.min, Z.len), Math.min(Z.len, Z.n)); Z.a = w - x / L * Z.n; zoomBatas(Z); gambar(); };
  const mulai = () => {
    clearTimeout(tahan); const v = [...P.values()];
    if (v.length === 1) g = { m: 'diam', x0: v[0], a0: Z.a };
    else if (v.length === 2) { const t = (v[0] + v[1]) / 2; g = { m: 'cubit', d0: Math.max(20, Math.abs(v[0] - v[1])), n0: Z.n, w: Z.a + t / o.lebar() * Z.n }; }
    else g = null;
  };
  el.addEventListener('pointerdown', (e) => {
    if (!Z.len || P.size >= 2) return; P.set(e.pointerId, px(e)); try { el.setPointerCapture(e.pointerId); } catch (x) {}
    mulai();
    if (o.pilih && P.size === 1) tahan = setTimeout(() => { if (g && g.m === 'diam') { g.m = 'pilih'; o.pilih(g.x0); gambar(); } }, 300);
  });
  el.addEventListener('pointermove', (e) => {
    if (!Z.len) return;
    if (!P.has(e.pointerId)) { if (e.pointerType === 'mouse' && o.pilih) { o.pilih(px(e)); gambar(); } return; }
    P.set(e.pointerId, px(e)); if (!g) return; const v = [...P.values()], L = o.lebar();
    if (g.m === 'cubit' && v.length === 2) {
      Z.n = Math.max(Math.min(Z.min, Z.len), Math.min(Z.len, g.n0 * g.d0 / Math.max(20, Math.abs(v[0] - v[1])))); Z.a = g.w - (v[0] + v[1]) / 2 / L * Z.n; zoomBatas(Z); gambar(); return;
    }
    if (g.m === 'diam' && Math.abs(v[0] - g.x0) > 6) { g.m = 'geser'; clearTimeout(tahan); }
    if (g.m === 'geser') { Z.a = g.a0 - (v[0] - g.x0) / L * Z.n; zoomBatas(Z); gambar(); }
    else if (g.m === 'pilih') { o.pilih(v[0]); gambar(); }
  });
  const lepas = (e) => {
    if (!P.has(e.pointerId)) return; clearTimeout(tahan);
    if (e.type === 'pointerup' && g && g.m === 'diam' && o.pilih) { o.pilih(g.x0); gambar(); }
    P.delete(e.pointerId); const c = g && g.m === 'cubit'; mulai(); if (c && g) g.m = 'geser';
  };
  el.addEventListener('pointerup', lepas); el.addEventListener('pointercancel', lepas);
  el.addEventListener('wheel', (e) => { if (!Z.len || !(o.roda || e.ctrlKey)) return; e.preventDefault(); kali(e.deltaY > 0 ? 1.15 : 1 / 1.15, px(e)); }, { passive: false });
  bar.querySelectorAll('button').forEach((b) => b.onclick = () => { if (!Z.len) return; const z = +b.dataset.z; if (!z) { zoomReset(Z); gambar(); } else kali(z > 0 ? 1 / 1.5 : 1.5, Z.a + Z.n >= Z.len - 0.01 ? o.lebar() : o.lebar() / 2); });
}
function zoomTombol(bar, Z, teks){
  bar.querySelector('span').textContent = Z.len ? teks : '';
  bar.querySelector('[data-z="1"]').disabled = !Z.len || Z.n <= Math.min(Z.min, Z.len) + 0.01;
  bar.querySelector('[data-z="-1"]').disabled = !Z.len || Z.n >= Z.len - 0.01;
}
var GZ = { a: 0, n: 0, len: 0, def: 0, min: 12 };
var GR = { kode: '', pasar: 'KRIPTO', tf: '1J', d: null, sel: null };
function grBuka(kode, pasar, aksi){ const ab = $('grAksi'); GR.aksi = aksi || null; ab.style.display = 'none'; // digantikan panel beli
  GR.kode = kode; GR.pasar = pasar; GR.d = null; GR.sel = null; $('grJudul').textContent = '📈 ' + kode + (pasar === 'KRIPTO' ? '/IDR' : pasar === 'US' ? ' · Saham AS' : ' · Saham Indonesia'); $('grOv').classList.add('on'); document.body.style.overflow = 'hidden'; BEL = 'kini'; $('blNom').value = ''; $('blTgt').value = ''; GR.sr = null; belGambar(); hlGrafik(); grMuat(); hlMuat(); }
function grTutup(){ $('grOv').classList.remove('on'); if (!$('txOv').classList.contains('on')) document.body.style.overflow = ''; }
// Grafik saham AS tampil dalam dolar, kripto dan saham Indonesia dalam Rupiah
function grUang(x){ return '$' + (x >= 1 ? x.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : x.toPrecision(4)); }
function grRp(x){ return GR.usd ? grUang(x) : x >= 1000 ? 'Rp' + Math.round(x).toLocaleString('id-ID') : x >= 1 ? 'Rp' + x.toLocaleString('id-ID', {maximumFractionDigits: 2}) : 'Rp' + x.toPrecision(4).replace('.', ','); }
function grSR(d){
  // Support/resistance dari titik balik (swing): low/high yang lebih rendah/tinggi dari 2 candle kiri & kanan.
  // Level berdekatan digabung. S1 = support terdekat di bawah harga, R1 = resistance terdekat di atas harga.
  const n = d.length, last = d[n - 1].c, lows = [], highs = [];
  for (let i = 2; i < n - 2; i++) {
    if (d[i].l <= d[i - 1].l && d[i].l <= d[i - 2].l && d[i].l <= d[i + 1].l && d[i].l <= d[i + 2].l) lows.push(d[i].l);
    if (d[i].h >= d[i - 1].h && d[i].h >= d[i - 2].h && d[i].h >= d[i + 1].h && d[i].h >= d[i + 2].h) highs.push(d[i].h);
  }
  const rata = d.reduce((a, k) => a + (k.h - k.l), 0) / n / last, jarak = Math.max(0.003, rata * 0.8);
  const gabung = (arr, turun) => { const out = []; for (const v of arr.sort((a, b) => turun ? b - a : a - b)) if (!out.length || Math.abs(v / out[out.length - 1] - 1) > jarak) out.push(v); return out; };
  let S = gabung(lows.filter((v) => v < last * (1 - jarak / 3)), true).slice(0, 3);
  let R = gabung(highs.filter((v) => v > last * (1 + jarak / 3)), false).slice(0, 3);
  const lo = Math.min(...d.map((k) => k.l)), hi = Math.max(...d.map((k) => k.h));
  if (S.length < 3 && lo < last && !S.some((v) => Math.abs(v / lo - 1) <= jarak)) S = gabung([...S, lo], true).slice(0, 3);
  if (R.length < 3 && hi > last && !R.some((v) => Math.abs(v / hi - 1) <= jarak)) R = gabung([...R, hi], false).slice(0, 3);
  // Level masih kurang (harga di titik terendah/tertinggi grafik): isi dengan pivot point klasik dari 24 candle terakhir
  const sp = new Set(), rp = new Set(), b = d.slice(-24), H = Math.max(...b.map((k) => k.h)), L = Math.min(...b.map((k) => k.l)), P = (H + L + last) / 3;
  let pS = [2 * P - H, P - (H - L), L - 2 * (H - P)], pR = [2 * P - L, P + (H - L), H + 2 * (P - L)];
  for (let k = 1; S.length < 3 && k <= 6; k++) pS.push(L - (H - L) * (k + 1));
  for (let k = 1; R.length < 3 && k <= 6; k++) pR.push(H + (H - L) * (k + 1));
  for (const v of pS.sort((a, b) => b - a)) { if (S.length >= 3) break; const ujung = S.length ? S[S.length - 1] : last; if (v > 0 && v < ujung * (1 - jarak)) { S.push(v); sp.add(S.length - 1); } }
  for (const v of pR.sort((a, b) => a - b)) { if (R.length >= 3) break; const ujung = R.length ? R[R.length - 1] : last; if (v > ujung * (1 + jarak)) { R.push(v); rp.add(R.length - 1); } }
  return { S, R, sp, rp };
}
function grSk(x){ return GR.usd ? grUang(x) : x >= 1e9 ? (x / 1e9).toFixed(2).replace('.', ',') + ' M' : x >= 1e6 ? (x / 1e6).toFixed(2).replace('.', ',') + ' jt' : x >= 1000 ? Math.round(x).toLocaleString('id-ID') : x >= 1 ? x.toLocaleString('id-ID', {maximumFractionDigits: 2}) : x.toPrecision(3).replace('.', ','); }
function grJam(t){ const d = new Date(t); return GR.tf === '1H' ? d.toLocaleDateString('id-ID', {day: 'numeric', month: 'short'}) : d.toLocaleDateString('id-ID', {day: 'numeric', month: 'short'}) + ' ' + d.toLocaleTimeString('id-ID', {hour: '2-digit', minute: '2-digit'}); }
async function grMuat(){
  document.querySelectorAll('#grTf button').forEach((b) => b.classList.toggle('on', b.dataset.tf === GR.tf));
  $('grInfo').textContent = 'Memuat grafik…'; $('grKb').style.display = 'none'; if (!AN.d || AN.kode !== GR.kode) $('grAn').style.display = 'none'; $('grSr').innerHTML = ''; GR.d = null; GR.sr = null; GR.sel = null; GZ.len = 0; grGambar();
  try {
    const j = await (await fetch('/api/grafik?kode=' + encodeURIComponent(GR.kode) + '&pasar=' + GR.pasar + '&tf=' + GR.tf)).json();
    if (!j.ok) { $('grInfo').textContent = j.error || 'grafik belum tersedia'; return; }
    GR.usd = j.usd && j.pasar === 'US';
    const kali = j.usd && !GR.usd ? (j.kurs || 0) : 1;
    const semua = j.c.map((k) => ({ t: k[0], o: k[1] * (kali || 1), h: k[2] * (kali || 1), l: k[3] * (kali || 1), c: k[4] * (kali || 1), v: k[5], uc: k[4] }));
    // Bollinger Band 20, 2: garis tengah = rata-rata 20 candle, atas/bawah = tengah ± 2 simpangan baku
    semua.forEach((k, i) => {
      if (i < 19) return;
      const g = semua.slice(i - 19, i + 1).map((y) => y.c), m = g.reduce((a, b) => a + b, 0) / 20;
      const sd = Math.sqrt(g.reduce((a, b) => a + (b - m) * (b - m), 0) / 20);
      k.bm = m; k.bu = m + 2 * sd; k.bl = m - 2 * sd;
    });
    // EMA50 & EMA200 untuk garis tren, golden cross (▲) / death cross (▼)
    const ema = (n) => { const a = 2 / (n + 1); let e = null; return semua.map((k) => (e = e == null ? k.c : a * k.c + (1 - a) * e)); };
    const E50 = ema(50), E200 = ema(200);
    semua.forEach((k, i) => { if (i >= 49) k.e50 = E50[i]; if (i >= 199) k.e200 = E200[i];
      if (i >= 200) { const a1 = E50[i] - E200[i], a0 = E50[i - 1] - E200[i - 1]; if (a1 > 0 && a0 <= 0) k.gc = 1; else if (a1 < 0 && a0 >= 0) k.gc = -1; } });
    GR.fib = j.komb && j.komb.fib ? { ...j.komb.fib, lv: j.komb.fib.lv.map(([q, v]) => [q, v * (kali || 1)]) } : null;
    GR.d = semua.length > 60 ? semua.slice(19) : semua;
    const awal = GR.d.slice(-120); // tampilan awal, dasar S/R dan persen perubahan
    GR.sr = grSR(awal); GZ.len = GR.d.length; GZ.def = awal.length; zoomReset(GZ);
    GR.sumber = j.sumber; GR.sel = null;
    const a = awal[0], z = GR.d[GR.d.length - 1], g = z.c / a.o - 1;
    $('grHarga').textContent = grRp(z.c);
    $('grUsd').textContent = (GR.usd && j.kurs ? 'Rp' + Math.round(z.uc * j.kurs).toLocaleString('id-ID') + ' · ' : '') + 'sumber ' + j.sumber;
    $('grChg').textContent = pct(g); $('grChg').className = g >= 0 ? 'up' : 'down';
    const zb = GR.d[GR.d.length - 1], lebarBB = zb.bm ? (zb.bu - zb.bl) / zb.bm : null;
    const posisi = zb.bm == null ? '' : zb.c >= zb.bu ? 'Harga menembus <b style="color:#38e1ff">band atas</b> (kuat / rawan jenuh beli). ' : zb.c <= zb.bl ? 'Harga menembus <b style="color:#38e1ff">band bawah</b> (lemah / rawan jenuh jual). ' : zb.c >= zb.bm ? 'Harga di atas <b style="color:#ff8a3d">garis tengah</b>. ' : 'Harga di bawah <b style="color:#ff8a3d">garis tengah</b>. ';
    const sr = GR.sr, sel = (arr, h, cls, piv) => [0, 1, 2].map((i) => '<span class="' + cls + '"><b>' + h + (i + 1) + (piv.has(i) ? '<sup style="color:var(--mute);font-weight:600">p</sup>' : '') + '</b>' + (arr[i] ? grRp(arr[i]) + ' <small style="color:var(--mute)">' + pct(arr[i] / zb.c - 1, 1) + '</small>' : '–') + '</span>');
    const rs = sel(sr.R, 'R', 'r', sr.rp), ss = sel(sr.S, 'S', 's', sr.sp);
    belGambar();
    kbGambar(j.komb, j.usd && !GR.usd ? (j.kurs || 0) : 1);
    anMuat(GR.kode, GR.pasar);
    $('grSr').innerHTML = [rs[2], ss[0], rs[1], ss[1], rs[0], ss[2]].join('');
    $('grInfo').innerHTML = posisi + (lebarBB != null ? 'Lebar band ' + (lebarBB * 100).toFixed(1).replace('.', ',') + '%' + (lebarBB < 0.04 ? ' (menyempit, siap bergerak besar)' : '') + '. ' : '') + 'S/R dari titik balik harga di grafik' + (sr.sp.size || sr.rp.size ? ', <sup>p</sup> = dari pivot point karena belum ada titik balik' : '') + '. Cubit untuk zoom, geser untuk melihat candle lama, ketuk (atau tahan lalu geser) untuk melihat harga tiap candle.';
    grGambar();
  } catch (e) { $('grInfo').textContent = 'Gagal memuat: ' + e.message; }
}
function grGambar(){
  const cv = $('grCv'), dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 340, Hh = 300;
  cv.width = W * dpr; cv.height = Hh * dpr;
  const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, Hh);
  zoomTombol($('grZm'), GZ, Math.round(GZ.n) + ' candle terlihat');
  const D = GR.d; if (!D || !D.length) return;
  const i0 = Math.max(0, Math.floor(GZ.a)), i1 = Math.min(D.length, Math.ceil(GZ.a + GZ.n)), d = D.slice(i0, i1), off = i0 - GZ.a;
  const kanan = 64, volH = 40, atas = 8, bawah = Hh - volH - 18, lebar = W - kanan;
  let hi = Math.max(...d.map((k) => Math.max(k.h, GL.bb ? k.bu || 0 : 0))), lo = Math.min(...d.map((k) => Math.min(k.l, GL.bb ? k.bl || Infinity : Infinity)));
  // Saat diperbesar, hanya S/R yang dekat yang ikut menentukan skala supaya candle tidak gepeng
  if (GR.sr && GL.sr) { const dekat = GZ.n >= GZ.def - 0.01 ? Infinity : (hi - lo) * 0.25, h0 = hi, l0 = lo; [...GR.sr.R, ...GR.sr.S].forEach((v) => { if (v <= h0 + dekat && v >= l0 - dekat) { hi = Math.max(hi, v); lo = Math.min(lo, v); } }); }
  const pad = (hi - lo) * 0.06 || hi * 0.01; hi += pad; lo -= pad;
  const Y = (p) => atas + (hi - p) / (hi - lo) * (bawah - atas), step = lebar / GZ.n, bw = Math.max(1, Math.min(22, step * 0.65)), CX = (i) => (i + off) * step + step / 2;
  const klip = () => { x.save(); x.beginPath(); x.rect(0, 0, lebar, Hh); x.clip(); };
  x.font = '11px system-ui,sans-serif'; x.fillStyle = '#7f8bb8'; x.strokeStyle = 'rgba(255,255,255,.06)'; x.lineWidth = 1;
  for (let i = 0; i <= 4; i++) { const p = lo + (hi - lo) * i / 4, y = Y(p); x.beginPath(); x.moveTo(0, y); x.lineTo(lebar, y); x.stroke(); x.fillText(grSk(p), lebar + 4, y + 4); }
  // Bollinger Band: area biru muda, garis atas/bawah biru, garis tengah oranye
  const bb = d.map((k, i) => ({ i, k })).filter((o) => o.k.bm != null), BX = CX;
  if (bb.length > 1 && GL.bb) {
    klip();
    x.beginPath(); bb.forEach((o, n) => n ? x.lineTo(BX(o.i), Y(o.k.bu)) : x.moveTo(BX(o.i), Y(o.k.bu)));
    for (let n = bb.length - 1; n >= 0; n--) x.lineTo(BX(bb[n].i), Y(bb[n].k.bl));
    x.closePath(); x.fillStyle = 'rgba(56,225,255,.08)'; x.fill();
    const garis = (key, warna) => { x.beginPath(); bb.forEach((o, n) => n ? x.lineTo(BX(o.i), Y(o.k[key])) : x.moveTo(BX(o.i), Y(o.k[key]))); x.strokeStyle = warna; x.lineWidth = 1.4; x.stroke(); };
    garis('bu', 'rgba(56,225,255,.85)'); garis('bl', 'rgba(56,225,255,.85)'); garis('bm', 'rgba(255,138,61,.9)'); x.restore(); x.lineWidth = 1;
    x.font = 'bold 11px system-ui,sans-serif'; x.fillStyle = '#38e1ff'; x.fillText('BB 20,2', 4, atas + 12); x.font = '11px system-ui,sans-serif';
  }
  // EMA50 (ungu) & EMA200 (putih) + tanda golden/death cross
  if (GL.ema) {
    klip();
    const garisE = (key, warna, tebal) => { x.beginPath(); let mulai = false; d.forEach((k, i) => { if (k[key] == null) return; const yy = Y(k[key]); if (!mulai) { x.moveTo(CX(i), yy); mulai = true; } else x.lineTo(CX(i), yy); }); x.strokeStyle = warna; x.lineWidth = tebal; x.stroke(); };
    garisE('e50', 'rgba(195,139,255,.95)', 1.6); garisE('e200', 'rgba(255,255,255,.85)', 1.8); x.lineWidth = 1;
    d.forEach((k, i) => { if (!k.gc) return; const cx = CX(i), up = k.gc > 0, yy = up ? Y(k.l) + 14 : Y(k.h) - 14;
      x.fillStyle = up ? '#ffd23f' : '#ff4d6d'; x.beginPath(); if (up) { x.moveTo(cx, yy - 7); x.lineTo(cx - 6, yy + 4); x.lineTo(cx + 6, yy + 4); } else { x.moveTo(cx, yy + 7); x.lineTo(cx - 6, yy - 4); x.lineTo(cx + 6, yy - 4); } x.fill();
      x.font = 'bold 10px system-ui,sans-serif'; x.fillText(up ? 'GC' : 'DC', cx + 7, yy + 4); });
    x.restore(); x.font = 'bold 11px system-ui,sans-serif'; x.fillStyle = '#c38bff'; x.fillText('EMA50', 64, atas + 12); x.fillStyle = '#fff'; x.fillText('EMA200', 112, atas + 12); x.font = '11px system-ui,sans-serif';
  }
  // Fibonacci retracement (titik-titik emas, label di kiri)
  if (GL.fib && GR.fib) {
    x.setLineDash([2, 3]); x.font = '10px system-ui,sans-serif';
    GR.fib.lv.forEach(([q, v]) => { const yy = Y(v); if (yy < atas || yy > bawah) return; const kunci = q === 0.382 || q === 0.5 || q === 0.618;
      x.strokeStyle = kunci ? 'rgba(255,210,63,.85)' : 'rgba(255,210,63,.45)'; x.beginPath(); x.moveTo(0, yy); x.lineTo(lebar, yy); x.stroke();
      const t = 'Fib ' + (q * 100).toFixed(1).replace('.0', '').replace('.', ',') + '%'; x.fillStyle = 'rgba(5,8,22,.75)'; x.fillRect(2, yy - 7, x.measureText(t).width + 6, 13); x.fillStyle = '#ffd23f'; x.fillText(t, 5, yy + 3); });
    x.setLineDash([]); x.font = '11px system-ui,sans-serif';
  }
  if (GR.sr && GL.sr) {
    x.setLineDash([6, 4]); x.font = 'bold 10.5px system-ui,sans-serif';
    const lvl = (v, nama, warna) => { const y = Y(v); if (y < atas || y > bawah) return; x.strokeStyle = warna; x.globalAlpha = .9; x.beginPath(); x.moveTo(0, y); x.lineTo(lebar, y); x.stroke(); x.globalAlpha = 1;
      const tw = x.measureText(nama).width + 8; x.fillStyle = warna; x.fillRect(lebar - tw - 2, y - 8, tw, 15); x.fillStyle = '#000'; x.fillText(nama, lebar - tw + 2, y + 4); };
    GR.sr.S.forEach((v, i) => lvl(v, 'S' + (i + 1), '#2fe36b'));
    GR.sr.R.forEach((v, i) => lvl(v, 'R' + (i + 1), '#ff6b8a'));
    x.setLineDash([]); x.font = '11px system-ui,sans-serif';
  }
  const vmax = Math.max(...d.map((k) => k.v)) || 1;
  klip();
  d.forEach((k, i) => {
    const cx = CX(i), naik = k.c >= k.o, w = naik ? '#2fe36b' : '#ff4d6d';
    x.fillStyle = naik ? 'rgba(47,227,107,.25)' : 'rgba(255,77,109,.25)'; const vh = k.v / vmax * volH; x.fillRect(cx - bw / 2, Hh - 14 - vh, bw, vh);
    x.strokeStyle = w; x.beginPath(); x.moveTo(cx, Y(k.h)); x.lineTo(cx, Y(k.l)); x.stroke();
    x.fillStyle = w; const y1 = Y(Math.max(k.o, k.c)), y2 = Y(Math.min(k.o, k.c)); x.fillRect(cx - bw / 2, y1, bw, Math.max(1, y2 - y1));
  });
  x.restore();
  // Harga terakhir di luar layar: garis disembunyikan, labelnya menempel di tepi
  const z = D[D.length - 1], za = d[d.length - 1], yh = Y(z.c), yz = Math.max(atas + 9, Math.min(bawah - 9, yh)); if (yh >= atas && yh <= bawah) { x.setLineDash([4, 3]); x.strokeStyle = '#ffd23f'; x.beginPath(); x.moveTo(0, yh); x.lineTo(lebar, yh); x.stroke(); x.setLineDash([]); }
  x.fillStyle = '#ffd23f'; x.fillRect(lebar, yz - 9, kanan, 18); x.fillStyle = '#000'; x.font = 'bold 11px system-ui,sans-serif'; x.fillText(grSk(z.c), lebar + 4, yz + 4);
  x.fillStyle = '#7f8bb8'; x.font = '11px system-ui,sans-serif'; x.fillText(grJam(d[0].t), 2, Hh - 2); const tz = grJam(za.t); x.fillText(tz, lebar - x.measureText(tz).width, Hh - 2);
  if (GR.sel != null && D[GR.sel]) {
    const k = D[GR.sel], cx = (GR.sel - GZ.a) * step + step / 2;
    if (cx >= 0 && cx <= lebar) { x.strokeStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.moveTo(cx, atas); x.lineTo(cx, Hh - 14); x.stroke(); }
    const g = k.c / k.o - 1;
    $('grInfo').innerHTML = '<b style="color:#fff">' + grJam(k.t) + '</b> · buka ' + grRp(k.o) + ' · tinggi ' + grRp(k.h) + ' · rendah ' + grRp(k.l) + ' · tutup <b class="' + (g >= 0 ? 'up' : 'down') + '">' + grRp(k.c) + ' (' + pct(g) + ')</b>' +
      (k.bm != null ? '<br><span style="color:#38e1ff">BB atas ' + grRp(k.bu) + '</span> · <span style="color:#ff8a3d">tengah ' + grRp(k.bm) + '</span> · <span style="color:#38e1ff">bawah ' + grRp(k.bl) + '</span>' : '') +
      (k.e50 != null ? '<br><span style="color:#c38bff">EMA50 ' + grRp(k.e50) + '</span>' + (k.e200 != null ? ' · <span style="color:#fff">EMA200 ' + grRp(k.e200) + '</span>' : '') + (k.gc ? ' · <b style="color:' + (k.gc > 0 ? '#ffd23f">GOLDEN CROSS' : '#ff4d6d">DEATH CROSS') + '</b>' : '') : '');
  }
}
function grPilih(px){ if (GR.d) GR.sel = Math.max(0, Math.min(GR.d.length - 1, Math.floor(GZ.a + px / ($('grCv').clientWidth - 64) * GZ.n))); }
document.addEventListener('click', (ev) => { const row = ev.target.closest ? ev.target.closest('.wrow.klik, .gklik') : null; const ctl = row ? ev.target.closest('button,input,select,textarea,a,label') : null; if (row && (!ctl || ctl === row)) grBuka(row.dataset.gk, row.dataset.gp); });
$('grX').onclick = grTutup;
// Agen S1·S2·S3: memindai terus selama kartunya sedang dilihat
const SRX = { d: null, f: 0, jalan: false, t: 0 };
function srGambar(){
  const d = SRX.d; if (!d) return;
  $('srInfo').textContent = d.sudah + ' / ' + d.total + ' koin';
  const cari = $('srCari').value.trim().toUpperCase(), dekat = (x, n) => x['s' + n] && Math.abs(x.px / x['s' + n] - 1) <= 0.02;
  const L = d.baris.filter((x) => (!cari || x.k.includes(cari)) && (!SRX.f || dekat(x, SRX.f)));
  const lv = (x, n) => '<span style="color:' + (dekat(x, n) ? '#4ff0c0;font-weight:800' : x['s' + n] > x.px ? '#ff6b81' : '#c5cbe6') + '">S' + n + ' ' + (x['s' + n] ? price(x['s' + n]) : '–') + '</span>';
  $('srList').innerHTML = L.slice(0, 100).map((x) => '<div class="gklik" data-gk="' + esc(x.k) + '" data-gp="KRIPTO" style="padding:8px 2px;border-bottom:1px solid #22305f;cursor:pointer"><div style="display:flex;justify-content:space-between"><b>$' + esc(x.k) + '</b><span>' + price(x.px) + '</span></div><div style="display:flex;justify-content:space-between;font-size:11.5px;gap:6px">' + lv(x, 1) + lv(x, 2) + lv(x, 3) + '</div></div>').join('') + (L.length > 100 ? '<div class="empty">' + (L.length - 100) + ' koin lain: pakai kotak cari.</div>' : '') || '<div class="empty">Belum ada koin yang cocok.</div>';
}
async function srMuat(){
  if (SRX.jalan || document.hidden || !$('srCard').offsetParent || Date.now() < SRX.t) return;
  SRX.jalan = true;
  try {
    const d = await (await fetch('/api/s123')).json();
    if (d.error) throw new Error(d.error);
    SRX.d = d; srGambar(); SRX.t = Date.now() + (d.sisa ? 4000 : 60000);
  } catch (e) { SRX.t = Date.now() + 20000; if (!SRX.d) $('srList').innerHTML = '<div class="empty">Gagal memuat, dicoba lagi.</div>'; }
  SRX.jalan = false;
}
$('srSeg').onclick = (ev) => { const b = ev.target.closest('button'); if (!b) return; SRX.f = +b.dataset.f; for (const x of $('srSeg').children) x.classList.toggle('on', x === b); srGambar(); };
$('srCari').oninput = srGambar;
setInterval(srMuat, 2000);
document.querySelectorAll('#blSeg button').forEach((b) => b.onclick = () => { BEL = b.dataset.b; belGambar(); });
$('blS').onclick = (ev) => { const b = ev.target.closest('button'); if (b) $('blTgt').value = b.dataset.v; };
$('blN').onclick = (ev) => { const b = ev.target.closest('button'); if (b) $('blNom').value = b.dataset.v; };
$('blRek').onclick = (ev) => { const b = ev.target.closest('button'); if (!b) return; XDR = b.dataset.r; belGambar(); };
$('blGo').onclick = belKirim;
$('grAksi').onclick = () => { const a = GR.aksi; grTutup(); if (a) setTimeout(a.fn, 50); };
document.querySelectorAll('#grTf button').forEach((b) => b.onclick = () => { GR.tf = b.dataset.tf; grMuat(); });
zoomPasang($('grCv'), $('grZm'), GZ, { lebar: () => $('grCv').clientWidth - 64, gambar: grGambar, pilih: grPilih, roda: true });

// Kurva ekuitas (% dari modal awal), ikut zoom yang sama
var KV = null, KZ = { a: 0, n: 0, len: 0, def: 0, min: 6 };
function kurvaData(P, up){
  const ujung = !KZ.len || KZ.a + KZ.n >= KZ.len - 0.01, penuh = !KZ.len || KZ.n >= KZ.len - 0.01;
  KV = { P, up }; KZ.len = KZ.def = P.length; if (penuh) zoomReset(KZ); else { if (ujung) KZ.a = KZ.len - KZ.n; zoomBatas(KZ); }
  kurvaGambar();
}
function kurvaGambar(){
  if (!KV) return;
  zoomTombol($('kvZm'), KZ, KZ.n >= KZ.len - 0.01 ? 'Seluruh riwayat' : Math.round(KZ.n) + ' dari ' + KZ.len + ' titik');
  const i0 = Math.max(0, Math.floor(KZ.a)), P = KV.P.slice(i0, Math.min(KZ.len, Math.ceil(KZ.a + KZ.n))), penuh = KZ.n >= KZ.len - 0.01;
  let mn = Math.min(...P, ...(penuh ? [0] : [])), mx = Math.max(...P, ...(penuh ? [0] : []));
  const kecil = penuh ? 0.5 : 0.05; if (mx - mn < kecil) { const m = (mx + mn) / 2; mn = m - kecil / 2; mx = m + kecil / 2; }
  const y = (v) => 165 - ((v - mn) / (mx - mn)) * 155, x = (i) => (i + i0 - KZ.a) / Math.max(1, KZ.n - 1) * 300;
  const line = P.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' '), col = KV.up ? '#2fe36b' : '#ff4d5e';
  const grid = [0, 1, 2, 3, 4].map((i) => { const yy = 10 + i * 38.75; return '<line x1="0" x2="300" y1="' + yy + '" y2="' + yy + '" stroke="#1d2856" stroke-width="1" vector-effect="non-scaling-stroke"/>'; }).join('');
  $('curve').innerHTML = '<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".75"/><stop offset="1" stop-color="' + col + '" stop-opacity=".05"/></linearGradient></defs>' + grid +
    (mn <= 0 && mx >= 0 ? '<line x1="0" x2="300" y1="' + y(0) + '" y2="' + y(0) + '" stroke="#8d97bd" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>' : '') +
    '<polygon fill="url(#ga)" points="' + x(0).toFixed(1) + ',170 ' + line + ' ' + x(P.length - 1).toFixed(1) + ',170"/>' +
    '<polyline fill="none" stroke="' + col + '" stroke-width="2.5" points="' + line + '" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 4px ' + col + ')"/>';
  $('yax').innerHTML = [0, 1, 2, 3, 4].map((i) => '<span>' + (100 + mx - (mx - mn) * i / 4).toFixed(2) + '%</span>').join('');
}
zoomPasang($('curve'), $('kvZm'), KZ, { lebar: () => $('curve').getBoundingClientRect().width || 300, gambar: kurvaGambar });
window.addEventListener('resize', () => { if ($('grOv').classList.contains('on')) grGambar(); });

function renderDokter(d){
  const on = $('dkOn'), telat = !d || Date.now() - d.ts > 16 * 6e4;
  on.className = 'pdon' + (telat || d.status === 'PERLU DICEK' ? ' off' : ''); on.textContent = !d ? 'MENUNGGU' : d.status;
  $('dkInfo').textContent = !d ? 'Pemeriksaan pertama berjalan di siklus berikutnya.' : 'Diperiksa ' + tglS(d.ts) + ' · ' + (d.total || 0) + ' kesalahan sudah dibetulkan';
  if (!d) return;
  $('dkCek').innerHTML = (d.periksa || []).map((x) => '<div class="grow" style="--g:' + (x.ok ? 'var(--green)' : 'var(--gold)') + '"><span class="gi">' + (x.ok ? '✓' : '!') + '</span><div class="gb"><b>' + esc(x.nama) + '</b><small>' + esc(x.ket) + '</small></div><span class="gs">' + (x.ok ? 'BAIK' : 'CEK') + '</span></div>').join('');
  const H = d.riwayat || []; $('dkN').textContent = H.length;
  $('dkHist').innerHTML = H.length ? H.map((x) => '<div class="pdc" style="--b:' + (x.beres ? 'var(--green)' : 'var(--gold)') + '"><div class="r"><span>' + tglS(x.ts) + '</span><span class="bd">' + (x.beres ? 'BERES' : 'DILAPORKAN') + '</span></div><div class="r"><span style="color:#fff">' + esc(x.masalah) + '</span></div><div class="r"><span>→ ' + esc(x.tindakan) + '</span></div></div>').join('') : '<div class="empty">Belum ada kesalahan yang ditemukan.</div>';
}
$('dkGo').onclick = async (ev) => { const b = ev.currentTarget; b.disabled = true; b.textContent = 'Memeriksa…'; try { const j = await post('/api/dokter'); if (j && j.dokter) renderDokter(j.dokter); } catch (e) { alert('Gagal memeriksa: ' + e.message); } b.disabled = false; b.textContent = 'Periksa sekarang'; };

// ===== Beli cicil HOLD kripto =====
function hcSisa(p){ const S = (p.plan && p.plan.S) || []; return S.map((v, k) => ({ tag: 'S' + (k + 1), v })).filter((x) => x.tag !== 'S1' && !p.buys.some((b) => b.tag === x.tag)); }
function hcTombol(p){
  const aktif = !p.sells.length && p.plan.porsi && !p.plan.sekali && hcSisa(p).some((x) => p.plan.porsi[x.tag] > 0);
  return '<button class="htBtn" data-id="' + p.id + '" data-koin="' + esc(sym(p.pair)) + '" data-kini="' + p.bid + '" data-avg="' + p.avg + '" data-modal="' + p.cost + '" style="border-color:#2fe36b;color:#fff">➕ Cicil beli</button>' +
    (aktif ? '<button class="hcBtn" data-id="' + p.id + '" data-batal="1" data-koin="' + esc(sym(p.pair)) + '" style="border-color:var(--mute);color:#c5cbe6">✕ Batal cicil otomatis</button>' : '');
}
function hcRiwayat(p){
  const c = p.buys.filter((b) => /^C\\d+$/.test(b.tag));
  if (!c.length) return '';
  return '<span>cicilan</span><span>' + c.map((b) => '<b>' + tglS(b.ts) + '</b> ' + idr(b.cost) + ' @ ' + price(b.price)).join('<br>') + '</span>';
}
document.addEventListener('click', async (ev) => {
  const btn = ev.target.closest ? ev.target.closest('.htBtn') : null; if (!btn) return;
  const koin = btn.dataset.koin;
  const nom = prompt('Cicil beli ' + koin + ', dibeli SEKARANG\\nHarga kini ' + price(+btn.dataset.kini) + ' · rata-rata ' + price(+btn.dataset.avg) + ' · modal ' + idr(+btn.dataset.modal) + '\\n\\nIsi jumlah Rp yang mau ditambahkan:', '');
  if (nom == null || !nom.trim()) return;
  if (!confirm('Tambah beli ' + koin + ' Rp' + nom.trim() + ' sekarang di sekitar ' + price(+btn.dataset.kini) + '?')) return;
  const k = getKey(); if (!k) return;
  const teks = btn.textContent; btn.disabled = true; btn.textContent = 'Membeli…';
  try {
    const r = await fetch('/api/hold/tambah?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({id: +btn.dataset.id, nominal: nom.trim()})});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
    if (!r.ok || !j.ok) { alert(j.error || 'gagal membeli'); btn.disabled = false; btn.textContent = teks; return; }
    alert('Cicilan ke-' + j.ke + ' ' + j.pair + ': ' + idr(j.nominal) + ' @ ' + price(j.harga) + '.\\nModal kini ' + idr(j.modal) + ' · rata-rata ' + price(j.avg) + '.\\nRobot tetap tidak menjual.');
    load();
  } catch (e) { alert('gagal: ' + e.message); btn.disabled = false; btn.textContent = teks; }
});
document.addEventListener('click', async (ev) => {
  const btn = ev.target.closest ? ev.target.closest('.hcBtn') : null; if (!btn) return;
  const koin = btn.dataset.koin, batal = !!btn.dataset.batal;
  let body;
  if (batal) { if (!confirm('Batalkan cicilan ' + koin + ' yang belum terbeli?')) return; body = {id: +btn.dataset.id, batal: true}; }
  else {
    const nom = prompt('Beli cicil ' + koin + '\\nTangga: ' + btn.dataset.lv + '\\n\\nIsi total nominal cicilan (Rp). Dibagi ke tangga di atas dan dibeli otomatis saat harga turun ke sana. Robot tetap tidak menjual.', '');
    if (nom == null || !nom.trim()) return; body = {id: +btn.dataset.id, nominal: nom.trim()};
  }
  const k = getKey(); if (!k) return;
  const teks = btn.textContent; btn.disabled = true; btn.textContent = 'Menyimpan…';
  try {
    const r = await fetch('/api/hold/cicil?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
    if (!r.ok || !j.ok) { alert(j.error || 'gagal'); btn.disabled = false; btn.textContent = teks; return; }
    alert(j.batal ? 'Cicilan ' + j.pair + ' dibatalkan.' : 'Cicilan ' + j.pair + ' aktif:\\n' + Object.keys(j.porsi).map((t) => t + ' ' + price(j.level[t]) + ' → ' + idr(j.porsi[t])).join('\\n') + '\\nDibeli otomatis saat harga turun ke support itu.');
    load();
  } catch (e) { alert('gagal: ' + e.message); btn.disabled = false; btn.textContent = teks; }
});

// ===== Sinyal kombinasi KDJ + BOLL + RSI + MACD =====
var KB_WARNA = {'KUAT BELI': '#2fe36b', BELI: '#8fe36b', TAHAN: '#ffd23f', JUAL: '#ff9a5a', 'KUAT JUAL': '#ff4d6d'};
function kbNilai(v){ return '<em class="' + (v > 0 ? 'kbp' : v < 0 ? 'kbn' : 'kb0') + '">' + (v > 0 ? '+' : '') + v + '</em>'; }
function kbGambar(k, kali){
  const el = $('grKb');
  if (!k) { el.style.display = 'none'; return; }
  const MX = k.maks || 8, w = KB_WARNA[k.label] || '#fff', posisi = (k.skor + MX) / (2 * MX) * 100, tf = {'15m': '15 menit', '1J': '1 jam', '4J': '4 jam', '1H': '1 hari'}[GR.tf] || GR.tf;
  const hp2 = (v) => GR.usd ? '$' + (+v).toLocaleString('en-US', {maximumFractionDigits: 2}) : grRp(v * (kali || 1));
  el.style.display = ''; el.style.borderColor = w;
  el.innerHTML = '<div class="kbh"><div><small style="color:var(--mute)">🧭 Sinyal kombinasi · candle ' + tf + '</small><div class="kbl" style="color:' + w + '">' + k.label + ' <span style="font-size:14px;color:#fff">(' + (k.skor > 0 ? '+' : '') + k.skor + ')</span></div></div>' +
    (k.jenuh ? '<span class="kbj" style="' + (/JUAL/.test(k.jenuh) ? 'background:#38e1ff;color:#001a20' : '') + '">' + k.jenuh + ' · ' + k.jenuhOleh.join('+') + '</span>' : '') + '</div>' +
    '<div class="kbbar"><i style="left:calc(' + posisi.toFixed(1) + '% - 2px)"></i></div><div class="kbsc"><span>-' + MX + ' kuat jual</span><span>tahan</span><span>kuat beli +' + MX + '</span></div>' +
    '<div style="font-size:12.5px;margin:6px 0 2px">Tren besar (' + (k.ema ? k.ema.nmS + '/' + k.ema.nmL : 'EMA50') + '): <b style="color:' + (k.tren === 'NAIK' ? '#2fe36b' : k.tren === 'TURUN' ? '#ff6b8a' : '#ffd23f') + '">' + k.tren + '</b></div>' +
    (k.catatan ? '<div style="font-size:12px;color:#ffd23f;margin:2px 0 4px">⚠️ ' + esc(k.catatan) + '</div>' : '') +
    '<div class="kbr"><b>KDJ</b><span>K ' + k.kdj.k.toFixed(0) + ' · D ' + k.kdj.d.toFixed(0) + ' · J ' + k.kdj.j.toFixed(0) + '<br><small style="color:var(--mute)">' + esc(k.kdj.t) + '</small></span>' + kbNilai(k.kdj.s) + '</div>' +
    '<div class="kbr"><b>BOLL</b><span>posisi ' + k.boll.pb.toFixed(0) + '% band · lebar ' + k.boll.lebar.toFixed(1).replace('.', ',') + '%<br><small style="color:var(--mute)">' + esc(k.boll.t) + '</small></span>' + kbNilai(k.boll.s) + '</div>' +
    '<div class="kbr"><b>RSI</b><span>RSI 14: ' + k.rsi.v.toFixed(1).replace('.', ',') + '<br><small style="color:var(--mute)">' + esc(k.rsi.t) + '</small></span>' + kbNilai(k.rsi.s) + '</div>' +
    '<div class="kbr"><b>MACD</b><span>histogram ' + (k.macd.hist >= 0 ? 'positif' : 'negatif') + '<br><small style="color:var(--mute)">' + esc(k.macd.t) + '</small></span>' + kbNilai(k.macd.s) + '</div>' +
    (k.ema ? '<div class="kbr"><b>EMA</b><span>' + (k.ema.cross ? '<b style="color:' + (k.ema.cross > 0 ? '#ffd23f">⭐ GOLDEN CROSS' : '#ff4d6d">💀 DEATH CROSS') + '</b>' : k.ema.nmS + ' ' + hp2(k.ema.pendek) + ' · ' + k.ema.nmL + ' ' + hp2(k.ema.panjang)) + '<br><small style="color:var(--mute)">' + esc(k.ema.t) + '</small></span>' + kbNilai(k.ema.s) + '</div>' : '') +
    (k.fib ? '<div class="kbr"><b>FIB</b><span>ayunan ' + (k.fib.naik ? 'naik' : 'turun') + ' · 38,2% ' + hp2(k.fib.lv[2][1]) + ' · 61,8% ' + hp2(k.fib.lv[4][1]) + '<br><small style="color:var(--mute)">' + esc(k.fib.t) + '</small></span>' + kbNilai(k.fib.s) + '</div>' : '') +
    '<div class="note" style="margin-top:8px">Skor = KDJ, BOLL, RSI, MACD, EMA (masing-masing -2..+2) + Fibonacci (-1..+1), rentang -11..+11. ≥ +6 KUAT BELI · +3..+5 BELI · -2..+2 TAHAN · -5..-3 JUAL · ≤ -6 KUAT JUAL. KUAT BELI / KUAT JUAL tidak diberikan bila melawan tren besar EMA50/200. Golden cross = EMA50 memotong EMA200 ke atas, death cross = ke bawah. Jenuh dicek dari RSI (70/30), KDJ (K 80/20, J 100/0), dan band BOLL; area jenuh baru dihitung kuat kalau arahnya sudah berbalik. Hanya alat bantu, bukan kepastian.</div>';
}
var KL = { pasar: 'KRIPTO', data: {}, muat: false };
async function klMuat(paksa){
  const ps = KL.pasar, el = $('klIsi');
  document.querySelectorAll('#klSeg button').forEach((b) => b.classList.toggle('on', b.dataset.p === ps));
  const ada = KL.data[ps];
  if (ada && !paksa && Date.now() - ada.dimuat < 10 * 6e4) { klGambar(); return; }
  el.innerHTML = '<div class="empty">Menghitung KDJ + BOLL + RSI + MACD ' + (ps === 'KRIPTO' ? 'koin' : 'saham') + '…</div>';
  const gabung = { ok: true, pasar: ps, d: [], gagal: [], n: 0, ts: Date.now(), dimuat: Date.now(), proses: true };
  try {
    for (let b = 0, jml = 1; b < jml; b++) {
      const j = await (await fetch('/api/kombinasi?pasar=' + ps + '&b=' + b + (paksa ? '&t=' + Math.floor(Date.now() / 6e4) : ''))).json();
      if (!j.ok) throw new Error(j.error || 'gagal');
      jml = j.jml || 1; gabung.tf = j.tf; gabung.d = gabung.d.concat(j.d).sort((a, c) => c.skor - a.skor); gabung.gagal = gabung.gagal.concat(j.gagal || []); gabung.n = gabung.d.length; gabung.ts = Math.min(gabung.ts, j.ts);
      gabung.proses = b < jml - 1; KL.data[ps] = gabung; if (KL.pasar === ps) klGambar();
    }
  } catch (e) { if (!gabung.d.length) { el.innerHTML = '<div class="empty">Gagal memuat laporan: ' + esc(e.message) + '</div>'; return; } }
  gabung.proses = false; if (KL.pasar === ps) klGambar();
}
function klGambar(){
  const j = KL.data[KL.pasar]; if (!j) return;
  const tf = {'4J': 'candle 4 jam', '1H': 'candle harian', '1J': 'candle 1 jam', '15m': 'candle 15 menit'}[j.tf] || j.tf;
  const hp2 = (x) => x.usd ? '$' + (+x.harga).toLocaleString('en-US', {maximumFractionDigits: 2}) : grRp(x.harga);
  const row = (x) => '<div class="klr gklik" data-gk="' + esc(x.kode) + '" data-gp="' + KL.pasar + '"><span><b>' + esc(x.kode) + '</b> <small>' + hp2(x) + '</small>' + (x.jenuh ? '<br><small style="color:' + (/JUAL/.test(x.jenuh) ? '#38e1ff' : '#ffd23f') + '">' + x.jenuh + '</small>' : '') + '<br><small>tren ' + x.tren.toLowerCase() + '</small>' + (x.cross ? ' <small style="color:' + (x.cross > 0 ? '#ffd23f">⭐ golden cross' : '#ff4d6d">💀 death cross') + '</small>' : '') + '</span><span style="color:' + (KB_WARNA[x.label] || '#fff') + ';font-weight:800;font-size:12px">' + x.label + '</span><span><small>RSI</small> ' + Math.round(x.rsi) + '</span><b style="text-align:right;color:' + (KB_WARNA[x.label] || '#fff') + '">' + (x.skor > 0 ? '+' : '') + x.skor + '</b></div>';
  const grup = [
    ['🟢 KUAT BELI', (x) => x.label === 'KUAT BELI', '#2fe36b'],
    ['🔴 KUAT JUAL', (x) => x.label === 'KUAT JUAL', '#ff4d6d'],
    ['🟡 JENUH BELI (rawan turun)', (x) => /JENUH BELI/.test(x.jenuh), '#ffd23f'],
    ['🔵 JENUH JUAL (rawan pantul naik)', (x) => /JENUH JUAL/.test(x.jenuh), '#38e1ff'],
    ['BELI', (x) => x.label === 'BELI' && !x.jenuh, '#8fe36b'],
    ['JUAL', (x) => x.label === 'JUAL' && !x.jenuh, '#ff9a5a']
  ];
  const hit = (f) => j.d.filter(f).length;
  let html = '<div class="kpis" style="grid-template-columns:repeat(4,1fr);margin:6px 0 4px">' +
    [['Kuat beli', hit(grup[0][1]), '#2fe36b'], ['Kuat jual', hit(grup[1][1]), '#ff4d6d'], ['Jenuh beli', hit(grup[2][1]), '#ffd23f'], ['Jenuh jual', hit(grup[3][1]), '#38e1ff']].map(([t, v, w]) => '<div style="text-align:center;padding:8px 4px;border:1.5px solid ' + w + '55;border-radius:12px"><b style="font-size:20px;color:' + w + '">' + v + '</b><br><small style="color:var(--mute);font-size:11px">' + t + '</small></div>').join('') + '</div>';
  for (const [judul, f, w] of grup) { const x = j.d.filter(f); if (x.length) html += '<div class="klg" style="color:' + w + '">' + judul + ' (' + x.length + ')</div>' + x.map(row).join(''); }
  const tahan = j.d.filter((x) => x.label === 'TAHAN' && !x.jenuh);
  if (tahan.length) html += '<div class="klg" style="color:#ffd23f">TAHAN (' + tahan.length + ')</div><div class="note">' + tahan.map((x) => esc(x.kode)).join(' · ') + '</div>';
  $('klIsi').innerHTML = html + (j.proses ? '<div class="empty">Menghitung koin berikutnya…</div>' : '') + '<div class="note" style="margin-top:8px">' + (j.gagal && j.gagal.length && !j.proses ? 'Belum ada data: ' + j.gagal.map(esc).join(', ') + '. ' : '') + j.n + ' ' + (KL.pasar === 'KRIPTO' ? 'koin (termasuk koin HOLD Anda)' : 'saham') + ' · ' + tf + ' · dihitung ' + new Date(j.ts).toLocaleTimeString('id-ID', {hour: '2-digit', minute: '2-digit'}) + '. Ketuk untuk melihat grafik dan rincian KDJ, BOLL, RSI, MACD.</div>';
}
document.querySelectorAll('#klSeg button').forEach((b) => b.onclick = () => { KL.pasar = b.dataset.p; klMuat(); });
$('klRefresh').onclick = () => klMuat(true);
setTimeout(() => klMuat(), 2500);

// ketuk kartu di Semua Transaksi -> buka grafik (tombol di dalam kartu tetap berfungsi sendiri)
document.addEventListener('click', (ev) => {
  if (!ev.target.closest || ev.target.closest('button, a, input, select')) return;
  const row = ev.target.closest('.txGr'); if (!row) return;
  const pr = String(row.dataset.pair || ''), i = pr.indexOf(':');
  if (i > 0) grBuka(pr.slice(i + 1), pr.slice(0, i)); else grBuka(pr.replace(/_idr$/, '').toUpperCase(), 'KRIPTO');
});

// ===== Jumlah koin / lembar yang dibeli, per harga beli =====
function txQ(q, pr){
  const i = String(pr).indexOf(':'), ps = i > 0 ? String(pr).slice(0, i) : 'KRIPTO';
  if (ps === 'ID') return (q / 100).toLocaleString('id-ID', {maximumFractionDigits: 2}) + ' lot (' + Math.round(q).toLocaleString('id-ID') + ' lembar)';
  if (ps === 'US') return q.toLocaleString('id-ID', {maximumFractionDigits: 4}) + ' lembar';
  const d = q >= 1000 ? 0 : q >= 1 ? 4 : 8;
  return q.toLocaleString('id-ID', {maximumFractionDigits: d}) + ' ' + sym(pr);
}
function txJumlah(x){
  const rb = (x.rb || []).filter((b) => b[1] > 0);
  if (!rb.length) return '';
  const tot = rb.reduce((a, b) => a + b[1], 0);
  let h = '<div class="m">jumlah dibeli <b style="color:#fff">' + txQ(tot, x.pair) + '</b>' + (x.open && x.qty > 0 && Math.abs(x.qty - tot) / tot > 0.001 ? ' · dipegang kini <b style="color:#fff">' + txQ(x.qty, x.pair) + '</b>' : '') + '</div>';
  if (rb.length > 1) h += '<div class="m" style="padding-left:10px;border-left:2px solid #22306a;margin-top:4px">' + rb.map((b, k) => (k + 1) + '. ' + txQ(b[1], x.pair) + ' @ ' + hp(b[0], x.pair) + (b[2] ? ' <small style="color:var(--mute)">' + tglS(b[2]) + '</small>' : '')).join('<br>') + '</div>';
  return h;
}

// lapisan grafik yang bisa dinyalakan/dimatikan (diingat di HP ini)
var GL = { bb: true, ema: true, fib: true, sr: true };
try { Object.assign(GL, JSON.parse(localStorage.getItem('gr_lapis') || '{}')); } catch (e) {}
function glTombol(){ document.querySelectorAll('#grLy button').forEach((b) => b.classList.toggle('on', !!GL[b.dataset.l])); }
document.querySelectorAll('#grLy button').forEach((b) => b.onclick = () => { GL[b.dataset.l] = !GL[b.dataset.l]; try { localStorage.setItem('gr_lapis', JSON.stringify(GL)); } catch (e) {} glTombol(); grGambar(); });
glTombol();

// ===== Analisa 1 minggu · 2 minggu · 1 bulan (panel di setiap grafik) =====
var AN = { kode: '', d: null, h: 0 };
async function anMuat(kode, pasar){
  if (AN.d && AN.kode === kode && AN.pasar === pasar && Date.now() - AN.d.dimuat < 15 * 6e4) { anGambar(); return; }
  AN.kode = kode; AN.pasar = pasar; AN.d = null;
  const el = $('grAn'); el.style.display = ''; el.innerHTML = '<small style="color:var(--mute)">🔭 Menyusun analisa 1 minggu · 2 minggu · 1 bulan…</small>';
  try {
    const j = await (await fetch('/api/analisa?kode=' + encodeURIComponent(kode) + '&pasar=' + pasar)).json();
    if (AN.kode !== kode) return;
    if (!j.ok) { el.innerHTML = '<small style="color:var(--mute)">🔭 ' + esc(j.error || 'analisa belum tersedia') + '</small>'; return; }
    j.dimuat = Date.now(); AN.d = j; anGambar();
  } catch (e) { if (AN.kode === kode) el.innerHTML = '<small style="color:var(--mute)">🔭 Gagal memuat analisa: ' + esc(e.message) + '</small>'; }
}
function anH(v){ const j = AN.d; if (v == null || !isFinite(v)) return '–'; if (j.pasar === 'US') return '$' + (+v).toLocaleString('en-US', {maximumFractionDigits: v >= 100 ? 0 : 2}) + (j.kurs ? ' <small style="color:var(--mute)">≈' + grSk(v * j.kurs) + '</small>' : ''); return grRp(j.pasar === 'KRIPTO' ? v * (j.kurs || 1) : v); }
function anPct(v){ const j = AN.d; return pct(v / j.harga - 1, 1); }
function anGambar(){
  const j = AN.d, el = $('grAn'); if (!j) return;
  const z = j.hz[AN.h], W = {NAIK: '#2fe36b', TURUN: '#ff6b8a', DATAR: '#ffd23f'}, w = W[z.arah];
  const tl = {NAIK: 'condong NAIK', TURUN: 'condong TURUN', DATAR: 'cenderung MENDATAR / menunggu arah'}[z.arah];
  const lv = (x) => x ? '<b>' + anH(x.v) + ' <small style="color:var(--mute)">' + anPct(x.v) + '</small></b><small style="color:var(--mute)">' + esc(x.nm) + '</small>' : '<b>–</b>';
  el.style.display = ''; el.style.borderColor = w;
  el.innerHTML = omKotak(j.omega) + '<div class="kbh"><div><small style="color:var(--mute)">🔭 Analisa ' + esc(j.kode) + ' · dari sekarang</small><div class="kbl" style="color:' + w + ';font-size:18px">' + z.judul + ': ' + tl + '</div></div></div>' +
    '<div class="anh">' + j.hz.map((x, i) => '<button data-h="' + i + '" class="' + (i === AN.h ? 'on' : '') + '">' + x.judul + '</button>').join('') + '</div>' +
    '<div style="font-size:12.5px">Rentang wajar ' + z.hari + ' hari ' + (j.pasar === 'KRIPTO' ? '' : 'bursa ') + '(±1 simpangan, ~68%): <b>' + anH(z.rentang[0]) + ' – ' + anH(z.rentang[1]) + '</b><br><small style="color:var(--mute)">Harga kini ' + anH(j.harga) + ' · gerak harian rata-rata ±' + String(j.volHarian).replace('.', ',') + '% · dasar: ' + esc(z.dasar) + '</small></div>' +
    (z.naik ? '<div class="ans" style="background:rgba(47,227,107,.08);border:1px solid rgba(47,227,107,.35)">🟢 <b>Skenario naik</b>: ' + esc(z.naik.syarat) + (z.naik.pemicu ? ' (' + anH(z.naik.pemicu) + ')' : '') + ' → target <b>' + anH(z.naik.target.v) + '</b> <small style="color:var(--mute)">' + anPct(z.naik.target.v) + ' · ' + esc(z.naik.target.nm) + '</small></div>' : '') +
    (z.turun ? '<div class="ans" style="background:rgba(255,77,109,.08);border:1px solid rgba(255,77,109,.35)">🔴 <b>Skenario turun</b>: ' + esc(z.turun.syarat) + (z.turun.pemicu ? ' (' + anH(z.turun.pemicu) + ')' : '') + ' → target <b>' + anH(z.turun.target.v) + '</b> <small style="color:var(--mute)">' + anPct(z.turun.target.v) + ' · ' + esc(z.turun.target.nm) + '</small></div>' : '') +
    '<div class="anl"><div style="grid-column:1/-1;background:none;padding:0;color:var(--mute)">Level penting (gabungan EMA, Bollinger, Fibonacci, puncak/dasar)</div>' +
    [0, 1, 2].map((i) => '<div style="border-left:3px solid #ff6b8a">R' + (i + 1) + ' ' + lv(j.R[i]) + '</div><div style="border-left:3px solid #2fe36b">S' + (i + 1) + ' ' + lv(j.S[i]) + '</div>').join('') + '</div>' +
    '<div class="note" style="margin-top:8px">Harian: ' + j.harian.label + ' (skor ' + j.harian.skor + ', tren ' + j.harian.tren.toLowerCase() + (j.harian.jenuh ? ', ' + j.harian.jenuh.toLowerCase() : '') + ')' + (j.empatJam ? ' · 4 jam: ' + j.empatJam.label + ' (skor ' + j.empatJam.skor + ')' : '') +
    (j.ubah7 != null ? ' · 7 hari ' + pct(j.ubah7, 1) : '') + (j.ubah30 != null ? ' · 30 hari ' + pct(j.ubah30, 1) : '') + '. Analisa teknikal otomatis dari pola harga, bukan kepastian; berita besar bisa membatalkannya. Bukan saran investasi.</div>';
}
document.addEventListener('click', (ev) => { const b = ev.target.closest ? ev.target.closest('#grAn .anh button') : null; if (!b) return; AN.h = +b.dataset.h; anGambar(); });

// ===== Blockchain (baca saja) =====
var CH = { d: null };
async function chMuat(segar){
  try {
    const j = await (await fetch('/api/chain' + (segar ? '?segar=' + Date.now() : ''))).json();
    if (!j.ok) throw new Error(j.error || 'gagal');
    CH.d = j; chGambar();
  } catch (e) { $('chIsi').innerHTML = '<div class="empty">Gagal memuat blockchain: ' + esc(e.message) + '</div>'; }
}
function chGambar(){
  const j = CH.d; if (!j) return;
  const b = j.btc || {}, e = j.eth || {}, f = b.fee || {}, rp = (usd) => j.kurs && usd ? grSk(usd * j.kurs) : '–';
  const kotak = (t, v, k) => '<div style="padding:8px;border:1.5px solid #22306a;border-radius:12px;background:#0a1026"><small style="color:var(--mute)">' + t + '</small><br><b style="font-size:15px">' + v + '</b>' + (k ? '<br><small style="color:var(--mute)">' + k + '</small>' : '') + '</div>';
  const sibuk = f.fastestFee == null ? '' : f.fastestFee >= 50 ? 'sangat ramai' : f.fastestFee >= 15 ? 'ramai' : f.fastestFee >= 5 ? 'normal' : 'sepi';
  let h = '<div class="sh">₿ Jaringan Bitcoin</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">' +
    kotak('Blok terakhir', b.blok ? '#' + b.blok.toLocaleString('id-ID') : '–', 'harga BTC ' + (b.harga ? '$' + b.harga.toLocaleString('en-US', {maximumFractionDigits: 0}) : '–')) +
    kotak('Biaya kirim (cepat)', f.fastestFee != null ? f.fastestFee + ' sat/vB' : '–', f.hourFee != null ? '1 jam: ' + f.hourFee + ' · hemat: ' + f.economyFee + ' · ' + sibuk : '') +
    kotak('Antrean (mempool)', b.mempool ? b.mempool.n.toLocaleString('id-ID') + ' tx' : '–', b.mempool ? b.mempool.vMB + ' vMB menunggu' : '') +
    kotak('Penyesuaian difficulty', b.diff ? (b.diff.ubah > 0 ? '+' : '') + String(b.diff.ubah).replace('.', ',') + '%' : '–', b.diff ? b.diff.sisa + ' blok lagi (' + String(b.diff.progres).replace('.', ',') + '%)' : '') + '</div>';
  h += '<div class="sh" style="margin-top:10px">Ξ Jaringan Ethereum</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">' +
    kotak('Blok terakhir', e.blok ? '#' + e.blok.toLocaleString('id-ID') : '–', 'harga ETH ' + (e.harga ? '$' + e.harga.toLocaleString('en-US', {maximumFractionDigits: 0}) : '–')) +
    kotak('Gas', e.gasGwei != null ? String(e.gasGwei).replace('.', ',') + ' gwei' : '–', e.gasGwei != null && e.harga ? 'kirim ETH ≈ Rp' + rp(21000 * e.gasGwei * 1e-9 * e.harga) : '') + '</div>';
  h += '<div class="sh" style="margin-top:10px">🐋 Transaksi paus BTC 24 jam terakhir (≥ 50 BTC per transaksi)</div>';
  h += j.paus && j.paus.length ? j.paus.map((t) => '<div class="srow" style="grid-template-columns:minmax(0,1fr) auto"><span><b>' + t.btc.toLocaleString('id-ID', {maximumFractionDigits: 2}) + ' BTC</b> <small style="color:var(--mute)">≈ ' + (b.harga ? 'Rp' + rp(t.btc * b.harga) : '') + (t.blok ? ' · blok #' + t.blok.toLocaleString('id-ID') : '') + '</small><br><a href="https://mempool.space/tx/' + t.hash + '" target="_blank" rel="noopener" style="color:#38e1ff;font-size:11.5px">' + t.hash.slice(0, 10) + '…' + t.hash.slice(-6) + ' ↗</a></span><small style="color:var(--mute)">' + (t.ts ? tglS(t.ts) : '') + '</small></div>').join('')
    : '<div class="empty">Belum tercatat transaksi ≥ 50 BTC' + (j.pausDicek ? ' (blok terakhir berisi ' + j.pausDicek.toLocaleString('id-ID') + ' transaksi)' : '') + '. Dicatat setiap ada blok baru (±10 menit).</div>';
  h += '<div class="note" style="margin-top:6px">Transaksi besar bisa berarti paus memindahkan BTC ke bursa (sering tanda mau jual) atau sekadar dompet internal bursa. Dilihat bersama sinyal lain, bukan sendirian.</div>';
  h += '<div class="sh" style="margin-top:10px">🐋 Transaksi paus ETH 24 jam (≥ 500 ETH, sampel 4 blok tiap 15 menit)</div>';
  h += j.pausEth && j.pausEth.length ? j.pausEth.map((t) => '<div class="srow" style="grid-template-columns:minmax(0,1fr) auto"><span><b>' + t.eth.toLocaleString('id-ID', {maximumFractionDigits: 1}) + ' ETH</b> <small style="color:var(--mute)">' + (e.harga ? '≈ $' + Math.round(t.eth * e.harga).toLocaleString('en-US') : '') + ' · blok #' + t.blok.toLocaleString('id-ID') + '</small><br><a href="https://etherscan.io/tx/' + t.hash + '" target="_blank" rel="noopener" style="color:#38e1ff;font-size:11.5px">' + t.hash.slice(0, 10) + '…' + t.hash.slice(-6) + ' ↗</a></span><small style="color:var(--mute)">' + tglS(t.ts) + '</small></div>').join('')
    : '<div class="empty">Belum tercatat transfer ≥ 500 ETH' + (j.pausEthCek ? ' (' + j.pausEthCek.toLocaleString('id-ID') + ' blok sudah dicek)' : '') + '. Diperiksa tiap 15 menit.</div>';
  $('chIsi').innerHTML = h;
  const dp = j.dompet || [];
  $('chDompet').innerHTML = dp.length ? dp.map((d) => '<div class="srow" style="grid-template-columns:minmax(0,1fr) auto auto;align-items:center"><span><b>' + esc(d.nama) + '</b> <small style="color:var(--mute)">' + (d.jenis || '') + '</small><br><small style="color:var(--mute)">' + esc(d.alamat.slice(0, 10) + '…' + d.alamat.slice(-6)) + (d.tx != null ? ' · ' + d.tx + ' tx' : '') + '</small></span>' +
    (d.error ? '<small class="down">' + esc(d.error) + '</small>' : '<span style="text-align:right"><b>' + d.saldo.toLocaleString('id-ID', {maximumFractionDigits: 8}) + ' ' + d.jenis + '</b>' + (d.nilai != null ? '<br><small style="color:var(--mute)">≈ Rp' + grSk(d.nilai) + '</small>' : '') + (d.pending ? '<br><small style="color:#ffd23f">pending ' + d.pending + '</small>' : '') + '</span>') +
    '<button class="chHapus" data-a="' + esc(d.alamat) + '" style="background:none;border:1px solid #22306a;color:#c5cbe6;border-radius:8px;padding:4px 8px;margin-left:6px">✕</button></div>').join('')
    : '<div class="empty">Belum ada dompet dipantau.</div>';
}
async function chKirim(body){
  const k = getKey(); if (!k) return null;
  const r = await fetch('/api/dompet?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
  if (!r.ok || !j.ok) { alert(j.error || 'gagal'); return null; }
  return j;
}
$('chTambah').onclick = async () => {
  const a = $('chAlamat').value.trim(); if (!a) { alert('Isi alamat publik dompet BTC atau ETH.'); return; }
  if (a.split(/\s+/).length >= 6) { alert('Itu terlihat seperti seed phrase. JANGAN dimasukkan ke mana pun! Yang dibutuhkan hanya alamat publik (bc1… atau 0x…).'); $('chAlamat').value = ''; return; }
  const btn = $('chTambah'); btn.disabled = true; btn.textContent = 'Memeriksa alamat…';
  const j = await chKirim({alamat: a, nama: $('chNama').value.trim()});
  btn.disabled = false; btn.textContent = 'Pantau dompet ini';
  if (j) { $('chAlamat').value = ''; $('chNama').value = ''; chMuat(true); }
};
document.addEventListener('click', async (ev) => { const b = ev.target.closest ? ev.target.closest('.chHapus') : null; if (!b) return; if (!confirm('Berhenti memantau dompet ini?')) return; if (await chKirim({alamat: b.dataset.a, hapus: true})) chMuat(true); });
$('chRef').onclick = () => chMuat(true);
setTimeout(() => chMuat(), 3500);
setInterval(() => { if (!document.hidden) chMuat(); }, 3 * 6e4);

// ===== Versi aplikasi & apa yang baru =====
var APP_V = { v: '${APP_VERSI}', nama: '${APP_NAMA}', tgl: '${APP_TGL}', baru: ${JSON.stringify(APP_BARU)} };
(function(){
  const ov = document.createElement('div'); ov.className = 'txov'; ov.id = 'verOv'; ov.style.zIndex = 95; ov.style.background = '#050816';
  ov.innerHTML = '<div class="txhd"><b>🚀 Apa yang baru di ' + APP_V.v + '</b><button id="verX">✕ tutup</button></div><div class="txbody"><div class="note" style="margin:0 0 10px">' + APP_V.nama + ' ' + APP_V.v + ' · ' + APP_V.tgl + ' · CEO Hendra Perli · ROBOT AI</div>' +
    APP_V.baru.map(([ik, t]) => '<div style="display:grid;grid-template-columns:30px 1fr;gap:8px;padding:10px 0;border-bottom:1px solid #1d2856;font-size:14px;line-height:1.45"><span style="font-size:20px">' + ik + '</span><span>' + esc(t) + '</span></div>').join('') +
    '<div class="note" style="margin-top:10px">Semua masih uang virtual. Analisa & sinyal adalah alat bantu, bukan saran investasi.</div></div>';
  document.body.appendChild(ov);
  const buka = () => { ov.classList.add('on'); document.body.style.overflow = 'hidden'; }, tutup = () => { ov.classList.remove('on'); document.body.style.overflow = ''; };
  $('verBtn').onclick = buka; $('verX').onclick = tutup;
  // tampil sekali otomatis setelah pembaruan ke versi baru
  try { if (localStorage.getItem('app_versi_lihat') !== APP_V.v) { localStorage.setItem('app_versi_lihat', APP_V.v); setTimeout(buka, 1500); } } catch (e) {}
})();

// ===== Ω OMEGA: kotak keputusan + kartu Beranda + rapor akurasi =====
var OM_W = {'KUAT BELI': '#2fe36b', BELI: '#8fe36b', TAHAN: '#ffd23f', JUAL: '#ff9a5a', 'KUAT JUAL': '#ff4d6d'};
function omKotak(o){
  if (!o) return '';
  const w = OM_W[o.label] || '#fff', pos = Math.max(0, Math.min(100, (o.skor + 14) / 28 * 100));
  return '<div style="margin:0 0 12px;padding:12px;border-radius:14px;border:2px solid ' + w + ';background:linear-gradient(135deg,' + w + '1f,#0a1026)">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div><small style="color:var(--mute)">Ω Keputusan OMEGA</small><div style="font-size:24px;font-weight:900;color:' + w + '">' + o.label + ' <span style="font-size:15px;color:#fff">(' + (o.skor > 0 ? '+' : '') + String(o.skor).replace('.', ',') + ')</span></div></div>' +
    '<span style="font-size:12px;font-weight:800;padding:4px 9px;border-radius:9px;background:' + (o.yakin === 'TINGGI' ? '#2fe36b' : o.yakin === 'RENDAH' ? '#ff6b8a' : '#ffd23f') + ';color:#06110a">keyakinan ' + o.yakin.toLowerCase() + '</span></div>' +
    '<div class="kbbar" style="margin:10px 0 4px"><i style="left:calc(' + pos.toFixed(1) + '% - 2px)"></i></div>' +
    '<div style="font-size:12.5px;line-height:1.5">4 jam: <b>' + (o.lH || '–') + '</b> (' + o.sH + ') · harian: <b>' + (o.lD || '–') + '</b> (' + o.sD + ') · tren ' + String(o.tren || '–').toLowerCase() +
    (o.bagian && o.bagian.length ? '<br>' + o.bagian.map(([t, v]) => esc(t) + ' ' + (v > 0 ? '+' : '') + v).join(' · ') : '') + (o.jenuh ? '<br><span style="color:#ffd23f">' + o.jenuh.toLowerCase() + '</span>' : '') + '</div>' +
    omRezimDebat(o) +
    '<div class="note" style="margin-top:6px">Ω = 0,6×skor 4 jam + 0,6×skor harian + konteks (tren BTC, Fear & Greed). ≥ +6 KUAT BELI · +3 BELI · ≤ -3 JUAL · ≤ -6 KUAT JUAL.</div></div>';
}
var RZ_W = {BULL: '#2fe36b', BEAR: '#ff6b8a', SIDEWAYS: '#ffd23f', KRISIS: '#ff2d55'};
var RZ_I = {BULL: '🐂', BEAR: '🐻', SIDEWAYS: '↔️', KRISIS: '🚨'};
function rzChip(r){ return r ? '<span style="font-size:11.5px;font-weight:800;padding:2px 7px;border-radius:8px;border:1px solid ' + RZ_W[r] + ';color:' + RZ_W[r] + '">' + RZ_I[r] + ' ' + r + '</span>' : ''; }
function omRezimDebat(o){
  let h = '';
  if (o.rezim) h += '<div style="margin-top:8px;font-size:12.5px">Rezim pasar: ' + rzChip(o.rezim) + ' <small style="color:var(--mute)">' + esc(o.rezimT || '') + '</small></div>';
  if (o.catatan) h += '<div style="margin-top:6px;font-size:12.5px;color:#ffd23f">⚠️ ' + esc(o.catatan) + '</div>';
  const d = o.debat;
  if (d) {
    const kol = (judul, w, L, v) => '<div style="flex:1;min-width:0;padding:8px;border-radius:10px;background:' + w + '14;border:1px solid ' + w + '55"><b style="color:' + w + ';font-size:12.5px">' + judul + ' · ' + String(v).replace('.', ',') + '</b>' +
      (L.length ? L.map((x) => '<div style="font-size:11.5px;line-height:1.35;margin-top:4px">• ' + esc(x[0]) + '</div>').join('') : '<div style="font-size:11.5px;color:var(--mute);margin-top:4px">tidak ada argumen</div>') + '</div>';
    h += '<div style="margin-top:10px"><small style="color:var(--mute)">⚔️ Debat AI Bull vs AI Bear</small><div style="display:flex;gap:6px;margin-top:4px">' + kol('🐂 BULL', '#2fe36b', d.bull, d.vB) + kol('🐻 BEAR', '#ff6b8a', d.bear, d.vR) + '</div>' +
      '<div style="font-size:12.5px;margin-top:6px">⚖️ <b>' + esc(d.putusan) + '</b> → keputusan OMEGA: <b style="color:' + (OM_W[o.label] || '#fff') + '">' + o.label + '</b></div></div>';
  }
  return h;
}
// ===== ARBITRASE antar bursa (info) =====
function arGambar(a){
  const el = $('arIsi'); if (!el) return;
  if (!a || !a.d) { el.innerHTML = '<div class="empty">Belum ada data. Dihitung otomatis setiap siklus bot (5 menit).</div>'; return; }
  const usd = (x) => KURS ? '$' + (x / KURS).toLocaleString('en-US', {maximumSignificantDigits: 5}) : wprice(x);
  let h = '<div class="note" style="margin:0 0 6px">Dibandingkan ' + a.n + ' koin di ' + a.ex.join(', ') + ' · ' + tglS(a.ts) + '</div>';
  h += a.d.length ? a.d.map((x) => '<div class="srow" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><span><b>' + esc(x.kode) + '</b>' + (x.curiga ? ' <small style="color:#ff9a5a">⚠️ selisih tidak wajar</small>' : '') +
    '<br><small style="color:var(--mute)">beli ' + x.beli + ' ' + usd(x.hb) + ' → jual ' + x.jual + ' ' + usd(x.hj) + '</small></span><span style="text-align:right"><b style="color:' + (x.bersih > 0 ? '#2fe36b' : '#ffd23f') + '">' + pct(x.bersih) + '</b><br><small style="color:var(--mute)">kotor ' + pct(x.kotor) + '</small></span></div>').join('')
    : '<div class="empty">Tidak ada selisih harga ≥ 0,3% saat ini. Pasar sedang efisien.</div>';
  h += '<div class="note" style="margin-top:6px">Bersih = setelah biaya 0,1% beli + 0,1% jual. Belum termasuk biaya tarik & waktu transfer. Selisih besar sering karena harga satu bursa tertinggal, deposit/penarikan ditutup, atau token beda dengan nama sama. Hanya info, bot tidak melakukan arbitrase.</div>';
  el.innerHTML = h;
}
// ===== PORTOFOLIO: alokasi & eksposur dari semua robot =====
function ptRender(s){
  const el = $('ptIsi'); if (!el || !s) return;
  const P = txDipegang(s), eq = s.equity || 0;
  const kls = (p) => /^US(:|$)/.test(String(p.pair)) ? 'US' : /^ID(:|$)/.test(String(p.pair)) ? 'ID' : 'KRIPTO';
  const nm = (p) => String(p.pair).includes(':') ? String(p.pair).split(':')[1] : sym(p.pair);
  const K = {KRIPTO: 0, US: 0, ID: 0}, A = {};
  for (const p of P) { const v = Math.max(0, (p.cost || 0) + (p.pnl || 0)), k = kls(p); K[k] += v; const key = k + ':' + nm(p); A[key] = A[key] || {nm: nm(p), k, v: 0, c: 0, r: new Set()}; A[key].v += v; A[key].c += p.cost || 0; A[key].r.add(p.robot); }
  const tot = K.KRIPTO + K.US + K.ID, kas = Math.max(0, eq - tot), bag = (x) => eq > 0 ? x / eq : 0;
  const W = {KRIPTO: '#f7931a', US: '#38e1ff', ID: '#ff4d6d', KAS: '#5d6b9a'}, NM = {KRIPTO: 'Kripto', US: 'Saham AS', ID: 'Saham Indonesia', KAS: 'Kas'};
  const seg = [['KRIPTO', K.KRIPTO], ['US', K.US], ['ID', K.ID], ['KAS', kas]];
  let h = '<div style="display:flex;height:14px;border-radius:7px;overflow:hidden;margin:4px 0 8px">' + seg.map(([k, v]) => v > 0 ? '<i style="width:' + (bag(v) * 100).toFixed(2) + '%;background:' + W[k] + '"></i>' : '').join('') + '</div>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:12.5px">' + seg.map(([k, v]) => '<span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:' + W[k] + '"></i> ' + NM[k] + ' <b>' + (bag(v) * 100).toFixed(1).replace('.', ',') + '%</b><br><small style="color:var(--mute)">' + idr(v) + '</small></span>').join('') + '</div>';
  const L = Object.values(A).sort((a, b) => b.v - a.v);
  h += '<div class="sh" style="margin-top:10px">Aset terbesar (' + L.length + ' aset · eksposur ' + (bag(tot) * 100).toFixed(1).replace('.', ',') + '% modal)</div>';
  h += L.length ? L.slice(0, 8).map((x) => '<div class="srow" style="grid-template-columns:minmax(0,1fr) auto"><span><b>' + esc(x.nm) + '</b> <small style="color:' + W[x.k] + '">' + NM[x.k] + '</small><br><small style="color:var(--mute)">' + [...x.r].join(', ') + '</small></span><span style="text-align:right"><b>' + (bag(x.v) * 100).toFixed(1).replace('.', ',') + '%</b><br><small style="color:' + (x.v >= x.c ? '#2fe36b' : '#ff6b8a') + '">' + sidr(x.v - x.c) + '</small></span></div>').join('') : '<div class="empty">Belum ada posisi terbuka. Semua modal masih kas.</div>';
  const peringatan = [];
  for (const x of L) if (bag(x.v) > 0.15) peringatan.push(x.nm + ' sudah ' + (bag(x.v) * 100).toFixed(0) + '% modal (batas wajar 15%)');
  if (bag(K.KRIPTO) > 0.6) peringatan.push('Kripto ' + (bag(K.KRIPTO) * 100).toFixed(0) + '% modal, terlalu berat di satu pasar (batas 60%)');
  if (bag(tot) > 0.85) peringatan.push('Kas tinggal ' + (bag(kas) * 100).toFixed(0) + '%, sisakan cadangan untuk peluang & cicil');
  const rz = OM.d && OM.d.ctx && OM.d.ctx.btcRezim;
  if ((rz === 'BEAR' || rz === 'KRISIS') && bag(K.KRIPTO) > 0.4) peringatan.push('Rezim BTC ' + rz + ' sementara kripto ' + (bag(K.KRIPTO) * 100).toFixed(0) + '% modal, risiko turun bersama tinggi');
  h += '<div style="margin-top:8px;padding:8px;border-radius:10px;background:' + (peringatan.length ? '#ff9a5a1a' : '#2fe36b14') + ';font-size:12.5px;line-height:1.45">' + (peringatan.length ? peringatan.map((t) => '⚠️ ' + esc(t)).join('<br>') : '✅ Alokasi sehat: tidak ada aset di atas 15%, kripto di bawah 60%, kas masih cukup.') + '</div>';
  el.innerHTML = h;
}

var OM = { d: null, tab: 'KRIPTO' };
async function omMuat(){
  try { const j = await (await fetch('/api/omega')).json(); if (!j.ok) throw new Error(j.error || 'gagal'); OM.d = j; omGambar(); }
  catch (e) { $('omIsi').innerHTML = '<div class="empty">Gagal memuat OMEGA: ' + esc(e.message) + '</div>'; }
}
function omGambar(){
  const j = OM.d; if (!j) return;
  document.querySelectorAll('#omSeg button').forEach((b) => b.classList.toggle('on', b.dataset.p === OM.tab));
  const d = j.d.filter((x) => x.pasar === OM.tab);
  const hp3 = (x) => x.pasar === 'US' ? '$' + (+x.harga).toLocaleString('en-US', {maximumFractionDigits: 2}) : wprice(x.pasar === 'KRIPTO' ? x.harga * (x.kurs || 1) : x.harga);
  const row = (x) => '<div class="klr gklik" data-gk="' + esc(x.kode) + '" data-gp="' + x.pasar + '" style="grid-template-columns:minmax(0,1fr) 84px 56px"><span><b>' + esc(x.kode) + '</b> <small>' + hp3(x) + '</small><br><small>' + (x.rezim ? RZ_I[x.rezim] + ' ' + x.rezim.toLowerCase() + ' · ' : '') + '4j ' + x.sH + ' · harian ' + x.sD + ' · ' + x.yakin.toLowerCase() + (x.cross ? (x.cross > 0 ? ' · ⭐ golden cross' : ' · 💀 death cross') : '') + '</small></span><span style="font-weight:800;font-size:12px;color:' + (OM_W[x.label] || '#fff') + '">' + x.label + '</span><b style="text-align:right;color:' + (OM_W[x.label] || '#fff') + '">' + (x.skor > 0 ? '+' : '') + String(x.skor).replace('.', ',') + '</b></div>';
  let h = '';
  for (const lb of ['KUAT BELI', 'BELI', 'JUAL', 'KUAT JUAL']) { const x = d.filter((y) => y.label === lb); if (x.length) h += '<div class="klg" style="color:' + OM_W[lb] + '">' + lb + ' (' + x.length + ')</div>' + x.map(row).join(''); }
  const th = d.filter((y) => y.label === 'TAHAN');
  if (th.length) h += '<div class="klg" style="color:#ffd23f">TAHAN (' + th.length + ')</div><div class="note">' + th.map((x) => esc(x.kode)).join(' · ') + '</div>';
  if (!d.length) h = '<div class="empty">Belum ada hasil untuk pasar ini. OMEGA menghitung 6 kode tiap 15 menit bergiliran.</div>';
  // rapor akurasi
  const r = j.rapor || [], tot = r.reduce((a, x) => a + x.n, 0);
  const sel = (b, n, a) => n ? '<b>' + Math.round(b / n * 100) + '%</b><br><small style="color:var(--mute)">' + n + ' · rata ' + pct(a || 0, 1) + '</small>' : '<small style="color:var(--mute)">belum</small>';
  let rp = '<div class="sh" style="margin-top:12px">📊 Rapor akurasi OMEGA (' + tot + ' sinyal tercatat)</div>';
  rp += r.length ? '<div class="srow h" style="grid-template-columns:minmax(0,1fr) 70px 70px 70px"><span>sinyal</span><span>+1 hari</span><span>+7 hari</span><span>+30 hari</span></div>' +
    ['KUAT BELI', 'BELI', 'JUAL', 'KUAT JUAL'].map((lb) => { const x = r.find((y) => y.label === lb); if (!x) return ''; return '<div class="srow" style="grid-template-columns:minmax(0,1fr) 70px 70px 70px;align-items:center"><span style="color:' + OM_W[lb] + ';font-weight:800">' + lb + ' <small style="color:var(--mute)">(' + x.n + ')</small></span><span>' + sel(x.b1, x.n1, x.a1) + '</span><span>' + sel(x.b7, x.n7, x.a7) + '</span><span>' + sel(x.b30, x.n30, x.a30) + '</span></div>'; }).join('')
    : '<div class="empty">Belum ada sinyal tercatat. Rapor terisi setelah sinyal berumur 1 hari.</div>';
  rp += '<div class="note" style="margin-top:6px">Sinyal BELI dianggap benar bila harga naik > 1% setelah 1/7/30 hari; sinyal JUAL benar bila turun > 1%. Angka ini yang membuktikan OMEGA berguna atau tidak.</div>';
  const t = j.terbaru || [];
  if (t.length) rp += '<div class="sh" style="margin-top:10px">Sinyal terbaru</div>' + t.slice(0, 8).map((x) => '<div class="srow" style="grid-template-columns:minmax(0,1fr) auto"><span><b style="color:' + (OM_W[x.label] || '#fff') + '">' + x.label + '</b> ' + esc(x.kode) + ' <small style="color:var(--mute)">' + tglS(x.ts) + '</small></span><small>' + (x.r1 != null ? '1h ' + pct(x.r1, 1) : 'menunggu') + (x.r7 != null ? ' · 7h ' + pct(x.r7, 1) : '') + (x.r30 != null ? ' · 30h ' + pct(x.r30, 1) : '') + '</small></div>').join('');
  const c = j.ctx || {};
  arGambar(j.arb); if (S) ptRender(S);
  $('omIsi').innerHTML = (c.btcRezim ? '<div style="margin:0 0 6px;font-size:13px">Rezim pasar kripto (BTC): ' + rzChip(c.btcRezim) + ' <small style="color:var(--mute)">' + esc(c.btcRezimT || '') + '</small></div>' : '') + '<div class="note" style="margin:0 0 6px">Konteks: BTC harian ' + (c.btcTren ? c.btcTren.toLowerCase() : '–') + ' · Fear & Greed ' + (c.fng != null ? c.fng : '–') + (j.run ? ' · dihitung ' + tglS(j.run) : '') + '</div>' + h + rp;
}
document.querySelectorAll('#omSeg button').forEach((b) => b.onclick = () => { OM.tab = b.dataset.p; omGambar(); });
$('omRef').onclick = () => omMuat();
setTimeout(() => omMuat(), 2000);
setInterval(() => { if (!document.hidden) omMuat(); }, 5 * 6e4);

function renderSeller(v){
  const on = $('slOn');
  const telat = !v || Date.now() - v.ts > 16 * 6e4;
  on.className = 'pdon' + (telat ? ' off' : ''); on.textContent = !v ? 'MENUNGGU' : telat ? 'DATA ' + tm(v.ts) : 'ONLINE · ' + tm(v.ts);
  const D = (v && v.daftar) || [], W = {BAHAYA: 'var(--red)', WASPADA: 'var(--gold)', AMAN: 'var(--green)', SEPI: '#3b4a8a', MENUNGGU: '#3b4a8a'};
  const nB = D.filter((x) => x.status === 'BAHAYA').length, nW = D.filter((x) => x.status === 'WASPADA').length;
  $('slInfo').textContent = !D.length ? 'Belum ada posisi robot kripto yang perlu dijaga.' : D.length + ' koin dijaga · ' + (nB ? nB + ' BAHAYA · ' : '') + (nW ? nW + ' WASPADA · ' : '') + D.filter((x) => x.status === 'AMAN').length + ' aman';
  $('slList').innerHTML = D.map((x) => '<div class="pdc" style="--b:' + (W[x.status] || '#3b4a8a') + '"><div class="r"><b>$' + esc(sym(x.pair)) + '</b><span class="bd">' + esc(x.status) + '</span></div>' +
    '<div class="r"><span>' + esc(x.robot || '') + (x.why ? ' · ' + esc(x.why) : '') + '</span></div>' +
    (x.aksi ? '<div class="r"><span class="' + (x.status === 'BAHAYA' ? 'down' : '') + '">tindakan: ' + esc(x.aksi) + '</span></div>' : '') +
    (x.ts ? '<div class="r"><span>dicek ' + tm(x.ts) + '</span></div>' : '') + '</div>').join('');
}

function renderPaus(m){
  const on = $('paOn');
  if (!m || !m.open) { on.className = 'pdon off'; on.textContent = 'MENUNGGU'; $('paNote').textContent = m && m.error ? 'Error: ' + m.error : ''; return; }
  const v = m.view, C = m.cfg, warna = (x) => x >= 0 ? 'up' : 'down';
  const telat = !v || Date.now() - v.ts > 16 * 6e4;
  on.className = 'pdon' + (telat || !m.running ? ' off' : '');
  on.textContent = !m.running ? 'DIJEDA' : !v ? 'MENUNGGU' : telat ? 'DATA ' + tm(v.ts) : 'ONLINE · ' + tm(v.ts);
  $('paInfo').textContent = 'Membeli otomatis saat ≥95% transaksi adalah beli agresif dan paus membeli tanpa ada paus yang menjual. Stablecoin tidak dibeli. Kas dari saldo bot utama.';
  const st = m.stats || {};
  $('paStat').innerHTML = '<div class="pdc" style="--b:#3d9bff"><div class="r"><b>Hasil Robot Paus</b><b class="' + (st.n ? warna(st.pnl) : '') + '">' + (st.n ? sidr(st.pnl) : '–') + '</b></div><div class="r"><span>' + (st.n ? st.menang + ' untung dari ' + st.n + ' trade (' + Math.round(st.menang / st.n * 100) + '%)' : 'belum ada trade selesai') + ' · dipegang ' + m.open.length + '/' + C.MAX_OPEN + '</span></div></div>';
  $('paN').textContent = m.open.length;
  $('paOpen').innerHTML = m.open.map((p) => {
    const laba = p.qty * p.bid * (1 - S.cfg.FEE) - p.cost, g = laba / p.cost;
    return '<div class="trade live gklik"' + gAttr(p.pair) + '><div class="t"><b>$' + esc(sym(p.pair)) + ' <span class="bd">PAUS</span></b><span class="' + warna(g) + '" style="font-weight:800">' + pct(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span><span>lama</span><span>' + lama(Date.now() - p.opened_at) + ' (maks 6 jam)</span>' +
      '<span>harga</span><span>' + hp(p.entry, p.pair) + ' · kini ' + hp(p.bid, p.pair) + '</span><span>target</span><span class="up">' + hp(p.tp, p.pair) + ' (+3%)</span>' +
      '<span>SL</span><span class="down">' + hp(p.sl, p.pair) + (p.sl > p.entry ? ' (impas terkunci)' : '') + '</span><span>modal</span><span>' + idr(p.cost) + mUS(p.cost, p.pair) + '</span>' +
      '<span>hasil</span><span class="' + warna(laba) + '">' + sidr(laba) + mUS(laba, p.pair) + ' setelah fee</span><span>alasan</span><span>' + esc(p.alasan) + '</span></div>' + jualBtn('paus_pos', p, laba) + '</div>';
  }).join('') || '<div class="empty">Belum ada posisi.</div>';
  $('paList').innerHTML = v && v.daftar && v.daftar.length ? v.daftar.map((c) =>
    '<div class="pdc" style="--b:' + (c.note === 'DIBELI' ? 'var(--green)' : c.ratio >= 0.95 ? '#3d9bff' : 'var(--line, #2a3644)') + '"><div class="r"><b>' + esc(sym(c.pair)) + '/IDR</b><b>' + Math.round(c.ratio * 100) + '% beli</b></div>' +
    '<div class="r"><span>paus beli ' + c.pb + ' vs jual ' + c.pj + ' · ' + (c.n || 0) + ' transaksi / ' + (c.mins || 0) + ' mnt · vol ' + (c.mult || 0).toFixed(1) + '×</span></div>' +
    '<div class="r"><span class="' + (c.note === 'DIBELI' ? 'up' : '') + '">' + esc(c.note || 'memenuhi syarat') + '</span></div></div>').join('') : '<div class="empty">Belum ada koin yang dipindai Buy Radar.</div>';
  $('paHist').innerHTML = m.closed.map((p) => '<div class="pdc gklik"' + gAttr(p.pair) + '><div class="r"><b>$' + esc(sym(p.pair)) + '</b><b class="' + warna(p.pnl) + '">' + pct(p.pnl_pct) + '</b></div><div class="r"><span>' + esc(p.exit_reason) + '</span><span>' + sidr(p.pnl) + '</span></div><div class="r"><span>beli ' + tglS(p.opened_at) + ' · jual ' + tglS(p.closed_at) + '</span></div></div>').join('') || '<div class="empty">Belum ada.</div>';
  $('paTog').textContent = m.running ? '❚❚ jeda Robot Paus' : '▶ jalankan Robot Paus';
  $('paNote').textContent = 'Syarat beli: ≥95% transaksi beli agresif (minimal 20 transaksi dalam ±15 menit), paus beli (transaksi ≥ $2.000) minimal 1 dan paus jual 0, volume ≥1,3× rata-rata, bukan stablecoin, belum naik >15% dalam 24 jam, harga 15 menit terakhir antara -1% dan +2% (tidak mengejar). Jual: TP +3%, SL -1,5%, sempat +2% maka SL naik ke impas, maks 6 jam. Anggaran 8% saldo per koin, maks 3 posisi, jeda 6 jam per koin setelah jual, jeda 12 jam setelah 3 kali rugi beruntun.' + (m.error ? ' Error: ' + m.error : '');
}

function renderAis(m){
  const on = $('aiOn');
  if (!m || !m.open) { on.className = 'pdon off'; on.textContent = 'MENUNGGU'; $('aiNote').textContent = m && m.error ? 'Error: ' + m.error : ''; return; }
  const v = m.view, C = m.cfg, warna = (x) => x >= 0 ? 'up' : 'down';
  const telat = !v || Date.now() - v.ts > 16 * 6e4;
  on.className = 'pdon' + (telat || !m.running ? ' off' : '');
  on.textContent = !m.running ? 'DIJEDA' : !v ? 'MENUNGGU' : telat ? 'DATA ' + tm(v.ts) : 'ONLINE · ' + tm(v.ts);
  const h = (v && v.hitung) || {};
  $('aiInfo').textContent = !v ? 'Aktif setelah siklus berikutnya.' : v.dayHit ? 'Rem harian bot utama aktif, pembelian ditahan.' : v.marketBad ? 'BTC sedang turun tajam, pembelian ditahan.' : (v.menunggu ? 'Mengumpulkan candle 1H/4H/1D untuk ' + v.menunggu + ' koin (sekitar 1–2 jam). ' : '') + 'Kas dari saldo bot utama.';
  const st = m.stats || {};
  $('aiStat').innerHTML = '<div class="pdc" style="--b:#9dff3d"><div class="r"><b>Ringkasan skor</b><b class="' + (st.n ? warna(st.pnl) : '') + '">' + (st.n ? sidr(st.pnl) : '–') + '</b></div>' +
    '<div class="r"><span>🟢 BUY KUAT ' + (h.kuat || 0) + ' · 🟡 PERSIAPAN BUY ' + (h.siap || 0) + ' · 👀 PANTAU ' + (h.pantau || 0) + ' koin</span></div>' +
    '<div class="r"><span>' + (st.n ? st.menang + ' untung dari ' + st.n + ' trade (' + Math.round(st.menang / st.n * 100) + '%)' : 'belum ada trade selesai') + ' · dipegang ' + m.open.length + '/' + C.MAX_OPEN + '</span></div></div>';
  $('aiN').textContent = m.open.length;
  $('aiOpen').innerHTML = m.open.map((p) => {
    const laba = p.qty * p.bid * (1 - S.cfg.FEE) + (p.proceeds || 0) - p.cost, g = laba / p.cost;
    return '<div class="trade live gklik"' + gAttr(p.pair) + '><div class="t"><b>$' + esc(sym(p.pair)) + ' <span class="bd">' + esc(p.label) + ' · ' + p.skor + '</span></b><span class="' + warna(g) + '" style="font-weight:800">' + pct(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span><span>lama</span><span>' + lama(Date.now() - p.opened_at) + ' (maks 72 jam)</span>' +
      '<span>harga</span><span>' + hp(p.entry, p.pair) + ' · kini ' + hp(p.bid, p.pair) + '</span>' +
      '<span>target</span><span>' + C.TP.map((t, i) => (i < p.stage ? '✅ ' : '') + '+' + Math.round(t * 100) + '% ' + price(p.entry * (1 + t))).join(' · ') + '</span>' +
      '<span>SL</span><span class="down">' + hp(p.sl, p.pair) + (p.stage ? ' (terkunci)' : '') + '</span><span>modal</span><span>' + idr(p.cost) + '</span>' +
      '<span>hasil</span><span class="' + warna(laba) + '">' + sidr(laba) + ' termasuk yg sudah dijual</span><span>alasan</span><span>' + esc(p.alasan) + '</span></div>' + jualBtn('ais_pos', p, laba) + '</div>';
  }).join('') || '<div class="empty">Belum ada posisi.</div>';
  const MAX = {BOLL: 20, Volume: 20, Orderbook: 15, RSI: 10, MACD: 10, EMA: 10, Akumulasi: 15};
  const LW = {'BUY KUAT': 'var(--green)', 'PERSIAPAN BUY': 'var(--gold)', PANTAU: '#38e1ff', ABAIKAN: '#3b4a8a'};
  $('aiList').innerHTML = v && v.daftar && v.daftar.length ? v.daftar.map((c) =>
    '<div class="pdc" style="--b:' + (c.note === 'DIBELI' ? 'var(--green)' : LW[c.label] || '#3b4a8a') + '"><div class="r"><b>' + esc(sym(c.pair)) + '/IDR</b><b>' + c.skor + '/100 · ' + esc(c.label) + '</b></div>' +
    '<div class="r"><span>' + Object.keys(MAX).map((k) => k + ' ' + (c.k[k] || 0) + '/' + MAX[k]).join(' · ') + (c.ob == null ? ' (orderbook belum dicek)' : '') + '</span></div>' +
    (c.cat && c.cat.length ? '<div class="r"><span>' + esc(c.cat.join(' · ')) + '</span></div>' : '') +
    (c.note ? '<div class="r"><span class="' + (c.note === 'DIBELI' ? 'up' : '') + '">' + esc(c.note) + '</span></div>' : '') + '</div>').join('') : '<div class="empty">Menunggu data candle 1H/4H/1D.</div>';
  $('aiHist').innerHTML = m.closed.map((p) => '<div class="pdc gklik"' + gAttr(p.pair) + '><div class="r"><b>$' + esc(sym(p.pair)) + ' · skor ' + p.skor + '</b><b class="' + warna(p.pnl) + '">' + pct(p.pnl_pct) + '</b></div><div class="r"><span>' + esc(p.exit_reason) + '</span><span>' + sidr(p.pnl) + '</span></div><div class="r"><span>beli ' + tglS(p.opened_at) + ' · jual ' + tglS(p.closed_at) + '</span></div></div>').join('') || '<div class="empty">Belum ada.</div>';
  $('aiTog').textContent = m.running ? '❚❚ jeda robot AI Score' : '▶ jalankan robot AI Score';
  $('aiNote').textContent = 'Tujuan: menemukan koin yang mulai diakumulasi sebelum naik 3–10%, bukan setelah melonjak. 1H deteksi awal (BOLL menyempit, volume naik, RSI mulai naik, EMA9 mendekati EMA21) · 4H konfirmasi (harga di atas MB, MACD menguat, volume pembelian naik) · 1D filter tren (tidak bearish kuat, masih ada ruang ≥3% ke UP, tidak lebih dari 10% di atas MB 1D dan 3% di atas MB 1H). Skor: BOLL 20 · Volume 20 · Orderbook 15 · RSI 10 · MACD 10 · EMA 10 · Akumulasi 15. ≥85 BUY KUAT (10% saldo) · 70–84 PERSIAPAN BUY (7% saldo) · 50–69 pantau · <50 abaikan. Jual bertahap 1/3 di +3% (SL ke impas), 1/3 di +6% (SL ke +3%), sisa di +10%. SL awal -3%, maks 72 jam, maks 3 posisi, jeda 6 jam per koin setelah jual. Orderbook dicek hanya untuk kandidat terbaik (maks 3 koin per siklus). Penguat sinyal: koin tren kuat (>15%/24j) dibeli ukuran 1/3 dengan SL maks 3%, rugi maks 0,5% saldo per transaksi, jeda 12 jam setelah 3 kali rugi beruntun.' + (m.error ? ' Error: ' + m.error : '');
}

function renderMacd(m){
  const on = $('mcOn');
  if (!m || !m.open) { on.className = 'pdon off'; on.textContent = 'MENUNGGU'; $('mcNote').textContent = m && m.error ? 'Error: ' + m.error : ''; return; }
  const v = m.view, kode = ['1H', '2H', '3H', '1M', 'US', 'ID'], NM = {'1J': '1 Jam', '1H': '1 Hari', '2H': '2 Hari', '3H': '3 Hari', '1M': '1 Minggu', US: 'Saham Amerika', ID: 'Saham Indonesia'};
  const nmP = (pair) => String(pair).includes(':') ? String(pair).split(':')[1] : '$' + sym(pair);
  const warna = (x) => x >= 0 ? 'up' : 'down';
  const telat = !v || Date.now() - v.ts > 16 * 6e4;
  on.className = 'pdon' + (telat || !m.running ? ' off' : '');
  on.textContent = !m.running ? 'DIJEDA' : !v ? 'MENUNGGU' : telat ? 'DATA ' + tm(v.ts) : 'ONLINE · ' + tm(v.ts);
  $('mcInfo').textContent = !v ? 'Aktif setelah siklus berikutnya.' : v.dayHit ? 'Rem harian bot utama aktif, pembelian ditahan.' : 'Beli saat MACD memotong garis sinyal ke atas di candle yang baru tutup. Kas dari saldo bot utama.';
  $('mcStat').innerHTML = kode.map((k) => {
    const t = m.cfg.TF[k], st = (m.stats || []).find((x) => x.tf === k), h = (v && v.hitung && v.hitung[k]) || {};
    const ok = t.saham ? !!(v && v.buka && v.buka[k]) : v && v.btcOk ? v.btcOk[k] : true;
    return '<div class="pdc" style="--b:' + (ok ? '#19d3c5' : 'var(--gold)') + '"><div class="r"><b>' + NM[k] + '</b><span class="bd">SL -' + Math.round(t.sl * 100) + '% · maks ' + lama(t.maxMs) + '</span></div>' +
      '<div class="r"><span>MACD positif ' + (h.naik || 0) + ' · negatif ' + (h.turun || 0) + ' koin · dipegang ' + m.open.filter((p) => p.tf === k).length + '/' + t.maxOpen + '</span><b class="' + (st && st.n ? warna(st.pnl) : '') + '">' + (st && st.n ? sidr(st.pnl) : '–') + '</b></div>' +
      '<div class="r"><span>' + (st && st.n ? st.menang + ' untung dari ' + st.n + ' (' + Math.round(st.menang / st.n * 100) + '%)' : 'belum ada trade selesai') + (ok ? (t.saham ? ' · bursa BUKA' : '') : (t.saham ? ' · bursa tutup' : ' · BTC lemah, beli ditahan')) + '</span></div></div>';
  }).join('');
  $('mcN').textContent = m.open.length;
  $('mcOpen').innerHTML = m.open.map((p) => {
    const g = p.bid / p.entry - 1, laba = p.qty * p.bid * (1 - S.cfg.FEE) - p.cost;
    return '<div class="trade live gklik"' + gAttr(p.pair) + '><div class="t"><b>' + esc(nmP(p.pair)) + ' <span class="bd">' + NM[p.tf] + '</span></b><span class="' + warna(g) + '" style="font-weight:800">' + pct(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span><span>lama</span><span>' + lama(Date.now() - p.opened_at) + '</span>' +
      (p.tf === 'ID' ? '<span>jumlah</span><span>' + (p.qty / 100) + ' lot</span>' : p.tf === 'US' ? '<span>jumlah</span><span>' + p.qty + ' lembar</span>' : '') +
      '<span>harga</span><span>' + hp(p.entry, p.pair) + ' · kini ' + hp(p.bid, p.pair) + '</span><span>jual</span><span>saat MACD cross turun</span>' +
      '<span>SL</span><span class="down">' + hp(p.sl, p.pair) + (p.sl > p.entry ? ' (impas terkunci)' : '') + '</span><span>modal</span><span>' + idr(p.cost) + mUS(p.cost, p.pair) + '</span>' +
      '<span>hasil</span><span class="' + warna(laba) + '">' + sidr(laba) + mUS(laba, p.pair) + ' setelah fee</span><span>alasan</span><span>' + esc(p.alasan) + '</span></div>' + jualBtn('macd_pos', p, laba) + '</div>';
  }).join('') || '<div class="empty">Belum ada posisi.</div>';
  $('mcList').innerHTML = v ? kode.map((k) => '<div class="sh" style="margin-top:8px">' + NM[k] + '</div>' + (((v.daftar || {})[k] || []).length ? v.daftar[k].map((c) =>
    '<div class="pdc" style="--b:' + (c.note === 'DIBELI' ? 'var(--green)' : c.cross ? '#19d3c5' : c.h > 0 ? 'var(--line, #2a3644)' : 'var(--red)') + '"><div class="r"><b>' + esc(String(c.pair).includes(':') ? String(c.pair).split(':')[1] : sym(c.pair) + '/IDR') + '</b><span class="bd">' + (c.cross ? 'CROSS NAIK' : c.crossDn ? 'CROSS TURUN' : c.h > 0 ? 'MACD > SINYAL' : 'MACD < SINYAL') + '</span></div>' +
    '<div class="r"><span>histogram ' + (c.h >= 0 ? '+' : '') + (c.h * 100).toFixed(3) + '% · MACD ' + (c.m >= 0 ? 'di atas' : 'di bawah') + ' nol</span></div>' +
    (c.note ? '<div class="r"><span class="' + (c.note === 'DIBELI' ? 'up' : '') + '">' + esc(c.note) + '</span></div>' : '') + '</div>').join('') : '<div class="empty">Menunggu data candle.</div>')).join('') : '<div class="empty">Belum ada data.</div>';
  $('mcHist').innerHTML = m.closed.map((p) => '<div class="pdc gklik"' + gAttr(p.pair) + '><div class="r"><b>' + esc(nmP(p.pair)) + ' · ' + NM[p.tf] + '</b><b class="' + warna(p.pnl) + '">' + pct(p.pnl_pct) + '</b></div><div class="r"><span>' + esc(p.exit_reason) + '</span><span>' + sidr(p.pnl) + '</span></div><div class="r"><span>beli ' + tglS(p.opened_at) + ' · jual ' + tglS(p.closed_at) + '</span></div></div>').join('') || '<div class="empty">Belum ada.</div>';
  $('mcTog').textContent = m.running ? '❚❚ jeda robot MACD' : '▶ jalankan robot MACD';
  $('mcNote').textContent = 'MACD 12/26/9 dari candle 15 koin paling likuid. BELI: candle yang baru tutup membuat garis MACD memotong garis sinyal ke atas (histogram berubah dari negatif ke positif). JUAL: histogram candle yang tutup kembali negatif (MACD memotong ke bawah), atau stop loss -5% (1 Hari) · -6% (2 Hari) · -7% (3 Hari) · -10% (1 Minggu), atau batas waktu 20 · 30 · 45 · 90 hari. Sempat naik setinggi jarak SL, maka SL naik ke titik impas. Anggaran 10% · 10% · 11% · 12% saldo per koin, maks 2 koin per jangka waktu, satu sinyal candle hanya dipakai sekali. Cross hanya diambil bila searah tren (harga & EMA20 di atas EMA50) dan volume tidak melemah. Anti kejar pucuk (>15%/24j), rugi maks 0,5% saldo per transaksi, jeda 12 jam setelah 3 kali rugi beruntun. 1 Hari dan 1 Minggu menunggu BTC harian aman. SAHAM AMERIKA & INDONESIA: MACD dari candle harian 20 saham per pasar, beli/jual hanya saat bursa buka, SL -4%, maks 30 hari, maks 2 saham per pasar, saham Indonesia per lot dengan fee beli 0,15% / jual 0,25%, saham Amerika fee 0,1%.' + (m.error ? ' Error: ' + m.error : '');
}

function renderSaham(m){
  const on = $('shOn');
  if (!m || !m.open) { on.className = 'pdon off'; on.textContent = 'MENUNGGU'; $('shNote').textContent = m && m.error ? 'Error: ' + m.error : ''; return; }
  const v = m.view, NM = {US: 'Saham Amerika', ID: 'Saham Indonesia'};
  const warna = (x) => x >= 0 ? 'up' : 'down';
  const telat = !v || Date.now() - v.ts > 16 * 6e4;
  on.className = 'pdon' + (telat || !m.running ? ' off' : '');
  on.textContent = !m.running ? 'DIJEDA' : !v ? 'MENUNGGU' : telat ? 'DATA ' + tm(v.ts) : 'ONLINE · ' + tm(v.ts);
  const siap = v ? v.siap.US + v.siap.ID : 0;
  $('shInfo').textContent = !v ? 'Aktif setelah siklus berikutnya.' : (siap < 40 ? 'Mengumpulkan data saham ' + siap + '/40. ' : '') + 'Bursa AS ' + (v.buka.US ? 'BUKA' : 'tutup') + ' · BEI ' + (v.buka.ID ? 'BUKA' : 'tutup') + (v.kurs ? ' · kurs Rp' + Math.round(v.kurs).toLocaleString('id-ID') + '/$' : '') + '. Kas dari saldo bot utama.';
  $('shStat').innerHTML = ['US', 'ID'].map((k) => {
    const st = (m.stats || []).find((x) => x.pasar === k), buka = v && v.buka[k], n = m.open.filter((p) => p.pasar === k).length;
    return '<div class="pdc" style="--b:' + (buka ? 'var(--green)' : 'var(--gold)') + '"><div class="r"><b>' + NM[k] + '</b><span class="bd">' + (buka ? 'BURSA BUKA' : 'BURSA TUTUP') + '</span></div>' +
      '<div class="r"><span>' + (st && st.n ? st.menang + ' untung dari ' + st.n + ' (' + Math.round(st.menang / st.n * 100) + '%)' : 'belum ada trade selesai') + ' · dipegang ' + n + '/' + m.cfg.MAX_OPEN[k] + '</span><b class="' + (st && st.n ? warna(st.pnl) : '') + '">' + (st && st.n ? sidr(st.pnl) : '–') + '</b></div>' +
      '<div class="r"><span>' + (k === 'US' ? 'jam bursa 21.30–04.00 WIB (20.30–03.00 saat musim panas AS)' : 'jam bursa 09.00–15.50 WIB, istirahat siang') + '</span></div></div>';
  }).join('');
  $('shN').textContent = m.open.length;
  $('shOpen').innerHTML = m.open.map((p) => {
    const kode = String(p.pair).split(':')[1], g = p.bid / p.entry - 1, laba = p.qty * p.bid * (1 - (p.pasar === 'ID' ? 0.0025 : 0.001)) - p.cost;
    return '<div class="trade live gklik"' + gAttr(p.pair) + '><div class="t"><b>' + esc(kode) + ' <span class="bd">' + NM[p.pasar] + '</span></b><span class="' + warna(g) + '" style="font-weight:800">' + pct(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span><span>jumlah</span><span>' + (p.pasar === 'ID' ? (p.qty / 100) + ' lot (' + p.qty + ' lembar)' : p.qty + ' lembar') + '</span>' +
      '<span>harga</span><span>' + hp(p.entry, p.pair) + ' · kini ' + hp(p.bid, p.pair) + '</span><span>target</span><span class="up">' + hp(p.tp, p.pair) + '</span>' +
      '<span>SL</span><span class="down">' + hp(p.sl, p.pair) + (p.sl > p.entry ? ' (impas terkunci)' : '') + '</span><span>modal</span><span>' + idr(p.cost) + mUS(p.cost, p.pair) + '</span>' +
      '<span>hasil</span><span class="' + warna(laba) + '">' + sidr(laba) + mUS(laba, p.pair) + ' setelah fee</span><span>alasan</span><span>' + esc(p.alasan) + '</span></div></div>';
  }).join('') || '<div class="empty">Belum ada posisi saham.</div>';
  $('shCand').innerHTML = v ? ['US', 'ID'].map((k) => '<div class="sh" style="margin-top:8px">' + NM[k] + '</div>' + ((v.kandidat[k] || []).length ? v.kandidat[k].map((c) =>
    '<div class="pdc" style="--b:' + (c.note === 'DIBELI' ? 'var(--green)' : c.via ? '#ff8a3d' : 'var(--line, #2a3644)') + '"><div class="r"><b>' + esc(c.kode) + '</b><b>' + c.skor + '/100</b></div>' +
    '<div class="r"><span>' + hp(c.px, k) + ' · RSI ' + (c.rsi || 0).toFixed(0) + ' · jarak EMA20 ' + pct(c.jarak || 0, 1) + (c.via ? ' · ' + esc(c.via) : '') + '</span></div>' +
    '<div class="r"><span class="' + (c.note === 'DIBELI' ? 'up' : '') + '">' + esc(c.note || 'memenuhi syarat') + '</span></div></div>').join('') : '<div class="empty">Menunggu data.</div>')).join('') : '<div class="empty">Belum ada data.</div>';
  $('shHist').innerHTML = m.closed.map((p) => '<div class="pdc gklik"' + gAttr(p.pair) + '><div class="r"><b>' + esc(String(p.pair).split(':')[1]) + ' · ' + NM[p.pasar] + '</b><b class="' + warna(p.pnl) + '">' + pct(p.pnl_pct) + '</b></div><div class="r"><span>' + esc(p.exit_reason) + '</span><span>' + sidr(p.pnl) + '</span></div><div class="r"><span>beli ' + tglS(p.opened_at) + ' · jual ' + tglS(p.closed_at) + '</span></div></div>').join('') || '<div class="empty">Belum ada.</div>';
  const DW = (v && v.dewanUS) || [];
  $('shDewan').innerHTML = DW.length ? DW.map((d) => '<div class="pdc" style="--b:' + (!d.rug ? 'var(--red)' : d.total >= 2 ? 'var(--green)' : d.total > 0 ? 'var(--gold)' : '#3b4a8a') + '"><div class="r"><b>' + esc(d.kode) + '</b><span class="bd">' + (!d.rug ? 'RUG CHECK BLOKIR' : (d.total > 0 ? '+' : '') + d.total + ' suara') + '</span></div>' +
    '<div class="r"><span>' + (d.v.length ? d.v.map((y) => (y.n > 0 ? '✅ ' : '⚠️ ') + esc(y.a) + (y.r ? ' (' + esc(y.r) + ')' : '')).join(' · ') : 'belum ada agen yang memberi suara') + (d.rug ? '' : ' · ' + esc(d.rugWhy)) + '</span></div></div>').join('') + '<div class="note">Saham AS dibeli hanya bila sinyal robot terpenuhi, Dewan AI minimal 2 suara, dan RUG CHECK lolos. MARKET REGIME memakai tren S&P 500 (SPY).</div>' : '<div class="empty">Menunggu data saham AS.</div>';
  $('shTog').textContent = m.running ? '❚❚ jeda robot saham' : '▶ jalankan robot saham';
  $('shNote').textContent = 'Saham Amerika: 20 saham besar (AAPL, MSFT, NVDA, dll). Saham Indonesia: 20 saham likuid BEI (BBCA, BBRI, TLKM, dll). Data harian Yahoo Finance; harga BEI tertunda ±10 menit. Beli bila tren naik dan koreksi ke EMA20, atau Bollinger Breakout/Reversal menyala di atas EMA50. Jual di TP +6%, SL -3%, sempat +4% maka SL naik ke impas, maks 21 hari. Beli dan jual hanya saat bursa buka. Anggaran 8% saldo per saham, maks 3 saham per pasar. Saham Indonesia dibeli per lot (100 lembar), fee beli 0,15% / jual 0,25%; saham Amerika fee 0,1% per sisi dan dihitung dalam Rupiah memakai kurs terbaru. Hanya simulasi, tidak ada order ke Ajaib atau Gotrade.' + (m.error ? ' Error: ' + m.error : '');
}

function renderBb(m){
  const on = $('bbOn');
  if (!m || !m.open) { on.className = 'pdon off'; on.textContent = 'MENUNGGU'; $('bbNote').textContent = m && m.error ? 'Error: ' + m.error : ''; return; }
  const v = m.view, kode = ['1H', '2H', '3H', '1M'], NM = {'1J': '1 Jam', '1H': '1 Hari', '2H': '2 Hari', '3H': '3 Hari', '1M': '1 Minggu'};
  const DS = {SQUEEZE: 'Squeeze', AKUMULASI: 'Accumulation', REVERSAL: 'Early Reversal', BREAKOUT: 'Breakout'};
  const warna = (x) => x >= 0 ? 'up' : 'down';
  const telat = !v || Date.now() - v.ts > 16 * 6e4;
  on.className = 'pdon' + (telat || !m.running ? ' off' : '');
  on.textContent = !m.running ? 'DIJEDA' : !v ? 'MENUNGGU' : telat ? 'DATA ' + tm(v.ts) : 'ONLINE · ' + tm(v.ts);
  $('bbInfo').textContent = !v ? 'Aktif setelah siklus berikutnya.' : v.dayHit ? 'Rem harian bot utama aktif, pembelian ditahan.' : 'Satu detektor menyala = beli tahap 1. Kas dari saldo bot utama (' + idr(S.equity) + ').';
  $('bbDet').innerHTML = v ? kode.map((k) => {
    const h = (v.hitung && v.hitung[k]) || {}, st = (m.stats || []).find((x) => x.tf === k), ok = v.btcOk ? v.btcOk[k] : true;
    return '<div class="pdc" style="--b:' + (ok ? '#b07aff' : 'var(--gold)') + '"><div class="r"><b>' + NM[k] + '</b><b class="' + (st && st.n ? warna(st.pnl) : '') + '">' + (st && st.n ? sidr(st.pnl) : '–') + '</b></div>' +
      '<div class="r"><span>Squeeze ' + (h.SQUEEZE || 0) + ' · Accum ' + (h.AKUMULASI || 0) + ' · Reversal ' + (h.REVERSAL || 0) + ' · Breakout ' + (h.BREAKOUT || 0) + '</span></div>' +
      '<div class="r"><span>' + (st && st.n ? st.menang + ' untung dari ' + st.n + ' (' + Math.round(st.menang / st.n * 100) + '%)' : 'belum ada trade selesai') + (ok ? '' : ' · BTC lemah, beli ditahan') + '</span></div></div>';
  }).join('') : '';
  $('bbN').textContent = m.open.length;
  $('bbOpen').innerHTML = m.open.map((p) => {
    const pl = p.plan || {}, R = pl.R || [], g = p.avg ? p.bid / p.avg - 1 : 0;
    const laba = p.qty * p.bid * (1 - S.cfg.FEE) + (p.proceeds || 0) - p.cost;
    const anak = R.map((x, i) => {
      const lewat = i < pl.k, kini = i === pl.k;
      const ket = lewat ? 'ditembus' : kini ? (pl.st === 'tembus' ? 'dijual 1/3 · tunggu tembus' : 'target jual 1/3') : 'berikutnya';
      return '<div class="pdc" style="--b:' + (lewat ? 'var(--green)' : kini ? 'var(--gold)' : 'var(--line, #2a3644)') + '"><div class="r"><b>R' + (i + 1) + (lewat ? ' ✓' : '') + '</b><span>' + price(x) + '</span></div><div class="r"><span>' + ket + '</span></div></div>';
    }).join('');
    return '<div class="trade live gklik"' + gAttr(p.pair) + '><div class="t"><b>$' + esc(sym(p.pair)) + ' <span class="bd">' + NM[p.tf] + ' · ' + esc(p.det) + '</span></b><span class="' + warna(g) + '" style="font-weight:800">' + pct(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span><span>lama</span><span>' + lama(Date.now() - p.opened_at) + '</span>' +
      '<span>rata-rata</span><span>' + price(p.avg) + ' · kini ' + price(p.bid) + '</span><span>modal</span><span>' + idr(p.cost) + ' (anggaran ' + idr(pl.budget || 0) + ')</span>' +
      '<span>tambah beli</span><span>' + (pl.tambah || 0) + ' dari ' + m.cfg.MAKS_TAMBAH + ' kali</span><span>SL</span><span class="down">' + hp(p.sl, p.pair) + '</span>' +
      '<span>hasil</span><span class="' + warna(laba) + '">' + sidr(laba) + ' termasuk yg sudah dijual</span></div>' +
      '<div class="sh">Tangga resistance</div>' + anak + '' + jualBtn('bb_pos', p, laba) + '</div>';
  }).join('') || '<div class="empty">Belum ada posisi.</div>';
  $('bbTemu').innerHTML = v ? kode.map((k) => {
    const L = (v.temuan && v.temuan[k]) || [];
    return '<div class="sh" style="margin-top:8px">' + NM[k] + '</div>' + (L.length ? L.map((c) =>
      '<div class="pdc" style="--b:' + (c.note === 'DIBELI' ? 'var(--green)' : '#b07aff') + '"><div class="r"><b>' + esc(sym(c.pair)) + '/IDR</b><span class="bd">' + c.det.map((d) => DS[d] || d).join(' + ') + '</span></div>' +
      '<div class="r"><span>MB ' + price(c.mb) + ' · UP ' + price(c.up) + ' · DN ' + price(c.dn) + '</span></div>' +
      '<div class="r"><span>volume ' + (c.volX || 0).toFixed(1) + '× · lebar band ' + Math.round((c.rank || 0) * 100) + '% tersempit' + (c.tembus ? ' · tembus ' + c.tembus : '') + '</span></div>' +
      '<div class="r"><span class="' + (c.note === 'DIBELI' ? 'up' : '') + '">' + esc(c.note || 'menunggu') + '</span></div></div>').join('') : '<div class="empty">Belum ada detektor menyala di candle terakhir.</div>');
  }).join('') : '<div class="empty">Belum ada data.</div>';
  const pd = m.perDet || [];
  $('bbAkur').innerHTML = pd.length ? pd.map((x) => '<div class="pdc"><div class="r"><span>' + esc(String(x.det).split('+').map((d) => DS[d] || d).join(' + ')) + ' · ' + x.menang + '/' + x.n + ' untung</span><b class="' + warna(x.pnl) + '">' + sidr(x.pnl) + '</b></div></div>').join('') : '<div class="empty">Belum ada trade selesai.</div>';
  $('bbHist').innerHTML = m.closed.map((p) => '<div class="pdc gklik"' + gAttr(p.pair) + '><div class="r"><b>$' + esc(sym(p.pair)) + ' · ' + NM[p.tf] + '</b><b class="' + warna(p.pnl) + '">' + pct(p.pnl_pct) + '</b></div><div class="r"><span>' + esc(p.det) + ' · ' + esc(p.exit_reason) + '</span><span>' + sidr(p.pnl) + '</span></div><div class="r"><span>beli ' + tglS(p.opened_at) + ' · jual ' + tglS(p.closed_at) + '</span></div></div>').join('') || '<div class="empty">Belum ada.</div>';
  $('bbTog').textContent = m.running ? '❚❚ jeda detektor' : '▶ jalankan detektor';
  $('bbNote').textContent = 'Bollinger 20 candle, 2 deviasi (MB tengah · UP atas · DN bawah). Squeeze: band termasuk 20% tersempit dan makin sempit, harga di atas MB. Accumulation: volume 3 candle terakhir ≥ 1,5× rata-rata, 2 dari 3 candle hijau. Early Reversal: menyentuh DN lalu candle hijau berbalik. Breakout: menembus MB atau UP. Tangga bergeser: beli 40% anggaran saat detektor menyala; menyentuh R berikutnya = jual 1/3 dan SL naik ke anak tangga sebelumnya; menembus R itu ≥ 1% = tambah beli 20% (maks 3 kali) dan target pindah ke R selanjutnya; R terakhir = jual semua. Anggaran per koin 10% (1 Hari) · 10% (2 Hari) · 11% (3 Hari) · 12% (1 Minggu) saldo, SL awal -5% · -6% · -7% · -10%, maks 2 koin per jangka waktu. Syarat tambahan: 1 detektor hanya dibeli bila harga di atas EMA50; di bawah EMA50 butuh minimal 2 detektor. Penguat sinyal: koin tren kuat (>15%/24j) dibeli ukuran 1/3 dengan SL maks 3%, rugi maks 0,5% saldo per transaksi, jeda 12 jam setelah 3 kali rugi beruntun.' + (m.error ? ' Error: ' + m.error : '');
}

function renderMtf(m){
  const on = $('mtOn');
  if (!m || !m.open) { on.className = 'pdon off'; on.textContent = 'MENUNGGU'; $('mtNote').textContent = m && m.error ? 'Error: ' + m.error : ''; return; }
  const v = m.view, T = m.cfg.TF, kode = ['1H', '2H', '3H', '1M'];
  const warna = (x) => x >= 0 ? 'up' : 'down';
  const telat = !v || Date.now() - v.ts > 16 * 6e4;
  on.className = 'pdon' + (telat || !m.running ? ' off' : '');
  on.textContent = !m.running ? 'DIJEDA' : !v ? 'MENUNGGU' : telat ? 'DATA ' + tm(v.ts) : 'ONLINE · ' + tm(v.ts);
  const total = kode.length * (m.cfg.UNIVERSE + 1);
  const siap = v ? kode.reduce((a, k) => a + ((v.siap && v.siap[k]) || 0), 0) : 0;
  $('mtInfo').textContent = !v ? 'Aktif setelah siklus berikutnya.' : v.dayHit ? 'Rem harian bot utama aktif, pembelian ditahan.' : (siap < total * 0.8 ? 'Mengumpulkan candle ' + siap + '/' + total + ' (sekitar 1 jam). ' : '') + 'Kas diambil dari saldo bot utama (' + idr(S.equity) + ').';
  $('mtStat').innerHTML = kode.map((k) => {
    const t = T[k], st = (m.stats || []).find((x) => x.tf === k), buka = m.open.filter((p) => p.tf === k).length;
    const ok = v && v.btcOk ? v.btcOk[k] : true;
    return '<div class="pdc" style="--b:' + (ok ? 'var(--green)' : 'var(--gold)') + '"><div class="r"><b>' + t.nama + '</b><span class="bd">jual +5% / +10% · batas rugi setelah beli ke-3</span></div>' +
      '<div class="r"><span>' + (st && st.n ? st.menang + ' menang dari ' + st.n + ' (' + Math.round(st.menang / st.n * 100) + '%)' : 'belum ada trade selesai') + ' · dipegang ' + buka + '' + '</span>' +
      (st && st.n ? '<b class="' + warna(st.pnl) + '">' + sidr(st.pnl) + '</b>' : '<b>–</b>') + '</div>' +
      '<div class="r"><span>' + (k === '1H' ? 'beli koin ramai pembeli' : k === '2H' ? 'beli saat naik 3% dari low 24 jam' : 'beli saat menyentuh Support 1') + ' · cicil 1→3→10 jt</span></div></div>';
  }).join('');
  $('mtN').textContent = m.open.length;
  $('mtOpen').innerHTML = m.open.map((p) => {
    const t = T[p.tf] || {}, g = p.bid / p.entry - 1, laba = p.qty * p.bid * (1 - S.cfg.FEE) - p.cost;
    return '<div class="trade live gklik"' + gAttr(p.pair) + '><div class="t"><b>$' + esc(sym(p.pair)) + ' <span class="bd">' + esc(t.nama || p.tf) + '</span></b><span class="' + warna(g) + '" style="font-weight:800">' + pct(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span><span>lama</span><span>' + lama(Date.now() - p.opened_at) + ' (maks ' + lama(t.maxMs || 0) + ')</span>' +
      '<span>harga</span><span>' + hp(p.entry, p.pair) + ' · kini ' + hp(p.bid, p.pair) + '</span><span>target</span><span class="up">' + hp(p.tp, p.pair) + '</span>' +
      '<span>SL</span><span class="down">' + hp(p.sl, p.pair) + (p.sl > p.entry ? ' (impas terkunci)' : '') + '</span><span>modal</span><span>' + idr(p.cost) + mUS(p.cost, p.pair) + '</span>' +
      '<span>hasil</span><span class="' + warna(laba) + '">' + sidr(laba) + mUS(laba, p.pair) + ' setelah fee</span><span>alasan</span><span>' + esc(p.alasan) + '</span></div>' + jualBtn('mtf_pos', p, laba) + '</div>';
  }).join('') || '<div class="empty">Belum ada posisi.</div>';
  $('mtCand').innerHTML = v ? kode.map((k) => {
    const L = (v.kandidat && v.kandidat[k]) || [];
    return '<div class="sh" style="margin-top:8px">' + T[k].nama + '</div>' + (L.length ? L.map((c) =>
      '<div class="pdc" style="--b:' + (c.note === 'DIBELI' ? 'var(--green)' : c.note ? 'var(--line, #2a3644)' : 'var(--cyan)') + '"><div class="r"><b>' + esc(sym(c.pair)) + '/IDR</b><b>' + (c.skor != null ? c.skor + '/100' : '–') + '</b></div>' +
      (c.rsi != null ? '<div class="r"><span>RSI ' + c.rsi.toFixed(0) + ' · jarak ke EMA20 ' + pct(c.jarak, 1) + '</span></div>' : '') +
      '<div class="r"><span class="' + (c.note === 'DIBELI' ? 'up' : '') + '">' + esc(c.note || 'memenuhi syarat') + '</span></div></div>').join('') : '<div class="empty">Menunggu data candle.</div>');
  }).join('') : '<div class="empty">Belum ada data.</div>';
  $('mtHist').innerHTML = m.closed.map((p) => '<div class="pdc gklik"' + gAttr(p.pair) + '><div class="r"><b>$' + esc(sym(p.pair)) + ' · ' + esc((T[p.tf] || {}).nama || p.tf) + '</b><b class="' + warna(p.pnl) + '">' + pct(p.pnl_pct) + '</b></div><div class="r"><span>' + esc(p.exit_reason) + '</span><span>' + sidr(p.pnl) + '</span></div><div class="r"><span>beli ' + tglS(p.opened_at) + ' · jual ' + tglS(p.closed_at) + '</span></div></div>').join('') || '<div class="empty">Belum ada.</div>';
  $('mtTog').textContent = m.running ? '❚❚ jeda trader' : '▶ jalankan trader';
  $('mtNote').textContent = 'Strategi sama untuk ketiganya, beda jangka waktu candle: beli saat koin sedang tren naik (harga > EMA50, EMA20 > EMA50, EMA50 naik), lalu koreksi dekat EMA20, RSI 40-65, dan candle terakhir hijau. 1 Hari: TP +7% / SL -3,5% / maks 5 hari. 2 Hari: TP +9% / SL -4,5% / maks 8 hari. 3 Hari: TP +11% / SL -5,5% / maks 12 hari. 1 Minggu: TP +15% / SL -7% / maks 28 hari. Sempat naik 2/3 jalan ke target, SL naik ke titik impas. Maks 2 koin per trader, satu koin hanya dipegang satu trader. Modal bersama dengan bot utama, jadi rem harian bot utama juga menahan pembelian trader ini. Hasil di atas sudah dipotong fee. Syarat tambahan: volume tidak melemah dan RSI sudah mulai naik. Penguat sinyal: koin tren kuat (>15%/24j) dibeli ukuran 1/3 dengan SL maks 3%, rugi maks 0,5% saldo per transaksi, jeda 12 jam setelah 3 kali rugi beruntun.' + (m.error ? ' Error: ' + m.error : '');
}

function renderPpb(b){
  const on = $('ppOn');
  if (!b || !b.open) { on.className = 'pdon off'; on.textContent = 'MENUNGGU'; $('ppNote').textContent = b && b.error ? 'Error: ' + b.error : ''; return; }
  const v = b.view, c = b.cfg, st = b.stats;
  const telat = !v || Date.now() - v.ts > 16 * 6e4, panas = v && v.menit < 50;
  on.className = 'pdon' + (telat || panas || !b.running ? ' off' : '');
  on.textContent = !b.running ? 'DIJEDA' : !v ? 'MENUNGGU' : telat ? 'DATA ' + tm(v.ts) : panas ? 'PEMANASAN ' + v.menit + '/50 mnt' : 'ONLINE · ' + tm(v.ts);
  const warna = (x) => x >= 0 ? 'up' : 'down';
  const tot = b.equity / b.start - 1;
  $('ppEq').textContent = idr(b.equity);
  $('ppPnl').innerHTML = '<span class="' + warna(tot) + '">' + pct(tot) + '</span>';
  $('ppKena').textContent = st.n ? Math.round(st.kena / st.n * 100) + '%' : '–';
  $('ppKenaN').textContent = st.n ? 'kena +3%: ' + st.kena + ' dari ' + st.n + (st.n < 20 ? ' (belum cukup)' : '') : 'kena target +3%: belum ada trade';
  $('ppInfo').textContent = !v ? 'Aktif setelah siklus berikutnya.' : v.btcBuruk ? 'BTC sedang turun tajam, pembelian ditahan.' : v.rem ? 'Rem harian aktif: rugi hari ini ' + pct(v.pnlHari) + '.' : !v.gate ? 'Harga Gate gagal diambil di siklus terakhir, tidak ada pembelian baru.' : 'Hari ini ' + pct(v.pnlHari) + ' · kas ' + idr(b.kas);
  $('ppN').textContent = b.open.length;
  $('ppOpen').innerHTML = b.open.map((p) => {
    const g = p.bid / p.entry - 1, laba = p.qty * p.bid * (1 - S.cfg.FEE) - p.cost;
    return '<div class="trade live gklik"' + gAttr(p.pair) + '><div class="t"><b>$' + esc(sym(p.pair)) + '</b><span class="' + warna(g) + '" style="font-weight:800">' + pct(g) + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span><span>lama</span><span>' + lama(Date.now() - p.opened_at) + '</span>' +
      '<span>harga</span><span>' + hp(p.entry, p.pair) + ' · kini ' + hp(p.bid, p.pair) + '</span><span>target</span><span class="up">' + price(p.entry * (1 + c.TP)) + '</span>' +
      '<span>SL</span><span class="down">' + hp(p.sl, p.pair) + (p.sl > p.entry ? ' (impas terkunci)' : '') + '</span><span>modal</span><span>' + idr(p.cost) + mUS(p.cost, p.pair) + '</span>' +
      '<span>hasil</span><span class="' + warna(laba) + '">' + sidr(laba) + mUS(laba, p.pair) + ' setelah fee</span><span>alasan</span><span>' + esc(p.alasan) + '</span></div></div>';
  }).join('') || '<div class="empty">Belum ada posisi.</div>';
  $('ppCand').innerHTML = v && v.kandidat.length ? v.kandidat.map((k) =>
    '<div class="pdc" style="--b:' + (k.tipe === 'PRE-PUMP' ? 'var(--green)' : 'var(--cyan)') + '"><div class="r"><b>' + esc(sym(k.pair)) + '/IDR</b><span class="bd">' + k.tipe + '</span></div>' +
    '<div class="r"><span>Volume ' + k.mult.toFixed(1) + '× · 1 jam ' + pct(k.chg1h, 1) + (k.beli != null ? ' · pembeli ' + Math.round(k.beli * 100) + '%' : '') + '</span><b>' + (k.skor != null ? k.skor + '/100' : '–') + '</b></div>' +
    '<div class="r"><span class="' + (k.note === 'DIBELI' ? 'up' : '') + '">' + esc(k.note) + '</span></div></div>').join('') : '<div class="empty">Belum ada kandidat di siklus terakhir.</div>';
  const bel = ((v && v.belajar) || []).filter((x) => x.status !== 'BREAKOUT');
  $('ppBel').innerHTML = bel.length ? bel.map((x) => '<div class="pdc"><div class="r"><span>' + esc(x.status) + ' · ' + x.n + ' sinyal · kena +3% ' + Math.round(x.menang / x.n * 100) + '%</span><span class="' + warna(x.hasil) + '">' + pct(x.hasil) + ' / sinyal</span></div>' +
    '<div class="r"><span>' + (x.n < c.BELAJAR_N ? 'data belum cukup (' + x.n + '/' + c.BELAJAR_N + ')' : x.hasil < 0 ? 'masih rugi, beli ukuran uji ' + c.PORSI_UJI * 100 + '%' : 'untung, ukuran normal ' + c.PORSI * 100 + '%') + '</span></div></div>').join('') : '<div class="empty">Belum ada data.</div>';
  $('ppHist').innerHTML = b.closed.map((p) => '<div class="pdc gklik"' + gAttr(p.pair) + '><div class="r"><b>$' + esc(sym(p.pair)) + '</b><b class="' + warna(p.pnl) + '">' + pct(p.pnl_pct) + '</b></div><div class="r"><span>' + esc(p.exit_reason) + '</span><span>' + sidr(p.pnl) + '</span></div><div class="r"><span>beli ' + tglS(p.opened_at) + ' · jual ' + tglS(p.closed_at) + '</span></div></div>').join('') || '<div class="empty">Belum ada.</div>';
  $('ppTog').textContent = b.running ? '❚❚ jeda pembeli' : '▶ jalankan pembeli';
  $('ppNote').textContent = 'Aturan: beli bila skor ≥ ' + c.MIN_SKOR + ' dan pembeli ≥ ' + Math.round(c.MIN_BELI * 100) + '% · jual di +3% (bersih sekitar +2,4% setelah fee) · SL 1,5% · sempat +2% maka SL naik ke impas · maks 4 jam · maks ' + c.MAX_OPEN + ' koin · berhenti beli bila rugi 3% sehari. Harga dicek tiap 5 menit, jadi rugi bisa lebih dari 1,5% saat harga jatuh cepat.' + (b.error ? ' Error: ' + b.error : '');
}

function renderPump(p){
  const on = $('pdOn');
  if (!p || !p.ts) { on.className = 'pdon off'; on.textContent = 'MENUNGGU'; $('pdList').innerHTML = '<div class="empty">' + (p && p.error ? 'Gagal memindai: ' + esc(p.error) : 'Aktif setelah siklus berikutnya.') + '</div>'; $('pdStat').innerHTML = ''; return; }
  const telat = Date.now() - p.ts > 16 * 6e4, panas = p.menit < 50;
  on.className = 'pdon' + (telat || panas ? ' off' : '');
  on.textContent = telat ? 'DATA ' + tm(p.ts) : panas ? 'PEMANASAN ' + p.menit + '/50 mnt' : 'ONLINE · ' + tm(p.ts);
  const d2 = (n) => String(n).padStart(2, '0');
  $('pdN').textContent = p.dipindai; $('pdP').textContent = d2(p.prepump); $('pdB').textContent = d2(p.breakout);
  const W = {'PRE-PUMP': 'var(--green)', BREAKOUT: 'var(--gold)', AKUMULASI: 'var(--cyan)', PANTAU: '#ff7a1a'};
  const naik = (x) => '<span class="' + (x >= 0 ? 'up' : 'down') + '">' + pct(x, 1) + '</span>';
  $('pdList').innerHTML = p.list.map((k) =>
    '<div class="pdc" style="--b:' + W[k.status] + '"><div class="r"><b>' + esc(sym(k.pair)) + '/IDR</b><span class="bd">' + k.status + '</span></div>' +
    '<div class="r"><span>AI SCORE</span><b class="sk">' + k.score + '/100</b></div><div class="bar"><i style="width:' + k.score + '%"></i></div>' +
    '<div class="r"><span>Volume abnormal</span><b class="up" style="font-size:14px">' + (k.mult >= 1 ? '+' : '') + Math.round((k.mult - 1) * 100) + '%</b></div>' +
    '<div class="r"><span>' + price(k.harga) + '</span><span>15m ' + naik(k.chg15) + ' · 1j ' + naik(k.chg1h) + ' · 24j ' + naik(k.chg24) + '</span></div>' +
    (k.chg24 > 0.2 ? '<div class="r" style="color:var(--gold)">⚠ sudah naik tinggi 24 jam, rawan pucuk</div>' : '') + '</div>'
  ).join('') || '<div class="empty">' + (panas ? 'Mengumpulkan data, butuh sekitar 1 jam.' : 'Belum ada koin dengan volume abnormal.') + '</div>';
  $('pdStat').innerHTML = ['PRE-PUMP', 'BREAKOUT', 'AKUMULASI'].map((n) => { const x = p.stat.find((q) => q.status === n);
    return '<div class="pdc r" style="--b:' + W[n] + '"><div class="r"><span class="bd">' + n + '</span><span>' + (x ? x.n + ' sinyal · sempat naik 3%: <b>' + Math.round(x.kena / x.n * 100) + '%</b> · rata-rata ' + naik(x.rata) : 'belum ada data') + '</span></div></div>'; }).join('');
}

function renderGuards(s){
  const g = (s.cycle && s.cycle.guard) || null;
  if (!g) { $('guards').innerHTML = '<div class="empty">Aktif setelah siklus berikutnya.</div>'; $('gStat').textContent = ''; return; }
  const P = (x) => x == null ? '–' : (x >= 0 ? '+' : '') + (x * 100).toFixed(2) + '%';
  const rows = [];
  const add = (ico, ok, title, sub, st) => rows.push('<div class="grow" style="--g:' + (ok ? 'var(--green)' : 'var(--red)') + '"><span class="gi">' + ico + '</span><div class="gb"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div><span class="gs">' + esc(st) + '</span></div>');
  add('₿', !g.marketBad, 'Filter pasar BTC', 'BTC ' + P(g.btc15) + ' 15m · ' + P(g.btc1h) + ' 1j · stop beli kalau turun ≥1%/1j', g.marketBad ? 'BAHAYA' : 'AMAN');
  add('◎', true, 'Skor sinyal min ' + g.minScore, 'v4: vol 2-5× + naik 1-3% 15m + tren 1j + rentang 4j ≥2,5% + BTC · dipotong bila naik >15% dlm 24j · KUAT 25% · SEDANG 15%', 'AKTIF');
  add('📈', true, 'Tren BTC harian', g.btcDayOk == null ? 'menunggu data candle harian' : g.btcDayOk ? 'BTC di atas SMA20 harian' : 'BTC di bawah SMA20 harian · hanya beli koin dengan peluang naik 2%+ minimal ' + Math.round(s.cfg.TREN_MIN_P * 100) + '% · ukuran 50%', g.btcDayOk === false ? 'SELEKTIF' : 'AMAN');
  add('🎯', true, 'Jual v4: TP +' + (s.cfg.TP * 100).toFixed(0) + '% · SL -' + (s.cfg.SL_MAX * 100).toFixed(1).replace('.', ',') + '%', 'Dijual utuh, tidak separuh lagi · setelah +' + (s.cfg.TRAIL_START * 100).toFixed(1).replace('.', ',') + '%, jual kalau turun ' + (s.cfg.TRAIL_GAP * 100).toFixed(0) + '% dari puncak', 'AKTIF');
  add('⛔', !g.dayHit, 'Rem harian ' + Math.round(g.dailyLoss * 100) + '%', 'Saldo hari ini ' + P(g.dayPnl), g.dayHit ? 'BERHENTI' : 'AMAN');
  add('☕', !g.streakHit, 'Istirahat setelah 3 rugi beruntun', g.streakHit ? 'Lanjut pukul ' + tm(g.streakUntil) : 'Tidak sedang rugi beruntun', g.streakHit ? 'ISTIRAHAT' : 'AMAN');
  const L = g.learn || {};
  const ln = ['KUAT', 'SEDANG', 'LEMAH'].map((k) => { const x = L[k]; return k + ' ' + (x ? x.n : 0) + '/' + s.cfg.SIG_MIN_N + (x && x.n ? ' ' + P(x.exp) : '') + (x && x.blocked ? (x.warisan ? ' ✕ (v3 ' + P(x.lamaExp) + ')' : ' ✕') : ''); }).join(' · ');
  const anyBlock = Object.values(L).some((x) => x.blocked);
  add('🧠', true, 'Belajar dari akurasi', ln.replace(/ ✕/g, ' ⚠') + ' · ' + (anyBlock ? 'mode belajar: sinyal ⚠ tetap dibeli dengan ukuran kecil 40%' : 'sinyal uji v4') + ', dinilai dari ' + s.cfg.LEARN_N + ' terakhir', anyBlock ? 'UJI KECIL' : 'BELAJAR');
  $('guards').innerHTML = rows.join('');
  const bad = g.marketBad || g.dayHit || g.streakHit, sel = !bad && g.btcDayOk === false;
  $('gStat').textContent = bad ? 'beli ditahan' : sel ? 'beli selektif' : 'semua aman';
  $('gStat').style.color = bad ? 'var(--red)' : sel ? 'var(--gold)' : 'var(--green)';
}

function renderSig(s){
  const g = s.sig || {}; const a = g.all || {};
  const P = (x) => x == null ? '–' : (x >= 0 ? '+' : '') + (x * 100).toFixed(2) + '%';
  const acc = (r) => r && r.n ? r.w / r.n : null;
  $('sgTp').textContent = ((s.cfg.PART_TP || s.cfg.TP) * 100).toFixed(1).replace('.', ',') + '%';
  $('sgAcc').textContent = a.n ? (acc(a) * 100).toFixed(1) + '%' : '–';
  const net = a.n && a.avg_ret != null ? a.avg_ret - 2 * s.cfg.FEE : null;
  $('sgExp').textContent = P(net); $('sgExp').className = net == null ? '' : net >= 0 ? 'up' : 'down';
  $('sgN').textContent = a.n || 0;
  $('sgN2').textContent = a.n >= s.cfg.SIG_MIN_N ? 'data cukup' : 'butuh ' + s.cfg.SIG_MIN_N + ' agar bisa dipercaya';
  $('sgW').textContent = a.w || 0; $('sgW2').textContent = 'rata ' + P(a.avg_win == null ? null : a.avg_win - 2 * s.cfg.FEE);
  $('sgL').textContent = a.l || 0; $('sgL2').textContent = 'rugi rata ' + P(a.avg_loss == null ? null : a.avg_loss - 2 * s.cfg.FEE);
  $('sgT').textContent = a.t || 0;
  const head = '<div class="srow h"><span>kelompok</span><span>sinyal</span><span>akurasi</span><span>hasil</span></div>';
  const row = (name, r) => {
    const ac = acc(r);
    return '<div class="srow"><span>' + esc(name) + (ac != null ? '<div class="bar2"><i style="width:' + (ac * 100).toFixed(0) + '%"></i></div>' : '') + '</span><span>' + r.n + (r.n < s.cfg.SIG_MIN_N ? '*' : '') + '</span>' +
      '<span>' + (ac != null ? (ac * 100).toFixed(0) + '%' : '–') + '</span><span class="' + ((r.avg_ret || 0) - 2 * s.cfg.FEE >= 0 ? 'up' : 'down') + '">' + P(r.avg_ret == null ? null : r.avg_ret - 2 * s.cfg.FEE) + '</span></div>';
  };
  const order = ['2-5x', '5-10x', '10x+'];
  const grp = (g.grp || []).slice().sort((x, y) => order.indexOf(x.grp) - order.indexOf(y.grp));
  $('sgGrp').innerHTML = grp.length ? head + grp.map((r) => row('vol ' + r.grp.replace('x', '×'), r)).join('') : '<div class="empty">Belum ada sinyal yang selesai.</div>';
  const lo = ['KUAT', 'SEDANG', 'LEMAH'];
  const lb = (g.lbl || []).slice().sort((x, y) => lo.indexOf(x.lbl) - lo.indexOf(y.lbl));
  $('sgLbl').innerHTML = lb.length ? head + lb.map((r) => row('skor ' + r.lbl, r)).join('') : '<div class="empty">Belum ada sinyal berskor yang selesai.</div>';
  const rug = g.rug || [];
  $('sgRug').innerHTML = rug.length ? head + rug.map((r) => row(r.rug ? 'lolos rug check' : 'diblokir rug check', r)).join('') : '<div class="empty">Belum ada data.</div>';
  const fak = g.fak || [];
  $('sgFak').innerHTML = fak.length ? head + fak.slice().sort((a, b) => b.ok - a.ok).map((r) => row(r.ok ? 'lolos filter akurasi' : 'tidak lolos (diblokir)', r)).join('') : '<div class="empty">Belum ada data.</div>';
  const pend = g.pending || [];
  $('sgPn').textContent = pend.length;
  $('sgPend').innerHTML = pend.length ? pend.map((p) =>
    '<div class="srow"><span><b>$' + esc(sym(p.pair)) + '</b> <span style="color:var(--mute);font-size:10.5px">' + tm(p.ts) + ' · vol ' + p.mult.toFixed(1) + '×' + (p.taken ? ' · dibeli' : '') + '</span>' + (p.lbl ? '<span class="sc ' + p.lbl + '">' + p.score + '</span>' : '') + '</span>' +
    '<span class="up">' + P(p.max_gain) + '</span><span class="down">' + P(p.max_dd) + '</span><span class="' + ((p.ret || 0) >= 0 ? 'up' : 'down') + '">' + P(p.ret) + '</span></div>').join('') : '<div class="empty">Belum ada. Sinyal baru dicatat tiap kali Scanner memberi FLAG.</div>';
  const SC = {WIN: 'var(--green)', LOSS: 'var(--red)', TIMEOUT: 'var(--mute)'};
  const rec = g.recent || [];
  $('sgRec').innerHTML = rec.length ? rec.map((p) =>
    '<div class="srow"><span><b>$' + esc(sym(p.pair)) + '</b> <span style="color:var(--mute);font-size:10.5px">' + tm(p.ts) + ' · vol ' + p.mult.toFixed(1) + '×</span></span>' +
    '<span></span><span><span class="st2" style="color:' + SC[p.status] + '">' + (p.status === 'WIN' ? 'TP' : p.status === 'LOSS' ? 'SL' : 'WAKTU') + '</span></span><span class="' + ((p.ret || 0) >= 0 ? 'up' : 'down') + '">' + P(p.ret) + '</span></div>').join('') : '<div class="empty">Belum ada hasil.</div>';
  $('accBtn').textContent = 'filter akurasi: ' + (s.acc_min ? 'AKTIF ≥ ' + (s.acc_min * 100).toFixed(0) + '%' : 'MATI') + ' (ketuk untuk ganti)';
  $('accBtn').style.borderColor = s.acc_min ? 'var(--green)' : '';
  $('sgNote').textContent = 'Akurasi = sinyal uji yang keluar untung setelah fee (TP +' + (s.cfg.TP * 100).toFixed(0) + '%, SL -' + (s.cfg.SL * 100).toFixed(1) + '%, trailing) dalam 12 jam, dicek tiap 5 menit. Semua angka hasil sudah dipotong fee ' + (s.cfg.FEE * 200).toFixed(1) + '%. * = data belum cukup. Kalau filter aktif, bot hanya membeli sinyal dari kelompok yang akurasinya sudah terbukti dengan minimal ' + s.cfg.SIG_MIN_N + ' sinyal.';
  $('sgAge').textContent = s.cycle && s.cycle.ts ? tm(s.cycle.ts) : '';
}

function renderRamai(s){
  const c = s.cycle || {}, now = c.ramai || [], hist = (c.ramaiHist || []).filter((x) => !now.some((y) => y.pair === x.pair));
  const row = (x, jam) => '<div class="srow gklik" data-gk="' + esc(sym(x.pair)) + '" data-gp="KRIPTO" style="grid-template-columns:minmax(0,1fr) 64px 74px 52px;cursor:pointer"><span><b>$' + esc(sym(x.pair)) + '</b> <span style="color:var(--mute);font-size:10.5px">' + (jam ? tm(x.ts) : 'dlm ' + esc(x.dlm)) + '</span></span><span class="up">' + pct(x.naik) + '</span><span style="color:#ff9a4a">' + Math.round(x.ratio * 100) + '% beli</span><span>' + x.mult.toFixed(1) + '\xD7</span></div>';
  $('rmAge').textContent = c.ts ? tm(c.ts) : '';
  $('rmNow').innerHTML = now.length ? now.map((x) => row(x, false)).join('') : '<div class="empty">Belum ada koin yang cocok saat ini.</div>';
  $('rmHist').innerHTML = hist.length ? '<div class="sh">Pemberitahuan sebelumnya</div>' + hist.map((x) => row(x, true)).join('') : '';
}

function pnlToday(s){
  const d0 = new Date(new Date().toLocaleString('en-US', {timeZone: 'Asia/Jakarta'})); d0.setHours(0, 0, 0, 0);
  const off = new Date().getTime() - new Date(new Date().toLocaleString('en-US', {timeZone: 'Asia/Jakarta'})).getTime();
  const start = d0.getTime() + off;
  let base = null;
  for (const e of s.equity_curve) { if (e.ts < start) base = e.equity; }
  if (base == null) base = s.equity_curve.length ? s.equity_curve[0].equity : s.start_equity;
  return base > 0 ? s.equity / base - 1 : 0;
}

function render(s){
  S = s; hlPasang(s);
  if (s.kurs_usd > 0) KURS = s.kurs_usd;
  try { ptRender(s); } catch (e) {}
  const run = s.running;
  $('toggle').textContent = run ? '❚❚' : '▶';
  $('toggle').classList.toggle('off', !run);
  $('status').classList.toggle('off', !run);
  $('eq').textContent = idr(s.equity);
  const SA = s.statsAll || { ...s.stats, open: s.open.length }; // semua robot (satu modal)
  $('tr').textContent = SA.trades + (SA.open || 0); // semua transaksi: selesai + masih dipegang
  $('wn').textContent = SA.wins;
  $('ls').textContent = SA.losses;
  $('pl').textContent = sidr(SA.pnl);
  $('pl').className = SA.pnl >= 0 ? 'up' : 'down';
  const err = $('err');
  if (s.last_error) { err.style.display = 'block'; err.textContent = 'Harga belum bisa diambil, bot mencoba lagi otomatis di siklus berikutnya (tiap 5 menit). Detail: ' + s.last_error; } else err.style.display = 'none';

  // KPI (data asli)
  const sa = (s.sig && s.sig.all) || {};
  renderBrief(s.brief);
  { const bh = s.btc_hati, el = $('btcHati'); if (bh && bh.on) { const stop = bh.tajam ? 'Bot Utama, Trader, Bollinger, MACD, AI Score, Robot Paus' : bh.harian ? 'Bot Utama, Trader, Bollinger, MACD' : '';
      const jalan = bh.tajam ? 'HOLD (setengah ukuran)' : bh.harian ? 'HOLD, AI Score (hanya BUY KUAT), Robot Paus · semuanya setengah ukuran' : 'semua robot, setengah ukuran · AI Score hanya BUY KUAT';
      el.innerHTML = '⚠️ <b style="color:#ff8aa5">BTC TURUN · MODE HATI-HATI</b><br>' + esc(bh.alasan) + (bh.tajam ? ' · turun tajam' : '') +
        (stop ? '<br><span style="color:#ff8aa5">⛔ Berhenti beli: ' + stop + '</span>' : '') +
        '<br><span style="color:#5dffa5">✅ Masih beli: ' + jalan + '</span>' +
        '<br><span style="color:var(--mute)">Posisi yang sudah dipegang tetap dijaga SL & target. Beli manual sebaiknya nominal kecil.</span>'; el.style.display = ''; } else el.style.display = 'none'; }
  $('kAcc').textContent = sa.n ? (sa.w / sa.n * 100).toFixed(1) + '%' : '–';
  $('kAccN').textContent = sa.n ? 'dari ' + sa.n + ' sinyal' + (sa.n < s.cfg.SIG_MIN_N ? ' (belum cukup)' : '') : 'mengumpulkan data…';
  renderSig(s);
  renderGuards(s);
  renderHold(s);
  try { renderHSaham(s.hsaham); } catch (e) {}
  try { dpRender(); } catch (e) {}
  try { renderAntre(s); } catch (e) { console.error(e); }
  const pd = pnlToday(s);
  $('kDay').textContent = pct(pd); $('kDay').className = pd >= 0 ? 'up' : 'down';
  const SA2 = s.statsAll || { ...s.stats, open: s.open.length };
  $('kTot').textContent = SA2.trades + SA2.open;
  $('kWr').textContent = SA2.trades ? (SA2.wins / SA2.trades * 100).toFixed(1) + '%' : '–';

  agentCards(s);
  renderRamai(s);

  const c = s.cycle || {};
  // watchlist
  const w = c.watch || [];
  $('watch').innerHTML = w.length ? w.map((t) => {
    const k = sym(t.pair);
    return '<div class="wrow klik" data-gk="' + esc(k) + '" data-gp="KRIPTO"><span class="ci" style="--c:' + (COIN[k] || '#3b4a8a') + '">' + esc(k.slice(0, 4)) + '</span>' +
      '<b>' + esc(k) + '/IDR</b><span class="px">' + wprice(t.last) + '</span>' +
      '<span class="ch ' + (t.chg24 >= 0 ? 'up' : 'down') + '">' + pct(t.chg24) + '</span></div>';
  }).join('') : '<div class="empty">Menunggu siklus berikutnya untuk memuat harga…</div>';
  $('wage').textContent = c.ts ? tm(c.ts) : '';

  renderPump(c.pump);
  renderMtf(s.mtf);
  renderBb(s.bb);
  renderSaham(s.saham);
  renderMacd(s.macd);
  renderAis(s.ais);
  renderPaus(s.paus);
  try { renderDokter(s.dokter); } catch (e) { console.error(e); }
  try { renderSeller(s.seller); } catch (e) { console.error(e); }
  try { renderWatchSaham(s); } catch (e) { console.error(e); }
  try { renderTrans(s); } catch (e) { console.error(e); }
  $('flow').innerHTML = (c.top || []).map((t) =>
    '<div class="chip' + (t.flag ? ' flag' : '') + '"><b>$' + esc(sym(t.pair)) + '</b>' + (t.lbl ? '<span class="sc ' + t.lbl + '">' + t.score + '</span>' : '') +
    '<small>vol ' + (t.mult != null ? t.mult.toFixed(1) + '×' : '–') + ' · 15m ' + pct(t.chg15) + '</small>' +
    '<small>spread ' + pct(t.spread) + (t.flag ? ' · <b style="color:var(--scan)">FLAG</b>' : '') + '</small></div>'
  ).join('') || '<div class="chip">menunggu siklus pertama…</div>';
  $('age').textContent = c.ts ? 'siklus ' + tm(c.ts) : '';
  $('pf').textContent = c.filtered ?? '–';
  $('pf2').textContent = c.skipped != null ? '+' + c.skipped + ' dilewati' : '';
  $('ps').textContent = Math.round(s.cfg.RISK_PCT * 100) + '% eq';
  $('ps2').textContent = idr(s.equity * s.cfg.RISK_PCT);
  $('pl2').textContent = '#' + s.log_count;
  const d = s.equity - s.start_equity;
  $('pe').textContent = sidr(d);
  $('pe').className = d >= 0 ? 'up' : 'down';

  // trades
  $('opn').textContent = s.open.length ? s.open.length + ' OPEN' : '';
  const nSemua = s.open.length + ((s.mtf && s.mtf.open) || []).length + ((s.bb && s.bb.open) || []).length + ((s.saham && s.saham.open) || []).length + ((s.macd && s.macd.open) || []).length + ((s.ais && s.ais.open) || []).length + ((s.paus && s.paus.open) || []).length; // bot utama + trader 1J/1H/1M + Bollinger
  $('nOpen').textContent = nSemua; $('nOpen').style.display = nSemua ? 'block' : 'none';
  const card = (p, open) => {
    const now = open ? p.bid : p.exit;
    const g = open ? (p.bid / p.entry - 1) : p.pnl_pct;
    // jumlah koin saat beli (setelah jual separuh, qty di database tinggal sisanya)
    const beli = p.part ? p.qty / (1 - s.cfg.PART_FRAC) : p.qty;
    const koin = (x) => Number(x).toLocaleString('id-ID', {maximumFractionDigits: x >= 1000 ? 2 : x >= 1 ? 4 : 8}) + ' ' + esc(sym(p.pair));
    const hasil = open ? (p.part_proceeds || 0) + p.qty * p.bid * (1 - s.cfg.FEE) : p.proceeds;
    const laba = open ? hasil - p.cost : p.pnl;
    return '<div class="trade gklik' + (open ? ' live' : '') + '"' + gAttr(p.pair) + '><div class="t"><b>$' + esc(sym(p.pair)) + ' <span class="lbadge">LONG</span></b>' +
      '<span class="' + (g >= 0 ? 'up' : 'down') + '" style="font-weight:800">' + pct(g) + (open ? ' live' : '') + '</span></div>' +
      '<div class="kv"><span>beli</span><span><b>' + tgl(p.opened_at) + '</b></span>' +
      '<span>jual</span><span><b>' + (open ? 'belum dijual' : tgl(p.closed_at)) + '</b></span>' +
      '<span>lama</span><span>' + lama((open ? Date.now() : p.closed_at) - p.opened_at) + '</span>' +
      '<span>entry</span><span>' + price(p.entry) + '</span>' +
      '<span>exit</span><span>' + (open ? '<span class="up">open</span> · kini ' + price(now) : price(now)) + '</span>' +
      '<span>slip</span><span>' + pct(p.slip_pct) + '</span>' +
      '<span>modal</span><span>' + idr(p.cost) + '</span>' +
      '<span>jumlah</span><span><b>' + koin(beli) + '</b>' + (p.part ? (open ? ' · sisa ' + koin(p.qty) : '') + ' (separuh dijual lebih dulu)' : '') + '</span>' +
      '<span>' + (open ? 'nilai kini' : 'hasil jual') + '</span><span>' + idr(hasil) + '</span>' +
      '</div><div class="laba ' + (laba >= 0 ? 'up' : 'down') + '"><span>' + (laba >= 0 ? 'UNTUNG' : 'RUGI') + '<small>' + (open ? 'jika dijual sekarang, setelah fee' : 'bersih setelah fee') + '</small></span><b>' + sidr(laba) + '<small>' + pct(laba / p.cost) + '</small></b></div><div class="kv">' +
      '<span class="why">alasan</span><span>' + esc(p.entry_reason) + '<br>exit: ' + esc(p.exit_reason || '–') + '</span></div>' +
      (open ? jualBtn('trades', p, laba) + '<div class="pact"><a href="/perintah?aksi=ATUR&pair=' + encodeURIComponent(sym(p.pair)) + '">Atur TP / SL</a></div>' : '') + '</div>';
  };
  $('trades').innerHTML = s.open.map((p) => card(p, true)).join('') + s.closed.slice(0, 5).map((p) => card(p, false)).join('') ||
    '<div class="empty">Belum ada trade. Bot menunggu sinyal lonjakan volume + momentum.</div>';
  $('wl').textContent = s.stats.wins + ' menang / ' + s.stats.losses + ' kalah';

  // kurva ekuitas (% dari modal awal)
  const pts = s.equity_curve.map((e) => e.equity);
  if (pts[pts.length - 1] !== s.equity) pts.push(s.equity);
  if (pts.length < 2) pts.unshift(s.start_equity);
  const P = pts.map((v) => (v / s.start_equity - 1) * 100);
  const up = s.equity >= s.start_equity, col = up ? '#2fe36b' : '#ff4d5e';
  kurvaData(P, up);
  const tp = s.equity / s.start_equity - 1;
  $('cpct').textContent = pct(tp); $('cpct').className = tp >= 0 ? 'up' : 'down';
  $('c0').textContent = 'Awal ' + idr(s.start_equity);
  $('c1').textContent = 'Kini ' + idr(s.equity);

  // sparkline header
  const sp = P.slice(-40); const smn = Math.min(...sp), smx = Math.max(...sp);
  const sy = (v) => 56 - ((v - smn) / ((smx - smn) || 1)) * 50;
  const sl = sp.map((v, i) => (sp.length > 1 ? i / (sp.length - 1) * 130 : 65).toFixed(1) + ',' + sy(v).toFixed(1)).join(' ');
  $('spark').innerHTML = '<polygon fill="' + col + '22" points="0,62 ' + sl + ' 130,62"/><polyline fill="none" stroke="' + col + '" stroke-width="2.5" points="' + sl + '" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 4px ' + col + ')"/>';

  // log
  $('lc').textContent = s.log_count + ' baris';
  $('log').innerHTML = s.log.map((l) =>
    '<div class="row"><span style="color:var(--mute)">' + tm(l.ts) + '</span>' +
    '<span class="a" style="color:' + (ACT_COLORS[l.action] || COLORS[l.agent] || 'var(--ink)') + '">' + esc(l.action) + '</span>' +
    '<span><b>$' + esc(sym(l.pair)) + '</b> <span style="color:var(--mute);font-size:10.5px">' + esc(l.agent) + '</span><em>alasan: ' + esc(String(l.reason).replace(/ \\(virtual\\)/g, '')) + '</em></span></div>'
  ).join('');

  const srcName = 'OKX/KuCoin/Gate';
  // banner "Harga Indodax gagal diambil" dihapus: harga memang hanya dari OKX/KuCoin/Gate
  $('srcTag').textContent = 'EXECUTOR · ' + srcName.toUpperCase();
  $('foot').textContent = 'Paper trading · uang virtual · data ' + srcName + ' · siklus tiap 5 menit · update ' + tm(Date.now());
}

function tick(){
  if (!S) return;
  const sec = Math.max(0, Math.floor((Date.now() - S.started_at) / 1000));
  const h = String(Math.floor(sec / 3600)).padStart(2, '0'), m = String(Math.floor(sec % 3600 / 60)).padStart(2, '0'), ss = String(sec % 60).padStart(2, '0');
  $('stxt').textContent = (S.running ? 'Running' : 'Dijeda') + ' · ' + h + ':' + m + ':' + ss;
}

async function load(){
  try {
    const r = await fetch('/api/state', {cache: 'no-store'});
    const j = await r.json();
    if (!r.ok || j.error) throw new Error(j.error || 'HTTP ' + r.status);
    render(j);
  } catch (e) {
    $('err').style.display = 'block'; $('err').textContent = 'Gagal memuat: ' + e.message; try { K3.mati(e.message); } catch (e2) {}
  }
}

async function runOnce(btn){ btn.disabled = true; await post('/api/run'); btn.disabled = false; load(); }
$('toggle').onclick = async () => { if (await post('/api/toggle')) load(); };
$('runNow').onclick = (ev) => runOnce(ev.currentTarget);
$('qRun').onclick = (ev) => runOnce(ev.currentTarget);
$('accBtn').onclick = async () => { if (await post('/api/accfilter')) load(); };
async function tgTest(ev){
  const btn = ev.currentTarget; btn.disabled = true;
  try {
    const j = await post('/api/tgtest');
    if (j) alert(j.ok ? 'Terkirim! Cek Telegram, HP seharusnya berbunyi.' : 'Gagal: ' + j.error);
  } finally { btn.disabled = false; }
}
$('tgTest').onclick = tgTest;
$('qTg').onclick = tgTest;
$('hTog').onclick = async () => { if (await post('/api/hold/toggle')) load(); };


$('mtTog').onclick = async () => { if (await post('/api/mtf/toggle')) load(); };
$('bbTog').onclick = async () => { if (await post('/api/bb/toggle')) load(); };
$('shTog').onclick = async () => { if (await post('/api/saham/toggle')) load(); };
$('hsTog').onclick = async () => { if (await post('/api/hsaham/toggle')) load(); };
let hsPasar = null;
document.addEventListener('click', (ev) => {
  const row = ev.target.closest ? ev.target.closest('.hsPick') : null; if (!row) return;
  const kode = row.dataset.kode, pasar = row.dataset.pasar;
  grBuka(kode, pasar, { label: '\u{1F6D2} Beli ' + kode + ' untuk HOLD manual', fn: () => { $('hsKode').value = kode; hsPasar = pasar; $('hsKode').scrollIntoView({behavior: 'smooth', block: 'center'}); $('hsNom').focus(); } });
});
$('hsKode').oninput = () => { hsPasar = null; };
$('hsGo').onclick = async (ev) => {
  const btn = ev.currentTarget;
  const kode = $('hsKode').value.trim().toUpperCase(), nom = $('hsNom').value.trim();
  if (!kode) { alert('Isi kode saham dulu, mis. BBCA atau AAPL'); return; }
  if (!nom) { alert('Isi nominal Rp yang mau dibeli'); return; }
  if (!confirm('Beli ' + kode + ' untuk HOLD MANUAL sebesar Rp' + nom + '?\\n\\nPosisi ini TIDAK akan dijual oleh agen AI. Hanya Anda yang bisa menjualnya.')) return;
  const k = getKey(); if (!k) return;
  btn.disabled = true; btn.textContent = 'Membeli\u2026';
  try {
    const r = await fetch('/api/hsaham/beli?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({kode, nominal: nom, pasar: hsPasar})});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
    if (!r.ok || !j.ok) alert(j.error || 'gagal membeli');
    else {
      $('hsKode').value = ''; $('hsNom').value = ''; hsPasar = null; load();
      alert(j.kode + (j.tambah ? ' ditambah ' : ' dibeli ') + (j.pasar === 'ID' ? (j.qty / 100) + ' lot' : j.qty + ' lembar') + ' @ ' + hp(j.harga, j.pasar) + ' = ' + idr(j.nominal) + '.' + (j.bursa_buka ? '' : '\\nBursa tutup: dicatat di harga penutupan terakhir.') + '\\nHanya Anda yang bisa menjualnya.');
    }
  } catch (e) { alert('Gagal: ' + e.message); }
  finally { btn.disabled = false; btn.textContent = 'Beli HOLD manual'; }
};
document.addEventListener('click', async (ev) => {
  const btn = ev.target.closest ? ev.target.closest('.hsJual') : null; if (!btn) return;
  const persen = +btn.dataset.persen || 100, kode = btn.dataset.kode;
  if (!confirm('Jual ' + (persen >= 100 ? 'SEMUA' : persen + '%') + ' ' + kode + ' sekarang di sekitar harga ' + hp(+btn.dataset.kini, btn.dataset.pair) + '?')) return;
  const k = getKey(); if (!k) return;
  const teks = btn.textContent; btn.disabled = true; btn.textContent = 'Menjual\u2026';
  try {
    const r = await fetch('/api/hsaham/jual?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({id: +btn.dataset.id, persen})});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
    if (!r.ok || !j.ok) { alert(j.error || 'gagal menjual'); btn.disabled = false; btn.textContent = teks; }
    else { alert(j.kode + ' terjual @ ' + hp(j.harga, btn.dataset.pair) + ', hasil ' + idr(j.hasil) + '.' + (j.semua ? '\\nTotal ' + (j.pnl >= 0 ? 'untung +' : 'rugi -') + idr(Math.abs(j.pnl)) + ' (' + pct(j.pnl_pct) + ') setelah fee.' : '\\nSisa posisi tetap dipegang.') + (j.bursa_buka ? '' : '\\nBursa tutup: harga penutupan terakhir.')); load(); }
  } catch (e) { alert('gagal: ' + e.message); btn.disabled = false; btn.textContent = teks; }
});
$('mcTog').onclick = async () => { if (await post('/api/macd/toggle')) load(); };
$('aiTog').onclick = async () => { if (await post('/api/ais/toggle')) load(); };
$('paTog').onclick = async () => { if (await post('/api/paus/toggle')) load(); };
$('trBox').onclick = () => txBuka('all');
$('wnBox').onclick = () => txBuka('menang');
$('lsBox').onclick = () => txBuka('kalah');
$('kWr').parentElement.parentElement.style.cursor = 'pointer'; $('kWr').parentElement.parentElement.onclick = () => txBuka('menang');
$('kTot').parentElement.parentElement.style.cursor = 'pointer'; $('kTot').parentElement.parentElement.onclick = () => txBuka('all');
$('txX').onclick = txTutup;
document.querySelectorAll('#txSeg button').forEach((b) => b.onclick = () => { TX_F = b.dataset.f; txRender(); });
document.querySelectorAll('#swSeg button').forEach((b) => b.onclick = () => { SW_PASAR = b.dataset.w; try { localStorage.setItem('kb_swp', SW_PASAR); } catch (e) {} if (S) renderWatchSaham(S); });
document.querySelectorAll('#trSeg button').forEach((b) => b.onclick = () => trPilih(b.dataset.s));

$('hCand').onclick = (ev) => {
  const el = ev.target.closest('[data-koin]'); if (!el) return;
  const koin = el.dataset.koin;
  grBuka(koin, 'KRIPTO', { label: '\u{1F6D2} Beli ' + koin + ' untuk HOLD', fn: () => { $('hbPair').value = koin; $('hbPair').scrollIntoView({behavior: 'smooth', block: 'center'}); $('hbNom').focus(); } });
};
$('hbAntre').onclick = async (ev) => {
  const btn = ev.currentTarget, koin = $('hbPair').value.trim().toUpperCase(), nom = $('hbNom').value.trim(), tgt = $('hbTgt').value.trim();
  if (!koin) { alert('Isi nama koin dulu, mis. SOL'); return; }
  if (!confirm('Masukkan ' + koin + ' ke daftar tunggu?\\nDibeli otomatis saat harga turun ke ' + (tgt ? 'Rp' + tgt : 'support S1') + ', ' + (nom ? 'nominal Rp' + nom : 'bertahap otomatis') + '.')) return;
  btn.disabled = true; btn.textContent = 'Memasang…';
  const j = await antreKirim('/api/hold/antre', {pair: koin, nominal: nom, target: tgt});
  btn.disabled = false; btn.textContent = '⏳ Masuk daftar tunggu';
  if (!j) return;
  $('hbPair').value = ''; $('hbNom').value = ''; $('hbTgt').value = ''; load();
  alert(j.pair + (j.diganti ? ' di daftar tunggu diperbarui' : ' masuk daftar tunggu') + '.\\nDibeli saat harga ≤ ' + price(j.target) + ' (' + (j.jarak * 100).toFixed(1) + '% dari harga kini ' + price(j.harga) + ').\\nBerlaku ' + j.hari + ' hari.');
};
$('hbGo').onclick = async (ev) => {
  const btn = ev.currentTarget;
  if ($('hbTgt').value.trim()) { alert('Harga tunggu terisi. Tekan "Masuk daftar tunggu", atau kosongkan harga tunggu untuk beli sekarang.'); return; }
  const koin = $('hbPair').value.trim().toUpperCase(), nom = $('hbNom').value.trim();
  if (!koin) { alert('Isi nama koin dulu, mis. SOL'); return; }
  const k = getKey(); if (!k) return;
  const c = ((S && S.hold && S.hold.view && S.hold.view.cands) || []).find((x) => sym(x.pair).toUpperCase() === koin);
  const awas = c && c.status === 'TREN TURUN' ? '\\n\\nPerhatian: ' + koin + ' sedang TREN TURUN, HOLD otomatis tidak akan membelinya.' : '';
  const cicil = false;
  if (!confirm('Beli ' + koin + ' untuk HOLD, ' + (nom ? 'nominal Rp' + nom : 'bertahap otomatis') + '?' + awas)) return;
  btn.disabled = true; btn.textContent = 'Membeli…';
  try {
    const r = await fetch('/api/hold/buy?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({pair: koin, nominal: nom, cicil})});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { try { localStorage.removeItem('ak_key'); } catch(e) {} }
    if (!r.ok || !j.ok) alert(j.error || 'gagal membeli');
    else {
      $('hbPair').value = ''; $('hbNom').value = ''; load();
      alert(j.pair + ' dibeli @ ' + price(j.harga) + ' sebesar ' + idr(j.nominal) + '.' + (j.cicil ? '\\nSisa cicilan: ' + Object.keys(j.porsi).map((t) => t + ' ' + price(j.S[+t.slice(1) - 1]) + ' ' + idr(j.porsi[t])).join(', ') + ' (dibeli otomatis saat harga turun ke sana).' : '') + '\\nRobot tidak akan menjualnya, hanya Anda.\\nAcuan jual: ' + j.R.map((v) => price(v)).join(' / ') + '.');
    }
  } catch (e) { alert('Gagal: ' + e.message); }
  finally { btn.disabled = false; btn.textContent = 'Beli untuk HOLD'; }
};
let mJenis = 'paper';
document.querySelectorAll('.seg button').forEach((b) => b.onclick = () => {
  mJenis = b.dataset.j;
  document.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b));
  const asli = mJenis === 'asli';
  $('mNom').style.display = asli ? 'none' : ''; $('mAturan').style.display = asli ? 'none' : 'grid'; $('mHarga').style.display = asli ? '' : 'none'; $('mJml').style.display = asli ? '' : 'none';
  $('mNote').textContent = asli ? 'Uang asli: catat koin yang SUDAH Anda beli sendiri di Indodax. Bot memantau dan mengirim usulan JUAL di halaman Order (dan Telegram) saat TP/SL/trailing. Bot tidak membeli apa pun.' : 'Bot: dibeli di harga sekarang. Kosongkan aturan = pakai aturan bot (TP/SL/trailing/12 jam). Stop loss tetap aktif walau Tahan dicentang.';
});
$('mGo').onclick = async (ev) => {
  const k = getKey(); if (!k) return;
  const body = {jenis: mJenis, pair: $('mPair').value, nominal: $('mNom').value, harga: $('mHarga').value, jumlah: $('mJml').value};
  const vBody = {aksi: 'BELI', pair: $('mPair').value, nominal: $('mNom').value, tp: $('mTp').value, sl: $('mSl').value, jam: $('mJam').value, tahan: $('mTahan').checked};
  if (!body.pair) { alert('Isi nama koin atau saham dulu, mis. BTC atau NVDA'); return; }
  if (!confirm(mJenis === 'asli' ? 'Catat posisi uang asli ' + body.pair.toUpperCase() + '?' : 'Beli ' + body.pair.toUpperCase() + ' sekarang?')) return;
  const btn = ev.currentTarget; btn.disabled = true;
  try {
    const r = await fetch((mJenis === 'asli' ? '/api/manual' : '/api/perintah') + '?key=' + encodeURIComponent(k), {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(mJenis === 'asli' ? body : vBody)});
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { try { localStorage.removeItem('ak_key'); } catch(e) {} alert(j.error || 'gagal'); }
    else if (!j.ok) alert(j.error || 'gagal');
    else { $('mPair').value = ''; $('mNom').value = ''; $('mHarga').value = ''; $('mJml').value = ''; $('mTp').value = ''; $('mSl').value = ''; $('mJam').value = ''; $('mTahan').checked = false;
      alert(j.saham ? 'Saham ' + (j.pasar === 'US' ? 'Amerika' : 'Indonesia') + ' ' + j.kode + ' dibeli: ' + (j.pasar === 'ID' ? (j.qty / 100) + ' lot' : j.qty + ' lembar') + ' · ' + idr(j.nominal) + (j.bursa_buka ? '' : '\\nBursa sedang tutup: dicatat di harga penutupan terakhir.') + '\\nDikelola Robot Saham: TP +6%, SL -3%, maks 21 hari (dicek saat bursa buka).' : 'Tercatat. Bot sekarang memantau posisi ini.'); load(); }
  } finally { btn.disabled = false; }
};
$('reset').onclick = async () => { if (confirm('Reset akun paper ke modal awal? Semua trade & log dihapus.')) { if (await post('/api/reset')) load(); } };

// ---- Tab bawah (HP) ----
function show(t){
  document.querySelectorAll('[data-tab]').forEach((el) => el.classList.toggle('on', el.dataset.tab === t));
  document.querySelectorAll('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.go === t));
  try { localStorage.setItem('kb_tab', t); } catch(e) {}
}
document.querySelectorAll('#nav button').forEach((b) => b.onclick = () => { show(b.dataset.go); scrollTo(0, 0); });
document.querySelectorAll('[data-q]').forEach((b) => b.onclick = () => {
  show(b.dataset.q);
  const el = document.querySelector('[data-tab="' + b.dataset.q + '"]');
  if (el && innerWidth >= 760) el.scrollIntoView({behavior: 'smooth'}); else scrollTo(0, 0);
});
let startTab = 'home'; try { startTab = localStorage.getItem('kb_tab') || 'home'; } catch(e) {}
show(startTab);

// ---- Pasang sebagai aplikasi ----
let deferred = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; $('install').style.display = 'block'; });
$('install').onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('install').style.display = 'none'; };
addEventListener('appinstalled', () => { $('install').style.display = 'none'; });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
// ---- Tombol "Pasang di layar HP" (PWA) ----
(function(){
  const sudah = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (sudah) return;
  let tunda = null;
  const b = document.createElement('button');
  b.id = 'pasangApp'; b.textContent = '📲 Pasang di layar HP';
  b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:60;padding:11px 18px;border-radius:999px;border:2px solid #ff3fd8;background:#1a0f2e;color:#fff;font-weight:800;font-size:14px;box-shadow:0 0 16px #ff3fd888';
  const x = document.createElement('span'); x.textContent = '  ✕'; x.style.cssText = 'opacity:.7;margin-left:6px';
  b.appendChild(x);
  let tutup = false; try { tutup = localStorage.getItem('kb_nopasang') === '1'; } catch (e) {}
  x.onclick = (e) => { e.stopPropagation(); b.remove(); try { localStorage.setItem('kb_nopasang', '1'); } catch (er) {} };
  b.onclick = async () => {
    if (tunda) { tunda.prompt(); const r = await tunda.userChoice.catch(() => null); tunda = null; if (r && r.outcome === 'accepted') b.remove(); }
    else alert('Cara memasang:\\n1. Ketuk menu ⋮ di pojok kanan atas Chrome\\n2. Pilih "Tambahkan ke layar utama" atau "Instal aplikasi"\\n3. Ketuk "Instal"\\n\\nIkon Robot AI akan muncul di layar HP dan terbuka penuh seperti aplikasi.');
  };
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); tunda = e; if (!tutup && !b.isConnected) document.body.appendChild(b); });
  addEventListener('appinstalled', () => b.remove());
  // tetap tampilkan (dengan petunjuk manual) bila browser tidak mengirim beforeinstallprompt
  setTimeout(() => { if (!tutup && !b.isConnected) document.body.appendChild(b); }, 4000);
})();

load();
// bot baru punya data tiap 5 menit: cukup muat ulang tiap 1 menit, dan hanya saat layar dibuka (hemat jatah database)
setInterval(() => { if (!document.hidden) load(); }, 60000);
dpRender(); setTimeout(dpMuat, 1200); setInterval(dpMuat, 60000);
setTimeout(muatKhusus, 1500); setInterval(muatKhusus, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
setInterval(tick, 1000);
<\/script>
</body>
</html>`;
export {
  worker_default as default
};
