'use strict';

/* ==========================================================================
   Feeless Perps — Direct Hyperliquid L1 Client (Phantom 26.46.0 Perps UI)
   Live Info + WebSocket + EIP-712 Agent Signing · 0.0000% Builder Fee
   ========================================================================== */

const HL_ARB_BRIDGE2 = '0x2Df1c51E09aECF9cacB7bc98cB1742757f163dF7';
const ARB_NATIVE_USDC = '0xaf88d065e77c8cC2239327C5EDb3A432268e5831';
const ARB_CHAIN_HEX = '0xa4b1';

const ICONS = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  chevRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
  chevDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H9a4 4 0 00-4 4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h11a4 4 0 004-4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  heartPulse: '<svg viewBox="0 0 24 24" fill="#00EC4C"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/><path d="M6.5 12h3l1.5-2.5 2 5 1.5-2.5h3" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4.5A2.5 2.5 0 014.5 2H12v18H4.5A2.5 2.5 0 002 22.5v-18z"/><path d="M22 4.5A2.5 2.5 0 0019.5 2H12v18h7.5a2.5 2.5 0 012.5 2.5v-18z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 14v5a2 2 0 002 2h10a2 2 0 002-2v-5"/></svg>',
  candles: '<svg viewBox="0 0 24 24" fill="none"><path d="M8 4v16" stroke="#00EC4C" stroke-width="1.8" stroke-linecap="round"/><rect x="6" y="8" width="4" height="7" rx="1" fill="#00EC4C"/><path d="M16 5v15" stroke="#FF0029" stroke-width="1.8" stroke-linecap="round"/><rect x="14" y="9" width="4" height="7" rx="1" fill="#FF0029"/></svg>',
  lineChart: '<svg viewBox="0 0 24 24" fill="none" stroke="#00EC4C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16l5-5 4 3 9-8"/></svg>',
  gauge: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 18a9 9 0 1114 0" stroke="#5F9BFF" stroke-width="2.1" stroke-linecap="round"/><path d="M12 13l3.5-4.5" stroke="#EEEEEE" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="13.5" r="1.8" fill="#EEEEEE"/></svg>',
  doubleChev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7l5 5-5 5M13 7l5 5-5 5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="#AB9FF2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>',
  pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.83 2.83 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  backspace: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M16 12h2.5"/></svg>',
  extLink: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  hlBowtie: '<svg viewBox="0 0 24 24" width="13" height="13" fill="#7CE8D6"><path d="M5.2 6.2c2.1 0 3.7 2.4 6.8 2.4s4.7-2.4 6.8-2.4c1.6 0 2.7 1.9 2.7 5.8s-1.1 5.8-2.7 5.8c-2.1 0-3.7-2.4-6.8-2.4s-4.7 2.4-6.8 2.4C3.6 17.8 2.5 15.9 2.5 12s1.1-5.8 2.7-5.8z"/></svg>',
};

const MEME_SYMS = new Set([
  'DOGE', 'kPEPE', 'PEPE', 'WIF', 'kBONK', 'BONK', 'kSHIB', 'SHIB', 'kFLOKI', 'FLOKI',
  'POPCAT', 'FARTCOIN', 'PENGU', 'TRUMP', 'MELANIA', 'MOG', 'BRETT', 'MEW', 'GOAT',
  'PNUT', 'SPX', 'TURBO', 'NEIRO', 'kNEIRO', 'MOODENG', 'CHILLGUY', 'ACT', 'BOME', 'MEME',
]);
const DEFI_SYMS = new Set([
  'HYPE', 'UNI', 'AAVE', 'MKR', 'SKY', 'LDO', 'PENDLE', 'CRV', 'ENA', 'JUP', 'RAY',
  'ONDO', 'MORPHO', 'DYDX', 'GMX', 'COMP', 'SNX', 'CAKE', 'SUSHI', '1INCH', 'EIGEN', 'ETHFI',
]);

const COLOR_PALETTE = ['#F7931A', '#627EEA', '#D91438', '#14F195', '#24344D', '#76B900', '#D4AF37', '#4DA2FF', '#E07A5F', '#9B5DE5'];
function symColor(sym) {
  let h = 0;
  for (let i = 0; i < sym.length; i++) h = (h * 31 + sym.charCodeAt(i)) >>> 0;
  return COLOR_PALETTE[h % COLOR_PALETTE.length];
}

/* ---------- Live Markets Registry ---------- */
let MARKETS = [];
const MARKET_BY_SYM = new Map();
const MARKET_BY_COIN = new Map();

function getMarket(symOrCoin) {
  return MARKET_BY_SYM.get(symOrCoin)
    || MARKET_BY_COIN.get(symOrCoin)
    || MARKETS[0]
    || {
      sym: symOrCoin || 'BTC',
      coin: symOrCoin || 'BTC',
      name: symOrCoin || 'Bitcoin',
      dex: '',
      assetId: 0,
      szDecimals: 4,
      onlyIsolated: false,
      px: 0,
      markPx: 0,
      oraclePx: 0,
      openPx: 0,
      chg: 0,
      vol: 0,
      oi: 0,
      fund: 0,
      maxLev: 20,
      skewL: 50,
      cat: ['most'],
      color: '#F7931A',
      badge: (symOrCoin || 'B').slice(0, 3),
      iconUrl: '',
      iconFailed: true,
      rank: null,
      feeProv: 0.0450,
      about: '',
      candles: {},
      book: null,
      recentTrades: [],
    };
}

/* ---------- Central App State (Perps-Only, Live Hyperliquid) ---------- */
const savedFavs = (() => {
  try { return JSON.parse(localStorage.getItem('feeless_favs') || '["BTC","SP500","SOL","HYPE"]'); }
  catch { return ['BTC', 'SP500', 'SOL', 'HYPE']; }
})();

const state = {
  isTestnet: localStorage.getItem('feeless_network') === 'testnet',
  hlConnected: false,
  loadingMarkets: true,
  submitting: false,

  screen: 'perps',           // 'perps' | 'search' | 'history' | 'asset' | 'position' | 'orderbook'
  category: 'most',          // 'fav' | 'most' | 'gainers' | 'losers' | 'stocks' | 'commodities' | 'fx' | 'memes' | 'defi'
  searchQuery: '',
  favs: new Set(savedFavs),
  activeSym: 'BTC',
  activePosId: null,

  // Chart state
  tf: 'LIVE',                // 'LIVE' | '1D' | '1W' | '1M' | '6M' | '1Y' | 'ALL'
  chartMode: 'candles',      // 'candles' | 'line'
  candleInterval: '5m',
  scrubIdx: null,
  loadingCandles: false,

  // Orderbook settings
  obTickIdx: 0,              // maps to Hyperliquid nSigFigs [5, 4, 3, 2]
  obUnitUsd: true,

  // Connected Wallet & Hyperliquid Account State
  discoveredProviders: [],   // EIP-6963 + injected providers: { id, name, icon, provider }
  wallet: {
    address: null,           // Master Hyperliquid 0x... address
    mode: null,              // 'injected' | 'apiAgent' | 'directKey' | 'watch'
    walletName: null,
    provider: null,
    agentKey: null,          // 0x... local or imported agent private key
    agentAddress: null,
    agentApproved: false,
    directKey: null,         // 0x... if mode === 'directKey'
    abstraction: 'default',  // 'unifiedAccount' | 'portfolioMargin' | 'disabled' | 'default'
    crossFeePct: 0.0450,
    addFeePct: 0.0150,
  },

  // Live Account Balances
  perpsCash: 0,              // Total withdrawable Perps USDC
  nativeWithdrawable: 0,
  xyzWithdrawable: 0,
  nativeAccountVal: 0,
  xyzAccountVal: 0,
  spotUsdc: 0,               // Hyperliquid Spot USDC available
  arbUsdc: 0,                // Arbitrum One native USDC balance
  depositSource: 'arbitrum', // 'arbitrum' | 'spot'

  positions: [],
  openOrders: [],
  triggerOrders: [],
  history: [],

  // Overlays & Modals
  mover: null,
  inlineLevOpen: false,
  dismissedAutoClosePrompt: false,
  modal: null,
  confirmation: null,
};

