// Script de surveillance pour détecter les changements d'IP
// À exécuter en arrière-plan pour mettre à jour automatiquement le .env

const os = require('os');
const fs = require('fs');
const path = require('path');

let lastIP = null;

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        if (!iface.address.startsWith('169.254.')) {
          return iface.address;
        }
      }
    }
  }
  
  return null;
}

function updateEnvFile(ip) {
  const envPath = path.join(__dirname, '.env');
  const envContent = `HOST=0.0.0.0
PORT=3000
DANGEROUSLY_DISABLE_HOST_CHECK=true
REACT_APP_API_URL=http://${ip}:8000/api
`;

  fs.writeFileSync(envPath, envContent, 'utf8');
  console.log(`[${new Date().toLocaleTimeString()}] IP mise à jour: ${ip}`);
}

function checkIP() {
  const currentIP = getLocalIP();
  
  if (currentIP && currentIP !== lastIP) {
    if (lastIP) {
      console.log(`⚠️  Changement d'IP détecté: ${lastIP} → ${currentIP}`);
    }
    lastIP = currentIP;
    updateEnvFile(currentIP);
  }
}

// Vérifier l'IP toutes les 5 secondes
setInterval(checkIP, 5000);

// Vérifier immédiatement
checkIP();

console.log('🔍 Surveillance de l\'IP activée...');
console.log('Appuyez sur Ctrl+C pour arrêter.');

