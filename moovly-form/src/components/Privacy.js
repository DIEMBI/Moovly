import React from "react";
import { Card, Typography, Space, Button } from "antd";
import { SafetyCertificateOutlined } from "@ant-design/icons";


const { Title, Paragraph } = Typography;


const Privacy = ({ setSelectedKey }) => {

  return (
    <div style={{ padding: 20 }}>
      <Title level={2}>
        <Space>
          <SafetyCertificateOutlined /> Politique de confidentialité
        </Space>
      </Title>
      <Card>
        <Paragraph>
          Nous nous engageons à protéger vos données personnelles. Toutes les
          informations collectées sont utilisées uniquement pour améliorer votre
          expérience fitness et ne seront jamais partagées avec des tiers.
        </Paragraph>
        <Paragraph>
          Pour plus d’informations, contactez notre support à{" "}
          <b>support@moovly.com</b>.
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

export default Privacy;