/* ---------- Formatting & Financial Math ---------- */
const fmt = (n, d = 2) => Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtUsd = (n, d = 2) => (n < 0 ? '-' : '') + '$' + fmt(Math.abs(n), d);
const fmtSignedUsd = (n, d = 2) => (n >= 0 ? '+' : '-') + '$' + fmt(Math.abs(n), d);
function fmtPx(p) {
  const v = Number(p || 0);
  if (v >= 10000) return fmt(v, 1);
  if (v >= 100) return fmt(v, 2);
  if (v >= 1) return fmt(v, 3);
  if (v >= 0.01) return fmt(v, 4);
  return fmt(v, 6);
}
function fmtSize(sz) {
  const n = Number(sz || 0);
  if (n >= 100) return fmt(n, 2);
  if (n >= 1) return Number(n.toFixed(4)).toString();
  return Number(n.toFixed(5)).toString();
}
const fmtPct = n => (n >= 0 ? '+' : '') + Number(n || 0).toFixed(2) + '%';
function fmtAbbr(n) {
  const v = Number(n || 0);
  if (v >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
  if (v >= 1e6) return '$' + (v / 1e6).toFixed(1) + 'M';
  if (v >= 1e3) return '$' + (v / 1e3).toFixed(1) + 'K';
  return '$' + v.toFixed(0);
}
const shortAddr = a => a ? `${a.slice(0, 6)}…${a.slice(-4)}` : '';

function fmtDateShort(ts) {
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function fmtDateFull(ts) {
  const d = new Date(ts);
  const datePart = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const timePart = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase();
  return `${datePart} at ${timePart}`;
}
function fmtMonthHeading(ts) {
  const d = new Date(ts);
  const now = new Date();
  return d.getFullYear() === now.getFullYear()
    ? d.toLocaleDateString('en-US', { month: 'long' })
    : d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}
function nextFundingSeconds() {
  return 3600 - (Math.floor(Date.now() / 1000) % 3600);
}
function formatCountdown(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function posMarket(pos) {
  return MARKET_BY_COIN.get(pos.coin) || MARKET_BY_SYM.get(pos.sym) || null;
}
function posNotional(pos) {
  const m = posMarket(pos);
  if (pos.posValSnap != null && pos.posValSnap > 0) {
    if (!m || !m.px || !pos.midPxSnap) return pos.posValSnap;
    return Math.max(0, pos.posValSnap + (m.px - pos.midPxSnap) * pos.size);
  }
  return pos.size * ((m && m.px) || pos.entry);
}
function posPnl(pos) {
  const m = posMarket(pos);
  if (pos.uPnlSnap != null) {
    if (!m || !m.px || !pos.midPxSnap) return pos.uPnlSnap;
    const diff = (m.px - pos.midPxSnap) * pos.size;
    return pos.uPnlSnap + (pos.side === 'long' ? diff : -diff);
  }
  if (!m || !m.px) return 0;
  const diff = (m.px - pos.entry) * pos.size;
  return pos.side === 'long' ? diff : -diff;
}
function posEquity(pos) {
  const baseMargin = pos.allocatedMargin != null ? pos.allocatedMargin : pos.margin;
  return Math.max(0, baseMargin + posPnl(pos));
}
function posRoe(pos) {
  const pnl = posPnl(pos);
  if (pos.roeSnap != null && pos.uPnlSnap != null) {
    const denom = Math.max(0.01, pos.margin || ((pos.size * pos.entry) / Math.max(1, pos.lev)));
    return pos.roeSnap + ((pnl - pos.uPnlSnap) / denom) * 100;
  }
  return (pnl / Math.max(0.01, pos.margin)) * 100;
}
function posLiq(pos) {
  if (pos.liqPx && pos.liqPx > 0) return pos.liqPx;
  const maint = 0.90 / Math.max(1, pos.lev);
  return pos.side === 'long'
    ? Math.max(0.0001, pos.entry * (1 - maint))
    : pos.entry * (1 + maint);
}
function posBufferPct(pos) {
  const m = getMarket(pos.sym);
  const liq = posLiq(pos);
  if (!liq || !m.px) return 99;
  const dist = Math.abs(m.px - liq) / m.px;
  return Math.max(1, Math.min(99, Math.round(dist * 100)));
}

function accountTotals() {
  let marginLocked = 0;
  let uPnl = 0;
  let uPnlDelta = 0;
  let positionsValue = 0;
  for (const p of state.positions) {
    const pnl = posPnl(p);
    marginLocked += p.margin;
    uPnl += pnl;
    uPnlDelta += pnl - (p.uPnlSnap ?? pnl);
    positionsValue += posEquity(p);
  }
  let ordersLocked = 0;
  for (const o of state.openOrders) ordersLocked += o.margin;

  const unified = state.wallet.abstraction === 'unifiedAccount' || state.wallet.abstraction === 'portfolioMargin';
  const clearinghouseAcctVal = state.nativeAccountVal + state.xyzAccountVal;
  const availExtra = unified ? state.spotUsdc : 0;
  const hasClearinghouseVal = clearinghouseAcctVal > 0 || state.positions.length === 0;
  const perpsTotal = state.wallet.address
    ? Math.max(0, hasClearinghouseVal
        ? clearinghouseAcctVal + availExtra + uPnlDelta
        : positionsValue + state.perpsCash + availExtra)
    : 0;
  return { marginLocked, ordersLocked, uPnl, positionsValue, perpsTotal };
}

function availableForDex(dex) {
  const unified = state.wallet.abstraction === 'unifiedAccount' || state.wallet.abstraction === 'portfolioMargin';
  if (unified) return state.perpsCash + state.spotUsdc;
  if (dex === 'xyz') {
    // Can auto-enable Unified Account if 'default', or use xyz withdrawable + main withdrawable
    if (state.wallet.abstraction === 'default') return state.xyzWithdrawable + state.nativeWithdrawable + state.spotUsdc;
    return state.xyzWithdrawable;
  }
  return state.nativeWithdrawable;
}

/* ==========================================================================
   Hyperliquid Transport, Market Bootstrap, WebSocket Streams, & Wallet Engine
   ========================================================================== */

let hlHttp = null;
let hlWs = null;
let hlInfo = null;
let hlSubs = null;
let arbPublic = null;

let activeSubs = {
  midsMain: null,
  midsXyz: null,
  l2Book: null,
  l2Key: '',
  candle: null,
  candleKey: '',
  userFills: null,
  orderUpdates: null,
  userKey: '',
};

async function clearSubscription(key) {
  const sub = activeSubs[key];
  activeSubs[key] = null;
  if (sub && typeof sub.unsubscribe === 'function') {
    try { await sub.unsubscribe(); } catch {}
  }
}

function discoverWallets() {
  const seen = new Set();
  const addProvider = (id, name, icon, provider) => {
    if (!provider || seen.has(provider)) return;
    seen.add(provider);
    state.discoveredProviders.push({ id, name, icon, provider });
  };

  window.addEventListener('eip6963:announceProvider', ev => {
    const d = ev.detail;
    if (d && d.provider && d.info) {
      addProvider(d.info.rdns || d.info.uuid, d.info.name, d.info.icon, d.provider);
      // Put Phantom first if discovered
      state.discoveredProviders.sort((a, b) => (b.name.toLowerCase().includes('phantom') ? 1 : 0) - (a.name.toLowerCase().includes('phantom') ? 1 : 0));
      if (state.modal?.kind === 'wallet') renderModalOnly(true);
    }
  });
  window.dispatchEvent(new Event('eip6963:requestProvider'));

  if (window.phantom?.ethereum) {
    addProvider('app.phantom', 'Phantom', '', window.phantom.ethereum);
  }
  if (window.ethereum) {
    const name = window.ethereum.isPhantom ? 'Phantom'
      : window.ethereum.isRabby ? 'Rabby Wallet'
      : window.ethereum.isMetaMask ? 'MetaMask'
      : window.ethereum.isCoinbaseWallet ? 'Coinbase Wallet'
      : 'Browser Wallet';
    addProvider('injected', name, '', window.ethereum);
  }
}

function buildMarketEntry({ u, ctx, assetId, dex, rawCat, nativeSyms }) {
  if (!u || !ctx || u.isDelisted) return null;
  const markPx = parseFloat(ctx.markPx || 0);
  const midPx = parseFloat(ctx.midPx || ctx.markPx || 0);
  const px = midPx > 0 ? midPx : markPx;
  if (!(px > 0)) return null;

  const coin = u.name; // e.g. 'BTC' or 'xyz:SP500'
  const baseTicker = coin.includes(':') ? coin.split(':')[1] : coin;
  const sym = (dex && nativeSyms.has(baseTicker)) ? coin : baseTicker;
  const openPx = parseFloat(ctx.prevDayPx || px) || px;
  const chg = openPx > 0 ? ((px / openPx) - 1) * 100 : 0;
  const vol = parseFloat(ctx.dayNtlVlm || 0);
  const oiBase = parseFloat(ctx.openInterest || 0);
  const oi = oiBase * markPx;
  if (vol <= 0 && oi <= 0) return null;

  const fund = parseFloat(ctx.funding || 0) * 100; // hourly %
  const cats = [];
  const cLower = (rawCat || '').toLowerCase();
  if (cLower === 'stocks' || cLower === 'stock' || cLower === 'preipo' || cLower === 'indices') cats.push('stocks');
  if (cLower === 'commodities') cats.push('commodities');
  if (cLower === 'fx' || cLower === 'rates') cats.push('fx');
  if (MEME_SYMS.has(coin) || MEME_SYMS.has(sym)) cats.push('memes');
  if (DEFI_SYMS.has(coin) || DEFI_SYMS.has(sym)) cats.push('defi');

  const prem = parseFloat(ctx.premium || 0);
  const skewL = Math.max(22, Math.min(78, Math.round(50 + prem * 4200 + (fund >= 0 ? 3 : -3))));
  const growth = u.growthMode === 'enabled';
  const feeProv = growth ? 0.0090 : (state.wallet.crossFeePct || 0.0450);

  const descType = dex === 'xyz'
    ? `Hyperliquid HIP-3 perpetual contract (${coin}) settled in USDC with up to ${u.maxLeverage}x leverage and 0.0000% Feeless builder fee.`
    : `${sym}-USD perpetual futures contract on Hyperliquid L1 settled in USDC with up to ${u.maxLeverage}x leverage and 0.0000% Feeless builder fee.`;

  const prev = MARKET_BY_COIN.get(coin);
  return {
    sym,
    coin,
    name: sym,
    dex,
    assetId,
    szDecimals: u.szDecimals ?? 3,
    onlyIsolated: !!u.onlyIsolated,
    growthMode: growth,
    px,
    markPx,
    oraclePx: parseFloat(ctx.oraclePx || markPx),
    openPx,
    chg,
    vol,
    oi,
    fund,
    impactPxs: ctx.impactPxs ? [parseFloat(ctx.impactPxs[0]), parseFloat(ctx.impactPxs[1])] : null,
    maxLev: u.maxLeverage || 20,
    skewL,
    cat: cats,
    color: symColor(sym),
    badge: sym.replace(/^k/, '').slice(0, 3).toUpperCase(),
    iconUrl: `https://app.hyperliquid.xyz/coins/${encodeURIComponent(coin)}.svg`,
    iconFailed: prev ? prev.iconFailed : false,
    rank: null,
    feeProv,
    about: descType,
    candles: prev ? prev.candles : {},
    book: prev ? prev.book : null,
    recentTrades: prev ? prev.recentTrades : [],
  };
}

async function refreshMarketsMeta() {
  if (!hlInfo) return;
  const [dexs, mainPair, catPairs] = await Promise.all([
    hlInfo.perpDexs().catch(() => [null]),
    hlInfo.metaAndAssetCtxs(),
    hlInfo.perpCategories().catch(() => []),
  ]);

  const catMap = new Map(Array.isArray(catPairs) ? catPairs : []);
  const xyzIdx = Array.isArray(dexs) ? dexs.findIndex(d => d && d.name === 'xyz') : -1;
  let xyzPair = null;
  if (xyzIdx > 0) {
    xyzPair = await hlInfo.metaAndAssetCtxs({ dex: 'xyz' }).catch(() => null);
  }

  const list = [];
  const nativeSyms = new Set();
  const [m0, c0] = mainPair;
  m0.universe.forEach(u => { if (u && !u.isDelisted) nativeSyms.add(u.name); });

  m0.universe.forEach((u, idx) => {
    const item = buildMarketEntry({
      u,
      ctx: c0[idx],
      assetId: idx,
      dex: '',
      rawCat: catMap.get(u.name),
      nativeSyms,
    });
    if (item) list.push(item);
  });

  if (xyzPair && xyzIdx > 0) {
    const [mx, cx] = xyzPair;
    const baseOffset = 100000 + xyzIdx * 10000;
    mx.universe.forEach((u, idx) => {
      const item = buildMarketEntry({
        u,
        ctx: cx[idx],
        assetId: baseOffset + idx,
        dex: 'xyz',
        rawCat: catMap.get(u.name),
        nativeSyms,
      });
      if (item) list.push(item);
    });
  }

  list.sort((a, b) => b.vol - a.vol);
  list.forEach((m, i) => { m.rank = i < 3 ? i + 1 : null; });

  MARKETS = list;
  MARKET_BY_SYM.clear();
  MARKET_BY_COIN.clear();
  for (const m of list) {
    MARKET_BY_SYM.set(m.sym, m);
    MARKET_BY_COIN.set(m.coin, m);
  }

  if (!MARKET_BY_SYM.has(state.activeSym) && list.length) {
    state.activeSym = MARKET_BY_SYM.has('SP500') ? 'SP500' : list[0].sym;
  }
  state.loadingMarkets = false;
  state.hlConnected = true;
}

let midRafPending = false;
function handleLiveMids(midsObj) {
  if (!midsObj) return;
  let touchedActive = false;
  for (const [coin, pxStr] of Object.entries(midsObj)) {
    const m = MARKET_BY_COIN.get(coin);
    if (!m) continue;
    const px = parseFloat(pxStr);
    if (!(px > 0)) continue;
    m.px = px;
    if (m.openPx > 0) m.chg = ((px / m.openPx) - 1) * 100;

    // Update live tip of cached candles
    for (const key of Object.keys(m.candles)) {
      const arr = m.candles[key];
      if (arr && arr.length) {
        const last = arr[arr.length - 1];
        last.c = px;
        if (px > last.h) last.h = px;
        if (px < last.l) last.l = px;
      }
    }
    if (m.sym === state.activeSym) touchedActive = true;
  }

  if (!midRafPending) {
    midRafPending = true;
    requestAnimationFrame(() => {
      midRafPending = false;
      patchLivePricesInDOM(touchedActive);
    });
  }
}

function patchLivePricesInDOM(touchedActive) {
  if (state.mover && state.mover.sym) {
    const hp = document.getElementById('mover-hdr-px');
    if (hp) hp.textContent = 'Price $' + fmtPx(getMarket(state.mover.sym).px);
  }
  if (state.mover || state.modal || state.confirmation) return;

  const tot = accountTotals();
  if (state.screen === 'perps' || state.screen === 'search') {
    const pb = document.getElementById('perps-hero-bal');
    if (pb) pb.textContent = fmtUsd(tot.perpsTotal);
    document.querySelectorAll('[data-px]').forEach(el => {
      const m = MARKET_BY_SYM.get(el.getAttribute('data-px'));
      if (m) el.textContent = '$' + fmtPx(m.px);
    });
    document.querySelectorAll('[data-chg]').forEach(el => {
      const m = MARKET_BY_SYM.get(el.getAttribute('data-chg'));
      if (m) {
        el.textContent = fmtPct(m.chg);
        el.className = 'market-chg num ' + (m.chg >= 0 ? 'up' : 'down');
      }
    });
    state.positions.forEach(p => {
      const eqEl = document.querySelector(`[data-pos-eq="${p.id}"]`);
      const pnEl = document.querySelector(`[data-pos-pnl="${p.id}"]`);
      const pnl = posPnl(p);
      if (eqEl) eqEl.textContent = fmtUsd(posEquity(p));
      if (pnEl) {
        pnEl.textContent = fmtSignedUsd(pnl);
        pnEl.className = 'num ' + (pnl >= 0 ? 'up' : 'down');
      }
    });
  } else if (state.screen === 'asset' && state.scrubIdx === null && touchedActive) {
    const m = getMarket(state.activeSym);
    const pEl = document.getElementById('asset-live-px');
    const cEl = document.getElementById('asset-live-chg');
    if (pEl) pEl.textContent = '$' + fmtPx(m.px);
    if (cEl) {
      cEl.textContent = `${fmtSignedUsd(m.px - m.openPx)} (${fmtPct(m.chg)})`;
      cEl.className = 'asset-change num ' + (m.chg >= 0 ? 'up' : 'down');
    }
    drawMainChart();
  } else if (state.screen === 'position' && state.scrubIdx === null) {
    const pos = state.positions.find(p => p.id === state.activePosId);
    if (pos) {
      const m = getMarket(pos.sym);
      const hp = document.getElementById('pos-hdr-px');
      const eq = document.getElementById('pos-card-eq');
      const pn = document.getElementById('pos-card-pnl');
      const roeEl = document.getElementById('pos-card-roe');
      const pnl = posPnl(pos);
      const roe = posRoe(pos);
      if (hp) hp.textContent = '$' + fmtPx(m.px);
      if (eq) eq.textContent = fmtUsd(posEquity(pos));
      if (pn) {
        pn.textContent = fmtSignedUsd(pnl);
        pn.className = 'num ' + (pnl >= 0 ? 'up' : 'down');
      }
      if (roeEl) roeEl.textContent = fmtPct(roe);
      if (touchedActive) drawMainChart();
    }
  }
}

async function initHyperliquid() {
  try {
    if (hlWs) { try { await hlWs.close(); } catch {} }
    hlHttp = new HL.HttpTransport({ isTestnet: state.isTestnet });
    hlInfo = new HL.InfoClient({ transport: hlHttp });
    arbPublic = HL.createPublicClient({ chain: HL.arbitrum, transport: HL.http() });

    await refreshMarketsMeta();
    renderAll();

    // Start WebSocket live feed
    hlWs = new HL.WebSocketTransport({ isTestnet: state.isTestnet });
    hlSubs = new HL.SubscriptionClient({ transport: hlWs });

    activeSubs.midsMain = await hlSubs.allMids(data => handleLiveMids(data?.mids || data)).catch(() => null);
    if (!state.isTestnet && MARKETS.some(m => m.dex === 'xyz')) {
      activeSubs.midsXyz = await hlSubs.allMids({ dex: 'xyz' }, data => handleLiveMids(data?.mids || data)).catch(() => null);
    }

    syncActiveMarketStreams();

    // Restore persisted wallet session if present
    await restoreSavedWallet();
  } catch (err) {
    console.error('Hyperliquid init error:', err);
    state.loadingMarkets = false;
    showToast('Hyperliquid API connection error — retrying');
    renderAll();
  }
}

/* ---------- Live Candles, L2 Order Book, & Recent Trades ---------- */

function tfConfig(tf, overrideInterval) {
  const now = Date.now();
  const min = 60 * 1000, hr = 3600 * 1000, day = 24 * hr;
  if (overrideInterval) {
    const msMap = { '1m': min, '5m': 5 * min, '15m': 15 * min, '1h': hr, '4h': 4 * hr, '1d': day };
    const step = msMap[overrideInterval] || 5 * min;
    return { interval: overrideInterval, startTime: now - step * 80, endTime: now };
  }
  switch (tf) {
    case 'LIVE': return { interval: '1m', startTime: now - 85 * min, endTime: now };
    case '1D': return { interval: '15m', startTime: now - day, endTime: now };
    case '1W': return { interval: '1h', startTime: now - 7 * day, endTime: now };
    case '1M': return { interval: '4h', startTime: now - 30 * day, endTime: now };
    case '6M': return { interval: '1d', startTime: now - 180 * day, endTime: now };
    case '1Y': return { interval: '1d', startTime: now - 365 * day, endTime: now };
    case 'ALL': return { interval: '1d', startTime: now - 900 * day, endTime: now };
    default: return { interval: '15m', startTime: now - day, endTime: now };
  }
}

const candleInFlight = new Map();

function ensureCandles(m, tf, allowOverride = false) {
  const useOverride = allowOverride && state.customIntervalActive ? state.candleInterval : null;
  const key = useOverride ? `int:${useOverride}` : tf;
  const cached = m.candles[key];
  const staleMs = tf === 'LIVE' ? 20000 : 60000;
  if (!cached || (Date.now() - (cached._ts || 0) > staleMs)) {
    fetchCandlesAsync(m, tf, useOverride, key);
  }
  if (cached && cached.length) return cached;
  // Immediate synthetic single-price baseline until HTTP snapshot resolves (~120ms)
  const p = m.px || 1;
  return [{ t: Date.now() - 60000, o: p, h: p * 1.0005, l: p * 0.9995, c: p }, { t: Date.now(), o: p, h: p * 1.0005, l: p * 0.9995, c: p }];
}

async function fetchCandlesAsync(m, tf, overrideInterval, key) {
  if (!hlInfo || !m.coin) return;
  const lockKey = `${m.coin}|${key}`;
  if (candleInFlight.has(lockKey)) return;
  const cfg = tfConfig(tf, overrideInterval);
  const p = hlInfo.candleSnapshot({
    coin: m.coin,
    interval: cfg.interval,
    startTime: cfg.startTime,
    endTime: cfg.endTime,
  }).then(raw => {
    if (Array.isArray(raw) && raw.length) {
      const bars = raw.map(b => ({
        t: b.t,
        o: parseFloat(b.o),
        h: parseFloat(b.h),
        l: parseFloat(b.l),
        c: parseFloat(b.c),
        v: parseFloat(b.v || 0),
      }));
      bars._ts = Date.now();
      m.candles[key] = bars;
      drawMainChart();
      if (state.modal) drawModalChart();
    }
  }).catch(() => {}).finally(() => {
    candleInFlight.delete(lockKey);
  });
  candleInFlight.set(lockKey, p);
}

function currentObSigFigs() {
  const opts = [5, 4, 3, 2];
  return opts[state.obTickIdx % opts.length];
}

async function syncActiveMarketStreams() {
  if (!hlInfo) return;
  const needMarketStream = state.screen === 'asset' || state.screen === 'orderbook' || state.screen === 'position';
  if (!needMarketStream) return;

  const m = getMarket(state.activeSym);
  if (!m || !m.coin) return;

  // 1. L2 Order Book snapshot + live WS stream
  const nSigFigs = currentObSigFigs();
  const wantBookKey = `${m.coin}|${nSigFigs}`;
  if (activeSubs.l2Key !== wantBookKey) {
    activeSubs.l2Key = wantBookKey;
    await clearSubscription('l2Book');

    const applyBook = data => {
      if (!data || !Array.isArray(data.levels)) return;
      const bids = (data.levels[0] || []).map(l => ({ px: parseFloat(l.px), sz: parseFloat(l.sz), n: l.n }));
      const asks = (data.levels[1] || []).map(l => ({ px: parseFloat(l.px), sz: parseFloat(l.sz), n: l.n }));
      m.book = { bids, asks, time: data.time };
      if (state.screen === 'orderbook' && !state.mover && !state.modal) {
        const box = document.getElementById('ob-ladder');
        if (box) box.innerHTML = buildOrderbookLadderHTML(m);
      } else if (state.screen === 'asset' && !state.mover && !state.modal) {
        const dBox = document.getElementById('asset-depth-box');
        if (dBox) dBox.innerHTML = buildDepthCardInnerHTML(m);
      }
    };

    hlInfo.l2Book({ coin: m.coin, nSigFigs }).then(applyBook).catch(() => {});
    if (hlSubs) {
      activeSubs.l2Book = await hlSubs.l2Book({ coin: m.coin, nSigFigs }, applyBook).catch(() => null);
    }

    // Recent trades snapshot for Asset Detail page
    hlInfo.recentTrades({ coin: m.coin }).then(trades => {
      if (Array.isArray(trades)) {
        m.recentTrades = trades.slice(0, 8);
        const rtBox = document.getElementById('asset-recent-trades');
        if (rtBox && state.screen === 'asset') rtBox.innerHTML = buildRecentTradesHTML(m);
      }
    }).catch(() => {});
  }

  // 2. Live Candle stream for active timeframe
  const useOverride = state.customIntervalActive ? state.candleInterval : null;
  const key = useOverride ? `int:${useOverride}` : state.tf;
  const cfg = tfConfig(state.tf, useOverride);
  const wantCandleKey = `${m.coin}|${cfg.interval}|${key}`;
  if (hlSubs && activeSubs.candleKey !== wantCandleKey) {
    activeSubs.candleKey = wantCandleKey;
    await clearSubscription('candle');
    activeSubs.candle = await hlSubs.candle({ coin: m.coin, interval: cfg.interval }, bar => {
      if (!bar) return;
      const arr = m.candles[key];
      if (!arr || !arr.length) return;
      const parsed = {
        t: bar.t,
        o: parseFloat(bar.o),
        h: parseFloat(bar.h),
        l: parseFloat(bar.l),
        c: parseFloat(bar.c),
        v: parseFloat(bar.v || 0),
      };
      const last = arr[arr.length - 1];
      if (last.t === parsed.t) arr[arr.length - 1] = parsed;
      else arr.push(parsed);
      arr._ts = Date.now();
      if ((state.screen === 'asset' || state.screen === 'position') && !state.mover && !state.modal) {
        drawMainChart();
      }
    }).catch(() => null);
  }
}

/* ==========================================================================
   User Account State, Fills, Ledger, Wallet Connect, & Agent Signing
   ========================================================================== */

function agentStorageKey(addr) {
  return `feeless_agent_v1_${state.isTestnet ? 'testnet' : 'mainnet'}_${addr.toLowerCase()}`;
}

function loadOrCreateLocalAgent(addr) {
  const k = agentStorageKey(addr);
  let pk = localStorage.getItem(k);
  if (!pk || !/^0x[0-9a-fA-F]{64}$/.test(pk)) {
    pk = HL.generatePrivateKey();
    localStorage.setItem(k, pk);
  }
  const acct = HL.privateKeyToAccount(pk);
  return { pk, address: acct.address, account: acct };
}

async function refreshUserState() {
  const user = state.wallet.address;
  if (!hlInfo || !user) return;

  try {
    const hasXyz = !state.isTestnet && MARKETS.some(m => m.dex === 'xyz');
    const [
      chMain,
      chXyz,
      spotSt,
      ooMain,
      ooXyz,
      fills,
      ledger,
      agents,
      abstraction,
      fees,
      arbBalRaw,
    ] = await Promise.all([
      hlInfo.clearinghouseState({ user }).catch(() => null),
      hasXyz ? hlInfo.clearinghouseState({ user, dex: 'xyz' }).catch(() => null) : Promise.resolve(null),
      hlInfo.spotClearinghouseState({ user }).catch(() => null),
      hlInfo.frontendOpenOrders({ user }).catch(() => []),
      hasXyz ? hlInfo.frontendOpenOrders({ user, dex: 'xyz' }).catch(() => []) : Promise.resolve([]),
      hlInfo.userFills({ user, aggregateByTime: true }).catch(() => []),
      hlInfo.userNonFundingLedgerUpdates({ user }).catch(() => []),
      hlInfo.extraAgents({ user }).catch(() => []),
      hlInfo.userAbstraction({ user }).catch(() => 'default'),
      hlInfo.userFees({ user }).catch(() => null),
      (!state.isTestnet && arbPublic)
        ? arbPublic.readContract({
            address: ARB_NATIVE_USDC,
            abi: HL.erc20Abi,
            functionName: 'balanceOf',
            args: [user],
          }).catch(() => 0n)
        : Promise.resolve(0n),
    ]);

    state.wallet.abstraction = abstraction || 'default';
    if (fees && fees.userCrossRate) {
      state.wallet.crossFeePct = parseFloat(fees.userCrossRate) * 100;
      state.wallet.addFeePct = parseFloat(fees.userAddRate || 0) * 100;
    }

    // Check Agent Wallet approval on-chain
    if (state.wallet.mode === 'directKey') {
      state.wallet.agentApproved = true;
    } else if (state.wallet.mode === 'apiAgent' && state.wallet.agentAddress) {
      const ok = Array.isArray(agents) && agents.some(a =>
        a.address.toLowerCase() === state.wallet.agentAddress.toLowerCase() &&
        (!a.validUntil || a.validUntil > Date.now() + 30000)
      );
      state.wallet.agentApproved = ok;
    } else if (state.wallet.mode === 'injected') {
      const ag = loadOrCreateLocalAgent(user);
      state.wallet.agentKey = ag.pk;
      state.wallet.agentAddress = ag.address;
      state.wallet.agentApproved = Array.isArray(agents) && agents.some(a =>
        a.address.toLowerCase() === ag.address.toLowerCase() &&
        (!a.validUntil || a.validUntil > Date.now() + 30000)
      );
    } else {
      state.wallet.agentApproved = false;
    }

    // Balances
    state.nativeWithdrawable = parseFloat(chMain?.withdrawable || 0);
    state.xyzWithdrawable = parseFloat(chXyz?.withdrawable || 0);
    state.nativeAccountVal = parseFloat(chMain?.marginSummary?.accountValue || 0);
    state.xyzAccountVal = parseFloat(chXyz?.marginSummary?.accountValue || 0);
    state.perpsCash = state.nativeWithdrawable + state.xyzWithdrawable;

    const usdcSpotRow = (spotSt?.balances || []).find(b => b.coin === 'USDC');
    state.spotUsdc = usdcSpotRow ? Math.max(0, parseFloat(usdcSpotRow.total || 0) - parseFloat(usdcSpotRow.hold || 0)) : 0;
    state.arbUsdc = Number(HL.formatUnits(arbBalRaw || 0n, 6));

    // Open Orders & Position TP/SL Triggers
    const allOpen = [...(ooMain || []), ...(ooXyz || [])];
    const restingLimits = [];
    const triggers = [];

    for (const o of allOpen) {
      const m = getMarket(o.coin);
      if (o.isTrigger) {
        triggers.push({
          oid: o.oid,
          coin: o.coin,
          sym: m.sym,
          side: o.side, // 'B' or 'A'
          triggerPx: parseFloat(o.triggerPx || o.limitPx || 0),
          isTp: (o.orderType || '').toLowerCase().includes('profit'),
          isSl: (o.orderType || '').toLowerCase().includes('stop'),
          isPositionTpsl: !!o.isPositionTpsl,
        });
      } else {
        const sz = parseFloat(o.sz || 0);
        const lpx = parseFloat(o.limitPx || 0);
        const notional = sz * lpx;
        restingLimits.push({
          id: String(o.oid),
          oid: o.oid,
          coin: o.coin,
          sym: m.sym,
          side: o.side === 'B' ? 'long' : 'short',
          size: sz,
          limitPx: lpx,
          notional,
          lev: 1,
          margin: notional / Math.max(1, m.maxLev || 10),
          reduceOnly: !!o.reduceOnly,
          timestamp: o.timestamp,
        });
      }
    }
    state.openOrders = restingLimits;
    state.triggerOrders = triggers;

    // Positions across Main DEX + HIP-3 xyz DEX
    const rawPositions = [
      ...(chMain?.assetPositions || []),
      ...(chXyz?.assetPositions || []),
    ];
    const parsedPos = [];
    for (const wrap of rawPositions) {
      const p = wrap.position;
      if (!p) continue;
      const szi = parseFloat(p.szi || 0);
      if (Math.abs(szi) === 0) continue;
      const foundM = MARKET_BY_COIN.get(p.coin) || MARKET_BY_SYM.get(p.coin) || null;
      const fallbackSym = p.coin.includes(':') ? p.coin.split(':')[1] : p.coin;
      const m = foundM || getMarket(p.coin);
      const sym = foundM ? foundM.sym : fallbackSym;
      const dex = foundM ? foundM.dex : (p.coin.includes(':') ? p.coin.split(':')[0] : '');
      const side = szi > 0 ? 'long' : 'short';
      const size = Math.abs(szi);
      const posValSnap = parseFloat(p.positionValue || 0);
      const markPxSnap = (size > 0 && posValSnap > 0) ? (posValSnap / size) : ((foundM && (foundM.markPx || foundM.px)) || 0);
      const entry = parseFloat(p.entryPx || markPxSnap || m.px);
      const marginUsedSnap = parseFloat(p.marginUsed || 0);
      const uPnlSnap = parseFloat(p.unrealizedPnl || 0);
      const roeSnap = p.returnOnEquity != null ? parseFloat(p.returnOnEquity) * 100 : null;
      const liqPx = p.liquidationPx ? parseFloat(p.liquidationPx) : null;
      const levType = p.leverage?.type || 'cross';
      const levVal = p.leverage?.value || Math.max(1, Math.round((size * entry) / Math.max(0.01, marginUsedSnap)));

      // Isolated p.marginUsed already equals allocatedMargin + unrealizedPnl; subtract uPnlSnap
      // so pos.margin + posPnl(pos) counts unrealized PnL once. Cross entry margin is (size * entry) / lev.
      const allocatedMargin = levType === 'isolated'
        ? (marginUsedSnap - uPnlSnap)
        : ((size * entry) / Math.max(1, levVal));
      const margin = Math.max(0, allocatedMargin);
      const midPxSnap = (foundM && foundM.px) ? foundM.px : markPxSnap;

      // Match active TP / SL triggers closing this position
      const closeSideChar = side === 'long' ? 'A' : 'B';
      const myTrigs = triggers.filter(t => t.coin === p.coin && t.side === closeSideChar);
      const tpTrig = myTrigs.find(t => t.isTp || (side === 'long' ? t.triggerPx > entry : t.triggerPx < entry));
      const slTrig = myTrigs.find(t => t.isSl || (side === 'long' ? t.triggerPx < entry : t.triggerPx > entry));

      parsedPos.push({
        id: `pos-${p.coin}`,
        coin: p.coin,
        sym,
        dex,
        side,
        margin,
        allocatedMargin,
        marginUsedSnap,
        size,
        entry,
        lev: levVal,
        levType,
        liqPx,
        uPnlSnap,
        posValSnap,
        roeSnap,
        midPxSnap,
        tp: tpTrig ? tpTrig.triggerPx : null,
        sl: slTrig ? slTrig.triggerPx : null,
        tpOid: tpTrig ? tpTrig.oid : null,
        slOid: slTrig ? slTrig.oid : null,
        openedAt: 'Live on Hyperliquid',
      });
    }
    state.positions = parsedPos;
    if (state.activePosId && !parsedPos.some(p => p.id === state.activePosId)) {
      state.activePosId = parsedPos[0]?.id || null;
    }

    // Build unified Perps History (Fills + Deposits/Withdrawals/Transfers)
    const hist = [];
    for (const f of (fills || []).slice(0, 80)) {
      if (f.coin.startsWith('@') || f.coin.includes('/')) continue; // skip spot fills
      const m = getMarket(f.coin);
      const px = parseFloat(f.px || 0);
      const sz = parseFloat(f.sz || 0);
      const tradeVal = px * sz;
      const fee = parseFloat(f.fee || 0);
      const builderFee = parseFloat(f.builderFee || 0);
      const closedPnl = parseFloat(f.closedPnl || 0);
      const dir = f.dir || '';
      const isClose = dir.startsWith('Close') || (closedPnl !== 0 && !dir.startsWith('Open'));
      const isShort = dir.includes('Short') ? (dir.startsWith('Close Short') ? true : dir.includes('> Short') || dir === 'Open Short') : f.side === 'A';
      const sideWord = dir.includes('Short') ? 'Short' : dir.includes('Long') ? 'Long' : (f.side === 'B' ? 'Long' : 'Short');
      const netPnl = closedPnl - fee;

      // Reconstruct approx entryPx from closedPnl when closing
      let entryPx = px;
      if (isClose && sz > 0) {
        entryPx = sideWord === 'Long' ? px - (closedPnl / sz) : px + (closedPnl / sz);
      }

      hist.push({
        id: `fill-${f.oid}-${f.time}`,
        ts: f.time,
        month: fmtMonthHeading(f.time),
        kind: isClose ? 'close' : 'open',
        coin: f.coin,
        sym: m.sym,
        title: `${isClose ? 'Closed' : 'Opened'} ${m.sym} ${sideWord}`,
        sub: fmtDateShort(f.time),
        dateFull: fmtDateFull(f.time),
        val: isClose ? fmtSignedUsd(netPnl) : fmtUsd(tradeVal),
        tone: isClose && netPnl > 0 ? 'up' : 'neutral',
        side: sideWord.toLowerCase(),
        orderType: f.crossed ? 'Market' : 'Limit',
        price: px,
        entryPx,
        size: sz,
        tradeValue: tradeVal,
        fee,
        builderFee,
        pnl: netPnl,
        hash: f.hash,
      });
    }

    for (const u of (ledger || []).slice(0, 50)) {
      const d = u.delta;
      if (!d) continue;
      if (d.type === 'deposit') {
        const amt = parseFloat(d.usdc || 0);
        hist.push({
          id: `led-${u.hash}-${u.time}`,
          ts: u.time,
          month: fmtMonthHeading(u.time),
          kind: 'deposit',
          sym: 'USDC',
          title: 'Perps Deposit',
          sub: fmtDateShort(u.time),
          dateFull: fmtDateFull(u.time),
          val: '+' + fmtUsd(amt),
          tone: 'up',
          amount: amt,
          hash: u.hash,
        });
      } else if (d.type === 'withdraw') {
        const amt = parseFloat(d.usdc || 0);
        hist.push({
          id: `led-${u.hash}-${u.time}`,
          ts: u.time,
          month: fmtMonthHeading(u.time),
          kind: 'withdraw',
          sym: 'USDC',
          title: 'Perps Withdrawal',
          sub: fmtDateShort(u.time),
          dateFull: fmtDateFull(u.time),
          val: '-' + fmtUsd(amt),
          tone: 'neutral',
          amount: amt,
          hash: u.hash,
        });
      } else if (d.type === 'accountClassTransfer') {
        const amt = parseFloat(d.usdc || 0);
        const toPerp = !!d.toPerp;
        hist.push({
          id: `led-${u.hash}-${u.time}`,
          ts: u.time,
          month: fmtMonthHeading(u.time),
          kind: toPerp ? 'deposit' : 'withdraw',
          sym: 'USDC',
          title: toPerp ? 'Spot → Perps Transfer' : 'Perps → Spot Transfer',
          sub: fmtDateShort(u.time),
          dateFull: fmtDateFull(u.time),
          val: (toPerp ? '+' : '-') + fmtUsd(amt),
          tone: toPerp ? 'up' : 'neutral',
          amount: amt,
          hash: u.hash,
        });
      }
    }

    hist.sort((a, b) => b.ts - a.ts);
    state.history = hist;

    // Ensure WS user subscriptions are bound
    await syncUserStreams();

    if (!state.mover && !state.modal) renderAll();
    else if (state.modal?.kind === 'wallet' || state.modal?.kind === 'availFunds') renderModalOnly(true);
  } catch (err) {
    console.error('refreshUserState error:', err);
  }
}

let userRefreshTimer = null;
function scheduleUserRefresh() {
  clearTimeout(userRefreshTimer);
  userRefreshTimer = setTimeout(() => refreshUserState(), 450);
}

async function syncUserStreams() {
  const user = state.wallet.address;
  const wantKey = user ? `${state.isTestnet ? 't' : 'm'}:${user.toLowerCase()}` : '';
  if (activeSubs.userKey === wantKey) return;
  activeSubs.userKey = wantKey;
  await clearSubscription('userFills');
  await clearSubscription('orderUpdates');
  if (!hlSubs || !user) return;

  activeSubs.userFills = await hlSubs.userFills({ user }, data => {
    if (data && !data.isSnapshot) scheduleUserRefresh();
  }).catch(() => null);
  activeSubs.orderUpdates = await hlSubs.orderUpdates({ user }, () => {
    scheduleUserRefresh();
  }).catch(() => null);
}

/* ---------- Wallet Connection & Agent Approval ---------- */

window.openWalletModal = () => {
  state.modal = { kind: 'wallet', tab: 'browser' };
  renderModalOnly(true);
};

window.connectInjectedWallet = async providerId => {
  const entry = state.discoveredProviders.find(p => p.id === providerId) || state.discoveredProviders[0];
  const provider = entry?.provider || window.phantom?.ethereum || window.ethereum;
  if (!provider) {
    showToast('No browser wallet detected — use API Key or open in Phantom/MetaMask');
    return;
  }
  try {
    const accounts = await provider.request({ method: 'eth_requestAccounts' });
    if (!accounts || !accounts[0]) return;
    const addr = HL.getAddress(accounts[0]);
    const ag = loadOrCreateLocalAgent(addr);

    state.wallet = {
      ...state.wallet,
      address: addr,
      mode: 'injected',
      walletName: entry?.name || 'Wallet',
      provider,
      agentKey: ag.pk,
      agentAddress: ag.address,
      agentApproved: false,
    };
    localStorage.setItem('feeless_session', JSON.stringify({ mode: 'injected', providerId: entry?.id || 'injected', address: addr }));

    if (!provider._feelessBound) {
      provider._feelessBound = true;
      provider.on?.('accountsChanged', accs => {
        if (!accs || !accs[0]) disconnectWallet();
        else {
          state.wallet.address = HL.getAddress(accs[0]);
          refreshUserState();
        }
      });
    }

    showToast(`Connected ${shortAddr(addr)}`);
    await refreshUserState();
    state.modal = null;
    renderAll();
    if (state.mover) renderMoverOnly();
  } catch (err) {
    showToast(err?.shortMessage || err?.message || 'Wallet connection canceled');
  }
};

window.connectWithKeyOrWatch = async () => {
  const addrInp = (document.getElementById('hl-manual-addr')?.value || '').trim();
  const keyInp = (document.getElementById('hl-manual-key')?.value || '').trim();

  if (keyInp && !addrInp) {
    // Direct master private key
    const normKey = keyInp.startsWith('0x') ? keyInp : '0x' + keyInp;
    if (!/^0x[0-9a-fA-F]{64}$/.test(normKey)) {
      showToast('Invalid 64-char hex private key');
      return;
    }
    const acct = HL.privateKeyToAccount(normKey);
    state.wallet = {
      ...state.wallet,
      address: acct.address,
      mode: 'directKey',
      walletName: 'Private Key',
      provider: null,
      directKey: normKey,
      agentKey: normKey,
      agentAddress: acct.address,
      agentApproved: true,
    };
    showToast(`Connected ${shortAddr(acct.address)}`);
    state.modal = null;
    await refreshUserState();
    renderAll();
    if (state.mover) renderMoverOnly();
    return;
  }

  if (!HL.isAddress(addrInp)) {
    showToast('Enter a valid 0x Ethereum / Hyperliquid address');
    return;
  }
  const addr = HL.getAddress(addrInp);

  if (keyInp) {
    // Hyperliquid API / Agent Wallet (Master Address + Agent Private Key)
    const normKey = keyInp.startsWith('0x') ? keyInp : '0x' + keyInp;
    if (!/^0x[0-9a-fA-F]{64}$/.test(normKey)) {
      showToast('Invalid Agent Wallet private key');
      return;
    }
    const agAcct = HL.privateKeyToAccount(normKey);
    state.wallet = {
      ...state.wallet,
      address: addr,
      mode: 'apiAgent',
      walletName: 'API Agent Wallet',
      provider: null,
      agentKey: normKey,
      agentAddress: agAcct.address,
      agentApproved: true,
    };
    localStorage.setItem('feeless_session', JSON.stringify({ mode: 'apiAgent', address: addr, agentKey: normKey }));
    showToast(`Connected API Wallet for ${shortAddr(addr)}`);
  } else {
    // Read-only Watch Address
    state.wallet = {
      ...state.wallet,
      address: addr,
      mode: 'watch',
      walletName: 'Watch-Only',
      provider: null,
      agentKey: null,
      agentAddress: null,
      agentApproved: false,
    };
    localStorage.setItem('feeless_session', JSON.stringify({ mode: 'watch', address: addr }));
    showToast(`Watching ${shortAddr(addr)}`);
  }

  state.modal = null;
  await refreshUserState();
  renderAll();
  if (state.mover) renderMoverOnly();
};

async function restoreSavedWallet() {
  let sess = null;
  try { sess = JSON.parse(localStorage.getItem('feeless_session') || 'null'); } catch {}
  if (!sess || !sess.address) return;

  if (sess.mode === 'injected') {
    const entry = state.discoveredProviders.find(p => p.id === sess.providerId) || state.discoveredProviders[0];
    const provider = entry?.provider || window.phantom?.ethereum || window.ethereum;
    if (!provider) return;
    try {
      const accs = await provider.request({ method: 'eth_accounts' });
      if (!accs || !accs.length) return;
      const addr = HL.getAddress(accs[0]);
      const ag = loadOrCreateLocalAgent(addr);
      state.wallet = {
        ...state.wallet,
        address: addr,
        mode: 'injected',
        walletName: entry?.name || 'Wallet',
        provider,
        agentKey: ag.pk,
        agentAddress: ag.address,
      };
      await refreshUserState();
    } catch {}
  } else if (sess.mode === 'apiAgent' && sess.agentKey && HL.isAddress(sess.address)) {
    const agAcct = HL.privateKeyToAccount(sess.agentKey);
    state.wallet = {
      ...state.wallet,
      address: HL.getAddress(sess.address),
      mode: 'apiAgent',
      walletName: 'API Agent Wallet',
      agentKey: sess.agentKey,
      agentAddress: agAcct.address,
      agentApproved: true,
    };
    await refreshUserState();
  } else if (sess.mode === 'watch' && HL.isAddress(sess.address)) {
    state.wallet = {
      ...state.wallet,
      address: HL.getAddress(sess.address),
      mode: 'watch',
      walletName: 'Watch-Only',
    };
    await refreshUserState();
  }
}

window.disconnectWallet = async () => {
  localStorage.removeItem('feeless_session');
  state.wallet = {
    address: null, mode: null, walletName: null, provider: null,
    agentKey: null, agentAddress: null, agentApproved: false, directKey: null,
    abstraction: 'default', crossFeePct: 0.0450, addFeePct: 0.0150,
  };
  state.perpsCash = 0;
  state.nativeWithdrawable = 0;
  state.xyzWithdrawable = 0;
  state.nativeAccountVal = 0;
  state.xyzAccountVal = 0;
  state.spotUsdc = 0;
  state.arbUsdc = 0;
  state.positions = [];
  state.openOrders = [];
  state.triggerOrders = [];
  state.history = [];
  await syncUserStreams();
  state.modal = null;
  showToast('Wallet disconnected');
  renderAll();
};

window.switchHlNetwork = async toTestnet => {
  if (state.isTestnet === toTestnet) return;
  state.isTestnet = toTestnet;
  localStorage.setItem('feeless_network', toTestnet ? 'testnet' : 'mainnet');
  state.loadingMarkets = true;
  state.modal = null;
  MARKETS = [];
  MARKET_BY_SYM.clear();
  MARKET_BY_COIN.clear();
  activeSubs.l2Key = '';
  activeSubs.candleKey = '';
  activeSubs.userKey = '';
  renderAll();
  showToast(`Switched to Hyperliquid ${toTestnet ? 'Testnet' : 'Mainnet'}`);
  await initHyperliquid();
};

function getMasterExchangeClient() {
  if (state.wallet.mode === 'directKey' && state.wallet.directKey) {
    return new HL.ExchangeClient({
      transport: hlHttp,
      wallet: HL.privateKeyToAccount(state.wallet.directKey),
    });
  }
  if (state.wallet.mode === 'injected' && state.wallet.provider && state.wallet.address) {
    const wc = HL.createWalletClient({
      account: state.wallet.address,
      transport: HL.custom(state.wallet.provider),
    });
    return new HL.ExchangeClient({ transport: hlHttp, wallet: wc });
  }
  throw new Error('Master wallet signature required (connect browser wallet or direct key)');
}

async function ensureTradingExchangeClient() {
  if (!state.wallet.address) {
    openWalletModal();
    throw new Error('Connect wallet first');
  }
  if (state.wallet.mode === 'watch') {
    openWalletModal();
    throw new Error('Watch-only mode — connect wallet or API key to trade');
  }
  if (state.wallet.mode === 'directKey' && state.wallet.directKey) {
    return new HL.ExchangeClient({
      transport: hlHttp,
      wallet: HL.privateKeyToAccount(state.wallet.directKey),
    });
  }
  if (state.wallet.mode === 'apiAgent' && state.wallet.agentKey) {
    return new HL.ExchangeClient({
      transport: hlHttp,
      wallet: HL.privateKeyToAccount(state.wallet.agentKey),
    });
  }

  // Injected wallet -> use local 1-click Agent Wallet (approve once via EIP-712 if not yet approved)
  const ag = loadOrCreateLocalAgent(state.wallet.address);
  state.wallet.agentKey = ag.pk;
  state.wallet.agentAddress = ag.address;

  if (!state.wallet.agentApproved) {
    showToast('Sign once in wallet to enable 0%-fee trading…');
    const masterEx = getMasterExchangeClient();
    await masterEx.approveAgent({
      agentAddress: ag.address,
      agentName: 'Feeless',
    });
    state.wallet.agentApproved = true;
    showToast('1-Click Hyperliquid trading enabled!');
  }

  const agentEx = new HL.ExchangeClient({ transport: hlHttp, wallet: ag.account });
  if (state.wallet.abstraction === 'default') {
    agentEx.agentSetAbstraction({ abstraction: 'u' })
      .then(() => { state.wallet.abstraction = 'unifiedAccount'; })
      .catch(() => {});
  }
  return agentEx;
}

window.approveAgentNow = async () => {
  try {
    await ensureTradingExchangeClient();
    await refreshUserState();
    if (state.modal?.kind === 'wallet') renderModalOnly(true);
  } catch (err) {
    showToast(cleanHlError(err));
  }
};

window.enableUnifiedMarginNow = async () => {
  try {
    if (state.wallet.abstraction === 'default') {
      const agentEx = await ensureTradingExchangeClient();
      await agentEx.agentSetAbstraction({ abstraction: 'u' });
    } else {
      const masterEx = getMasterExchangeClient();
      await masterEx.userSetAbstraction({ user: state.wallet.address, abstraction: 'unifiedAccount' });
    }
    showToast('Unified Account enabled for HIP-3 markets');
    await refreshUserState();
  } catch (err) {
    showToast(cleanHlError(err));
  }
};

function cleanHlError(err) {
  const msg = err?.response || err?.shortMessage || err?.message || String(err);
  return String(msg).replace(/^ApiRequestError:\s*/i, '').slice(0, 110);
}

/* ==========================================================================
   Coin Badges & Reusable Visual Helpers
   ========================================================================== */

window.onCoinImgErr = el => {
  const coin = el.getAttribute('data-coin');
  const m = MARKET_BY_COIN.get(coin);
  if (m) m.iconFailed = true;
  const fallback = el.getAttribute('data-badge') || '?';
  const parent = el.parentElement;
  if (parent) parent.textContent = fallback;
};

function coinBadgeHTML(m, size = 40, showRank = false) {
  const rankEl = showRank && m.rank
    ? `<div class="rank-badge rank-${m.rank}">${m.rank}</div>`
    : '';
  const inner = (!m.iconFailed && m.iconUrl)
    ? `<img src="${m.iconUrl}" alt="${m.sym}" loading="lazy" data-coin="${m.coin}" data-badge="${m.badge}" onerror="onCoinImgErr(this)">`
    : m.badge;
  return `<div class="coin-wrap" style="width:${size}px;height:${size}px">
    <div class="coin-avatar" style="background:${m.color};font-size:${Math.max(10, Math.round(size * 0.33))}px">${inner}</div>
    ${rankEl}
  </div>`;
}

/* ==========================================================================
   Screen Renderers (Perps-Only)
   ========================================================================== */

function getFilteredMarkets() {
  const q = state.searchQuery.trim().toLowerCase();
  let list = MARKETS.slice();
  if (state.screen === 'search') {
    if (q) {
      list = list.filter(m =>
        m.sym.toLowerCase().includes(q) ||
        m.coin.toLowerCase().includes(q)
      );
    }
    return list.slice(0, 120);
  }
  if (state.category === 'fav') list = list.filter(m => state.favs.has(m.sym));
  else if (state.category === 'gainers') list = list.filter(m => m.chg > 0 && m.vol >= 250000).sort((a, b) => b.chg - a.chg);
  else if (state.category === 'losers') list = list.filter(m => m.chg < 0 && m.vol >= 250000).sort((a, b) => a.chg - b.chg);
  else if (state.category !== 'most') list = list.filter(m => m.cat.includes(state.category));
  return list.slice(0, 100);
}

function marketRowsHTML(fromScreen) {
  if (state.loadingMarkets) {
    return `<div style="padding:44px 24px;text-align:center" class="sec">Connecting to Hyperliquid L1…</div>`;
  }
  const rows = getFilteredMarkets();
  if (!rows.length) {
    return `<div style="padding:44px 24px;text-align:center" class="dim">No matching perp markets</div>`;
  }
  return rows.map(m => `
    <button class="market-row" data-sym="${m.sym}" onclick="openAsset('${m.sym}')">
      ${coinBadgeHTML(m, 40, fromScreen === 'perps' && state.category === 'most')}
      <div class="market-mid">
        <div class="market-title">
          ${m.sym}
          <span class="lev-tag">${m.maxLev}x</span>
        </div>
        <div class="market-sub num">${fmtAbbr(m.vol)} Vol</div>
      </div>
      <div class="market-right">
        <div class="market-px num" data-px="${m.sym}">$${fmtPx(m.px)}</div>
        <div class="market-chg num ${m.chg >= 0 ? 'up' : 'down'}" data-chg="${m.sym}">${fmtPct(m.chg)}</div>
      </div>
    </button>
  `).join('');
}

function renderPerpsPage() {
  const tot = accountTotals();
  const connected = !!state.wallet.address;
  const cats = [
    ['most', 'Most Traded'],
    ['gainers', 'Top Gainers'],
    ['losers', 'Top Losers'],
    ['stocks', 'Stocks'],
    ['commodities', 'Commodities'],
    ['fx', 'FX'],
    ['memes', 'Memes'],
    ['defi', 'DeFi'],
  ];

  const walletPill = connected
    ? `<button class="wallet-pill num" onclick="openWalletModal()">
        <span class="dot-sm" style="background:${state.wallet.mode === 'watch' ? '#FFD54F' : 'var(--green)'}"></span>
        ${shortAddr(state.wallet.address)}${state.isTestnet ? ' · Testnet' : ''}
      </button>`
    : `<button class="wallet-pill connect-cta" onclick="openWalletModal()">Connect</button>`;

  const openSection = (state.positions.length || state.openOrders.length) ? `
    <div class="pad-x" style="margin-top:22px">
      <div style="font-size:20px;font-weight:600;margin-bottom:10px">Your Positions & Orders</div>
      ${state.positions.map(p => {
        const m = getMarket(p.sym);
        const pnl = posPnl(p);
        return `<button class="surface-card" style="width:100%;margin-bottom:8px;text-align:left" onclick="openPositionDetail('${p.id}')">
          ${coinBadgeHTML(m, 38)}
          <div style="flex:1;min-width:0">
            <div style="font-size:17px;font-weight:600;display:flex;align-items:center;gap:6px">
              ${p.sym} <span class="lev-tag">${p.lev}x ${p.side === 'long' ? 'Long' : 'Short'}</span>
            </div>
            <div class="sec num" style="font-size:13px;margin-top:2px">Lev. size ${fmtUsd(posNotional(p))} · ${p.liqPx ? 'Liq $' + fmtPx(p.liqPx) : 'Cross'}</div>
          </div>
          <div style="text-align:right">
            <div class="num" style="font-size:17px;font-weight:600" data-pos-eq="${p.id}">${fmtUsd(posEquity(p))}</div>
            <div class="num ${pnl >= 0 ? 'up' : 'down'}" style="font-size:14px;margin-top:2px" data-pos-pnl="${p.id}">${fmtSignedUsd(pnl)}</div>
          </div>
        </button>`;
      }).join('')}
      ${state.openOrders.map(o => {
        const m = getMarket(o.sym);
        return `<button class="surface-card" style="width:100%;margin-bottom:8px;text-align:left" onclick="openLimitOrderModal('${o.id}')">
          ${coinBadgeHTML(m, 38)}
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;font-weight:600">Limit ${o.side === 'long' ? 'Buy' : 'Sell'} · ${o.sym}</div>
            <div class="sec num" style="font-size:13px;margin-top:2px">Target $${fmtPx(o.limitPx)} · Size ${fmtUsd(o.notional)}</div>
          </div>
          <span class="purple" style="font-size:14px;font-weight:600">Manage ›</span>
        </button>`;
      }).join('')}
    </div>
  ` : '';

  return `
    <div class="nav-sheet-top">
      <div class="grabber"></div>
      <div class="nav-row">
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:20px;line-height:24px;font-weight:600">Perps</span>
          ${walletPill}
        </div>
        <div class="icon-capsule">
          <button onclick="goScreen('history')" title="History">${ICONS.clock}</button>
          <button onclick="goScreen('search')" title="Search">${ICONS.search}</button>
        </div>
      </div>
    </div>

    <div class="pad-x" style="margin-top:6px">
      <div class="hero-balance num" id="perps-hero-bal">${fmtUsd(tot.perpsTotal)}</div>
    </div>

    <div class="avail-card">
      <div class="avail-top">
        <button style="font-weight:600;display:inline-flex;align-items:center;gap:6px" onclick="openAvailFundsModal()">
          Available funds <span style="width:14px;height:14px;color:var(--text-dim);display:inline-flex">${ICONS.info}</span>
        </button>
        <span class="num">${fmtUsd(state.perpsCash + ((state.wallet.abstraction === 'unifiedAccount' || state.wallet.abstraction === 'portfolioMargin') ? state.spotUsdc : 0))}</span>
      </div>
      ${connected ? `
        <div class="avail-btns">
          <button onclick="openMover('deposit')">Add</button>
          <button onclick="openMover('withdraw')">Withdraw</button>
        </div>
      ` : `
        <div class="avail-btns" style="grid-template-columns:1fr">
          <button style="background:var(--purple);color:#000" onclick="openWalletModal()">Connect Wallet</button>
        </div>
      `}
    </div>

    ${openSection}

    <div class="edu-card" onclick="openEduModal()" style="cursor:pointer">
      <div style="font-size:24px;line-height:32px;font-weight:600">Zero Builder Fees</div>
      <div class="sec" style="font-size:14px;margin-top:4px">Connected live to Hyperliquid L1 · 0.0000% builder markup</div>
      <div class="purple" style="font-size:16px;font-weight:500;margin-top:12px;display:inline-flex;align-items:center;gap:4px">
        Compare fee savings <span style="width:14px;height:14px;display:inline-flex">${ICONS.chevRight}</span>
      </div>
    </div>

    <div class="pad-x" style="margin-top:26px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between">
      <div class="section-title">Explore Perps ${ICONS.chevRight}</div>
      <span class="dim num" style="font-size:12px">${MARKETS.length ? `${MARKETS.length} live` : ''}</span>
    </div>

    <div class="cat-pills">
      <button class="cat-pill icon-only ${state.category === 'fav' ? 'active' : ''}" onclick="setCategory('fav')" title="Watchlist">
        <span style="width:18px;height:18px;display:inline-flex">${ICONS.heart}</span>
      </button>
      ${cats.map(([id, label]) => `
        <button class="cat-pill ${state.category === id ? 'active' : ''}" onclick="setCategory('${id}')">${label}</button>
      `).join('')}
    </div>

    <div class="market-list" id="market-list-container">
      ${marketRowsHTML('perps')}
    </div>
    <div style="height:36px"></div>
  `;
}

function renderSearchScreen() {
  return `
    <div class="nav-sheet-top">
      <div class="grabber"></div>
      <div class="nav-row" style="justify-content:flex-start">
        <button class="circle-btn" onclick="closeSearch()">${ICONS.back}</button>
        <span style="font-size:20px;font-weight:600">Perps</span>
      </div>
    </div>
    <div class="market-list" id="search-list-container">
      ${marketRowsHTML('search')}
    </div>
    <div style="height:105px"></div>
  `;
}

function renderHistoryScreen() {
  if (!state.wallet.address) {
    return `
      <div class="nav-sheet-top">
        <div class="grabber"></div>
        <div class="nav-row" style="justify-content:flex-start">
          <button class="circle-btn" onclick="goScreen('perps')">${ICONS.back}</button>
          <span style="font-size:20px;line-height:24px;font-weight:600">History</span>
        </div>
      </div>
      <div style="padding:72px 28px;text-align:center">
        <div class="sec" style="font-size:16px;margin-bottom:16px">Connect your wallet to view your Hyperliquid Perps history</div>
        <button class="glass-purple-btn" style="width:100%" onclick="openWalletModal()">Connect Wallet</button>
      </div>
    `;
  }

  let bodyHTML = '';
  if (!state.history.length) {
    bodyHTML = `<div style="padding:72px 24px;text-align:center" class="sec">No Activity Found</div>`;
  } else {
    let curMonth = '';
    for (const h of state.history) {
      if (h.month !== curMonth) {
        curMonth = h.month;
        bodyHTML += `<div class="pad-x" style="font-size:20px;line-height:24px;font-weight:500;margin:${bodyHTML ? '20px' : '4px'} 0 12px">${curMonth}</div>`;
      }
      const m = MARKET_BY_SYM.get(h.sym) || MARKET_BY_COIN.get(h.coin);
      const icon = m
        ? coinBadgeHTML(m, 40)
        : `<div class="hl-tx-avatar" style="width:40px;height:40px">${ICONS.hlBowtie}</div>`;
      const col = h.tone === 'up' ? 'up' : '';
      bodyHTML += `<button class="hist-row" onclick="openHistoryDetail('${h.id}')">
        ${icon}
        <div style="flex:1;min-width:0">
          <div style="font-size:18px;line-height:22px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${h.title}</div>
          <div class="sec" style="font-size:16px;line-height:20px;margin-top:1px">${h.sub}</div>
        </div>
        <div class="num ${col}" style="font-size:18px;line-height:22px;font-weight:600">${h.val}</div>
      </button>`;
    }
  }

  return `
    <div class="nav-sheet-top">
      <div class="grabber"></div>
      <div class="nav-row" style="justify-content:flex-start">
        <button class="circle-btn" onclick="goScreen('perps')">${ICONS.back}</button>
        <span style="font-size:20px;line-height:24px;font-weight:600">History</span>
      </div>
    </div>
    <div style="margin-top:6px;padding-bottom:32px">${bodyHTML}</div>
  `;
}

function buildDepthSvg(m) {
  const bids = m.book?.bids || [];
  const asks = m.book?.asks || [];
  if (bids.length >= 2 && asks.length >= 2) {
    let cumB = 0;
    const bCum = bids.slice(0, 14).map(l => { cumB += l.px * l.sz; return cumB; });
    let cumA = 0;
    const aCum = asks.slice(0, 14).map(l => { cumA += l.px * l.sz; return cumA; });
    const maxV = Math.max(cumB, cumA, 1);

    const bPts = bCum.map((v, i) => {
      const x = 185 - (i / Math.max(1, bCum.length - 1)) * 185;
      const y = 80 - (v / maxV) * 68;
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    }).reverse();

    const aPts = aCum.map((v, i) => {
      const x = 190 + (i / Math.max(1, aCum.length - 1)) * 185;
      const y = 80 - (v / maxV) * 68;
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    });

    const bLine = `M ${bPts.join(' L ')}`;
    const bArea = `${bLine} L 185 84 L 0 84 Z`;
    const aLine = `M ${aPts.join(' L ')}`;
    const aArea = `${aLine} L 375 84 L 190 84 Z`;

    return `<svg viewBox="0 0 375 84" width="100%" height="84" preserveAspectRatio="none" style="display:block;margin-top:10px">
      <defs>
        <linearGradient id="bidG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#00EC4C" stop-opacity="0.28"/><stop offset="100%" stop-color="#00EC4C" stop-opacity="0.02"/></linearGradient>
        <linearGradient id="askG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FF0029" stop-opacity="0.28"/><stop offset="100%" stop-color="#FF0029" stop-opacity="0.02"/></linearGradient>
      </defs>
      <path d="${bArea}" fill="url(#bidG)"/>
      <path d="${bLine}" fill="none" stroke="#00EC4C" stroke-width="1.8"/>
      <path d="${aArea}" fill="url(#askG)"/>
      <path d="${aLine}" fill="none" stroke="#FF0029" stroke-width="1.8"/>
      <line x1="187.5" y1="6" x2="187.5" y2="84" stroke="rgba(255,255,255,0.14)" stroke-dasharray="3 3"/>
    </svg>`;
  }

  return `<svg viewBox="0 0 375 84" width="100%" height="84" preserveAspectRatio="none" style="display:block;margin-top:10px">
    <line x1="187.5" y1="6" x2="187.5" y2="84" stroke="rgba(255,255,255,0.14)" stroke-dasharray="3 3"/>
  </svg>`;
}

function buildDepthCardInnerHTML(m) {
  const bestBid = m.book?.bids?.[0]?.px || m.impactPxs?.[0] || (m.px * 0.9999);
  const bestAsk = m.book?.asks?.[0]?.px || m.impactPxs?.[1] || (m.px * 1.0001);
  const spread = Math.max(0, bestAsk - bestBid);
  const bidDepthUsd = (m.book?.bids || []).reduce((s, l) => s + l.px * l.sz, 0);
  const askDepthUsd = (m.book?.asks || []).reduce((s, l) => s + l.px * l.sz, 0);

  return `
    <div class="quotes-head num">
      <div>
        <div class="sec" style="font-size:12px">Bid</div>
        <div style="font-size:14px;font-weight:500;margin-top:3px">$${fmtPx(bestBid)}</div>
      </div>
      <div style="text-align:center">
        <div class="sec" style="font-size:12px">Spread</div>
        <div class="sec" style="font-size:14px;margin-top:3px">$${spread < 0.01 ? spread.toFixed(4) : spread < 1 ? spread.toFixed(3) : spread.toFixed(2)}</div>
      </div>
      <div style="text-align:right">
        <div class="sec" style="font-size:12px">Ask</div>
        <div style="font-size:14px;font-weight:500;margin-top:3px">$${fmtPx(bestAsk)}</div>
      </div>
    </div>
    ${buildDepthSvg(m)}
    <div class="depth-axis num">
      <span>Bids</span><span>Mid $${fmtPx(m.px)}</span><span>Asks</span>
    </div>
    <div class="depth-totals num">
      <span><i class="dot-sm" style="background:var(--green);margin-right:6px"></i><span class="sec">Bid depth</span> &nbsp;${bidDepthUsd ? fmtAbbr(bidDepthUsd) : '—'}</span>
      <span><span class="sec">Ask depth</span> &nbsp;${askDepthUsd ? fmtAbbr(askDepthUsd) : '—'}<i class="dot-sm" style="background:var(--red);margin-left:6px"></i></span>
    </div>
    <button class="open-ob-btn" onclick="openOrderbook()">
      <span style="width:16px;height:16px;display:inline-flex">${ICONS.book}</span> Order Book
    </button>
  `;
}

function buildRecentTradesHTML(m) {
  if (!m.recentTrades || !m.recentTrades.length) {
    return `<div class="pad-x dim" style="font-size:14px;padding-top:6px">Loading live L1 trades…</div>`;
  }
  return m.recentTrades.slice(0, 6).map(t => {
    const isBuy = t.side === 'B';
    const px = parseFloat(t.px || 0);
    const sz = parseFloat(t.sz || 0);
    const usd = px * sz;
    const timeStr = new Date(t.time).toLocaleTimeString('en-US', { hour12: false });
    return `
      <div class="holder-row" style="height:52px">
        <div class="holder-avatar" style="width:32px;height:32px;font-size:12px;font-weight:700;color:${isBuy ? 'var(--green)' : 'var(--red)'};background:${isBuy ? 'rgba(0,236,76,0.12)' : 'rgba(255,0,41,0.12)'}">${isBuy ? 'B' : 'S'}</div>
        <div style="flex:1">
          <div class="num" style="font-size:15px;font-weight:600">$${fmtPx(px)}</div>
          <div class="sec num" style="font-size:12px;margin-top:1px">${timeStr}</div>
        </div>
        <div style="text-align:right">
          <div class="num ${isBuy ? 'up' : 'down'}" style="font-size:15px;font-weight:600">${fmtUsd(usd)}</div>
          <div class="sec num" style="font-size:12px;margin-top:1px">${fmtSize(sz)} ${m.sym}</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderAssetDetail() {
  const m = getMarket(state.activeSym);
  const chgDollar = m.px - m.openPx;
  const up = m.chg >= 0;

  const myPos = state.positions.filter(p => p.coin === m.coin);
  const myOrders = state.openOrders.filter(o => o.coin === m.coin);

  const posBlock = myPos.length ? `
    <div class="pad-x" style="margin-top:20px">
      <div style="font-size:22px;font-weight:600;margin-bottom:10px">Your Position</div>
      ${myPos.map(p => {
        const pnl = posPnl(p);
        return `<button class="surface-card" style="width:100%;text-align:left" onclick="openPositionDetail('${p.id}')">
          ${coinBadgeHTML(m, 36)}
          <div style="flex:1">
            <div style="font-size:16px;font-weight:600">${p.sym} ${p.lev}x ${p.side === 'long' ? 'Long' : 'Short'}</div>
            <div class="sec num" style="font-size:13px;margin-top:2px">Margin ${fmtUsd(p.margin)} · ${p.liqPx ? 'Liq $' + fmtPx(p.liqPx) : 'Cross'}</div>
          </div>
          <div style="text-align:right">
            <div class="num" style="font-size:16px;font-weight:600">${fmtUsd(posEquity(p))}</div>
            <div class="num ${pnl >= 0 ? 'up' : 'down'}" style="font-size:13px;margin-top:2px">${fmtSignedUsd(pnl)} ›</div>
          </div>
        </button>`;
      }).join('')}
    </div>
  ` : '';

  const ordersBlock = myOrders.length ? `
    <div class="pad-x" style="margin-top:20px">
      <div style="font-size:24px;line-height:32px;font-weight:600;margin-bottom:10px">Active Orders</div>
      ${myOrders.map(o => `
        <button class="surface-card" style="width:100%;padding:10px 14px;margin-bottom:8px;text-align:left" onclick="openLimitOrderModal('${o.id}')">
          ${coinBadgeHTML(m, 32)}
          <div style="flex:1;font-size:16px;font-weight:600">Limit ${o.side === 'long' ? 'Buy' : 'Sell'}</div>
          <div class="num" style="font-size:16px">$${fmtPx(o.limitPx)} ›</div>
        </button>
      `).join('')}
    </div>
  ` : '';

  const tfs = ['LIVE', '1D', '1W', '1M', '6M', '1Y', 'ALL'];

  return `
    <div class="nav-sheet-top">
      <div class="grabber"></div>
      <div class="nav-row">
        <div style="display:flex;align-items:center;gap:8px">
          <button class="circle-btn" style="width:32px;background:none" onclick="goBackFromAsset()">${ICONS.back}</button>
          ${coinBadgeHTML(m, 40)}
        </div>
        <div class="icon-capsule">
          <button onclick="openOrderbook()" title="Order Book">${ICONS.book}</button>
          <button onclick="toggleFav('${m.sym}')" title="Watchlist" style="color:${state.favs.has(m.sym) ? '#AB9FF2' : '#EEEEEE'}">${ICONS.heart}</button>
        </div>
      </div>
    </div>

    <div class="asset-header">
      <div class="asset-name">${m.sym}</div>
      <div class="asset-price num" id="asset-live-px">$${fmtPx(m.px)}</div>
      <div class="asset-change num ${up ? 'up' : 'down'}" id="asset-live-chg">
        ${fmtSignedUsd(chgDollar)} (${fmtPct(m.chg)})
      </div>
    </div>

    <div class="chart-box">
      <canvas id="main-chart"></canvas>
    </div>

    <div class="tf-bar">
      <div class="tf-scroll">
        ${tfs.map(t => `
          <button class="tf-btn ${!state.customIntervalActive && state.tf === t ? 'active' : ''}" onclick="setTf('${t}')">
            ${t === 'LIVE' ? '<span class="live-dot"></span>' : ''}${t}
          </button>
        `).join('')}
      </div>
      <div class="chart-ctrls">
        <button class="ctrl-pill" onclick="toggleChartMode()" title="Toggle candles/line">
          ${state.chartMode === 'candles' ? ICONS.lineChart : ICONS.candles}
        </button>
        <button class="ctrl-pill ${state.customIntervalActive ? 'active' : ''}" onclick="cycleInterval()">
          ${state.candleInterval} <span style="width:10px;height:10px;display:inline-flex">${ICONS.chevDown}</span>
        </button>
      </div>
    </div>

    ${posBlock}
    ${ordersBlock}

    <div class="flat-stats">
      <div class="flat-stat-row"><span class="k">Oracle Price</span><span class="v num">$${fmtPx(m.oraclePx)}</span></div>
      <div class="flat-stat-row"><span class="k">Open Interest</span><span class="v num">${fmtAbbr(m.oi)}</span></div>
      <div class="flat-stat-row"><span class="k">24h Volume</span><span class="v num">${fmtAbbr(m.vol)}</span></div>
      <div class="flat-stat-row"><span class="k">Funding (1h)</span><span class="v num">${m.fund >= 0 ? '' : '-'}${Math.abs(m.fund).toFixed(4)}%</span></div>
      <div class="flat-stat-row"><span class="k">Funding Countdown</span><span class="v num" id="funding-cd">${formatCountdown(nextFundingSeconds())}</span></div>
    </div>

    <div class="depth-card" id="asset-depth-box">
      ${buildDepthCardInnerHTML(m)}
    </div>

    <div class="pad-x" style="margin-top:26px">
      <div class="section-title" style="margin-bottom:6px">Recent L1 Trades</div>
    </div>
    <div id="asset-recent-trades">
      ${buildRecentTradesHTML(m)}
    </div>

    <div class="pad-x" style="margin-top:24px">
      <div class="section-title">About ${m.sym}</div>
      <p style="font-size:15px;line-height:21px;color:var(--text-sec);margin:10px 0 14px">${m.about}</p>
      <div style="display:flex;justify-content:space-between;font-size:15px;padding:6px 0">
        <span class="sec">Hyperliquid Symbol</span><span class="num">${m.coin} (ID ${m.assetId})</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:15px;padding:6px 0">
        <span class="sec">Max Leverage</span><span class="num">${m.maxLev}x${m.onlyIsolated ? ' (Isolated)' : ''}</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:15px;padding:6px 0">
        <span class="sec">Exchange Taker Fee</span><span class="num">${m.feeProv.toFixed(4)}%</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:15px;padding:6px 0">
        <span class="sec">Feeless Builder Fee</span><span class="up num" style="font-weight:600">0.0000%</span>
      </div>
    </div>

    <div style="height:115px"></div>
  `;
}

function renderPositionDetail() {
  const pos = state.positions.find(p => p.id === state.activePosId) || state.positions[0];
  if (!pos) { state.screen = 'perps'; return renderPerpsPage(); }
  state.activePosId = pos.id;
  state.activeSym = pos.sym;

  const m = getMarket(pos.sym);
  const pnl = posPnl(pos);
  const roe = posRoe(pos);
  const eq = posEquity(pos);
  const levSize = posNotional(pos);
  const liq = posLiq(pos);
  const buf = posBufferPct(pos);
  const profit = pnl >= 0;
  const tfs = ['LIVE', '1D', '1W', '1M', '6M', '1Y', 'ALL'];

  return `
    <div class="nav-sheet-top">
      <div class="grabber"></div>
      <div class="nav-row">
        <div style="display:flex;align-items:center;gap:10px">
          <button class="circle-btn" style="width:28px;background:none" onclick="goScreen('perps')">${ICONS.back}</button>
          ${coinBadgeHTML(m, 32)}
          <div style="text-align:left;cursor:pointer" onclick="openAsset('${m.sym}')">
            <div style="font-size:16px;font-weight:600">${m.sym}</div>
            <div class="purple" style="font-size:13px;display:inline-flex;align-items:center;gap:2px">View ${m.sym} ›</div>
          </div>
        </div>
        <div style="text-align:right" class="num">
          <div style="font-size:16px;font-weight:600" id="pos-hdr-px">$${fmtPx(m.px)}</div>
          <div class="${m.chg >= 0 ? 'up' : 'down'}" style="font-size:13px">${fmtPct(m.chg)}</div>
        </div>
      </div>
    </div>

    <div class="chart-box" style="height:224px">
      <canvas id="main-chart"></canvas>
    </div>

    <div class="tf-bar">
      <div class="tf-scroll">
        ${tfs.map(t => `
          <button class="tf-btn ${!state.customIntervalActive && state.tf === t ? 'active' : ''}" onclick="setTf('${t}')">
            ${t === 'LIVE' ? '<span class="live-dot"></span>' : ''}${t}
          </button>
        `).join('')}
      </div>
      <div class="chart-ctrls">
        <button class="ctrl-pill" onclick="toggleChartMode()">${state.chartMode === 'candles' ? ICONS.lineChart : ICONS.candles}</button>
        <button class="ctrl-pill" onclick="cycleInterval()">${state.candleInterval} ▾</button>
      </div>
    </div>

    <div class="health-banner">
      <span style="width:24px;height:24px;display:inline-flex">${ICONS.heartPulse}</span>
      <div style="flex:1">
        <div style="font-size:14px;font-weight:500">${buf > 15 ? 'Healthy position' : 'Watch margin'} · ${pos.levType === 'isolated' ? 'Isolated' : 'Cross'}</div>
        <div class="dim num" style="font-size:12px;margin-top:2px">${buf}% liquidation distance</div>
      </div>
    </div>

    <div class="pos-main-card ${profit ? 'profit' : ''}">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:7px">
          <span style="width:14px;height:14px;border-radius:7px;background:${pos.side === 'long' ? 'var(--green)' : 'var(--red)'};color:#000;display:inline-grid;place-items:center;font-size:10px;font-weight:900">${pos.side === 'long' ? '↗' : '↘'}</span>
          <span class="sec" style="font-size:14px;font-weight:600">${pos.sym} ${pos.lev}x ${pos.side === 'long' ? 'Long' : 'Short'}</span>
        </div>
        <span style="height:20px;padding:0 9px;border-radius:10px;background:#1A1A1A;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:5px">
          <i class="dot-sm" style="background:var(--green)"></i> Live L1
        </span>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:14px">
        <div>
          <div class="num" style="font-size:26px;font-weight:600" id="pos-card-eq">${fmtUsd(eq)}</div>
          <div class="sec num" style="font-size:14px;margin-top:3px">Size <strong style="color:var(--text)">${fmtSize(pos.size)} ${pos.sym}</strong> (${fmtUsd(levSize)})</div>
        </div>
        <div style="text-align:right">
          <div class="num ${profit ? 'up' : 'down'}" style="font-size:26px;font-weight:600" id="pos-card-pnl">${fmtSignedUsd(pnl)}</div>
          <div class="num" style="font-size:14px;font-weight:600;margin-top:3px" id="pos-card-roe">${fmtPct(roe)}</div>
        </div>
      </div>

      <div style="border-top:1px dashed rgba(255,255,255,0.10);margin:16px 0 14px"></div>

      <div style="display:flex;flex-direction:column;gap:11px;font-size:14px">
        <div style="display:flex;justify-content:space-between">
          <span class="sec">Entry</span><span class="num" style="font-weight:600">$${fmtPx(pos.entry)}</span>
        </div>
        <div style="display:flex;justify-content:space-between">
          <span class="sec">Liquidation</span><span class="num" style="font-weight:600">${pos.liqPx ? '$' + fmtPx(pos.liqPx) : 'Cross'}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="sec">Stop Loss</span>
          <button class="chip-add-purple num" onclick="openAutoCloseForPosition('${pos.id}')">
            ${pos.sl ? '$' + fmtPx(pos.sl) : '+ Add SL'}
          </button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="sec">Take Profit</span>
          <button class="chip-add-purple num" onclick="openAutoCloseForPosition('${pos.id}')">
            ${pos.tp ? '$' + fmtPx(pos.tp) : '+ Add TP'}
          </button>
        </div>
      </div>
    </div>

    <div class="pos-tiles-3">
      <button class="pos-tile" onclick="openAutoCloseForPosition('${pos.id}')">
        <span style="width:20px;height:20px">${ICONS.shield}</span>Auto Close
      </button>
      <button class="pos-tile" onclick="openMarginMover('${pos.id}','addMargin')">
        <span style="width:20px;height:20px">${ICONS.plus}</span>Margin
      </button>
      <button class="pos-tile" onclick="navigator.clipboard?.writeText('${pos.sym} ${pos.lev}x ${pos.side.toUpperCase()} on Hyperliquid: ${fmtSignedUsd(pnl)} (${fmtPct(roe)})');showToast('Copied PnL summary')">
        <span style="width:20px;height:20px">${ICONS.share}</span>Share
      </button>
    </div>

    <div style="height:${state.dismissedAutoClosePrompt || pos.tp || pos.sl ? 105 : 175}px"></div>
  `;
}

function buildOrderbookLadderHTML(m) {
  const rawAsks = (m.book?.asks || []).slice(0, 9);
  const rawBids = (m.book?.bids || []).slice(0, 9);
  if (!rawAsks.length && !rawBids.length) {
    return `<div style="padding:56px 24px;text-align:center" class="sec">Streaming Hyperliquid L2 book…</div>`;
  }

  const myOrderPrices = state.openOrders.filter(o => o.coin === m.coin).map(o => o.limitPx);

  let cumAsk = 0;
  const asksAsc = rawAsks.map(l => {
    const szUsd = l.px * l.sz;
    cumAsk += szUsd;
    return { p: l.px, sz: l.sz, szUsd, cum: cumAsk, cumBase: cumAsk / Math.max(0.0001, l.px) };
  });
  const maxAsk = cumAsk || 1;
  const asks = asksAsc.slice().reverse();

  let cumBid = 0;
  const bids = rawBids.map(l => {
    const szUsd = l.px * l.sz;
    cumBid += szUsd;
    return { p: l.px, sz: l.sz, szUsd, cum: cumBid, cumBase: cumBid / Math.max(0.0001, l.px) };
  });
  const maxBid = cumBid || 1;

  const bestAsk = rawAsks[0]?.px || m.px;
  const bestBid = rawBids[0]?.px || m.px;
  const spread = Math.max(0, bestAsk - bestBid);
  const spreadPct = m.px > 0 ? (spread / m.px) * 100 : 0;
  const tol = spread > 0 ? spread * 0.6 : m.px * 0.0002;

  const fmtCell = (usdVal, baseVal) => state.obUnitUsd ? fmt(usdVal, 0) : fmtSize(baseVal);

  return `
    ${asks.map(r => {
      const isMine = myOrderPrices.some(op => Math.abs(op - r.p) <= tol);
      return `<div class="ob-row num ${isMine ? 'mine' : ''}">
        <div class="ob-bar ask" style="width:${(r.cum / maxAsk * 96).toFixed(1)}%"></div>
        <span class="down" style="font-weight:500">${fmtPx(r.p)}</span>
        <span style="text-align:right">${fmtCell(r.szUsd, r.sz)}</span>
        <span style="text-align:right">${fmtCell(r.cum, r.cumBase)}</span>
      </div>`;
    }).join('')}

    <div class="ob-spread num">
      <span>SPREAD</span>
      <strong style="color:var(--text);font-size:14px">$${spread < 0.01 ? spread.toFixed(4) : spread < 1 ? spread.toFixed(3) : spread.toFixed(2)}</strong>
      <span>(${spreadPct.toFixed(4)}%)</span>
    </div>

    ${bids.map(r => {
      const isMine = myOrderPrices.some(op => Math.abs(op - r.p) <= tol);
      return `<div class="ob-row num ${isMine ? 'mine' : ''}">
        <div class="ob-bar bid" style="width:${(r.cum / maxBid * 96).toFixed(1)}%"></div>
        <span class="up" style="font-weight:500">${fmtPx(r.p)}</span>
        <span style="text-align:right">${fmtCell(r.szUsd, r.sz)}</span>
        <span style="text-align:right">${fmtCell(r.cum, r.cumBase)}</span>
      </div>`;
    }).join('')}
  `;
}

function renderOrderbookScreen() {
  const m = getMarket(state.activeSym);
  const sigLabels = ['Fine', 'Med', 'Wide', 'Coarse'];
  const sigLabel = sigLabels[state.obTickIdx % sigLabels.length];
  const unitLabel = state.obUnitUsd ? 'USD' : m.sym;

  return `
    <div class="nav-sheet-top" style="padding-bottom:6px">
      <div class="nav-row">
        <div style="display:flex;align-items:center;gap:12px">
          <button class="circle-btn" onclick="closeOrderbook()">${ICONS.close}</button>
          <span style="font-size:20px;font-weight:600">${m.sym} Book</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <button class="ctrl-pill" style="padding:0 10px" onclick="cycleObTick()">${sigLabel} ▾</button>
          <button class="ctrl-pill" style="padding:0 10px" onclick="toggleObUnit()">${unitLabel} ▾</button>
        </div>
      </div>
    </div>

    <div class="ob-cols">
      <span>Price</span>
      <span style="text-align:right">Size (${unitLabel})</span>
      <span style="text-align:right">Total (${unitLabel})</span>
    </div>

    <div id="ob-ladder">
      ${buildOrderbookLadderHTML(m)}
    </div>
  `;
}

/* ==========================================================================
   Full-screen Money Mover (Trade Long/Short, Add Funds, Withdraw, Add/Remove Margin)
   ========================================================================== */

function renderMoverOverlay() {
  const mv = state.mover;
  if (!mv) return '';

  const amtNum = parseFloat(mv.raw) || 0;
  const displayStr = mv.raw || '0';
  const connected = !!state.wallet.address && state.wallet.mode !== 'watch';

  if (mv.kind === 'deposit' || mv.kind === 'withdraw' || mv.kind === 'addMargin' || mv.kind === 'removeMargin') {
    const pos = mv.posId ? state.positions.find(p => p.id === mv.posId) : null;
    const useSpot = mv.kind === 'deposit' && state.depositSource === 'spot';
    const maxAvail = mv.kind === 'deposit' ? (useSpot ? state.spotUsdc : state.arbUsdc)
      : mv.kind === 'withdraw' ? state.nativeWithdrawable
      : mv.kind === 'addMargin' ? availableForDex(pos?.dex || '')
      : pos ? Math.max(0, Math.min(pos.margin, posEquity(pos)) - 1) : 0;

    const minReq = (mv.kind === 'deposit' && !useSpot) ? 5 : mv.kind === 'withdraw' ? 2 : 0.01;
    const underMin = amtNum > 0 && amtNum < minReq;
    const notIso = (mv.kind === 'addMargin' || mv.kind === 'removeMargin') && pos && pos.levType !== 'isolated';

    const titles = {
      deposit: 'Add Funds',
      withdraw: 'Withdraw to Arbitrum',
      addMargin: 'Add Isolated Margin',
      removeMargin: 'Remove Isolated Margin',
    };
    const slideLabels = {
      deposit: useSpot ? 'Slide to transfer to Perps' : 'Slide to bridge USDC',
      withdraw: 'Slide to withdraw',
      addMargin: 'Swipe to add margin',
      removeMargin: 'Swipe to remove margin',
    };
    const prefix = mv.kind === 'addMargin' ? '+$' : mv.kind === 'removeMargin' ? '-$' : '$';
    const valid = connected && !state.submitting && !notIso && amtNum >= minReq && amtNum <= maxAvail + 0.0001;

    let warnHTML = '';
    if (notIso) warnHTML = `<div class="aux-line down">Cross-margined position shares account collateral automatically</div>`;
    else if (underMin && mv.kind === 'deposit') warnHTML = `<div class="aux-line down">Hyperliquid Arbitrum Bridge minimum is $5.00 USDC</div>`;
    else if (underMin && mv.kind === 'withdraw') warnHTML = `<div class="aux-line down">Minimum withdrawal is $2.00 ($1 Hyperliquid bridge fee)</div>`;
    else if (amtNum > maxAvail + 0.0001) warnHTML = `<div class="aux-line down">Exceeds available balance (${fmtUsd(maxAvail)})</div>`;

    const sourceLabel = mv.kind === 'deposit'
      ? (useSpot ? 'Hyperliquid Spot USDC' : 'Arbitrum One USDC')
      : 'Hyperliquid Perps USDC';

    return `
      <div class="trade-top">
        <button class="circle-btn" onclick="closeMover()">${ICONS.close}</button>
        <div>
          <div style="font-size:17px;font-weight:600">${titles[mv.kind]}</div>
          ${pos ? `<div class="sec num" style="font-size:13px">Price $${fmtPx(getMarket(pos.sym).px)}</div>` : ''}
        </div>
      </div>

      <div class="amount-stage">
        <div class="big-usd num ${mv.raw ? '' : 'empty'}">${prefix}${displayStr}</div>
        ${warnHTML}
      </div>

      <button class="payment-row" onclick="${mv.kind === 'deposit' ? 'toggleDepositSource()' : ''}">
        <div>
          <span style="font-weight:600">${sourceLabel}</span>
          <span class="sec num"> • ${fmtUsd(maxAvail)}</span>
        </div>
        ${mv.kind === 'deposit' ? `<span class="purple" style="font-size:13px;font-weight:600">Switch ▾</span>` : ''}
      </button>

      <div style="margin:10px 24px 0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
        ${[25, 50, 100].map(pct => `
          <button class="param-pill" onclick="setMoverPct(${pct}, ${maxAvail})">${pct}%</button>
        `).join('')}
      </div>

      ${numpadHTML()}

      ${connected ? `
        <div class="slide-track ${state.submitting ? 'busy' : valid ? 'ready' : ''}" id="slide-track">
          <div class="slide-thumb" id="slide-thumb">
            <span class="${valid ? 'slide-shimmer' : ''}">${state.submitting ? 'Submitting to Hyperliquid…' : slideLabels[mv.kind]}</span>
            ${state.submitting ? '' : `<span style="width:20px;height:20px;display:inline-flex">${ICONS.doubleChev}</span>`}
          </div>
        </div>
      ` : `
        <div style="margin:12px 24px 0">
          <button class="glass-purple-btn" style="width:100%" onclick="openWalletModal()">Connect Wallet</button>
        </div>
      `}
      <div class="fee-footer">Direct Hyperliquid L1 • 0.0000% Feeless fee</div>
    `;
  }

  // Trade Order Entry (#perps-open-position-v3)
  const m = getMarket(mv.sym);
  const availCash = availableForDex(m.dex);
  const notional = amtNum * mv.lev;
  const missingLimit = mv.orderType === 'limit' && !mv.limitPx && amtNum > 0;
  const overBal = connected && amtNum > availCash + 0.0001;
  const underMinNotional = amtNum > 0 && notional < 10;
  const valid = connected && !state.submitting && amtNum > 0 && !overBal && !missingLimit && !underMinNotional;

  const orderTypeLabels = { market: 'Market', limit: 'Limit', twap: 'TWAP' };
  const acSummary = mv.tp && mv.sl ? `TP/SL Set`
    : mv.tp ? `TP $${fmtPx(mv.tp)}`
    : mv.sl ? `SL $${fmtPx(mv.sl)}`
    : 'Auto-Close';

  const rightPill = mv.orderType === 'limit'
    ? `<button class="param-pill" onclick="openLimitPriceModal()">
        ${mv.limitPx
          ? `<span class="sec" style="font-weight:500">Limit</span> <span class="num">$${fmtPx(mv.limitPx)}</span>`
          : `${ICONS.plus} <span>Limit Price</span>`}
      </button>`
    : `<button class="param-pill" onclick="openAutoCloseModal()">
        ${(mv.tp || mv.sl) ? '' : `<span style="width:16px;height:16px;display:inline-flex">${ICONS.plus}</span>`}
        <span class="num">${acSummary}</span>
      </button>`;

  const levPct = ((mv.lev - 1) / Math.max(1, m.maxLev - 1)) * 100;

  return `
    <div class="trade-top">
      <button class="circle-btn" onclick="closeMover()">${ICONS.close}</button>
      <div style="min-width:0">
        <div style="font-size:16px;font-weight:600;display:flex;align-items:center;gap:5px;white-space:nowrap">
          ${mv.side === 'long' ? 'Long' : 'Short'}
          ${coinBadgeHTML(m, 18)}
          <span>${m.sym}</span>
        </div>
        <div class="sec num" style="font-size:12.5px;margin-top:1px;white-space:nowrap" id="mover-hdr-px">Price $${fmtPx(m.px)}</div>
      </div>
      <div class="trade-top-pills">
        <button class="order-type-pill" onclick="openMarginModeModal()">
          ${(mv.marginMode || 'isolated') === 'cross' ? 'Cross' : 'Isolated'}
          <span style="width:14px;height:14px;display:inline-flex">${ICONS.chevDown}</span>
        </button>
        <button class="order-type-pill" onclick="openOrderTypeModal()">
          ${orderTypeLabels[mv.orderType] || 'Market'}
          <span style="width:14px;height:14px;display:inline-flex">${ICONS.chevDown}</span>
        </button>
      </div>
    </div>

    <div class="amount-stage">
      <div class="big-usd num ${mv.raw ? '' : 'empty'}">$${displayStr}</div>
      <div id="mover-aux-slot">${moverAuxHTML(mv)}</div>
    </div>

    <button class="payment-row" onclick="${connected ? 'openPaymentModal()' : 'openWalletModal()'}">
      <div>
        <span style="font-weight:600">Perps Balance</span>
        <span class="sec num"> • ${connected ? fmtUsd(availCash) : 'Not connected'}</span>
      </div>
      <span style="width:16px;height:16px;color:var(--text-sec)">${ICONS.chevDown}</span>
    </button>

    <div class="param-pills">
      <button class="param-pill" onclick="toggleInlineLev()">
        ${ICONS.gauge}
        <span class="num" id="mover-lev-pill-txt">${mv.lev}x Leverage</span>
      </button>
      ${rightPill}
    </div>

    ${state.inlineLevOpen ? `
      <div class="inline-lev-overlay" onclick="if(event.target===this)toggleInlineLev()">
        <button style="display:inline-flex;align-items:center;gap:5px;font-size:16px" onclick="openLeverageChartModal()">
          <strong class="num" id="inline-lev-readout">${mv.lev}x</strong>
          <span class="sec">Leverage</span>
          <span style="width:15px;height:15px;color:var(--text-sec);display:inline-flex">${ICONS.chevRight}</span>
        </button>
        <div class="blue-pill-slider" id="inline-blue-slider">
          <div class="blue-pill-fill" id="inline-blue-fill" style="width:calc(${levPct}% * 0.86 + 14%)">
            <div class="blue-pill-knob"></div>
          </div>
        </div>
        <div class="dim" style="font-size:12px;margin-top:16px">Tap backdrop to return to keypad</div>
      </div>
    ` : ''}

    ${numpadHTML()}

    ${connected ? `
      <div class="slide-track ${state.submitting ? 'busy' : valid ? 'ready' : ''}" id="slide-track">
        <div class="slide-thumb" id="slide-thumb">
          <span class="${valid ? 'slide-shimmer' : ''}">${state.submitting ? 'Signing & sending to L1…' : `Slide to ${mv.side}`}</span>
          ${state.submitting ? '' : `<span style="width:20px;height:20px;display:inline-flex">${ICONS.doubleChev}</span>`}
        </div>
      </div>
    ` : `
      <div style="margin:12px 24px 0">
        <button class="glass-purple-btn" style="width:100%" onclick="openWalletModal()">Connect wallet to ${mv.side}</button>
      </div>
    `}

    <div class="fee-footer">
      <button style="display:inline-flex;align-items:center;gap:4px;color:var(--text-dim)" onclick="openFeesModal('${m.sym}')">
        <span style="width:13px;height:13px;display:inline-flex">${ICONS.info}</span>
        <span class="num">${m.feeProv.toFixed(4)}% L1 fee (0% builder)</span>
      </button>
      <span>•</span>
      <button style="color:var(--text-dim)" onclick="openFeesModal('${m.sym}')">Fee Breakdown</button>
    </div>
  `;
}

function numpadHTML() {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'];
  return `<div class="numpad">
    ${keys.map(k => `
      <button class="numkey num" onclick="pressNumKey('${k}')">
        ${k === 'del' ? `<span style="width:20px;height:20px;display:inline-flex">${ICONS.backspace}</span>` : k}
      </button>
    `).join('')}
  </div>`;
}

/* ==========================================================================
   Bottom Modal Sheets
   ========================================================================== */

function renderModalSheet() {
  const md = state.modal;
  if (!md) return '';

  if (md.kind === 'wallet') {
    const w = state.wallet;
    const netToggle = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#141416;padding:4px;border-radius:16px;margin-bottom:16px">
        <button style="height:32px;border-radius:12px;font-size:13px;font-weight:600;background:${!state.isTestnet ? '#26262A' : 'transparent'};color:${!state.isTestnet ? '#EEE' : '#777'}" onclick="switchHlNetwork(false)">Mainnet</button>
        <button style="height:32px;border-radius:12px;font-size:13px;font-weight:600;background:${state.isTestnet ? '#26262A' : 'transparent'};color:${state.isTestnet ? '#FFD54F' : '#777'}" onclick="switchHlNetwork(true)">Testnet</button>
      </div>
    `;

    if (w.address) {
      const unified = w.abstraction === 'unifiedAccount' || w.abstraction === 'portfolioMargin';
      return `
        <div style="padding:20px 24px 26px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
            <button class="circle-btn" onclick="closeModal()">${ICONS.close}</button>
            <span style="font-size:18px;font-weight:600">Hyperliquid Account</span>
            <span style="width:40px"></span>
          </div>
          ${netToggle}

          <div style="background:#171717;border-radius:22px;padding:14px 18px;margin-bottom:12px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="sec" style="font-size:14px">${w.walletName || 'Wallet'}</span>
              <span class="num" style="font-size:15px;font-weight:600">${shortAddr(w.address)}</span>
            </div>
            <div style="height:1px;background:var(--line);margin:12px 0"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px">
              <span class="sec">1-Click Agent Signing</span>
              ${w.mode === 'watch'
                ? `<span class="dim">Read-only</span>`
                : w.agentApproved
                  ? `<span class="up" style="font-weight:600">● Enabled (0% fee)</span>`
                  : `<button class="chip-add-purple" onclick="approveAgentNow()">Enable Now</button>`}
            </div>
            <div style="height:1px;background:var(--line);margin:12px 0"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px">
              <span class="sec">HIP-3 Collateral Mode</span>
              ${unified
                ? `<span class="up" style="font-weight:600">Unified Account</span>`
                : w.mode !== 'watch'
                  ? `<button class="chip-add-purple" onclick="enableUnifiedMarginNow()">Enable Unified</button>`
                  : `<span class="sec">${w.abstraction}</span>`}
            </div>
          </div>

          <div style="background:#171717;border-radius:22px;padding:12px 18px;margin-bottom:16px;font-size:14px" class="num">
            <div style="display:flex;justify-content:space-between;padding:5px 0"><span class="sec">Main Perps USDC</span><span>${fmtUsd(state.nativeWithdrawable)}</span></div>
            <div style="display:flex;justify-content:space-between;padding:5px 0"><span class="sec">HIP-3 (XYZ) USDC</span><span>${fmtUsd(state.xyzWithdrawable)}</span></div>
            <div style="display:flex;justify-content:space-between;padding:5px 0"><span class="sec">Hyperliquid Spot USDC</span><span>${fmtUsd(state.spotUsdc)}</span></div>
            ${!state.isTestnet ? `<div style="display:flex;justify-content:space-between;padding:5px 0"><span class="sec">Arbitrum One USDC</span><span>${fmtUsd(state.arbUsdc)}</span></div>` : ''}
          </div>

          <button class="cta-dark" style="color:var(--red)" onclick="disconnectWallet()">Disconnect</button>
        </div>
      `;
    }

    const providersHTML = state.discoveredProviders.length
      ? state.discoveredProviders.map(p => `
          <button class="wallet-opt-card" onclick="connectInjectedWallet('${p.id}')">
            ${p.icon
              ? `<img src="${p.icon}" style="width:34px;height:34px;border-radius:10px">`
              : `<div style="width:34px;height:34px;border-radius:10px;background:#262434;color:var(--purple);display:grid;place-items:center">${ICONS.wallet}</div>`}
            <div style="flex:1">
              <div style="font-size:16px;font-weight:600">${p.name}</div>
              <div class="sec" style="font-size:12px">EIP-712 Agent signing · 0% builder fee</div>
            </div>
            <span style="width:16px;height:16px;color:var(--text-dim)">${ICONS.chevRight}</span>
          </button>
        `).join('')
      : `<div style="background:#171717;border-radius:20px;padding:14px 16px;margin-bottom:10px;font-size:13px" class="sec">
          No injected EVM browser wallet found. Open this URL inside Phantom / Rabby / MetaMask mobile browser, or connect with a Hyperliquid API Wallet key below.
        </div>`;

    return `
      <div style="padding:20px 24px 26px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <button class="circle-btn" onclick="closeModal()">${ICONS.close}</button>
          <span style="font-size:18px;font-weight:600">Connect to Hyperliquid</span>
          <span style="width:40px"></span>
        </div>
        ${netToggle}
        ${providersHTML}

        <div style="margin-top:14px;background:#161618;border-radius:22px;padding:14px 16px">
          <div style="font-size:13px;font-weight:600;margin-bottom:10px;color:var(--text-sec)">API Wallet / Watch Address</div>
          <input class="hl-input num" id="hl-manual-addr" placeholder="Account 0x… address (leave blank if master key)" style="margin-bottom:8px">
          <input class="hl-input num" id="hl-manual-key" type="password" placeholder="Optional: API Agent key (0x…) to trade" style="margin-bottom:10px">
          <button class="cta-white" style="height:42px;font-size:15px" onclick="connectWithKeyOrWatch()">Continue</button>
        </div>
      </div>
    `;
  }

  if (md.kind === 'fees') {
    const m = getMarket(md.sym || state.activeSym);
    return `
      <div style="padding:20px 24px 26px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
          <button class="circle-btn" onclick="closeModal()">${ICONS.close}</button>
          <span style="font-size:18px;font-weight:500">Fees (${m.sym})</span>
          <span style="width:40px"></span>
        </div>
        <div style="background:#171717;border-radius:22px;padding:4px 20px">
          <div style="height:56px;display:flex;align-items:center;justify-content:space-between;font-size:17px">
            <span style="font-weight:500">Builder fee (Feeless)</span>
            <span class="up num" style="font-weight:600">0.0000%</span>
          </div>
          <div style="height:1px;background:var(--line)"></div>
          <div style="height:56px;display:flex;align-items:center;justify-content:space-between;font-size:17px">
            <span style="font-weight:500">Hyperliquid L1 taker fee</span>
            <span class="sec num">${m.feeProv.toFixed(4)}%</span>
          </div>
          <div style="height:1px;background:var(--line)"></div>
          <div style="height:52px;display:flex;align-items:center;justify-content:space-between;font-size:14px">
            <span class="dim">Phantom builder fee saved</span>
            <span class="dim num" style="text-decoration:line-through">0.0870%</span>
          </div>
        </div>
      </div>
    `;
  }

  if (md.kind === 'availFunds') {
    const tot = accountTotals();
    return `
      <div style="padding:20px 24px 26px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
          <button class="circle-btn" onclick="closeModal()">${ICONS.close}</button>
          <span style="font-size:18px;font-weight:600">Available Funds</span>
          <span style="width:40px"></span>
        </div>
        <div style="background:#171717;border-radius:22px;padding:6px 20px;margin-bottom:18px">
          <div style="height:50px;display:flex;align-items:center;justify-content:space-between;font-size:16px">
            <span class="sec">Main Perps withdrawable</span>
            <span class="num" style="font-weight:600">${fmtUsd(state.nativeWithdrawable)}</span>
          </div>
          <div style="height:1px;background:var(--line)"></div>
          <div style="height:50px;display:flex;align-items:center;justify-content:space-between;font-size:16px">
            <span class="sec">HIP-3 (XYZ) withdrawable</span>
            <span class="num">${fmtUsd(state.xyzWithdrawable)}</span>
          </div>
          <div style="height:1px;background:var(--line)"></div>
          <div style="height:50px;display:flex;align-items:center;justify-content:space-between;font-size:16px">
            <span class="sec">Hyperliquid Spot USDC</span>
            <span class="num">${fmtUsd(state.spotUsdc)}</span>
          </div>
          <div style="height:1px;background:var(--line)"></div>
          <div style="height:50px;display:flex;align-items:center;justify-content:space-between;font-size:16px">
            <span class="sec">In open positions</span>
            <span class="num">${fmtUsd(tot.positionsValue)}</span>
          </div>
        </div>
        <button class="cta-white" onclick="closeModal()">Done</button>
      </div>
    `;
  }

  if (md.kind === 'payment') {
    const m = getMarket(state.mover?.sym || state.activeSym);
    const avail = availableForDex(m.dex);
    return `
      <div style="padding:20px 24px 26px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
          <button class="circle-btn" onclick="closeModal()">${ICONS.close}</button>
          <span style="font-size:18px;font-weight:500">Collateral Balance</span>
          <span style="width:40px"></span>
        </div>
        <button style="width:100%;display:flex;align-items:center;gap:12px;padding:10px 0" onclick="closeModal()">
          <div class="hl-tx-avatar" style="width:36px;height:36px">${ICONS.hlBowtie}</div>
          <div style="flex:1;text-align:left">
            <div style="font-size:16px;font-weight:500">Hyperliquid Perps USDC</div>
            <div class="sec num" style="font-size:14px">${fmtUsd(avail)} available</div>
          </div>
          <span style="width:20px;height:20px">${ICONS.check}</span>
        </button>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px">
          ${[25, 50, 75, 100].map(p => `
            <button class="param-pill" onclick="setMoverPct(${p}, ${avail});closeModal()">${p}%</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (md.kind === 'marginMode') {
    const m = getMarket(state.mover?.sym || state.activeSym);
    const existing = state.positions.find(p => p.coin === m.coin);
    const cur = state.mover ? (state.mover.marginMode || 'isolated') : 'isolated';
    const opts = [
      ['isolated', 'Isolated', 'Margin is capped to the amount allocated to this position. You can only lose what you put in.'],
      ['cross', 'Cross', m.onlyIsolated
        ? `${m.sym} only supports Isolated margin on Hyperliquid L1.`
        : 'Shares available Perps balance across cross positions to help prevent liquidation.'],
    ];
    return `
      <div class="sheet-header-blur" style="text-align:center">
        <div class="grabber"></div>
        <div style="font-size:16px;font-weight:600;margin-top:10px">Margin Mode</div>
        <div class="sec" style="font-size:12px;margin-top:2px">${existing ? `Locked to ${existing.levType} while ${m.sym} position is open` : `Choose margin mode for ${m.sym}`}</div>
      </div>
      <div style="padding:10px 24px 22px">
        ${opts.map(([id, t, desc]) => {
          const disabled = (id === 'cross' && m.onlyIsolated) || (existing && existing.levType !== id);
          return `
            <button class="order-type-card ${cur === id ? 'selected' : ''}" style="${disabled ? 'opacity:0.45;cursor:not-allowed' : ''}" onclick="${disabled ? `showToast('${m.onlyIsolated ? `${m.sym} is isolated-only` : `Close existing ${m.sym} position first to switch margin mode`}')` : `selectMarginMode('${id}')`}">
              <div style="padding-right:10px">
                <div style="font-size:16px;font-weight:600;display:flex;align-items:center;gap:6px">
                  ${t} <span style="width:14px;height:14px;color:var(--text-dim);display:inline-flex">${ICONS.info}</span>
                </div>
                <div class="sec" style="font-size:14px;margin-top:4px;line-height:19px">${desc}</div>
              </div>
              ${cur === id ? `<span style="width:20px;height:20px;flex:none">${ICONS.check}</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  if (md.kind === 'orderType') {
    const cur = state.mover ? state.mover.orderType : 'market';
    const opts = [
      ['market', 'Market Order', 'Execute immediately on Hyperliquid L1'],
      ['limit', 'Limit Order', 'Rest on the L1 order book at your target price'],
      ['twap', 'TWAP (30m)', 'Split execution evenly across 30 minutes on L1'],
    ];
    return `
      <div class="sheet-header-blur" style="text-align:center">
        <div class="grabber"></div>
        <div style="font-size:16px;font-weight:600;margin-top:10px">Order Type</div>
        <div class="sec" style="font-size:12px;margin-top:2px">Choose Hyperliquid L1 order type</div>
      </div>
      <div style="padding:10px 24px 22px">
        ${opts.map(([id, t, desc]) => `
          <button class="order-type-card ${cur === id ? 'selected' : ''}" onclick="selectOrderType('${id}')">
            <div>
              <div style="font-size:16px;font-weight:600;display:flex;align-items:center;gap:6px">
                ${t} <span style="width:14px;height:14px;color:var(--text-dim);display:inline-flex">${ICONS.info}</span>
              </div>
              <div class="sec" style="font-size:14px;margin-top:4px">${desc}</div>
            </div>
            ${cur === id ? `<span style="width:20px;height:20px">${ICONS.check}</span>` : ''}
          </button>
        `).join('')}
      </div>
    `;
  }

  if (md.kind === 'leverageChart') {
    const m = getMarket(md.sym);
    const lev = md.lev;
    const distPct = (90 / lev).toFixed(1);
    const pct = ((lev - 1) / Math.max(1, m.maxLev - 1)) * 100;
    return `
      <div class="sheet-header-blur" style="text-align:center">
        <div class="grabber"></div>
        <div style="font-size:16px;font-weight:600;margin-top:10px">Leverage</div>
        <div class="sec" style="font-size:12px;margin-top:2px">Max ${m.maxLev}x on ${m.sym}</div>
      </div>
      <div style="padding:10px 24px 24px">
        <div style="display:grid;grid-template-columns:1fr 1px 1fr;align-items:center;text-align:center;margin-bottom:14px">
          <div>
            <div style="font-size:14px"><strong class="up num" id="mlev-prof">+${(lev * 1).toFixed(1)}%</strong> on a 1% move</div>
            <div class="dim" style="font-size:12px;margin-top:3px">Potential profit</div>
          </div>
          <div style="height:34px;background:var(--line)"></div>
          <div>
            <div style="font-size:14px"><strong class="down num" id="mlev-dist">${distPct}%</strong> away</div>
            <div class="dim" style="font-size:12px;margin-top:3px">Est. liquidation distance</div>
          </div>
        </div>

        <div style="height:175px;margin:0 -24px">
          <canvas id="modal-chart" style="width:100%;height:175px;display:block"></canvas>
        </div>

        <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:14px;font-size:16px">
          <span style="width:18px;height:18px;display:inline-flex">${ICONS.gauge}</span>
          <strong class="num" id="mlev-val">${lev}x</strong> <span class="sec">Leverage</span>
        </div>

        <div class="blue-pill-slider" id="modal-blue-slider">
          <div class="blue-pill-fill" id="mlev-fill" style="width:calc(${pct}% * 0.86 + 14%)">
            <div class="blue-pill-knob"></div>
          </div>
        </div>

        <button class="cta-white" style="margin-top:20px" onclick="saveLeverageModal()">Save</button>
      </div>
    `;
  }

  if (md.kind === 'autoClose') {
    const mode = md.mode || 'pct';
    const tf = md.tf || 'LIVE';
    const grip = '<span class="grip-dots"><i></i><i></i><i></i><i></i><i></i><i></i></span>';
    return `
      <div class="sheet-header-blur">
        <div class="grabber"></div>
        <div style="font-size:16px;font-weight:600;margin-top:10px;display:flex;align-items:center;gap:6px">
          Auto Close <span style="width:13px;height:13px;color:var(--text-dim);display:inline-flex">${ICONS.info}</span>
        </div>
        <div class="dim" style="font-size:12px;margin-top:2px">On-chain Hyperliquid TP / SL trigger orders</div>
      </div>
      <div style="padding:6px 24px 22px">
        <div style="display:grid;grid-template-columns:1fr 1px 1fr;text-align:center;align-items:center;padding:4px 0 12px">
          <div>
            <div class="up num" style="font-size:24px;font-weight:700" id="ac-top-tp">-</div>
            <div class="dim" style="font-size:12px;margin-top:3px">Potential profit</div>
          </div>
          <div style="height:44px;background:var(--line)"></div>
          <div>
            <div class="down num" style="font-size:24px;font-weight:700" id="ac-top-sl">-</div>
            <div class="dim" style="font-size:12px;margin-top:3px">Potential loss</div>
          </div>
        </div>

        <div class="drag-chart-stage" id="ac-stage">
          <canvas id="modal-chart"></canvas>
          <div class="drag-zone tp" id="ac-zone-tp"></div>
          <div class="drag-zone sl" id="ac-zone-sl"></div>
          <div class="entry-ref-line" id="ac-entry-line">
            <span class="entry-ref-pill" style="left:20px">Entry</span>
            <span class="entry-ref-pill num" style="right:20px" id="ac-entry-px"></span>
          </div>

          <div class="target-line tp" id="ac-line-tp">
            <div class="target-handle" id="ac-handle-tp">
              ${grip}
              <span id="ac-label-tp">Take Profit</span>
              <button class="handle-x" id="ac-x-tp" type="button">✕</button>
            </div>
            <div class="target-px-tag num" id="ac-tag-tp"></div>
          </div>

          <div class="target-line sl" id="ac-line-sl">
            <div class="target-handle" id="ac-handle-sl">
              ${grip}
              <span id="ac-label-sl">Stop Loss</span>
              <button class="handle-x" id="ac-x-sl" type="button">✕</button>
            </div>
            <div class="target-px-tag num" id="ac-tag-sl"></div>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px">
          <div style="display:flex;gap:6px">
            ${['LIVE', '1D', '1W', '1M'].map(t => `
              <button class="tf-btn ${tf === t ? 'active' : ''}" style="padding:0 12px" onclick="setModalTf('${t}')">
                ${t === 'LIVE' ? '<span class="live-dot"></span>' : ''}${t}
              </button>
            `).join('')}
          </div>
          <button class="ctrl-pill" onclick="toggleModalChartMode()">
            ${(md.chartMode || 'line') === 'candles' ? ICONS.lineChart : ICONS.candles}
          </button>
        </div>

        <div style="background:#161616;border-radius:26px;padding:13px 18px;margin-top:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px">
            <span class="sec" style="display:inline-flex;align-items:center;gap:5px">
              Take Profit <span style="width:12px;height:12px;color:var(--text-dim);display:inline-flex">${ICONS.info}</span>
            </span>
            <div style="display:flex;align-items:center;gap:8px">
              <button class="num" style="font-weight:600" id="ac-row-tp" onclick="nudgeAutoClose('tp')"></button>
              <button class="dim" id="ac-row-tp-x" onclick="clearAutoClose('tp')">⊗</button>
            </div>
          </div>

          <div class="ac-divider-wrap">
            <div class="ac-divider-line"></div>
            <div class="ac-mode-toggle">
              <button class="${mode === 'pct' ? 'active' : ''}" onclick="setAutoCloseMode('pct')">%</button>
              <button class="${mode === 'usd' ? 'active' : ''}" onclick="setAutoCloseMode('usd')">$</button>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px">
            <span class="sec" style="display:inline-flex;align-items:center;gap:5px">
              Stop Loss <span style="width:12px;height:12px;color:var(--text-dim);display:inline-flex">${ICONS.info}</span>
            </span>
            <div style="display:flex;align-items:center;gap:8px">
              <button class="num" style="font-weight:600" id="ac-row-sl" onclick="nudgeAutoClose('sl')"></button>
              <button class="dim" id="ac-row-sl-x" onclick="clearAutoClose('sl')">⊗</button>
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px">
          <button class="cta-dark" onclick="resetAutoCloseModal()">Reset</button>
          <button class="cta-white" ${state.submitting ? 'disabled' : ''} onclick="saveAutoCloseModal()">${state.submitting ? 'Saving…' : 'Save'}</button>
        </div>
      </div>
    `;
  }

  if (md.kind === 'limitPrice') {
    const tf = md.tf || '1D';
    const presets = md.side === 'long' ? [-1, -5, -10, -20] : [1, 5, 10, 20];
    const grip = '<span class="grip-dots"><i></i><i></i><i></i><i></i><i></i><i></i></span>';
    return `
      <div class="sheet-header-blur" style="text-align:center">
        <div class="grabber"></div>
        <div style="font-size:16px;font-weight:600;margin-top:10px">Limit Price</div>
        <div class="sec" style="font-size:12px;margin-top:2px">Open a position when your price target is hit</div>
      </div>
      <div style="padding:8px 24px 22px">
        <div class="drag-chart-stage" style="height:195px" id="lim-stage">
          <canvas id="modal-chart"></canvas>
          <div class="drag-zone" id="lim-zone" style="background:rgba(171,159,242,0.09)"></div>
          <div class="entry-ref-line" id="lim-cur-line">
            <span class="entry-ref-pill" style="left:20px">Current Price</span>
            <span class="entry-ref-pill num" style="right:20px" id="lim-cur-px"></span>
          </div>
          <div class="target-line limit" id="lim-line">
            <div class="target-handle">${grip} <span id="lim-handle-lbl">Limit Price</span><button class="handle-x" id="lim-x" type="button">+</button></div>
            <div class="target-px-tag num" id="lim-tag-px"></div>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px">
          <div style="display:flex;gap:6px">
            ${['LIVE', '1D', '1W', '1M'].map(t => `
              <button class="tf-btn ${tf === t ? 'active' : ''}" style="padding:0 12px" onclick="setModalTf('${t}')">
                ${t === 'LIVE' ? '<span class="live-dot"></span>' : ''}${t}
              </button>
            `).join('')}
          </div>
          <button class="ctrl-pill" onclick="toggleModalChartMode()">
            ${(md.chartMode || 'line') === 'candles' ? ICONS.lineChart : ICONS.candles}
          </button>
        </div>

        <div style="background:#161616;border-radius:26px;padding:16px 18px;margin-top:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-size:16px;font-weight:500">Limit Price</div>
              <div class="dim num" style="font-size:12px;margin-top:2px" id="lim-diff-txt">- from current price</div>
            </div>
            <div class="num" style="font-size:18px;font-weight:600" id="lim-val-txt">$0</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px">
            ${presets.map(p => `
              <button class="param-pill num" style="height:32px;font-size:13px" onclick="setLimitPreset(${p})">${p > 0 ? '+' + p : p}%</button>
            `).join('')}
          </div>
        </div>
        <button class="cta-white" id="lim-save-btn" style="margin-top:16px" onclick="saveLimitPriceModal()">Save</button>
      </div>
    `;
  }

  if (md.kind === 'limitOrderDetail') {
    const o = state.openOrders.find(x => x.id === md.orderId);
    if (!o) return '';
    const m = getMarket(o.sym);
    const diffPct = m.px > 0 ? ((o.limitPx - m.px) / m.px) * 100 : 0;
    return `
      <div class="sheet-header-blur" style="text-align:center">
        <div class="grabber"></div>
        <div style="font-size:16px;font-weight:600;margin-top:10px">Limit Order</div>
        <div class="sec" style="font-size:12px;margin-top:2px">${o.side === 'long' ? 'Long' : 'Short'} ${o.sym} · OID #${o.oid}</div>
      </div>
      <div style="padding:10px 24px 24px">
        <div style="height:150px;margin:0 -24px">
          <canvas id="modal-chart" style="width:100%;height:150px;display:block"></canvas>
        </div>
        <div style="background:#161616;border-radius:26px;padding:16px 18px;margin-top:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-size:16px;font-weight:500">Limit Price</div>
              <div class="dim num" style="font-size:12px;margin-top:2px">${fmtPct(diffPct)} from current price</div>
            </div>
            <div class="num" style="font-size:18px;font-weight:600">$${fmtPx(o.limitPx)}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px">
            <span style="font-size:16px;font-weight:500">Order Value</span>
            <span class="num" style="font-size:18px;font-weight:600">${fmtUsd(o.notional)} (${fmtSize(o.size)} ${o.sym})</span>
          </div>
        </div>
        <button class="cta-white" style="margin-top:16px" ${state.submitting ? 'disabled' : ''} onclick="cancelOpenOrder('${o.id}')">${state.submitting ? 'Canceling…' : 'Cancel Order'}</button>
      </div>
    `;
  }

  if (md.kind === 'editPosition') {
    const pos = state.positions.find(p => p.id === md.posId);
    if (!pos) return '';
    const items = [
      ['plus', 'Add Margin', 'Add USDC to an isolated position to lower liquidation risk', `openMarginMover('${pos.id}','addMargin')`],
      ['minus', 'Remove Margin', 'Withdraw excess isolated margin back to Perps balance', `openMarginMover('${pos.id}','removeMargin')`],
      ['swap', 'Flip Position', `Reverse ${pos.sym} from ${pos.side} to ${pos.side === 'long' ? 'short' : 'long'} on L1`, `flipPosition('${pos.id}')`],
      ['shield', 'Auto Close (TP / SL)', 'Place on-chain Hyperliquid TP / SL trigger orders', `openAutoCloseForPosition('${pos.id}')`],
    ];
    return `
      <div class="sheet-header-blur" style="text-align:center">
        <div class="grabber"></div>
        <div style="font-size:16px;font-weight:600;margin-top:10px">Edit Position</div>
      </div>
      <div style="padding:10px 24px 24px">
        <div style="background:#161616;border-radius:26px;padding:4px 16px">
          ${items.map(([ic, t, sub, fn], idx) => `
            ${idx > 0 ? '<div style="height:1px;background:var(--line)"></div>' : ''}
            <button style="width:100%;display:flex;align-items:center;gap:14px;padding:15px 4px;text-align:left" onclick="${fn}">
              <span style="width:22px;height:22px;color:var(--text);flex:none">${ICONS[ic]}</span>
              <div>
                <div style="font-size:16px;font-weight:500">${t}</div>
                <div class="sec" style="font-size:13px;line-height:17px;margin-top:2px">${sub}</div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (md.kind === 'closePosition') {
    const pos = state.positions.find(p => p.id === md.posId);
    if (!pos) return '';
    const m = getMarket(pos.sym);
    const pct = md.pct;
    const eq = posEquity(pos) * (pct / 100);
    const pnl = posPnl(pos) * (pct / 100);
    const curNotional = posNotional(pos);
    const remNotional = curNotional * (1 - pct / 100);

    return `
      <div class="sheet-header-blur">
        <div class="grabber"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px">
          <div>
            <div style="font-size:16px;font-weight:600">Close ${pos.sym} ${pos.side === 'long' ? 'Long' : 'Short'}</div>
            <div class="dim" style="font-size:12px;margin-top:2px">Reduce-only market order on Hyperliquid L1</div>
          </div>
          <span class="order-type-pill" style="height:36px">Market</span>
        </div>
      </div>
      <div style="padding:18px 24px 22px">
        <div style="text-align:center;padding:16px 0 22px">
          <div class="big-usd num" style="font-size:54px" id="cp-eq">${fmtUsd(eq)}</div>
          <div class="sec num" style="font-size:14px;margin-top:4px" id="cp-pct">${pct}% of position</div>
        </div>

        <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:18px">
          <div>
            <div class="dim">Est. ${pnl >= 0 ? 'Profit' : 'Loss'}</div>
            <div class="num ${pnl >= 0 ? 'up' : 'down'}" style="font-size:16px;font-weight:600;margin-top:3px" id="cp-pnl">${fmtSignedUsd(pnl)}</div>
          </div>
          <div style="text-align:right">
            <div class="dim">Position Size</div>
            <div class="num" style="font-size:16px;font-weight:600;margin-top:3px" id="cp-size">
              <span class="dim" style="text-decoration:line-through">${fmtUsd(curNotional)}</span>
              → ${pct >= 100 ? 'Closed' : fmtUsd(remNotional)}
            </div>
          </div>
        </div>

        <div class="lav-slider" id="close-pct-slider">
          <div class="lav-fill" id="cp-fill" style="width:calc(${pct}% * 0.88 + 12%)">
            <div class="lav-knob"></div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;font-size:12px" class="sec">
          ${[25, 50, 75, 100].map(p => `<button class="sec num" style="font-weight:600" onclick="setClosePct(${p})">${p}%</button>`).join('')}
        </div>

        <button class="cta-white" id="cp-btn" style="margin-top:18px" ${state.submitting ? 'disabled' : ''} onclick="confirmClosePosition('${pos.id}', state.modal.pct)">
          ${state.submitting ? 'Closing on L1…' : pct >= 100 ? 'Close position' : `Reduce ${pct}%`}
        </button>
        <div class="fee-footer" style="margin-bottom:0">
          ${m.feeProv.toFixed(4)}% L1 fee • 0.0000% builder fee
        </div>
      </div>
    `;
  }

  if (md.kind === 'historyDetail') {
    const h = state.history.find(x => x.id === md.itemId);
    if (!h) return '';
    const m = MARKET_BY_SYM.get(h.sym) || MARKET_BY_COIN.get(h.coin);
    const isTx = h.kind === 'deposit' || h.kind === 'withdraw';
    const txType = h.kind === 'deposit' ? 'Deposit' : h.kind === 'withdraw' ? 'Withdrawal' : 'Trade';
    const explorerUrl = h.hash
      ? `https://app.hyperliquid${state.isTestnet ? '-testnet' : ''}.xyz/explorer/tx/${h.hash}`
      : null;

    const headerAvatar = m
      ? coinBadgeHTML(m, 48)
      : `<div class="hl-tx-avatar" style="width:48px;height:48px">${ICONS.hlBowtie}</div>`;

    if (isTx) {
      return `
        <div class="act-detail-sheet">
          <div class="grabber" style="margin-top:8px"></div>
          <div class="act-detail-head">
            ${headerAvatar}
            <div class="act-detail-title">${h.title}</div>
          </div>

          <div class="act-kv-list">
            <div class="act-kv-row"><span>Date</span><span class="act-kv-val num">${h.dateFull}</span></div>
            <div class="act-kv-row"><span>Status</span><span class="act-kv-val">Success</span></div>
            <div class="act-kv-row"><span>Network</span><span class="act-kv-val">Hyperliquid <span class="hl-net-badge">${ICONS.hlBowtie}</span></span></div>
            <div class="act-kv-row"><span>Type</span><span class="act-kv-val">${txType}</span></div>
            ${explorerUrl ? `<div class="act-kv-row"><span>Transaction</span><a class="act-kv-val purple num" href="${explorerUrl}" target="_blank" rel="noopener" style="text-decoration:none">${shortAddr(h.hash)} <span style="width:14px;height:14px;display:inline-flex">${ICONS.extLink}</span></a></div>` : ''}
          </div>

          <div class="act-divider"></div>
          <div class="act-section-title">Perps Details</div>
          <div class="act-kv-row">
            <span>Amount</span>
            <span class="act-kv-val num">${fmtUsd(h.amount || 0)}</span>
          </div>
        </div>
      `;
    }

    const marketObj = m || getMarket(h.sym);
    const dirLabel = h.side === 'short' ? 'Short' : 'Long';
    const isClose = h.kind === 'close';

    return `
      <div class="act-detail-sheet">
        <div class="grabber" style="margin-top:8px"></div>
        <button class="act-detail-head" onclick="closeModal();openAsset('${marketObj.sym}')">
          ${coinBadgeHTML(marketObj, 48)}
          <div class="act-detail-title">${h.title}</div>
        </button>

        <div class="act-kv-list">
          <div class="act-kv-row"><span>Date</span><span class="act-kv-val num">${h.dateFull}</span></div>
          <div class="act-kv-row"><span>Status</span><span class="act-kv-val">Success</span></div>
          <div class="act-kv-row"><span>Network</span><span class="act-kv-val">Hyperliquid <span class="hl-net-badge">${ICONS.hlBowtie}</span></span></div>
          <div class="act-kv-row"><span>Type</span><span class="act-kv-val">Trade</span></div>
          ${explorerUrl ? `<div class="act-kv-row"><span>L1 Fill Tx</span><a class="act-kv-val purple num" href="${explorerUrl}" target="_blank" rel="noopener" style="text-decoration:none">${shortAddr(h.hash)} <span style="width:14px;height:14px;display:inline-flex">${ICONS.extLink}</span></a></div>` : ''}
        </div>

        <div class="act-divider"></div>

        <div class="act-section-title">Perps Details</div>
        <div class="act-kv-list" style="margin-top:0">
          <div class="act-kv-row"><span>Market</span><span class="act-kv-val">${marketObj.sym}-USD</span></div>
          <div class="act-kv-row"><span>Direction</span><span class="act-kv-val">${dirLabel}</span></div>
          <div class="act-kv-row"><span>Order Type</span><span class="act-kv-val">${h.orderType || 'Market'}</span></div>
          <div class="act-kv-row"><span>Price</span><span class="act-kv-val num">$${fmtPx(h.price)}</span></div>
          <div class="act-kv-row"><span>Size</span><span class="act-kv-val num">${fmtSize(h.size)} ${marketObj.sym} ${coinBadgeHTML(marketObj, 20)}</span></div>
          <div class="act-kv-row"><span>Trade Value</span><span class="act-kv-val num">${fmtUsd(h.tradeValue)}</span></div>
          <div class="act-kv-row"><span>Fee</span><span class="act-kv-val num">${fmtUsd(h.fee)}${h.builderFee > 0 ? ` (+${fmtUsd(h.builderFee)} builder)` : ' (0% builder)'}</span></div>
          ${isClose ? `
            <div class="act-kv-row">
              <span>Realized PnL</span>
              <span class="act-kv-val num ${(h.pnl || 0) >= 0 ? 'up' : 'down'}">${fmtSignedUsd(h.pnl || 0)}</span>
            </div>
            <div class="act-kv-row">
              <span>Entry Price</span>
              <span class="act-kv-val num">$${fmtPx(h.entryPx || h.price)}</span>
            </div>
          ` : ''}
        </div>

        <div class="act-divider"></div>
        <button class="act-action-btn" onclick="closeModal();openAsset('${marketObj.sym}')">Trade Again</button>
      </div>
    `;
  }

  if (md.kind === 'edu') {
    return `
      <div style="padding:22px 24px 26px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <button class="circle-btn" onclick="closeModal()">${ICONS.close}</button>
          <span style="font-size:18px;font-weight:600">Direct Hyperliquid L1</span>
          <span style="width:40px"></span>
        </div>
        <p class="sec" style="font-size:15px;line-height:21px;margin:0 0 16px">
          Wallet apps attach an opt-in <code style="color:var(--purple-soft)">builder</code> fee (e.g. <strong style="color:var(--text)">0.0870%</strong> per fill — nearly 10× the HIP-3 exchange fee on markets like SP500). Feeless signs and sends your orders directly to <code style="color:var(--purple-soft)">api.hyperliquid.xyz/exchange</code> with the <code style="color:var(--purple-soft)">builder</code> field omitted, so you pay <strong class="up">0.0000% builder fees</strong>.
        </p>
        <button class="cta-white" onclick="closeModal()">Got it</button>
      </div>
    `;
  }

  return '';
}

function renderConfirmationOverlay() {
  const cf = state.confirmation;
  if (!cf) return '';
  const m = getMarket(cf.sym);
  const peers = MARKETS.filter(x => x.sym !== m.sym).slice(0, 2);

  return `
    <div class="confetti-layer">
      <svg viewBox="0 0 375 310" width="100%" height="310" fill="none">
        <rect x="88" y="-12" width="76" height="22" rx="11" transform="rotate(-14 88 -12)" fill="#FFD54F"/>
        <ellipse cx="192" cy="36" rx="16" ry="25" transform="rotate(8 192 36)" fill="#45E863"/>
        <path d="M242 36 C260 34, 270 24, 274 6" stroke="#5EA8FF" stroke-width="14" stroke-linecap="round"/>
        <path d="M336 -8 C346 18, 338 42, 318 58" stroke="#FFC4D6" stroke-width="18" stroke-linecap="round"/>
        <ellipse cx="72" cy="144" rx="20" ry="30" transform="rotate(-24 72 144)" fill="#B5A8FA"/>
        <path d="M240 132 Q252 118 260 130 T280 126 T300 132" stroke="#B5A8FA" stroke-width="11" stroke-linecap="round"/>
        <path d="M342 54 Q354 66 340 78 T344 102" stroke="#5EA8FF" stroke-width="11" stroke-linecap="round"/>
        <circle cx="288" cy="96" r="12" fill="#5EA8FF"/>
        <polygon points="68,42 74,52 85,50 80,60 88,68 77,70 74,80 66,72 56,74 60,63 53,55 64,53" fill="#FFD6DF"/>
      </svg>
    </div>

    <div style="position:relative;z-index:2">
      <button class="circle-btn" onclick="dismissConfirmation()">${ICONS.close}</button>
    </div>

    <div style="position:relative;z-index:2;text-align:center;margin-top:-10px">
      <div style="font-size:17px;font-weight:500;color:var(--text-sec)">
        ${cf.title}${cf.valueNote ? ` <span class="${cf.noteTone || ''}">${cf.valueNote}</span>` : ''}
      </div>
      <div class="num" style="font-size:74px;line-height:86px;font-weight:400;margin-top:8px;letter-spacing:-2px">${cf.hero}</div>
      <div style="display:inline-flex;align-items:center;gap:7px;margin-top:8px;font-size:16px;color:var(--text-sec);font-weight:600">
        ${coinBadgeHTML(m, 20)}
        ${m.sym}
      </div>
    </div>

    <div style="position:relative;z-index:2">
      <div style="display:flex;align-items:center;gap:12px;color:var(--text-sec);font-size:15px;font-weight:500">
        <div style="flex:1;height:1px;background:var(--line)"></div>
        <span>People also trade</span>
        <div style="flex:1;height:1px;background:var(--line)"></div>
      </div>
      <div class="similar-grid">
        ${peers.map(p => `
          <button class="similar-card" onclick="dismissConfirmation();openAsset('${p.sym}')">
            ${coinBadgeHTML(p, 28)}
            <div style="margin-top:10px;font-size:14px;font-weight:600;display:flex;align-items:center;gap:5px">
              ${p.sym} <span class="lev-tag" style="height:16px;font-size:10px">${p.maxLev}x</span>
            </div>
            <div class="num" style="font-size:13px;margin-top:4px">
              <span class="sec">$${fmtPx(p.px)}</span>
              <span class="${p.chg >= 0 ? 'up' : 'down'}"> (${fmtPct(p.chg)})</span>
            </div>
          </button>
        `).join('')}
      </div>
      <button class="glass-purple-btn" style="width:100%;margin-top:18px" onclick="dismissConfirmation()">Done</button>
    </div>
  `;
}

/* ==========================================================================
   Canvas Chart Engine (Main Chart + Interactive TP/SL, Limit & Leverage Charts)
   ========================================================================== */

function drawMainChart() {
  const canvas = document.getElementById('main-chart');
  if (!canvas) return;
  const m = getMarket(state.activeSym);
  const bars = ensureCandles(m, state.tf, true);
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 375;
  const h = canvas.clientHeight || 240;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const pos = state.screen === 'position'
    ? state.positions.find(p => p.id === state.activePosId)
    : state.positions.find(p => p.coin === m.coin);

  let minP = Math.min(...bars.map(b => b.l));
  let maxP = Math.max(...bars.map(b => b.h));
  if (pos && state.screen === 'position') {
    minP = Math.min(minP, pos.entry * 0.996);
    maxP = Math.max(maxP, pos.entry * 1.004);
    if (pos.liqPx) minP = Math.min(minP, pos.liqPx * 0.998);
    if (pos.tp) maxP = Math.max(maxP, pos.tp);
    if (pos.sl) minP = Math.min(minP, pos.sl);
  }

  const padTop = 18, padBot = 24, padRight = 62;
  const plotW = w - padRight;
  const plotH = h - padTop - padBot;
  const span = (maxP - minP) || (m.px * 0.002) || 1;
  const Y = v => padTop + (1 - (v - minP) / span) * plotH;
  const X = i => 12 + (i / Math.max(1, bars.length - 1)) * (plotW - 20);

  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  ctx.fillStyle = '#8E8E93';
  ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'right';
  [0.12, 0.5, 0.88].forEach(f => {
    const y = padTop + f * plotH;
    const val = maxP - f * span;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    ctx.fillText(fmtPx(val), w - 8, y + 4);
  });

  if (state.chartMode === 'candles') {
    const bw = Math.max(2.5, Math.min(8, (plotW / bars.length) * 0.62));
    bars.forEach((b, i) => {
      const x = X(i);
      const col = b.c >= b.o ? '#00EC4C' : '#FF0029';
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x, Y(b.h)); ctx.lineTo(x, Y(b.l)); ctx.stroke();
      const top = Y(Math.max(b.o, b.c));
      const bot = Y(Math.min(b.o, b.c));
      ctx.fillStyle = col;
      ctx.fillRect(x - bw / 2, top, bw, Math.max(1.8, bot - top));
    });
  } else {
    const up = bars[bars.length - 1].c >= bars[0].o;
    const col = up ? '#00EC4C' : '#FF0029';
    const grad = ctx.createLinearGradient(0, padTop, 0, h - padBot);
    grad.addColorStop(0, up ? 'rgba(0,236,76,0.24)' : 'rgba(255,0,41,0.24)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath();
    bars.forEach((b, i) => i ? ctx.lineTo(X(i), Y(b.c)) : ctx.moveTo(X(i), Y(b.c)));
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.1;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.lineTo(X(bars.length - 1), h - padBot);
    ctx.lineTo(X(0), h - padBot);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
  }

  if (m.px > 0) {
    const curY = Math.max(padTop, Math.min(h - padBot, Y(m.px)));
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.moveTo(0, curY); ctx.lineTo(w - 60, curY); ctx.stroke();
    ctx.restore();
    drawTagPill(ctx, w - 62, curY, fmtPx(m.px), '#1F1F1F', '#EEEEEE');
  }

  if (pos) {
    const ey = Math.max(padTop, Math.min(h - padBot, Y(pos.entry)));
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.moveTo(46, ey); ctx.lineTo(w - 62, ey); ctx.stroke();
    ctx.restore();
    drawTagPill(ctx, 6, ey, 'Entry', '#1C1C1C', '#EEEEEE');

    if (state.screen === 'position' && pos.liqPx) {
      const ly = Math.min(h - padBot - 4, Math.max(padTop + 4, Y(pos.liqPx)));
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = 'rgba(255,0,41,0.65)';
      ctx.beginPath(); ctx.moveTo(42, ly); ctx.lineTo(w, ly); ctx.stroke();
      ctx.restore();
      drawTagPill(ctx, 6, ly, 'Liq.', 'rgba(255,0,41,0.22)', '#FF3B5C');
    }
  }

  if (state.scrubIdx !== null && bars[state.scrubIdx]) {
    const b = bars[state.scrubIdx];
    const sx = X(state.scrubIdx);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(sx, padTop); ctx.lineTo(sx, h - padBot); ctx.stroke();
    ctx.beginPath(); ctx.arc(sx, Y(b.c), 4, 0, Math.PI * 2);
    ctx.fillStyle = '#EEEEEE'; ctx.fill();
  }
}

function drawTagPill(ctx, x, cy, text, bg, fg) {
  ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 12, ph = 19, r = 9.5;
  const py = cy - ph / 2;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(x, py, pw, ph, r);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.textAlign = 'left';
  ctx.fillText(text, x + 6, cy + 3.8);
}

function drawModalChart() {
  const md = state.modal;
  const canvas = document.getElementById('modal-chart');
  if (!md || !canvas) return;
  const m = getMarket(md.sym || state.activeSym);
  const tf = md.tf || (md.kind === 'autoClose' ? 'LIVE' : '1D');
  const bars = ensureCandles(m, tf, false);
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 375;
  const h = canvas.clientHeight || (md.kind === 'autoClose' ? 215 : 175);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const isInteractiveStage = md.kind === 'autoClose' || md.kind === 'limitPrice';
  const padTop = isInteractiveStage ? 32 : 18;
  const padBot = isInteractiveStage ? 36 : 18;

  let minP, maxP;
  const seriesMin = Math.min(...bars.map(b => b.l));
  const seriesMax = Math.max(...bars.map(b => b.h));

  // Reset cached chartBounds once real multi-bar candles finish loading
  const realLoaded = bars.length > 3;
  if (isInteractiveStage && md._chartBounds && md._boundsHadReal === realLoaded) {
    minP = md._chartBounds.minP;
    maxP = md._chartBounds.maxP;
  } else {
    if (md.kind === 'autoClose') {
      const ref = md.entryPx || m.px || 1;
      const seriesHalf = Math.max(Math.abs(seriesMax - ref), Math.abs(ref - seriesMin));
      const tpDist = md.tp != null ? Math.abs(md.tp - ref) : 0;
      const slDist = md.sl != null ? Math.abs(md.sl - ref) : 0;
      const levSpan = ref * (0.28 / Math.max(1, md.lev));
      const half = Math.max(seriesHalf * 1.15, tpDist * 2.1, slDist * 2.1, levSpan);
      minP = Math.max(0.000001, ref - half);
      maxP = ref + half;
      md._chartBounds = { minP, maxP };
      md._boundsHadReal = realLoaded;
    } else if (md.kind === 'limitPrice') {
      const ref = m.px || 1;
      const seriesHalf = Math.max(Math.abs(seriesMax - ref), Math.abs(ref - seriesMin));
      const limDist = md.limitPx != null ? Math.abs(md.limitPx - ref) : 0;
      const half = Math.max(seriesHalf * 1.2, limDist * 1.9, ref * 0.03);
      minP = Math.max(0.000001, ref - half);
      maxP = ref + half;
      md._chartBounds = { minP, maxP };
      md._boundsHadReal = realLoaded;
    } else if (md.kind === 'leverageChart') {
      const liq = md.side === 'long' ? m.px * (1 - 0.9 / md.lev) : m.px * (1 + 0.9 / md.lev);
      minP = Math.min(seriesMin * 0.994, liq * 0.988);
      maxP = Math.max(seriesMax * 1.006, liq * 1.012);
    } else {
      const lp = state.openOrders.find(o => o.id === md.orderId)?.limitPx || m.px;
      minP = Math.min(seriesMin * 0.992, lp * 0.986);
      maxP = Math.max(seriesMax * 1.008, lp * 1.014);
    }
  }

  const span = (maxP - minP) || 1;
  const plotH = Math.max(1, h - padTop - padBot);
  const Y = v => padTop + (1 - (v - minP) / span) * plotH;
  const endX = isInteractiveStage ? w - 102 : w - 88;
  const X = i => 12 + (i / Math.max(1, bars.length - 1)) * (endX - 12);
  md._chartMap = { minP, maxP, padTop, padBot, h, w };

  if ((md.chartMode || 'line') === 'candles') {
    const bw = Math.max(2.5, Math.min(6.5, ((endX - 12) / bars.length) * 0.58));
    bars.forEach((b, i) => {
      const x = X(i);
      const col = b.c >= b.o ? '#00EC4C' : '#FF0029';
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(x, Y(b.h)); ctx.lineTo(x, Y(b.l)); ctx.stroke();
      const top = Y(Math.max(b.o, b.c));
      const bot = Y(Math.min(b.o, b.c));
      ctx.fillStyle = col;
      ctx.fillRect(x - bw / 2, top, bw, Math.max(1.6, bot - top));
    });
  } else {
    ctx.beginPath();
    bars.forEach((b, i) => i ? ctx.lineTo(X(i), Y(b.c)) : ctx.moveTo(X(i), Y(b.c)));
    ctx.strokeStyle = '#7E7E84';
    ctx.lineWidth = 1.8;
    ctx.lineJoin = 'round';
    ctx.stroke();

    const lx = X(bars.length - 1);
    const ly = Y(bars[bars.length - 1].c);
    ctx.beginPath(); ctx.arc(lx, ly, 8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    ctx.beginPath(); ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#A0A0A6'; ctx.fill();
  }

  if (isInteractiveStage && bars.length > 3) {
    ctx.fillStyle = '#6E6E6E';
    ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    [0.24, 0.50, 0.76].forEach(f => {
      const b = bars[Math.min(bars.length - 1, Math.floor(bars.length * f))];
      if (!b || !b.t) return;
      const d = new Date(b.t);
      const lbl = (tf === 'LIVE' || tf === '1D')
        ? d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
        : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      ctx.fillText(lbl, w * f, h - 7);
    });
  }

  if (md.kind === 'autoClose') { syncAutoCloseDOM(); return; }
  if (md.kind === 'limitPrice') { syncLimitPriceDOM(); return; }

  const refPx = m.px;
  const refY = Y(refPx);
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = 'rgba(255,255,255,0.38)';
  ctx.beginPath(); ctx.moveTo(0, refY); ctx.lineTo(w, refY); ctx.stroke();
  ctx.restore();
  drawTagPill(ctx, 18, refY, 'Current Price', '#1C1C1C', '#EEEEEE');
  drawTagPill(ctx, w - 82, refY, '$' + fmtPx(refPx), '#1C1C1C', '#EEEEEE');

  if (md.kind === 'leverageChart') {
    const liq = md.side === 'long' ? m.px * (1 - 0.9 / md.lev) : m.px * (1 + 0.9 / md.lev);
    const ly = Y(liq);
    ctx.fillStyle = 'rgba(255, 0, 41, 0.14)';
    if (md.side === 'long') ctx.fillRect(0, ly, w, h - ly);
    else ctx.fillRect(0, 0, w, ly);
    ctx.strokeStyle = '#FF0029';
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ly); ctx.stroke();
    drawTagPill(ctx, 18, ly, 'Liquidation Price', '#3B0A12', '#FF3B5C');
    drawTagPill(ctx, w - 82, ly, '$' + fmtPx(liq), '#3B0A12', '#FF3B5C');
  }

  if (md.kind === 'limitOrderDetail') {
    const lp = state.openOrders.find(o => o.id === md.orderId)?.limitPx;
    if (lp) {
      const ly = Y(lp);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#AB9FF2';
      ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ly); ctx.stroke();
      ctx.restore();
      drawTagPill(ctx, 18, ly, 'Limit Price', '#242034', '#EEEEEE');
      drawTagPill(ctx, w - 82, ly, '$' + fmtPx(lp), '#AB9FF2', '#000000');
    }
  }
}

function priceToStageY(map, p) {
  const plotH = Math.max(1, map.h - map.padTop - map.padBot);
  const raw = map.padTop + (1 - (p - map.minP) / ((map.maxP - map.minP) || 1)) * plotH;
  return Math.max(25, Math.min(map.h - 26, raw));
}

function stageYToPrice(map, y) {
  const plotH = Math.max(1, map.h - map.padTop - map.padBot);
  const norm = 1 - (y - map.padTop) / plotH;
  return Math.max(0.000001, map.minP + norm * (map.maxP - map.minP));
}

function autoCloseMarginBase(md) {
  if (md.target === 'position') {
    const pos = state.positions.find(p => p.id === md.posId);
    if (pos) return pos.margin;
  }
  const rawAmt = parseFloat(state.mover?.raw);
  return rawAmt > 0 ? rawAmt : 10;
}

function syncAutoCloseDOM() {
  const md = state.modal;
  if (!md || md.kind !== 'autoClose' || !md._chartMap) return;
  const map = md._chartMap;
  const ref = md.entryPx;
  const sign = md.side === 'long' ? 1 : -1;
  const tpAbove = sign === 1;
  const slAbove = !tpAbove;
  const mode = md.mode || 'pct';
  const marginBase = autoCloseMarginBase(md);

  const entryY = Math.max(52, Math.min(map.h - 56, priceToStageY(map, ref)));
  const entryLine = document.getElementById('ac-entry-line');
  const entryPxEl = document.getElementById('ac-entry-px');
  if (entryLine) entryLine.style.top = `${entryY}px`;
  if (entryPxEl) entryPxEl.textContent = '$' + fmtPx(ref);

  const placeLine = (which, val, isAbove) => {
    const lineEl = document.getElementById(`ac-line-${which}`);
    const zoneEl = document.getElementById(`ac-zone-${which}`);
    const lblEl = document.getElementById(`ac-label-${which}`);
    const xEl = document.getElementById(`ac-x-${which}`);
    const tagEl = document.getElementById(`ac-tag-${which}`);
    if (!lineEl) return;

    lineEl.classList.toggle('above', isAbove);
    lineEl.classList.toggle('below', !isAbove);

    let y;
    if (val != null) {
      y = priceToStageY(map, val);
      if (isAbove) y = Math.max(25, Math.min(entryY - 13, y));
      else y = Math.min(map.h - 26, Math.max(entryY + 13, y));

      lineEl.classList.remove('unset');
      lineEl.style.top = `${y}px`;
      md[`_${which}Y`] = y;

      if (lblEl) lblEl.textContent = which === 'tp' ? 'Take Profit' : 'Stop Loss';
      if (xEl) xEl.textContent = '✕';
      if (tagEl) {
        tagEl.style.display = 'inline-flex';
        tagEl.textContent = '$' + fmtPx(val);
      }
      if (zoneEl) {
        zoneEl.style.display = 'block';
        zoneEl.style.top = `${Math.min(y, entryY)}px`;
        zoneEl.style.height = `${Math.max(0, Math.abs(entryY - y))}px`;
      }
    } else {
      y = isAbove ? Math.max(26, entryY - 38) : Math.min(map.h - 27, entryY + 38);
      lineEl.classList.add('unset');
      lineEl.style.top = `${y}px`;
      md[`_${which}Y`] = y;

      if (lblEl) lblEl.textContent = which === 'tp' ? 'Take Profit' : 'Stop Loss';
      if (xEl) xEl.textContent = '+';
      if (tagEl) tagEl.style.display = 'none';
      if (zoneEl) zoneEl.style.display = 'none';
    }
  };

  placeLine('tp', md.tp, tpAbove);
  placeLine('sl', md.sl, slAbove);

  const topTp = document.getElementById('ac-top-tp');
  const topSl = document.getElementById('ac-top-sl');
  const rowTp = document.getElementById('ac-row-tp');
  const rowSl = document.getElementById('ac-row-sl');
  const rowTpX = document.getElementById('ac-row-tp-x');
  const rowSlX = document.getElementById('ac-row-sl-x');

  if (md.tp != null) {
    const roe = Math.max(0.1, ((md.tp - ref) / ref) * 100 * sign * md.lev);
    const usd = marginBase * (roe / 100);
    const txt = mode === 'pct' ? `+${roe.toFixed(1)}%` : `+${fmtUsd(usd)}`;
    if (topTp) { topTp.textContent = txt; topTp.className = 'up num'; }
    if (rowTp) { rowTp.textContent = txt; rowTp.className = 'num'; }
    if (rowTpX) rowTpX.style.display = 'inline-block';
  } else {
    if (topTp) { topTp.textContent = '-'; topTp.className = 'dim num'; }
    if (rowTp) { rowTp.textContent = '+ Add'; rowTp.className = 'purple'; }
    if (rowTpX) rowTpX.style.display = 'none';
  }

  if (md.sl != null) {
    const roe = Math.min(-0.1, ((md.sl - ref) / ref) * 100 * sign * md.lev);
    const usd = marginBase * (Math.abs(roe) / 100);
    const txt = mode === 'pct' ? `${roe.toFixed(1)}%` : `-${fmtUsd(usd)}`;
    if (topSl) { topSl.textContent = txt; topSl.className = 'down num'; }
    if (rowSl) { rowSl.textContent = txt; rowSl.className = 'num'; }
    if (rowSlX) rowSlX.style.display = 'inline-block';
  } else {
    if (topSl) { topSl.textContent = '-'; topSl.className = 'dim num'; }
    if (rowSl) { rowSl.textContent = '+ Add'; rowSl.className = 'purple'; }
    if (rowSlX) rowSlX.style.display = 'none';
  }
}

function syncLimitPriceDOM() {
  const md = state.modal;
  if (!md || md.kind !== 'limitPrice' || !md._chartMap) return;
  const map = md._chartMap;
  const m = getMarket(md.sym || state.activeSym);
  const curY = Math.max(46, Math.min(map.h - 48, priceToStageY(map, m.px)));

  const curLine = document.getElementById('lim-cur-line');
  const curPxEl = document.getElementById('lim-cur-px');
  const limLine = document.getElementById('lim-line');
  const limZone = document.getElementById('lim-zone');
  const limX = document.getElementById('lim-x');
  const tagEl = document.getElementById('lim-tag-px');
  const diffEl = document.getElementById('lim-diff-txt');
  const valEl = document.getElementById('lim-val-txt');
  const saveBtn = document.getElementById('lim-save-btn');

  if (curLine) curLine.style.top = `${curY}px`;
  if (curPxEl) curPxEl.textContent = '$' + fmtPx(m.px);

  if (md.limitPx != null) {
    let ly = priceToStageY(map, md.limitPx);
    const isAbove = md.limitPx >= m.px;
    if (isAbove && Math.abs(ly - curY) < 13) ly = Math.max(25, curY - 13);
    if (!isAbove && Math.abs(ly - curY) < 13) ly = Math.min(map.h - 26, curY + 13);

    md._limY = ly;
    if (limLine) {
      limLine.classList.remove('unset');
      limLine.classList.toggle('above', isAbove);
      limLine.classList.toggle('below', !isAbove);
      limLine.style.top = `${ly}px`;
    }
    if (limX) limX.textContent = '✕';
    if (tagEl) {
      tagEl.style.display = 'inline-flex';
      tagEl.textContent = '$' + fmtPx(md.limitPx);
    }
    if (limZone) {
      limZone.style.display = 'block';
      limZone.style.top = `${Math.min(ly, curY)}px`;
      limZone.style.height = `${Math.max(0, Math.abs(curY - ly))}px`;
    }
    const diffPct = m.px > 0 ? ((md.limitPx - m.px) / m.px) * 100 : 0;
    if (diffEl) diffEl.textContent = `${fmtPct(diffPct)} from current price`;
    if (valEl) { valEl.textContent = '$' + fmtPx(md.limitPx); valEl.className = 'num'; }
    if (saveBtn) saveBtn.disabled = false;
  } else {
    const defaultBelow = md.side === 'long';
    const ly = defaultBelow ? Math.min(map.h - 26, curY + 34) : Math.max(25, curY - 34);
    md._limY = ly;
    if (limLine) {
      limLine.classList.add('unset');
      limLine.classList.toggle('above', !defaultBelow);
      limLine.classList.toggle('below', defaultBelow);
      limLine.style.top = `${ly}px`;
    }
    if (limX) limX.textContent = '+';
    if (tagEl) tagEl.style.display = 'none';
    if (limZone) limZone.style.display = 'none';
    if (diffEl) diffEl.textContent = '- from current price';
    if (valEl) { valEl.textContent = '$0'; valEl.className = 'dim num'; }
    if (saveBtn) saveBtn.disabled = true;
  }
}

function syncCloseModalDOM() {
  const md = state.modal;
  if (!md || md.kind !== 'closePosition') return;
  const pos = state.positions.find(p => p.id === md.posId);
  if (!pos) return;
  const pct = md.pct;
  const eq = posEquity(pos) * (pct / 100);
  const pnl = posPnl(pos) * (pct / 100);
  const curNotional = posNotional(pos);
  const remNotional = curNotional * (1 - pct / 100);

  const eqEl = document.getElementById('cp-eq');
  const pctEl = document.getElementById('cp-pct');
  const pnlEl = document.getElementById('cp-pnl');
  const szEl = document.getElementById('cp-size');
  const fillEl = document.getElementById('cp-fill');
  const btnEl = document.getElementById('cp-btn');

  if (eqEl) eqEl.textContent = fmtUsd(eq);
  if (pctEl) pctEl.textContent = `${pct}% of position`;
  if (pnlEl) {
    pnlEl.textContent = fmtSignedUsd(pnl);
    pnlEl.className = 'num ' + (pnl >= 0 ? 'up' : 'down');
  }
  if (szEl) {
    szEl.innerHTML = `<span class="dim" style="text-decoration:line-through">${fmtUsd(curNotional)}</span> → ${pct >= 100 ? 'Closed' : fmtUsd(remNotional)}`;
  }
  if (fillEl) fillEl.style.width = `calc(${pct}% * 0.88 + 12%)`;
  if (btnEl) btnEl.textContent = pct >= 100 ? 'Close position' : `Reduce ${pct}%`;
}

function moverAuxHTML(mv) {
  const m = getMarket(mv.sym);
  const availCash = availableForDex(m.dex);
  const connected = !!state.wallet.address && state.wallet.mode !== 'watch';
  const amtNum = parseFloat(mv.raw) || 0;
  const notional = amtNum * mv.lev;
  const maint = 0.90 / mv.lev;
  const refPx = mv.orderType === 'limit' && mv.limitPx ? mv.limitPx : m.px;
  const liqPx = mv.side === 'long' ? refPx * (1 - maint) : refPx * (1 + maint);
  const missingLimit = mv.orderType === 'limit' && !mv.limitPx && amtNum > 0;
  const overBal = connected && amtNum > availCash + 0.0001;

  if (overBal) return `<div class="aux-line down" style="font-weight:500">Insufficient Perps Balance (${fmtUsd(availCash)})</div>`;
  if (missingLimit) return `<button class="aux-line down" style="font-weight:500" onclick="openLimitPriceModal()">Set Limit Price</button>`;
  if (amtNum > 0 && notional < 10) {
    return `<button class="aux-line down" style="font-weight:500" onclick="toggleInlineLev()">Hyperliquid min size is $10 (currently ${fmtUsd(notional)})</button>`;
  }
  if (amtNum <= 0) {
    return `<button class="aux-line" onclick="openLeverageChartModal()">
      <span class="dim">Trade</span> <span class="num">$${fmt(10 * mv.lev, 0)}</span>
      <span class="dim">with</span> <span class="num">$10</span>
      <span style="width:14px;height:14px;color:var(--text-dim);display:inline-flex">${ICONS.chevRight}</span>
    </button>`;
  }
  return `<button class="aux-line" onclick="openLeverageChartModal()">
    <span class="dim">Position Size</span> <strong class="num">${fmtUsd(notional)}</strong>
    <span class="dim">· Est. Liq</span> <strong class="num">$${fmtPx(liqPx)}</strong>
    <span style="width:14px;height:14px;color:var(--text-dim);display:inline-flex">${ICONS.chevRight}</span>
  </button>`;
}

/* ==========================================================================
   Pointer / Gesture Wiring (Slide-to-Long, Blue Leverage Slider, Chart Drag)
   ========================================================================== */

function bindViewportControls() {
  const mc = document.getElementById('main-chart');
  if (!mc) return;
  const m = getMarket(state.activeSym);
  const onMove = e => {
    const bars = ensureCandles(m, state.tf, true);
    const rect = mc.getBoundingClientRect();
    const cx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const plotW = rect.width - 62;
    const idx = Math.max(0, Math.min(bars.length - 1, Math.round(((cx - 12) / (plotW - 20)) * (bars.length - 1))));
    state.scrubIdx = idx;
    const pxEl = document.getElementById('asset-live-px') || document.getElementById('pos-hdr-px');
    if (pxEl && bars[idx]) pxEl.textContent = '$' + fmtPx(bars[idx].c);
    drawMainChart();
  };
  const onEnd = () => {
    state.scrubIdx = null;
    const pxEl = document.getElementById('asset-live-px') || document.getElementById('pos-hdr-px');
    if (pxEl) pxEl.textContent = '$' + fmtPx(m.px);
    drawMainChart();
  };
  mc.onpointerdown = e => { mc.setPointerCapture(e.pointerId); onMove(e); };
  mc.onpointermove = e => { if (e.buttons || e.pointerType === 'touch') onMove(e); };
  mc.onpointerup = onEnd;
  mc.onpointercancel = onEnd;
}

function bindMoverControls() {
  const track = document.getElementById('slide-track');
  const thumb = document.getElementById('slide-thumb');
  if (track && thumb && track.classList.contains('ready')) {
    let startX = 0, dragging = false;
    const maxSlide = () => Math.max(30, track.clientWidth - thumb.clientWidth - 8);

    thumb.onpointerdown = e => {
      dragging = true;
      startX = e.clientX;
      thumb.style.transition = 'none';
      thumb.setPointerCapture(e.pointerId);
    };
    thumb.onpointermove = e => {
      if (!dragging) return;
      const dx = Math.max(0, Math.min(maxSlide(), e.clientX - startX));
      thumb.style.transform = `translateX(${dx}px)`;
    };
    thumb.onpointerup = e => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - startX;
      thumb.style.transition = 'transform 0.18s ease';
      if (dx >= maxSlide() * 0.62) {
        thumb.style.transform = `translateX(${maxSlide()}px)`;
        setTimeout(executeMoverSubmit, 90);
      } else {
        thumb.style.transform = 'translateX(0)';
      }
    };
    thumb.onpointercancel = () => {
      dragging = false;
      thumb.style.transition = 'transform 0.18s ease';
      thumb.style.transform = 'translateX(0)';
    };
    track.ondblclick = () => executeMoverSubmit();
  }

  const ibs = document.getElementById('inline-blue-slider');
  if (ibs && state.mover && state.mover.sym) {
    const m = getMarket(state.mover.sym);
    let dragging = false;
    const updateLev = clientX => {
      const r = ibs.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - r.left - 16) / Math.max(1, r.width - 32)));
      const lv = Math.max(1, Math.min(m.maxLev, Math.round(1 + ratio * (m.maxLev - 1))));
      state.mover.lev = lv;
      const fill = document.getElementById('inline-blue-fill');
      const rd = document.getElementById('inline-lev-readout');
      const pillTxt = document.getElementById('mover-lev-pill-txt');
      const auxSlot = document.getElementById('mover-aux-slot');
      const pct = ((lv - 1) / Math.max(1, m.maxLev - 1)) * 100;
      if (fill) fill.style.width = `calc(${pct}% * 0.86 + 14%)`;
      if (rd) rd.textContent = lv + 'x';
      if (pillTxt) pillTxt.textContent = `${lv}x Leverage`;
      if (auxSlot) auxSlot.innerHTML = moverAuxHTML(state.mover);

      // Refresh slide track validity if crossing $10 min notional
      const amtNum = parseFloat(state.mover.raw) || 0;
      const validNow = !!state.wallet.address && state.wallet.mode !== 'watch' && amtNum > 0 && (amtNum * lv >= 10) && amtNum <= availableForDex(m.dex) + 0.0001;
      const tr = document.getElementById('slide-track');
      if (tr && tr.classList.contains('ready') !== validNow) renderMoverOnly();
    };
    ibs.onpointerdown = e => {
      dragging = true;
      ibs.setPointerCapture(e.pointerId);
      updateLev(e.clientX);
    };
    ibs.onpointermove = e => { if (dragging) updateLev(e.clientX); };
    ibs.onpointerup = () => { dragging = false; };
    ibs.onpointercancel = () => { dragging = false; };
  }
}

function bindModalControls() {
  const md = state.modal;
  if (!md) return;

  const mbs = document.getElementById('modal-blue-slider');
  if (mbs && md.kind === 'leverageChart') {
    const m = getMarket(md.sym);
    let dragging = false;
    const updateModalLev = clientX => {
      const r = mbs.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - r.left - 16) / Math.max(1, r.width - 32)));
      const lv = Math.max(1, Math.min(m.maxLev, Math.round(1 + ratio * (m.maxLev - 1))));
      md.lev = lv;
      const pct = ((lv - 1) / Math.max(1, m.maxLev - 1)) * 100;
      const fill = document.getElementById('mlev-fill');
      const val = document.getElementById('mlev-val');
      const prof = document.getElementById('mlev-prof');
      const dist = document.getElementById('mlev-dist');
      if (fill) fill.style.width = `calc(${pct}% * 0.86 + 14%)`;
      if (val) val.textContent = lv + 'x';
      if (prof) prof.textContent = `+${lv.toFixed(1)}%`;
      if (dist) dist.textContent = `${(90 / lv).toFixed(1)}%`;
      drawModalChart();
    };
    mbs.onpointerdown = e => { dragging = true; mbs.setPointerCapture(e.pointerId); updateModalLev(e.clientX); };
    mbs.onpointermove = e => { if (dragging) updateModalLev(e.clientX); };
    mbs.onpointerup = () => { dragging = false; };
    mbs.onpointercancel = () => { dragging = false; };
  }

  const cps = document.getElementById('close-pct-slider');
  if (cps && md.kind === 'closePosition') {
    let dragging = false;
    const updateClose = clientX => {
      const r = cps.getBoundingClientRect();
      const ratio = Math.max(0.05, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
      md.pct = Math.round(ratio * 100);
      syncCloseModalDOM();
    };
    cps.onpointerdown = e => { dragging = true; cps.setPointerCapture(e.pointerId); updateClose(e.clientX); };
    cps.onpointermove = e => { if (dragging) updateClose(e.clientX); };
    cps.onpointerup = () => { dragging = false; };
    cps.onpointercancel = () => { dragging = false; };
  }

  const acStage = document.getElementById('ac-stage');
  if (acStage && md.kind === 'autoClose') {
    const tpLine = document.getElementById('ac-line-tp');
    const slLine = document.getElementById('ac-line-sl');
    const tpX = document.getElementById('ac-x-tp');
    const slX = document.getElementById('ac-x-sl');

    if (tpX) {
      tpX.onclick = e => {
        e.stopPropagation();
        const sign = md.side === 'long' ? 1 : -1;
        md.tp = md.tp != null ? null : md.entryPx * (1 + sign * (0.125 / md.lev));
        drawModalChart();
      };
    }
    if (slX) {
      slX.onclick = e => {
        e.stopPropagation();
        const sign = md.side === 'long' ? 1 : -1;
        md.sl = md.sl != null ? null : md.entryPx * (1 - sign * (0.075 / md.lev));
        drawModalChart();
      };
    }

    let activeWhich = null;
    let grabOffsetY = 0;

    const applyAutoCloseDrag = (clientY, allowExpand) => {
      if (!activeWhich || !md._chartMap) return;
      const r = acStage.getBoundingClientRect();
      const map = md._chartMap;
      const desiredY = (clientY - r.top) - grabOffsetY;

      let expanded = false;
      if (allowExpand && md._chartBounds) {
        const span = md._chartBounds.maxP - md._chartBounds.minP;
        if (desiredY < map.padTop) {
          md._chartBounds.maxP += span * 0.045;
          map.maxP = md._chartBounds.maxP;
          expanded = true;
        } else if (desiredY > map.h - map.padBot) {
          md._chartBounds.minP = Math.max(0.000001, md._chartBounds.minP - span * 0.045);
          map.minP = md._chartBounds.minP;
          expanded = true;
        }
      }

      const clampedY = Math.max(map.padTop - 4, Math.min(map.h - map.padBot + 4, desiredY));
      let p = stageYToPrice(map, clampedY);
      const ref = md.entryPx;
      const sign = md.side === 'long' ? 1 : -1;
      const minDelta = ref * Math.max(0.00035, 0.004 / md.lev);
      const maxSlDelta = ref * (0.98 / md.lev);

      if (activeWhich === 'tp') {
        p = sign === 1 ? Math.max(ref + minDelta, p) : Math.max(0.000001, Math.min(ref - minDelta, p));
      } else {
        p = sign === 1
          ? Math.max(ref - maxSlDelta, Math.min(ref - minDelta, p))
          : Math.min(ref + maxSlDelta, Math.max(ref + minDelta, p));
      }
      md[activeWhich] = p;

      if (expanded) drawModalChart();
      else syncAutoCloseDOM();
    };

    const startLineDrag = (which, lineEl, e, fromHandle) => {
      if (e.target.closest('.handle-x')) return;
      e.preventDefault();
      e.stopPropagation();
      activeWhich = which;
      const r = acStage.getBoundingClientRect();
      const curY = md[`_${which}Y`] ?? priceToStageY(md._chartMap, md[which] || md.entryPx);
      grabOffsetY = fromHandle ? (e.clientY - r.top) - curY : 0;

      acStage.classList.add('dragging');
      if (lineEl) lineEl.classList.add('dragging');
      (lineEl || acStage).setPointerCapture(e.pointerId);

      if (md[which] == null || !fromHandle) applyAutoCloseDrag(e.clientY, false);
    };

    const endLineDrag = () => {
      if (!activeWhich) return;
      activeWhich = null;
      acStage.classList.remove('dragging');
      if (tpLine) tpLine.classList.remove('dragging');
      if (slLine) slLine.classList.remove('dragging');
      syncAutoCloseDOM();
    };

    if (tpLine) {
      tpLine.onpointerdown = e => startLineDrag('tp', tpLine, e, true);
      tpLine.onpointermove = e => { if (activeWhich === 'tp') applyAutoCloseDrag(e.clientY, true); };
      tpLine.onpointerup = endLineDrag;
      tpLine.onpointercancel = endLineDrag;
    }
    if (slLine) {
      slLine.onpointerdown = e => startLineDrag('sl', slLine, e, true);
      slLine.onpointermove = e => { if (activeWhich === 'sl') applyAutoCloseDrag(e.clientY, true); };
      slLine.onpointerup = endLineDrag;
      slLine.onpointercancel = endLineDrag;
    }

    acStage.onpointerdown = e => {
      if (e.target.closest('.target-line')) return;
      const r = acStage.getBoundingClientRect();
      const y = e.clientY - r.top;
      const entryY = priceToStageY(md._chartMap, md.entryPx);
      const isAbove = y <= entryY;
      const which = md.side === 'long' ? (isAbove ? 'tp' : 'sl') : (isAbove ? 'sl' : 'tp');
      startLineDrag(which, acStage, e, false);
    };
    acStage.onpointermove = e => { if (activeWhich) applyAutoCloseDrag(e.clientY, true); };
    acStage.onpointerup = endLineDrag;
    acStage.onpointercancel = endLineDrag;
  }

  const limStage = document.getElementById('lim-stage');
  if (limStage && md.kind === 'limitPrice') {
    const limLine = document.getElementById('lim-line');
    const limX = document.getElementById('lim-x');
    const m = getMarket(md.sym || state.activeSym);

    if (limX) {
      limX.onclick = e => {
        e.stopPropagation();
        md.limitPx = md.limitPx != null ? null : m.px * (md.side === 'long' ? 0.99 : 1.01);
        drawModalChart();
      };
    }

    let draggingLim = false;
    let grabOffsetY = 0;

    const applyLimDrag = (clientY, allowExpand) => {
      if (!draggingLim || !md._chartMap) return;
      const r = limStage.getBoundingClientRect();
      const map = md._chartMap;
      const desiredY = (clientY - r.top) - grabOffsetY;

      let expanded = false;
      if (allowExpand && md._chartBounds) {
        const span = md._chartBounds.maxP - md._chartBounds.minP;
        if (desiredY < map.padTop) {
          md._chartBounds.maxP += span * 0.045;
          map.maxP = md._chartBounds.maxP;
          expanded = true;
        } else if (desiredY > map.h - map.padBot) {
          md._chartBounds.minP = Math.max(0.000001, md._chartBounds.minP - span * 0.045);
          map.minP = md._chartBounds.minP;
          expanded = true;
        }
      }

      const clampedY = Math.max(map.padTop - 4, Math.min(map.h - map.padBot + 4, desiredY));
      md.limitPx = Math.max(0.000001, stageYToPrice(map, clampedY));
      if (expanded) drawModalChart();
      else syncLimitPriceDOM();
    };

    const startLimDrag = (captureEl, e, fromHandle) => {
      if (e.target.closest('.handle-x')) return;
      e.preventDefault();
      e.stopPropagation();
      draggingLim = true;
      const r = limStage.getBoundingClientRect();
      const curY = md._limY ?? priceToStageY(md._chartMap, md.limitPx || m.px);
      grabOffsetY = fromHandle ? (e.clientY - r.top) - curY : 0;

      limStage.classList.add('dragging');
      if (limLine) limLine.classList.add('dragging');
      captureEl.setPointerCapture(e.pointerId);

      if (md.limitPx == null || !fromHandle) applyLimDrag(e.clientY, false);
    };

    const endLimDrag = () => {
      if (!draggingLim) return;
      draggingLim = false;
      limStage.classList.remove('dragging');
      if (limLine) limLine.classList.remove('dragging');
      syncLimitPriceDOM();
    };

    if (limLine) {
      limLine.onpointerdown = e => startLimDrag(limLine, e, true);
      limLine.onpointermove = e => { if (draggingLim) applyLimDrag(e.clientY, true); };
      limLine.onpointerup = endLimDrag;
      limLine.onpointercancel = endLimDrag;
    }
    limStage.onpointerdown = e => {
      if (e.target.closest('.target-line')) return;
      startLimDrag(limStage, e, false);
    };
    limStage.onpointermove = e => { if (draggingLim) applyLimDrag(e.clientY, true); };
    limStage.onpointerup = endLimDrag;
    limStage.onpointercancel = endLimDrag;
  }
}

/* ==========================================================================
   Navigation & Persistent Sheet Renderers (Zero Animation Replay)
   ========================================================================== */

function renderMoverOnly() {
  const moverEl = document.getElementById('mover-sheet');
  if (!moverEl) return;
  if (!state.mover) {
    moverEl.classList.remove('open');
    clearTimeout(renderMoverOnly._t);
    renderMoverOnly._t = setTimeout(() => { if (!state.mover) moverEl.innerHTML = ''; }, 280);
    return;
  }
  clearTimeout(renderMoverOnly._t);
  moverEl.innerHTML = renderMoverOverlay();
  moverEl.classList.add('open');
  bindMoverControls();
}

function renderConfirmOnly() {
  const cfEl = document.getElementById('confirm-sheet');
  if (!cfEl) return;
  if (!state.confirmation) {
    cfEl.classList.remove('open');
    clearTimeout(renderConfirmOnly._t);
    renderConfirmOnly._t = setTimeout(() => { if (!state.confirmation) cfEl.innerHTML = ''; }, 230);
    return;
  }
  clearTimeout(renderConfirmOnly._t);
  cfEl.innerHTML = renderConfirmationOverlay();
  cfEl.classList.add('open');
}

function renderModalOnly(force = true) {
  const scrim = document.getElementById('modal-scrim');
  const sheet = document.getElementById('modal-sheet');
  if (!scrim || !sheet) return;
  if (!state.modal) {
    scrim.classList.remove('open');
    sheet.classList.remove('open');
    sheet._renderedModal = null;
    return;
  }
  if (!force && sheet._renderedModal === state.modal) {
    drawModalChart();
    return;
  }
  sheet._renderedModal = state.modal;
  sheet.innerHTML = renderModalSheet();
  scrim.classList.add('open');
  sheet.classList.add('open');
  drawModalChart();
  bindModalControls();
}

function renderAll() {
  const vp = document.getElementById('viewport');
  const keepScroll = vp.scrollTop;

  let html = '';
  if (state.screen === 'perps') html = renderPerpsPage();
  else if (state.screen === 'search') html = renderSearchScreen();
  else if (state.screen === 'history') html = renderHistoryScreen();
  else if (state.screen === 'asset') html = renderAssetDetail();
  else if (state.screen === 'position') html = renderPositionDetail();
  else if (state.screen === 'orderbook') html = renderOrderbookScreen();
  else html = renderPerpsPage();
  vp.innerHTML = html;
  vp.scrollTop = keepScroll;

  const fixedZone = document.getElementById('fixed-bars');
  if (state.screen === 'search') {
    fixedZone.innerHTML = `
      <div class="bottom-search-bar">
        <div class="search-pill-btn">
          ${ICONS.search}
          <input id="search-input" placeholder="Search 350+ Hyperliquid markets" value="${state.searchQuery}" oninput="onSearchInput(this.value)">
        </div>
        <button class="circle-btn" style="width:48px;height:48px;border-radius:24px;background:#1E1E1E" onclick="closeSearch()">${ICONS.close}</button>
      </div>
    `;
  } else if (state.screen === 'asset') {
    fixedZone.innerHTML = `
      <div class="trade-bottom-bar">
        <button class="glass-purple-btn" onclick="openTradeMover('long')">Long</button>
        <button class="glass-purple-btn" onclick="openTradeMover('short')">Short</button>
      </div>
    `;
  } else if (state.screen === 'position') {
    const pos = state.positions.find(p => p.id === state.activePosId);
    const showPrompt = pos && !state.dismissedAutoClosePrompt && !pos.tp && !pos.sl;
    fixedZone.innerHTML = pos ? `
      <div class="pos-bottom-bar">
        ${showPrompt ? `
          <div style="background:#1A1A1C;border-radius:24px;padding:12px 16px;margin-bottom:10px;display:flex;align-items:center;gap:12px">
            <button style="width:24px;height:24px;border-radius:12px;background:var(--cta-light);color:#000;display:grid;place-items:center;font-weight:700" onclick="openAutoCloseForPosition('${pos.id}')">+</button>
            <div style="flex:1;cursor:pointer" onclick="openAutoCloseForPosition('${pos.id}')">
              <div style="font-size:14px;font-weight:600">Add Auto Close</div>
              <div class="sec" style="font-size:12px">Place on-chain TP / SL triggers</div>
            </div>
            <button class="dim" onclick="dismissAutoCloseBanner()">✕</button>
          </div>
        ` : ''}
        <div class="pos-action-row">
          <button class="circle-btn" style="width:48px;height:48px;border-radius:24px;background:#1C1C1C" onclick="openEditPositionModal('${pos.id}')">${ICONS.pencil}</button>
          <button class="wide-pill" style="background:#1C1C1C;color:var(--text)" onclick="openClosePositionModal('${pos.id}')">Close</button>
          <button class="glass-purple-btn" onclick="openTradeMover('${pos.side}','${pos.sym}')">${pos.side === 'long' ? 'Long' : 'Short'} More</button>
        </div>
      </div>
    ` : '';
  } else {
    fixedZone.innerHTML = '';
  }

  renderMoverOnly();
  renderConfirmOnly();
  renderModalOnly(false);

  drawMainChart();
  bindViewportControls();
  syncActiveMarketStreams();
}

/* ---------- Screen & Chart Controllers ---------- */
window.goScreen = s => {
  state.screen = s;
  document.getElementById('viewport').scrollTop = 0;
  renderAll();
  if (s === 'search') {
    const inp = document.getElementById('search-input');
    if (inp) inp.focus();
  } else if (s === 'history' && state.wallet.address) {
    refreshUserState();
  }
};
window.closeSearch = () => { state.searchQuery = ''; goScreen('perps'); };
window.onSearchInput = val => {
  state.searchQuery = val;
  const box = document.getElementById('search-list-container');
  if (box) box.innerHTML = marketRowsHTML('search');
};
window.setCategory = cat => { state.category = cat; renderAll(); };
window.openAsset = sym => {
  state.activeSym = sym;
  state.screen = 'asset';
  document.getElementById('viewport').scrollTop = 0;
  renderAll();
};
window.goBackFromAsset = () => goScreen('perps');
window.openPositionDetail = id => {
  state.activePosId = id;
  state.screen = 'position';
  document.getElementById('viewport').scrollTop = 0;
  renderAll();
};
window.openOrderbook = () => { state.screen = 'orderbook'; renderAll(); };
window.closeOrderbook = () => { state.screen = 'asset'; renderAll(); };
window.cycleObTick = () => { state.obTickIdx++; renderAll(); };
window.toggleObUnit = () => { state.obUnitUsd = !state.obUnitUsd; renderAll(); };
window.toggleFav = sym => {
  state.favs.has(sym) ? state.favs.delete(sym) : state.favs.add(sym);
  try { localStorage.setItem('feeless_favs', JSON.stringify([...state.favs])); } catch {}
  showToast(state.favs.has(sym) ? `Added ${sym} to Watchlist` : `Removed ${sym}`);
  renderAll();
};
window.setTf = tf => { state.tf = tf; state.customIntervalActive = false; renderAll(); };
window.toggleChartMode = () => { state.chartMode = state.chartMode === 'candles' ? 'line' : 'candles'; renderAll(); };
window.cycleInterval = () => {
  const list = ['1m', '5m', '15m', '1h', '4h', '1d'];
  state.candleInterval = list[(list.indexOf(state.candleInterval) + 1) % list.length];
  state.customIntervalActive = true;
  renderAll();
};
window.dismissAutoCloseBanner = () => { state.dismissedAutoClosePrompt = true; renderAll(); };
window.toggleDepositSource = () => {
  state.depositSource = state.depositSource === 'arbitrum' ? 'spot' : 'arbitrum';
  renderMoverOnly();
};

/* ---------- Money Mover & Live Hyperliquid Order Execution ---------- */

window.openTradeMover = (side, symOpt) => {
  const sym = symOpt || state.activeSym;
  const m = getMarket(sym);
  const existing = state.positions.find(p => p.coin === m.coin);
  state.inlineLevOpen = false;
  state.mover = {
    kind: 'trade',
    sym: m.sym,
    side,
    raw: '',
    lev: existing ? existing.lev : Math.min(20, m.maxLev),
    marginMode: existing ? (existing.levType === 'cross' ? 'cross' : 'isolated') : 'isolated',
    orderType: 'market',
    limitPx: null,
    tp: null,
    sl: null,
  };
  renderMoverOnly();
};
window.openMover = kind => {
  if (!state.wallet.address) { openWalletModal(); return; }
  state.inlineLevOpen = false;
  if (kind === 'deposit' && state.arbUsdc <= 0 && state.spotUsdc > 0) {
    state.depositSource = 'spot';
  }
  state.mover = { kind, raw: '' };
  renderMoverOnly();
};
window.openMarginMover = (posId, kind) => {
  state.modal = null;
  renderModalOnly();
  state.mover = { kind, posId, raw: '' };
  renderMoverOnly();
};
window.closeMover = () => {
  if (state.submitting) return;
  state.mover = null;
  state.inlineLevOpen = false;
  renderMoverOnly();
};
window.toggleInlineLev = () => { state.inlineLevOpen = !state.inlineLevOpen; renderMoverOnly(); };

window.pressNumKey = k => {
  if (!state.mover || state.submitting) return;
  let s = state.mover.raw;
  if (k === 'del') s = s.slice(0, -1);
  else if (k === '.') { if (!s.includes('.')) s = (s || '0') + '.'; }
  else {
    if (s === '0') s = k;
    else if (s.includes('.') && s.split('.')[1].length >= 2) return;
    else if (s.length < 8) s += k;
  }
  state.mover.raw = s;
  renderMoverOnly();
};

window.setMoverPct = (pct, maxVal) => {
  if (!state.mover || state.submitting) return;
  const v = Math.max(0, (maxVal * pct) / 100);
  const floored = Math.floor(v * 100) / 100;
  state.mover.raw = floored >= 10 ? floored.toFixed(2).replace(/\.00$/, '') : floored.toFixed(2);
  renderMoverOnly();
};

function buildTriggerOrderEntry(m, closeIsBuy, triggerPrice, tpsl, sizeStr) {
  const trigStr = HL.formatPrice(triggerPrice, m.szDecimals, 'perp');
  const worstLimit = closeIsBuy ? triggerPrice * 1.08 : triggerPrice * 0.92;
  const limStr = HL.formatPrice(worstLimit, m.szDecimals, 'perp');
  return {
    a: m.assetId,
    b: closeIsBuy,
    p: limStr,
    s: sizeStr,
    r: true,
    t: {
      trigger: {
        isMarket: true,
        triggerPx: trigStr,
        tpsl,
      },
    },
  };
}

async function executeMoverSubmit() {
  const mv = state.mover;
  if (!mv || state.submitting) return;
  const amt = parseFloat(mv.raw) || 0;
  if (amt <= 0) return;

  state.submitting = true;
  renderMoverOnly();

  try {
    // 1. Deposit (Arbitrum One Bridge2 OR Hyperliquid Spot -> Perps transfer)
    if (mv.kind === 'deposit') {
      if (state.depositSource === 'spot') {
        const masterEx = getMasterExchangeClient();
        await masterEx.usdClassTransfer({ amount: amt.toFixed(2).replace(/\.?0+$/, ''), toPerp: true });
        state.mover = null;
        showToast(`Transferred ${fmtUsd(amt)} from Spot to Perps`);
        await refreshUserState();
        renderAll();
        return;
      }

      if (amt < 5) throw new Error('Minimum Arbitrum bridge deposit is $5.00 USDC');
      if (!state.wallet.provider) throw new Error('Connect an EVM wallet on Arbitrum One to bridge USDC');

      // Switch wallet to Arbitrum One (0xa4b1)
      try {
        await state.wallet.provider.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: ARB_CHAIN_HEX }],
        });
      } catch (swErr) {
        if (swErr?.code === 4902) {
          await state.wallet.provider.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: ARB_CHAIN_HEX,
              chainName: 'Arbitrum One',
              nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
              rpcUrls: ['https://arb1.arbitrum.io/rpc'],
              blockExplorerUrls: ['https://arbiscan.io'],
            }],
          });
        } else {
          throw swErr;
        }
      }

      const wc = HL.createWalletClient({
        account: state.wallet.address,
        chain: HL.arbitrum,
        transport: HL.custom(state.wallet.provider),
      });
      const txHash = await wc.writeContract({
        address: ARB_NATIVE_USDC,
        abi: HL.erc20Abi,
        functionName: 'transfer',
        args: [HL_ARB_BRIDGE2, HL.parseUnits(amt.toFixed(2), 6)],
      });
      state.mover = null;
      showToast(`Bridging ${fmtUsd(amt)} USDC to Hyperliquid (${shortAddr(txHash)})`);
      setTimeout(refreshUserState, 5000);
      renderAll();
      return;
    }

    // 2. Withdraw (Hyperliquid L1 -> Arbitrum One via Withdraw3)
    if (mv.kind === 'withdraw') {
      const masterEx = getMasterExchangeClient();
      await masterEx.withdraw3({
        destination: state.wallet.address,
        amount: amt.toFixed(2).replace(/\.?0+$/, ''),
      });
      state.mover = null;
      showToast(`Withdrawal of ${fmtUsd(amt)} submitted to Arbitrum`);
      await refreshUserState();
      renderAll();
      return;
    }

    // 3. Isolated Margin Add / Remove
    if (mv.kind === 'addMargin' || mv.kind === 'removeMargin') {
      const pos = state.positions.find(p => p.id === mv.posId);
      if (!pos) throw new Error('Position not found');
      const m = getMarket(pos.sym);
      const agentEx = await ensureTradingExchangeClient();
      const signedNtli = Math.round((mv.kind === 'addMargin' ? 1 : -1) * amt * 1e6);
      await agentEx.updateIsolatedMargin({
        asset: m.assetId,
        isBuy: pos.side === 'long',
        ntli: signedNtli,
      });
      state.mover = null;
      showToast(`${mv.kind === 'addMargin' ? 'Added' : 'Removed'} ${fmtUsd(amt)} isolated margin`);
      await refreshUserState();
      renderAll();
      return;
    }

    // 4. Live Hyperliquid Perp Order (0.0000% builder fee — NO `builder` field attached!)
    const m = getMarket(mv.sym);
    const agentEx = await ensureTradingExchangeClient();
    const isBuy = mv.side === 'long';
    const refPx = (mv.orderType === 'limit' && mv.limitPx) ? mv.limitPx : m.px;
    const rawSz = (amt * mv.lev) / refPx;
    const szStr = HL.formatSize(rawSz, m.szDecimals);
    if (parseFloat(szStr) <= 0) throw new Error(`Order size too small for ${m.sym} lot decimals (${m.szDecimals})`);

    // Sync leverage & Isolated/Cross margin mode on Hyperliquid L1 (defaults to Isolated)
    const existingPos = state.positions.find(p => p.coin === m.coin);
    const wantCross = existingPos
      ? existingPos.levType === 'cross'
      : (!m.onlyIsolated && mv.marginMode === 'cross');
    await agentEx.updateLeverage({
      asset: m.assetId,
      isCross: wantCross,
      leverage: mv.lev,
    }).catch(async () => {
      await agentEx.updateLeverage({ asset: m.assetId, isCross: !wantCross, leverage: mv.lev }).catch(() => {});
    });

    if (mv.orderType === 'twap') {
      await agentEx.twapOrder({
        twap: {
          a: m.assetId,
          b: isBuy,
          s: szStr,
          r: false,
          m: 30,
          t: false,
        },
      });
      state.mover = null;
      await refreshUserState();
      state.confirmation = {
        title: `Started 30m TWAP ${mv.lev}x ${isBuy ? 'Long' : 'Short'}`,
        hero: fmtUsd(amt),
        sym: m.sym,
        nextScreen: 'asset',
      };
      renderAll();
      return;
    }

    const execPx = mv.orderType === 'limit'
      ? mv.limitPx
      : (isBuy ? m.px * 1.035 : m.px * 0.965);
    const pxStr = HL.formatPrice(execPx, m.szDecimals, 'perp');
    const tif = mv.orderType === 'limit' ? 'Gtc' : 'FrontendMarket';

    const orders = [{
      a: m.assetId,
      b: isBuy,
      p: pxStr,
      s: szStr,
      r: false,
      t: { limit: { tif } },
    }];

    const hasBracket = mv.tp != null || mv.sl != null;
    if (hasBracket) {
      if (mv.tp != null) orders.push(buildTriggerOrderEntry(m, !isBuy, mv.tp, 'tp', szStr));
      if (mv.sl != null) orders.push(buildTriggerOrderEntry(m, !isBuy, mv.sl, 'sl', szStr));
    }

    // Notice: `builder` is intentionally OMITTED -> 0.0000% builder fee!
    const res = await agentEx.order({
      orders,
      grouping: hasBracket ? 'normalTpsl' : 'na',
    });

    const st0 = res?.response?.data?.statuses?.[0];
    await refreshUserState();
    state.mover = null;

    if (st0 && typeof st0 === 'object' && 'resting' in st0) {
      state.confirmation = {
        title: `Placed ${mv.lev}x ${isBuy ? 'Long' : 'Short'} limit at $${fmtPx(mv.limitPx)}`,
        hero: fmtUsd(amt),
        sym: m.sym,
        nextScreen: 'asset',
      };
    } else {
      const avgPx = st0?.filled?.avgPx ? parseFloat(st0.filled.avgPx) : m.px;
      const newPos = state.positions.find(p => p.coin === m.coin);
      if (newPos) state.activePosId = newPos.id;
      state.confirmation = {
        title: `Opened ${mv.lev}x ${isBuy ? 'Long' : 'Short'} @ $${fmtPx(avgPx)}`,
        hero: fmtUsd(amt),
        sym: m.sym,
        nextScreen: newPos ? 'position' : 'asset',
      };
    }
    renderAll();
  } catch (err) {
    showToast(cleanHlError(err));
  } finally {
    state.submitting = false;
    if (state.mover) renderMoverOnly();
  }
}

