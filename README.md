# TavernEscrow

On-chain **guild quest & milestone bounty board** for the [Gnome Tavern Hackathon](https://dorahacks.io/hackathon/gnome-tavern) on **Gno.land Onyx** (`onyx-1`).

Patrons lock real `ugnot` into a realm, builders claim and submit proof, patrons approve payout (or refund after deadline), optional arbiters resolve disputes, and completed work awards **composable builder reputation** — all rendered natively via `Render(path)` and mirrored in a live Onyx console.

## Live

| Asset | URL |
| --- | --- |
| Realm (gnoweb) | https://onyx.testnets.gno.land/r/g1jsam9sv0pf5lmv87p2ysaluj3g8f6fpca804lh/tavernescrow/v1 |
| Reputation path | `…/tavernescrow/v1:reputation` |
| Pure package | `gno.land/p/g1jsam9sv0pf5lmv87p2ysaluj3g8f6fpca804lh/tavernkit` |
| Console | https://tavernescrow.admin-null0.workers.dev |
| On-chain proof | [`PROOF.md`](./PROOF.md) (addpkg + Create/Claim/Submit/Approve tx hashes) |

## Architecture

```text
p/.../tavernkit     pure helpers (status, IdKey, FormatUgnot)
r/.../tavernescrow  stateful realm (avl.Tree quests + reputation, banker escrow)
```

Crossing entrypoints:

- `CreateQuest(title, description, arbiter, deadlineHeight)` — requires `-send <n>ugnot`
- `ClaimQuest(id)` / `SubmitProof(id, proofURL)`
- `ApprovePayout(id)` / `RefundPatron(id)` / `Dispute(id)` / `ResolveDispute(id, payBuilder)`
- `Render(path)` — Markdown board; `reputation` subpath lists scores

## Develop (Windows)

Toolchain runs in Docker (`ghcr.io/gnolang/gno/gno:v1.8.1` / `gnokey:v1.8.1`).

```bat
cd app\gno
docker run --rm -v "%CD%:/work" -w /work ghcr.io/gnolang/gno/gno:v1.8.1 test ./...
```

Deploy (after faucet funding the `null0` key under `../.gno-home`):

```bat
REM deploy pure package first, then realm
gnokey maketx addpkg -pkgpath gno.land/p/<addr>/tavernkit -pkgdir ./p/tavernkit ...
gnokey maketx addpkg -pkgpath gno.land/r/<addr>/tavernescrow -pkgdir ./r/tavernescrow ...
```

See `scripts/deploy_onyx.sh` for the exact flags used on Onyx.

## Console

```bat
cd app\web
npm install
npm run build
python ..\..\..\..\scripts\cf_deploy.py .
```

The console reads live state only through Onyx `vm/qrender` (no mocks).

## License

MIT
