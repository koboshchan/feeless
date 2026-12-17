# Feeless Perps

Mobile-first static web client for **Hyperliquid L1** and **HIP-3** perpetual futures with **0.0000% builder fees**.

Feeless connects directly from the browser to Hyperliquid's public REST and WebSocket endpoints (`api.hyperliquid.xyz` / `wss://api.hyperliquid.xyz/ws`), omitting the optional `builder` fee parameter that mobile wallet frontends attach (typically `0.0870%` per fill).

> [!NOTE]
> The runtime application is **100% static HTML, CSS, and client-side JavaScript** (`index.html`, `styles.css`, `app.js`, and pre-bundled `hl-bundle.js`). No backend server, database, or build step is required to serve or host it.

---

## Features

- **Zero Builder Markup (`0.0000%`)** — Submits orders straight to Hyperliquid L1 with the `builder` field omitted, paying only the base Hyperliquid / HIP-3 exchange fee.
- **310+ Native & HIP-3 Perpetuals** — Supports both canonical Hyperliquid crypto perpetuals (`BTC`, `ETH`, `SOL`, `HYPE`, etc.) and HIP-3 builder-deployed equity, index, commodity, and FX markets (`xyz:SP500`, `xyz:XYZ100`, `xyz:NVDA`, `xyz:GOLD`, `xyz:EUR`).
- **Real-Time WebSocket Streaming** — Live `allMids` price ticks, streaming OHLCV `candle` charts (`LIVE`, `1D`, `1W`, `1M`, `6M`, `1Y`, `ALL`, plus custom intervals), live `l2Book` depth curves & orderbook ladders, and real L1 fills.
- **1-Click EIP-712 Agent Signing** — Auto-discovers browser/mobile EVM wallets via EIP-6963 and `window.ethereum` (Phantom, Rabby, MetaMask, Coinbase Wallet). Generates a local secp256k1 Agent Wallet approved once on-chain (`approveAgent`) so orders, cancels, and TP/SL updates execute without repeated wallet popups. Also supports imported Hyperliquid API Wallet keys and read-only Watch addresses.
- **Interactive Chart Controls** — 60fps pointer-captured `Take Profit`, `Stop Loss`, and `Limit Price` handles directly on the chart (`normalTpsl` and `positionTpsl` trigger orders), inline & chart-backed leverage sliders, partial position close slider, position flip, and isolated margin adjustments.
- **Direct L1 Funding & Withdrawals** — Bridge native Arbitrum One USDC to Hyperliquid `Bridge2`, transfer Hyperliquid Spot USDC ↔ Perps (`usdClassTransfer`), or withdraw to Arbitrum via EIP-712 `withdraw3`.
- **Mainnet & Testnet Toggle** — Switch between Hyperliquid Mainnet and Testnet directly from the wallet modal.

---

## Quick Start

### Run as Static Files (No Node Build Needed)

Because `hl-bundle.js` is pre-built and committed, any static HTTP server works out of the box:

```bash
python3 -m http.server 5173
```

Then open `http://localhost:5173` on desktop or inside a mobile wallet browser.

### Rebuild the SDK Bundle (Optional)

Node.js `>= 22.12.0` is only required if you modify `src/hl-sdk.js` or upgrade `@nktkas/hyperliquid` / `viem`:

```bash
npm install
npm run build
```

---

## Project Structure

```text
feeless/
├── index.html       # Entry HTML shell (mobile viewport & persistent sheet containers)
├── styles.css       # Pure CSS design tokens, glass surfaces, and gesture stages
├── app.js           # UI renderer, canvas chart engine, WebSocket state, & L1 execution
├── hl-bundle.js     # Pre-bundled browser IIFE of @nktkas/hyperliquid + viem
├── src/
│   └── hl-sdk.js    # SDK bundle entry point compiled by esbuild
└── package.json     # Optional build tooling (esbuild, @nktkas/hyperliquid, viem)
```

---

## Architecture & Signing Model

1. **Market & Account Reads (`POST /info` + `wss://.../ws`)**
   - Queries `perpDexs`, `metaAndAssetCtxs` (native and `dex: "xyz"`), `perpCategories`, `candleSnapshot`, `l2Book`, `clearinghouseState`, `spotClearinghouseState`, `frontendOpenOrders`, `userFills`, and `userNonFundingLedgerUpdates`.
   - Calculates HIP-3 asset IDs via `100000 + perpDexIndex * 10000 + indexInMeta`.
2. **Order & Trigger Execution (`POST /exchange`)**
   - Uses a locally stored ephemeral Agent keypair (`localStorage`) authorized via a one-time master-wallet `HyperliquidTransaction:ApproveAgent` signature.
   - Enables HIP-3 Unified Account (`agentSetAbstraction: "u"`) when the account is in `"default"` mode so USDC collateral works seamlessly across main and HIP-3 markets.
   - Never transmits private keys off-device; agent keys cannot sign withdrawals on Hyperliquid L1.

> [!IMPORTANT]
> When bridging USDC from Arbitrum One to Hyperliquid (`0x2Df1c51E09aECF9cacB7bc98cB1742757f163dF7`), Hyperliquid enforces a **5 USDC minimum deposit** (enforced in the UI). Deposits below 5 USDC are not credited by the protocol.

---

## Deployment

Upload the four static runtime files to any static host (Cloudflare Pages, GitHub Pages, Vercel, Netlify, S3, or Nginx):

- `index.html`
- `styles.css`
- `app.js`
- `hl-bundle.js`

No environment variables or server-side functions are needed.