window.dismissConfirmation = () => {
  const next = state.confirmation?.nextScreen;
  state.confirmation = null;
  if (next) state.screen = next;
  renderAll();
};

/* ---------- Modal Actions ---------- */
window.closeModal = () => { if (state.submitting) return; state.modal = null; renderModalOnly(); };
window.openFeesModal = sym => { state.modal = { kind: 'fees', sym }; renderModalOnly(); };
window.openAvailFundsModal = () => { state.modal = { kind: 'availFunds' }; renderModalOnly(); };
window.openHistoryDetail = itemId => { state.modal = { kind: 'historyDetail', itemId }; renderModalOnly(); };
window.openPaymentModal = () => { state.modal = { kind: 'payment' }; renderModalOnly(); };
window.openMarginModeModal = () => { state.modal = { kind: 'marginMode' }; renderModalOnly(); };
window.openOrderTypeModal = () => { state.modal = { kind: 'orderType' }; renderModalOnly(); };
window.openEduModal = () => { state.modal = { kind: 'edu' }; renderModalOnly(); };

window.selectMarginMode = mode => {
  if (state.mover) {
    state.mover.marginMode = mode;
    state.modal = null;
    renderModalOnly();
    renderMoverOnly();
  }
};

window.selectOrderType = ot => {
  if (state.mover) {
    state.mover.orderType = ot;
    state.modal = null;
    renderModalOnly();
    renderMoverOnly();
    if (ot === 'limit' && !state.mover.limitPx) openLimitPriceModal();
  }
};

