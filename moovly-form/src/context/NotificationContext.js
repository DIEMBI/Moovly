import React, { createContext, useContext, useState, useEffect } from 'react';
import api, { auth } from '../config/api';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fonction pour vérifier si l'utilisateur est authentifié
  const isAuthenticated = () => {
    return auth.isAuthenticated();
  };

  const fetchUnreadCount = async () => {
    // Ne pas faire la requête si l'utilisateur n'est pas authentifié
    if (!isAuthenticated()) {
      setUnreadCount(0);
      return;
    }

    try {
      const count = await api.get('/notifications/count');
      setUnreadCount(count.count || 0);
    } catch (error) {
      // Si erreur 401 (non authentifié), réinitialiser le compteur
      if (error.message && (error.message.includes('Unauthenticated') || error.message.includes('401'))) {
        setUnreadCount(0);
        return;
      }
      console.error('Erreur lors du chargement du nombre de notifications non lues:', error);
      // En cas d'erreur, on ne met pas à jour le compteur pour éviter de perdre l'état
    }
  };

  useEffect(() => {
    // Fonction pour vérifier et charger les notifications
    const checkAndFetch = () => {
      if (isAuthenticated()) {
        fetchUnreadCount();
      } else {
        setUnreadCount(0);
      }
    };

    // Chargement initial
    checkAndFetch();

    // Polling automatique toutes les 30 secondes
    const interval = setInterval(checkAndFetch, 30000); // 30 secondes

    // Écouter les changements de localStorage pour détecter connexion/déconnexion
    const handleStorageChange = (e) => {
      if (e.key === 'auth_token') {
        checkAndFetch();
      }
    };

    // Écouter les événements de stockage (pour les changements dans d'autres onglets)
    window.addEventListener('storage', handleStorageChange);

    // Écouter les événements personnalisés pour les changements dans le même onglet
    window.addEventListener('auth-changed', checkAndFetch);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('auth-changed', checkAndFetch);
    };
  }, []);

  const refreshUnreadCount = () => {
    if (isAuthenticated()) {
      fetchUnreadCount();
    } else {
      setUnreadCount(0);
    }
  };

  return (
    <NotificationContext.Provider value={{ unreadCount, refreshUnreadCount, loading }}>
      {children}
    </NotificationContext.Provider>
  );
};

