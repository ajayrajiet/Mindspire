# ============================================
# Mindspire - Frontend Startup Script
# ============================================
Write-Host "Starting Mindspire Frontend..." -ForegroundColor Cyan

$env:Path = "C:\Users\Dell\.gemini\antigravity\scratch\nodejs;$env:Path"
$env:CI = "false"

Set-Location "$PSScriptRoot\Frontend"

Write-Host "Node version: $(node -v)" -ForegroundColor Green
Write-Host "Frontend will open at http://localhost:3000" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop..." -ForegroundColor Gray

npm start
