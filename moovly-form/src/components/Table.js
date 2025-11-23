import React, { useState, useEffect } from 'react';
import {
  FireOutlined,
  HeartOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  TrophyOutlined,
  ThunderboltOutlined,
  TrophyFilled,
  CrownFilled,
  NumberOutlined,
  AimOutlined,
  LikeOutlined,
  ExperimentOutlined,
  GiftOutlined,
} from '@ant-design/icons';
import { Card, Row, Col, Statistic, Progress, Button, Tag, List, Typography, Space, Avatar, Spin, message } from 'antd';
import api from '../config/api';
import { hasActiveSubscription } from '../utils/subscription';
import { getUser } from '../config/api';

const { Title, Text } = Typography;

const Table = () => {
  const [statistics, setStatistics] = useState(null);
  const [weeklyGoals, setWeeklyGoals] = useState({});
  const [communityRanking, setCommunityRanking] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasCommunityAccess, setHasCommunityAccess] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      await checkCommunityAccess();
      // Charger les données après avoir vérifié l'accès
      // Utiliser un petit délai pour s'assurer que hasCommunityAccess est mis à jour
      setTimeout(() => {
        fetchDashboardData();
      }, 100);
    };
    initialize();
  }, []);

  const checkCommunityAccess = async () => {
    try {
      const user = getUser();
      // Les admins ont toujours accès
      if (user && user.role === 'admin') {
        setHasCommunityAccess(true);
        return;
      }
      // Vérifier l'abonnement pour les autres utilisateurs
      const subscription = await hasActiveSubscription();
      setHasCommunityAccess(subscription);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'accès communautaire:', error);
      setHasCommunityAccess(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Re-vérifier l'accès communautaire avant de faire les requêtes
      const user = getUser();
      const isAdmin = user && user.role === 'admin';
      const hasSubscription = await hasActiveSubscription();
      const canAccessCommunity = isAdmin || hasSubscription;
      
      const [stats, goals, ranking, activities] = await Promise.all([
        api.get('/dashboard/statistics').catch((err) => {
          console.error('Erreur statistiques:', err);
          return null;
        }),
        api.get('/dashboard/weekly-goals').catch((err) => {
          console.error('Erreur objectifs hebdomadaires:', err);
          return {
            cardio: { target: 5, completed: 0, percentage: 0 },
            strength: { target: 4, completed: 0, percentage: 0 },
            flexibility: { target: 3, completed: 0, percentage: 0 },
          };
        }),
        (canAccessCommunity ? api.get('/dashboard/community-ranking').catch((err) => {
          console.error('Erreur classement:', err);
          // Si c'est une erreur 403 (pas d'abonnement), retourner un tableau vide
          if (err.response?.status === 403) {
            return [];
          }
          return [];
        }) : Promise.resolve([])),
        (canAccessCommunity ? api.get('/dashboard/recent-activities').catch((err) => {
          console.error('Erreur activités:', err);
          // Si c'est une erreur 403 (pas d'abonnement), retourner un tableau vide
          if (err.response?.status === 403) {
            return [];
          }
          return [];
        }) : Promise.resolve([])),
      ]);

      setStatistics(stats);
      // La réponse par défaut est un objet avec les clés cardio, strength, etc.
      // Si la réponse contient 'goals', c'est une réponse avec user_id (pour admin)
      if (goals && goals.goals && !goals.all_users) {
        setWeeklyGoals(goals.goals);
      } else if (goals && goals.all_users) {
        // Si c'est une réponse avec all_users, ne pas mettre à jour weeklyGoals
        // car on affichera les objectifs de tous les utilisateurs séparément
        setWeeklyGoals({});
      } else {
        setWeeklyGoals(goals || {});
      }
      setCommunityRanking(ranking || []);
      setRecentActivities(activities || []);
      
      // Mettre à jour hasCommunityAccess pour l'affichage
      setHasCommunityAccess(canAccessCommunity);
      
      // Logs pour déboguer (désactivés en production)
      // console.log('Dashboard Data Loaded:', {
      //   hasCommunityAccess: canAccessCommunity,
      //   rankingCount: (ranking || []).length,
      //   ranking: ranking || [],
      //   activitiesCount: (activities || []).length,
      // });
    } catch (error) {
      message.error('Erreur lors du chargement des données du dashboard');
      console.error('Erreur fetchDashboardData:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 20, textAlign: 'center' }}>
        <Spin size="large" />
        <p>Chargement du dashboard...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <Title level={2} style={{ marginBottom: 24, color: '#1890ff' }}>
        <ThunderboltOutlined style={{ marginRight: 8 }} />
        Tableau de Bord Fitness
      </Title>
      
      {/* Statistiques principales */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card>
            <Statistic
              title="Utilisateurs Actifs"
              value={statistics?.active_users || 0}
              prefix={<TeamOutlined style={{ color: '#52c41a' }} />}
              suffix={statistics?.active_users_change !== undefined 
                ? `${statistics.active_users_change >= 0 ? '+' : ''}${statistics.active_users_change}%`
                : ''}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Séances Aujourd'hui"
              value={statistics?.sessions_today || 0}
              prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
              suffix={statistics?.sessions_today_change !== undefined 
                ? `${statistics.sessions_today_change >= 0 ? '+' : ''}${statistics.sessions_today_change}%`
                : ''}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card>
            <Statistic
              title="Calories Brûlées"
              value={statistics?.total_calories_burned || 0}
              prefix={<HeartOutlined style={{ color: '#eb2f96' }} />}
              suffix="kcal"
              valueStyle={{ color: '#eb2f96' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card>
            <Statistic
              title="Temps d'Entraînement"
              value={statistics?.training_time_hours || 0}
              prefix={<ClockCircleOutlined style={{ color: '#722ed1' }} />}
              suffix="h"
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Objectifs et Classement */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {(() => {
          const user = getUser();
          const isAdmin = user && user.role === 'admin';
          return !isAdmin && (
            <Col xs={24} md={24} lg={12}>
              <Card title={<React.Fragment><AimOutlined style={{ marginRight: 8 }} />Objectifs Hebdomadaires</React.Fragment>}>
                {weeklyGoals && Object.keys(weeklyGoals).length > 0 ? (
                  <Space direction="vertical" style={{ width: '100%' }}>
                    {Object.entries(weeklyGoals)
                      .filter(([key]) => key !== 'nutrition') // Exclure nutrition
                      .map(([key, goal], index) => {
                        const goalNames = {
                          cardio: 'Entraînements Cardio',
                          strength: 'Musculation',
                          flexibility: 'Flexibilité',
                        };
                        const goalColors = {
                          cardio: '#52c41a',
                          strength: '#1890ff',
                          flexibility: '#722ed1',
                        };
                        return (
                          <div key={index}>
                            <Text>{goalNames[key] || key}</Text>
                            <Progress 
                              percent={goal.percentage || 0} 
                              strokeColor={goalColors[key] || "#52c41a"} 
                            />
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              {goal.completed || 0} / {goal.target || 0}
                            </Text>
                          </div>
                        );
                      })}
                  </Space>
                ) : (
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <div>
                      <Text>Entraînements Cardio</Text>
                      <Progress percent={75} strokeColor="#52c41a" />
                    </div>
                    <div>
                      <Text>Musculation</Text>
                      <Progress percent={60} strokeColor="#1890ff" />
                    </div>
                    <div>
                      <Text>Flexibilité</Text>
                      <Progress percent={45} strokeColor="#722ed1" />
                    </div>
                  </Space>
                )}
              </Card>
            </Col>
          );
        })()}
        {hasCommunityAccess && (
        <Col xs={24} md={24} lg={12}>
          <Card title={<React.Fragment><TrophyOutlined style={{ marginRight: 8 }} />Classement Communautaire</React.Fragment>}>
            {communityRanking.length > 0 ? (
              <List
                size="small"
                dataSource={communityRanking}
                renderItem={(item, index) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        index === 0 ? <CrownFilled style={{ color: '#faad14' }} /> :
                        index === 1 ? <TrophyFilled style={{ color: '#d9d9d9' }} /> :
                        index === 2 ? <TrophyFilled style={{ color: '#cd7f32' }} /> :
                        <NumberOutlined style={{ color: '#1890ff' }} />
                      }
                      title={
                        <Space>
                          <Text strong={item.is_current_user}>{item.name || item.user}</Text>
                          {item.is_current_user && <Tag color="blue">Vous</Tag>}
                        </Space>
                      }
                      description={`${item.points || 0} points`}
                    />
                  </List.Item>
                )}
              />
            ) : (
              <Text type="secondary">Aucun classement disponible pour le moment.</Text>
            )}
          </Card>
        </Col>
        )}
      </Row>

      {/* Activités récentes et Défis */}
      <Row gutter={[16, 16]}>
        {hasCommunityAccess && (
        <Col xs={24} md={24} lg={16}>
          <Card title={<React.Fragment><FireOutlined style={{ marginRight: 8 }} />Activités Récentes</React.Fragment>}>
            {recentActivities.length > 0 ? (
              <List
                dataSource={recentActivities}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <Avatar 
                          style={{ 
                            backgroundColor: 
                              item.type === 'cardio' ? '#ff4d4f' :
                              item.type === 'musculation' ? '#1890ff' :
                              item.type === 'flexibilité' ? '#722ed1' : '#52c41a'
                          }}
                          icon={
                            item.type === 'cardio' ? <FireOutlined /> : 
                            item.type === 'musculation' ? <ThunderboltOutlined /> :
                            item.type === 'flexibilité' ? <ExperimentOutlined /> : <GiftOutlined />
                          }
                        />
                      }
                      title={
                        <Space>
                          <Text strong>{item.user || item.name}</Text>
                          <Text>{item.action || item.message}</Text>
                        </Space>
                      }
                      description={
                        <Space>
                          <Text type="secondary">{item.time || new Date(item.created_at).toLocaleString('fr-FR')}</Text>
                          {item.calories && <Tag color="red">{item.calories} cal</Tag>}
                          {item.weight && <Tag color="blue">{item.weight}</Tag>}
                          {item.streak && <Tag color="purple">{item.streak}</Tag>}
                          {item.likes && <Tag color="green"><LikeOutlined /> {item.likes}</Tag>}
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            ) : (
              <Text type="secondary">Aucune activité récente pour le moment.</Text>
            )}
          </Card>
        </Col>
        )}
      </Row>
    </div>
  );
};

export default Table;
