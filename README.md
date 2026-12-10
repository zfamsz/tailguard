# TailGuard — Solana Token Safety Agent

An AI agent that vets newly-listed Solana tokens before you ape in, built for the
**Long Tail Hackathon (CoinGecko API × Superteam, 1–15 Dec 2026)**, track **AI Agents**.

- Live demo: https://tailguard-app.pages.dev (Cloudflare Pages). Alternative: https://zfamsz.github.io/tailguard/ (GitHub Pages, same as the demo video).

TailGuard is not a dashboard. It is an agent loop:

1. **Discover** — it scans Solana pools created in the last 48h (`new_pools`) plus
   trending pools, on its own.
2. **Investigate** — for each candidate it pulls the token, its top holders, its top
   traders' realized PnL, and its pool (liquidity lock, reserve, volume, buy/sell
   balance) from the CoinGecko API.
3. **Judge** — a transparent rule-based engine turns those facts into a 0–100 score
   and a verdict (`SAFE` / `CAUTION` / `HIGH RISK` / `NOT ENOUGH DATA`), with every
   point deduction explained in plain language.
4. **Report** — ranked verdict cards, an agent log showing each step, a watchlist,
   and a one-click copyable report per token.

## Screenshots

![Agent scan overview](screenshots/01-overview.png)
![Verdict cards with score breakdown](screenshots/02-verdicts.png)
![Agent log](screenshots/03-agent-log.png)

## How to run

No build step, no server needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Two modes

- **Snapshot demo (default).** Works with no key at all. It uses real market data
  captured from the CoinGecko API at build time (`data/snapshot.json`, captured
  2 Dec 2026) so anyone can see the agent work instantly.
- **Live mode.** Paste your own free CoinGecko API key (Demo key is free, no card)
  in the key panel. The key is stored only in your browser's `localStorage` and is
  sent only to `api.coingecko.com` / `pro-api.coingecko.com`. The app tries the
  public host first (Demo keys) and falls back to the Pro host (Pro/Analyst keys).
  The agent then scans live pools and investigates any Solana mint you paste in.

Get a free Demo key: https://www.coingecko.com/en/api/pricing

## CoinGecko API endpoints used

All onchain, Solana network (`/api/v3/onchain/...`):

- `networks/solana/new_pools` — discovery of pools from the last 48h
- `networks/solana/trending_pools` — trending candidates
- `networks/solana/tokens/{address}` — token facts (price, FDV, market cap, supply)
- `networks/solana/tokens/{address}/top_holders` — holder concentration
- `networks/solana/tokens/{address}/top_traders` — realized PnL of top traders
- `networks/solana/pools/{address}` — pool facts (liquidity lock %, reserve, volume)
- `ping` — key check on save

## Scoring rules (in `app.js`, function `scoreToken`)

Start at 100, subtract for each risk signal. Highlights:

- Top-10 holder concentration: over 70% costs 40 points (halved for established
  assets over $100M market cap, where exchange wallets dominate).
- Largest single holder over 50% costs 15 points.
- Liquidity lock under 50% costs 20 points; unknown lock status costs 5.
- Tiny reserve (under $1,000) costs 20 points.
- Pool minutes old costs 10 points; no 24h volume costs 10.
- Sells outweighing buys 2:1 in 24h costs 15 points.
- A top trader who already extracted $100K+ realized profit costs 10 points.
- A token with no holder data and no trader data in its first 24h gets
  `NOT ENOUGH DATA` instead of a made-up score.

Every deduction is shown on the card, so the verdict can be checked by hand.

## How Solana is used

TailGuard only analyses Solana: it reads Solana mainnet pools, SPL token mints,
and Solana DEX data (pump.fun, Raydium, Meteora, Orca, PumpSwap) through the
CoinGecko onchain API. Links on every card open the token on Solscan and the pool
on GeckoTerminal. No wallet connection, no transaction, no signing — read-only.

## Files

- `index.html` — app shell
- `app.js` — agent, scoring engine, live/snapshot data layer, UI (snapshot data is
  embedded in `app.js` so the demo works from `file://`; source of truth is
  `data/snapshot.json`)
- `styles.css` — styling
- `data/snapshot.json` — real captured data (7 tokens, 10 new + 10 trending pools)
- `data/raw/` — raw API responses the snapshot was built from
- `tools/capture-snapshot.py` — re-captures the snapshot with the repo owner's key
- `.env.example` — documents that this repo needs no key at all

## Security

**Never commit an API key.** This repo contains no key. Keys live in the browser
only. A leaked key takes a hackathon entry out of the running.

## Attribution

Data by CoinGecko API.

## Author

Built by [zfamsz](https://github.com/zfamsz) ([@_crypton_id](https://x.com/_crypton_id),
[Superteam Earn](https://earn.superteam.fun/t/zfamsz)) for the Long Tail Hackathon.
Not financial advice.
