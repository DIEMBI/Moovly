import React, { useState, useEffect } from 'react';
import { Alert, Button, Space, Typography } from 'antd';
import { CrownOutlined, RocketOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import api from '../config/api';
import { isAdmin } from '../utils/auth';

const { Text } = Typography;

const UpgradeBanner = ({ onUpgradeClick }) => {
  const [features, setFeatures] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeatures();
    
    // Écouter les événements de vidéo regardée pour rafraîchir le compteur
    const handleVideoWatched = () => {
      console.log('🎥 Événement videoWatched reçu, rafraîchissement du compteur...');
      // Attendre un peu pour que le backend ait enregistré la vue
      setTimeout(() => {
        console.log('🔄 Rafraîchissement des fonctionnalités...');
        fetchFeatures();
      }, 800);
    };
    
    window.addEventListener('videoWatched', handleVideoWatched);
    
    // Rafraîchissement périodique pour s'assurer que le compteur est à jour
    const intervalId = setInterval(() => {
      fetchFeatures();
    }, 10000); // Rafraîchir toutes les 10 secondes
    
    return () => {
      window.removeEventListener('videoWatched', handleVideoWatched);
      clearInterval(intervalId);
    };
  }, []);

  const fetchFeatures = async () => {
    try {
      const data = await api.get('/users/features');
      // Logs de debug (désactivés en production)
      // console.log('📊 Données reçues COMPLÈTES:', JSON.stringify(data, null, 2));
      // console.log('📊 Résumé:', {
      //   is_free: data.is_free,
      //   today_video_views: data.today_video_views,
      //   video_limit: data.video_limit,
      //   remaining: data.video_limit ? data.video_limit - (data.today_video_views || 0) : null
      // });
      setFeatures(data);
    } catch (error) {
      console.error('Erreur lors du chargement des fonctionnalités:', error);
      console.error('Détails de l\'erreur:', error.response?.data);
    }
  };

  if (!features || !features.is_free || isAdmin()) {
    return null;
  }

  const handleUpgrade = () => {
    if (onUpgradeClick) {
      onUpgradeClick();
    } else {
      // Naviguer vers la section d'abonnement dans le dashboard
      // Le Dashboard utilise un système de clés pour la navigation
      // La clé "5-1" correspond à "Abonnement utilisateur"
      if (window.location.pathname.includes('/dashboard')) {
        // Si on est déjà dans le dashboard, on peut déclencher un événement
        // ou utiliser un système de state management
        window.dispatchEvent(new CustomEvent('navigateToSubscription'));
      } else {
        // Sinon, rediriger vers le dashboard avec la section abonnement
        window.location.href = '/dashboard';
        // Attendre que le dashboard soit chargé puis naviguer
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('navigateToSubscription'));
        }, 500);
      }
    }
  };

  const remainingVideos = features.video_limit 
    ? features.video_limit - (features.today_video_views || 0)
    : null;

  return (
    <Alert
      message={
        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <Text strong>
                <CrownOutlined style={{ color: '#faad14', marginRight: 8 }} />
                Plan Gratuit Actif
              </Text>
            </div>
            <Button
              type="primary"
              icon={<RocketOutlined />}
              onClick={handleUpgrade}
              size="small"
            >
              Passer à Premium
            </Button>
          </div>
          {remainingVideos !== null && (
            <Text type="secondary" style={{ fontSize: 12 }}>
              {remainingVideos > 0 
                ? `${remainingVideos} vidéo${remainingVideos > 1 ? 's' : ''} gratuite${remainingVideos > 1 ? 's' : ''} restante${remainingVideos > 1 ? 's' : ''} aujourd'hui`
                : 'Vous avez atteint votre limite quotidienne de vidéos gratuites'
              }
            </Text>
          )}
        </Space>
      }
      description={
        <div style={{ marginTop: 8 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Fonctionnalités disponibles : {features.features?.slice(0, 3).join(', ')}...
          </Text>
        </div>
      }
      type="warning"
      showIcon
      closable
      style={{ marginBottom: 16 }}
    />
  );
};

export default UpgradeBanner;

