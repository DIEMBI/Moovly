import React, { useState, useEffect } from "react"; 
import {
  DashboardOutlined,
  UserOutlined,
  PlaySquareOutlined,
  NotificationOutlined,
  SettingOutlined,
  OrderedListOutlined,
  QuestionCircleOutlined,
  BellOutlined,
  VideoCameraOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
  WarningOutlined,
  CloseCircleOutlined,
  RocketOutlined,
  FireOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { Layout, Menu, theme, Badge, Avatar, List, Dropdown, message, Button } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom"; 
import { isAdmin } from "../utils/auth";
import { hasActiveSubscription, hasPremiumSubscription } from "../utils/subscription";
import api, { auth } from "../config/api";
import { useNotifications } from "../context/NotificationContext";

import dumbbell from "../assets/dumbbell.png";
import profil from "../assets/profil.png";

import UserProfile from "./UserProfile";
import UserManagement from "./UserManagement";
import PopularUsers from "./PopularUsers";
import Levels from "./Levels";
import Exercise from "./Exercise";
import Favorites from "./Favorites";
import ExerciseManagement from "./ExerciseManagement";
import VideoManagement from "./VideoManagement";
import PopularVideos from "./PopularVideos";
import Table from "./Table";
import UserSubscription from "./UserSubscription";
import AddSubscription from "./AddSubscription";
import Notification from "./Notification";
import AdminNotificationManagement from "./AdminNotificationManagement";
import AdminFeedbackManagement from "./AdminFeedbackManagement";
import HelpAndSupport from "./HelpAndSupport";
import Guide from "./Guide";
import Videos from "./Videos";
import Privacy from "./Privacy";
import Terms from "./Terms";
import Nutrition from "./Nutrition";
import Coaching from "./Coaching";

const { Header, Sider, Content } = Layout;

const siderStyle = {
  overflow: "auto",
  height: "100vh",
  position: "sticky",
  top: 0,
  bottom: 0,
  backgroundColor: "white",
};

// Fonction pour générer les items du menu selon le rôle
const getMenuItems = (userIsAdmin, hasSubscription = false, hasPremium = false) => {
  const baseItems = [
    { key: "1", icon: <DashboardOutlined />, label: "Tableau de bord" },
    {
      key: "3",
      icon: <OrderedListOutlined />,
      label: "Niveau",
      children: [
        { key: "3-1", label: "Niveaux" },
        { key: "3-2", label: "Exercice" },
        ...(userIsAdmin ? [{ key: "3-3", label: "Gestion des exercices" }] : []),
      ],
    },
    {
      key: "4",
      icon: <PlaySquareOutlined />,
      label: "Vidéos",
      children: [
        { key: "4-1", label: "Vidéos populaires" },
        // Ne pas afficher "Mes favoris" pour les admins et les utilisateurs gratuits
        ...(!userIsAdmin && hasSubscription ? [{ key: "4-3", label: "Mes favoris" }] : []),
        ...(userIsAdmin ? [{ key: "4-2", label: "Gestion des vidéos" }] : []),
      ],
    },
    {
      key: "5",
      icon: <SettingOutlined />,
      label: "Abonnements",
      children: [
        { key: "5-1", label: "Abonnement utilisateur" },
        ...(userIsAdmin ? [{ key: "5-2", label: "Ajouter un abonnement" }] : []),
      ],
    },
    // Nutrition avancée - seulement pour Premium (pas pour admins)
    ...(hasPremium && !userIsAdmin ? [{ key: "8", icon: <FireOutlined />, label: "Nutrition avancée" }] : []),
    // Coaching personnalisé - seulement pour Premium (pas pour admins)
    ...(hasPremium && !userIsAdmin ? [{ key: "9", icon: <TrophyOutlined />, label: "Coaching personnalisé" }] : []),
      {
      key: "6",
      icon: <NotificationOutlined />,
      label: "Notifications",
      children: [
        { key: "6-1", label: "Mes notifications" },
        ...(userIsAdmin ? [
          { key: "6-2", label: "Gestion des notifications" },
          { key: "6-3", label: "Gestion des avis" },
        ] : []),
      ],
    },
    { key: "7", icon: <QuestionCircleOutlined />, label: "Aide et support" },
  ];

  // Ajouter la section gestion des utilisateurs seulement pour les admins
  if (userIsAdmin) {
    baseItems.splice(1, 0, {
      key: "2",
      icon: <UserOutlined />,
      label: "Gestion des utilisateurs",
      children: [
        { key: "2-1", label: "Utilisateurs" },
        { key: "2-2", label: "Utilisateurs populaires" },
      ],
    });
  } else {
    // Pour les utilisateurs simples, ajouter "Utilisateurs populaires" seulement s'ils ont un abonnement
    if (hasSubscription) {
      baseItems.splice(1, 0, {
        key: "2",
        icon: <UserOutlined />,
        label: "Communauté",
        children: [
          { key: "2-2", label: "Utilisateurs populaires" },
        ],
      });
    }
  }

  return baseItems;
};

const notifications = [
  {
    type: "success",
    title: "Félicitations ! Nouveau record battu",
    message: "Vous avez battu votre record de squat avec 120kg !",
    time: "Il y a 2h",
    icon: <CheckCircleOutlined style={{ color: "#52c41a" }} />,
  },
  {
    type: "info",
    title: "Nouveau défi disponible",
    message: 'Le défi "30 jours de yoga" est maintenant disponible',
    time: "Il y a 4h",
    icon: <InfoCircleOutlined style={{ color: "#1890ff" }} />,
  },
  {
    type: "warning",
    title: "Rappel d'entraînement",
    message: "N'oubliez pas votre séance de cardio aujourd'hui",
    time: "Il y a 6h",
    icon: <WarningOutlined style={{ color: "#faad14" }} />,
  },
  {
    type: "error",
    title: "Abonnement expire bientôt",
    message: "Votre abonnement premium expire dans 7 jours",
    time: "Il y a 1 jour",
    icon: <CloseCircleOutlined style={{ color: "#f5222d" }} />,
  },
  {
    type: "update",
    title: "Mise à jour disponible",
    message: "Découvrez la nouvelle version de Moovly avec suivi nutrition",
    time: "Il y a 2 jours",
    icon: <RocketOutlined style={{ color: "#722ed1" }} />,
  },
  {
    type: "community",
    title: "Activité communautaire",
    message: "Votre ami Awa a aussi terminé sa séance de cardio",
    time: "Il y a 10 min",
    icon: <FireOutlined style={{ color: "#fa541c" }} />,
  },
  {
    type: "video",
    title: "Nouvelle vidéo ajoutée",
    message: "Une nouvelle séance HIIT est disponible dans la section Vidéos",
    time: "Il y a 30 min",
    icon: <VideoCameraOutlined style={{ color: "#442c67ff" }} />,
  },
];

const Dashboard = () => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const [selectedKey, setSelectedKey] = useState("1");
  const [user, setUser] = useState(null);
  const [userIsAdmin, setUserIsAdmin] = useState(false);
  const [hasSubscription, setHasSubscription] = useState(false);
  const [hasPremium, setHasPremium] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);
  const navigate = useNavigate();
  const { unreadCount } = useNotifications();

  // Détecter si on est sur mobile
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 992;
      const small = window.innerWidth < 768;
      setIsMobile(mobile);
      setIsSmallScreen(small);
      if (mobile && !collapsed) {
        setCollapsed(true);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Vérifier au chargement

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    fetchUserData();
    checkSubscription();
    
    // Écouter les événements de navigation vers l'abonnement
    const handleNavigateToSubscription = () => {
      setSelectedKey("5-1");
    };
    
    window.addEventListener('navigateToSubscription', handleNavigateToSubscription);
    
    return () => {
      window.removeEventListener('navigateToSubscription', handleNavigateToSubscription);
    };
  }, []);

  // Mettre à jour le menu quand l'abonnement ou le statut admin change
  useEffect(() => {
    setMenuItems(getMenuItems(userIsAdmin, hasSubscription, hasPremium));
  }, [userIsAdmin, hasSubscription, hasPremium]);

  const checkSubscription = async () => {
    try {
      const subscription = await hasActiveSubscription();
      setHasSubscription(subscription);
      
      // Vérifier si l'utilisateur a un abonnement Premium
      const premium = await hasPremiumSubscription();
      setHasPremium(premium);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'abonnement:', error);
      setHasSubscription(false);
      setHasPremium(false);
    }
  };

  // Vérifier l'accès quand selectedKey change
  useEffect(() => {
    if (user) {
      const adminOnlyKeys = ['2-1', '4-2', '5-2'];
      if (!userIsAdmin && adminOnlyKeys.includes(selectedKey)) {
        message.warning("Vous n'avez pas accès à cette section");
        setSelectedKey("1");
      }
    }
  }, [selectedKey, userIsAdmin, user]);

  const fetchUserData = async () => {
    try {
      // Essayer d'abord de récupérer depuis le localStorage
      let userData = auth.user();
      
      // Si pas dans le localStorage, récupérer depuis l'API
      if (!userData) {
        userData = await api.get("/user");
        if (userData) {
          auth.setUser(userData);
          // Mettre à jour aussi dans le state
        }
      }
      
      setUser(userData);
      setUserIsAdmin(userData?.role === 'admin');
      
      // Si l'utilisateur essaie d'accéder à une section admin sans être admin, rediriger
      const adminOnlyKeys = ['2-1', '4-2', '5-2'];
      if (!userData || userData.role !== 'admin') {
        if (adminOnlyKeys.includes(selectedKey)) {
          message.warning("Vous n'avez pas accès à cette section");
          setSelectedKey("1");
        }
      }
    } catch (error) {
      console.error("Erreur lors du chargement des données utilisateur:", error);
      // Rediriger vers login si non authentifié
      if (error.message.includes('401') || error.message.includes('non autorisé')) {
        navigate("/login");
      }
    }
  }; 

  const renderContent = () => {
    // Vérifier l'accès aux sections admin
    const adminOnlyKeys = ['2-1', '4-2', '5-2'];
    if (adminOnlyKeys.includes(selectedKey) && !userIsAdmin) {
      return (
        <div style={{ padding: 20, textAlign: 'center' }}>
          <h2>Accès refusé</h2>
          <p>Vous n'avez pas les permissions nécessaires pour accéder à cette section.</p>
        </div>
      );
    }

    switch (selectedKey) {
      case "1":
        return <Table />;
      case "2-1":
        return userIsAdmin ? <UserManagement /> : null;
      case "2-2":
        // Vérifier l'accès avant d'afficher PopularUsers
        if (!userIsAdmin && !hasSubscription) {
          return (
            <div style={{ padding: 20, textAlign: 'center' }}>
              <h2>Accès réservé aux abonnés</h2>
              <p>Cette fonctionnalité est disponible uniquement pour les utilisateurs avec un abonnement Basic ou Premium.</p>
              <Button type="primary" onClick={() => setSelectedKey("5-1")}>
                Voir les abonnements
              </Button>
            </div>
          );
        }
        return <PopularUsers />;
      case "3-1":
        return <Levels />;
      case "3-2":
        return <Exercise />;
      case "3-3":
        return userIsAdmin ? <ExerciseManagement /> : null;
      case "4-1":
        return <PopularVideos />;
      case "4-2":
        return userIsAdmin ? <VideoManagement /> : null;
      case "4-3":
        return <Favorites />;
      case "5-1":
        return <UserSubscription key="user-subscription" />;
      case "5-2":
        return userIsAdmin ? <AddSubscription /> : null;
      case "8":
        // Vérifier l'accès à la nutrition avancée
        if (!userIsAdmin && !hasPremium) {
          return (
            <div style={{ padding: 20, textAlign: 'center' }}>
              <h2>Accès Premium requis</h2>
              <p>La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement pour accéder à cette fonctionnalité.</p>
              <Button type="primary" onClick={() => setSelectedKey("5-1")}>
                Voir les abonnements
              </Button>
            </div>
          );
        }
        return <Nutrition />;
      case "9":
        // Vérifier l'accès au coaching personnalisé
        if (!userIsAdmin && !hasPremium) {
          return (
            <div style={{ padding: 20, textAlign: 'center' }}>
              <h2>Accès Premium requis</h2>
              <p>Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement pour accéder à cette fonctionnalité.</p>
              <Button type="primary" onClick={() => setSelectedKey("5-1")}>
                Voir les abonnements
              </Button>
            </div>
          );
        }
        return <Coaching />;
      case "6-1":
        return <Notification />;
      case "6-2":
        return userIsAdmin ? <AdminNotificationManagement /> : null;
      case "6-3":
        return userIsAdmin ? <AdminFeedbackManagement /> : null;
      case "7":
        return <HelpAndSupport setSelectedKey={setSelectedKey} />;
      case "7-1":
        return <Guide setSelectedKey={setSelectedKey} />;
      case "7-2":
        return <Videos setSelectedKey={setSelectedKey} />;
      case "7-3":
        return <Privacy setSelectedKey={setSelectedKey} />;
      case "7-4":
        return <Terms setSelectedKey={setSelectedKey} />;
      case "profile":
        return <UserProfile setSelectedKey={setSelectedKey} />;   
      default:
        return <div style={{ padding: 20 }}>Sélectionnez un menu</div>;
    }
  };

  const notificationMenu = (
    <div
      style={{
        width: "100%",
        maxWidth: isSmallScreen ? "calc(100vw - 40px)" : 300,
        maxHeight: isSmallScreen ? "calc(100vh - 100px)" : 400,
        overflowY: "auto",
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
      className="notification-menu"
    >
      <List
        itemLayout="horizontal"
        dataSource={notifications}
        renderItem={(item) => (
          <List.Item style={{ 
            padding: isSmallScreen ? "8px 10px" : "10px 15px",
            borderBottom: "1px solid #f0f0f0"
          }}>
            <List.Item.Meta
              avatar={item.icon}
              title={
                <span style={{ 
                  fontWeight: "bold", 
                  fontSize: isSmallScreen ? 13 : 14,
                  wordBreak: "break-word"
                }}>
                  {item.title}
                </span>
              }
              description={
                <div>
                  <div style={{ 
                    fontSize: isSmallScreen ? 12 : 13,
                    wordBreak: "break-word"
                  }}>{item.message}</div>
                  <div style={{ 
                    fontSize: isSmallScreen ? 11 : 12, 
                    color: "#999",
                    marginTop: 4
                  }}>{item.time}</div>
                </div>
              }
            />
          </List.Item>
        )}
      />
    </div>
  );

  const profileMenu = (
    <div
      style={{
        width: "100%",
        maxWidth: isSmallScreen ? "calc(100vw - 40px)" : 220,
        padding: isSmallScreen ? "12px" : "15px",
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
      className="profile-menu"
    >
      <div style={{ display: "flex", alignItems: "center", marginBottom: 15 }}>
        <Avatar src={profil} size={50} />
        <div style={{ marginLeft: 12 }}>
          <div style={{ fontWeight: "bold", fontSize: 16 }}>
            {user?.name || `${user?.first_name || ''} ${user?.last_name || ''}`.trim() || user?.username || 'Utilisateur'}
          </div>
          <div style={{ fontSize: 13, color: "#888" }}>{user?.email || ''}</div>
          {userIsAdmin && (
            <div style={{ fontSize: 12, color: "#ff4d4f", fontWeight: "bold" }}>Administrateur</div>
          )}
        </div>
      </div>

      <div style={{ borderTop: "1px solid #f0f0f0", margin: "10px 0" }} />

      <Menu
        items={[
          {
            key: "profile",
            label: "Mon profil",
            onClick: () => {
              setSelectedKey("profile"); 
            },
          },
          {
            key: "logout",
            label: "Déconnexion",
            onClick: async () => {
              try {
                await auth.logout();
              } catch (error) {
                console.error("Erreur lors de la déconnexion:", error);
              }
              navigate("/login");
            },
          },
        ]}
        style={{ border: "none" }}
      />
    </div>
  );

  return (
    <Layout hasSider>
      <Sider 
        style={siderStyle} 
        width={256}
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        collapsedWidth={0}
        trigger={null}
        className="dashboard-sider"
        defaultCollapsed={isMobile}
      >
        <div
          style={{
            padding: "16px",
            textAlign: "center",
            borderBottom: "1px solid #f0f0f0",
            position: "sticky",
            top: 0,
            zIndex: 10,
            background: "white",
          }}
        >
          {!collapsed && (
            <>
              <img
                src={dumbbell}
                alt="Moovly Logo"
                style={{ width: "50px", height: "50px", margin: "0 auto 8px auto" }}
              />
              <div
                style={{
                  color: "black",
                  fontWeight: "bold",
                  marginBottom: "4px",
                }}
              >
                Moovly
              </div>
            </>
          )}
        </div>

        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={(e) => {
            // Vérifier l'accès avant de changer de section
            const adminOnlyKeys = ['2-1', '4-2', '5-2'];
            if (adminOnlyKeys.includes(e.key) && !userIsAdmin) {
              message.warning("Vous n'avez pas accès à cette section");
              return;
            }
            setSelectedKey(e.key);
            // Fermer le menu automatiquement sur mobile
            if (isMobile) {
              setCollapsed(true);
            }
          }}
          style={{ border: "none" }}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1000,
            padding: "0 16px",
            background: colorBgContainer,
            boxShadow: "0 1px 4px rgba(0,21,41,.08)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
          className="dashboard-header"
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 48,
              height: 48,
            }}
            className="menu-toggle-btn"
          />
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <Dropdown
            menu={{ items: [] }}
            popupRender={() => notificationMenu}
            placement={isSmallScreen ? "bottom" : "bottomRight"}
            trigger={["click"]}
            overlayStyle={{
              maxWidth: isSmallScreen ? "calc(100vw - 20px)" : "none"
            }}
          >
            <Badge count={unreadCount} offset={[10, 0]}>
              <BellOutlined style={{ fontSize: "20px", cursor: "pointer" }} />
            </Badge>
          </Dropdown>

          <Dropdown 
            menu={{ items: [] }}
            popupRender={() => profileMenu}
            placement={isSmallScreen ? "bottom" : "bottomRight"}
            trigger={["click"]}
            overlayStyle={{
              maxWidth: isSmallScreen ? "calc(100vw - 20px)" : "none"
            }}
          >
            <Avatar src={profil} size={40} style={{ cursor: "pointer" }} />
          </Dropdown>
          </div>
        </Header>

        <Content style={{ margin: 20 }} className="dashboard-content">
          <div key={selectedKey}>
            {renderContent()}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default Dashboard;
