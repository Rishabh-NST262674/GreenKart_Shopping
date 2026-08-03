$port=9323
$connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if ($connections) {
  $processId = $connections.OwningProcess
  Write-Host "Found process $processId using port $port"
  Stop-Process -Id $processId -Force
  Write-Host "Stopped process $processId"
} else {
  Write-Host "No process found using port $port"
}
