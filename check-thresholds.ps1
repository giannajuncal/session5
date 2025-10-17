param(
  [string]$ResultsFile = ".\results\results.jtl",
  [double]$ThresholdP95 = 500,
  [double]$ThresholdErrorRate = 1.0
)

if (!(Test-Path $ResultsFile)) { Write-Error "Results not found: $ResultsFile"; exit 2 }

$lines = Get-Content $ResultsFile
if ($lines.Count -le 1) { Write-Error "No data rows in JTL."; exit 3 }

$elapsed = @()
$total = 0; $errors = 0
for ($i=1; $i -lt $lines.Count; $i++) {
  $cols = $lines[$i].Split(',')
  if ($cols.Length -lt 8) { continue }
  $ms = [double]$cols[1]
  $elapsed += $ms
  $total++
  if ($cols[7].ToLower() -ne "true") { $errors++ }
}

if ($total -eq 0) { Write-Error "No valid rows parsed from JTL."; exit 4 }

$elapsed = $elapsed | Sort-Object
$idx = [math]::Floor($elapsed.Count * 0.95); if ($idx -ge $elapsed.Count) { $idx = $elapsed.Count - 1 }
$p95 = [double]$elapsed[$idx]
$errorRate = [double](($errors / $total) * 100.0)

Write-Host ("P95: {0} ms | Error rate: {1}%" -f [math]::Round($p95,2), [math]::Round($errorRate,4))

$failed = $false
if ($p95 -gt $ThresholdP95) { Write-Host ("FAIL: P95 ({0} ms) > {1} ms" -f $p95, $ThresholdP95); $failed = $true }
if ($errorRate -gt $ThresholdErrorRate) { Write-Host ("FAIL: Error rate ({0}%) > {1}%" -f [math]::Round($errorRate,4), $ThresholdErrorRate); $failed = $true }

if ($failed) { exit 1 } else { Write-Host "PASS: All performance thresholds met."; exit 0 }
