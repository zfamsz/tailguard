#!/usr/bin/env python3
"""Re-capture data/snapshot.json for TailGuard with the repo owner's key.

The key is NEVER read or written here. Calls go through the CoinGecko
connector helper (cg.py), which authenticates via the Secure Vault.
Run from the project root:  python3 tools/capture-snapshot.py
Requires: ~/workspace/custom-connectors/custom.coingecko/bin/cg.py
"""
import json
import os
import subprocess
import datetime

CG = os.path.expanduser("~/workspace/custom-connectors/custom.coingecko/bin/cg.py")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "data", "raw")


def cg(path, *params):
    cmd = ["python3", CG, path]
    for p in params:
        cmd += ["--param", p]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    if r.returncode != 0:
        raise RuntimeError(f"{path} failed: {r.stderr.strip()[:200]}")
    return json.loads(r.stdout)


def num(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return None


def trim_pool(p):
    a = p["attributes"]
    r = p.get("relationships", {})

    def rel(k):
        d = r.get(k, {}).get("data", {})
        return d.get("id", "").replace("solana_", "") if isinstance(d, dict) else ""

    return {
        "pool": p["id"].replace("solana_", ""),
        "name": a.get("name"),
        "created": a.get("pool_created_at"),
        "dex": rel("dex"),
        "base_token": rel("base_token"),
        "quote_token": rel("quote_token"),
        "price_usd": num(a.get("base_token_price_usd")),
        "fdv_usd": num(a.get("fdv_usd")),
        "mcap_usd": num(a.get("market_cap_usd")),
        "reserve_usd": num(a.get("reserve_in_usd")),
        "chg": {k: num(v) for k, v in (a.get("price_change_percentage") or {}).items()},
        "vol": {k: num(v) for k, v in (a.get("volume_usd") or {}).items()},
        "tx": a.get("transactions") or {},
    }


def main():
    os.makedirs(RAW, exist_ok=True)
    new = cg("/onchain/networks/solana/new_pools", "page=1")
    trend = cg("/onchain/networks/solana/trending_pools", "page=1")
    json.dump(new, open(os.path.join(RAW, "new_pools.json"), "w"))
    json.dump(trend, open(os.path.join(RAW, "trending_pools.json"), "w"))

    def mint(pool):
        return pool["relationships"]["base_token"]["data"]["id"].replace("solana_", "")

    def pooladdr(pool):
        return pool["id"].replace("solana_", "")

    picks = []
    for p in trend["data"][:3]:
        picks.append(("trend", p["attributes"]["name"].split(" / ")[0], mint(p), pooladdr(p)))
    for p in new["data"][:2]:
        picks.append(("new", p["attributes"]["name"].split(" / ")[0], mint(p), pooladdr(p)))
    picks.append(("ref", "SOL", "So11111111111111111111111111111111111111112", None))
    picks.append(("ref", "USDC", "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", None))

    snap = {
        "captured_at": datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00", "Z"),
        "source": "CoinGecko API (onchain, Solana)",
        "network": "solana",
        "new_pools": [trim_pool(p) for p in new["data"][:10]],
        "trending_pools": [trim_pool(p) for p in trend["data"][:10]],
        "tokens": {},
    }
    for kind, name, m, pa in picks:
        t = cg(f"/onchain/networks/solana/tokens/{m}")
        a = t["data"]["attributes"]
        h = cg(f"/onchain/networks/solana/tokens/{m}/top_holders")
        holders = []
        d = h.get("data")
        arr = (d.get("attributes") or {}).get("holders") or [] if isinstance(d, dict) else (d or [])
        for x in arr[:10]:
            xa = x.get("attributes", x)
            holders.append({"rank": xa.get("rank"), "address": xa.get("address"),
                            "label": xa.get("label"), "pct": num(xa.get("percentage")),
                            "value_usd": num(xa.get("value"))})
        traders = []
        try:
            tr = cg(f"/onchain/networks/solana/tokens/{m}/top_traders")
            d = tr.get("data")
            arr = (d.get("attributes") or {}).get("traders") or [] if isinstance(d, dict) else (d or [])
            for x in arr[:5]:
                xa = x.get("attributes", x)
                traders.append({"address": xa.get("address"),
                                "pnl_usd": num(xa.get("realized_pnl_usd")),
                                "avg_buy": num(xa.get("average_buy_price_usd")),
                                "avg_sell": num(xa.get("average_sell_price_usd")),
                                "buys": xa.get("total_buy_count"), "sells": xa.get("total_sell_count"),
                                "buy_usd": num(xa.get("total_buy_usd")),
                                "sell_usd": num(xa.get("total_sell_usd"))})
        except RuntimeError:
            pass  # 404 for non-meme tokens (SOL, USDC): no top traders
        pool = None
        if pa:
            pl = cg(f"/onchain/networks/solana/pools/{pa}")
            pa_attr = pl["data"]["attributes"]
            pool = {"pool": pa_attr.get("address"), "name": pa_attr.get("name"),
                    "created": pa_attr.get("pool_created_at"),
                    "locked_liq_pct": num(pa_attr.get("locked_liquidity_percentage")),
                    "fee_pct": num(pa_attr.get("pool_fee_percentage")),
                    "reserve_usd": num(pa_attr.get("reserve_in_usd")),
                    "fdv_usd": num(pa_attr.get("fdv_usd"))}
        snap["tokens"][m] = {
            "kind": kind, "name": a.get("name"), "symbol": a.get("symbol"),
            "address": a.get("address"), "image": a.get("image_url"),
            "price_usd": num(a.get("price_usd")), "fdv_usd": num(a.get("fdv_usd")),
            "mcap_usd": num(a.get("market_cap_usd")),
            "volume_h24_usd": num((a.get("volume_usd") or {}).get("h24")),
            "reserve_usd": num(a.get("total_reserve_in_usd")),
            "supply": num(a.get("normalized_total_supply") or a.get("total_supply")),
            "holders": holders, "holders_count": len(holders),
            "top10_pct": round(sum(x["pct"] or 0 for x in holders), 2) if holders else None,
            "top1_pct": holders[0]["pct"] if holders else None,
            "traders": traders, "pool": pool,
        }
        print(f"captured {name}: holders={len(holders)} traders={len(traders)}")
    json.dump(snap, open(os.path.join(ROOT, "data", "snapshot.json"), "w"), indent=1)
    print("wrote data/snapshot.json")


if __name__ == "__main__":
    main()
