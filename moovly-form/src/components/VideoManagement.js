import React, { useState, useContext } from "react";
import {
  UploadOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  RocketOutlined,
  RobotOutlined,
  FireOutlined,
} from "@ant-design/icons";
import {
  Row,
  Col,
  Table,
  Button,
  Space,
  Typography,
  Tag,
  Modal,
  Form,
  Input,
  Select,
  Switch,
  message,
  Popconfirm,
} from "antd";
import { useVideos } from "../context/VideoContext";

const { Title, Text } = Typography;
const { Option } = Select;


const VideoManagement = () => {
  const { videos, loading, addVideo, editVideo, deleteVideo } = useVideos();
  const [editingVideo, setEditingVideo] = useState(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [searchText, setSearchText] = useState(""); 

  const [form] = Form.useForm();

  const handleEditSubmit = async () => {
    try {
      const values = await form.validateFields();
      // S'assurer que is_exclusive est bien un booléen
      const videoData = {
        ...values,
        is_exclusive: values.is_exclusive === true || values.is_exclusive === 'true' || values.is_exclusive === 1,
      };
      await editVideo(editingVideo.id, videoData);
      setIsEditModalVisible(false);
      form.resetFields();
      setEditingVideo(null);
    } catch (error) {
      // L'erreur est déjà gérée dans editVideo
      console.error('Erreur lors de la modification:', error);
    }
  };

  const handleDelete = async (videoId) => {
    try {
      console.log('🗑️ Tentative de suppression de la vidéo ID:', videoId);
      
      if (!videoId) {
        message.error('ID de vidéo invalide');
        return;
      }
      
      await deleteVideo(videoId);
      console.log('✅ Suppression réussie');
      // La fonction deleteVideo gère déjà le message de succès et le rechargement
    } catch (error) {
      console.error('❌ Erreur dans handleDelete:', error);
      console.error('Détails de l\'erreur:', error.response?.data || error.message);
      
      // Gestion spécifique des erreurs
      if (error.response?.status === 403) {
        message.error('Vous n\'avez pas les droits pour supprimer cette vidéo. Seuls les administrateurs peuvent supprimer des vidéos.');
      } else if (error.response?.status === 401) {
        message.error('Vous devez être connecté pour supprimer une vidéo.');
      } else if (error.response?.status === 404) {
        message.error('Vidéo introuvable. Elle a peut-être déjà été supprimée.');
      } else {
        message.error(error.message || 'Erreur lors de la suppression de la vidéo. Veuillez réessayer.');
      }
    }
  };

  const handleView = (video) => {
    setCurrentVideoUrl(video.youtube_url || video.youtubeUrl);
    setIsViewModalVisible(true);
  };

  
  const filteredVideos = videos.filter(
    (video) =>
      video.title.toLowerCase().includes(searchText.toLowerCase()) ||
      video.instructor.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: "Vidéo",
      dataIndex: "title",
      key: "title",
      width: 250,
      ellipsis: true,
      render: (_, record) => (
        <Space>
          {record.thumbnail || <FireOutlined style={{ fontSize: 20 }} />}
          <div>
            <Text strong>{record.title}</Text>
            <br />
            <Text type="secondary">{record.instructor}</Text>
          </div>
        </Space>
      ),
    },
    {
      title: "Catégorie",
      dataIndex: "category",
      key: "category",
      width: 120,
      responsive: ['md'],
    },
    {
      title: "Statut",
      key: "status",
      width: 120,
      responsive: ['sm'],
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Tag color={record.status === "published" ? "green" : "purple"}>
            {record.status || "Publié"}
          </Tag>
          {record.is_exclusive && (
            <Tag color="gold">Premium</Tag>
          )}
        </Space>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 200,
      fixed: 'right',
      render: (_, record) => (
        <Space wrap>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => {
              setEditingVideo(record);
              // Mapper tous les champs pour le formulaire
              form.setFieldsValue({
                title: record.title,
                instructor: record.instructor,
                category: record.category,
                youtubeUrl: record.youtube_url || record.youtubeUrl || '',
                status: record.status || 'published',
                is_exclusive: record.is_exclusive === true || record.is_exclusive === 1 || record.is_exclusive === '1',
              });
              setIsEditModalVisible(true);
            }}
          >
            Modifier
          </Button>
          <Button icon={<EyeOutlined />} size="small" onClick={() => handleView(record)}>
            Voir
          </Button>
          <Popconfirm
            title="Supprimer cette vidéo ?"
            description="Cette action est irréversible. La vidéo sera définitivement supprimée."
            onConfirm={() => handleDelete(record.id)}
            okText="Oui, supprimer"
            cancelText="Annuler"
            okButtonProps={{ danger: true }}
          >
            <Button
              icon={<DeleteOutlined />}
              danger
              size="small"
            >
              Supprimer
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: window.innerWidth < 768 ? 12 : 20 }}>
      <Title level={2} style={{ 
        color: "#1890ff",
        fontSize: window.innerWidth < 768 ? 18 : 24,
        marginBottom: window.innerWidth < 768 ? 16 : 24
      }}>
        <RobotOutlined /> Gestion des Vidéos
      </Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={16} md={18}>
          <Input
           placeholder="Rechercher par titre ou instructeur"
           allowClear
           onChange={(e) => setSearchText(e.target.value)}
          />
        </Col>
        <Col xs={24} sm={8} md={6}>
          <Button
            type="primary"
            icon={<UploadOutlined />}
            block
            onClick={() => setIsUploadModalVisible(true)}
          >
            Nouvelle Vidéo
          </Button>
        </Col>
      </Row>

      <Table
        columns={columns}
        dataSource={filteredVideos}
        rowKey="id"
        pagination={{ pageSize: 5 }}
        loading={loading}
        scroll={{ x: 'max-content' }}
        responsive
      />

      
      <Modal
        title={
          <>
            <RocketOutlined /> Upload Vidéo
          </>
        }
        open={isUploadModalVisible}
        onCancel={() => setIsUploadModalVisible(false)}
        footer={null}
        width="90%"
        maxWidth={600}
        getContainer={false}
      >
        <Form
          layout="vertical"
          onFinish={async (values) => {
            try {
              await addVideo(values);
              setIsUploadModalVisible(false);
            } catch (error) {
              // L'erreur est déjà gérée dans addVideo
            }
          }}
        >
          <Form.Item label="Titre" name="title" rules={[{ required: true }]}>
            <Input placeholder="Titre de la vidéo" />
          </Form.Item>
          <Form.Item
            label="Instructor"
            name="instructor"
            rules={[{ required: true }]}
          >
            <Input placeholder="Nom de l'instructeur" />
          </Form.Item>
          <Form.Item label="Catégorie" name="category">
            <Select placeholder="Sélectionner une catégorie">
              <Option value="hiit">Cardio HIIT</Option>
              <Option value="upper-body">Musculation - Haut du corps</Option>
              <Option value="lower-body">Musculation - Bas du corps</Option>
              <Option value="full-body">Musculation - Corps complet</Option>
              <Option value="cardio">Cardio</Option>
              <Option value="yoga">Yoga / Récupération</Option>
              <Option value="pilates">Pilates</Option>
              <Option value="stretching">Repos actif / Stretching</Option>
              {/* Catégories anciennes pour compatibilité */}
              <Option value="HIIT & Transformation">HIIT & Transformation (ancien)</Option>
              <Option value="Musculation & Force">Musculation & Force (ancien)</Option>
              <Option value="Yoga & Bien-être">Yoga & Bien-être (ancien)</Option>
            </Select>
          </Form.Item>
          <Form.Item label="URL YouTube" name="youtubeUrl">
            <Input placeholder="https://www.youtube.com/embed/..." />
          </Form.Item>
          <Form.Item label="Vidéo exclusive (Premium)" name="is_exclusive" valuePropName="checked">
            <Switch checkedChildren="Exclusive" unCheckedChildren="Base" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Ajouter
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={
          <>
            <EditOutlined /> Modifier Vidéo
          </>
        }
        open={isEditModalVisible}
        onCancel={() => {
          setIsEditModalVisible(false);
          setEditingVideo(null);
          form.resetFields();
          // Réinitialiser les valeurs par défaut
          form.setFieldsValue({ is_exclusive: false });
        }}
        onOk={handleEditSubmit}
        okText="Enregistrer"
        getContainer={false}
      >
        <Form form={form} layout="vertical" initialValues={{ is_exclusive: false }}>
          <Form.Item name="title" label="Titre" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="instructor"
            label="Instructeur"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Catégorie">
            <Select>
              <Option value="HIIT & Transformation">HIIT & Transformation</Option>
              <Option value="Musculation & Force">Musculation & Force</Option>
              <Option value="Yoga & Bien-être">Yoga & Bien-être</Option>
            </Select>
          </Form.Item>
          <Form.Item name="youtubeUrl" label="URL YouTube" rules={[{ required: true }]}>
            <Input placeholder="https://www.youtube.com/watch?v=..." />
          </Form.Item>
          <Form.Item name="status" label="Statut">
            <Select>
              <Option value="published">Publié</Option>
              <Option value="draft">Brouillon</Option>
            </Select>
          </Form.Item>
          <Form.Item name="is_exclusive" label="Vidéo exclusive (Premium)" valuePropName="checked">
            <Switch checkedChildren="Premium" unCheckedChildren="Base" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Vidéo de cours"
        open={isViewModalVisible}
        footer={null}
        onCancel={() => {
          setIsViewModalVisible(false);
          setCurrentVideoUrl("");
        }}
        width="90%"
        maxWidth={800}
        centered
        destroyOnHidden={false}
        getContainer={false}
        afterClose={() => {
          setCurrentVideoUrl("");
        }}
      >
        {currentVideoUrl ? (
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
        ) : (
          <div style={{ padding: 20, textAlign: 'center' }}>
            <Text type="secondary">Aucune vidéo à afficher</Text>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default VideoManagement;
