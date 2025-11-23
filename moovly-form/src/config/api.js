// Configuration de l'API Backend
// Détection automatique de l'URL de l'API depuis les variables d'environnement
// Si on est sur localhost, utiliser localhost:8000, sinon utiliser l'IP locale
const getAPIBaseURL = () => {
  // Si une URL est définie dans les variables d'environnement, l'utiliser
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  
  // Détecter si on est sur localhost
  const isLocalhost = window.location.hostname === 'localhost' || 
                      window.location.hostname === '127.0.0.1';
  
  if (isLocalhost) {
    // Si on est sur localhost, utiliser localhost pour l'API aussi
    return 'http://localhost:8000/api';
  }
  
  // Sinon, utiliser l'IP locale (pour accès mobile)
  // Extraire l'IP de l'URL actuelle
  const currentHost = window.location.hostname;
  return `http://${currentHost}:8000/api`;
};

const API_BASE_URL = getAPIBaseURL();

// Fonction pour obtenir le token depuis le localStorage
const getToken = () => {
  return localStorage.getItem('auth_token');
};

// Fonction pour sauvegarder le token
export const setToken = (token) => {
  localStorage.setItem('auth_token', token);
  // Déclencher un événement pour notifier les composants du changement d'authentification
  window.dispatchEvent(new Event('auth-changed'));
};

// Fonction pour supprimer le token
export const removeToken = () => {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user');
  // Déclencher un événement pour notifier les composants du changement d'authentification
  window.dispatchEvent(new Event('auth-changed'));
};

// Fonction pour obtenir l'utilisateur depuis le localStorage
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

// Fonction pour sauvegarder l'utilisateur
export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

// Fonction pour faire des requêtes API
export const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    console.log(`🌐 Requête API: ${config.method || 'GET'} ${API_BASE_URL}${endpoint}`);
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    console.log(`📥 Réponse reçue: ${response.status} ${response.statusText}`);
    
    // Si la réponse n'est pas OK
    if (!response.ok) {
      // Si c'est une erreur 401 (non autorisé), supprimer le token
      if (response.status === 401) {
        removeToken();
        // Rediriger vers la page de connexion si on est dans le navigateur
        if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
          window.location.href = '/login';
        }
      }
      
      // Si c'est une erreur 403 (accès refusé), vérifier si c'est pour la vérification email
      if (response.status === 403) {
        // On laisse le message d'erreur être géré par le composant
        // Mais on retourne aussi les données de l'erreur pour vérification
      }
      
      // Essayer de parser l'erreur JSON
      let error;
      try {
        error = await response.json();
      } catch {
        error = { message: `Erreur ${response.status}: ${response.statusText}` };
      }
      
      // Extraire le message d'erreur de Laravel
      let errorMessage = 'Une erreur est survenue';
      
      // Priorité 1: Message direct
      if (error.message) {
        errorMessage = error.message;
      } 
      // Priorité 2: Erreur simple
      else if (error.error) {
        errorMessage = error.error;
      } 
      // Priorité 3: Erreurs de validation Laravel (422)
      else if (error.errors) {
        // Récupérer toutes les erreurs de validation
        const errorMessages = [];
        Object.keys(error.errors).forEach((field) => {
          const fieldErrors = error.errors[field];
          if (Array.isArray(fieldErrors)) {
            errorMessages.push(...fieldErrors);
          } else {
            errorMessages.push(fieldErrors);
          }
        });
        
        // Prendre la première erreur ou toutes les erreurs
        if (errorMessages.length > 0) {
          errorMessage = errorMessages.length === 1 
            ? errorMessages[0] 
            : errorMessages.join('. ');
        }
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log('✅ Données reçues:', data);
    return data;
  } catch (error) {
    console.error('❌ API Error:', error);
    console.error('Détails:', {
      message: error.message,
      endpoint: `${API_BASE_URL}${endpoint}`,
      method: config.method || 'GET',
    });
    
    // Si c'est une erreur réseau
    if (error.message === 'Failed to fetch' || error.message === 'NetworkError' || error.message.includes('fetch')) {
      const errorMsg = `Impossible de se connecter au serveur (${API_BASE_URL}). Vérifiez que le backend est démarré et accessible.`;
      console.error(errorMsg);
      throw new Error(errorMsg);
    }
    throw error;
  }
};

