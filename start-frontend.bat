@echo off
title Mindspire Frontend
set PATH=C:\Users\Dell\.gemini\antigravity\scratch\nodejs;%PATH%
set CI=false
cd /d "%~dp0Frontend"
echo Starting Mindspire Frontend on http://localhost:3000 ...
npm start
pause