window.openLeverageChartModal = () => {
  if (!state.mover) return;
  state.inlineLevOpen = false;
  renderMoverOnly();
  state.modal = { kind: 'leverageChart', sym: state.mover.sym, side: state.mover.side, lev: state.mover.lev };
  renderModalOnly();
};
window.saveLeverageModal = () => {
  if (state.mover && state.modal) state.mover.lev = state.modal.lev;
  state.modal = null;
  renderModalOnly();
  renderMoverOnly();
};

window.openAutoCloseModal = () => {
  if (!state.mover) return;
  const m = getMarket(state.mover.sym);
  const sign = state.mover.side === 'long' ? 1 : -1;
  state.modal = {
    kind: 'autoClose',
    target: 'mover',
    sym: m.sym,
    side: state.mover.side,
    lev: state.mover.lev,
    entryPx: m.px,
    tf: 'LIVE',
    chartMode: 'line',
    mode: 'pct',
    tp: state.mover.tp != null ? state.mover.tp : m.px * (1 + sign * (0.125 / state.mover.lev)),
    sl: state.mover.sl != null ? state.mover.sl : m.px * (1 - sign * (0.075 / state.mover.lev)),
  };
  renderModalOnly();
};

window.openAutoCloseForPosition = posId => {
  const pos = state.positions.find(p => p.id === posId);
  if (!pos) return;
  const sign = pos.side === 'long' ? 1 : -1;
  state.modal = {
    kind: 'autoClose',
    target: 'position',
    posId,
    sym: pos.sym,
    side: pos.side,
    lev: pos.lev,
    entryPx: pos.entry,
    tf: 'LIVE',
    chartMode: 'line',
    mode: 'pct',
    tp: pos.tp != null ? pos.tp : pos.entry * (1 + sign * (0.15 / pos.lev)),
    sl: pos.sl != null ? pos.sl : pos.entry * (1 - sign * (0.08 / pos.lev)),
  };
  renderModalOnly();
};

