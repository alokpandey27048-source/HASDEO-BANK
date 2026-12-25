$ErrorActionPreference = 'Stop'
$zip = Join-Path $HOME 'Downloads\HASDEO-BANK-STABLE-FUTURE-MOTION.zip'
$extract = Join-Path $HOME 'Downloads\HASDEO-BANK-STABLE-FUTURE-MOTION'
$repoUrl = 'https://github.com/alokpandey27048-source/HASDEO-BANK.git'
$repo = Join-Path $HOME 'Downloads\HASDEO-BANK-DEPLOY-SOURCE'

if (!(Test-Path $zip)) {
  Write-Host "ZIP not found: $zip" -ForegroundColor Red
  Write-Host 'Download the ZIP from this chat and place it in Downloads first.' -ForegroundColor Yellow
  exit 1
}
foreach ($tool in @('git','mvn')) {
  if (!(Get-Command $tool -ErrorAction SilentlyContinue)) {
    Write-Host "$tool is not installed or not on PATH." -ForegroundColor Red
    exit 1
  }
}

Remove-Item $extract -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Path $extract | Out-Null
Expand-Archive -Path $zip -DestinationPath $extract -Force
$pom = Get-ChildItem $extract -Filter pom.xml -Recurse | Select-Object -First 1
if (!$pom) { throw 'pom.xml not found in the ZIP.' }
$project = $pom.Directory.FullName

Write-Host 'Building HASDEO BANK before pushing...' -ForegroundColor Cyan
Push-Location $project
try { mvn clean test package; if ($LASTEXITCODE -ne 0) { throw 'Maven build failed. Nothing was pushed.' } }
finally { Pop-Location }

if (Test-Path (Join-Path $repo '.git')) {
  Push-Location $repo
  try { git fetch origin; if ($LASTEXITCODE -ne 0) { throw 'Git fetch failed.' }; git pull --ff-only origin main; if ($LASTEXITCODE -ne 0) { throw 'Git pull failed; resolve remote changes before deploying.' } }
  finally { Pop-Location }
} else {
  Remove-Item $repo -Recurse -Force -ErrorAction SilentlyContinue
  git clone $repoUrl $repo
  if ($LASTEXITCODE -ne 0) { throw 'Git clone failed. Check GitHub sign-in and repository access.' }
}

Write-Host 'Copying project source (excluding secrets and build output)...' -ForegroundColor Cyan
robocopy $project $repo /E /XD .git target .idea /XF .env application-local.properties
if ($LASTEXITCODE -ge 8) { throw 'Source copy failed.' }

Push-Location $repo
try {
  git add -A
  git diff --cached --quiet
  if ($LASTEXITCODE -eq 0) {
    Write-Host 'No source changes to push.' -ForegroundColor Yellow
  } else {
    git commit -m 'Improve HASDEO BANK laptop stability and motion performance'
    if ($LASTEXITCODE -ne 0) { throw 'Git commit failed.' }
    git push origin main
    if ($LASTEXITCODE -ne 0) { throw 'Git push failed. Check the message above.' }
    Write-Host 'GitHub push successful.' -ForegroundColor Green
  }
} finally { Pop-Location }
Write-Host 'If Render Auto-Deploy is enabled, wait for the new deploy to finish, then test the live site.' -ForegroundColor Green
