import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Card, Row, Col, Statistic, Divider, Typography, Button, Tag, message, Spin, Space, Modal, Select
} from 'antd';
import { 
  BarChartOutlined, DollarCircleOutlined, CreditCardOutlined, TeamOutlined, StarOutlined, UserOutlined, SwapOutlined
} from '@ant-design/icons';
import api from '../config/api';
import { isAdmin } from '../utils/auth';
import { showSuccess, showError, showApiError } from '../utils/notifications';

const { Title, Text } = Typography;
const { Option } = Select;

const UserSubscription = () => {
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [availableSubscriptions, setAvailableSubscriptions] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isChangePlanModalVisible, setIsChangePlanModalVisible] = useState(false);
  const [selectedNewPlanId, setSelectedNewPlanId] = useState(null);
  const [renewing, setRenewing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    fetchCurrentSubscription();
    fetchAvailableSubscriptions();
    fetchStatistics();
    
    return () => {
      isMountedRef.current = false;
    };
  }, []);


  const fetchCurrentSubscription = async () => {
    try {
      const subscription = await api.get('/current-subscription');
      if (isMountedRef.current) {
        // Créer un nouvel objet pour forcer React à détecter le changement
        const newSubscription = subscription ? { 
          ...subscription,
          subscription: subscription.subscription ? { ...subscription.subscription } : null
        } : null;
        setCurrentSubscription(newSubscription);
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'abonnement actuel:', error);
      if (isMountedRef.current) {
        setCurrentSubscription(null);
      }
    }
  };

  const fetchAvailableSubscriptions = async () => {
    try {
      const subscriptions = await api.get('/subscriptions');
      if (isMountedRef.current) {
        // Filtrer pour ne garder que Basic et Premium actifs
        const filteredSubscriptions = subscriptions.filter(
          sub => (sub.name === 'Basic' || sub.name === 'Premium') && sub.is_active !== false
        );
        
        // Trier par prix (du moins cher au plus cher) pour que les promotions apparaissent en premier
        const sortedSubscriptions = filteredSubscriptions.sort((a, b) => {
          // Trier d'abord par nom (Basic avant Premium)
          if (a.name !== b.name) {
            return a.name === 'Basic' ? -1 : 1;
          }
          // Puis par prix (moins cher en premier)
          return (a.price || 0) - (b.price || 0);
        });
        
        setAvailableSubscriptions(sortedSubscriptions);
      }
    } catch (error) {
      if (isMountedRef.current) {
        message.error('Erreur lors du chargement des abonnements disponibles');
      }
      console.error(error);
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  };

  const fetchStatistics = async () => {
    // Seulement pour les admins
    if (!isAdmin()) {
      return;
    }
    
    try {
      const stats = await api.get('/subscriptions/statistics');
      // Log de debug (désactivé en production)
      // console.log('Statistiques reçues:', stats);
      if (isMountedRef.current) {
        setStatistics(stats);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
      if (isMountedRef.current) {
        message.error('Erreur lors du chargement des statistiques');
      }
    }
  };


  const handleSubscribe = async (subscriptionId) => {
    try {
      const response = await api.post('/subscribe', { subscription_id: subscriptionId });
      
      if (isMountedRef.current) {
        // Trouver le nom de l'abonnement pour le message
        const subscription = availableSubscriptions.find(sub => sub.id === subscriptionId);
        const subscriptionName = subscription?.name || 'Abonnement';
        
        // Afficher une notification de succès visible
        showSuccess(
          'Abonnement accepté !',
          `Votre abonnement ${subscriptionName} a été activé avec succès. La page va se rafraîchir automatiquement.`
        );
        
        // Rafraîchir les données immédiatement
        await fetchCurrentSubscription();
        await fetchAvailableSubscriptions();
        if (isAdmin()) {
          await fetchStatistics();
        }
        
        // Recharger la page automatiquement après 2 secondes
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    } catch (error) {
      console.error('❌ Erreur lors de l\'abonnement:', error);
      if (isMountedRef.current) {
        showApiError(error, 'Erreur lors de l\'abonnement. Veuillez réessayer.');
      }
    }
  };

  const handleRenew = async (subscriptionId) => {
    if (!subscriptionId) {
      showError('Erreur', 'ID d\'abonnement manquant');
      return;
    }

    // Empêcher les clics multiples
    if (renewing) {
      return;
    }

    setRenewing(true);

    try {
      const response = await api.post(`/subscriptions/${subscriptionId}/renew`, {});
      
      if (isMountedRef.current) {
        // Utiliser directement les données de la réponse pour mettre à jour immédiatement
        if (response && response.subscription) {
          const updatedSubscription = {
            ...response.subscription,
            subscription: response.subscription.subscription ? { ...response.subscription.subscription } : null
          };
          
          // Mettre à jour immédiatement avec un nouvel objet
          setCurrentSubscription(updatedSubscription);
          // Forcer un re-render en incrémentant la clé de rafraîchissement
          setRefreshKey(prev => prev + 1);
          
          // Afficher une notification de succès visible
          showSuccess(
            'Abonnement renouvelé !',
            'Votre abonnement a été renouvelé avec succès. La page va se rafraîchir automatiquement.',
            3
          );
          
          // Rafraîchir depuis l'API après un court délai pour garantir la cohérence
          setTimeout(async () => {
            if (isMountedRef.current) {
              await fetchCurrentSubscription();
              await fetchAvailableSubscriptions();
              if (isAdmin()) {
                await fetchStatistics();
              }
            }
          }, 500);
          
          // Recharger la page automatiquement après 2 secondes
          setTimeout(() => {
            window.location.reload();
          }, 2000);
        } else {
          // Si pas de données dans la réponse, rafraîchir depuis l'API
          await fetchCurrentSubscription();
          showSuccess(
            'Abonnement renouvelé !', 
            'Votre abonnement a été renouvelé avec succès. La page va se rafraîchir automatiquement.',
            3
          );
          
          // Recharger la page automatiquement après 2 secondes
          setTimeout(() => {
            window.location.reload();
          }, 2000);
        }
      }
    } catch (error) {
      console.error('Erreur lors du renouvellement:', error);
      
      if (isMountedRef.current) {
        showApiError(error, 'Erreur lors du renouvellement. Veuillez réessayer.');
      }
    } finally {
      if (isMountedRef.current) {
        setRenewing(false);
      }
    }
  };

  const handleCancel = async (subscriptionId) => {
    try {
      await api.post(`/subscriptions/${subscriptionId}/cancel`, {});
      if (isMountedRef.current) {
        message.success('Abonnement annulé');
        await fetchCurrentSubscription();
        await fetchAvailableSubscriptions();
        if (isAdmin()) {
          await fetchStatistics();
        }
      }
    } catch (error) {
      if (isMountedRef.current) {
        message.error(error.message || 'Erreur lors de l\'annulation');
      }
    }
  };

  const handleChangePlan = async (newSubscriptionId) => {
    if (!newSubscriptionId) {
      showError('Erreur', 'Veuillez sélectionner un plan');
      return;
    }

    try {
      // Annuler l'abonnement actuel
      if (currentSubscription) {
        await api.post(`/subscriptions/${currentSubscription.id}/cancel`, {});
      }
      
      // Souscrire au nouveau plan
      const response = await api.post('/subscribe', { subscription_id: newSubscriptionId });
      
      if (isMountedRef.current) {
        // Trouver le nom de l'abonnement pour le message
        const subscription = availableSubscriptions.find(sub => sub.id === newSubscriptionId);
        const subscriptionName = subscription?.name || 'nouveau plan';
        
        // Afficher une notification de succès visible
        showSuccess(
          'Plan changé avec succès !',
          `Votre abonnement a été changé pour ${subscriptionName}. La page va se rafraîchir automatiquement.`,
          3
        );
        
        await fetchCurrentSubscription();
        await fetchAvailableSubscriptions();
        if (isAdmin()) {
          await fetchStatistics();
        }
        
        // Recharger la page automatiquement après 2 secondes
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    } catch (error) {
      if (isMountedRef.current) {
        showApiError(error, 'Erreur lors du changement de plan. Veuillez réessayer.');
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      // Gérer les différents formats de date
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return dateString;
      }
      return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      console.error('Erreur de formatage de date:', error, dateString);
      return dateString;
    }
  };

  // Mémoriser la liste des utilisateurs pour éviter les re-renders inutiles
  const validUsers = useMemo(() => {
    if (!statistics?.users || !Array.isArray(statistics.users)) {
      return [];
    }
    // Filtrer et s'assurer que chaque utilisateur a un ID unique
    const filtered = statistics.users.filter(user => user && user.user_id);
    // S'assurer qu'il n'y a pas de doublons
    const uniqueUsers = filtered.filter((user, index, self) => 
      index === self.findIndex(u => u.user_id === user.user_id)
    );
    return uniqueUsers;
  }, [statistics?.users]);


  if (loading) {
    return (
      <div style={{ padding: 20, textAlign: 'center' }}>
        <Spin size="large" />
        <p>Chargement des abonnements...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <Title level={2} style={{ marginBottom: 24, color: '#1890ff' }}>
        <CreditCardOutlined /> Gestion des Abonnements
      </Title>

      <Row gutter={[16, 16]}>
        {/* Statistiques - Seulement pour les admins */}
        {isAdmin() && (
          <Col xs={24} lg={8}>
            <Card 
              title={
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>
                    <BarChartOutlined /> Statistiques Abonnements
                  </span>
                  <Button 
                    size="small" 
                    type="text" 
                    onClick={fetchStatistics}
                  >
                    Actualiser
                  </Button>
                </div>
              }
            >
              <Statistic 
                title="Total Abonnés" 
                value={statistics?.total_subscribers ?? 0} 
                prefix={<TeamOutlined />} 
              />
              <Divider />
              <Statistic 
                title="Premium" 
                value={statistics?.premium_count ?? 0} 
                prefix={<StarOutlined />} 
              />
              <Statistic 
                title="Basic" 
                value={statistics?.basic_count ?? 0} 
                prefix={<UserOutlined />} 
              />
              
              {/* Liste des utilisateurs avec abonnements */}
              {validUsers.length > 0 && (
                <div>
            <Divider />
                  <Title level={5}>Utilisateurs avec abonnements :</Title>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {validUsers.map((user) => {
                      if (!user || !user.user_id) return null;
                      return (
                        <Card 
                          key={`user-sub-${user.user_id}`} 
                          size="small" 
                          style={{ 
                            backgroundColor: user.subscription_name === 'Premium' ? '#fff7e6' : '#e6f7ff',
                            border: `1px solid ${user.subscription_name === 'Premium' ? '#ffd591' : '#91d5ff'}`
                          }}
                        >
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <Text strong>{user.user_name || 'N/A'}</Text>
                            <Text type="secondary" style={{ fontSize: 12 }}>{user.user_email || ''}</Text>
                            <Tag color={user.subscription_name === 'Premium' ? 'gold' : 'blue'}>
                              {user.subscription_name || 'N/A'}
                            </Tag>
                            <Text style={{ fontSize: 12 }}>
                              {user.subscription_price?.toLocaleString('fr-FR') || 0} FCFA
                            </Text>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}
          </Card>
        </Col>
        )}

        {/* Abonnement actuel */}
        <Col xs={24} lg={isAdmin() ? 8 : 12}>
          <Card 
            title={<><CreditCardOutlined /> Votre Abonnement</>}
            key={`subscription-${currentSubscription?.id || 'none'}-${currentSubscription?.end_date || 'no-date'}`}
          >
            {currentSubscription && currentSubscription.subscription ? (
              <div key={`sub-content-${currentSubscription.id}-${currentSubscription.end_date}-${refreshKey}`}>
                <Text strong>Plan actuel : </Text> {currentSubscription.subscription.name} <br />
                <Text>Statut : </Text>{' '}
                <Tag color={currentSubscription.status === 'Actif' ? 'green' : 'red'}>
                  {currentSubscription.status}
                </Tag>{' '}
                <br />
                <Text>Date de début : </Text> 
                <Text strong>
                  {formatDate(currentSubscription.start_date)}
                </Text> <br />
                <Text>Date d'expiration : </Text> 
                <Text 
                  strong 
                  style={{ color: '#52c41a' }}
                >
                  {formatDate(currentSubscription.end_date)}
                </Text> <br />
            <Divider />
                <Button
                  type="primary"
                  style={{ marginRight: 8 }}
                  onClick={() => handleRenew(currentSubscription.id)}
                  loading={renewing}
                  disabled={renewing}
                >
                  {renewing ? 'Renouvellement...' : 'Renouveler'}
            </Button>
                <Button
                  type="default"
                  icon={<SwapOutlined />}
                  style={{ marginRight: 8 }}
                  onClick={() => setIsChangePlanModalVisible(true)}
                >
              Changer de plan
            </Button>
                <Button
                  danger
                  style={{ marginTop: 8 }}
                  onClick={() => handleCancel(currentSubscription.id)}
                >
              Annuler
            </Button>
              </div>
            ) : (
              <>
                <Text strong>Plan Gratuit Actif</Text>
                <br />
                <Text type="secondary">Fonctionnalités disponibles :</Text>
                <ul style={{ marginTop: 8, paddingLeft: 20 }}>
                  <li>3 vidéos gratuites par jour</li>
                  <li>Exercices niveau débutant</li>
                  <li>Suivi basique de progression</li>
                  <li>Preview des vidéos premium (30s)</li>
                </ul>
                <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 8 }}>
                  Choisissez un plan ci-dessous pour débloquer plus de fonctionnalités
                </Text>
              </>
            )}
          </Card>
        </Col>

        {/* Plans disponibles */}
        <Col xs={24} lg={isAdmin() ? 8 : 12}>
          <Card title={<><DollarCircleOutlined /> Plans Disponibles</>}>
            <Row gutter={[16, 16]}>
              {availableSubscriptions.map((subscription) => (
                <Col xs={24} key={subscription.id}>
                  <Card
                    size="small"
                    style={{
                      border: subscription.name === 'Premium' ? '2px solid #1890ff' : '2px solid #d9d9d9',
                      backgroundColor: subscription.name === 'Premium' ? '#f0f5ff' : '#fff',
                      marginBottom: 16,
                      position: 'relative',
                    }}
                  >
                    {subscription.promotion_name && (
                      <Tag 
                        color="red" 
                        style={{ 
                          position: 'absolute', 
                          top: 8, 
                          right: 8,
                          fontSize: 12,
                          fontWeight: 'bold'
                        }}
                      >
                        {subscription.promotion_name}
                      </Tag>
                    )}
                    {subscription.discount_percent > 0 && (
                      <Tag 
                        color="orange" 
                        style={{ 
                          position: 'absolute', 
                          top: subscription.promotion_name ? 32 : 8, 
                          right: 8,
                          fontSize: 12,
                          fontWeight: 'bold'
                        }}
                      >
                        -{subscription.discount_percent}%
                      </Tag>
                    )}
                    <Title level={4}>{subscription.name}</Title>
                    <div style={{ marginTop: 8 }}>
                      {subscription.original_price && subscription.original_price > subscription.price ? (
                        <div>
                          <Text 
                            type="secondary" 
                            delete 
                            style={{ fontSize: 16, marginRight: 8 }}
                          >
                            {subscription.original_price.toLocaleString('fr-FR')} FCFA
                          </Text>
                          <Title 
                            level={2} 
                            style={{ 
                              color: subscription.name === 'Premium' ? '#1890ff' : '#52c41a',
                              display: 'inline-block',
                              margin: 0
                            }}
                          >
                            {subscription.price.toLocaleString('fr-FR')} FCFA
                          </Title>
                        </div>
                      ) : (
                        <Title 
                          level={2} 
                          style={{ 
                            color: subscription.name === 'Premium' ? '#1890ff' : '#52c41a',
                            margin: 0
                          }}
                        >
                          {subscription.price.toLocaleString('fr-FR')} FCFA
                        </Title>
                      )}
                      <Text>/mois</Text>
                    </div>
                    {subscription.features && (
                  <ul style={{ paddingLeft: 20, marginTop: 16 }}>
                        {(Array.isArray(subscription.features) 
                          ? subscription.features 
                          : (typeof subscription.features === 'string' ? subscription.features.split(',') : [])
                        ).map((feature, index) => (
                          <li key={index}>{typeof feature === 'string' ? feature.trim() : String(feature)}</li>
                        ))}
                  </ul>
                    )}
                    <Button
                      type="primary"
                      block
                      onClick={() => handleSubscribe(subscription.id)}
                      disabled={currentSubscription && currentSubscription.subscription?.id === subscription.id}
                    >
                      {currentSubscription && currentSubscription.subscription?.id === subscription.id
                        ? 'Plan actuel'
                        : 'Choisir ' + subscription.name}
                  </Button>
                </Card>
              </Col>
              ))}
            </Row>
          </Card>
        </Col>
      </Row>

      {/* Modal pour changer de plan */}
      <Modal
        title="Changer de plan"
        open={isChangePlanModalVisible}
        onOk={() => {
          if (selectedNewPlanId) {
            handleChangePlan(selectedNewPlanId);
            setIsChangePlanModalVisible(false);
            setSelectedNewPlanId(null);
          } else {
            message.warning('Veuillez sélectionner un plan');
          }
        }}
        onCancel={() => {
          setIsChangePlanModalVisible(false);
          setSelectedNewPlanId(null);
        }}
        okText="Confirmer"
        cancelText="Annuler"
        width="90%"
        maxWidth={500}
      >
        <div style={{ marginBottom: 16 }}>
          <Text>Plan actuel : </Text>
          <Tag color="blue">{currentSubscription?.subscription?.name || 'Gratuit'}</Tag>
        </div>
        <div style={{ marginBottom: 16 }}>
          <Text strong>Sélectionner un nouveau plan :</Text>
        </div>
        <Select
          style={{ width: '100%' }}
          placeholder="Choisir un plan"
          value={selectedNewPlanId}
          onChange={(value) => setSelectedNewPlanId(value)}
        >
          {availableSubscriptions
            .filter(sub => !currentSubscription || currentSubscription.subscription?.id !== sub.id)
            .map((subscription) => {
              const priceDisplay = subscription.original_price && subscription.original_price > subscription.price
                ? `${subscription.original_price.toLocaleString('fr-FR')} → ${subscription.price.toLocaleString('fr-FR')}`
                : subscription.price.toLocaleString('fr-FR');
              const promotionText = subscription.promotion_name 
                ? ` (${subscription.promotion_name}${subscription.discount_percent > 0 ? ` -${subscription.discount_percent}%` : ''})`
                : '';
              return (
                <Option key={subscription.id} value={subscription.id}>
                  {subscription.name} - {priceDisplay} FCFA/mois{promotionText}
                </Option>
              );
            })}
        </Select>
        <div style={{ marginTop: 16 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Votre abonnement actuel sera annulé et remplacé par le nouveau plan.
          </Text>
        </div>
      </Modal>

    </div>
  );
};

export default UserSubscription;
