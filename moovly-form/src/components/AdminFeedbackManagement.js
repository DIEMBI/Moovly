import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Button,
  Space,
  Tag,
  Typography,
  message,
  Popconfirm,
  Statistic,
  Row,
  Col,
  Rate,
  Avatar,
  Divider,
} from 'antd';
import {
  DeleteOutlined,
  StarOutlined,
  UserOutlined,
  BarChartOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import api from '../config/api';
import { isAdmin } from '../utils/auth';

const { Title, Text } = Typography;

const AdminFeedbackManagement = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statistics, setStatistics] = useState(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 20,
    total: 0,
  });

  useEffect(() => {
    if (isAdmin()) {
      fetchFeedbacks();
      fetchStatistics();
    }
  }, []);

  const fetchFeedbacks = async (page = 1) => {
    try {
      setLoading(true);
      const response = await api.get('/admin/feedbacks', {
        params: { page },
      });
      
      // Gérer la pagination Laravel
      if (response.data) {
        setFeedbacks(response.data);
        setPagination({
          current: response.current_page || page,
          pageSize: response.per_page || 20,
          total: response.total || 0,
        });
      } else {
        // Si pas de pagination, traiter comme un tableau simple
        setFeedbacks(Array.isArray(response) ? response : []);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des avis:', error);
      message.error('Erreur lors du chargement des avis');
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const stats = await api.get('/admin/feedbacks/statistics');
      setStatistics(stats);
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/feedbacks/${id}`);
      message.success('Avis supprimé avec succès');
      fetchFeedbacks(pagination.current);
      fetchStatistics();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      message.error(error.message || 'Erreur lors de la suppression de l\'avis');
    }
  };

  const handleTableChange = (newPagination) => {
    fetchFeedbacks(newPagination.current);
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'green';
    if (rating >= 3) return 'orange';
    return 'red';
  };

  const columns = [
    {
      title: 'Utilisateur',
      key: 'user',
      width: 200,
      render: (_, record) => (
        <Space>
          <Avatar style={{ backgroundColor: '#1890ff' }}>
            {record.user?.first_name?.[0] || record.user?.username?.[0] || 'U'}
          </Avatar>
          <div>
            <Text strong>
              {record.user?.first_name} {record.user?.last_name || record.user?.username || 'Utilisateur'}
            </Text>
            <br />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.user?.email}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Note',
      dataIndex: 'rating',
      key: 'rating',
      width: 150,
      render: (rating) => (
        <Space>
          <Rate disabled value={rating || 0} style={{ fontSize: 16 }} />
          {rating > 0 && (
            <Tag color={getRatingColor(rating)}>
              {rating}/5
            </Tag>
          )}
        </Space>
      ),
      sorter: (a, b) => (a.rating || 0) - (b.rating || 0),
    },
    {
      title: 'Commentaire',
      dataIndex: 'comment',
      key: 'comment',
      ellipsis: true,
      render: (comment) => (
        comment ? (
          <Text>{comment}</Text>
        ) : (
          <Text type="secondary" style={{ fontStyle: 'italic' }}>Aucun commentaire</Text>
        )
      ),
    },
    {
      title: 'Date',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 180,
      render: (date) => (
        <Text type="secondary">
          {date ? new Date(date).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          }) : '-'}
        </Text>
      ),
      sorter: (a, b) => new Date(a.created_at) - new Date(b.created_at),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      render: (_, record) => (
        <Popconfirm
          title="Supprimer cet avis ?"
          description="Cette action est irréversible."
          onConfirm={() => handleDelete(record.id)}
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
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <Title level={2} style={{ marginBottom: 20, color: '#1890ff' }}>
        <StarOutlined style={{ marginRight: 8 }} />
        Gestion des Avis
      </Title>

      {/* Statistiques */}
      {statistics && (
        <Card style={{ marginBottom: 20 }}>
          <Row gutter={16}>
            <Col xs={24} sm={12} md={6}>
              <Statistic
                title="Total d'avis"
                value={statistics.total || 0}
                prefix={<StarOutlined />}
              />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic
                title="Note moyenne"
                value={statistics.average_rating || 0}
                precision={2}
                suffix="/ 5"
                prefix={<BarChartOutlined />}
              />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic
                title="Avec commentaires"
                value={statistics.with_comments || 0}
                prefix={<UserOutlined />}
              />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic
                title="Cette semaine"
                value={statistics.recent_count || 0}
                prefix={<ReloadOutlined />}
              />
            </Col>
          </Row>

          {statistics.by_rating && statistics.by_rating.length > 0 && (
            <>
              <Divider />
              <Title level={5}>Répartition par note</Title>
              <Row gutter={16} style={{ marginTop: 16 }}>
                {statistics.by_rating.map((item) => (
                  <Col key={item.rating} xs={12} sm={8} md={4}>
                    <Statistic
                      title={`${item.rating} étoile${item.rating > 1 ? 's' : ''}`}
                      value={item.count}
                    />
                  </Col>
                ))}
              </Row>
            </>
          )}
        </Card>
      )}

      {/* Table des avis */}
      <Card
        title={
          <Space>
            <StarOutlined />
            Liste des Avis ({pagination.total})
          </Space>
        }
        extra={
          <Space>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                fetchFeedbacks(pagination.current);
                fetchStatistics();
              }}
            >
              Actualiser
            </Button>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={feedbacks}
          loading={loading}
          rowKey="id"
          pagination={{
            ...pagination,
            showSizeChanger: true,
            showTotal: (total) => `Total: ${total} avis`,
          }}
          onChange={handleTableChange}
          scroll={{ x: 1000 }}
        />
      </Card>
    </div>
  );
};

export default AdminFeedbackManagement;

