// Utilitaires pour la gestion de l'authentification et des rôles
import { getUser } from '../config/api';

/**
 * Vérifie si l'utilisateur est authentifié
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem('auth_token');
  return !!token;
};

/**
 * Vérifie si l'utilisateur est un administrateur
 */
export const isAdmin = () => {
  const user = getUser();
  return user && user.role === 'admin';
};

/**
 * Obtient le rôle de l'utilisateur actuel
 */
export const getUserRole = () => {
  const user = getUser();
  return user?.role || 'user';
};

/**
 * Obtient l'utilisateur actuel
 */
export const getCurrentUser = () => {
  return getUser();
};

