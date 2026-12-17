#!/usr/bin/env python3
"""Rewrite PLACEHOLDER package paths to the deployer g1 address."""
from __future__ import annotations

import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1] / "gno"
MARKER = "PLACEHOLDER"


def main() -> int:
    if len(sys.argv) != 2 or not sys.argv[1].startswith("g1"):
        print("usage: set_pkg_addr.py <g1address>", file=sys.stderr)
        return 2
    addr = sys.argv[1]
    n = 0
    for path in ROOT.rglob("*"):
        if path.suffix not in {".gno", ".toml", ".md", ".json"} and path.name not in {"gnomod.toml"}:
            continue
        if not path.is_file():
            continue
        text = path.read_text(encoding="utf-8")
        if MARKER not in text:
            continue
        path.write_text(text.replace(MARKER, addr), encoding="utf-8")
        n += 1
        print(f"updated {path.relative_to(ROOT)}")
    print(f"rewrote {n} files -> {addr}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
