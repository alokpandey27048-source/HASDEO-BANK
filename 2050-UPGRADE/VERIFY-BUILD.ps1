$ErrorActionPreference = "Stop"
Write-Host "HASDEO BANK preflight checks" -ForegroundColor Cyan

if (-not (Get-Command java -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Java is not installed or not on PATH." -ForegroundColor Red
    exit 1
}
java -version

if (-not (Get-Command mvn -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Maven is not installed or not on PATH." -ForegroundColor Red
    exit 1
}
mvn -version

if (Get-Command node -ErrorAction SilentlyContinue) {
    node --check "src/main/resources/static/app.js"
    if ($LASTEXITCODE -ne 0) { throw "JavaScript syntax check failed." }
} else {
    Write-Host "WARNING: Node.js not found; JavaScript syntax check skipped." -ForegroundColor Yellow
}

Write-Host "Running Maven tests and package..." -ForegroundColor Cyan
mvn clean test package
if ($LASTEXITCODE -ne 0) { throw "Maven build failed. Do not deploy." }

Write-Host "Preflight passed. This does not test Render, Neon, Google Drive, or external API credentials." -ForegroundColor Green
