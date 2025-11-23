import React, { useState, useEffect } from "react";
import {
  Card,
  List,
  Tag,
  Modal,
  Typography,
  Button,
  Space,
  Input,
  Spin,
  message,
  Select,
} from "antd";
import {
  PlayCircleOutlined,
  EnvironmentOutlined,
  FireOutlined,
  VideoCameraOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import api, { getUser } from "../config/api";

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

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

export default function Exercise({ selectedLevel }) {
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [levelFilter, setLevelFilter] = useState("all");

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    try {
      setLoading(true);
      const exercisesData = await api.get("/exercises");
      setExercises(exercisesData);
    } catch (error) {
      message.error("Erreur lors du chargement des exercices");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteExercise = async (exerciseId) => {
    try {
      const response = await api.post(`/exercises/${exerciseId}/complete`);
      
      // Vérifier si le niveau a été mis à jour
      if (response.level_up) {
        message.success(response.level_up_message || "Félicitations ! Vous avez progressé de niveau !", 5);
        // Rafraîchir les données utilisateur pour mettre à jour le niveau affiché
        window.location.reload(); // Recharger la page pour mettre à jour toutes les données
      } else {
        // Afficher le message approprié selon si c'est une répétition
        if (response.is_repeat) {
          const pointsInfo = response.points_earned < response.points_original 
            ? ` (${response.points_earned} points au lieu de ${response.points_original})`
            : '';
          message.success(
            `${response.message}${pointsInfo}`,
            4
          );
        } else {
          message.success(response.message || "Exercice complété avec succès !");
        }
        
        // Afficher les informations de progression vers le prochain niveau
        if (response.level_progress && !response.level_progress.is_max_level) {
          const progress = response.level_progress;
          const pointsNeeded = progress.points_needed_for_next_level;
          const nextLevel = progress.next_level_label;
          
          if (pointsNeeded > 0) {
            message.info(
              `Progression: ${progress.progress_percentage}% vers ${nextLevel}. Il vous reste ${pointsNeeded} points à obtenir.`,
              6
            );
          }
        }
      }
      
      await fetchExercises(); // Recharger les exercices
    } catch (error) {
      if (error.response?.status === 403) {
        message.warning(error.response?.data?.message || "Vous ne pouvez pas compléter cet exercice");
      } else {
        message.error(error.response?.data?.message || error.message || "Erreur lors de la complétion de l'exercice");
      }
    }
  };

  const filteredExercises = exercises.filter(
    (ex) => {
      const matchesSearch = ex.title?.toLowerCase().includes(searchText.toLowerCase()) ||
                           ex.description?.toLowerCase().includes(searchText.toLowerCase());
      const matchesLevel = (levelFilter === "all" || ex.level === levelFilter) &&
                          (!selectedLevel || ex.level === selectedLevel);
      return matchesSearch && matchesLevel;
    }
  );

  if (loading) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <Spin size="large" />
        <p>Chargement des exercices...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Title level={2} style={{ marginBottom: 24, color: "#1890ff" }}>
        <ThunderboltOutlined style={{ marginRight: 8 }} />
        Exercices disponibles
      </Title>

      <Card style={{ margin: 20 }}>
        <Space style={{ marginBottom: 20, width: '100%', justifyContent: 'space-between', flexWrap: 'wrap' }} direction="vertical" size="middle">
          <Space style={{ width: '100%', flexWrap: 'wrap' }} size="middle">
            <Input
              placeholder="Rechercher un exercice"
              allowClear
              size="middle"
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: '100%', maxWidth: 300, minWidth: 200 }}
            />
            <Select
              placeholder="Filtrer par niveau"
              allowClear
              value={levelFilter}
              style={{ width: '100%', maxWidth: 200, minWidth: 150 }}
              onChange={(value) => setLevelFilter(value || "all")}
            >
              <Option value="all">Tous les niveaux</Option>
              {Object.entries(levelDefinitions).map(([key, level]) => (
                <Option key={key} value={key}>{level.label}</Option>
              ))}
            </Select>
          </Space>
        </Space>

        <List
          dataSource={filteredExercises}
          loading={loading}
          renderItem={(exercise) => {
            const user = getUser();
            const isAdmin = user && user.role === 'admin';
            const actions = [
              <Button
                key="voir"
                type="link"
                icon={<PlayCircleOutlined />}
                onClick={() => setSelectedExercise(exercise)}
                style={{ marginBottom: 8 }}
              >
                Voir
              </Button>
            ];
            
            // Ne pas afficher le bouton "Compléter" pour les admins
            if (!isAdmin) {
              actions.push(
                <Button
                  key="completer"
                  type="primary"
                  onClick={() => handleCompleteExercise(exercise.id)}
                  disabled={exercise.can_complete === false}
                  title={exercise.can_complete === false ? "Cet exercice nécessite un niveau supérieur" : ""}
                >
                  Compléter
                </Button>
              );
            }
            
            return (
            <List.Item
              key={exercise.id}
              actions={actions}
            >
              <List.Item.Meta
                title={
                  <Space>
                    {exercise.title}{" "}
                    <Tag color={levelDefinitions[exercise.level]?.color || "default"}>
                      {levelDefinitions[exercise.level]?.label || exercise.level}
                    </Tag>
                    {exercise.can_complete === false && (
                      <Tag color="red">Niveau requis</Tag>
                    )}
                  </Space>
                }
                description={
                  <Space direction="vertical" size="small">
                    <Text>{exercise.description || exercise.instructions}</Text>
                    {exercise.can_complete === false && (
                      <Text type="warning" style={{ fontSize: 12 }}>
                        ⚠️ Vous devez progresser pour accéder à cet exercice
                      </Text>
                    )}
                  </Space>
                }
              />
            </List.Item>
            );
          }}
        />

        <Modal
          open={!!selectedExercise}
          title={
            selectedExercise ? (
              <>
                <FireOutlined style={{ color: "red" }} /> {selectedExercise.title}
              </>
            ) : (
              "Exercice"
            )
          }
          footer={null}
          onCancel={() => setSelectedExercise(null)}
          width="90%"
          maxWidth={700}
          destroyOnHidden={false}
          getContainer={false}
          afterClose={() => {
            setSelectedExercise(null);
          }}
        >
          {selectedExercise && (
            <>
              <Text strong>Description : </Text>{" "}
              {selectedExercise.description || selectedExercise.instructions}
              <br />
              <Text strong>Niveau : </Text>{" "}
              <Tag color={levelDefinitions[selectedExercise.level]?.color || "default"}>
                {levelDefinitions[selectedExercise.level]?.label || selectedExercise.level}
              </Tag>
              <br />
              {selectedExercise.location && (
                <>
                  <Text strong>Lieu : </Text>{" "}
                  <EnvironmentOutlined /> {selectedExercise.location}
                  <br />
                </>
              )}

              <Title level={4} style={{ marginTop: 16 }}>
                <VideoCameraOutlined /> Vidéo d'entraînement
              </Title>
              {selectedExercise.level && levelVideos[selectedExercise.level] && (
                <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                  <iframe
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                    src={levelVideos[selectedExercise.level]}
                    title="YouTube video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              )}

              {(() => {
                const user = getUser();
                const isAdmin = user && user.role === 'admin';
                // Ne pas afficher le bouton "Compléter" pour les admins
                if (isAdmin) {
                  return null;
                }
                return (
                  <div style={{ marginTop: 16 }}>
                    <Button
                      type="primary"
                      onClick={() => handleCompleteExercise(selectedExercise.id)}
                      disabled={selectedExercise.can_complete === false}
                    >
                      {selectedExercise.can_complete === false 
                        ? "Niveau insuffisant" 
                        : "Compléter l'exercice"}
                    </Button>
                  </div>
                );
              })()}
            </>
          )}
        </Modal>
      </Card>
    </div>
  );
}
