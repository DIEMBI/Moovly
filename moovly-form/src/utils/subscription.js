import { getUser } from '../config/api';

/**
 * Obtenir l'abonnement actif de l'utilisateur
 */
export const getCurrentSubscription = async () => {
  try {
    const api = (await import('../config/api')).default;
    const subscription = await api.get('/current-subscription');
    return subscription;
  } catch (error) {
    return null;
  }
};

/**
 * Vérifier si l'utilisateur a un abonnement actif
 */
export const hasActiveSubscription = async () => {
  const subscription = await getCurrentSubscription();
  return subscription && subscription.status === 'Actif' && 
         new Date(subscription.end_date) >= new Date();
};

/**
 * Vérifier si l'utilisateur a un abonnement Premium
 */
export const hasPremiumSubscription = async () => {
  const subscription = await getCurrentSubscription();
  return subscription && subscription.subscription && 
         subscription.subscription.name?.toLowerCase() === 'premium' &&
         subscription.status === 'Actif' &&
         new Date(subscription.end_date) >= new Date();
};

/**
 * Vérifier si l'utilisateur a un abonnement Basic
 */
export const hasBasicSubscription = async () => {
  const subscription = await getCurrentSubscription();
  return subscription && subscription.subscription && 
         subscription.subscription.name?.toLowerCase() === 'basic' &&
         subscription.status === 'Actif' &&
         new Date(subscription.end_date) >= new Date();
};

/**
 * Vérifier si l'utilisateur a accès à une fonctionnalité spécifique
 */
export const hasFeature = async (feature) => {
  const user = getUser();
  
  // Les admins ont accès à tout
  if (user && user.role === 'admin') {
    return true;
  }

  const subscription = await getCurrentSubscription();
  
  if (!subscription || !subscription.subscription) {
    return false;
  }

  const subscriptionName = subscription.subscription.name?.toLowerCase();
  const features = subscription.subscription.features || [];

  // Convertir features en tableau si c'est une chaîne
  let featuresArray = features;
  if (typeof features === 'string') {
    try {
      featuresArray = JSON.parse(features);
    } catch {
      featuresArray = features.split(',').map(f => f.trim());
    }
  }

  // Vérifier si la fonctionnalité est dans la liste
  const featuresLower = featuresArray.map(f => f.toLowerCase());
  const featureLower = feature.toLowerCase();

  if (featuresLower.includes(featureLower)) {
    return true;
  }

  // Vérifier les fonctionnalités Premium (incluent toutes les fonctionnalités Basic)
  if (subscriptionName === 'premium') {
    const basicFeatures = [
      'accès aux vidéos de base',
      'suivi des entraînements',
      'support communautaire'
    ];
    if (basicFeatures.includes(featureLower)) {
      return true;
    }
  }

  return false;
};

/**
 * Vérifier si l'utilisateur peut accéder aux vidéos exclusives
 */
export const canAccessExclusiveVideos = async () => {
  return await hasFeature('Vidéos exclusives');
};

/**
 * Vérifier si l'utilisateur peut accéder au coaching personnalisé
 */
export const canAccessPersonalizedCoaching = async () => {
  return await hasFeature('Coaching personnalisé');
};

/**
 * Vérifier si l'utilisateur peut accéder à la nutrition avancée
 */
export const canAccessAdvancedNutrition = async () => {
  return await hasFeature('Nutrition avancée');
};

