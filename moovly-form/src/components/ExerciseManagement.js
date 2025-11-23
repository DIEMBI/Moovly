import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Space,
  Typography,
  Tag,
  Modal,
  Form,
  Input,
  Select,
  message,
  Popconfirm,
  Row,
  Col,
  Card,
  Statistic,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ThunderboltOutlined,
  FireOutlined,
} from "@ant-design/icons";
import api from "../config/api";
import { isAdmin } from "../utils/auth";

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const levelDefinitions = {
  beginner: { label: "Débutant", color: "green" },
  intermediate: { label: "Intermédiaire", color: "blue" },
  advanced: { label: "Avancé", color: "orange" },
  elite: { label: "Élite", color: "purple" },
  legend: { label: "Légende", color: "red" },
};

const ExerciseManagement = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingExercise, setEditingExercise] = useState(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState("");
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

  const handleAdd = () => {
    setEditingExercise(null);
    form.resetFields();
    form.setFieldsValue({
      level: 'beginner',
      points_reward: 10,
    });
    setIsModalVisible(true);
  };

  const handleEdit = (exercise) => {
    setEditingExercise(exercise);
    form.setFieldsValue({
      title: exercise.title,
      description: exercise.description,
      level: exercise.level,
      category: exercise.category || '',
      location: exercise.location || '',
      youtube_url: exercise.youtube_url || '',
      points_reward: exercise.points_reward || 10,
    });
    setIsModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/exercises/${id}`);
      message.success("Exercice supprimé avec succès");
      fetchExercises();
    } catch (error) {
      message.error("Erreur lors de la suppression");
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editingExercise) {
        await api.put(`/exercises/${editingExercise.id}`, values);
        message.success("Exercice modifié avec succès");
      } else {
        await api.post("/exercises", values);
        message.success("Exercice ajouté avec succès");
      }
      setIsModalVisible(false);
      form.resetFields();
      fetchExercises();
    } catch (error) {
      message.error(error.message || "Erreur lors de l'enregistrement");
    }
  };

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch = exercise.title?.toLowerCase().includes(searchText.toLowerCase()) ||
                         exercise.description?.toLowerCase().includes(searchText.toLowerCase());
    const matchesLevel = levelFilter === "all" || exercise.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  // Statistiques
  const stats = {
    total: exercises.length,
    byLevel: levelDefinitions,
  };

  const columns = [
    {
      title: "Titre",
      dataIndex: "title",
      key: "title",
      width: 200,
      ellipsis: true,
      render: (text, record) => (
        <Space>
          <FireOutlined style={{ color: "#fa541c" }} />
          <Text strong>{text}</Text>
        </Space>
      ),
    },
    {
      title: "Niveau",
      dataIndex: "level",
      key: "level",
      width: 120,
      render: (level) => (
        <Tag color={levelDefinitions[level]?.color || "default"}>
          {levelDefinitions[level]?.label || level}
        </Tag>
      ),
    },
    {
      title: "Catégorie",
      dataIndex: "category",
      key: "category",
      width: 120,
      responsive: ['md'],
      render: (category) => category || <Text type="secondary">-</Text>,
    },
    {
      title: "Points",
      dataIndex: "points_reward",
      key: "points_reward",
      width: 100,
      responsive: ['sm'],
      render: (points) => (
        <Tag color="gold">{points || 0} pts</Tag>
      ),
    },
    {
      title: "Lieu",
      dataIndex: "location",
      key: "location",
      width: 120,
      responsive: ['lg'],
      render: (location) => location || <Text type="secondary">-</Text>,
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space wrap>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEdit(record)}
          >
            Modifier
          </Button>
          <Popconfirm
            title="Êtes-vous sûr de vouloir supprimer cet exercice ?"
            onConfirm={() => handleDelete(record.id)}
            okText="Oui"
            cancelText="Non"
          >
            <Button danger icon={<DeleteOutlined />} size="small">
              Supprimer
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: window.innerWidth < 768 ? 12 : 24 }}>
      <Title level={2} style={{ 
        marginBottom: window.innerWidth < 768 ? 16 : 24, 
        color: "#1890ff",
        fontSize: window.innerWidth < 768 ? 18 : 24
      }}>
        <ThunderboltOutlined style={{ marginRight: 8 }} />
        Gestion des Exercices
      </Title>

      {/* Statistiques */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Exercices"
              value={stats.total}
              prefix={<FireOutlined />}
            />
          </Card>
        </Col>
        {Object.entries(levelDefinitions).map(([key, level]) => {
          const count = exercises.filter(ex => ex.level === key).length;
          return (
            <Col xs={24} sm={12} lg={6} key={key}>
              <Card>
                <Statistic
                  title={level.label}
                  value={count}
                  valueStyle={{ color: level.color === 'green' ? '#3f8600' : 
                               level.color === 'blue' ? '#1890ff' :
                               level.color === 'orange' ? '#fa8c16' :
                               level.color === 'purple' ? '#722ed1' : '#cf1322' }}
                />
              </Card>
            </Col>
          );
        })}
      </Row>

      <Card>
        <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
          <Col xs={24} sm={12} md={10}>
            <Input
              placeholder="Rechercher un exercice..."
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Select
              value={levelFilter}
              onChange={setLevelFilter}
              style={{ width: '100%' }}
            >
              <Option value="all">Tous les niveaux</Option>
              {Object.entries(levelDefinitions).map(([key, level]) => (
                <Option key={key} value={key}>{level.label}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={24} md={6}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAdd}
              block
            >
              Ajouter un exercice
            </Button>
          </Col>
        </Row>

        <Table
          dataSource={filteredExercises}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 'max-content' }}
          responsive
        />
      </Card>

      <Modal
        title={editingExercise ? "Modifier l'exercice" : "Ajouter un exercice"}
        open={isModalVisible}
        onOk={handleSubmit}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
          setEditingExercise(null);
        }}
        okText="Enregistrer"
        cancelText="Annuler"
        width="90%"
        maxWidth={600}
        getContainer={false}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Titre"
            rules={[{ required: true, message: "Le titre est requis" }]}
          >
            <Input placeholder="Ex: Pompes classiques" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: "La description est requise" }]}
          >
            <TextArea
              rows={4}
              placeholder="Décrivez l'exercice en détail..."
            />
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="level"
                label="Niveau"
                rules={[{ required: true, message: "Le niveau est requis" }]}
              >
                <Select>
                  {Object.entries(levelDefinitions).map(([key, level]) => (
                    <Option key={key} value={key}>
                      {level.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="points_reward"
                label="Points de récompense"
                rules={[{ required: true, message: "Les points sont requis" }]}
              >
                <Input type="number" min={0} placeholder="10" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="category"
            label="Catégorie"
          >
            <Select placeholder="Sélectionner une catégorie">
              <Option value="Cardio">Cardio</Option>
              <Option value="Musculation">Musculation</Option>
              <Option value="Yoga">Yoga</Option>
              <Option value="HIIT">HIIT</Option>
              <Option value="Étirement">Étirement</Option>
              <Option value="Flexibilité">Flexibilité</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="location"
            label="Lieu"
          >
            <Input placeholder="Ex: Maison, Salle de sport, Extérieur" />
          </Form.Item>

          <Form.Item
            name="youtube_url"
            label="URL YouTube (optionnel)"
          >
            <Input placeholder="https://www.youtube.com/watch?v=..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ExerciseManagement;

