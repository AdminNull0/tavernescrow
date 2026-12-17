# TavernEscrow — Gnome Tavern Submission

**One-liner:** On-chain guild quest board on Gno.land Onyx with real `ugnot` escrow, deadline refunds, arbiter disputes, and composable builder reputation.

## Links
- GitHub: https://github.com/AdminNull0/tavernescrow
- Realm: https://onyx.testnets.gno.land/r/g1jsam9sv0pf5lmv87p2ysaluj3g8f6fpca804lh/tavernescrow
- Console: https://tavernescrow.admin-null0.workers.dev
- Demo video: _(fill after upload)_

## What we built
Pure package `tavernkit` + realm `tavernescrow` using `gno.land/p/nt/avl/v0`, `chain/banker` escrow, and native `Render()` Markdown for gnoweb. Lifecycle: Create (funded) → Claim → SubmitProof → ApprovePayout / Refund / Dispute→Resolve. Reputation scores are stored on-chain and listed under the `reputation` render path.

## Why it fits
Idiomatic `p/` + `r/` split, live Onyx txs, `gno test` coverage, Swiss-industrial console that only reads `vm/qrender` (zero mocks). Useful beyond the jam for ecosystem bounties — retention-friendly.

## Team
Null / AdminNull0 · admin.null0@proton.me
