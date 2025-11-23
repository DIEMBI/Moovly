import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Space,
  Tag,
  Typography,
  message,
  Popconfirm,
  Statistic,
  Row,
  Col,
  Divider,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  BellOutlined,
  UserOutlined,
  GlobalOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import api from '../config/api';
import { isAdmin } from '../utils/auth';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const AdminNotificationManagement = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNotification, setEditingNotification] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    if (isAdmin()) {
      fetchNotifications();
      fetchStatistics();
    }
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/notifications');
      setNotifications(response.data || response);
    } catch (error) {
      console.error('Erreur lors du chargement des notifications:', error);
      message.error('Erreur lors du chargement des notifications');
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const stats = await api.get('/admin/notifications/statistics');
      setStatistics(stats);
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
    }
  };

  const handleCreate = () => {
    setEditingNotification(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record) => {
    setEditingNotification(record);
    form.setFieldsValue({
      title: record.title,
      message: record.message,
      type: record.type,
      target_subscription_type: record.target_subscription_type,
      user_id: record.user_id,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/notifications/${id}`);
      message.success('Notification supprimée avec succès');
      fetchNotifications();
      fetchStatistics();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      message.error('Erreur lors de la suppression de la notification');
    }
  };

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      
      if (editingNotification) {
        // Mise à jour
        await api.put(`/admin/notifications/${editingNotification.id}`, values);
        message.success('Notification mise à jour avec succès');
      } else {
        // Création
        await api.post('/admin/notifications', values);
        message.success('Notification créée avec succès');
      }
      
      setModalVisible(false);
      form.resetFields();
      fetchNotifications();
      fetchStatistics();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      message.error(error.response?.data?.message || 'Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type) => {
    const colors = {
      success: 'green',
      info: 'blue',
      warning: 'orange',
      error: 'red',
      update: 'purple',
      community: 'cyan',
      video: 'magenta',
    };
    return colors[type] || 'default';
  };

  const getSubscriptionTypeLabel = (type) => {
    const labels = {
      free: 'Gratuit',
      basic: 'Basic',
      premium: 'Premium',
      all: 'Tous',
    };
    return labels[type] || type;
  };

  const getSubscriptionTypeColor = (type) => {
    const colors = {
      free: 'default',
      basic: 'blue',
      premium: 'gold',
      all: 'green',
    };
    return colors[type] || 'default';
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Titre',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: 'Message',
      dataIndex: 'message',
      key: 'message',
      ellipsis: true,
      width: 200,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 120,
      render: (type) => (
        <Tag color={getTypeColor(type)}>{type}</Tag>
      ),
    },
    {
      title: 'Cible',
      dataIndex: 'target_subscription_type',
      key: 'target_subscription_type',
      width: 120,
      render: (type) => (
        <Tag color={getSubscriptionTypeColor(type)}>
          {getSubscriptionTypeLabel(type)}
        </Tag>
      ),
    },
    {
      title: 'Utilisateur',
      dataIndex: 'user',
      key: 'user',
      width: 150,
      render: (user) => {
        if (!user) {
          return <Tag icon={<GlobalOutlined />}>Globale</Tag>;
        }
        return (
          <Tag icon={<UserOutlined />}>
            {user.name || user.email}
          </Tag>
        );
      },
    },
    {
      title: 'Statut',
      dataIndex: 'is_read',
      key: 'is_read',
      width: 100,
      render: (isRead) => (
        <Tag color={isRead ? 'default' : 'blue'}>
          {isRead ? 'Lu' : 'Non lu'}
        </Tag>
      ),
    },
    {
      title: 'Date',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 150,
      render: (date) => new Date(date).toLocaleDateString('fr-FR'),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Modifier
          </Button>
          <Popconfirm
            title="Supprimer cette notification ?"
            onConfirm={() => handleDelete(record.id)}
            okText="Oui"
            cancelText="Non"
          >
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
            >
              Supprimer
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (!isAdmin()) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <Title level={3}>Accès refusé</Title>
        <Text>Vous devez être administrateur pour accéder à cette page.</Text>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Card
        title={
          <Space>
            <BellOutlined style={{ color: '#1890ff' }} />
            <span>Gestion des Notifications</span>
          </Space>
        }
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleCreate}
          >
            Créer une notification
          </Button>
        }
      >
        {/* Statistiques */}
        {statistics && (
          <>
            <Row gutter={16} style={{ marginBottom: 24 }}>
              <Col span={6}>
                <Statistic
                  title="Total"
                  value={statistics.total}
                  prefix={<BellOutlined />}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="Non lues"
                  value={statistics.unread}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="Lues"
                  value={statistics.read}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="Taux de lecture"
                  value={statistics.total > 0 ? Math.round((statistics.read / statistics.total) * 100) : 0}
                  suffix="%"
                />
              </Col>
            </Row>
            <Divider />
          </>
        )}

        {/* Table des notifications */}
        <Table
          columns={columns}
          dataSource={notifications}
          loading={loading}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total: ${total} notifications`,
          }}
        />
      </Card>

      {/* Modal de création/édition */}
      <Modal
        title={
          editingNotification
            ? 'Modifier la notification'
            : 'Créer une notification'
        }
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setEditingNotification(null);
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="title"
            label="Titre"
            rules={[
              { required: true, message: 'Veuillez entrer un titre' },
              { max: 255, message: 'Le titre ne peut pas dépasser 255 caractères' },
            ]}
          >
            <Input placeholder="Ex: Nouvelle fonctionnalité disponible" />
          </Form.Item>

          <Form.Item
            name="message"
            label="Message"
            rules={[{ required: true, message: 'Veuillez entrer un message' }]}
          >
            <TextArea
              rows={4}
              placeholder="Ex: Découvrez notre nouvelle fonctionnalité de nutrition avancée..."
            />
          </Form.Item>

          <Form.Item
            name="type"
            label="Type de notification"
            rules={[{ required: true, message: 'Veuillez sélectionner un type' }]}
          >
            <Select placeholder="Sélectionner un type">
              <Option value="success">Succès</Option>
              <Option value="info">Information</Option>
              <Option value="warning">Avertissement</Option>
              <Option value="error">Erreur</Option>
              <Option value="update">Mise à jour</Option>
              <Option value="community">Communauté</Option>
              <Option value="video">Vidéo</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="target_subscription_type"
            label="Type d'abonnement cible"
            rules={[{ required: true, message: 'Veuillez sélectionner un type d\'abonnement' }]}
            extra="Sélectionnez le type d'utilisateur qui recevra cette notification"
          >
            <Select placeholder="Sélectionner un type d'abonnement">
              <Option value="all">Tous les utilisateurs</Option>
              <Option value="free">Utilisateurs gratuits</Option>
              <Option value="basic">Utilisateurs Basic</Option>
              <Option value="premium">Utilisateurs Premium</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="user_id"
            label="Utilisateur spécifique (optionnel)"
            extra="Laissez vide pour une notification globale. Si rempli, la notification sera envoyée uniquement à cet utilisateur."
          >
            <Input
              type="number"
              placeholder="ID de l'utilisateur (optionnel)"
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
              >
                {editingNotification ? 'Mettre à jour' : 'Créer'}
              </Button>
              <Button
                onClick={() => {
                  setModalVisible(false);
                  form.resetFields();
                  setEditingNotification(null);
                }}
              >
                Annuler
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminNotificationManagement;

