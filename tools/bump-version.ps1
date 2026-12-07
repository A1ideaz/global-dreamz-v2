# Run before every publish so visitors get the new site without a hard refresh.
# Stamps one new version into index.html (every ?v= on CSS, JS and images, plus the app-version meta)
# and into version.json, which open pages check to reload themselves.
#   pwsh tools/bump-version.ps1
$root = Split-Path -Parent $PSScriptRoot
$v = Get-Date -Format 'yyyyMMdd-HHmmss'
$utf8 = New-Object System.Text.UTF8Encoding $false
$f = Join-Path $root 'index.html'
$html = [IO.File]::ReadAllText($f)
$html = [regex]::Replace($html, '(assets/[^"?]+)\?v=[\w.-]+', "`${1}?v=$v")
$html = [regex]::Replace($html, '(<meta name="app-version" content=")[^"]*', "`${1}$v")
[IO.File]::WriteAllText($f, $html, $utf8)
[IO.File]::WriteAllText((Join-Path $root 'version.json'), "{`"v`":`"$v`"}`n", $utf8)
Write-Host "Site version is now $v"
