import React, { useState, useEffect } from 'react';
import { 
  TrophyOutlined, FireOutlined, StarOutlined,
  CrownOutlined, RocketOutlined, ThunderboltOutlined,
  BulbOutlined, GiftOutlined, ExperimentOutlined,
  LikeOutlined, MessageOutlined, UserOutlined
} from '@ant-design/icons';
import { 
  Card, Row, Col, List, Avatar, Button, Progress, Statistic, Space, Typography, Badge, Tabs, Spin, message, Tag
} from 'antd';
import api from '../config/api';
import { hasActiveSubscription } from '../utils/subscription';
import { getUser } from '../config/api';

const { Title, Text, Paragraph } = Typography;

const levelIcons = {
  'Légende': <TrophyOutlined style={{ fontSize: 24, color: '#faad14' }} />,
  'Elite': <StarOutlined style={{ fontSize: 24, color: '#722ed1' }} />,
  'Avancé': <FireOutlined style={{ fontSize: 24, color: '#ff4d4f' }} />,
  'Intermédiaire': <ThunderboltOutlined style={{ fontSize: 24, color: '#13c2c2' }} />,
  'Débutant': <BulbOutlined style={{ fontSize: 24, color: '#52c41a' }} />,
};

const levelMap = {
  legend: 'Légende',
  elite: 'Elite',
  advanced: 'Avancé',
  intermediate: 'Intermédiaire',
  beginner: 'Débutant',
};

const badgeIcons = {
  gold: <CrownOutlined style={{ color: '#faad14', fontSize: 20 }} />,
  silver: <GiftOutlined style={{ color: '#8c8c8c', fontSize: 20 }} />,
  bronze: <ExperimentOutlined style={{ color: '#d46b08', fontSize: 20 }} />,
};