window.setModalTf = tf => {
  if (!state.modal) return;
  state.modal.tf = tf;
  state.modal._chartBounds = null;
  renderModalOnly(true);
};
window.toggleModalChartMode = () => {
  if (!state.modal) return;
  state.modal.chartMode = (state.modal.chartMode || 'line') === 'candles' ? 'line' : 'candles';
  renderModalOnly(true);
};
window.setAutoCloseMode = mode => {
  if (!state.modal || state.modal.kind !== 'autoClose') return;
  state.modal.mode = mode;
  document.querySelectorAll('#modal-sheet .ac-mode-toggle button').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === (mode === 'pct' ? '%' : '$'));
  });
  syncAutoCloseDOM();
};

window.nudgeAutoClose = which => {
  const md = state.modal;
  if (!md || md.kind !== 'autoClose') return;
  const sign = md.side === 'long' ? 1 : -1;
  if (which === 'tp') {
    md.tp = md.tp == null
      ? md.entryPx * (1 + sign * (0.125 / md.lev))
      : md.tp * (1 + sign * (0.05 / md.lev));
  } else {
    const nextSl = md.sl == null
      ? md.entryPx * (1 - sign * (0.075 / md.lev))
      : md.sl * (1 - sign * (0.04 / md.lev));
    const maxDelta = md.entryPx * (0.98 / md.lev);
    md.sl = sign === 1 ? Math.max(md.entryPx - maxDelta, nextSl) : Math.min(md.entryPx + maxDelta, nextSl);
  }
  if (md._chartBounds && md[which] != null) {
    if (md[which] > md._chartBounds.maxP * 0.998 || md[which] < md._chartBounds.minP * 1.002) {
      md._chartBounds = null;
    }
  }
  drawModalChart();
};
window.clearAutoClose = which => {
  if (state.modal && state.modal.kind === 'autoClose') {
    state.modal[which] = null;
    drawModalChart();
  }
};
window.resetAutoCloseModal = () => {
  if (state.modal && state.modal.kind === 'autoClose') {
    state.modal.tp = null;
    state.modal.sl = null;
    drawModalChart();
  }
};

