@echo off
REM Run gno toolchain via official Docker image (v1.8.1 matches Onyx).
set IMAGE=ghcr.io/gnolang/gno/gno:v1.8.1
docker run --rm -v "%CD%:/work" -w /work %IMAGE% %*
