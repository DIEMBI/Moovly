// Ce fichier doit être importé en premier pour supprimer les warnings d'antd
// avant que les modules ne soient chargés

// Supprimer le warning de compatibilité React d'antd
// Intercepter console.warn et console.error AVANT que les modules ne soient chargés
(function() {
  'use strict';
  
  const originalWarn = console.warn;
  const originalError = console.error;
  const originalLog = console.log;

  const shouldSuppress = (message) => {
    if (!message) return false;
    const msg = String(message).toLowerCase();
    
    // Warnings antd React compatibility
    if (
      msg.includes('antd v5 support react is 16 ~ 18') ||
      msg.includes('antd: compatible') ||
      msg.includes('see https://u.ant.design/v5-for-19') ||
      msg.includes('antd v5 support react') ||
      msg.includes('[antd: compatible]')
    ) {
      return true;
    }
    
    // Warnings Feature Policy (normaux pour les iframes YouTube)
    // Ne filtrer que si le message contient "Feature Policy" ou "nom de fonctionnalité"
    if (
      msg.includes('feature policy') ||
      msg.includes('nom de fonctionnalité non prise en charge ignoré')
    ) {
      return true;
    }
    
    return false;
  };

  const filterArgs = (...args) => {
    // Convertir tous les arguments en string pour vérification
    const fullMessage = args.map(arg => {
      if (arg === null || arg === undefined) return '';
      if (typeof arg === 'string') return arg;
      if (typeof arg === 'object') {
        try {
          // Vérifier si c'est un objet avec des propriétés spécifiques
          if (arg.message) return String(arg.message);
          if (arg.toString && typeof arg.toString === 'function') {
            return arg.toString();
          }
          return JSON.stringify(arg);
        } catch {
          return String(arg);
        }
      }
      return String(arg);
    }).join(' ');

    return shouldSuppress(fullMessage);
  };

  console.warn = function(...args) {
    if (filterArgs(...args)) {
      return; // Supprimer le warning
    }
    originalWarn.apply(console, args);
  };

  console.error = function(...args) {
    if (filterArgs(...args)) {
      return; // Supprimer le warning
    }
    originalError.apply(console, args);
  };

  console.log = function(...args) {
    if (filterArgs(...args)) {
      return; // Supprimer le warning même s'il passe par console.log
    }
    originalLog.apply(console, args);
  };
})();