const PopularUsers = () => {
  const [activeTab, setActiveTab] = useState('1');
  const [communityChampions, setCommunityChampions] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    checkAccess();
  }, []);

  useEffect(() => {
    if (hasAccess) {
      fetchPopularUsers();
      fetchRecentActivities();
    }
  }, [hasAccess]);

  const checkAccess = async () => {
    try {
      const user = getUser();
      // Les admins ont toujours accès
      if (user && user.role === 'admin') {
        setHasAccess(true);
        return;
      }
      // Vérifier l'abonnement pour les autres utilisateurs
      const subscription = await hasActiveSubscription();
      setHasAccess(subscription);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'accès:', error);
      setHasAccess(false);
    }
  };

  const fetchPopularUsers = async () => {
    try {
      setLoading(true);
      const users = await api.get('/users/popular');
      
      const formattedUsers = users.map((user, index) => {
        const badge = index === 0 ? 'gold' : index === 1 ? 'silver' : 'bronze';
        const subscriptionType = user.subscription_type || (user.subscriptions && user.subscriptions[0] && user.subscriptions[0].subscription ? user.subscriptions[0].subscription.name : null);
        return {
          id: user.id,
          name: user.name || `${user.first_name} ${user.last_name}`,
          title: `Niveau ${levelMap[user.level] || user.level}`,
          level: levelMap[user.level] || user.level,
          points: user.points || 0,
          followers: 0, // À implémenter si nécessaire
          videos: 0, // À implémenter si nécessaire
          likes: 0, // À implémenter si nécessaire
          streak: 0, // À implémenter si nécessaire
          specialty: levelMap[user.level] || user.level,
          bio: `Points: ${user.points || 0} | Exercices complétés: ${user.exercises_completed || 0}${subscriptionType ? ` | Abonnement: ${subscriptionType}` : ''}`,
          recentActivity: `Performance: ${user.performance_score || 0}%`,
          badge,
          subscriptionType,
        };
      });

      setCommunityChampions(formattedUsers);
    } catch (error) {
      message.error('Erreur lors du chargement des utilisateurs populaires');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentActivities = async () => {
    try {
      const activities = await api.get('/dashboard/recent-activities');
      setRecentActivities(activities || []);
    } catch (error) {
      console.error('Erreur lors du chargement des activités récentes:', error);
      setRecentActivities([]);
    }
  };

  const stats = {
    totalChampions: communityChampions.length,
    totalPoints: communityChampions.reduce((sum, champ) => sum + champ.points, 0)
  };

  const topUsers = [...communityChampions].sort((a, b) => b.points - a.points).slice(0, 3);

  // Si l'utilisateur n'a pas accès, ne rien afficher
  if (!hasAccess) {
    return null;
  }

  if (loading) {
    return (
      <div style={{ padding: 20, textAlign: 'center' }}>
        <Spin size="large" />
        <p>Chargement des utilisateurs populaires...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <Title level={2} style={{ marginBottom: 24, color: '#1890ff' }}>
        <StarOutlined /> Utilisateurs Populaires
      </Title>

      {/* Top 3 Users */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {topUsers.map(user => (
          <Col xs={24} sm={12} md={8} key={user.id}>
            <Card hoverable>
              <Badge count={badgeIcons[user.badge]} offset={[-5, 5]}>
                <Avatar size={64} style={{ backgroundColor: '#f0f2f5' }}>
                  {levelIcons[user.level]}
                </Avatar>
              </Badge>
              <Title level={5} style={{ marginTop: 8 }}>{user.name}</Title>
              <Space style={{ marginTop: 4, marginBottom: 4 }}>
                <Text>{user.title}</Text>
                {user.subscriptionType && (
                  <Tag color={user.subscriptionType === 'Premium' ? 'gold' : 'blue'}>
                    {user.subscriptionType}
                  </Tag>
                )}
              </Space>
              <Progress percent={(user.points / 3000) * 100} style={{ marginTop: 8 }} />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Statistics */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={12}>
          <Card>
            <Statistic
              title="Champions"
              value={stats.totalChampions}
              prefix={<CrownOutlined style={{ color: '#faad14' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12}>
          <Card>
            <Statistic
              title="Points cumulés"
              value={stats.totalPoints}
              prefix={<RocketOutlined style={{ color: '#1890ff' }} />}
            />
          </Card>
        </Col>
      </Row>

      {/* Tabs */}
      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        items={[
          {
            key: '1',
            label: (
              <>
                <TrophyOutlined /> Champions
              </>
            ),
            children: (
              <List
                dataSource={communityChampions}
                renderItem={champion => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <Badge count={badgeIcons[champion.badge]}>
                          <Avatar size={64} style={{ backgroundColor: '#f0f2f5' }}>
                            {levelIcons[champion.level]}
                          </Avatar>
                        </Badge>
                      }
                      title={
                        <Space>
                          <Text strong>{champion.name}</Text>
                          {champion.subscriptionType && (
                            <Tag color={champion.subscriptionType === 'Premium' ? 'gold' : 'blue'}>
                              {champion.subscriptionType}
                            </Tag>
                          )}
                        </Space>
                      }
                      description={
                        <>
                          <Text>{champion.title}</Text>
                          <Paragraph>{champion.bio}</Paragraph>
                          <Progress percent={(champion.points / 3000) * 100} size="small" />
                        </>
                      }
                    />
                  </List.Item>
                )}
              />
            ),
          },
          {
            key: '2',
            label: (
              <>
                <ThunderboltOutlined /> Activités Récentes
              </>
            ),
            children: recentActivities.length > 0 ? (
              <List
                dataSource={recentActivities}
                renderItem={activity => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar size={40} icon={<UserOutlined />} />}
                      title={<Text strong>{activity.user || 'Utilisateur'} {activity.action || activity.message}</Text>}
                      description={
                        <>
                          <Text>{activity.achievement || activity.message}</Text>
                          <br />
                          <Text type="secondary">{activity.time || 'Récemment'}</Text>
                          <Space>
                            {activity.likes && <Button size="small" icon={<LikeOutlined />}>{activity.likes}</Button>}
                            {activity.comments && <Button size="small" icon={<MessageOutlined />}>{activity.comments}</Button>}
                          </Space>
                        </>
                      }
                    />
                  </List.Item>
                )}
              />
            ) : (
              <div style={{ textAlign: 'center', padding: 20 }}>
                <Text type="secondary">Aucune activité récente</Text>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};

export default PopularUsers;
