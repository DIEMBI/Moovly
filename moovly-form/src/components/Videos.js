import React from "react";
import { Card, Row, Col, Button } from "antd";
import { VideoCameraOutlined } from "@ant-design/icons";


const Videos = ({ setSelectedKey }) => {

  return (
    <div style={{ padding: 20 }}>
      <h2>
        <VideoCameraOutlined style={{ marginRight: 8 }} />
        Vidéos d'entraînement
      </h2>
      <p>Voici une sélection de vidéos pour vous aider à bien vous échauffer.</p>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Échauffement - 10 minutes" bordered={false}>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                src="https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO"
                title="Échauffement Fitness"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title="Exercices à domicile - 20 minutes" bordered={false}>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                src="https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X"
                title="Exercices à la maison"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </Card>
        </Col>
      </Row>

      <Button
        type="default"
        
        style={{ marginTop: 20 }}  onClick={() => setSelectedKey("7")} 
        
      >
        Retour
      </Button>
    </div>
  );
};

export default Videos;
