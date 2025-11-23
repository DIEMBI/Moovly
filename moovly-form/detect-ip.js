// Script Node.js pour détecter automatiquement l'IP locale
const os = require('os');
const fs = require('fs');
const path = require('path');

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Ignorer les interfaces non-IPv4 et les adresses internes
      if (iface.family === 'IPv4' && !iface.internal) {
        // Ignorer les adresses APIPA (169.254.x.x)
        if (!iface.address.startsWith('169.254.')) {
          return iface.address;
        }
      }
    }
  }
  
  return 'localhost';
}

function updateEnvFile(ip) {
  const envPath = path.join(__dirname, '.env');
  const envContent = `HOST=0.0.0.0
PORT=3000
DANGEROUSLY_DISABLE_HOST_CHECK=true
REACT_APP_API_URL=http://${ip}:8000/api
`;

  fs.writeFileSync(envPath, envContent, 'utf8');
  console.log(`✅ Fichier .env mis à jour avec l'IP: ${ip}`);
  console.log(`📱 Accès téléphone: http://${ip}:3000`);
}

const ip = getLocalIP();
updateEnvFile(ip);

// Exporter l'IP pour utilisation dans d'autres scripts
module.exports = { ip, getLocalIP };

