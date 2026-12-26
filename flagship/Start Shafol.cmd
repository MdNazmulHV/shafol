@echo off
setlocal
cd /d "%~dp0.."
if errorlevel 1 exit /b 1
set PORT=4173
echo Open http://127.0.0.1:4173/ in your browser.
echo For test requests, open http://127.0.0.1:4173/sign-in and approve your own matching label here.
echo Keep this window open. Use sample details only. Press Ctrl+C to stop.
node flagship/build.mjs && node flagship/server.mjs
if errorlevel 1 pause