window.saveAutoCloseModal = async () => {
  const md = state.modal;
  if (!md || state.submitting) return;

  if (md.target === 'mover' && state.mover) {
    state.mover.tp = md.tp;
    state.mover.sl = md.sl;
    state.modal = null;
    renderModalOnly();
    renderMoverOnly();
    return;
  }

  if (md.target === 'position') {
    const pos = state.positions.find(p => p.id === md.posId);
    if (!pos) return;
    const m = getMarket(pos.sym);
    state.submitting = true;
    renderModalOnly(true);

    try {
      const agentEx = await ensureTradingExchangeClient();
      const cancels = [];
      if (pos.tpOid) cancels.push({ a: m.assetId, o: Number(pos.tpOid) });
      if (pos.slOid) cancels.push({ a: m.assetId, o: Number(pos.slOid) });
      if (cancels.length) {
        await agentEx.cancel({ cancels }).catch(() => {});
      }

      const closeIsBuy = pos.side !== 'long';
      const orders = [];
      if (md.tp != null) orders.push(buildTriggerOrderEntry(m, closeIsBuy, md.tp, 'tp', '0'));
      if (md.sl != null) orders.push(buildTriggerOrderEntry(m, closeIsBuy, md.sl, 'sl', '0'));

      if (orders.length) {
        await agentEx.order({ orders, grouping: 'positionTpsl' });
        showToast('Saved on-chain TP / SL trigger orders');
      } else {
        showToast('Cleared TP / SL trigger orders');
      }

      state.modal = null;
      await refreshUserState();
      renderAll();
    } catch (err) {
      showToast(cleanHlError(err));
    } finally {
      state.submitting = false;
      if (state.modal) renderModalOnly(true);
    }
  }
};

