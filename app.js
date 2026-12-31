/* TailGuard — AI agent that vets newly-listed Solana tokens.
   Data: CoinGecko API (onchain). No API key is stored in this file.
   Live mode needs the user's own free CoinGecko Demo/Pro key, kept only
   in the browser's localStorage. Snapshot mode uses public market data
   captured at build time (see data/snapshot.json). */
"use strict";

const SNAPSHOT = {"captured_at": "2026-12-02T04:13:09.832402Z", "source": "CoinGecko API (onchain, Solana)", "network": "solana", "new_pools": [{"pool": "9m1gYB3qkbwmLXJ5rb88fSQXdPAgLbjbg2g7m4sZbsXp", "name": "SORANA / SOL", "created": "2026-12-02T04:12:06Z", "dex": "pump-fun", "base_token": "E9HWfv2kDC9p99K6UF6MbrrtuXFhDHRQBtV8QuHypump", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 2.384169459124452e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": null, "chg": {"m5": 0.0, "m15": 0.0, "m30": 0.0, "h1": 0.0, "h6": 0.0, "h24": 0.0}, "vol": {"m5": 32.7476701712, "m15": 32.7476701712, "m30": 32.7476701712, "h1": 32.7476701712, "h6": 32.7476701712, "h24": 32.7476701712}, "tx": {"m5": {"buys": 0, "sells": 1, "buyers": 0, "sellers": 1, "unique_traders": 1}, "m15": {"buys": 0, "sells": 1, "buyers": 0, "sellers": 1, "unique_traders": 1}, "m30": {"buys": 0, "sells": 1, "buyers": 0, "sellers": 1, "unique_traders": 1}, "h1": {"buys": 0, "sells": 1, "buyers": 0, "sellers": 1, "unique_traders": 1}, "h6": {"buys": 0, "sells": 1, "buyers": 0, "sellers": 1, "unique_traders": 1}, "h24": {"buys": 0, "sells": 1, "buyers": 0, "sellers": 1, "unique_traders": 1}}}, {"pool": "Gq2oMdyBEpZXok51C9PdkodyNB9zdPU8nRRScZVzCKo4", "name": "Warren / SOL", "created": "2026-12-02T04:12:02Z", "dex": "meteora-damm-v2", "base_token": "5Ltn63xVvbQS3jNuj2fEanyTCyiqaSjwmgcSuL1hoHXr", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 4.255108184414239e-05, "fdv_usd": null, "mcap_usd": null, "reserve_usd": 3046.49546848139, "chg": {"m5": 0.217, "m15": 0.217, "m30": 0.217, "h1": 0.217, "h6": 0.217, "h24": 0.217}, "vol": {"m5": 2.0005812375, "m15": 2.0005812375, "m30": 2.0005812375, "h1": 2.0005812375, "h6": 2.0005812375, "h24": 2.0005812375}, "tx": {"m5": {"buys": 3, "sells": 1, "buyers": 3, "sellers": 1, "unique_traders": 4}, "m15": {"buys": 3, "sells": 1, "buyers": 3, "sellers": 1, "unique_traders": 4}, "m30": {"buys": 3, "sells": 1, "buyers": 3, "sellers": 1, "unique_traders": 4}, "h1": {"buys": 3, "sells": 1, "buyers": 3, "sellers": 1, "unique_traders": 4}, "h6": {"buys": 3, "sells": 1, "buyers": 3, "sellers": 1, "unique_traders": 4}, "h24": {"buys": 3, "sells": 1, "buyers": 3, "sellers": 1, "unique_traders": 4}}}, {"pool": "GN2nePDXeug1rK6QkU1GDw62xgbsymiCEdkYt2Gcq4Dx", "name": "SCRAPX / SOL", "created": "2026-12-02T04:12:01Z", "dex": "pump-fun", "base_token": "3H4HacMPvQyRii1V1Uc6Q5B3Xh3PR7nSbuk7qNxVpump", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 1.789715699321414e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": null, "chg": {"m5": -51.159, "m15": -51.159, "m30": -51.159, "h1": -51.159, "h6": -51.159, "h24": -51.159}, "vol": {"m5": 146.4891259981, "m15": 146.4891259981, "m30": 146.4891259981, "h1": 146.4891259981, "h6": 146.4891259981, "h24": 146.4891259981}, "tx": {"m5": {"buys": 4, "sells": 3, "buyers": 3, "sellers": 1, "unique_traders": 3}, "m15": {"buys": 4, "sells": 3, "buyers": 3, "sellers": 1, "unique_traders": 3}, "m30": {"buys": 4, "sells": 3, "buyers": 3, "sellers": 1, "unique_traders": 3}, "h1": {"buys": 4, "sells": 3, "buyers": 3, "sellers": 1, "unique_traders": 3}, "h6": {"buys": 4, "sells": 3, "buyers": 3, "sellers": 1, "unique_traders": 3}, "h24": {"buys": 4, "sells": 3, "buyers": 3, "sellers": 1, "unique_traders": 3}}}, {"pool": "5bGiZ1wWLgezrFrkgftav18bntikN8Kyes89qz6fuATg", "name": "i nu / AAPLx", "created": "2026-12-02T04:11:58Z", "dex": "pump-fun", "base_token": "3Tc1peoa8QCKsP7Gmi9gyaFjegmrC6azREywqrZxXniX", "quote_token": "XsbEhLAtcf6HdfpFZ5xEMdqW8nfAvcsP5bdudRLJzJp", "price_usd": 3.692700664134105e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": 2899.08745477822, "chg": {"m5": 6.347, "m15": 6.347, "m30": 6.347, "h1": 6.347, "h6": 6.347, "h24": 6.347}, "vol": {"m5": 693.2068179734, "m15": 693.2068179734, "m30": 693.2068179734, "h1": 693.2068179734, "h6": 693.2068179734, "h24": 693.2068179734}, "tx": {"m5": {"buys": 3, "sells": 2, "buyers": 3, "sellers": 2, "unique_traders": 3}, "m15": {"buys": 3, "sells": 2, "buyers": 3, "sellers": 2, "unique_traders": 3}, "m30": {"buys": 3, "sells": 2, "buyers": 3, "sellers": 2, "unique_traders": 3}, "h1": {"buys": 3, "sells": 2, "buyers": 3, "sellers": 2, "unique_traders": 3}, "h6": {"buys": 3, "sells": 2, "buyers": 3, "sellers": 2, "unique_traders": 3}, "h24": {"buys": 3, "sells": 2, "buyers": 3, "sellers": 2, "unique_traders": 3}}}, {"pool": "B1HdHcq2v5Pc7rBpbax9hFgzDt4cH9DiMaUCkMKjcBps", "name": "SAVPIR / SOL", "created": "2026-12-02T04:11:57Z", "dex": "pump-fun", "base_token": "Hhg1XV6GKUYTKGoTpgdTi2ZwftS1gjRY4gzaA1gppump", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 1.401084913420056e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": 911.660315022163, "chg": {"m5": -43.658, "m15": -43.658, "m30": -43.658, "h1": -43.658, "h6": -43.658, "h24": -43.658}, "vol": {"m5": 7.7256913548, "m15": 7.7256913548, "m30": 7.7256913548, "h1": 7.7256913548, "h6": 7.7256913548, "h24": 7.7256913548}, "tx": {"m5": {"buys": 1, "sells": 3, "buyers": 1, "sellers": 1, "unique_traders": 2}, "m15": {"buys": 1, "sells": 3, "buyers": 1, "sellers": 1, "unique_traders": 2}, "m30": {"buys": 1, "sells": 3, "buyers": 1, "sellers": 1, "unique_traders": 2}, "h1": {"buys": 1, "sells": 3, "buyers": 1, "sellers": 1, "unique_traders": 2}, "h6": {"buys": 1, "sells": 3, "buyers": 1, "sellers": 1, "unique_traders": 2}, "h24": {"buys": 1, "sells": 3, "buyers": 1, "sellers": 1, "unique_traders": 2}}}, {"pool": "62LcMxSQzS8GWYbduSE9Cu5z36sdhqZRFMAJmsuWHVhW", "name": "BITCOIN / WBTC", "created": "2026-12-02T04:11:56Z", "dex": "letsbonk-fun", "base_token": "5kiVAp9RJPLGo77C5SKS6nmFKsVu2hSoQz4jpDeZHs8r", "quote_token": "3NZ9JMVBmGAqocybic2c7LQCJScmgsAZ6vQqTDzcqmJh", "price_usd": 2.4773371812244596e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": 2479.13874171465, "chg": {"m5": 0.0, "m15": 0.0, "m30": 0.0, "h1": 0.0, "h6": 0.0, "h24": 0.0}, "vol": {"m5": 363.501625292, "m15": 363.501625292, "m30": 363.501625292, "h1": 363.501625292, "h6": 363.501625292, "h24": 363.501625292}, "tx": {"m5": {"buys": 1, "sells": 0, "buyers": 1, "sellers": 0, "unique_traders": 1}, "m15": {"buys": 1, "sells": 0, "buyers": 1, "sellers": 0, "unique_traders": 1}, "m30": {"buys": 1, "sells": 0, "buyers": 1, "sellers": 0, "unique_traders": 1}, "h1": {"buys": 1, "sells": 0, "buyers": 1, "sellers": 0, "unique_traders": 1}, "h6": {"buys": 1, "sells": 0, "buyers": 1, "sellers": 0, "unique_traders": 1}, "h24": {"buys": 1, "sells": 0, "buyers": 1, "sellers": 0, "unique_traders": 1}}}, {"pool": "9VrS56B4BF9MJXGagN2pKt81aFwSMwxW3ACfCNAUNKx3", "name": "$NOFENT / SOL", "created": "2026-12-02T04:11:49Z", "dex": "pump-fun", "base_token": "G5guRC3PS2sgdy3rsFNdxaKpr6PGm93K6PgHmGQspump", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 2.0590263230660974e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": 1618.6786, "chg": {"m5": 0.99, "m15": 0.99, "m30": 0.99, "h1": 0.99, "h6": 0.99, "h24": 0.99}, "vol": {"m5": 18.7951917018, "m15": 18.7951917018, "m30": 18.7951917018, "h1": 18.7951917018, "h6": 18.7951917018, "h24": 18.7951917018}, "tx": {"m5": {"buys": 2, "sells": 0, "buyers": 2, "sellers": 0, "unique_traders": 2}, "m15": {"buys": 2, "sells": 0, "buyers": 2, "sellers": 0, "unique_traders": 2}, "m30": {"buys": 2, "sells": 0, "buyers": 2, "sellers": 0, "unique_traders": 2}, "h1": {"buys": 2, "sells": 0, "buyers": 2, "sellers": 0, "unique_traders": 2}, "h6": {"buys": 2, "sells": 0, "buyers": 2, "sellers": 0, "unique_traders": 2}, "h24": {"buys": 2, "sells": 0, "buyers": 2, "sellers": 0, "unique_traders": 2}}}, {"pool": "HScAGARKq3x4q5SLJcjb8ZyMVBCTu6CVNzgp3i6EUcik", "name": "BITCOIN / WBTC", "created": "2026-12-02T04:11:45Z", "dex": "pump-fun", "base_token": "Ecnz37DrHxhK7trWgPBYQM8Qh2fXXmUJBFLHZjpqw2Gt", "quote_token": "3NZ9JMVBmGAqocybic2c7LQCJScmgsAZ6vQqTDzcqmJh", "price_usd": 3.3754514387722035e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": 2830.6095, "chg": {"m5": 3.834, "m15": 3.834, "m30": 3.834, "h1": 3.834, "h6": 3.834, "h24": 3.834}, "vol": {"m5": 2733.1456928678, "m15": 2733.1456928678, "m30": 2733.1456928678, "h1": 2733.1456928678, "h6": 2733.1456928678, "h24": 2733.1456928678}, "tx": {"m5": {"buys": 29, "sells": 26, "buyers": 23, "sellers": 17, "unique_traders": 24}, "m15": {"buys": 29, "sells": 26, "buyers": 23, "sellers": 17, "unique_traders": 24}, "m30": {"buys": 29, "sells": 26, "buyers": 23, "sellers": 17, "unique_traders": 24}, "h1": {"buys": 29, "sells": 26, "buyers": 23, "sellers": 17, "unique_traders": 24}, "h6": {"buys": 29, "sells": 26, "buyers": 23, "sellers": 17, "unique_traders": 24}, "h24": {"buys": 29, "sells": 26, "buyers": 23, "sellers": 17, "unique_traders": 24}}}, {"pool": "3wTRXc8TXnXdNKfXWgquX6UanrbPBbi2nB2CwcbGgq9B", "name": "$TOKE / SOL", "created": "2026-12-02T04:11:45Z", "dex": "pump-fun", "base_token": "GQxAUDLvJYPNFSCaJWpVXXuy1ysx6T8PYnNcG3Q9pump", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 2.1087554857415602e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": 1827.2477, "chg": {"m5": 0.779, "m15": 0.779, "m30": 0.779, "h1": 0.779, "h6": 0.779, "h24": 0.779}, "vol": {"m5": 171.8856612898, "m15": 171.8856612898, "m30": 171.8856612898, "h1": 171.8856612898, "h6": 171.8856612898, "h24": 171.8856612898}, "tx": {"m5": {"buys": 4, "sells": 4, "buyers": 4, "sellers": 4, "unique_traders": 5}, "m15": {"buys": 4, "sells": 4, "buyers": 4, "sellers": 4, "unique_traders": 5}, "m30": {"buys": 4, "sells": 4, "buyers": 4, "sellers": 4, "unique_traders": 5}, "h1": {"buys": 4, "sells": 4, "buyers": 4, "sellers": 4, "unique_traders": 5}, "h6": {"buys": 4, "sells": 4, "buyers": 4, "sellers": 4, "unique_traders": 5}, "h24": {"buys": 4, "sells": 4, "buyers": 4, "sellers": 4, "unique_traders": 5}}}, {"pool": "DqJmra3yQTKtgktecN4QbE79uVVnb8tfCpkB1XaYvGQa", "name": "Bat / SOL", "created": "2026-12-02T04:11:44Z", "dex": "pump-fun", "base_token": "6GTgBqZXV1pnz2fh2MX9U9pUiTxmjZrtVSFxSdgopump", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 2.192973474139151e-06, "fdv_usd": null, "mcap_usd": null, "reserve_usd": 1736.9458, "chg": {"m5": -29.467, "m15": -29.467, "m30": -29.467, "h1": -29.467, "h6": -29.467, "h24": -29.467}, "vol": {"m5": 1740.9146907731, "m15": 1740.9146907731, "m30": 1740.9146907731, "h1": 1740.9146907731, "h6": 1740.9146907731, "h24": 1740.9146907731}, "tx": {"m5": {"buys": 15, "sells": 18, "buyers": 12, "sellers": 9, "unique_traders": 13}, "m15": {"buys": 15, "sells": 18, "buyers": 12, "sellers": 9, "unique_traders": 13}, "m30": {"buys": 15, "sells": 18, "buyers": 12, "sellers": 9, "unique_traders": 13}, "h1": {"buys": 15, "sells": 18, "buyers": 12, "sellers": 9, "unique_traders": 13}, "h6": {"buys": 15, "sells": 18, "buyers": 12, "sellers": 9, "unique_traders": 13}, "h24": {"buys": 15, "sells": 18, "buyers": 12, "sellers": 9, "unique_traders": 13}}}], "trending_pools": [{"pool": "Fe7bpDYCs74GqiCUF14HwgUMToPKV1d9mDYVX5BTohFr", "name": "CLAUDIA / SOL", "created": "2026-10-07T01:44:30Z", "dex": "pumpswap", "base_token": "2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 0.016679878241519796, "fdv_usd": 15782699.4828998, "mcap_usd": 15782699.8769196, "reserve_usd": 630036.0604, "chg": {"m5": 0.035, "m15": -0.491, "m30": 14.429, "h1": 20.708, "h6": 16.157, "h24": 125.568}, "vol": {"m5": 11947.7247125669, "m15": 99983.9955272072, "m30": 348721.470756327, "h1": 451820.631514167, "h6": 1399803.72095846, "h24": 10257149.0801677}, "tx": {"m5": {"buys": 86, "sells": 20, "buyers": 69, "sellers": 20, "unique_traders": 87}, "m15": {"buys": 501, "sells": 335, "buyers": 272, "sellers": 222, "unique_traders": 438}, "m30": {"buys": 1120, "sells": 1021, "buyers": 550, "sellers": 478, "unique_traders": 884}, "h1": {"buys": 1517, "sells": 1517, "buyers": 710, "sellers": 650, "unique_traders": 1154}, "h6": {"buys": 6478, "sells": 5811, "buyers": 2352, "sellers": 2368, "unique_traders": 3604}, "h24": {"buys": 44391, "sells": 34411, "buyers": 9819, "sellers": 8598, "unique_traders": 12294}}}, {"pool": "3C5YE97HADPDxZehYq9Cis8AXr9aNyrUsczKzE1nDbW9", "name": "TRUMP / USDC", "created": "2025-01-18T06:53:58Z", "dex": "meteora", "base_token": "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN", "quote_token": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "price_usd": 0.8239943871803838, "fdv_usd": 824653536.003002, "mcap_usd": 242339623.765505, "reserve_usd": 3687335.058, "chg": {"m5": 0.385, "m15": 1.029, "m30": 1.717, "h1": 1.125, "h6": -1.534, "h24": 3.893}, "vol": {"m5": 4230.5089861685, "m15": 23270.425241766, "m30": 42212.9057278883, "h1": 81652.9400828339, "h6": 1009224.86315495, "h24": 9440327.30195105}, "tx": {"m5": {"buys": 14, "sells": 4, "buyers": 5, "sellers": 3, "unique_traders": 7}, "m15": {"buys": 50, "sells": 30, "buyers": 17, "sellers": 13, "unique_traders": 24}, "m30": {"buys": 106, "sells": 63, "buyers": 30, "sellers": 26, "unique_traders": 42}, "h1": {"buys": 161, "sells": 170, "buyers": 41, "sellers": 46, "unique_traders": 66}, "h6": {"buys": 1626, "sells": 1705, "buyers": 249, "sellers": 242, "unique_traders": 365}, "h24": {"buys": 12088, "sells": 12404, "buyers": 1334, "sellers": 1369, "unique_traders": 1742}}}, {"pool": "Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp", "name": "USELESS / SOL", "created": "2026-05-01T00:03:14Z", "dex": "raydium", "base_token": "Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 0.09172864430027441, "fdv_usd": 91644028.9451513, "mcap_usd": 91723173.7889458, "reserve_usd": 2647058.4294, "chg": {"m5": 0.637, "m15": 1.533, "m30": 2.653, "h1": 0.978, "h6": -2.672, "h24": 1.261}, "vol": {"m5": 606.648126131, "m15": 12685.7131759683, "m30": 29594.3917958997, "h1": 52070.83980833, "h6": 242677.217333166, "h24": 1755344.37334446}, "tx": {"m5": {"buys": 1, "sells": 1, "buyers": 1, "sellers": 1, "unique_traders": 2}, "m15": {"buys": 26, "sells": 29, "buyers": 4, "sellers": 15, "unique_traders": 17}, "m30": {"buys": 110, "sells": 109, "buyers": 63, "sellers": 77, "unique_traders": 97}, "h1": {"buys": 323, "sells": 228, "buyers": 154, "sellers": 164, "unique_traders": 235}, "h6": {"buys": 1383, "sells": 1583, "buyers": 589, "sellers": 663, "unique_traders": 832}, "h24": {"buys": 7387, "sells": 7695, "buyers": 2025, "sellers": 2142, "unique_traders": 2602}}}, {"pool": "zxTpi4BtaWX3mgdAPoezkMD1hxx8CdeCfrqXMWvSCLX", "name": "STONK / SOL", "created": "2026-08-12T10:51:40Z", "dex": "meteora", "base_token": "6GmAFSYs4gk3FDao5FzzySQpPZaWsa4rUJHacpMpUNgx", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 0.04113825557930917, "fdv_usd": 31516661.1631476, "mcap_usd": 31533596.3508589, "reserve_usd": 378830.5081, "chg": {"m5": 0.344, "m15": 1.17, "m30": 1.164, "h1": 2.059, "h6": 3.454, "h24": 19.605}, "vol": {"m5": 3116.2350267241, "m15": 7341.6428851713, "m30": 17176.2080863751, "h1": 32127.2346997622, "h6": 702423.617092252, "h24": 6731848.27730354}, "tx": {"m5": {"buys": 11, "sells": 33, "buyers": 8, "sellers": 24, "unique_traders": 29}, "m15": {"buys": 20, "sells": 59, "buyers": 17, "sellers": 47, "unique_traders": 60}, "m30": {"buys": 47, "sells": 99, "buyers": 39, "sellers": 70, "unique_traders": 98}, "h1": {"buys": 123, "sells": 210, "buyers": 69, "sellers": 132, "unique_traders": 183}, "h6": {"buys": 4232, "sells": 5008, "buyers": 1759, "sellers": 2070, "unique_traders": 2589}, "h24": {"buys": 41926, "sells": 45347, "buyers": 9864, "sellers": 9529, "unique_traders": 11971}}}, {"pool": "HMzvsEEmtzHhvZNw9uwbaG85HCTmFnkbhzUx16cy7ca3", "name": "CATE / SOL", "created": "2026-07-26T16:32:43Z", "dex": "pumpswap", "base_token": "Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 0.021012002093165227, "fdv_usd": 20258500.4877246, "mcap_usd": 20263480.4999449, "reserve_usd": 1441063.854, "chg": {"m5": -0.264, "m15": 0.088, "m30": 0.941, "h1": -0.412, "h6": -7.303, "h24": 17.602}, "vol": {"m5": 135.8522370656, "m15": 1498.5614191622, "m30": 5778.6606667352, "h1": 15452.6293310991, "h6": 206639.178293663, "h24": 1607919.85817376}, "tx": {"m5": {"buys": 2, "sells": 1, "buyers": 2, "sellers": 1, "unique_traders": 3}, "m15": {"buys": 28, "sells": 12, "buyers": 26, "sellers": 9, "unique_traders": 33}, "m30": {"buys": 82, "sells": 25, "buyers": 51, "sellers": 17, "unique_traders": 62}, "h1": {"buys": 193, "sells": 67, "buyers": 91, "sellers": 37, "unique_traders": 117}, "h6": {"buys": 1304, "sells": 751, "buyers": 471, "sellers": 402, "unique_traders": 738}, "h24": {"buys": 7033, "sells": 5863, "buyers": 2340, "sellers": 1797, "unique_traders": 3194}}}, {"pool": "B4VFURUHHzyt8YzBGBV9jiarBvjh1EbMAbRNBnNqaxUD", "name": "SI / NVDAx", "created": "2026-09-21T15:45:01Z", "dex": "raydium", "base_token": "DEW9dSN6QpWyNthphCpMmAbZP1Q4cEKR9xQXAri98WDP", "quote_token": "Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh", "price_usd": 0.014985085201961363, "fdv_usd": 14937091.9972515, "mcap_usd": 14937360.3198419, "reserve_usd": 493532.6757, "chg": {"m5": -0.441, "m15": -4.757, "m30": 2.414, "h1": -6.894, "h6": 9.972, "h24": 59.284}, "vol": {"m5": 888.1115409047, "m15": 8874.5218023577, "m30": 30374.7097302827, "h1": 55920.1542014653, "h6": 181047.369032722, "h24": 1051833.01307188}, "tx": {"m5": {"buys": 0, "sells": 2, "buyers": 0, "sellers": 2, "unique_traders": 2}, "m15": {"buys": 2, "sells": 28, "buyers": 1, "sellers": 10, "unique_traders": 10}, "m30": {"buys": 18, "sells": 44, "buyers": 10, "sellers": 19, "unique_traders": 27}, "h1": {"buys": 36, "sells": 73, "buyers": 19, "sellers": 27, "unique_traders": 44}, "h6": {"buys": 225, "sells": 342, "buyers": 114, "sellers": 163, "unique_traders": 262}, "h24": {"buys": 1973, "sells": 1784, "buyers": 1056, "sellers": 787, "unique_traders": 1635}}}, {"pool": "D4vs4bTfSRRPaew5uLSkxbsgSTxYqkGRJiokfNMwSHKt", "name": "INFINITE / SOL", "created": "2026-11-30T14:04:26Z", "dex": "pumpswap", "base_token": "daKZvBEvEvtnX5nhHjoNiuSTWQu5EFWBEJDPkZnm7or", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 0.0002028283298477031, "fdv_usd": 197088.946812859, "mcap_usd": null, "reserve_usd": 41553.0763, "chg": {"m5": -0.62, "m15": 10.137, "m30": 27.877, "h1": 16.114, "h6": -53.716, "h24": -60.743}, "vol": {"m5": 1654.0771440842, "m15": 5681.7017368839, "m30": 11587.9251284398, "h1": 26482.752028411, "h6": 220773.932360857, "h24": 1480145.51251}, "tx": {"m5": {"buys": 22, "sells": 13, "buyers": 19, "sellers": 13, "unique_traders": 32}, "m15": {"buys": 58, "sells": 91, "buyers": 42, "sellers": 60, "unique_traders": 96}, "m30": {"buys": 127, "sells": 161, "buyers": 90, "sellers": 104, "unique_traders": 168}, "h1": {"buys": 267, "sells": 324, "buyers": 168, "sellers": 186, "unique_traders": 296}, "h6": {"buys": 2851, "sells": 2216, "buyers": 911, "sellers": 1232, "unique_traders": 1723}, "h24": {"buys": 17540, "sells": 13603, "buyers": 4879, "sellers": 4986, "unique_traders": 7074}}}, {"pool": "HbF4gZka29r4tdUf7eJ17i3HfcfrzfK4rfTNGGtN8y4j", "name": "BUFFETT / BRK.Bx", "created": "2026-12-01T23:06:18Z", "dex": "pumpswap", "base_token": "GeGrjnLfeHs5snvTRrVZMcHjtKbceiZ5iLa2m8Uvpump", "quote_token": "Xs6B6zawENwAbWVi7w92rjazLuAr5Az59qgWKcNb45x", "price_usd": 0.00011552510442707245, "fdv_usd": 111680.4123, "mcap_usd": null, "reserve_usd": 32994.328, "chg": {"m5": -13.297, "m15": -23.783, "m30": -9.186, "h1": -22.843, "h6": 18.131, "h24": 18.131}, "vol": {"m5": 1738.3722498251, "m15": 11657.3923682363, "m30": 33614.3481601616, "h1": 125693.433498128, "h6": 5688517.74303759, "h24": 5688517.74303759}, "tx": {"m5": {"buys": 22, "sells": 21, "buyers": 20, "sellers": 19, "unique_traders": 38}, "m15": {"buys": 142, "sells": 94, "buyers": 78, "sellers": 78, "unique_traders": 137}, "m30": {"buys": 392, "sells": 341, "buyers": 182, "sellers": 202, "unique_traders": 311}, "h1": {"buys": 1319, "sells": 1137, "buyers": 463, "sellers": 589, "unique_traders": 834}, "h6": {"buys": 44000, "sells": 36244, "buyers": 9396, "sellers": 8060, "unique_traders": 10714}, "h24": {"buys": 44000, "sells": 36244, "buyers": 9396, "sellers": 8060, "unique_traders": 10714}}}, {"pool": "Ho1aSG6WGH1FfXdEHrK2f4Ggt1Hoxo9s5jcLMDqeyeBz", "name": "mihao / SOL", "created": "2026-10-25T16:43:15Z", "dex": "pumpswap", "base_token": "4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump", "quote_token": "So11111111111111111111111111111111111111112", "price_usd": 0.0048530143012098775, "fdv_usd": 4581706.69190856, "mcap_usd": 4581707.21683254, "reserve_usd": 284456.0057, "chg": {"m5": 0.588, "m15": 0.906, "m30": 3.011, "h1": -2.072, "h6": -9.869, "h24": -1.196}, "vol": {"m5": 2829.2587676856, "m15": 4557.2513378205, "m30": 10197.8731271478, "h1": 35684.0220531442, "h6": 232815.434470726, "h24": 976152.368906699}, "tx": {"m5": {"buys": 7, "sells": 9, "buyers": 7, "sellers": 8, "unique_traders": 15}, "m15": {"buys": 28, "sells": 26, "buyers": 21, "sellers": 23, "unique_traders": 42}, "m30": {"buys": 55, "sells": 65, "buyers": 37, "sellers": 51, "unique_traders": 84}, "h1": {"buys": 244, "sells": 174, "buyers": 142, "sellers": 101, "unique_traders": 223}, "h6": {"buys": 1467, "sells": 847, "buyers": 615, "sellers": 486, "unique_traders": 925}, "h24": {"buys": 7836, "sells": 4471, "buyers": 2315, "sellers": 1765, "unique_traders": 3131}}}, {"pool": "3xwCGDWimy9xYBiWBbjwfhsSMsVbVdGMFeapBBbve391", "name": "Warren / BRK.Bx", "created": "2026-12-01T23:17:45Z", "dex": "raydium", "base_token": "F48FcVZSX7yj17mN8ig4GQKY6gM4QK3gzRgxTrTegam4", "quote_token": "Xs6B6zawENwAbWVi7w92rjazLuAr5Az59qgWKcNb45x", "price_usd": 0.08526460166407905, "fdv_usd": 1755085.16694, "mcap_usd": null, "reserve_usd": 138892.8292, "chg": {"m5": 16.735, "m15": -0.333, "m30": -13.124, "h1": -22.803, "h6": 6808.736, "h24": 6808.736}, "vol": {"m5": 26238.39680485, "m15": 127304.809098253, "m30": 324106.491147197, "h1": 1126681.12974207, "h6": 4699212.83337604, "h24": 4699212.83337604}, "tx": {"m5": {"buys": 116, "sells": 156, "buyers": 77, "sellers": 115, "unique_traders": 187}, "m15": {"buys": 1020, "sells": 807, "buyers": 535, "sellers": 476, "unique_traders": 892}, "m30": {"buys": 2417, "sells": 1749, "buyers": 1031, "sellers": 1052, "unique_traders": 1799}, "h1": {"buys": 8230, "sells": 5677, "buyers": 2831, "sellers": 2464, "unique_traders": 4145}, "h6": {"buys": 39739, "sells": 30005, "buyers": 10374, "sellers": 7914, "unique_traders": 11576}, "h24": {"buys": 39739, "sells": 30005, "buyers": 10374, "sellers": 7914, "unique_traders": 11576}}}], "tokens": {"2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM": {"kind": "trend", "name": "Claudia", "symbol": "CLAUDIA", "address": "2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM", "image": "https://coin-images.coingecko.com/coins/images/102179377/large/claudia.png?1795766808", "price_usd": 0.01682571798, "fdv_usd": 15920694.7833783, "mcap_usd": 15920695.1808431, "volume_h24_usd": 14396736.5864031, "reserve_usd": 423137.9213660367, "supply": 946211912.090061, "holders": [{"rank": 1, "address": "BxSyCeHn7v6JUzRrLonRf2QjVv8TQvHTUa8jfD3VqewA", "label": null, "pct": 4.4658, "value_usd": 710982.35}, {"rank": 2, "address": "49KBrKBiG91fHRrfDcf9xWyrwuzhiRaP2Ag4TmUADbTw", "label": null, "pct": 2.3185, "value_usd": 369126.75}, {"rank": 3, "address": "4GELppbfrevo3eQ8nAywmN2irRrCeGTSmQ19vwzyTS8P", "label": null, "pct": 2.3064, "value_usd": 367188.47}, {"rank": 4, "address": "Fe7bpDYCs74GqiCUF14HwgUMToPKV1d9mDYVX5BTohFr", "label": "LP", "pct": 2.0457, "value_usd": 325691.7}, {"rank": 5, "address": "EjhX8RakDRQzxg8YHAPDvVNPp2eog8bWX26KDmhivBhf", "label": null, "pct": 1.8713, "value_usd": 297921.86}, {"rank": 6, "address": "3zufTvMinxWrAgupp28TeeAdw3bJFBMXN32VneWPhd9f", "label": null, "pct": 1.8692, "value_usd": 297587.51}, {"rank": 7, "address": "9ab9J1hMmkgvNUpNHfNh85qrtYHAiEujyfYb2xSJhiFr", "label": null, "pct": 1.5201, "value_usd": 242013.82}, {"rank": 8, "address": "3kfRbS3HhkLyirFth2EfokCwQLvQA1LwWxrxca7U2C5T", "label": null, "pct": 1.3896, "value_usd": 221234.57}, {"rank": 9, "address": "2QefNUdC4y6MBMbu7VDPaR8G7bwEaF9g9nfd7GvBkNm2", "label": null, "pct": 1.28, "value_usd": 203781.0}, {"rank": 10, "address": "6cbzf8aQQM8woSmJ42DyEXxWvfbU2zuJZuB8yFkJKNy", "label": null, "pct": 1.1493, "value_usd": 182980.46}], "holders_count": 10, "traders": [{"address": "AgmLJBMDCqWynYnQiPCuj9ewsNNsBJXyzoUhD9LJzN51", "pnl_usd": 480758.44008226204, "avg_buy": 0.0038802169104605933, "avg_sell": 0.003762554668374222, "buys": 37428, "sells": 31915, "buy_usd": 4469220.306023859, "sell_usd": 4949978.746106122}, {"address": "FHpcNSe6tb2n15bAdq4BkeYWGyZKFD7yLYrH92ng7wCT", "pnl_usd": 371254.23331821495, "avg_buy": 0.006421162257843739, "avg_sell": 0.005033377357333379, "buys": 12896, "sells": 8818, "buy_usd": 881745.4701148709, "sell_usd": 1252999.703433086}, {"address": "9nXDunV8eNvYSVys7JSBkm2hz9Q79Q3EYeko19srVeMC", "pnl_usd": 262768.0658005562, "avg_buy": 0.005512764099115271, "avg_sell": 0.005385236661263139, "buys": 12946, "sells": 18374, "buy_usd": 741841.4518526387, "sell_usd": 1004609.517653195}, {"address": "FZU5bqYanpBuBzGDHshQL9rZb8PYS45tyP9q44eQpGsK", "pnl_usd": 231202.70370024224, "avg_buy": 0.0, "avg_sell": 0.005138996795142745, "buys": 0, "sells": 561, "buy_usd": 0.0, "sell_usd": 231202.70370024224}, {"address": "CxLqd89BRrFBSvfxiFmTDgx3yRCoWvxbKLFvoeiBLwU1", "pnl_usd": 205755.64184327892, "avg_buy": 0.0, "avg_sell": 0.005281675417401598, "buys": 0, "sells": 410, "buy_usd": 0.0, "sell_usd": 205755.64184327892}], "pool": {"pool": "Fe7bpDYCs74GqiCUF14HwgUMToPKV1d9mDYVX5BTohFr", "name": "CLAUDIA / SOL", "created": "2026-10-07T01:44:30Z", "locked_liq_pct": 100.0, "fee_pct": null, "reserve_usd": 633807.7054, "fdv_usd": 15920694.7821439}, "top10_pct": 20.22, "top1_pct": 4.4658}, "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN": {"kind": "trend", "name": "OFFICIAL TRUMP", "symbol": "TRUMP", "address": "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN", "image": "https://coin-images.coingecko.com/coins/images/53746/large/trump.png?1737171561", "price_usd": 0.8277762276, "fdv_usd": 827775172.031083, "mcap_usd": 243256973.98296, "volume_h24_usd": 15699763.0150549, "reserve_usd": 4456922.194076094, "supply": 999998724.80307, "holders": [{"rank": 1, "address": "2RH6rUTPBJ9rUDPpuV9b8z1YL56k1tYU6Uk5ZoaEFFSK", "label": null, "pct": 70.6133, "value_usd": 584519253.63}, {"rank": 2, "address": "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM", "label": "Wallet 3", "pct": 5.7, "value_usd": 47183244.97}, {"rank": 3, "address": "8N2ssXZGJbvVLszanERuCJpLZd2nuADgpZwLkDDxwNnS", "label": null, "pct": 3.7012, "value_usd": 30637578.91}, {"rank": 4, "address": "51yZyDSnec4xnUv7XLRVYcDyV4x3wUtzrDcRaYbmQU5j", "label": null, "pct": 2.9779, "value_usd": 24650056.36}, {"rank": 5, "address": "CBEADkb8TZAXHjVE3zwad4L995GZE7rJcacJ7asebkVG", "label": null, "pct": 1.2339, "value_usd": 10214005.31}, {"rank": 6, "address": "2JEPvvG1kACwDJgacgEABnY3uiL7RLRncPW3APjNPNme", "label": null, "pct": 1.1887, "value_usd": 9839976.34}, {"rank": 7, "address": "8Mm46CsqxiyAputDUp2cXHg41HE3BfynTeMBDwzrMZQH", "label": null, "pct": 0.9914, "value_usd": 8206615.23}, {"rank": 8, "address": "3gd3dqgtJ4jWfBfLYTX67DALFetjc5iS72sCgRhCkW2u", "label": null, "pct": 0.6321, "value_usd": 5232098.09}, {"rank": 9, "address": "3B7XAQrLoEMDEGvX8569F9GRb9PcXXocJmj5wvhhei9z", "label": null, "pct": 0.5663, "value_usd": 4687888.72}, {"rank": 10, "address": "4xLpwxgYuPwPvtQjE94RLS4WZ4aD8NJYYKr2AJk99Qdg", "label": null, "pct": 0.3943, "value_usd": 3263790.9}], "holders_count": 10, "traders": [{"address": "4GQeEya6ZTwvXre4Br6ZfDyfe2WQMkcDz2QbkJZazVqS", "pnl_usd": 331745932.52654576, "avg_buy": 22.129581890080512, "avg_sell": 14.066742847321114, "buys": 22274, "sells": 50986, "buy_usd": 53456724.145829864, "sell_usd": 385202656.6723756}, {"address": "Hq8MmCBFavX2GooSCk9XFp4Whue3wmC3jaZqk1zDgSXx", "pnl_usd": 124484024.1146448, "avg_buy": 31.90870536321811, "avg_sell": 9.677236431203452, "buys": 46491, "sells": 74301, "buy_usd": 53869499.77235301, "sell_usd": 178353523.8869978}, {"address": "7rtiKSUDLBm59b1SBmD9oajcP8xE64vAGSMbAN5CXy1q", "pnl_usd": 90647241.37452878, "avg_buy": 25.48365010991488, "avg_sell": 31.793289547542617, "buys": 790641, "sells": 510364, "buy_usd": 459251891.26581264, "sell_usd": 456757318.733561}, {"address": "j1oAbxxiDUWvoHxEDhWE7THLjEkDQW2cSHYn2vttxTF", "pnl_usd": 51291733.80625745, "avg_buy": 27.278611335562438, "avg_sell": 29.0699684074451, "buys": 7921, "sells": 13506, "buy_usd": 14124443.44757159, "sell_usd": 65416177.25382904}, {"address": "7rhxnLV8C77o6d8oz26AgK8x8m5ePsdeRawjqvojbjnQ", "pnl_usd": 48389233.95824915, "avg_buy": 12.731023927719706, "avg_sell": 11.877654600057179, "buys": 36523, "sells": 80111, "buy_usd": 261271568.5463843, "sell_usd": 309660802.5046335}], "pool": {"pool": "3C5YE97HADPDxZehYq9Cis8AXr9aNyrUsczKzE1nDbW9", "name": "TRUMP / USDC", "created": "2025-01-18T06:53:58Z", "locked_liq_pct": null, "fee_pct": null, "reserve_usd": 3687335.058, "fdv_usd": 824653536.003002}, "top10_pct": 88.0, "top1_pct": 70.6133}, "Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk": {"kind": "trend", "name": "USELESS COIN", "symbol": "USELESS", "address": "Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk", "image": "https://coin-images.coingecko.com/coins/images/55684/large/coingeckoupdate.png?1755203747", "price_usd": 0.0917286443, "fdv_usd": 91644028.9454254, "mcap_usd": 91723173.7892202, "volume_h24_usd": 3243093.24928788, "reserve_usd": 2277436.399325041, "supply": 999077547.090176, "holders": [{"rank": 1, "address": "GSAEQH3xBxuwUAboU938yoRZbRkpxsvZjBw3aLT2bnDR", "label": null, "pct": 8.497, "value_usd": 7786953.41}, {"rank": 2, "address": "6LY1JzAFVZsP2a2xKrtU6znQMQ5h4i7tocWdgrkZzkzF", "label": null, "pct": 7.3832, "value_usd": 6766286.23}, {"rank": 3, "address": "CLNEVwuSAiGsvPtE74yLhda4beNfd8qfZXVKkUcAJZDL", "label": null, "pct": 4.7083, "value_usd": 4314883.56}, {"rank": 4, "address": "FZaypZv8wh557QZpiwk42VAw6qqe1HuvMZW3No89wK4g", "label": null, "pct": 3.4945, "value_usd": 3202502.58}, {"rank": 5, "address": "23Vhb1YVH5CGeGLDGukdJ8sNoKYWky3MeZ9uAg9UGevy", "label": null, "pct": 2.8137, "value_usd": 2578611.11}, {"rank": 6, "address": "8hyWeHJ2CTmdENPuBKJxipef7Tcn8adA4EJbZ1buV43S", "label": null, "pct": 2.6346, "value_usd": 2414427.98}, {"rank": 7, "address": "GtuXszFPWQoXyWeJcfjZrv1fCiUEummuLeejhC3eqXt3", "label": null, "pct": 2.4609, "value_usd": 2255295.72}, {"rank": 8, "address": "EFE3j1pcSP1paUzA86zW7989ZjsFP2J7ginyUqo4ewqR", "label": null, "pct": 2.4583, "value_usd": 2252880.29}, {"rank": 9, "address": "FixDET3jRBMjT9M69Wim8iRpMQiJHkSSfD7wivStuuph", "label": null, "pct": 1.9613, "value_usd": 1797450.09}, {"rank": 10, "address": "E2RvJg2myWpKcbkhBuF81gfhYr6KvmNcDbSmr5qnatYy", "label": null, "pct": 1.7457, "value_usd": 1599873.04}], "holders_count": 10, "traders": [{"address": "4GQeEya6ZTwvXre4Br6ZfDyfe2WQMkcDz2QbkJZazVqS", "pnl_usd": 43752290.52785492, "avg_buy": 0.1965066520010254, "avg_sell": 0.17039019560046798, "buys": 15872, "sells": 70413, "buy_usd": 10027918.026826736, "sell_usd": 53780208.55468166}, {"address": "8StkTM9BXnsWwWcbihCL8pUn9xBePvjQfXHqTkNjuyGD", "pnl_usd": 13173424.419287773, "avg_buy": 0.15272144970826285, "avg_sell": 0.11885035623873735, "buys": 16019, "sells": 42349, "buy_usd": 4088023.430893524, "sell_usd": 17261447.850181296}, {"address": "9nXDunV8eNvYSVys7JSBkm2hz9Q79Q3EYeko19srVeMC", "pnl_usd": 7936132.9446498845, "avg_buy": 0.19046283761871557, "avg_sell": 0.1706011856047571, "buys": 8345, "sells": 32306, "buy_usd": 613576.0391824315, "sell_usd": 8549708.983832316}, {"address": "GCvHhEUYQwTJ8jyf8Lc4bv8jBXyZU4LMMsZCobwEPzvM", "pnl_usd": 7193327.275809293, "avg_buy": 0.08633914451073843, "avg_sell": 0.07540439576413259, "buys": 14228, "sells": 16051, "buy_usd": 5521383.419614816, "sell_usd": 12714710.695424108}, {"address": "MfDuWeqSHEqTFVYZ7LoexgAK9dxk7cy4DFJWjWMGVWa", "pnl_usd": 7012774.110614864, "avg_buy": 0.1492191514518437, "avg_sell": 0.15333947595959035, "buys": 668181, "sells": 686941, "buy_usd": 263668331.29990432, "sell_usd": 260983110.70473158}], "pool": {"pool": "Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp", "name": "USELESS / SOL", "created": "2026-05-01T00:03:14Z", "locked_liq_pct": 98.4299999999778, "fee_pct": null, "reserve_usd": 2647058.4294, "fdv_usd": 91644028.9451513}, "top10_pct": 38.16, "top1_pct": 8.497}, "E9HWfv2kDC9p99K6UF6MbrrtuXFhDHRQBtV8QuHypump": {"kind": "new", "name": "SORANA", "symbol": "SORANA", "address": "E9HWfv2kDC9p99K6UF6MbrrtuXFhDHRQBtV8QuHypump", "image": "https://assets.geckoterminal.com/01vlxfoixfyhq4yovt5lxxaf4uq3", "price_usd": 3.187760491e-06, "fdv_usd": null, "mcap_usd": null, "volume_h24_usd": null, "reserve_usd": null, "supply": 0.0, "holders": [], "holders_count": 0, "traders": [], "pool": {"pool": "9m1gYB3qkbwmLXJ5rb88fSQXdPAgLbjbg2g7m4sZbsXp", "name": "SORANA / SOL", "created": "2026-12-02T04:12:06Z", "locked_liq_pct": null, "fee_pct": null, "reserve_usd": 1957.6248, "fdv_usd": null}, "top10_pct": null, "top1_pct": null}, "5Ltn63xVvbQS3jNuj2fEanyTCyiqaSjwmgcSuL1hoHXr": {"kind": "new", "name": "Warren Currency", "symbol": "Warren", "address": "5Ltn63xVvbQS3jNuj2fEanyTCyiqaSjwmgcSuL1hoHXr", "image": null, "price_usd": 2.982862309e-05, "fdv_usd": null, "mcap_usd": null, "volume_h24_usd": 1082.6624751696, "reserve_usd": 28499.60755575634, "supply": 0.0, "holders": [], "holders_count": 0, "traders": [{"address": "D6GHpUfvjMEvNb32x8DEfAxQCc5mtKNhPgdQQAjVXFzR", "pnl_usd": 0.3020976077864849, "avg_buy": 2.9129048999888093e-05, "avg_sell": 3.872905308720514e-05, "buys": 3, "sells": 2, "buy_usd": 0.9166471118056387, "sell_usd": 1.2187447195921237}, {"address": "FERt7fr9GFj9u2xUUwCNBmSqsvTyTs44m4nccLrG8fH6", "pnl_usd": 0.0023899645275203716, "avg_buy": 2.9175073155733927e-05, "avg_sell": 2.9742232834832097e-05, "buys": 3, "sells": 3, "buy_usd": 0.12294137347860794, "sell_usd": 0.1253313380061283}, {"address": "8UvVRzpUcWXgD7McxCWvnUKY1BULyAUafAvscFqrzCkZ", "pnl_usd": 0.0, "avg_buy": 2.8856742328233984e-05, "avg_sell": 0.0, "buys": 2, "sells": 0, "buy_usd": 214.8809701367346, "sell_usd": 0.0}, {"address": "JAmXCrsrgHA95qeqHwypka3EfuubBTM3PefQNaj3Cn5L", "pnl_usd": 0.0, "avg_buy": 2.9708812821561673e-05, "avg_sell": 0.0, "buys": 1, "sells": 0, "buy_usd": 0.72245982626598, "sell_usd": 0.0}, {"address": "DXRCk2daM1mkUaaKz1T1GpphAQ17Q4fQcsz7zb2ZdmMY", "pnl_usd": 0.0, "avg_buy": 2.7914731182498927e-05, "avg_sell": 0.0, "buys": 1, "sells": 0, "buy_usd": 0.5096390794034338, "sell_usd": 0.0}], "pool": {"pool": "Gq2oMdyBEpZXok51C9PdkodyNB9zdPU8nRRScZVzCKo4", "name": "Warren / SOL", "created": "2026-12-02T04:12:00Z", "locked_liq_pct": null, "fee_pct": null, "reserve_usd": 3741.5394, "fdv_usd": null}, "top10_pct": null, "top1_pct": null}, "So11111111111111111111111111111111111111112": {"kind": "ref", "name": "Wrapped SOL", "symbol": "SOL", "address": "So11111111111111111111111111111111111111112", "image": "https://coin-images.coingecko.com/coins/images/21629/large/solana.jpg?1696520989", "price_usd": 72.4585146749, "fdv_usd": 1009216122.55506, "mcap_usd": 1009771866.27056, "volume_h24_usd": 2152034956.62121, "reserve_usd": 16104030322.048058, "supply": 13928192.2501827, "holders": [{"rank": 1, "address": "5Q544fKrFoe6tsEbD7S8EmxGTJYAKtTVhAW5Q5pge4j1", "label": "LP", "pct": 30.1658, "value_usd": 304437791.21}, {"rank": 2, "address": "AVzP2GeRmqGphJsMxWoqjpUifPpCret7LqWhD8NWQK49", "label": null, "pct": 8.3723, "value_usd": 84494162.74}, {"rank": 3, "address": "7s1da8DduuBFqGra5bJBjpnvL5E9mGzCuMk1Qkh4or2Z", "label": null, "pct": 4.9673, "value_usd": 50131068.16}, {"rank": 4, "address": "GpMZbSM2GgvTKHJirzeGfMFoaZ8UR2X7F4v8vHTvxFbL", "label": null, "pct": 3.63, "value_usd": 36634501.83}, {"rank": 5, "address": "GugU1tP7doLeTw9hQP51xRJyS8Da1fWxuiy2rVrnMD2m", "label": null, "pct": 3.3073, "value_usd": 33378269.75}, {"rank": 6, "address": "9DrvZvyWh1HuAoZxvYWMvkf2XCzryCpGgHqrMjyDWpmo", "label": null, "pct": 2.6681, "value_usd": 26926425.75}, {"rank": 7, "address": "HLnpSz9h2S4hiLQ43rnSD9XkcUThA7B8hQMKmDaiTLcC", "label": null, "pct": 2.0381, "value_usd": 20568671.34}, {"rank": 8, "address": "8qbsG9r3iHAVe5bJWaLqfhEYV3PZi3zqyJBdcgKTndTe", "label": null, "pct": 1.9749, "value_usd": 19930988.16}, {"rank": 9, "address": "FERjPVNEa7Udq8CEv68h6tPL46Tq7ieE49HrE2wea3XT", "label": null, "pct": 1.7754, "value_usd": 17917740.03}, {"rank": 10, "address": "Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE", "label": "LP", "pct": 1.5018, "value_usd": 15156903.73}], "holders_count": 10, "traders": [], "pool": null, "top10_pct": 60.4, "top1_pct": 30.1658}, "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v": {"kind": "ref", "name": "USD Coin", "symbol": "USDC", "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "image": "https://coin-images.coingecko.com/coins/images/6319/large/USDC.png?1769615602", "price_usd": 0.9977466284, "fdv_usd": 8403862768.17012, "mcap_usd": 68671980013.4076, "volume_h24_usd": 580170878.408821, "reserve_usd": 313975257.22785735, "supply": 8422842562.32202, "holders": [{"rank": 1, "address": "7VHUFJHWu2CuExkJcJrzhQPJ2oygupTWkL2A2For4BmE", "label": null, "pct": 22.316, "value_usd": 1875403269.41}, {"rank": 2, "address": "H8BgJgae6qhMtf7BM2JtddywSQt11WdxHHxkGLNX5hss", "label": null, "pct": 3.7724, "value_usd": 317023592.19}, {"rank": 3, "address": "4Dg89gRmz8rUrTRiBP6XzfWJWtEuAxEYAWXn64AE3xvi", "label": null, "pct": 3.6048, "value_usd": 302944261.61}, {"rank": 4, "address": "E1bQJ8eMMn3zmeSewW3HQ8zmJr7KR75JonbwAtWx2bux", "label": null, "pct": 1.8286, "value_usd": 153677106.25}, {"rank": 5, "address": "DBD8hAwLDRQkTsu6EqviaYNGKPnsAMmQonxf7AH8ZcFY", "label": null, "pct": 1.7808, "value_usd": 149655890.54}, {"rank": 6, "address": "8Vkgsarud8mSc1gkzayGA7XhNQfq4wDJRxTWDgq8RaJD", "label": null, "pct": 1.1914, "value_usd": 100121622.03}, {"rank": 7, "address": "8DfHuYFv7VQ6wgcGtVDN2vtFn5ezF52hHNtPWYcqm8hU", "label": null, "pct": 1.1813, "value_usd": 99276595.83}, {"rank": 8, "address": "AVzP2GeRmqGphJsMxWoqjpUifPpCret7LqWhD8NWQK49", "label": null, "pct": 1.1129, "value_usd": 93529752.13}, {"rank": 9, "address": "3csuXZKah5rgpb8RiwX9XfjrMxcp3u1K9mBdCwL51spj", "label": null, "pct": 0.9872, "value_usd": 82960407.05}, {"rank": 10, "address": "7s1da8DduuBFqGra5bJBjpnvL5E9mGzCuMk1Qkh4or2Z", "label": null, "pct": 0.9064, "value_usd": 76171076.45}], "holders_count": 10, "traders": [], "pool": null, "top10_pct": 38.68, "top1_pct": 22.316}}};

const I18N = {
  en: {
    tagline: "AI agent that vets newly-listed Solana tokens before you ape in.",
    mode_snapshot: "SNAPSHOT DEMO",
    mode_live: "LIVE",
    snapshot_note: "Snapshot data captured {t} from the CoinGecko API. Paste a free API key for live data.",
    run_scan: "Run agent scan",
    scanning: "Agent scanning…",
    scan_done: "Scan complete.",
    agent_log: "Agent log",
    verdicts: "Verdict board",
    new_pools: "New pools (last 48h)",
    lookup: "Investigate any token",
    lookup_ph: "Paste a Solana token mint address…",
    lookup_btn: "Investigate",
    watchlist: "Watchlist",
    watch_empty: "No watched tokens yet. Star a token to watch it.",
    key_title: "CoinGecko API key",
    key_hint: "Live mode needs your own free key. It stays in this browser only and is never sent anywhere except api.coingecko.com / pro-api.coingecko.com.",
    key_ph: "Paste your CoinGecko API key…",
    key_save: "Save key & go live",
    key_clear: "Remove key",
    key_saved: "Key saved in this browser. Live mode on.",
    key_get: "Get a free Demo key",
    key_need: "Live mode needs an API key first.",
    key_bad: "Key rejected by the CoinGecko API (401/403). Check the key or get a free Demo key.",
    score: "Score",
    verdict_safe: "SAFE",
    verdict_caution: "CAUTION",
    verdict_risk: "HIGH RISK",
    verdict_nodata: "NOT ENOUGH DATA",
    reasons: "Why this score",
    holders: "Top 10 holders",
    traders: "Top traders (realized PnL)",
    pool: "Pool",
    locked: "liquidity locked",
    price: "Price",
    fdv: "FDV",
    reserve: "Reserve",
    vol24: "Volume 24h",
    age: "Pool age",
    dex: "DEX",
    copy_report: "Copy report",
    copied: "Report copied.",
    rescan: "Re-scan",
    star: "Watch",
    unstar: "Unwatch",
    stats_title: "Scan results at a glance",
    stat_scanned: "pools scanned",
    stat_risk: "high risk",
    stat_safe: "safe",
    case_title: "Real case from the scan",
    faq_title: "FAQ",
    faq1_q: "What is TailGuard?",
    faq1_a: "TailGuard is an AI agent that vets newly-listed Solana tokens before you ape in. It reads live CoinGecko onchain data and gives every token a transparent 0-100 safety score with the reasons behind it.",
    faq2_q: "Is TailGuard free?",
    faq2_a: "Yes. The demo runs on snapshot data with no account. For live data, paste your own free CoinGecko Demo API key — it stays in your browser only.",
    faq3_q: "How do I check if a Solana token is safe?",
    faq3_a: "Paste the token mint address into Investigate any token. TailGuard checks holder concentration, liquidity lock, pool age, reserve size, trading activity, and top trader PnL, then scores the risk. A good score is not a guarantee.",
    faq4_q: "What does the score mean?",
    faq4_a: "Scores run 0-100. Higher is safer: SAFE, CAUTION, HIGH RISK, or NOT ENOUGH DATA when a token is too new to verify. Every verdict lists exactly why it got that score.",
    faq5_q: "Where does the data come from?",
    faq5_a: "CoinGecko API onchain data for Solana: new pools, trending pools, holders, traders, and liquidity. No wallet connection is needed and TailGuard never holds your funds.",
    faq6_q: "How do I get a CoinGecko API key?",
    faq6_a: "Create a free Demo key on the CoinGecko API pricing page, then paste it in the CoinGecko API key panel below to switch from snapshot to live mode.",
    foot_product: "Product", foot_build: "Build", foot_how: "How it works", foot_live: "Go live",
    disclaimer: "Not financial advice. Scores are rule-based heuristics from public onchain data, not an audit. Data by CoinGecko API.",
    calls: "API calls this session",
    r_holder_top10: "Top 10 holders own {v}% of supply",
    r_holder_top1: "Largest holder owns {v}% of supply",
    r_no_holder_data: "Holder data not available yet",
    r_lock_unknown: "Liquidity lock status unknown",
    r_lock_low: "Only {v}% of liquidity is locked",
    r_lock_mid: "{v}% of liquidity is locked",
    r_reserve_unknown: "Reserve size unknown",
    r_reserve_tiny: "Reserve is only ${v}",
    r_reserve_low: "Reserve is only ${v}",
    r_reserve_mid: "Reserve is only ${v}",
    r_reserve_small: "Reserve is only ${v}",
    r_age_minutes: "Pool is minutes old",
    r_age_hours: "Pool is less than a day old",
    r_vol_zero: "No trades in the last 24h",
    r_vol_tiny: "Almost no trading volume in 24h",
    r_sell_pressure: "Sells outweigh buys {v} to 1 in 24h",
    r_sell_lean: "More sells than buys in 24h",
    r_dump: "Price fell {v}% in 24h",
    r_pump: "Price up {v}% in 24h — parabolic, profit-taking risk",
    r_trader_pnl: "A top trader already extracted ${v} in realized profit",
    r_trader_pnl_big: "A top trader extracted ${v} in realized profit",
    r_established: "Established asset: holder concentration weighed less",
    r_no_data: "Too new to verify — no holder or trader data yet",
    log_start: "Starting scan of Solana new pools…",
    log_found: "Found {v} new pools in the last 48h.",
    log_trend: "Also checking {v} trending pools.",
    log_inv: "Investigating {v}…",
    log_holders: "{v}: top 10 holders {h}%, pool locked {l}%.",
    log_holders_nodata: "{v}: no holder data yet — too new.",
    log_verdict: "Verdict {v}: {s}/100 — {r}.",
    log_live: "Live mode: fetching fresh data from the CoinGecko API…",
    log_snap: "Snapshot mode: using data captured {t}.",
    log_lookup: "Investigating {v}…",
    log_lookup_fail: "Could not fetch {v}: {e}.",
    log_done: "Scan done. {s} safe, {c} caution, {r} high risk, {n} not enough data.",
    err_fetch: "Network error. Check your connection and try again.",
    err_nokey_live: "This action needs live mode. Save an API key first.",
  },
  id: {
    tagline: "Agen AI yang memeriksa token Solana yang baru listing sebelum kamu masuk.",
    mode_snapshot: "DEMO SNAPSHOT",
    mode_live: "LIVE",
    snapshot_note: "Data snapshot diambil {t} dari CoinGecko API. Tempel API key gratis untuk data live.",
    run_scan: "Jalankan scan agen",
    scanning: "Agen lagi scan…",
    scan_done: "Scan selesai.",
    agent_log: "Log agen",
    verdicts: "Papan verdict",
    new_pools: "Pool baru (48 jam terakhir)",
    lookup: "Periksa token apa pun",
    lookup_ph: "Tempel alamat mint token Solana…",
    lookup_btn: "Periksa",
    watchlist: "Watchlist",
    watch_empty: "Belum ada token yang dipantau. Bintangi token untuk memantaunya.",
    key_title: "API key CoinGecko",
    key_hint: "Mode live butuh key gratis milikmu sendiri. Key cuma tersimpan di browser ini dan tidak dikirim ke mana pun kecuali api.coingecko.com / pro-api.coingecko.com.",
    key_ph: "Tempel API key CoinGecko…",
    key_save: "Simpan key & mode live",
    key_clear: "Hapus key",
    key_saved: "Key tersimpan di browser ini. Mode live aktif.",
    key_get: "Dapatkan Demo key gratis",
    key_need: "Mode live butuh API key dulu.",
    key_bad: "Key ditolak CoinGecko API (401/403). Cek key-nya atau ambil Demo key gratis.",
    score: "Skor",
    verdict_safe: "AMAN",
    verdict_caution: "HATI-HATI",
    verdict_risk: "RISIKO TINGGI",
    verdict_nodata: "DATA KURANG",
    reasons: "Kenapa skor ini",
    holders: "10 holder teratas",
    traders: "Trader teratas (PnL terealisasi)",
    pool: "Pool",
    locked: "likuiditas terkunci",
    price: "Harga",
    fdv: "FDV",
    reserve: "Reserve",
    vol24: "Volume 24 jam",
    age: "Umur pool",
    dex: "DEX",
    copy_report: "Salin laporan",
    copied: "Laporan disalin.",
    rescan: "Scan ulang",
    star: "Pantau",
    unstar: "Batal pantau",
    stats_title: "Hasil scan sekilas",
    stat_scanned: "pool discan",
    stat_risk: "berisiko tinggi",
    stat_safe: "aman",
    case_title: "Kasus nyata dari scan",
    faq_title: "FAQ",
    faq1_q: "Apa itu TailGuard?",
    faq1_a: "TailGuard adalah agen AI yang memeriksa token Solana yang baru listing sebelum kamu masuk. Dia membaca data onchain CoinGecko dan memberi tiap token skor keamanan 0-100 yang transparan lengkap dengan alasannya.",
    faq2_q: "Apakah TailGuard gratis?",
    faq2_a: "Ya. Demo-nya jalan pakai data snapshot tanpa akun. Buat data live, tempel API key Demo CoinGecko gratis milikmu sendiri — key-nya cuma tersimpan di browser kamu.",
    faq3_q: "Gimana cara cek token Solana aman atau tidak?",
    faq3_a: "Tempel alamat mint token ke Periksa token apa pun. TailGuard cek konsentrasi holder, kunci likuiditas, umur pool, ukuran reserve, aktivitas trading, dan PnL trader teratas, lalu menilai risikonya. Skor bagus bukan jaminan.",
    faq4_q: "Skornya artinya apa?",
    faq4_a: "Skor 0-100. Makin tinggi makin aman: AMAN, HATI-HATI, RISIKO TINGGI, atau DATA KURANG kalau tokennya terlalu baru. Tiap verdict mencantumkan persis kenapa skornya segitu.",
    faq5_q: "Datanya dari mana?",
    faq5_a: "Data onchain CoinGecko API untuk Solana: pool baru, pool trending, holder, trader, dan likuiditas. Tidak perlu connect wallet dan TailGuard tidak pernah memegang dana kamu.",
    faq6_q: "Gimana cara dapat API key CoinGecko?",
    faq6_a: "Buat Demo key gratis di halaman harga CoinGecko API, lalu tempel di panel API key CoinGecko di bawah buat pindah dari snapshot ke mode live.",
    foot_product: "Produk", foot_build: "Build", foot_how: "Cara kerja", foot_live: "Mode live",
    disclaimer: "Bukan saran finansial. Skor adalah heuristik berbasis aturan dari data onchain publik, bukan audit. Data by CoinGecko API.",
    calls: "Panggilan API sesi ini",
    r_holder_top10: "10 holder teratas pegang {v}% suplai",
    r_holder_top1: "Holder terbesar pegang {v}% suplai",
    r_no_holder_data: "Data holder belum tersedia",
    r_lock_unknown: "Status kunci likuiditas tidak diketahui",
    r_lock_low: "Cuma {v}% likuiditas yang terkunci",
    r_lock_mid: "{v}% likuiditas terkunci",
    r_reserve_unknown: "Ukuran reserve tidak diketahui",
    r_reserve_tiny: "Reserve cuma ${v}",
    r_reserve_low: "Reserve cuma ${v}",
    r_reserve_mid: "Reserve cuma ${v}",
    r_reserve_small: "Reserve cuma ${v}",
    r_age_minutes: "Pool baru berumur menit",
    r_age_hours: "Pool berumur kurang dari sehari",
    r_vol_zero: "Tidak ada trade 24 jam terakhir",
    r_vol_tiny: "Volume trading 24 jam hampir nol",
    r_sell_pressure: "Jual lebih banyak dari beli {v} banding 1 dalam 24 jam",
    r_sell_lean: "Jual lebih banyak dari beli dalam 24 jam",
    r_dump: "Harga turun {v}% dalam 24 jam",
    r_pump: "Harga naik {v}% dalam 24 jam — parabolik, rawan ambil untung",
    r_trader_pnl: "Trader teratas sudah menarik untung terealisasi ${v}",
    r_trader_pnl_big: "Trader teratas menarik untung terealisasi ${v}",
    r_established: "Aset mapan: konsentrasi holder ditimbang lebih ringan",
    r_no_data: "Terlalu baru untuk diverifikasi — belum ada data holder/trader",
    log_start: "Mulai scan pool baru Solana…",
    log_found: "Ketemu {v} pool baru dalam 48 jam terakhir.",
    log_trend: "Sekalian cek {v} pool trending.",
    log_inv: "Memeriksa {v}…",
    log_holders: "{v}: 10 holder teratas {h}%, pool terkunci {l}%.",
    log_holders_nodata: "{v}: belum ada data holder — terlalu baru.",
    log_verdict: "Verdict {v}: {s}/100 — {r}.",
    log_live: "Mode live: mengambil data segar dari CoinGecko API…",
    log_snap: "Mode snapshot: memakai data tangkapan {t}.",
    log_lookup: "Memeriksa {v}…",
    log_lookup_fail: "Gagal mengambil {v}: {e}.",
    log_done: "Scan selesai. {s} aman, {c} hati-hati, {r} risiko tinggi, {n} data kurang.",
    err_fetch: "Error jaringan. Cek koneksi lalu coba lagi.",
    err_nokey_live: "Aksi ini butuh mode live. Simpan API key dulu.",
  }
};

const state = {
  lang: localStorage.getItem("tailguard-lang") || "en",
  mode: "snapshot",
  key: localStorage.getItem("tailguard-key") || "",
  snapshot: SNAPSHOT,
  results: [],
  watchlist: new Set(JSON.parse(localStorage.getItem("tailguard-watch") || "[]")),
  calls: 0,
  scanning: false,
  host: null,
};

function t(key, vars) {
  let s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  if (vars) for (const k of Object.keys(vars)) s = s.replaceAll("{" + k + "}", String(vars[k]));
  return s;
}
function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function fmtUSD(x) {
  if (x == null || isNaN(x)) return "—";
  const abs = Math.abs(x);
  if (abs >= 1e9) return "$" + (x / 1e9).toFixed(2) + "B";
  if (abs >= 1e6) return "$" + (x / 1e6).toFixed(2) + "M";
  if (abs >= 1e3) return "$" + (x / 1e3).toFixed(1) + "K";
  if (abs >= 1) return "$" + x.toFixed(2);
  return "$" + x.toFixed(4);
}
function fmtNum(x, d) {
  if (x == null || isNaN(x)) return "—";
  return Number(x).toLocaleString("en-US", { maximumFractionDigits: d == null ? 2 : d });
}
function fmtAge(iso) {
  if (!iso) return "—";
  const ms = Date.now() - new Date(iso).getTime();
  if (isNaN(ms) || ms < 0) return "—";
  const h = ms / 3600000;
  if (h < 1) return Math.max(1, Math.round(ms / 60000)) + "m";
  if (h < 24) return h.toFixed(1) + "h";
  return (h / 24).toFixed(1) + "d";
}
function ageHours(iso) {
  if (!iso) return null;
  const ms = Date.now() - new Date(iso).getTime();
  return isNaN(ms) ? null : ms / 3600000;
}
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ---------- Scoring engine (transparent, rule-based) ---------- */
function scoreToken(tok) {
  let score = 100;
  const reasons = [];
  const established = (tok.mcap_usd || 0) > 100000000;
  const top10 = tok.top10_pct;
  if (top10 == null) {
    score -= 15; reasons.push({ k: "r_no_holder_data", d: -15 });
  } else {
    let pen = top10 > 70 ? 40 : top10 > 50 ? 30 : top10 > 35 ? 20 : top10 > 25 ? 10 : 0;
    if (pen && established) {
      pen = Math.round(pen / 2);
      reasons.push({ k: "r_established", d: 0 });
    }
    if (pen) { score -= pen; reasons.push({ k: "r_holder_top10", d: -pen, v: top10 }); }
  }
  const top1 = tok.top1_pct;
  if (top1 != null && top1 > 50) { score -= 15; reasons.push({ k: "r_holder_top1", d: -15, v: top1 }); }
  else if (top1 != null && top1 > 25) { score -= 8; reasons.push({ k: "r_holder_top1", d: -8, v: top1 }); }
  const lock = tok.pool ? tok.pool.locked_liq_pct : null;
  if (lock == null) { score -= 5; reasons.push({ k: "r_lock_unknown", d: -5 }); }
  else if (lock < 50) { score -= 20; reasons.push({ k: "r_lock_low", d: -20, v: lock }); }
  else if (lock < 90) { score -= 10; reasons.push({ k: "r_lock_mid", d: -10, v: lock }); }
  const res = tok.reserve_usd;
  if (res == null) { score -= 5; reasons.push({ k: "r_reserve_unknown", d: -5 }); }
  else if (res < 1000) { score -= 20; reasons.push({ k: "r_reserve_tiny", d: -20, v: fmtNum(res, 0) }); }
  else if (res < 5000) { score -= 15; reasons.push({ k: "r_reserve_low", d: -15, v: fmtNum(res, 0) }); }
  else if (res < 25000) { score -= 8; reasons.push({ k: "r_reserve_mid", d: -8, v: fmtNum(res, 0) }); }
  else if (res < 100000) { score -= 3; reasons.push({ k: "r_reserve_small", d: -3, v: fmtNum(res, 0) }); }
  const ageH = tok.poolAgeH;
  if (ageH != null && ageH < 1) { score -= 10; reasons.push({ k: "r_age_minutes", d: -10 }); }
  else if (ageH != null && ageH < 24) { score -= 5; reasons.push({ k: "r_age_hours", d: -5 }); }
  const vol = tok.volume_h24_usd;
  if (vol == null || vol === 0) { score -= 10; reasons.push({ k: "r_vol_zero", d: -10 }); }
  else if (vol < 100) { score -= 5; reasons.push({ k: "r_vol_tiny", d: -5 }); }
  const tx = tok.txH24;
  if (tx && tx.buys != null && tx.sells != null && tx.buys > 0) {
    const ratio = tx.sells / tx.buys;
    if (ratio >= 2) { score -= 15; reasons.push({ k: "r_sell_pressure", d: -15, v: ratio.toFixed(1) }); }
    else if (ratio > 1) { score -= 5; reasons.push({ k: "r_sell_lean", d: -5 }); }
  }
  const chg24 = tok.chg_h24;
  if (chg24 != null && chg24 <= -50) { score -= 10; reasons.push({ k: "r_dump", d: -10, v: chg24 }); }
  else if (chg24 != null && chg24 >= 500) { score -= 5; reasons.push({ k: "r_pump", d: -5, v: chg24 }); }
  let bigPnl = 0;
  for (const tr of (tok.traders || [])) {
    if (tr.pnl_usd != null && (tr.sell_usd || 0) > (tr.buy_usd || 0)) bigPnl = Math.max(bigPnl, tr.pnl_usd);
  }
  if (bigPnl >= 500000) { score -= 10; reasons.push({ k: "r_trader_pnl_big", d: -10, v: fmtNum(bigPnl, 0) }); }
  else if (bigPnl >= 100000) { score -= 10; reasons.push({ k: "r_trader_pnl", d: -10, v: fmtNum(bigPnl, 0) }); }
  score = Math.max(0, Math.min(100, score));
  const noData = (tok.holders_count === 0 && (tok.traders || []).length === 0 && (ageH == null || ageH < 24));
  let verdict;
  if (noData) { verdict = "nodata"; reasons.unshift({ k: "r_no_data", d: 0 }); }
  else if (score >= 70) verdict = "safe";
  else if (score >= 45) verdict = "caution";
  else verdict = "risk";
  // A token with no holder data at all can never be called SAFE: without
  // knowing who holds the supply, the best honest verdict is CAUTION.
  if (verdict === "safe" && top10 == null) verdict = "caution";
  return { score, verdict, reasons };
}

function scorePool(pool) {
  let score = 100;
  const reasons = [];
  const res = pool.reserve_usd;
  if (res == null) { score -= 10; reasons.push({ k: "r_reserve_unknown", d: -10 }); }
  else if (res < 1000) { score -= 20; reasons.push({ k: "r_reserve_tiny", d: -20, v: fmtNum(res, 0) }); }
  else if (res < 5000) { score -= 15; reasons.push({ k: "r_reserve_low", d: -15, v: fmtNum(res, 0) }); }
  else if (res < 25000) { score -= 8; reasons.push({ k: "r_reserve_mid", d: -8, v: fmtNum(res, 0) }); }
  const ageH = ageHours(pool.created);
  if (ageH != null && ageH < 1) { score -= 10; reasons.push({ k: "r_age_minutes", d: -10 }); }
  else if (ageH != null && ageH < 24) { score -= 5; reasons.push({ k: "r_age_hours", d: -5 }); }
  const vol = (pool.vol || {}).h24;
  if (vol == null || vol === 0) { score -= 10; reasons.push({ k: "r_vol_zero", d: -10 }); }
  const tx = (pool.tx || {}).h24;
  if (tx && tx.buys > 0) {
    const ratio = tx.sells / tx.buys;
    if (ratio >= 2) { score -= 15; reasons.push({ k: "r_sell_pressure", d: -15, v: ratio.toFixed(1) }); }
    else if (ratio > 1) { score -= 5; reasons.push({ k: "r_sell_lean", d: -5 }); }
  }
  score = Math.max(0, Math.min(100, score));
  const verdict = score >= 70 ? "safe" : score >= 45 ? "caution" : "risk";
  return { score, verdict, reasons };
}

/* ---------- Data layer ---------- */
const HOSTS = [
  { base: "https://pro-api.coingecko.com/api/v3", header: "x-cg-pro-api-key" },
  { base: "https://api.coingecko.com/api/v3", header: "x-cg-demo-api-key" },
];
let lastCallAt = 0;

async function apiGet(path) {
  if (!state.key) throw new Error("nokey");
  const now = Date.now();
  const wait = Math.max(0, 400 - (now - lastCallAt));
  if (wait) await sleep(wait);
  let lastErr = null;
  for (const h of HOSTS) {
    try {
      const res = await fetch(h.base + path, { headers: { [h.header]: state.key, "Accept": "application/json" } });
      lastCallAt = Date.now();
      state.calls++;
      updateCalls();
      if (res.status === 401 || res.status === 403) { lastErr = new Error("badkey"); continue; }
      if (!res.ok) { lastErr = new Error("HTTP " + res.status); continue; }
      state.host = h.base;
      return await res.json();
    } catch (e) {
      lastErr = e;
      continue;
    }
  }
  throw lastErr || new Error("fetch failed");
}

function snapshotToken(mint) {
  const s = state.snapshot.tokens[mint];
  if (!s) return null;
  const pool = s.pool;
  return {
    address: mint, name: s.name, symbol: s.symbol, image: s.image,
    price_usd: s.price_usd, fdv_usd: s.fdv_usd, mcap_usd: s.mcap_usd,
    volume_h24_usd: s.volume_h24_usd,
    reserve_usd: s.reserve_usd != null ? s.reserve_usd : (s.pool ? s.pool.reserve_usd : null),
    holders_count: s.holders_count, holders: s.holders, traders: s.traders,
    top10_pct: s.holders_count ? s.top10_pct : null, top1_pct: s.top1_pct,
    pool: pool ? { locked_liq_pct: pool.locked_liq_pct } : null,
    poolAgeH: pool ? ageHours(pool.created) : null,
    poolCreated: pool ? pool.created : null,
    chg_h24: null, txH24: null, kind: s.kind,
  };
}

function liveTokenFromApi(mint, detail, holders, traders, poolDetail) {
  const a = (detail && detail.data && detail.data.attributes) || {};
  const hArr = holders && holders.data && holders.data.attributes ? holders.data.attributes.holders || [] : [];
  const trArr = traders && traders.data && traders.data.attributes ? traders.data.attributes.traders || [] : [];
  const top = (detail && detail.data && detail.data.relationships && detail.data.relationships.top_pools) || {};
  const topPoolId = top.data && top.data[0] ? top.data[0].id.replace("solana_", "") : null;
  const pa = poolDetail && poolDetail.data ? poolDetail.data.attributes : null;
  const holdersTop = hArr.slice(0, 10).map(x => ({
    rank: x.rank, address: x.address, label: x.label,
    pct: x.percentage == null ? null : parseFloat(x.percentage),
    value_usd: x.value == null ? null : parseFloat(x.value),
  }));
  const top10 = holdersTop.reduce((s, x) => s + (x.pct || 0), 0);
  return {
    address: mint, name: a.name || mint.slice(0, 8), symbol: a.symbol || "?",
    image: a.image_url || null,
    price_usd: a.price_usd == null ? null : parseFloat(a.price_usd),
    fdv_usd: a.fdv_usd == null ? null : parseFloat(a.fdv_usd),
    mcap_usd: a.market_cap_usd == null ? null : parseFloat(a.market_cap_usd),
    volume_h24_usd: a.volume_usd ? parseFloat(a.volume_usd.h24) : null,
    reserve_usd: a.total_reserve_in_usd == null ? null : parseFloat(a.total_reserve_in_usd),
    holders_count: holdersTop.length, holders: holdersTop,
    top10_pct: holdersTop.length ? Math.round(top10 * 100) / 100 : null,
    top1_pct: holdersTop.length ? holdersTop[0].pct : null,
    traders: trArr.slice(0, 5).map(x => ({
      address: x.address, pnl_usd: x.realized_pnl_usd == null ? null : parseFloat(x.realized_pnl_usd),
      avg_buy: x.average_buy_price_usd == null ? null : parseFloat(x.average_buy_price_usd),
      avg_sell: x.average_sell_price_usd == null ? null : parseFloat(x.average_sell_price_usd),
      buys: x.total_buy_count, sells: x.total_sell_count,
      buy_usd: x.total_buy_usd == null ? null : parseFloat(x.total_buy_usd),
      sell_usd: x.total_sell_usd == null ? null : parseFloat(x.total_sell_usd),
    })),
    pool: pa ? { locked_liq_pct: pa.locked_liquidity_percentage == null ? null : parseFloat(pa.locked_liquidity_percentage) } : null,
    poolAgeH: pa ? ageHours(pa.pool_created_at) : null,
    poolCreated: pa ? pa.pool_created_at : null,
    chg_h24: pa && pa.price_change_percentage ? parseFloat(pa.price_change_percentage.h24) : null,
    txH24: pa && pa.transactions ? pa.transactions.h24 : null,
    poolId: topPoolId, kind: "live",
  };
}

async function investigateLive(mint) {
  const detail = await apiGet("/onchain/networks/solana/tokens/" + mint);
  let holders = null, traders = null, poolDetail = null;
  try { holders = await apiGet("/onchain/networks/solana/tokens/" + mint + "/top_holders"); } catch (e) { /* holders may be empty */ }
  try { traders = await apiGet("/onchain/networks/solana/tokens/" + mint + "/top_traders"); } catch (e) { /* 404 for non-meme tokens */ }
  const top = detail && detail.data && detail.data.relationships && detail.data.relationships.top_pools;
  const topPoolId = top && top.data && top.data[0] ? top.data[0].id.replace("solana_", "") : null;
  if (topPoolId) {
    try { poolDetail = await apiGet("/onchain/networks/solana/pools/" + topPoolId); } catch (e) { /* pool detail optional */ }
  }
  return liveTokenFromApi(mint, detail, holders, traders, poolDetail);
}

/* ---------- Agent log ---------- */
function logLine(text, cls) {
  const log = $("agent-log");
  const div = document.createElement("div");
  div.className = "log-line" + (cls ? " " + cls : "");
  const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  div.innerHTML = '<span class="log-time">' + time + '</span> ' + esc(text);
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

/* ---------- Agent scan ---------- */
async function runScan() {
  if (state.scanning) return;
  state.scanning = true;
  const btn = $("run-scan");
  btn.disabled = true;
  btn.textContent = t("scanning");
  $("agent-log").innerHTML = "";
  state.results = [];
  try {
    if (state.mode === "live") {
      logLine(t("log_live"));
      logLine(t("log_start"));
      const np = await apiGet("/onchain/networks/solana/new_pools?page=1");
      const pools = (np.data || []).slice(0, 5);
      logLine(t("log_found", { v: pools.length }));
      const tp = await apiGet("/onchain/networks/solana/trending_pools?page=1");
      const trending = (tp.data || []).slice(0, 3);
      logLine(t("log_trend", { v: trending.length }));
      const seen = new Set();
      for (const p of [...pools, ...trending]) {
        const mint = p.relationships.base_token.data.id.replace("solana_", "");
        if (seen.has(mint)) continue;
        seen.add(mint);
        const name = (p.attributes.name || "?").split(" / ")[0];
        logLine(t("log_inv", { v: name }));
        try {
          const tok = await investigateLive(mint);
          tok.poolAgeH = tok.poolAgeH != null ? tok.poolAgeH : ageHours(p.attributes.pool_created_at);
          if (tok.chg_h24 == null && p.attributes.price_change_percentage) tok.chg_h24 = parseFloat(p.attributes.price_change_percentage.h24);
          if (!tok.txH24 && p.attributes.transactions) tok.txH24 = p.attributes.transactions.h24;
          if (tok.reserve_usd == null) tok.reserve_usd = p.attributes.reserve_in_usd == null ? null : parseFloat(p.attributes.reserve_in_usd);
          finishToken(tok);
        } catch (e) {
          logLine(t("log_lookup_fail", { v: name, e: e.message }), "log-err");
        }
        await sleep(150);
      }
    } else {
      logLine(t("log_snap", { t: state.snapshot.captured_at }));
      logLine(t("log_start"));
      const snap = state.snapshot;
      logLine(t("log_found", { v: snap.new_pools.length }));
      logLine(t("log_trend", { v: snap.trending_pools.length }));
      const order = [];
      const seen = new Set();
      for (const p of snap.trending_pools.slice(0, 3)) {
        if (snap.tokens[p.base_token] && !seen.has(p.base_token)) { seen.add(p.base_token); order.push(p.base_token); }
      }
      for (const p of snap.new_pools.slice(0, 3)) {
        if (snap.tokens[p.base_token] && !seen.has(p.base_token)) { seen.add(p.base_token); order.push(p.base_token); }
      }
      for (const mint of order) {
        const tok = snapshotToken(mint);
        if (!tok) continue;
        logLine(t("log_inv", { v: tok.symbol }));
        await sleep(350);
        const pool = snap.trending_pools.find(p => p.base_token === mint) || snap.new_pools.find(p => p.base_token === mint);
        if (pool) {
          tok.chg_h24 = pool.chg ? pool.chg.h24 : null;
          tok.txH24 = pool.tx ? pool.tx.h24 : null;
          if (tok.reserve_usd == null) tok.reserve_usd = pool.reserve_usd;
          if (tok.poolAgeH == null) tok.poolAgeH = ageHours(pool.created);
        }
        finishToken(tok);
      }
    }
    const counts = { safe: 0, caution: 0, risk: 0, nodata: 0 };
    for (const r of state.results) counts[r.verdict] = (counts[r.verdict] || 0) + 1;
    logLine(t("log_done", { s: counts.safe, c: counts.caution, r: counts.risk, n: counts.nodata }), "log-done");
    renderBoard();
  } catch (e) {
    logLine((e.message === "badkey" ? t("key_bad") : t("err_fetch") + " (" + e.message + ")"), "log-err");
    if (e.message === "badkey") setMode("snapshot");
  } finally {
    state.scanning = false;
    btn.disabled = false;
    btn.textContent = t("run_scan");
  }
}

function finishToken(tok) {
  const res = scoreToken(tok);
  tok.score = res.score;
  tok.verdict = res.verdict;
  tok.reasons = res.reasons;
  state.results.push(tok);
  if (tok.top10_pct != null) logLine(t("log_holders", { v: tok.symbol, h: tok.top10_pct, l: tok.pool && tok.pool.locked_liq_pct != null ? tok.pool.locked_liq_pct : "?" }));
  else logLine(t("log_holders_nodata", { v: tok.symbol }));
  logLine(t("log_verdict", { v: tok.symbol, s: tok.verdict === "nodata" ? "—" : tok.score, r: t("verdict_" + tok.verdict) }), "log-" + tok.verdict);
}

/* ---------- Rendering ---------- */
const VERDICT_CLASS = { safe: "v-safe", caution: "v-caution", risk: "v-risk", nodata: "v-nodata" };

function verdictBadge(v) {
  return '<span class="badge ' + VERDICT_CLASS[v] + '">' + esc(t("verdict_" + v)) + '</span>';
}

function tokenCard(tok, opts) {
  opts = opts || {};
  const watched = state.watchlist.has(tok.address);
  const reasons = (tok.reasons || []).map(r => {
    const txt = t(r.k, { v: r.v });
    const delta = r.d ? '<span class="delta">' + (r.d > 0 ? "+" : "") + r.d + '</span>' : "";
    return '<li>' + esc(txt) + " " + delta + "</li>";
  }).join("");
  const holders = (tok.holders || []).slice(0, 5).map(h =>
    '<tr><td>#' + (h.rank || "?") + '</td><td class="mono">' + esc((h.address || "").slice(0, 6)) + "…" + esc((h.address || "").slice(-4)) +
    (h.label ? ' <span class="tag">' + esc(h.label) + "</span>" : "") + "</td><td>" + (h.pct == null ? "—" : h.pct + "%") +
    "</td><td>" + fmtUSD(h.value_usd) + "</td></tr>").join("");
  const traders = (tok.traders || []).slice(0, 3).map(tr =>
    '<tr><td class="mono">' + esc((tr.address || "").slice(0, 6)) + "…" + esc((tr.address || "").slice(-4)) +
    '</td><td class="' + ((tr.pnl_usd || 0) >= 0 ? "pos" : "neg") + '">' + fmtUSD(tr.pnl_usd) +
    "</td><td>" + fmtNum(tr.buys, 0) + " / " + fmtNum(tr.sells, 0) + "</td></tr>").join("");
  const solscan = "https://solscan.io/token/" + tok.address;
  const gecko = "https://www.geckoterminal.com/solana/pools/" + (tok.poolId || "");
  return '<article class="card" data-mint="' + esc(tok.address) + '">' +
    '<header><div class="tok-id">' + (tok.image ? '<img class="tok-img" src="' + esc(tok.image) + '" alt="" loading="lazy">' : "") +
    '<div><div class="tok-name">' + esc(tok.symbol) + ' <span class="muted">' + esc(tok.name || "") + '</span></div>' +
    '<div class="mono muted small">' + esc(tok.address.slice(0, 8)) + "…" + esc(tok.address.slice(-6)) + "</div></div></div>" +
    '<div class="score-box"><div class="score-num">' + (tok.verdict === "nodata" ? "—" : tok.score) + '</div><div class="score-lbl">' + esc(t("score")) + "</div>" + verdictBadge(tok.verdict) + "</div></header>" +
    '<div class="stats"><span><b>' + esc(t("price")) + '</b> ' + fmtUSD(tok.price_usd) + "</span>" +
    "<span><b>" + esc(t("fdv")) + "</b> " + fmtUSD(tok.fdv_usd) + "</span>" +
    "<span><b>" + esc(t("reserve")) + "</b> " + fmtUSD(tok.reserve_usd) + "</span>" +
    "<span><b>" + esc(t("vol24")) + "</b> " + fmtUSD(tok.volume_h24_usd) + "</span>" +
    "<span><b>" + esc(t("age")) + "</b> " + fmtAge(tok.poolCreated) + "</span>" +
    "<span><b>" + esc(t("locked")) + "</b> " + (tok.pool && tok.pool.locked_liq_pct != null ? tok.pool.locked_liq_pct + "%" : "—") + "</span></div>" +
    '<details open><summary>' + esc(t("reasons")) + "</summary><ul class=\"reasons\">" + reasons + "</ul></details>" +
    (holders ? '<details><summary>' + esc(t("holders")) + " (" + (tok.holders_count || tok.holders.length) + ")</summary>" +
      '<table class="mini"><thead><tr><th>#</th><th>Wallet</th><th>%</th><th>Value</th></tr></thead><tbody>' + holders + "</tbody></table></details>" : "") +
    (traders ? '<details><summary>' + esc(t("traders")) + "</summary>" +
      '<table class="mini"><thead><tr><th>Wallet</th><th>PnL</th><th>Buys/Sells</th></tr></thead><tbody>' + traders + "</tbody></table></details>" : "") +
    '<footer><a href="' + solscan + '" target="_blank" rel="noopener">Solscan</a>' +
    (tok.poolId ? ' · <a href="' + gecko + '" target="_blank" rel="noopener">GeckoTerminal</a>' : "") +
    ' · <button class="link-btn" data-copy="' + esc(tok.address) + '">' + esc(t("copy_report")) + "</button>" +
    ' · <button class="link-btn" data-watch="' + esc(tok.address) + '">' + esc(watched ? t("unstar") : t("star")) + "</button></footer>" +
    "</article>";
}

function renderBoard() {
  const board = $("verdict-board");
  if (!state.results.length) {
    board.innerHTML = '<p class="muted">' + esc(t("scan_done")) + "</p>";
    return;
  }
  const order = { risk: 0, nodata: 1, caution: 2, safe: 3 };
  const sorted = [...state.results].sort((a, b) => (order[a.verdict] - order[b.verdict]) || ((a.score || 0) - (b.score || 0)));
  board.innerHTML = sorted.map(tok => tokenCard(tok)).join("");
  renderWatchlist();
}

function renderPools() {
  const snap = state.snapshot;
  const rows = snap.new_pools.slice(0, 10).map(p => {
    const s = scorePool(p);
    return "<tr><td><b>" + esc(p.name) + '</b><div class="muted small mono">' + esc(p.pool.slice(0, 8)) + "…</div></td>" +
      "<td>" + esc(p.dex || "—") + "</td><td>" + fmtAge(p.created) + "</td><td>" + fmtUSD(p.reserve_usd) + "</td>" +
      "<td>" + fmtUSD((p.vol || {}).h24) + "</td><td>" + (p.chg && p.chg.h24 != null ? (p.chg.h24 >= 0 ? "+" : "") + p.chg.h24.toFixed(1) + "%" : "—") + "</td>" +
      '<td><span class="badge ' + VERDICT_CLASS[s.verdict] + '">' + s.score + "</span></td></tr>";
  }).join("");
  $("new-pools-body").innerHTML = rows;
}

function renderWatchlist() {
  const el = $("watchlist");
  const items = [...state.watchlist].map(mint => {
    const tok = state.results.find(r => r.address === mint) || snapshotToken(mint);
    if (!tok) return null;
    const label = tok.score != null ? (tok.verdict === "nodata" ? "—" : tok.score + "/100") : "—";
    return '<div class="watch-item"><span><b>' + esc(tok.symbol) + "</b> " + esc(t("score")) + " " + label + " " + verdictBadge(tok.verdict || "nodata") +
      '</span><button class="link-btn" data-watch="' + esc(mint) + '">' + esc(t("unstar")) + "</button></div>";
  }).filter(Boolean).join("");
  el.innerHTML = items || '<p class="muted">' + esc(t("watch_empty")) + "</p>";
}

function updateCalls() { $("api-calls").textContent = state.calls; }

function applyLang() {
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $("lang-toggle").textContent = state.lang === "en" ? "ID" : "EN";
  $("mode-badge").textContent = t(state.mode === "live" ? "mode_live" : "mode_snapshot");
  $("mode-badge").className = "mode-badge " + (state.mode === "live" ? "live" : "snapshot");
  $("snapshot-note").textContent = state.mode === "live"
    ? t("key_saved")
    : t("snapshot_note", { t: new Date(state.snapshot.captured_at).toLocaleString(state.lang === "id" ? "id-ID" : "en-GB") });
  $("run-scan").textContent = t("run_scan");
  renderPools();
  renderWatchlist();
  renderStats();
  if (state.results.length) renderBoard();
}

function setMode(mode) {
  state.mode = mode;
  applyLang();
}

function buildReport(tok) {
  const lines = [
    "TailGuard report — " + tok.symbol + " (" + tok.name + ")",
    "Mint: " + tok.address,
    "Score: " + (tok.verdict === "nodata" ? "—" : tok.score + "/100") + " — " + t("verdict_" + tok.verdict),
    "Price: " + fmtUSD(tok.price_usd) + " | FDV: " + fmtUSD(tok.fdv_usd) + " | Reserve: " + fmtUSD(tok.reserve_usd),
    "Top 10 holders: " + (tok.top10_pct == null ? "n/a" : tok.top10_pct + "%") +
    " | Liquidity locked: " + (tok.pool && tok.pool.locked_liq_pct != null ? tok.pool.locked_liq_pct + "%" : "unknown"),
    "",
    "Reasons:",
  ];
  for (const r of (tok.reasons || [])) lines.push("- " + t(r.k, { v: r.v }) + (r.d ? " (" + r.d + ")" : ""));
  lines.push("", "Data by CoinGecko API. Not financial advice.");
  return lines.join("\n");
}

/* ---------- Events ---------- */
function bind() {
  $("run-scan").addEventListener("click", runScan);
  $("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "id" : "en";
    localStorage.setItem("tailguard-lang", state.lang);
    applyLang();
  });
  $("save-key").addEventListener("click", async () => {
    const v = $("api-key").value.trim();
    if (!v) { alert(t("key_need")); return; }
    state.key = v;
    localStorage.setItem("tailguard-key", v);
    $("api-key").value = "";
    try {
      await apiGet("/ping");
      setMode("live");
      logLine(t("key_saved"), "log-done");
    } catch (e) {
      state.key = "";
      localStorage.removeItem("tailguard-key");
      alert(t("key_bad"));
    }
  });
  $("clear-key").addEventListener("click", () => {
    state.key = "";
    localStorage.removeItem("tailguard-key");
    setMode("snapshot");
  });
  $("lookup-btn").addEventListener("click", async () => {
    const mint = $("lookup-input").value.trim();
    if (!mint) return;
    const box = $("lookup-result");
    box.innerHTML = '<p class="muted">' + esc(t("log_lookup", { v: mint.slice(0, 12) + "…" })) + "</p>";
    try {
      let tok;
      if (state.mode === "live") tok = await investigateLive(mint);
      else {
        tok = snapshotToken(mint);
        if (!tok) { box.innerHTML = '<p class="muted">' + esc(t("err_nokey_live")) + "</p>"; return; }
      }
      const res = scoreToken(tok);
      tok.score = res.score; tok.verdict = res.verdict; tok.reasons = res.reasons;
      box.innerHTML = tokenCard(tok);
    } catch (e) {
      box.innerHTML = '<p class="muted">' + esc(t("log_lookup_fail", { v: mint.slice(0, 12) + "…", e: e.message })) + "</p>";
    }
  });
  document.addEventListener("click", async (ev) => {
    const copyBtn = ev.target.closest("[data-copy]");
    if (copyBtn) {
      const tok = state.results.find(r => r.address === copyBtn.dataset.copy)
        || snapshotToken(copyBtn.dataset.copy);
      if (tok) {
        if (tok.score == null) { const res = scoreToken(tok); tok.score = res.score; tok.verdict = res.verdict; tok.reasons = res.reasons; }
        try { await navigator.clipboard.writeText(buildReport(tok)); copyBtn.textContent = t("copied"); setTimeout(() => { copyBtn.textContent = t("copy_report"); }, 1500); } catch (e) { /* clipboard unavailable */ }
      }
      return;
    }
    const watchBtn = ev.target.closest("[data-watch]");
    if (watchBtn) {
      const mint = watchBtn.dataset.watch;
      if (state.watchlist.has(mint)) state.watchlist.delete(mint); else state.watchlist.add(mint);
      localStorage.setItem("tailguard-watch", JSON.stringify([...state.watchlist]));
      renderWatchlist();
      if (state.results.length) renderBoard();
    }
  });
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  bind();
  if (state.key) setMode("live"); else setMode("snapshot");
  applyLang();
  renderPools();
  renderWatchlist();
  updateCalls();
});

/* ---------- Stats panel (from snapshot pools) ---------- */
function renderStats() {
  const pools = (SNAPSHOT.new_pools || []).concat(SNAPSHOT.trending_pools || []);
  if (!pools.length) return;
  let risk = 0, safe = 0, worst = null;
  for (const pool of pools) {
    const r = scorePool(pool);
    if (r.verdict === "risk") risk++;
    if (r.verdict === "safe") safe++;
    if (!worst || r.score < worst.score) worst = { pool, score: r.score, reasons: r.reasons };
  }
  const row = document.getElementById("stats-row");
  if (row) row.innerHTML =
    '<div class="stat"><b>' + pools.length + '</b><span>' + esc(t("stat_scanned")) + '</span></div>' +
    '<div class="stat"><b class="bad">' + risk + '</b><span>' + esc(t("stat_risk")) + '</span></div>' +
    '<div class="stat"><b class="good">' + safe + '</b><span>' + esc(t("stat_safe")) + '</span></div>';
  const cs = document.getElementById("case-study");
  if (cs && worst) {
    const why = worst.reasons.slice(0, 3).map(r => esc(t(r.k, { v: r.v }))).join(" · ");
    cs.innerHTML = '<h3>' + esc(t("case_title")) + ' <span class="badge badge-risk">' +
      esc(t("score")) + ' ' + worst.score + '/100 — ' + esc(t("verdict_risk")) + '</span></h3>' +
      '<p class="muted"><b>' + esc(worst.pool.name || "") + '</b> — ' + why + '.</p>';
  }
}
