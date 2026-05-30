# Jupiter Developer Platform DX Report

Project: Jupiter Risk Radar

Repo path: `submissions/jupiter-risk-radar`

Operator email for platform cross-reference: `carmm41@gmail.com`

## Summary

I built a small CLI that combines Jupiter Tokens V2 and Price V3 into a risk triage loop. The strongest part of the Developer Platform experience is that the core APIs are conceptually simple: token discovery from Tokens V2, then pricing/liquidity from Price V3. A useful prototype can be built quickly.

The friction is mostly around environment shape: API-key versus lite endpoints, endpoint hostnames, and example consistency. These are not fatal issues, but they slow down exactly the kind of agentic coding workflow the bounty is asking builders to stress-test.

## What Worked

- The Price V3 response is compact and includes the fields a risk tool needs immediately: `usdPrice`, `liquidity`, `blockId`, `decimals`, and `priceChange24h`.
- Tokens V2 is the right abstraction for user-facing token search because it avoids shipping a local token registry.
- The docs expose LLM-friendly entry points and make it easy to discover the major API families.
- The Developer Platform positioning is clear: one account, API keys, analytics, logs, and docs.

## Friction Found

### 1. API Key Requirement Is Not Consistently Framed

Some docs emphasize `https://api.jup.ag` with `x-api-key`, while other getting-started material references `https://lite-api.jup.ag` for test and agent workflows. The distinction is useful, but it should be made explicit in every quick-start example:

- Production path: `https://api.jup.ag` plus `x-api-key`.
- Prototype path: `https://lite-api.jup.ag`, rate-limited, no key.

Agent builders need to know which path is acceptable for hackathon prototypes.

### 2. Tokens V2 Response Shape Needs More Stable Examples

Tokens V2 is powerful, but the fields a developer actually wants for risk scoring need stable examples:

- mint/id field naming
- `organicScore`
- `audit.isSus`
- liquidity or market metrics when available

If the response is intentionally evolving, a "stable minimum fields" block would help.

### 3. Price V3 Has No Historical Data

The docs mention that Price V3 is current-only. That is fine, but many real apps need short-window deltas, volatility, and alerts. A suggested polling/storage recipe would save builders time and prevent misusing `priceChange24h` as a full volatility substitute.

### 4. Error Messages Need Copy-Paste Remedies

For agents, the best error messages are not just descriptive; they include the next command. For common failures, the docs could include:

- missing API key
- invalid mint
- token has no reliable price
- rate limited

## What I Would Change

1. Add a "Prototype vs Production" selector at the top of API docs.
2. Add runnable examples that work with both `lite-api` and API-key hosts.
3. Publish a tiny official "Jupiter API smoke test" CLI:
   - `jup smoke price SOL`
   - `jup smoke token JUP`
   - `jup smoke swap SOL USDC 0.01`
4. Add an "agent integration checklist" for Codex/Cursor/Claude Code:
   - required env vars
   - safe endpoints
   - expected response fields
   - rate-limit handling
5. Provide JSON schemas or TypeScript types as downloadable files.

## AI Stack Feedback

LLM-oriented docs are genuinely useful. The missing piece is a single agent task file that says: "If you are building with Jupiter APIs, first run these three smoke tests." Agent workflows need tight feedback loops; one failing endpoint can waste time if the model cannot distinguish docs drift from implementation bugs.

## Reviewer Notes

This project is intentionally small. The value is in the DX signal and the reusable pattern:

1. Resolve symbols through Tokens V2.
2. Fetch fresh prices through Price V3.
3. Score and rank.
4. Feed the result to a wallet, trading assistant, alert bot, or portfolio UI.

The next meaningful integration would be Trigger API guardrails or a wallet watch mode.
