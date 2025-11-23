import React, { useState, useEffect } from "react";
import {
  Table,
  Tag,
  Button,
  Tooltip,
  Modal,
  Form,
  Input,
  Select,
  Popconfirm,
  Badge,
  Row,
  Col,
  Card,
  Typography,
  message,
  Spin,
  Space,
} from "antd";
import {
  UserOutlined,
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  CrownOutlined,
  TrophyOutlined,
  RocketOutlined,
  BarChartOutlined,
  PieChartOutlined,
  ThunderboltOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import CountUp from "react-countup";
import api from "../config/api";

const { Option } = Select;
const { Title } = Typography;
const { Search } = Input;

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [filterLevel, setFilterLevel] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Charger les utilisateurs depuis l'API
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const usersData = await api.get("/users");
      
      // Transformer les données pour correspondre à l'affichage
      const formattedUsers = usersData.map((user) => {
        // Mapper les niveaux
        const levelMap = {
          beginner: "Débutant",
          intermediate: "Intermédiaire",
          advanced: "Avancé",
          elite: "Élite",
          legend: "Légende",
        };

        return {
          key: user.id,
          id: user.id,
          name: user.name || `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username || 'Utilisateur',
          level: levelMap[user.level] || user.level,
          levelKey: user.level,
          subscription: user.current_subscription || "Aucun",
          status: user.status || "Actif",
          exercises: user.exercises_completed || 0,
          performance: user.performance_score || 0,
          points: user.points || 0,
          progress: user.progress || 0,
          email: user.email,
          username: user.username,
          icon: getIcon(levelMap[user.level] || user.level),
        };
      });

      setUsers(formattedUsers);
    } catch (error) {
      message.error("Erreur lors du chargement des utilisateurs");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (level) => {
    if (level === "Débutant" || level === "beginner") return <CrownOutlined />;
    if (level === "Intermédiaire" || level === "intermediate") return <RocketOutlined />;
    if (level === "Avancé" || level === "advanced") return <TrophyOutlined />;
    if (level === "Élite" || level === "elite") return <TrophyOutlined />;
    if (level === "Légende" || level === "legend") return <TrophyOutlined />;
    return <UserOutlined />;
  };

  const showModal = (user = null) => {
    setEditingUser(user);
    if (user) {
      form.setFieldsValue({
        name: user.name,
        level: user.levelKey || user.level,
        status: user.status,
      });
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);

      if (editingUser) {
        // Modifier un utilisateur existant
        await api.put(`/users/${editingUser.id}`, {
          name: values.name,
          level: values.level,
          status: values.status,
        });
        message.success("Utilisateur modifié avec succès");
      } else {
        // Ajouter un nouvel utilisateur
        await api.post("/users", {
          first_name: values.first_name,
          last_name: values.last_name,
          username: values.username,
          email: values.email,
          password: values.password,
          level: values.level || "beginner",
          status: values.status || "Actif",
        });
        message.success("Utilisateur créé avec succès");
      }

      form.resetFields();
      setEditingUser(null);
      setIsModalVisible(false);
      await fetchUsers(); // Recharger les utilisateurs
    } catch (error) {
      message.error(error.message || "Erreur lors de l'opération");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (userId) => {
    try {
      await api.delete(`/users/${userId}`);
      message.success("Utilisateur supprimé avec succès");
      await fetchUsers(); // Recharger les utilisateurs
    } catch (error) {
      message.error(error.message || "Erreur lors de la suppression");
    }
  };

  // Mapper les niveaux pour le filtre
  const levelMapReverse = {
    "Débutant": "beginner",
    "Intermédiaire": "intermediate",
    "Avancé": "advanced",
    "Élite": "elite",
    "Légende": "legend",
  };

  const filteredUsers = users.filter((user) => {
    const levelMatch = !filterLevel || user.level === filterLevel;
    const searchMatch =
      !searchText ||
      user.name.toLowerCase().includes(searchText.toLowerCase()) ||
      (user.email && user.email.toLowerCase().includes(searchText.toLowerCase())) ||
      (user.username && user.username.toLowerCase().includes(searchText.toLowerCase()));
    return levelMatch && searchMatch;
  });

  const columns = [
    {
      title: "Utilisateur",
      dataIndex: "name",
      key: "name",
      width: 150,
      ellipsis: true,
      render: (text, record) => (
        <span>
          {record.icon} {text}
        </span>
      ),
    },
    { 
      title: "Niveau", 
      dataIndex: "level", 
      key: "level",
      width: 100,
      responsive: ['md'],
    },
    {
      title: "Abonnement",
      dataIndex: "subscription",
      key: "subscription",
      width: 120,
      render: (sub) => (
        <Badge
          status={sub === "Premium" ? "success" : sub === "Basic" ? "default" : "error"}
          text={sub}
        />
      ),
    },
    {
      title: "Statut",
      dataIndex: "status",
      key: "status",
      width: 100,
      responsive: ['sm'],
      render: (status) => (
        <Badge status={status === "Actif" ? "processing" : "error"} text={status} />
      ),
    },
    {
      title: "Exercices",
      dataIndex: "exercises",
      key: "exercises",
      width: 100,
      responsive: ['md'],
      render: (ex) => (
        <Tooltip title="Nombre d'exercices complétés">
          <Tag color="blue">{ex}</Tag>
        </Tooltip>
      ),
    },
    {
      title: "Performance",
      dataIndex: "performance",
      key: "performance",
      width: 120,
      responsive: ['lg'],
      render: (perf) => (
        <Tooltip title="Score de performance global">
          <Tag color={perf > 75 ? "green" : perf > 50 ? "orange" : "red"}>{perf}%</Tag>
        </Tooltip>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      fixed: 'right',
      render: (_, record) => (
        <Space wrap>
          <Button type="link" icon={<EditOutlined />} size="small" onClick={() => showModal(record)} />
          <Popconfirm
            title="Êtes-vous sûr de vouloir supprimer cet utilisateur ?"
            onConfirm={() => handleDelete(record.id)}
            okText="Oui"
            cancelText="Non"
          >
            <Button type="link" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const totalUsers = users.length;
  const totalExercises = users.reduce((acc, u) => acc + u.exercises, 0);
  const avgPerformance =
    users.length > 0
      ? Math.round(users.reduce((acc, u) => acc + u.performance, 0) / users.length)
      : 0;

  if (loading) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <Spin size="large" />
        <p>Chargement des utilisateurs...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: window.innerWidth < 768 ? 12 : 24 }}>
      <Title level={2} style={{ 
        marginBottom: window.innerWidth < 768 ? 16 : 24, 
        color: "#1890ff",
        fontSize: window.innerWidth < 768 ? 18 : 24
      }}>
        <TeamOutlined style={{ marginRight: 8 }} />
        Gestion des Utilisateurs
      </Title>

      {/* Statistiques */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8}>
          <Card>
            <BarChartOutlined style={{ fontSize: 24, color: "#1890ff" }} />
            <h3>Total Utilisateurs</h3>
            <CountUp end={totalUsers} duration={2} />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <ThunderboltOutlined style={{ fontSize: 24, color: "#52c41a" }} />
            <h3>Total Exercices</h3>
            <CountUp end={totalExercises} duration={2} />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <PieChartOutlined style={{ fontSize: 24, color: "#faad14" }} />
            <h3>Perf. Moyenne</h3>
            <CountUp end={avgPerformance} duration={2} suffix="%" />
          </Card>
        </Col>
      </Row>

      {/* Filtres et recherche */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} md={8}>
          <Select
            placeholder="Filtrer par niveau"
            style={{ width: "100%" }}
            onChange={(value) => setFilterLevel(value)}
            allowClear
          >
            <Option value="Débutant">Débutant</Option>
            <Option value="Intermédiaire">Intermédiaire</Option>
            <Option value="Avancé">Avancé</Option>
            <Option value="Élite">Élite</Option>
            <Option value="Légende">Légende</Option>
          </Select>
        </Col>
        <Col xs={24} sm={12} md={10}>
          <Search
            placeholder="Rechercher par nom, email ou username"
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: "100%" }}
            allowClear
          />
        </Col>
        <Col xs={24} sm={24} md={6}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => showModal()}
            block
          >
            Ajouter un utilisateur
          </Button>
        </Col>
      </Row>

      {/* Tableau des utilisateurs */}
      <Table
        columns={columns}
        dataSource={filteredUsers}
        loading={loading}
        pagination={{ pageSize: 10 }}
        scroll={{ x: 'max-content' }}
        responsive
      />

      {/* Modal pour modifier/ajouter */}
      <Modal
        title={editingUser ? "Modifier l'utilisateur" : "Ajouter un utilisateur"}
        open={isModalVisible}
        onOk={handleOk}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingUser(null);
          form.resetFields();
        }}
        confirmLoading={submitting}
        width="90%"
        maxWidth={600}
        getContainer={false}
      >
        <Form form={form} layout="vertical">
          {!editingUser && (
            <>
              <Form.Item
                name="first_name"
                label="Prénom"
                rules={[{ required: !editingUser, message: "Le prénom est requis" }]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>
              <Form.Item
                name="last_name"
                label="Nom"
                rules={[{ required: !editingUser, message: "Le nom est requis" }]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>
              <Form.Item
                name="username"
                label="Nom d'utilisateur"
                rules={[{ required: !editingUser, message: "Le nom d'utilisateur est requis" }]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: !editingUser, message: "L'email est requis" },
                  { type: "email", message: "Email invalide" },
                ]}
              >
                <Input type="email" />
              </Form.Item>
              <Form.Item
                name="password"
                label="Mot de passe"
                rules={[
                  { required: !editingUser, message: "Le mot de passe est requis" },
                  { min: 6, message: "Le mot de passe doit contenir au moins 6 caractères" },
                ]}
              >
                <Input.Password />
              </Form.Item>
            </>
          )}
          
          {editingUser && (
            <Form.Item
              name="name"
              label="Nom complet"
              rules={[{ required: true, message: "Veuillez entrer un nom" }]}
            >
              <Input prefix={<UserOutlined />} />
            </Form.Item>
          )}
          
          <Form.Item
            name="level"
            label="Niveau"
            rules={[{ required: true, message: "Veuillez sélectionner un niveau" }]}
          >
            <Select>
              <Option value="beginner">Débutant</Option>
              <Option value="intermediate">Intermédiaire</Option>
              <Option value="advanced">Avancé</Option>
              <Option value="elite">Élite</Option>
              <Option value="legend">Légende</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="status"
            label="Statut"
            rules={[{ required: true, message: "Veuillez sélectionner un statut" }]}
          >
            <Select>
              <Option value="Actif">Actif</Option>
              <Option value="Inactif">Inactif</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserManagement;
