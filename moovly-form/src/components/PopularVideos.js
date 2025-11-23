import React, { useState, useEffect } from "react";
import {
  PlayCircleOutlined,
  HeartOutlined,
  HeartFilled,
  FireOutlined,
  VideoCameraOutlined,
  CrownOutlined,
  RocketOutlined,
} from "@ant-design/icons";
import {
  Card,
  Row,
  Col,
  List,
  Avatar,
  Tag,
  Button,
  Typography,
  Input,
  Select,
  Modal,
  message,
  Rate,
  Space,
  Divider,
  Empty,
} from "antd";
import { useVideos } from "../context/VideoContext";
import UpgradeBanner from "./UpgradeBanner";
import api, { getUser } from "../config/api";
import { hasActiveSubscription, hasBasicSubscription, hasPremiumSubscription } from "../utils/subscription"; 

const { Title, Text, Paragraph } = Typography;
const { Search, TextArea } = Input;
const { Option } = Select;

const PopularVideos = () => {
  const { videos } = useVideos(); 
  const [searchText, setSearchText] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewTimer, setPreviewTimer] = useState(null);
  const [showUpgradeMessage, setShowUpgradeMessage] = useState(false);
  const [favorites, setFavorites] = useState({}); // { videoId: true/false }
  const [ratingsModalVisible, setRatingsModalVisible] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [userRating, setUserRating] = useState(null);
  const [ratingValue, setRatingValue] = useState(0);
  const [ratingComment, setRatingComment] = useState("");
  const [isFreeUser, setIsFreeUser] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isBasicUser, setIsBasicUser] = useState(false);
  const [isPremiumUser, setIsPremiumUser] = useState(false);

  const videoCategories = [
    { id: "hiit", name: "HIIT & Transformation", icon: <FireOutlined /> },
    { id: "musculation", name: "Musculation & Force", icon: <FireOutlined /> },
    { id: "yoga", name: "Yoga & Bien-être", icon: <FireOutlined /> },
  ];

  const filteredVideos = videos.filter(
    (video) =>
      video.title.toLowerCase().includes(searchText.toLowerCase()) &&
      (filterCategory === "all" || video.category === filterCategory)
  );

  // Convertir une URL YouTube en URL d'embed
  const convertToEmbedUrl = (url) => {
    if (!url) return '';
    
    // Si c'est déjà une URL d'embed, la retourner telle quelle
    if (url.includes('youtube.com/embed/')) {
      return url;
    }
    
    // Extraire l'ID de la vidéo depuis différentes formats d'URL YouTube
    let videoId = '';
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /youtube\.com\/.*[?&]v=([^&\n?#]+)/,
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        videoId = match[1];
        break;
      }
    }
    
    if (!videoId) {
      return url; // Retourner l'URL originale si on ne peut pas extraire l'ID
    }
    
    // Construire l'URL d'embed avec start=0
    return `https://www.youtube.com/embed/${videoId}?start=0&autoplay=1&rel=0`;
  };

  const handleWatch = async (video) => {
    try {
      console.log('🎬 Tentative de regarder la vidéo:', {
        video_id: video.id,
        video_title: video.title,
        is_exclusive: video.is_exclusive,
      });
      
      // Vérifier l'accès à la vidéo via l'API
      const response = await api.get(`/videos/${video.id}`);
      console.log('📹 Réponse de l\'API vidéo:', response);
      const videoData = response.video || response;
      
      // Vérifier si c'est le mode preview
      if (response.preview_mode) {
        setIsPreviewMode(true);
        setShowUpgradeMessage(false);
        
        // Construire l'URL YouTube avec start=0 pour commencer au début
        const youtubeUrl = videoData.youtube_url || videoData.youtubeUrl;
        const embedUrl = convertToEmbedUrl(youtubeUrl);
        setCurrentVideoUrl(embedUrl);
        setIsModalVisible(true);
        
        // Démarrer le timer pour arrêter après 30 secondes
        const timer = setTimeout(() => {
          setShowUpgradeMessage(true);
          // Arrêter la vidéo en changeant l'URL (force le rechargement)
          setCurrentVideoUrl(''); // Vide pour forcer l'arrêt
          setTimeout(() => {
            setCurrentVideoUrl(embedUrl); // Remettre l'URL mais la vidéo sera arrêtée
          }, 100);
        }, 30000); // 30 secondes
        
        setPreviewTimer(timer);
      } else {
        // Mode normal : accès complet
        setIsPreviewMode(false);
        setShowUpgradeMessage(false);
        const youtubeUrl = videoData.youtube_url || videoData.youtubeUrl;
        const embedUrl = convertToEmbedUrl(youtubeUrl);
        setCurrentVideoUrl(embedUrl);
        setIsModalVisible(true);
        
        // Rafraîchir le compteur de vidéos après avoir regardé une vidéo
        // Le backend a déjà enregistré la vue, on attend un peu pour s'assurer que c'est bien enregistré
        console.log('✅ Vidéo ouverte, déclenchement de l\'événement videoWatched...');
        setTimeout(() => {
          console.log('📢 Émission de l\'événement videoWatched');
          window.dispatchEvent(new CustomEvent('videoWatched'));
        }, 500);
      }
    } catch (error) {
      if (error.response?.status === 403) {
        const errorMessage = error.response?.data?.message || 'Accès refusé';
        message.warning(errorMessage);
        // Si c'est une erreur d'upgrade, on pourrait rediriger vers la page d'abonnement
        if (error.response?.data?.upgrade_required) {
          // Rafraîchir le compteur même en cas d'erreur (au cas où la vue aurait été partiellement enregistrée)
          console.log('⚠️ Erreur 403, déclenchement de l\'événement videoWatched pour rafraîchir...');
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent('videoWatched'));
          }, 500);
          // Optionnel : rediriger vers la page d'abonnement
          // window.location.href = '/dashboard#subscription';
        }
      } else {
        message.error('Erreur lors du chargement de la vidéo');
      }
    }
  };

  // Vérifier le rôle et l'abonnement de l'utilisateur
  useEffect(() => {
    const checkUserStatus = async () => {
      const user = getUser();
      const admin = user && user.role === 'admin';
      setIsAdmin(admin);
      
      if (!admin) {
        const hasSubscription = await hasActiveSubscription();
        setIsFreeUser(!hasSubscription);
        
        if (hasSubscription) {
          const isBasic = await hasBasicSubscription();
          const isPremium = await hasPremiumSubscription();
          setIsBasicUser(isBasic);
          setIsPremiumUser(isPremium);
        } else {
          setIsBasicUser(false);
          setIsPremiumUser(false);
        }
      } else {
        setIsFreeUser(false);
        setIsBasicUser(false);
        setIsPremiumUser(false);
      }
    };
    
    checkUserStatus();
  }, []);

  // Charger l'état des favoris au montage
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const favoritesMap = {};
        for (const video of videos) {
          try {
            const response = await api.get(`/videos/${video.id}/is-favorite`);
            favoritesMap[video.id] = response.is_favorite || false;
          } catch (error) {
            favoritesMap[video.id] = false;
          }
        }
        setFavorites(favoritesMap);
      } catch (error) {
        console.error('Erreur lors du chargement des favoris:', error);
      }
    };

    if (videos.length > 0 && !isAdmin && !isFreeUser) {
      loadFavorites();
    }
  }, [videos, isAdmin, isFreeUser]);

  const handleFavorite = async (video) => {
    try {
      const response = await api.post(`/videos/${video.id}/toggle-favorite`);
      
      // Mettre à jour l'état local
      setFavorites(prev => ({
        ...prev,
        [video.id]: response.is_favorite
      }));

      // Afficher le message de succès
      if (response.is_favorite) {
        message.success(`✅ ${response.message}`);
      } else {
        message.info(`📋 ${response.message}`);
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout aux favoris:', error);
      if (error.response?.status === 401) {
        message.error('Vous devez être connecté pour ajouter aux favoris');
      } else {
        message.error('Erreur lors de l\'ajout aux favoris');
      }
    }
  };

  const handleShowRatings = async (video) => {
    setSelectedVideo(video);
    setRatingsModalVisible(true);
    
    try {
      // Charger les avis de la vidéo
      const response = await api.get(`/videos/${video.id}/ratings`);
      setRatings(response.ratings || []);
      
      const currentUser = JSON.parse(localStorage.getItem('user'));
      const myRating = response.ratings?.find(r => r.user_id === currentUser?.id);
      setUserRating(myRating || null);
      
      if (myRating) {
        setRatingValue(myRating.rating);
        setRatingComment(myRating.comment || "");
      } else {
        setRatingValue(0);
        setRatingComment("");
      }
    } catch (error) {
      console.error('Erreur lors du chargement des avis:', error);
      message.error('Erreur lors du chargement des avis');
    }
  };

  const handleSubmitRating = async () => {
    if (!selectedVideo || ratingValue === 0) {
      message.warning('Veuillez sélectionner une note (1 à 5 étoiles)');
      return;
    }

    try {
      const response = await api.post(`/videos/${selectedVideo.id}/rate`, {
        rating: ratingValue,
        comment: ratingComment,
      });
      
      message.success(response.message || 'Merci pour votre avis !');
      
      // Recharger les avis
      const ratingsResponse = await api.get(`/videos/${selectedVideo.id}/ratings`);
      setRatings(ratingsResponse.ratings || []);
      
      const currentUser = JSON.parse(localStorage.getItem('user'));
      const myRating = ratingsResponse.ratings?.find(r => r.user_id === currentUser?.id);
      setUserRating(myRating || null);
      
      // Mettre à jour la vidéo dans la liste
      const updatedVideo = await api.get(`/videos/${selectedVideo.id}`);
      const videoIndex = videos.findIndex(v => v.id === selectedVideo.id);
      if (videoIndex !== -1) {
        videos[videoIndex] = { ...videos[videoIndex], ...updatedVideo };
      }
      setSelectedVideo({ ...selectedVideo, ...updatedVideo });
    } catch (error) {
      console.error('Erreur lors de l\'envoi de l\'avis:', error);
      message.error(error.message || 'Erreur lors de l\'envoi de l\'avis');
    }
  };

  const handleDeleteRating = async () => {
    if (!selectedVideo) return;

    try {
      await api.delete(`/videos/${selectedVideo.id}/rating`);
      message.success('Votre avis a été supprimé');
      
      // Recharger les avis
      const ratingsResponse = await api.get(`/videos/${selectedVideo.id}/ratings`);
      setRatings(ratingsResponse.ratings || []);
      setUserRating(null);
      setRatingValue(0);
      setRatingComment("");
      
      // Mettre à jour la vidéo dans la liste
      const updatedVideo = await api.get(`/videos/${selectedVideo.id}`);
      const videoIndex = videos.findIndex(v => v.id === selectedVideo.id);
      if (videoIndex !== -1) {
        videos[videoIndex] = { ...videos[videoIndex], ...updatedVideo };
      }
      setSelectedVideo({ ...selectedVideo, ...updatedVideo });
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'avis:', error);
      message.error(error.message || 'Erreur lors de la suppression de l\'avis');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <Title level={2} style={{ color: "#1890ff" }}>
        <VideoCameraOutlined /> Vidéos Populaires
      </Title>

      <UpgradeBanner />

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Search
            placeholder="Rechercher une vidéo..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: "100%" }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Select
            value={filterCategory}
            onChange={setFilterCategory}
            style={{ width: "100%" }}
          >
            <Option value="all">Toutes catégories</Option>
            {videoCategories.map((cat) => (
              <Option key={cat.id} value={cat.name}>
                {cat.icon} {cat.name}
              </Option>
            ))}
          </Select>
        </Col>
      </Row>

      
      <Row gutter={[16, 16]}>
        {filteredVideos.map((video) => (
          <Col xs={24} lg={12} key={video.id}>
            <Card
              title={
                <Space>
                  <Text strong>{video.title}</Text>
                  {video.is_exclusive && (
                    <Tag color="gold">Premium</Tag>
                  )}
                </Space>
              }
              extra={<Text type="secondary">{video.duration}</Text>}
              actions={(() => {
                const actions = [
                  <Button
                    key="watch"
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    onClick={() => handleWatch(video)}
                  >
                    Regarder
                  </Button>
                ];
                
                // Ne pas afficher le bouton "Favoris" pour :
                // - Les admins
                // - Les utilisateurs gratuits
                // - Les utilisateurs Basic sur les vidéos Premium
                const canShowFavorite = !isAdmin && !isFreeUser && !(isBasicUser && video.is_exclusive);
                
                if (canShowFavorite) {
                  actions.push(
                    <Button
                      key="favorite"
                      icon={favorites[video.id] ? <HeartFilled style={{ color: '#eb2f96' }} /> : <HeartOutlined />}
                      onClick={() => handleFavorite(video)}
                      type={favorites[video.id] ? 'default' : 'default'}
                    >
                      {favorites[video.id] ? 'Favori' : 'Favoris'}
                    </Button>
                  );
                }
                
                return actions;
              })()}
            >
              <List.Item.Meta
                avatar={
                  <Avatar size={64} style={{ backgroundColor: "#1890ff" }}>
                    <FireOutlined />
                  </Avatar>
                }
                title={<Text>{video.instructor}</Text>}
                description={
                  <Paragraph ellipsis={{ rows: 3 }}>
                    {video.description}
                  </Paragraph>
                }
              />
              {/* Ne pas afficher les avis pour les utilisateurs gratuits */}
              {!isFreeUser && (
                <div style={{ marginTop: 8, cursor: 'pointer' }} onClick={() => handleShowRatings(video)}>
                  <Rate disabled value={video.rating || 0} />
                  <Text type="secondary"> ({video.reviews || 0} avis)</Text>
                  <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
                    Cliquez pour voir les avis
                  </Text>
                </div>
              )}
              <div style={{ marginTop: 8 }}>
                {video.interactiveFeatures?.map((feat, idx) => (
                  <Tag color="green" key={idx}>
                    {feat}
                  </Tag>
                ))}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      
      <Modal
        open={isModalVisible} 
        title={
          <Space>
            <Text>Lecture vidéo</Text>
            {isPreviewMode && (
              <Tag color="gold">Aperçu Premium (30s)</Tag>
            )}
          </Space>
        }
        footer={null}
        onCancel={() => {
          setIsModalVisible(false);
          setCurrentVideoUrl("");
          setIsPreviewMode(false);
          setShowUpgradeMessage(false);
          // Nettoyer le timer si présent
          if (previewTimer) {
            clearTimeout(previewTimer);
            setPreviewTimer(null);
          }
        }}
        width="90%"
        maxWidth={800}
        centered
        destroyOnHidden={false}
        getContainer={false}
        afterClose={() => {
          setCurrentVideoUrl("");
          setIsPreviewMode(false);
          setShowUpgradeMessage(false);
          if (previewTimer) {
            clearTimeout(previewTimer);
            setPreviewTimer(null);
          }
        }}
      >
        {showUpgradeMessage ? (
          <div style={{ padding: 40, textAlign: 'center' }}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <CrownOutlined style={{ fontSize: 64, color: '#faad14', marginBottom: 16 }} />
                <Title level={3}>Aperçu terminé</Title>
                <Text type="secondary" style={{ fontSize: 16, display: 'block', marginTop: 8 }}>
                  Vous avez visionné les 30 premières secondes de cette vidéo premium.
                </Text>
              </div>
              <div>
                <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 16 }}>
                  Passez à Premium pour accéder à la vidéo complète et à toutes les vidéos exclusives !
                </Text>
                <Button
                  type="primary"
                  size="large"
                  icon={<RocketOutlined />}
                  onClick={() => {
                    setIsModalVisible(false);
                    window.dispatchEvent(new CustomEvent('navigateToSubscription'));
                  }}
                >
                  Passer à Premium
                </Button>
              </div>
            </Space>
          </div>
        ) : currentVideoUrl ? (
          <div>
            {isPreviewMode && (
              <div style={{ 
                padding: 12, 
                background: '#fff7e6', 
                border: '1px solid #ffd591',
                borderRadius: 4,
                marginBottom: 16,
                textAlign: 'center'
              }}>
                <Text type="warning">
                  <CrownOutlined /> Aperçu de 30 secondes - Passez à Premium pour voir la suite
                </Text>
              </div>
            )}
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe
                key={currentVideoUrl}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                src={currentVideoUrl}
                title="YouTube Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        ) : (
          <div style={{ padding: 20, textAlign: 'center' }}>
            <Text type="secondary">Aucune vidéo à afficher</Text>
          </div>
        )}
      </Modal>

      {/* Modal pour les avis - Ne pas afficher pour les utilisateurs gratuits */}
      {!isFreeUser && (
      <Modal
        open={ratingsModalVisible}
        title={
          <Space>
            <Text strong>Avis et notes</Text>
            {selectedVideo && (
              <>
                <Rate disabled value={selectedVideo.rating || 0} />
                <Text type="secondary">({selectedVideo.reviews || 0} avis)</Text>
              </>
            )}
          </Space>
        }
        onCancel={() => {
          setRatingsModalVisible(false);
          setSelectedVideo(null);
          setRatings([]);
          setUserRating(null);
          setRatingValue(0);
          setRatingComment("");
        }}
        footer={null}
        width={700}
      >
        {selectedVideo && (
          <div>
            {/* Formulaire pour noter */}
            <div style={{ marginBottom: 24, padding: 16, background: '#f5f5f5', borderRadius: 8 }}>
              <Text strong style={{ display: 'block', marginBottom: 12 }}>
                {userRating ? 'Modifier votre avis' : 'Donner votre avis'}
              </Text>
              <div style={{ marginBottom: 12 }}>
                <Text>Note : </Text>
                <Rate
                  value={ratingValue}
                  onChange={setRatingValue}
                  style={{ marginLeft: 8 }}
                />
              </div>
              <TextArea
                placeholder="Votre commentaire (optionnel)"
                value={ratingComment}
                onChange={(e) => setRatingComment(e.target.value)}
                rows={3}
                maxLength={1000}
                style={{ marginBottom: 12 }}
              />
              <Space>
                <Button type="primary" onClick={handleSubmitRating}>
                  {userRating ? 'Modifier' : 'Envoyer'}
                </Button>
                {userRating && (
                  <Button danger onClick={handleDeleteRating}>
                    Supprimer mon avis
                  </Button>
                )}
              </Space>
            </div>

            <Divider />

            {/* Liste des avis */}
            <div>
              <Text strong style={{ display: 'block', marginBottom: 16 }}>
                Tous les avis ({ratings.length})
              </Text>
              {ratings.length === 0 ? (
                <Empty description="Aucun avis pour le moment" />
              ) : (
                <List
                  dataSource={ratings}
                  renderItem={(rating) => (
                    <List.Item>
                      <List.Item.Meta
                        avatar={
                          <Avatar style={{ backgroundColor: '#1890ff' }}>
                            {rating.user?.first_name?.[0] || rating.user?.username?.[0] || 'U'}
                          </Avatar>
                        }
                        title={
                          <Space>
                            <Text strong>
                              {rating.user?.first_name} {rating.user?.last_name || rating.user?.username}
                            </Text>
                            <Rate disabled value={rating.rating} style={{ fontSize: 14 }} />
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              {new Date(rating.created_at).toLocaleDateString('fr-FR')}
                            </Text>
                          </Space>
                        }
                        description={
                          <div>
                            {rating.comment && (
                              <Paragraph style={{ marginBottom: 0 }}>{rating.comment}</Paragraph>
                            )}
                          </div>
                        }
                      />
                    </List.Item>
                  )}
                />
              )}
            </div>
          </div>
        )}
      </Modal>
      )}
    </div>
  );
};

export default PopularVideos;
