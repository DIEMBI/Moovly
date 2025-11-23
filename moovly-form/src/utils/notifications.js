/**
 * Utilitaires pour afficher des notifications de manière cohérente dans toute l'application
 */

import { notification, message } from 'antd';
import {
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';

/**
 * Affiche une notification d'erreur visible
 */
export const showError = (title, description, duration = 6) => {
  notification.error({
    message: title || 'Erreur',
    description: description || 'Une erreur est survenue',
    icon: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />,
    duration: duration,
    placement: 'topRight',
    style: {
      backgroundColor: '#fff2f0',
      border: '1px solid #ffccc7',
    },
  });
  
  // Aussi afficher un message classique pour compatibilité
  message.error({
    content: description || title || 'Une erreur est survenue',
    duration: duration - 1,
  });
};

/**
 * Affiche une notification d'avertissement visible
 */
export const showWarning = (title, description, duration = 5) => {
  notification.warning({
    message: title || 'Avertissement',
    description: description || 'Attention',
    icon: <ExclamationCircleOutlined style={{ color: '#faad14' }} />,
    duration: duration,
    placement: 'topRight',
  });
  
  message.warning({
    content: description || title || 'Attention',
    duration: duration - 1,
  });
};

/**
 * Affiche une notification de succès visible
 */
export const showSuccess = (title, description, duration = 4) => {
  // Log pour debug
  console.log('✅ Affichage notification de succès:', { title, description, duration });
  
  // Afficher la notification pop-up (plus visible) - IMPORTANT: afficher d'abord
  const notificationKey = `success-${Date.now()}`;
  notification.success({
    key: notificationKey,
    message: title || 'Succès',
    description: description || 'Opération réussie',
    icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
    duration: duration,
    placement: 'topRight',
    style: {
      backgroundColor: '#f6ffed',
      border: '1px solid #b7eb8f',
      minWidth: '300px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    },
    onClick: () => {
      notification.close(notificationKey);
    },
  });
  
  // Aussi afficher un message classique pour compatibilité (en haut au centre)
  message.success({
    content: description || title || 'Opération réussie',
    duration: duration - 1,
    style: {
      marginTop: '20vh',
    },
  });
  
  console.log('✅ Notification de succès affichée avec succès');
};

/**
 * Affiche une notification d'information visible
 */
export const showInfo = (title, description, duration = 4) => {
  notification.info({
    message: title || 'Information',
    description: description || 'Information',
    icon: <InfoCircleOutlined style={{ color: '#1890ff' }} />,
    duration: duration,
    placement: 'topRight',
  });
  
  message.info({
    content: description || title || 'Information',
    duration: duration - 1,
  });
};

/**
 * Affiche une erreur de validation de champ
 */
export const showFieldError = (fieldName, errorMessage) => {
  showError(
    `Erreur de saisie - ${fieldName}`,
    errorMessage,
    5
  );
};

/**
 * Affiche une erreur de validation de formulaire
 */
export const showValidationError = (errors) => {
  if (typeof errors === 'string') {
    showError('Erreur de validation', errors);
    return;
  }
  
  if (Array.isArray(errors)) {
    errors.forEach((error, index) => {
      setTimeout(() => {
        showError('Erreur de validation', error, 5);
      }, index * 200); // Espacer les notifications
    });
    return;
  }
  
  if (typeof errors === 'object') {
    Object.keys(errors).forEach((field, index) => {
      const fieldErrors = Array.isArray(errors[field]) ? errors[field] : [errors[field]];
      fieldErrors.forEach((error, errorIndex) => {
        setTimeout(() => {
          showFieldError(field, error);
        }, (index * 200) + (errorIndex * 100));
      });
    });
    return;
  }
  
  showError('Erreur de validation', 'Veuillez vérifier les informations saisies');
};

/**
 * Affiche une erreur API de manière lisible
 */
export const showApiError = (error, defaultMessage = 'Une erreur est survenue') => {
  let errorMessage = defaultMessage;
  let errorTitle = 'Erreur';
  
  if (error?.message) {
    errorMessage = error.message;
  } else if (error?.response?.data?.message) {
    errorMessage = error.response.data.message;
  } else if (error?.response?.data?.error) {
    errorMessage = error.response.data.error;
  } else if (typeof error === 'string') {
    errorMessage = error;
  }
  
  // Déterminer le titre selon le type d'erreur
  if (errorMessage.includes('email') && errorMessage.includes('déjà')) {
    errorTitle = 'Email déjà utilisé';
  } else if (errorMessage.includes('username') && errorMessage.includes('déjà')) {
    errorTitle = 'Nom d\'utilisateur indisponible';
  } else if (errorMessage.includes('password') || errorMessage.includes('mot de passe')) {
    errorTitle = 'Erreur de mot de passe';
  } else if (errorMessage.includes('réseau') || errorMessage.includes('serveur') || errorMessage.includes('fetch')) {
    errorTitle = 'Erreur de connexion';
  } else if (error?.response?.status === 401) {
    errorTitle = 'Non autorisé';
    errorMessage = 'Votre session a expiré. Veuillez vous reconnecter.';
  } else if (error?.response?.status === 403) {
    errorTitle = 'Accès refusé';
  } else if (error?.response?.status === 422) {
    errorTitle = 'Erreur de validation';
    // Si c'est une erreur de validation Laravel, afficher les erreurs de champs
    if (error?.response?.data?.errors) {
      showValidationError(error.response.data.errors);
      return;
    }
  } else if (error?.response?.status === 500) {
    errorTitle = 'Erreur serveur';
    errorMessage = 'Une erreur est survenue sur le serveur. Veuillez réessayer plus tard.';
  }
  
  showError(errorTitle, errorMessage);
};

/**
 * Affiche un message de succès pour une opération
 */
export const showOperationSuccess = (operationName) => {
  showSuccess('Opération réussie', `${operationName} effectué avec succès`);
};

/**
 * Affiche un message de chargement (optionnel)
 */
export const showLoading = (messageText = 'Chargement en cours...') => {
  const hide = message.loading(messageText, 0);
  return hide;
};

