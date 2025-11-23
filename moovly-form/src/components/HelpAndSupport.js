import React, { useState } from "react";
import { Card, Collapse, Button, Rate, Divider, Space, message, Input, List, Typography } from "antd";
import {
  QuestionCircleOutlined,
  PhoneOutlined,
  BookOutlined,
  StarOutlined,
  FileProtectOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

const { Panel } = Collapse;
const { TextArea } = Input;
const { Title } = Typography;

const HelpAndSupport = ({ setSelectedKey }) => {
  const [feedback, setFeedback] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  const handleSendFeedback = () => {
    if (feedback.trim() === "") {
      message.warning("Veuillez écrire un avis avant d’envoyer.");
      return;
    }
    setFeedbacks([...feedbacks, feedback]);
    message.success("Merci pour votre retour !");
    setFeedback("");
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
          <Panel header="Comment démarrer un programme ?" key="1">
            Sélectionnez un niveau et choisissez un programme adapté.
          </Panel>
          <Panel header="Puis-je m’entraîner sans matériel ?" key="2">
            Oui, tous les exercices sont conçus pour être faits à la maison.
          </Panel>
          <Panel header="Comment changer mon abonnement ?" key="3">
            Allez dans Profil → Abonnement → Modifier.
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
            <StarOutlined /> Avis
          </Space>
        }
        style={{ marginBottom: 20 }}
      >
        <p>Donnez votre avis sur l’application :</p>
        <Rate />
        <Divider />
        <TextArea
          rows={3}
          placeholder="Écrivez votre commentaire ici..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        <Button type="default" onClick={handleSendFeedback} style={{ marginTop: 10 }}>
          Envoyer un commentaire
        </Button>

        {feedbacks.length > 0 && (
          <>
            <Divider />
            <h4>Vos avis précédents :</h4>
            <List
              size="small"
              dataSource={feedbacks}
              renderItem={(item) => <List.Item>{item}</List.Item>}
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
