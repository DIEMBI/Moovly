# Script pour démarrer l'application en mode mobile
# Usage: .\start-mobile.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Configuration pour accès mobile" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Obtenir l'IP locale (méthode alternative)
$ip = $null

# Méthode 1: Utiliser ipconfig
$ipconfig = ipconfig | Select-String -Pattern "IPv4" | Select-Object -First 1
if ($ipconfig) {
    $ip = ($ipconfig -split ":")[1].Trim()
}

# Méthode 2: Si la première ne fonctionne pas, utiliser Get-NetIPConfiguration
if (-not $ip -or $ip -like "127.*" -or $ip -like "169.254.*") {
    try {
        $netConfig = Get-NetIPConfiguration | Where-Object {
            $_.IPv4Address.IPAddress -notlike "127.*" -and 
            $_.IPv4Address.IPAddress -notlike "169.254.*"
        } | Select-Object -First 1
        
        if ($netConfig) {
            $ip = $netConfig.IPv4Address.IPAddress
        }
    } catch {
        # Ignorer l'erreur
    }
}

# Méthode 3: Utiliser WMI
if (-not $ip -or $ip -like "127.*" -or $ip -like "169.254.*") {
    try {
        $adapters = Get-WmiObject Win32_NetworkAdapterConfiguration | Where-Object {
            $_.IPEnabled -eq $true -and 
            $_.IPAddress -ne $null
        }
        
        foreach ($adapter in $adapters) {
            foreach ($address in $adapter.IPAddress) {
                if ($address -match '^\d+\.\d+\.\d+\.\d+$' -and 
                    $address -notlike "127.*" -and 
                    $address -notlike "169.254.*") {
                    $ip = $address
                    break
                }
            }
            if ($ip) { break }
        }
    } catch {
        # Ignorer l'erreur
    }
}

if (-not $ip -or $ip -like "127.*" -or $ip -like "169.254.*") {
    Write-Host "Erreur: Impossible de trouver votre IP locale" -ForegroundColor Red
    Write-Host "Veuillez entrer manuellement votre adresse IP:" -ForegroundColor Yellow
    $ip = Read-Host "Adresse IP"
    
    if (-not $ip) {
        Write-Host "Aucune IP fournie. Arrêt du script." -ForegroundColor Red
        exit 1
    }
}

Write-Host "Votre IP locale est : $ip" -ForegroundColor Green
Write-Host ""
Write-Host "Accédez depuis votre téléphone à :" -ForegroundColor Yellow
Write-Host "  http://$ip:3000" -ForegroundColor White -BackgroundColor DarkBlue
Write-Host ""
Write-Host "Assurez-vous que :" -ForegroundColor Yellow
Write-Host "  1. Votre téléphone est sur le même WiFi" -ForegroundColor White
Write-Host "  2. Le backend Laravel est démarré avec: php artisan serve --host=0.0.0.0" -ForegroundColor White
Write-Host ""

# Créer le fichier .env
$envContent = @"
HOST=0.0.0.0
PORT=3000
DANGEROUSLY_DISABLE_HOST_CHECK=true
REACT_APP_API_URL=http://$ip:8000/api
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8
Write-Host "Fichier .env créé avec succès" -ForegroundColor Green
Write-Host ""

# Demander confirmation
$response = Read-Host "Voulez-vous démarrer l'application maintenant ? (O/N)"
if ($response -eq "O" -or $response -eq "o" -or $response -eq "Y" -or $response -eq "y") {
    Write-Host ""
    Write-Host "Démarrage de l'application..." -ForegroundColor Green
    Write-Host ""
    npm start
} else {
    Write-Host ""
    Write-Host "Configuration terminée. Démarrez avec: npm start" -ForegroundColor Yellow
}

