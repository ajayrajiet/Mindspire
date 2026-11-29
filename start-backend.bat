@echo off
title Mindspire Backend
set PATH=C:\Users\Dell\.gemini\antigravity\scratch\nodejs;%PATH%
cd /d "%~dp0Backend"
echo Starting Mindspire Backend on http://localhost:4000 ...
node index.js
pause
