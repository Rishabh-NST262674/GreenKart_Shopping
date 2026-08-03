$port=9323
$connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if ($connections) {
  $pid = $connections.OwningProcess
  Write-Host "Found process $pid using port $port"
  Stop-Process -Id $pid -Force
  Write-Host "Stopped process $pid"
} else {
  Write-Host "No process found using port $port"
}
