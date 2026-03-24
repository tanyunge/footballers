param(
  [string]$Provider,
  [string]$League,
  [switch]$All,
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$Python = Join-Path $ProjectRoot "backend\.venv\Scripts\python.exe"
$Script = Join-Path $ProjectRoot "backend\scripts\sync_football_data.py"

if (-not (Test-Path $Python)) {
  throw "Backend virtual environment is missing. Run .\setup-windows.ps1 or uv sync in backend first."
}

$ArgsList = @($Script)

if ($All) {
  $ArgsList += "--all"
} else {
  if (-not $Provider -or -not $League) {
    throw "Provide -Provider and -League, or use -All."
  }
  $ArgsList += @("--provider", $Provider, "--league", $League)
}

if ($DryRun) {
  $ArgsList += "--dry-run"
}

& $Python @ArgsList
