@echo off
set IMAGE=ghcr.io/gnolang/gno/gnokey:v1.8.1
set HOME_DIR=%~dp0..\..\.gno-home
if not exist "%HOME_DIR%" mkdir "%HOME_DIR%"
docker run --rm -v "%HOME_DIR%:/root" -v "%CD%:/work" -w /work -e GNOKEY_PASSWORD %IMAGE% %*
