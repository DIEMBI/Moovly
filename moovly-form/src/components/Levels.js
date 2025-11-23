import React, { useState, useEffect } from "react";
import {
  Card,
  Table,
  Tag,
  Progress,
  Modal,
  Typography,
  Timeline,
  Input,
  Spin,
  message,
  Button,
  Space,
  Collapse,
} from "antd";
import {
  UserOutlined,
  TrophyOutlined,
  VideoCameraOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import api from "../config/api";
import { isAdmin, getCurrentUser } from "../utils/auth";

const { Title, Text } = Typography;
const { Search } = Input;
const { Panel } = Collapse;

const levelDefinitions = {
  beginner: { label: "Débutant", color: "green" },
  intermediate: { label: "Intermédiaire", color: "blue" },
  advanced: { label: "Avancé", color: "orange" },
  elite: { label: "Élite", color: "purple" },
  legend: { label: "Légende", color: "red" },
};

const levelVideos = {
  beginner: "https://www.youtube.com/embed/i5VA9_lnHy0?si=hr_h4VTXUqlBm3Oy",
  intermediate: "https://www.youtube.com/embed/KoD1uenU6go?si=ZykFDN_z9s4Bss1r",
  advanced: "https://www.youtube.com/embed/50kH47ZztHs",
  elite: "https://www.youtube.com/embed/VYBb-Ul-ack?si=c8NLX5UAI63H7vf5",
  legend: "https://www.youtube.com/embed/kIc9FYHulnU?si=1D4-DxYcje3gxn0Q",
};

// Calculer la progression en fonction des points et du niveau
const calculateProgress = (level, points, levelThresholds) => {
  // Utiliser les seuils fournis ou les valeurs par défaut
  const thresholds = levelThresholds || {
    beginner: { min: 0, max: 200 },
    intermediate: { min: 200, max: 500 },
    advanced: { min: 500, max: 1000 },
    elite: { min: 1000, max: 2000 },
    legend: { min: 2000, max: 5000 },
  };

  // Trouver le niveau approprié selon les points réels de l'utilisateur
  // (peu importe le niveau assigné, on calcule selon les points réels)
  let appropriateLevel = 'beginner';
  const levelKeys = Object.keys(thresholds);
  
  for (let i = levelKeys.length - 1; i >= 0; i--) {
    const levelKey = levelKeys[i];
    const levelData = thresholds[levelKey];
    if (points >= levelData.min) {
      appropriateLevel = levelKey;
      break;
    }
  }
  
  // Utiliser le niveau approprié pour calculer la progression
  const threshold = thresholds[appropriateLevel];
  const range = threshold.max - threshold.min;
  
  // Calculer la progression dans le niveau approprié
  const progress = ((points - threshold.min) / range) * 100;
  
  return Math.max(0, Math.min(100, Math.round(progress)));
};

export default function Levels() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [allUsersProgress, setAllUsersProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingAllProgress, setLoadingAllProgress] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showAllUsersProgress, setShowAllUsersProgress] = useState(false);
  const [userIsAdmin, setUserIsAdmin] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const [levelThresholds, setLevelThresholds] = useState(null);

  // Charger les seuils de niveaux depuis l'API
  useEffect(() => {
    const fetchLevelThresholds = async () => {
      try {
        const response = await api.get("/users/level-thresholds");
        if (response && response.thresholds) {
          setLevelThresholds(response.thresholds);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des seuils de niveaux:", error);
        // Utiliser les valeurs par défaut en cas d'erreur
      }
    };
    fetchLevelThresholds();
  }, []);

  // Vérifier le statut admin au chargement
  useEffect(() => {
    setUserIsAdmin(isAdmin());
  }, []);

  // Fonction utilitaire pour obtenir les seuils avec fallback
  const getThresholds = () => {
    return levelThresholds || {
      beginner: { min: 0, max: 200 },
      intermediate: { min: 200, max: 500 },
      advanced: { min: 500, max: 1000 },
      elite: { min: 1000, max: 2000 },
      legend: { min: 2000, max: 5000 },
    };
  };

  // Fonction pour trouver le niveau approprié selon les points
  const findAppropriateLevel = (points) => {
    const thresholds = getThresholds();
    let appropriateLevel = 'beginner';
    const levelKeys = Object.keys(thresholds);
    for (let i = levelKeys.length - 1; i >= 0; i--) {
      const levelKey = levelKeys[i];
      const levelData = thresholds[levelKey];
      if (points >= levelData.min) {
        appropriateLevel = levelKey;
        break;
      }
    }
    return appropriateLevel;
  };

  useEffect(() => {
    if (levelThresholds !== null) {
      fetchUsers();
    }
  }, [userIsAdmin, levelThresholds]);

  // Re-vérifier le statut admin périodiquement
  useEffect(() => {
    const checkAdmin = () => {
      const adminStatus = isAdmin();
      if (adminStatus !== userIsAdmin) {
        setUserIsAdmin(adminStatus);
      }
    };
    checkAdmin();
  }, [userIsAdmin]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      let usersData = [];
      const isUserAdmin = isAdmin(); // Vérifier à chaque fois

      if (isUserAdmin) {
        // Pour les admins : récupérer tous les utilisateurs
        const allUsers = await api.get("/users");
        usersData = allUsers.map((user) => {
          const userPoints = user.points || 0;
          // Si le niveau a été défini manuellement par un admin, utiliser le niveau stocké
          // Sinon, calculer le niveau selon les points
          const actualLevel = user.level_manually_set 
            ? (user.level || 'beginner') 
            : findAppropriateLevel(userPoints);
          return {
            key: user.id,
            id: user.id,
            name: user.name || `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username || 'Utilisateur',
            level: actualLevel, // Utiliser le niveau stocké si défini manuellement, sinon calculer selon les points
            points: userPoints,
            progress: calculateProgress(actualLevel, userPoints, levelThresholds),
            exercises_completed: user.exercises_completed || 0,
            performance_score: user.performance_score || 0,
            level_manually_set: user.level_manually_set || false,
          };
        });
      } else {
        // Pour les utilisateurs normaux : récupérer uniquement leur propre progression
        const currentUser = getCurrentUser();
        if (currentUser) {
          // Récupérer les données à jour depuis l'API
          const userData = await api.get("/user");
          const userPoints = userData.points || 0;
          // Si le niveau a été défini manuellement par un admin, utiliser le niveau stocké
          // Sinon, calculer le niveau selon les points
          const actualLevel = userData.level_manually_set 
            ? (userData.level || 'beginner') 
            : findAppropriateLevel(userPoints);
          usersData = [{
            key: userData.id,
            id: userData.id,
            name: userData.name || `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || userData.username || 'Moi',
            level: actualLevel, // Utiliser le niveau stocké si défini manuellement, sinon calculer selon les points
            points: userPoints,
            progress: calculateProgress(actualLevel, userPoints, levelThresholds),
            exercises_completed: userData.exercises_completed || 0,
            performance_score: userData.performance_score || 0,
            level_manually_set: userData.level_manually_set || false,
          }];
        }
      }

      setUsers(usersData);
    } catch (error) {
      message.error("Erreur lors du chargement des données de progression");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllUsersProgress = async () => {
    if (!isAdmin()) {
      message.warning('Vous n\'avez pas les permissions nécessaires');
      return;
    }

    try {
      setLoadingAllProgress(true);
      const allUsers = await api.get("/users");
      
      if (!allUsers || !Array.isArray(allUsers)) {
        message.warning("Aucune donnée reçue");
        return;
      }

      const formattedUsers = allUsers.map((user) => {
        const userPoints = user.points || 0;
        // Si le niveau a été défini manuellement par un admin, utiliser le niveau stocké
        // Sinon, calculer le niveau selon les points
        const actualLevel = user.level_manually_set 
          ? (user.level || 'beginner') 
          : findAppropriateLevel(userPoints);
        return {
          key: user.id,
          id: user.id,
          name: user.name || `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username || 'Utilisateur',
          level: actualLevel, // Utiliser le niveau stocké si défini manuellement, sinon calculer selon les points
          points: userPoints,
          progress: calculateProgress(actualLevel, userPoints, levelThresholds),
          exercises_completed: user.exercises_completed || 0,
          performance_score: user.performance_score || 0,
          email: user.email || '',
          level_manually_set: user.level_manually_set || false,
        };
      });
      
      setAllUsersProgress(formattedUsers);
      setShowAllUsersProgress(true);
      
      if (formattedUsers.length === 0) {
        message.info("Aucun utilisateur trouvé");
      }
    } catch (error) {
      message.error(error.message || "Erreur lors du chargement des progressions de tous les utilisateurs");
      console.error("Erreur fetchAllUsersProgress:", error);
    } finally {
      setLoadingAllProgress(false);
    }
  };

  const columns = [
    {
      title: "Nom",
      dataIndex: "name",
      key: "name",
      width: 150,
      ellipsis: true,
      render: (text, record) => (
        <a onClick={() => setSelectedUser(record)} style={{ cursor: 'pointer' }}>{text}</a>
      ),
    },
    {
      title: "Niveau",
      dataIndex: "level",
      key: "level",
      width: 120,
      render: (level) => (
        <Tag color={levelDefinitions[level]?.color || 'default'}>
          {levelDefinitions[level]?.label || level}
        </Tag>
      ),
    },
    { 
      title: "Points", 
      dataIndex: "points", 
      key: "points",
      width: 100,
      responsive: ['sm'],
    },
    {
      title: "Progression",
      dataIndex: "progress",
      key: "progress",
      width: 200,
      render: (progress, record) => {
        const thresholds = getThresholds();
        // Utiliser le niveau stocké si défini manuellement, sinon calculer selon les points
        const appropriateLevel = record.level_manually_set 
          ? (record.level || 'beginner')
          : findAppropriateLevel(record.points || 0);
        const threshold = thresholds[appropriateLevel];
        const currentPoints = record.points || 0;
        const maxPoints = threshold.max;
        
        return (
          <div>
            <Progress 
              percent={progress} 
              size="small" 
              status={progress === 100 ? "success" : "active"}
            />
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 4 }}>
              {currentPoints} / {maxPoints} points
            </Text>
          </div>
        );
      },
    },
  ];

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchText.toLowerCase()) ||
    (user.email && user.email.toLowerCase().includes(searchText.toLowerCase()))
  );

  // Statistiques par niveau
  const levelStats = users.reduce((acc, user) => {
    const level = user.level || 'beginner';
    acc[level] = (acc[level] || 0) + 1;
    return acc;
  }, {});

  if (loading) {
    return (
      <div style={{ padding: 24, textAlign: 'center' }}>
        <Spin size="large" />
        <div style={{ marginTop: 16 }}>
          <Text type="secondary">Chargement de la progression...</Text>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Title level={2} style={{ marginBottom: 24, color: "#1890ff" }}>
        <TrophyOutlined style={{ marginRight: 8 }} />
        {userIsAdmin ? "Niveaux et Progression" : "Ma Progression"}
      </Title>

      {/* Statistiques par niveau pour les admins */}
      {userIsAdmin && users.length > 0 && (
        <Card style={{ marginBottom: 24 }}>
          <Title level={4}>Répartition par niveau</Title>
          <Space wrap>
            {Object.entries(levelDefinitions).map(([key, level]) => (
              <Tag key={key} color={level.color} style={{ fontSize: 14, padding: '8px 16px' }}>
                {level.label}: {levelStats[key] || 0} utilisateur(s)
              </Tag>
            ))}
          </Space>
        </Card>
      )}

      <Card 
        style={{ margin: 20 }}
        extra={
          userIsAdmin ? (
            <Space>
              <Button 
                type={showAllUsersProgress ? "default" : "primary"}
                size="small"
                icon={<TeamOutlined />}
                onClick={() => {
                  if (showAllUsersProgress) {
                    setShowAllUsersProgress(false);
                  } else {
                    fetchAllUsersProgress();
                  }
                }}
                loading={loadingAllProgress}
              >
                {showAllUsersProgress ? "Ma progression" : "Toutes les progressions"}
              </Button>
            </Space>
          ) : null
        }
      >
        {showAllUsersProgress && userIsAdmin ? (
          // Vue admin : toutes les progressions de tous les utilisateurs
          loadingAllProgress ? (
            <div style={{ textAlign: 'center', padding: 24 }}>
              <Spin size="large" />
              <div style={{ marginTop: 16 }}>
                <Text type="secondary">Chargement des progressions...</Text>
              </div>
            </div>
          ) : allUsersProgress.length > 0 ? (
            <>
              <Input
                placeholder="Rechercher un utilisateur"
                allowClear
                size="middle"
                style={{ marginBottom: 20 }}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <Collapse defaultActiveKey={[]}>
                {allUsersProgress
                  .filter((user) =>
                    user.name.toLowerCase().includes(searchText.toLowerCase()) ||
                    (user.email && user.email.toLowerCase().includes(searchText.toLowerCase()))
                  )
                  .map((user, index) => (
                    <Panel 
                      header={
                        <Space wrap style={{ width: '100%' }}>
                          <Text strong style={{ wordBreak: 'break-word' }}>{user.name}</Text>
                          {user.email && (
                            <Text type="secondary" style={{ 
                              fontSize: isSmallScreen ? 11 : 14,
                              wordBreak: 'break-word'
                            }}>
                              ({user.email})
                            </Text>
                          )}
                          <Tag color={levelDefinitions[user.level]?.color || 'default'}>
                            {levelDefinitions[user.level]?.label || user.level}
                          </Tag>
                        </Space>
                      } 
                      key={user.id || index}
                      extra={
                        <Button 
                          type="link" 
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedUser(user);
                          }}
                          style={{ 
                            fontSize: isSmallScreen ? 11 : 14,
                            padding: isSmallScreen ? '0 4px' : '0 8px'
                          }}
                        >
                          Voir détails
                        </Button>
                      }
                    >
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <div>
                          <Text strong>Points : </Text> {user.points || 0}
                        </div>
                        <div>
                          <Text strong>Exercices complétés : </Text> {user.exercises_completed || 0}
                        </div>
                        <div>
                          <Text strong>Score de performance : </Text> {user.performance_score || 0}%
                        </div>
                        <div>
                          <Text strong>Progression : </Text>
                          <Progress 
                            percent={user.progress} 
                            status={user.progress === 100 ? "success" : "active"}
                          />
                          <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 4 }}>
                            {user.points || 0} / {
                              (() => {
                                const thresholds = getThresholds();
                                // Utiliser le niveau stocké si défini manuellement, sinon calculer selon les points
                                const appropriateLevel = user.level_manually_set 
                                  ? (user.level || 'beginner')
                                  : findAppropriateLevel(user.points || 0);
                                return thresholds[appropriateLevel].max;
                              })()
                            } points
                          </Text>
                        </div>
                      </Space>
                    </Panel>
                  ))}
              </Collapse>
            </>
          ) : (
            <Text type="secondary">Aucune progression trouvée</Text>
          )
        ) : (
          // Vue normale : progression de l'utilisateur connecté ou liste pour admin
          <>
            {userIsAdmin && (
              <Input
                placeholder="Rechercher un utilisateur"
                allowClear
                size="middle"
                style={{ marginBottom: 20 }}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            )}

            <Table 
              dataSource={filteredUsers} 
              columns={columns} 
              pagination={userIsAdmin ? { pageSize: 10 } : false} 
              rowKey="key"
              scroll={{ x: 'max-content' }}
              responsive
            />
          </>
        )}

        <Modal
          open={!!selectedUser}
          title={
            <>
              <UserOutlined /> Profil Utilisateur
            </>
          }
          footer={null}
          onCancel={() => setSelectedUser(null)}
          width="90%"
          maxWidth={700}
          destroyOnHidden={false}
          getContainer={false}
          afterClose={() => {
            setSelectedUser(null);
          }}
        >
          {selectedUser && (
            <>
              <Text strong>Nom : </Text> {selectedUser.name} <br />
              <Text strong>Niveau : </Text>
              <Tag color={levelDefinitions[selectedUser.level]?.color || 'default'}>
                {levelDefinitions[selectedUser.level]?.label || selectedUser.level}
              </Tag>{" "}
              <br />
              <Text strong>Points : </Text> {selectedUser.points || 0} <br />
              <Text strong>Exercices complétés : </Text> {selectedUser.exercises_completed || 0} <br />
              <Text strong>Score de performance : </Text> {selectedUser.performance_score || 0}% <br />
              <Text strong>Progression : </Text>
              <Progress 
                percent={selectedUser.progress} 
                status={selectedUser.progress === 100 ? "success" : "active"}
              />
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 4 }}>
                {selectedUser.points || 0} / {
                  (() => {
                    const thresholds = getThresholds();
                    // Utiliser le niveau stocké si défini manuellement, sinon calculer selon les points
                    const appropriateLevel = selectedUser.level_manually_set 
                      ? (selectedUser.level || 'beginner')
                      : findAppropriateLevel(selectedUser.points || 0);
                    return thresholds[appropriateLevel].max;
                  })()
                } points
              </Text>

              <Title level={4} style={{ marginTop: 16 }}>
                <VideoCameraOutlined style={{ marginRight: 8, color: "#1890ff" }} />
                Vidéo d'entraînement
              </Title>
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                <iframe
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  src={levelVideos[selectedUser.level]}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              <Title level={4} style={{ marginTop: 16 }}>
                <TrophyOutlined style={{ marginRight: 8, color: "#faad14" }} />
                Historique de progression
              </Title>
              <Timeline>
                <Timeline.Item>
                  {new Date().toLocaleDateString()} — Niveau actuel : {levelDefinitions[selectedUser.level]?.label || selectedUser.level}
                </Timeline.Item>
                {selectedUser.exercises_completed > 0 && (
                  <Timeline.Item>
                    {new Date().toLocaleDateString()} — {selectedUser.exercises_completed} exercice(s) complété(s)
                  </Timeline.Item>
                )}
                {selectedUser.points > 0 && (
                  <Timeline.Item>
                    {new Date().toLocaleDateString()} — {selectedUser.points} points accumulés
                  </Timeline.Item>
                )}
              </Timeline>
            </>
          )}
        </Modal>
      </Card>
    </div>
  );
}
