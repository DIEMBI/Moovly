import React from "react";
import { Card, Typography, Space, Button } from "antd";
import { FileTextOutlined } from "@ant-design/icons";


const { Title, Paragraph } = Typography;

const Terms = ({ setSelectedKey }) => {
  return (
    <div style={{ padding: 20 }}>
      <Title level={2}>
        <Space>
          <FileTextOutlined /> Conditions d’utilisation
        </Space>
      </Title>
      <Card>
        <Paragraph>
          En utilisant Moovly Fitness, vous acceptez nos conditions
          d’utilisation. Vous êtes responsable de suivre les exercices en toute
          sécurité et à votre propre rythme.
        </Paragraph>
        <Paragraph>
          L’application fournit des recommandations et des guides, mais ne
          remplace pas un avis médical.
        </Paragraph>

        <Button
          type="default"
          onClick={() => setSelectedKey("7")} style={{ marginBottom: 20 }}
        >
          Retour
        </Button>
      </Card>
    </div>
  );
};

export default Terms;
