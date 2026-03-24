Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$FrontendDir = Join-Path $RootDir "frontend"
$BackendDir = Join-Path $RootDir "backend"
$ExampleDir = Join-Path $RootDir "example\\zuqiu_wangzhan"
$FrontendEnvFile = Join-Path $FrontendDir ".env.local"
$EnvExampleFile = Join-Path $RootDir ".env.example"
$PowerShellExe = if (Get-Command pwsh -ErrorAction SilentlyContinue) { "pwsh" } else { "powershell" }

function Require-Command {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Name
    )

    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        throw "Missing required command: $Name"
    }
}

function Remove-IfExists {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Path
    )

    if (Test-Path -LiteralPath $Path) {
        Remove-Item -LiteralPath $Path -Recurse -Force
        Write-Host "Removed $Path"
    }
}

function Ensure-FrontendEnv {
    if (-not (Test-Path -LiteralPath $FrontendEnvFile) -and (Test-Path -LiteralPath $EnvExampleFile)) {
        Copy-Item -LiteralPath $EnvExampleFile -Destination $FrontendEnvFile
        Write-Host "Created $FrontendEnvFile from .env.example"
    }
}

function Repair-BackendVenvIfNeeded {
    $venvDir = Join-Path $BackendDir ".venv"
    $venvPython = Join-Path $venvDir "Scripts\\python.exe"
    $venvConfig = Join-Path $venvDir "pyvenv.cfg"

    if (-not (Test-Path -LiteralPath $venvDir)) {
        return
    }

    $shouldReset = $false

    if (-not (Test-Path -LiteralPath $venvPython)) {
        $shouldReset = $true
    }
    elseif (Test-Path -LiteralPath $venvConfig) {
        $homeLine = Get-Content -LiteralPath $venvConfig |
            Where-Object { $_ -like "home = *" } |
            Select-Object -First 1

        if ($homeLine) {
            $pythonHome = ($homeLine -replace "^home = ", "").Trim()
            if (-not (Test-Path -LiteralPath $pythonHome)) {
                $shouldReset = $true
            }
        }
    }

    if ($shouldReset) {
        Write-Host "==> Resetting broken backend virtual environment"
        Remove-Item -LiteralPath $venvDir -Recurse -Force
    }
}

function Clean-RuntimeArtifacts {
    Write-Host "==> Cleaning stale runtime artifacts"

    $pathsToRemove = @(
        (Join-Path $RootDir ".next"),
        (Join-Path $FrontendDir ".next"),
        (Join-Path $ExampleDir ".next"),
        (Join-Path $RootDir "cmd-test.log"),
        (Join-Path $RootDir "cmd-test.err.log"),
        (Join-Path $RootDir "frontend-dev.log"),
        (Join-Path $RootDir "frontend-dev.err.log"),
        (Join-Path $RootDir "frontend-start.log"),
        (Join-Path $RootDir "frontend-start.err.log"),
        (Join-Path $RootDir "port3000-trace.log")
    )

    foreach ($path in $pathsToRemove) {
        Remove-IfExists -Path $path
    }

    Get-ChildItem -Path $BackendDir -Recurse -Directory -Force -ErrorAction SilentlyContinue |
        Where-Object { $_.Name -eq "__pycache__" } |
        ForEach-Object { Remove-IfExists -Path $_.FullName }
}

Write-Host "==> Checking required tools"
Require-Command -Name "node"
Require-Command -Name "npm"
Require-Command -Name "npx"
Require-Command -Name "uv"

Ensure-FrontendEnv
Clean-RuntimeArtifacts
Repair-BackendVenvIfNeeded

Write-Host "==> Installing frontend dependencies"
Push-Location $FrontendDir
try {
    npm install
}
finally {
    Pop-Location
}

Write-Host "==> Syncing backend environment"
Push-Location $BackendDir
try {
    uv sync

    Write-Host "==> Initializing SQLite database"
    uv run python -c "from app.main import app; print(app.title)"
}
finally {
    Pop-Location
}

Write-Host ""
Write-Host "==> Starting backend in a new PowerShell window"
Start-Process $PowerShellExe -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$BackendDir'; uv run uvicorn app.main:app --reload --host 127.0.0.1 --port 8000"
)

Write-Host "==> Starting frontend in a new PowerShell window"
Start-Process $PowerShellExe -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$FrontendDir'; npx next dev -H 127.0.0.1 -p 3000"
)

Write-Host ""
Write-Host "Setup complete."
Write-Host "Frontend: http://127.0.0.1:3000"
Write-Host "Backend:  http://127.0.0.1:8000"
