$repoPath = Split-Path -Parent $PSScriptRoot
Set-Location $repoPath

while ($true) {
    git status --porcelain | Out-Null
    $status = git status --porcelain
    if ($status) {
        git add -A
        git commit -m "Auto-sync changes" | Out-Null
        git push origin master | Out-Null
    }
    Start-Sleep -Seconds 10
}
