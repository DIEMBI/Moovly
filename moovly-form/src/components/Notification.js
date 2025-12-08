import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Space, Button, List, Avatar, Tag, Divider, message, Spin, Switch, Checkbox } from 'antd';
import {
  CheckCircleOutlined,
  InfoCircleOutlined,
  WarningOutlined,
  CloseCircleOutlined,
  BellOutlined,
  SettingOutlined,
  CheckCircleTwoTone,
  VideoCameraOutlined,
  TeamOutlined,
  RocketOutlined,
  FireOutlined,
  MailOutlined,
  TrophyOutlined,
  CalendarOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import api from '../config/api';
import { useNotifications } from '../context/NotificationContext';

const { Title, Text } = Typography;

const Notification = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [preferences, setPreferences] = useState({
    email_enabled: false,
    push_enabled: true,
    workout_reminders: true,
    community_notifications: true,
    subscription_expiry: true,
  });
  const [subscriptionType, setSubscriptionType] = useState('free');
  const [unreadCount, setUnreadCount] = useState(0);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);
  const { refreshUnreadCount } = useNotifications();

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    fetchNotifications();
    fetchUnreadCount();
    fetchPreferences();
    
    // Polling automatique toutes les 30 secondes
    const interval = setInterval(() => {
      fetchNotifications();
      fetchUnreadCount();
    }, 30000); // 30 secondes

    return () => clearInterval(interval);
  }, []);

  const fetchPreferences = async () => {
    try {
      const prefs = await api.get('/notification-preferences');
      setPreferences({
        email_enabled: prefs.email_enabled ?? false,
        push_enabled: prefs.push_enabled ?? true,
        workout_reminders: prefs.workout_reminders ?? true,
        community_notifications: prefs.community_notifications ?? true,
        subscription_expiry: prefs.subscription_expiry ?? true,
      });
      setSubscriptionType(prefs.subscription_type || 'free');
    } catch (error) {
      console.error('Erreur lors du chargement des préférences:', error);
    }
  };

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const notificationsData = await api.get('/notifications');
      // S'assurer que c'est un tableau
      const notificationsArray = Array.isArray(notificationsData) ? notificationsData : (notificationsData.data || []);
      setNotifications(notificationsArray);
    } catch (error) {
      console.error('Erreur lors du chargement des notifications:', error);
      // Ne pas afficher d'erreur si c'est juste une erreur d'authentification
      if (!error.message || (!error.message.includes('Unauthenticated') && !error.message.includes('401'))) {
        message.error('Erreur lors du chargement des notifications');
      }
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const count = await api.get('/notifications/count');
      setUnreadCount(count.count || 0);
      // Mettre à jour le contexte global
      if (refreshUnreadCount) {
        refreshUnreadCount();
      }
    } catch (error) {
      console.error('Erreur lors du chargement du nombre de notifications non lues:', error);
      // Si erreur d'authentification, mettre à 0
      if (error.message && (error.message.includes('Unauthenticated') || error.message.includes('401'))) {
        setUnreadCount(0);
      }
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.post(`/notifications/${id}/read`);
      // Mettre à jour immédiatement l'état local pour un feedback visuel rapide
      setNotifications(prev => prev.map(notif => 
        notif.id === id ? { ...notif, is_read: true, read_at: new Date().toISOString() } : notif
      ));
      await fetchNotifications();
      await fetchUnreadCount();
      refreshUnreadCount(); // Mettre à jour le contexte
      message.success('Notification marquée comme lue');
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      message.error(error.message || 'Erreur lors de la mise à jour');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await api.post('/notifications/read-all');
      // Mettre à jour immédiatement l'état local pour un feedback visuel rapide
      setNotifications(prev => prev.map(notif => ({
        ...notif,
        is_read: true,
        read_at: notif.read_at || new Date().toISOString()
      })));
      await fetchNotifications();
      await fetchUnreadCount();
      refreshUnreadCount(); // Mettre à jour le contexte
      message.success('Toutes les notifications ont été marquées comme lues');
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      message.error(error.message || 'Erreur lors de la mise à jour');
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'info':
        return <InfoCircleOutlined style={{ color: '#1890ff' }} />;
      case 'warning':
        return <WarningOutlined style={{ color: '#faad14' }} />;
      case 'error':
        return <CloseCircleOutlined style={{ color: '#ff4d4f' }} />;
      case 'update':
        return <RocketOutlined style={{ color: '#722ed1' }} />;
      case 'community':
        return <FireOutlined style={{ color: '#fa541c' }} />;
      case 'video':
        return <VideoCameraOutlined style={{ color: '#442c67ff' }} />;
      default:
        return <BellOutlined />;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return '#52c41a';
      case 'info': return '#1890ff';
      case 'warning': return '#faad14';
      case 'error': return '#ff4d4f';
      case 'update': return '#722ed1';
      case 'community': return '#fa541c';
      case 'video': return '#442c67ff';
      default: return '#595959';
    }
  };

  const getNotificationTagColor = (type) => {
    switch (type) {
      case 'success': return 'green';
      case 'info': return 'blue';
      case 'warning': return 'orange';
      case 'error': return 'red';
      case 'update': return 'purple';
      case 'community': return 'cyan';
      case 'video': return 'geekblue';
      default: return 'default';
    }
  };

  const getNotificationLabel = (type) => {
    switch (type) {
      case 'success': return 'Succès';
      case 'info': return 'Info';
      case 'warning': return 'Attention';
      case 'error': return 'Urgent';
      case 'update': return 'Mise à jour';
      case 'community': return 'Communauté';
      case 'video': return 'Vidéo';
      default: return 'Autre';
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await api.put('/notification-preferences', preferences);
      message.success({
        content: "Paramètres enregistrés avec succès",
        icon: <CheckCircleTwoTone twoToneColor="#52c41a" />
      });
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      message.error('Erreur lors de la sauvegarde des paramètres');
    } finally {
      setSaving(false);
    }
  };

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div style={{ padding: isSmallScreen ? 10 : 20 }}>
      <Title level={2} style={{ 
        marginBottom: isSmallScreen ? 16 : 24, 
        color: '#1890ff',
        fontSize: isSmallScreen ? 18 : 24
      }}>
        <BellOutlined style={{ marginRight: 8 }} />
        Centre de Notifications
        {unreadCount > 0 && (
          <Tag color="red" style={{ marginLeft: 8 }}>
            {unreadCount} non lue{unreadCount > 1 ? 's' : ''}
          </Tag>
        )}
      </Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={24} md={24} lg={16}>
          <Card
            title={
              <span style={{ fontSize: isSmallScreen ? 14 : 16 }}>
                <BellOutlined style={{ marginRight: 8 }} /> Notifications Récentes
              </span>
            }
            extra={
              <Space>
                {unreadCount > 0 && (
                  <Button 
                    type="link" 
                    onClick={handleMarkAllAsRead}
                    style={{ fontSize: isSmallScreen ? 12 : 14 }}
                  >
                    Tout marquer comme lu
                  </Button>
                )}
                <Button 
                  type="link" 
                  icon={<ReloadOutlined />}
                  onClick={() => {
                    fetchNotifications();
                    fetchUnreadCount();
                  }}
                  style={{ fontSize: isSmallScreen ? 12 : 14 }}
                >
                  Actualiser
                </Button>
              </Space>
            }
          >
            {loading ? (
              <div style={{ textAlign: 'center', padding: 20 }}>
                <Spin size="large" />
              </div>
            ) : (
              <List
                dataSource={notifications}
                renderItem={(item) => (
                  <List.Item
                    style={{
                      backgroundColor: (item.read_at || item.is_read) ? '#fff' : '#f0f5ff',
                      padding: '10px 15px',
                      cursor: (item.read_at || item.is_read) ? 'default' : 'pointer',
                    }}
                    onClick={() => {
                      if (!item.read_at && !item.is_read) {
                        handleMarkAsRead(item.id);
                      }
                    }}
                  >
                    <List.Item.Meta
                      avatar={
                        <Avatar
                          size={40}
                          style={{
                            backgroundColor: getNotificationColor(item.type || 'info'),
                            color: '#fff'
                          }}
                        >
                          {getNotificationIcon(item.type || 'info')}
                        </Avatar>
                      }
                      title={
                        <Space wrap>
                          <Text strong={!(item.read_at || item.is_read)} style={{ wordBreak: 'break-word' }}>{item.title || item.message}</Text>
                          {!(item.read_at || item.is_read) && <Tag color="blue">Nouveau</Tag>}
                          <Tag color={getNotificationTagColor(item.type || 'info')}>
                            {getNotificationLabel(item.type || 'info')}
                          </Tag>
                        </Space>
                      }
                      description={
                        <Space direction="vertical" style={{ width: '100%' }}>
                          <Text style={{ wordBreak: 'break-word' }}>{item.message || item.body}</Text>
                          <Text type="secondary" style={{ fontSize: '12px' }}>
                            {item.created_at
                              ? new Date(item.created_at).toLocaleString('fr-FR')
                              : 'Récemment'}
                          </Text>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </Card>
        </Col>

        <Col xs={24} sm={24} md={24} lg={8}>
          <Card title={
            <span style={{ fontSize: isSmallScreen ? 14 : 16 }}>
              <SettingOutlined style={{ marginRight: 8 }} /> 
              Paramètres Notifications
            </span>
          }>
            <Space direction="vertical" style={{ width: '100%' }} size="large">
              <div>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Text strong style={{ fontSize: 16 }}>
                    <BellOutlined style={{ marginRight: 8 }} />
                    Push Notifications
                  </Text>
                  <Switch
                    checked={preferences.push_enabled}
                    onChange={(checked) => handlePreferenceChange('push_enabled', checked)}
                    style={{ marginTop: 8 }}
                  />
                  <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
                    {preferences.push_enabled ? "Activées" : "Désactivées"}
                  </Text>
                </Space>
              </div>
              
              <Divider />
              
              <div>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Text strong style={{ fontSize: 16 }}>
                    <MailOutlined style={{ marginRight: 8 }} />
                    Email Notifications
                  </Text>
                  <Switch
                    checked={preferences.email_enabled}
                    onChange={(checked) => handlePreferenceChange('email_enabled', checked)}
                    style={{ marginTop: 8 }}
                  />
                  <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
                    {preferences.email_enabled ? "Activées" : "Désactivées"}
                  </Text>
                </Space>
              </div>
              
              <Divider />
              
              <div>
                <Text strong style={{ fontSize: 16, marginBottom: 12, display: 'block' }}>
                  Types de Notifications
                </Text>
                <Text type="secondary" style={{ fontSize: 12, marginBottom: 12, display: 'block' }}>
                  {subscriptionType === 'free' && 'Disponible pour tous les utilisateurs'}
                  {subscriptionType === 'basic' && 'Disponible pour les utilisateurs Basic et Premium'}
                  {subscriptionType === 'premium' && 'Disponible pour les utilisateurs Premium'}
                  {subscriptionType === 'admin' && 'Disponible pour les administrateurs'}
                </Text>
                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                  <Checkbox
                    checked={preferences.workout_reminders}
                    onChange={(e) => handlePreferenceChange('workout_reminders', e.target.checked)}
                  >
                    <CalendarOutlined style={{ marginRight: 8 }} />
                    Rappels d'entraînement
                  </Checkbox>
                  
                  <Checkbox
                    checked={preferences.community_notifications}
                    onChange={(e) => handlePreferenceChange('community_notifications', e.target.checked)}
                  >
                    <TeamOutlined style={{ marginRight: 8 }} />
                    Notifications communautaires
                  </Checkbox>
                  
                  <Checkbox
                    checked={preferences.subscription_expiry}
                    onChange={(e) => handlePreferenceChange('subscription_expiry', e.target.checked)}
                  >
                    <WarningOutlined style={{ marginRight: 8 }} />
                    Abonnement expire
                  </Checkbox>
                </Space>
              </div>
              
              <Button 
                type="primary" 
                block 
                onClick={handleSave} 
                loading={saving}
                icon={<CheckCircleTwoTone twoToneColor="#fff" />}
              >
                Sauvegarder les Paramètres
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Notification;