window.openLimitPriceModal = () => {
  if (!state.mover) return;
  const m = getMarket(state.mover.sym);
  state.modal = {
    kind: 'limitPrice',
    sym: m.sym,
    side: state.mover.side,
    tf: '1D',
    chartMode: 'line',
    limitPx: state.mover.limitPx,
  };
  renderModalOnly();
};
window.setLimitPreset = pct => {
  if (!state.modal || state.modal.kind !== 'limitPrice') return;
  const m = getMarket(state.modal.sym);
  state.modal.limitPx = m.px * (1 + pct / 100);
  state.modal._chartBounds = null;
  drawModalChart();
};
window.saveLimitPriceModal = () => {
  if (state.mover && state.modal?.limitPx) state.mover.limitPx = state.modal.limitPx;
  state.modal = null;
  renderModalOnly();
  renderMoverOnly();
};

window.openLimitOrderModal = orderId => {
  const o = state.openOrders.find(x => x.id === orderId);
  if (!o) return;
  state.modal = { kind: 'limitOrderDetail', orderId, sym: o.sym };
  renderModalOnly();
};
window.cancelOpenOrder = async orderId => {
  const ord = state.openOrders.find(x => x.id === orderId);
  if (!ord || state.submitting) return;
  const m = getMarket(ord.sym);
  state.submitting = true;
  renderModalOnly(true);
  try {
    const agentEx = await ensureTradingExchangeClient();
    await agentEx.cancel({ cancels: [{ a: m.assetId, o: Number(ord.oid) }] });
    state.modal = null;
    showToast('Limit order canceled on Hyperliquid L1');
    await refreshUserState();
    renderAll();
  } catch (err) {
    showToast(cleanHlError(err));
  } finally {
    state.submitting = false;
    if (state.modal) renderModalOnly(true);
  }
};

