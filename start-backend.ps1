# ============================================
# Mindspire - Backend Startup Script
# ============================================
Write-Host "Starting Mindspire Backend..." -ForegroundColor Cyan

$env:Path = "C:\Users\Dell\.gemini\antigravity\scratch\nodejs;$env:Path"

Set-Location "$PSScriptRoot\Backend"

Write-Host "Node version: $(node -v)" -ForegroundColor Green
Write-Host "Backend running on http://localhost:4000" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop..." -ForegroundColor Gray

node index.js
