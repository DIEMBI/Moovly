// Détection automatique de l'IP pour l'API
// Cette fonction détecte l'IP locale depuis l'URL actuelle

export function getLocalIP() {
  // En développement, on utilise window.location pour détecter l'IP
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    
    // Si on accède via IP (pas localhost), utiliser cette IP
    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
      return hostname;
    }
    
    // Si on est sur localhost, extraire l'IP depuis l'URL de l'API
    const apiUrl = process.env.REACT_APP_API_URL;
    if (apiUrl) {
      const match = apiUrl.match(/http:\/\/([^:]+):/);
      if (match && match[1] && match[1] !== 'localhost' && match[1] !== '127.0.0.1') {
        return match[1];
      }
    }
  }
  
  return null;
}

// Cette fonction est utilisée pour obtenir l'URL de l'API
// Elle utilise automatiquement l'IP détectée depuis le .env
export function getAPIBaseURL() {
  // L'URL de l'API est automatiquement mise à jour par detect-ip.js
  // dans le fichier .env avant le démarrage de React
  return process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
}

