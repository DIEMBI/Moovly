import React, { useState, useEffect } from "react";
import {
  HeartFilled,
  PlayCircleOutlined,
  VideoCameraOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import {
  Card,
  Row,
  Col,
  Button,
  Typography,
  Tag,
  Space,
  Modal,
  message,
  Empty,
  Spin,
} from "antd";
import api from "../config/api";

const { Title, Text, Paragraph } = Typography;

const Favorites = () => {
  const [favoriteVideos, setFavoriteVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const videos = await api.get("/videos/favorites");
      setFavoriteVideos(videos);
    } catch (error) {
      console.error("Erreur lors du chargement des favoris:", error);
      if (error.response?.status === 401) {
        message.error("Vous devez être connecté pour voir vos favoris");
      } else {
        message.error("Erreur lors du chargement des favoris");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (videoId, videoTitle) => {
    try {
      await api.post(`/videos/${videoId}/toggle-favorite`);
      message.success(`✅ ${videoTitle} retiré des favoris`);
      loadFavorites(); // Recharger la liste
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      message.error("Erreur lors de la suppression des favoris");
    }
  };

  const handleWatch = async (video) => {
    try {
      const response = await api.get(`/videos/${video.id}`);
      const videoData = response.video || response;
      
      if (response.preview_mode) {
        message.warning("Aperçu de 30 secondes disponible. Passez à Premium pour voir la vidéo complète.");
      }
      
      // Convertir l'URL YouTube en URL d'embed
      const youtubeUrl = videoData.youtube_url || videoData.youtubeUrl;
      let embedUrl = youtubeUrl;
      
      if (youtubeUrl && !youtubeUrl.includes('youtube.com/embed/')) {
        const videoId = youtubeUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1];
        if (videoId) {
          embedUrl = `https://www.youtube.com/embed/${videoId}?start=0&autoplay=1&rel=0`;
        }
      }
      
      setCurrentVideoUrl(embedUrl);
      setIsModalVisible(true);
      
      // Rafraîchir le compteur de vidéos après avoir regardé une vidéo
      // Le backend a déjà enregistré la vue, on attend un peu pour s'assurer que c'est bien enregistré
      if (!response.preview_mode) {
        console.log('✅ Vidéo ouverte depuis favoris, déclenchement de l\'événement videoWatched...');
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('videoWatched'));
        }, 500);
      }
    } catch (error) {
      if (error.response?.status === 403) {
        message.warning(error.response?.data?.message || "Accès refusé");
        // Rafraîchir le compteur même en cas d'erreur (au cas où la vue aurait été partiellement enregistrée)
        if (error.response?.data?.upgrade_required) {
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent('videoWatched'));
          }, 500);
        }
      } else {
        message.error("Erreur lors du chargement de la vidéo");
      }
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 20, textAlign: "center" }}>
        <Spin size="large" />
        <p>Chargement de vos favoris...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <Title level={2} style={{ color: "#1890ff", marginBottom: 24 }}>
        <HeartFilled style={{ marginRight: 8, color: "#1890ff" }} />
        Mes Favoris
      </Title>

      {favoriteVideos.length === 0 ? (
        <Empty
          description="Aucune vidéo dans vos favoris"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button type="primary" onClick={() => window.location.hash = "4-1"}>
            Parcourir les vidéos
          </Button>
        </Empty>
      ) : (
        <Row gutter={[16, 16]}>
          {favoriteVideos.map((video) => (
            <Col xs={24} sm={12} lg={8} key={video.id}>
              <Card
                hoverable
                title={
                  <Space>
                    <Text strong>{video.title}</Text>
                    {video.is_exclusive && <Tag color="gold">Premium</Tag>}
                  </Space>
                }
                extra={
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => handleRemoveFavorite(video.id, video.title)}
                    title="Retirer des favoris"
                  />
                }
                actions={[
                  <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    onClick={() => handleWatch(video)}
                    block
                  >
                    Regarder
                  </Button>,
                ]}
              >
                <Space direction="vertical" style={{ width: "100%" }}>
                  <Text type="secondary">
                    <VideoCameraOutlined /> {video.instructor}
                  </Text>
                  {video.description && (
                    <Paragraph
                      ellipsis={{ rows: 2 }}
                      style={{ marginBottom: 0 }}
                    >
                      {video.description}
                    </Paragraph>
                  )}
                  <Space>
                    <Text type="secondary">👁️ {video.views || 0} vues</Text>
                    {video.likes && (
                      <Text type="secondary">❤️ {video.likes} likes</Text>
                    )}
                  </Space>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <Modal
        title="Lecture vidéo"
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setCurrentVideoUrl("");
        }}
        footer={null}
        width="90%"
        maxWidth={800}
        centered
      >
        {currentVideoUrl && (
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
            <iframe
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
              src={currentVideoUrl}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Favorites;

