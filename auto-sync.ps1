<#
.SYNOPSIS
  Vallari Hastkala — Auto-Commit & Auto-Push Watcher
  Watches this folder for saved changes and automatically commits + pushes to GitHub (origin/main).
#>

$ErrorActionPreference = 'Continue'
$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $RepoRoot

$DebounceSeconds = 12
$PollSeconds = 4
$LogFile = Join-Path $RepoRoot 'auto-sync.log'

function Write-SyncLog($Message) {
    $line = "[{0}] {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Message
    Write-Host $line
    Add-Content -Path $LogFile -Value $line -ErrorAction SilentlyContinue
}

Write-Host "==================================================" -ForegroundColor Green
Write-Host " Vallari Hastkala Auto-Sync Started" -ForegroundColor Green
Write-Host " Watching: $RepoRoot" -ForegroundColor Cyan
Write-Host " Press Ctrl+C to stop." -ForegroundColor DarkGray
Write-Host "==================================================" -ForegroundColor Green
Write-SyncLog "Watcher started."

$lastSnapshot = ''
$lastChangeTime = $null

while ($true) {
    try {
        # Check current working tree changes (excluding .gitignore'd files)
        $statusLines = git status --porcelain 2>$null
        $snapshot = ($statusLines -join "`n")

        if ([string]::IsNullOrWhiteSpace($snapshot)) {
            $lastSnapshot = ''
            $lastChangeTime = $null
        } else {
            # Also check latest mtime across changed files so edits to the same file reset debounce
            $mtimes = @()
            foreach ($line in $statusLines) {
                if ($line.Length -gt 3) {
                    $relPath = $line.Substring(3).Trim('"')
                    $fullPath = Join-Path $RepoRoot $relPath
                    if (Test-Path $fullPath) {
                        $mtimes += (Get-Item $fullPath).LastWriteTimeUtc.Ticks
                    }
                }
            }
            $stateKey = "$snapshot|$($mtimes -join ',')"

            if ($stateKey -ne $lastSnapshot) {
                $lastSnapshot = $stateKey
                $lastChangeTime = Get-Date
                Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Changes detected, waiting ${DebounceSeconds}s before syncing..." -ForegroundColor Yellow
            } elseif ($null -ne $lastChangeTime -and ((Get-Date) - $lastChangeTime).TotalSeconds -ge $DebounceSeconds) {
                $timestamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
                Write-SyncLog "Committing and pushing changes..."

                $env:VALLARI_SKIP_POST_COMMIT = '1'
                git add -A
                git commit -m "Auto-update: $timestamp"
                $commitExit = $LASTEXITCODE
                Remove-Item Env:VALLARI_SKIP_POST_COMMIT -ErrorAction SilentlyContinue

                if ($commitExit -eq 0) {
                    git push origin main
                    if ($LASTEXITCODE -eq 0) {
                        Write-SyncLog "Successfully pushed to GitHub (origin/main)."
                    } else {
                        Write-SyncLog "ERROR: git push failed (exit $LASTEXITCODE). Will retry on next change or manually."
                    }
                } else {
                    Write-SyncLog "Nothing committed (exit $commitExit)."
                }

                $lastSnapshot = ''
                $lastChangeTime = $null
            }
        }
    } catch {
        Write-SyncLog "Watcher error: $($_.Exception.Message)"
    }

    Start-Sleep -Seconds $PollSeconds
}
