# Régénère VITE_DEV_TOKEN dans .env.local (le backend recrée ses utilisateurs à chaque redémarrage).
# Usage : powershell -File scripts\refresh-dev-token.ps1 [-Username alice] [-Password alice123]
param(
  [string]$Username = "alice",
  [string]$Password = "alice123",
  [string]$ApiUrl = "http://localhost:3001"
)

$body = @{ username = $Username; password = $Password } | ConvertTo-Json
$res = Invoke-RestMethod -Method Post -Uri "$ApiUrl/auth/login" -ContentType "application/json" -Body $body
$envFile = Join-Path $PSScriptRoot "..\.env.local"
Set-Content -Path $envFile -Encoding ascii -Value @(
  "VITE_API_URL=$ApiUrl",
  "VITE_DEV_TOKEN=$($res.token)"
)
Write-Output "Token de $Username écrit dans .env.local : relancez npm run dev."
