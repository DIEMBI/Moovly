import React, { useState, useEffect } from "react";
import { Card, Collapse, Button, Rate, Divider, Space, message, Input, List, Typography, Popconfirm, Spin } from "antd";
import {
  QuestionCircleOutlined,
  PhoneOutlined,
  BookOutlined,
  StarOutlined,
  FileProtectOutlined,
  FileTextOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import api from "../config/api";

const { Panel } = Collapse;
const { TextArea } = Input;
const { Title, Text } = Typography;

const HelpAndSupport = ({ setSelectedKey }) => {
  const [feedback, setFeedback] = useState({ rating: 0, comment: "" });
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Charger les avis depuis l'API au montage du composant
  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const data = await api.get('/feedbacks');
      setFeedbacks(Array.isArray(data) ? data : data.data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des avis:', error);
      // En cas d'erreur, on continue avec une liste vide
      setFeedbacks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSendFeedback = async () => {
    if (!feedback.rating && (!feedback.comment || feedback.comment.trim() === "")) {
      message.warning("Veuillez donner une note ou écrire un commentaire avant d'envoyer.");
      return;
    }

    try {
      setSaving(true);
      const response = await api.post('/feedbacks', {
        rating: feedback.rating || 0,
        comment: feedback.comment?.trim() || null,
      });

      message.success({
        content: response.message || "Merci pour votre retour ! Votre avis a été enregistré.",
        duration: 3
      });
      
      setFeedback({ rating: 0, comment: "" });
      // Recharger les avis
      await fetchFeedbacks();
    } catch (error) {
      console.error('Erreur lors de l\'envoi de l\'avis:', error);
      message.error(error.message || "Erreur lors de l'enregistrement de votre avis");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteFeedback = async (id) => {
    try {
      await api.delete(`/feedbacks/${id}`);
      message.success("Avis supprimé avec succès");
      // Recharger les avis
      await fetchFeedbacks();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      message.error(error.message || "Erreur lors de la suppression de l'avis");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Title level={2} style={{ marginBottom: 20, color: "#1890ff" }}>
        <QuestionCircleOutlined style={{ color: "#1890ff", marginRight: 8 }} />
        Aide et Support
      </Title>

      {/* Questions fréquentes */}
      <Card
        title={
          <Space>
            <QuestionCircleOutlined /> Questions fréquentes
          </Space>
        }
        style={{ marginBottom: 20 }}
      >
        <Collapse>
          <Panel header="Comment créer mon compte et commencer à utiliser l'application ?" key="1">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Étape 1 :</strong> Cliquez sur "S'inscrire" et remplissez le formulaire avec vos informations (nom, prénom, email, nom d'utilisateur et mot de passe).</p>
              <p><strong>Étape 2 :</strong> Vérifiez votre email en entrant le code de vérification envoyé à votre adresse email.</p>
              <p><strong>Étape 3 :</strong> Une fois vérifié, vous pouvez vous connecter et accéder à votre tableau de bord.</p>
              <p><strong>Note :</strong> Vous commencez avec un compte gratuit qui vous donne accès aux fonctionnalités de base.</p>
            </div>
          </Panel>
          <Panel header="Comment fonctionnent les abonnements (Free, Basic, Premium) ?" key="2">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Compte Gratuit (Free) :</strong> Accès aux vidéos de base, exercices simples, et suivi de base de vos progrès.</p>
              <p><strong>Abonnement Basic :</strong> Accès à plus de vidéos, programmes d'entraînement structurés, et fonctionnalités nutrition de base.</p>
              <p><strong>Abonnement Premium :</strong> Accès complet à toutes les vidéos (y compris exclusives), nutrition avancée avec analyse Edamam, coaching personnalisé, et toutes les fonctionnalités premium.</p>
              <p>Pour changer d'abonnement, allez dans votre <strong>Profil → Abonnement</strong> et choisissez le plan qui vous convient.</p>
            </div>
          </Panel>
          <Panel header="Comment regarder des vidéos d'entraînement et suivre mes progrès ?" key="3">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Accéder aux vidéos :</strong> Dans le menu, cliquez sur "Vidéos" ou "Vidéos Populaires" pour voir toutes les vidéos disponibles selon votre abonnement.</p>
              <p><strong>Regarder une vidéo :</strong> Cliquez sur une vidéo pour la regarder. Les vidéos Premium sont marquées et nécessitent un abonnement Premium.</p>
              <p><strong>Suivre vos progrès :</strong> Votre tableau de bord affiche vos statistiques : points gagnés, exercices complétés, niveau actuel, et score de performance.</p>
              <p><strong>Noter les vidéos :</strong> Après avoir regardé une vidéo, vous pouvez la noter et laisser un commentaire (fonctionnalité Premium).</p>
            </div>
          </Panel>
          <Panel header="Comment fonctionnent les points, niveaux et le système de progression ?" key="4">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Gagner des points :</strong> Vous gagnez des points en complétant des exercices, en regardant des vidéos, et en atteignant vos objectifs quotidiens.</p>
              <p><strong>Niveaux :</strong> Votre niveau augmente automatiquement en fonction de vos points et de votre progression. Vous pouvez aussi définir manuellement votre niveau dans votre profil.</p>
              <p><strong>Score de performance :</strong> Calculé en fonction de votre régularité, de vos exercices complétés, et de vos objectifs atteints.</p>
              <p><strong>Suivi :</strong> Consultez votre progression dans votre tableau de bord et votre profil.</p>
            </div>
          </Panel>
          <Panel header="Puis-je m'entraîner sans matériel ? Les exercices sont-ils adaptés à la maison ?" key="5">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Oui !</strong> Tous les exercices proposés dans l'application sont conçus pour être réalisés à la maison, sans équipement spécialisé.</p>
              <p>Les exercices utilisent principalement le poids du corps (pompes, squats, planches, etc.) et peuvent être adaptés à votre niveau.</p>
              <p>Certaines vidéos peuvent suggérer des accessoires simples comme des haltères légers ou des bandes de résistance, mais ce n'est jamais obligatoire.</p>
            </div>
          </Panel>
          <Panel header="Comment fonctionne la nutrition et l'analyse des repas ?" key="6">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Analyse de repas :</strong> Dans la section Nutrition, vous pouvez analyser vos repas pour connaître leurs valeurs nutritionnelles (calories, protéines, glucides, lipides).</p>
              <p><strong>Plans nutritionnels :</strong> Les abonnés Premium ont accès à des plans nutritionnels personnalisés et à l'analyse avancée via l'API Edamam.</p>
              <p><strong>Suivi :</strong> Consultez votre historique d'analyses et vos plans nutritionnels dans la section Nutrition de votre profil.</p>
            </div>
          </Panel>
          <Panel header="Comment gérer mes notifications et préférences ?" key="7">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Paramètres de notifications :</strong> Allez dans "Notifications" depuis le menu pour configurer vos préférences.</p>
              <p><strong>Types de notifications :</strong> Vous pouvez activer/désactiver les notifications par email, les rappels d'entraînement, les notifications communautaires, et les alertes d'expiration d'abonnement.</p>
              <p><strong>Notifications push :</strong> Activez les notifications push pour recevoir des rappels directement sur votre appareil.</p>
              <p><strong>Centre de notifications :</strong> Consultez toutes vos notifications dans le centre de notifications accessible depuis le menu.</p>
            </div>
          </Panel>
          <Panel header="Comment réserver une session de coaching ?" key="8">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Disponibilité :</strong> Les sessions de coaching sont disponibles pour les abonnés Premium.</p>
              <p><strong>Réservation :</strong> Allez dans la section "Coaching" de votre tableau de bord, choisissez une date et une heure disponibles, et confirmez votre réservation.</p>
              <p><strong>Types de coaching :</strong> Vous pouvez réserver des sessions individuelles ou de groupe selon vos besoins.</p>
              <p><strong>Annulation :</strong> Vous pouvez annuler ou modifier votre session jusqu'à 24h avant l'heure prévue.</p>
            </div>
          </Panel>
          <Panel header="J'ai oublié mon mot de passe, comment le réinitialiser ?" key="9">
            <div style={{ padding: '8px 0' }}>
              <p>Pour l'instant, contactez le support à <strong>support@moovly.com</strong> pour réinitialiser votre mot de passe.</p>
              <p>Notre équipe vous aidera à récupérer l'accès à votre compte dans les plus brefs délais.</p>
            </div>
          </Panel>
          <Panel header="Comment contacter le support en cas de problème ?" key="10">
            <div style={{ padding: '8px 0' }}>
              <p><strong>Email :</strong> support@moovly.com</p>
              <p><strong>Téléphone :</strong> +221 77 123 45 67</p>
              <p><strong>Horaires :</strong> Du lundi au vendredi, de 9h à 18h (heure locale)</p>
              <p>Notre équipe répond généralement dans les 24-48 heures.</p>
            </div>
          </Panel>
        </Collapse>
      </Card>

      {/* Contact */}
      <Card
        title={
          <Space>
            <PhoneOutlined /> Contact
          </Space>
        }
        style={{ marginBottom: 20 }}
      >
        <p>Email : support@moovly.com</p>
        <p>Téléphone : +221 77 123 45 67</p>
      </Card>

      {/* Ressources */}
      <Card
        title={
          <Space>
            <BookOutlined /> Ressources
          </Space>
        }
        style={{ marginBottom: 20 }}
      >
        <p>
          <Space>
            <FileTextOutlined /> Guide PDF :{" "}
            <Button
              type="link"
              onClick={() => setSelectedKey("7-1")}
              state={{ from: "help" }}
            >
              Voir le PDF
            </Button>
          </Space>
        </p>
      </Card>

      {/* Avis */}
      <Card
        title={
          <Space>
            <StarOutlined /> Avis et Commentaires
          </Space>
        }
        style={{ marginBottom: 20 }}
      >
        <div style={{ marginBottom: 16 }}>
          <Text type="secondary">
            Partagez votre expérience avec Moovly Fitness. Votre avis nous aide à améliorer l'application !
          </Text>
        </div>
        
        <div style={{ marginBottom: 16 }}>
          <Text strong style={{ display: 'block', marginBottom: 8 }}>
            Votre note :
          </Text>
          <Rate 
            value={feedback.rating || 0}
            onChange={(value) => setFeedback(prev => ({ ...prev, rating: value }))}
            style={{ fontSize: 24 }}
          />
        </div>

        <Divider />

        <div style={{ marginBottom: 16 }}>
          <Text strong style={{ display: 'block', marginBottom: 8 }}>
            Votre commentaire :
          </Text>
          <TextArea
            rows={4}
            placeholder="Dites-nous ce que vous pensez de l'application, ce que vous aimez, ce qui pourrait être amélioré..."
            value={feedback.comment || ""}
            onChange={(e) => setFeedback(prev => ({ ...prev, comment: e.target.value }))}
            maxLength={1000}
            showCount
          />
        </div>

        <Button 
          type="primary" 
          onClick={handleSendFeedback} 
          style={{ marginTop: 10 }}
          disabled={(!feedback.rating && !feedback.comment) || saving}
          loading={saving}
          block
        >
          Envoyer mon avis
        </Button>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <Spin />
          </div>
        ) : feedbacks.length > 0 && (
          <>
            <Divider />
            <Title level={4} style={{ marginBottom: 16 }}>
              Vos avis précédents ({feedbacks.length})
            </Title>
            <List
              size="small"
              dataSource={feedbacks}
              renderItem={(item, index) => (
                <List.Item 
                  style={{ 
                    padding: '12px 0',
                    borderBottom: index < feedbacks.length - 1 ? '1px solid #f0f0f0' : 'none'
                  }}
                  actions={[
                    <Popconfirm
                      title="Supprimer cet avis ?"
                      description="Êtes-vous sûr de vouloir supprimer cet avis ?"
                      onConfirm={() => handleDeleteFeedback(item.id)}
                      okText="Oui"
                      cancelText="Non"
                    >
                      <Button 
                        type="text" 
                        danger 
                        icon={<DeleteOutlined />}
                        size="small"
                      >
                        Supprimer
                      </Button>
                    </Popconfirm>
                  ]}
                >
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <Space>
                      <Rate disabled value={item.rating || 0} style={{ fontSize: 14 }} />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {item.created_at ? new Date(item.created_at).toLocaleDateString('fr-FR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }) : 'Récemment'}
                      </Text>
                    </Space>
                    {item.comment && (
                      <Text style={{ marginTop: 4, display: 'block' }}>
                        {item.comment}
                      </Text>
                    )}
                  </Space>
                </List.Item>
              )}
            />
          </>
        )}
      </Card>

      {/* Mentions légales */}
      <Card
        title={
          <Space>
            <FileProtectOutlined /> Mentions légales
          </Space>
        }
      >
        <p>
          Consultez nos{" "}
          <Button
            type="link"
            onClick={() => setSelectedKey("7-3")}
            state={{ from: "help" }}
          >
            politiques de confidentialité
          </Button>{" "}
          et nos{" "}
          <Button
            type="link"
            onClick={() => setSelectedKey("7-4")}
            state={{ from: "help" }}
          >
            conditions d’utilisation
          </Button>
          .
        </p>
      </Card>
    </div>
  );
};

export default HelpAndSupport;