// Méthodes HTTP
export const api = {
  get: (endpoint, options = {}) => {
    // Convertir les params en query string pour GET
    if (options.params) {
      const queryString = new URLSearchParams(
        Object.entries(options.params).reduce((acc, [key, value]) => {
          acc[key] = String(value);
          return acc;
        }, {})
      ).toString();
      endpoint = endpoint + (endpoint.includes('?') ? '&' : '?') + queryString;
      delete options.params;
    }
    return apiRequest(endpoint, { ...options, method: 'GET' });
  },
  
  post: (endpoint, data = {}, options = {}) => apiRequest(endpoint, {
    ...options,
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  put: (endpoint, data, options = {}) => apiRequest(endpoint, {
    ...options,
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  delete: (endpoint, options = {}) => apiRequest(endpoint, { ...options, method: 'DELETE' }),
};

// Fonctions d'authentification
export const auth = {
  // Inscription
  register: async (userData) => {
    console.log('📝 Tentative d\'inscription avec:', {
      firstName: userData.firstName,
      lastName: userData.lastName,
      username: userData.username,
      email: userData.email,
    });
    
    try {
      const response = await api.post('/register', {
        firstName: userData.firstName,
        lastName: userData.lastName,
        username: userData.username,
        email: userData.email,
        password: userData.password,
        password_confirmation: userData.confirmPassword,
      });
      
      console.log('✅ Inscription réussie, réponse complète:', response);
      console.log('   requires_verification:', response?.requires_verification);
      console.log('   message:', response?.message);
      
      // Ne pas sauvegarder le token si requires_verification est true
      const requiresVerification = response?.requires_verification === true || 
                                   response?.requires_verification === 1;
      
      if (response.token && response.user && !requiresVerification) {
        console.log('💾 Sauvegarde du token (pas de vérification requise)');
        setToken(response.token);
        setUser(response.user);
      } else {
        console.log('⏸️  Token non sauvegardé (vérification requise)');
      }
      
      return response;
    } catch (error) {
      console.error('❌ Erreur lors de l\'inscription:', error);
      console.error('   Message:', error.message);
      console.error('   Stack:', error.stack);
      throw error;
    }
  },
  
  // Connexion
  login: async (username, password) => {
    const response = await api.post('/login', {
      username,
      password,
    });
    
    if (response.token && response.user) {
      setToken(response.token);
      setUser(response.user);
    }
    
    return response;
  },
  
  // Déconnexion
  logout: async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      removeToken();
    }
  },
  
  // Obtenir l'utilisateur actuel
  getCurrentUser: async () => {
    try {
      const response = await api.get('/user');
      setUser(response);
      return response;
    } catch (error) {
      removeToken();
      throw error;
    }
  },
  
  // Vérifier si l'utilisateur est connecté
  isAuthenticated: () => {
    return !!getToken();
  },

  // Obtenir l'utilisateur depuis le localStorage
  user: () => {
    return getUser();
  },

  // Sauvegarder l'utilisateur dans le localStorage
  setUser: (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
  },

  // Vérifier l'email avec le code
  verifyEmail: async (email, code) => {
    const response = await api.post('/verify-email', {
      email,
      code,
    });
    
    if (response.token && response.user) {
      setToken(response.token);
      setUser(response.user);
    }
    
    return response;
  },

  // Renvoyer le code de vérification
  resendVerificationCode: async (email) => {
    return await api.post('/resend-verification-code', { email });
  },
};

export default api;