window.openEditPositionModal = posId => { state.modal = { kind: 'editPosition', posId }; renderModalOnly(); };
window.flipPosition = async posId => {
  const pos = state.positions.find(p => p.id === posId);
  if (!pos || state.submitting) return;
  const m = getMarket(pos.sym);
  state.submitting = true;
  try {
    const agentEx = await ensureTradingExchangeClient();
    const newIsBuy = pos.side !== 'long';
    const flipSz = HL.formatSize(pos.size * 2, m.szDecimals);
    const execPx = HL.formatPrice(newIsBuy ? m.px * 1.035 : m.px * 0.965, m.szDecimals, 'perp');
    await agentEx.order({
      orders: [{
        a: m.assetId,
        b: newIsBuy,
        p: execPx,
        s: flipSz,
        r: false,
        t: { limit: { tif: 'FrontendMarket' } },
      }],
      grouping: 'na',
    });
    state.modal = null;
    showToast(`Flipped ${pos.sym} to ${newIsBuy ? 'Long' : 'Short'} on L1`);
    await refreshUserState();
    renderAll();
  } catch (err) {
    showToast(cleanHlError(err));
  } finally {
    state.submitting = false;
  }
};

window.openClosePositionModal = posId => {
  state.modal = { kind: 'closePosition', posId, pct: 100 };
  renderModalOnly();
};
window.setClosePct = pct => {
  if (state.modal && state.modal.kind === 'closePosition') {
    state.modal.pct = pct;
    syncCloseModalDOM();
  }
};
window.confirmClosePosition = async (posId, pct) => {
  const pos = state.positions.find(p => p.id === posId);
  if (!pos || state.submitting) return;
  const m = getMarket(pos.sym);
  const ratio = Math.min(1, Math.max(0.01, pct / 100));
  const closeIsBuy = pos.side !== 'long';

  state.submitting = true;
  renderModalOnly(true);

  try {
    const agentEx = await ensureTradingExchangeClient();
    const szToClose = ratio >= 0.999 ? pos.size : pos.size * ratio;
    const szStr = HL.formatSize(szToClose, m.szDecimals);
    const pxStr = HL.formatPrice(closeIsBuy ? m.px * 1.04 : m.px * 0.96, m.szDecimals, 'perp');

    const estNetPnl = posPnl(pos) * ratio;
    const estReturned = Math.max(0, posEquity(pos) * ratio);

    const res = await agentEx.order({
      orders: [{
        a: m.assetId,
        b: closeIsBuy,
        p: pxStr,
        s: szStr,
        r: true,
        t: { limit: { tif: 'FrontendMarket' } },
      }],
      grouping: 'na',
    });

    const st0 = res?.response?.data?.statuses?.[0];
    const avgPx = st0?.filled?.avgPx ? parseFloat(st0.filled.avgPx) : m.px;

    state.modal = null;
    await refreshUserState();
    state.confirmation = {
      title: `${ratio >= 0.999 ? 'Closed' : 'Reduced'} ${pos.lev}x ${pos.side === 'long' ? 'Long' : 'Short'} @ $${fmtPx(avgPx)}`,
      valueNote: `(${fmtSignedUsd(estNetPnl)})`,
      noteTone: estNetPnl >= 0 ? 'up' : 'down',
      hero: fmtUsd(estReturned),
      sym: pos.sym,
      nextScreen: ratio >= 0.999 ? 'asset' : 'position',
    };
    renderAll();
  } catch (err) {
    showToast(cleanHlError(err));
  } finally {
    state.submitting = false;
    if (state.modal) renderModalOnly(true);
  }
};

/* ---------- Toast, Keyboard, & Background Countdown / Meta Refresh ---------- */
window.showToast = msg => {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
};

window.addEventListener('keydown', e => {
  if (!state.mover || state.modal) return;
  if (e.key >= '0' && e.key <= '9') pressNumKey(e.key);
  else if (e.key === '.') pressNumKey('.');
  else if (e.key === 'Backspace') pressNumKey('del');
  else if (e.key === 'Escape') closeMover();
  else if (e.key === 'Enter') {
    const tr = document.getElementById('slide-track');
    if (tr && tr.classList.contains('ready')) executeMoverSubmit();
  }
});

// 1-second funding countdown tick
setInterval(() => {
  const cd = document.getElementById('funding-cd');
  if (cd) cd.textContent = formatCountdown(nextFundingSeconds());
}, 1000);

// 12-second background refresh of funding/OI/24h-volume + user clearinghouse state
setInterval(() => {
  if (state.hlConnected) {
    refreshMarketsMeta().catch(() => {});
    if (state.wallet.address) refreshUserState().catch(() => {});
  }
}, 12000);

window.addEventListener('resize', () => {
  drawMainChart();
  drawModalChart();
});

document.addEventListener('DOMContentLoaded', () => {
  discoverWallets();
  renderAll();
  initHyperliquid();
});
