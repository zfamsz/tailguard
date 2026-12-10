# TailGuard — Superteam Earn submission pack (Long Tail Hackathon)

Deadline: **15 Dec 2026 23:59 UTC (16 Dec 06:59 WIB)**. Winners: 22 Dec 2026.
Submit at: https://superteam.fun/earn/hackathon/long-tail
Submitter: zfamsz — X @_crypton_id — https://earn.superteam.fun/t/zfamsz

## Field drafts (copy-paste ready)

**Project name:** TailGuard

**Track:** AI Agents

**One-line description:**
TailGuard is an AI agent that vets newly-listed Solana tokens — it discovers fresh
pools, investigates holders, liquidity lock and trader PnL, and gives a transparent
risk score before you ape in.

**What it does (longer):**
New Solana tokens launch every minute and most of them are traps. TailGuard is an
autonomous agent loop: it scans Solana pools created in the last 48h and trending
pools, investigates each candidate (token facts, top-10 holder concentration, top
traders' realized PnL, pool liquidity lock, reserve, volume, buy/sell balance), and
publishes a 0–100 risk score with a SAFE / CAUTION / HIGH RISK / NOT ENOUGH DATA
verdict — every point deduction explained in plain language, with a copyable report
and a watchlist. It works instantly in snapshot demo mode (real captured data, no
key needed) and goes live with the user's own free CoinGecko Demo key.

**Role of the CoinGecko API:**
Everything TailGuard knows comes from the CoinGecko API onchain endpoints on
Solana: `new_pools` and `trending_pools` for discovery, `tokens/{address}` for
token facts, `top_holders` for concentration, `top_traders` for realized PnL,
`pools/{address}` for liquidity lock and pool facts, and `ping` for the key check.
Without the API there is no data — the agent is a thin reasoning layer over
CoinGecko onchain data. Attribution "Data by CoinGecko API" is shown on every
screen with data.

**How it uses Solana:**
TailGuard only analyses Solana: Solana mainnet pools, SPL token mints, and Solana
DEXs (pump.fun, Raydium, Meteora, Orca, PumpSwap) via the CoinGecko onchain API.
Every card links the token on Solscan and the pool on GeckoTerminal. Read-only —
no wallet connection, no transaction, no signing.

**Repo (public):** https://github.com/zfamsz/tailguard (branch `main`; README links the demo — pages.dev as primary, github.io as alternative)

**Demo (primary):** https://tailguard-app.pages.dev
Alternative: https://zfamsz.github.io/tailguard/ — same link as shown in the video.

**Demo video:** https://youtube.com/shorts/woVVUnatxFo — "TailGuard — Live Demo (CoinGecko Long Tail Hackathon)", 1 min 15 sec, Unlisted, recorded 2 Dec 2026 (within the 3-min limit).

**Team on X:** @_crypton_id

## Demo video — DONE (recorded 2 Dec 2026)

Video: https://youtube.com/shorts/woVVUnatxFo — "TailGuard — Live Demo (CoinGecko Long Tail Hackathon)", 1 min 15 sec, Unlisted. It follows the plan below (recorded on phone, screen-record of the deployed demo, demo link shown is https://zfamsz.github.io/tailguard/).

Plan it was recorded against (max 3:00):

- 0:00–0:15 — Hook: "Token Solana baru muncul tiap menit. Kebanyakan jebakan."
  Show TailGuard header + mode badge.
- 0:15–0:45 — Tap "Run agent scan". Agent log runs live: discover → investigate →
  verdict. Show the verdict board appearing.
- 0:45–1:30 — Open 2 cards: one HIGH RISK/CAUTION (explain the reasons list:
  top-10 holders %, tiny reserve) and one SAFE. Point at the score breakdown.
- 1:30–2:00 — Lookup: paste a fresh mint, agent investigates it live.
- 2:00–2:30 — Watchlist star + copy report. Show the key panel briefly:
  "Live mode pakai key gratis sendiri, key tidak pernah keluar dari browser."
- 2:30–3:00 — Close: "TailGuard — agen yang ngecek token Solana sebelum kamu
  masuk. Data by CoinGecko API." Show repo URL on screen.

Do NOT show the API key value on screen at any point (blur the key field).

## Pre-submit checklist

- [x] Repo `zfamsz/tailguard` created (public) + all files pushed, no key anywhere — done, branch `main`
- [x] Live demo deployed (GitHub Pages or Vercel free) — link works from phone — primary https://tailguard-app.pages.dev, alternative https://zfamsz.github.io/tailguard/
- [x] Demo video recorded (max 3 min) + uploaded (YouTube unlisted or as required) — done 2 Dec 2026, 1 min 15 sec, Unlisted: https://youtube.com/shorts/woVVUnatxFo
- [x] Submit fields pasted on Superteam Earn, track AI Agents — VERIFIED 10 Dec 11:08 WIB: submission exists and is saved (Edit Submission + Update button), editable until 16 Dec 06:59 WIB
- [x] Submitted on Superteam Earn before deadline — submission saved and verified 10 Dec 11:08 WIB, still editable until 16 Dec 06:59 WIB
- [ ] Cutoff rule: if 1h before deadline the blocker is unresolved, cancel submit
