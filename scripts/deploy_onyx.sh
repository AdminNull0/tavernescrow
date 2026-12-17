#!/bin/sh
# Deploy tavernkit + tavernescrow to Onyx. Run inside a shell with gnokey + gofmt.
set -eu
ADDR="${ADDR:-g1jsam9sv0pf5lmv87p2ysaluj3g8f6fpca804lh}"
HOME_KB="${HOME_KB:-/kb}"
REMOTE="https://rpc.onyx.testnets.gno.land:443"
CHAIN="onyx-1"
KEY="null0"
ROOT="$(CDPATH= cd -- "$(dirname "$0")/../gno" && pwd)"

pass() { cat "$HOME_KB/keypass.txt"; }

echo "== balance =="
gnokey query "bank/balances/$ADDR" -home "$HOME_KB" -remote "$REMOTE"

echo "== addpkg tavernkit =="
printf '%s\n' "$(pass)" | gnokey maketx addpkg \
  -pkgpath "gno.land/p/$ADDR/tavernkit" \
  -pkgdir "$ROOT/p/tavernkit" \
  -gas-fee 100000ugnot -gas-wanted 30000000 \
  -max-deposit 50000000ugnot \
  -chainid "$CHAIN" -remote "$REMOTE" \
  -home "$HOME_KB" -insecure-password-stdin \
  -broadcast \
  "$KEY"

sleep 8

echo "== addpkg tavernescrow =="
printf '%s\n' "$(pass)" | gnokey maketx addpkg \
  -pkgpath "gno.land/r/$ADDR/tavernescrow" \
  -pkgdir "$ROOT/r/tavernescrow" \
  -gas-fee 100000ugnot -gas-wanted 50000000 \
  -max-deposit 80000000ugnot \
  -chainid "$CHAIN" -remote "$REMOTE" \
  -home "$HOME_KB" -insecure-password-stdin \
  -broadcast \
  "$KEY"

sleep 5
echo "== qrender =="
gnokey query vm/qrender \
  -data "gno.land/r/$ADDR/tavernescrow:" \
  -home "$HOME_KB" -remote "$REMOTE"
