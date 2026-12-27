@echo off
setlocal
cd /d "%~dp0.."
if errorlevel 1 exit /b 1
node flagship/refresh.mjs
if errorlevel 1 pause
