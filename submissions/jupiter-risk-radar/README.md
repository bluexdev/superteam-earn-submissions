# Jupiter Risk Radar

Jupiter Risk Radar is a compact experiment for the Superteam Earn / Jupiter "Not Your Regular Bounty" track. It combines Jupiter Tokens V2 and Price V3 data to rank a watchlist by a practical risk score: volatility, liquidity depth, organic score, and suspicious-token audit flags.

The point is not to build another chart. The point is to turn Jupiter's developer APIs into a quick "what should I inspect first?" loop for Solana builders, wallets, and trading agents.

## Why This Fits Jupiter

- Uses Jupiter Tokens V2 for token discovery and metadata.
- Uses Jupiter Price V3 for USD prices, liquidity, and 24h change.
- Supports `JUP_API_KEY` when available, while keeping a keyless lite API path for reviewers who just want to run the demo.
- Produces a ranked output that can feed wallets, alerts, bots, or portfolio dashboards.

## Run

```bash
npm install
npm test
npm start
```

Custom watchlist:

```bash
npm start -- --watchlist SOL,JUP,USDC,BONK,WIF --json
```

With a Jupiter Developer Platform key:

```bash
$env:JUP_API_KEY="your-key"
npm start -- --watchlist SOL,JUP,USDC --json
```

## Output

The default tabular output is intentionally easy to paste into a report:

```text
risk    label   symbol  price      24h       liquidity   mint
```

## Risk Model

The model is deliberately transparent:

- 24h absolute price change contributes up to 40 points.
- Liquidity depth contributes up to 40 points.
- Organic score contributes up to 30 points.
- Suspicious audit flag contributes 25 points.

This is not financial advice and should not be used to trade automatically. It is a triage layer for developer workflows.

## Next Improvements

- Add Trigger API integration to simulate limit-order guardrails.
- Store periodic Price V3 snapshots because historical prices are not provided by Price V3.
- Add a web UI and wallet watch mode.
- Export alerts as JSON for Telegram/Discord agents.
