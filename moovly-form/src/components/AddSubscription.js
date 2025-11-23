import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Space, Button, Progress, Divider, AutoComplete, Select, Checkbox, message, Form, Input, InputNumber, Spin, Tag, Alert, Popconfirm } from 'antd';
import { ScheduleOutlined, PlusOutlined, BarChartOutlined, BulbOutlined, TagOutlined, DeleteOutlined } from '@ant-design/icons';
import api from '../config/api';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const AddSubscription = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      // Récupérer tous les abonnements (actifs et inactifs) pour l'admin
      const data = await api.get('/subscriptions?all=true');
      // Filtrer pour exclure les plans Basic et Premium standards (sans promotion)
      // On garde seulement les plans avec promotion_name ou les plans personnalisés
      const filteredData = data.filter(sub => {
        // Exclure les plans Basic et Premium standards (sans promotion_name)
        if ((sub.name === 'Basic' || sub.name === 'Premium') && !sub.promotion_name) {
          return false;
        }
        return true;
      });
      setSubscriptions(filteredData);
    } catch (error) {
      // Si l'endpoint n'existe pas, utiliser l'endpoint standard
      try {
        const data = await api.get('/subscriptions');
        // Filtrer de la même manière
        const filteredData = data.filter(sub => {
          if ((sub.name === 'Basic' || sub.name === 'Premium') && !sub.promotion_name) {
            return false;
          }
          return true;
        });
        setSubscriptions(filteredData);
      } catch (err) {
        console.error('Erreur lors du chargement des abonnements:', err);
      }
    }
  };


  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      
      // Calculer le prix final avec la réduction
      const discount = values.discount_percent || 0;
      const finalPrice = discount > 0 
        ? values.price * (1 - discount / 100) 
        : values.price;
      
      await api.post('/subscriptions', {
        name: values.name,
        price: finalPrice, // Prix final après réduction
        original_price: values.price, // Prix original avant réduction
        discount_percent: discount,
        promotion_name: values.promotion_name || null,
        features: values.features,
        duration_months: values.duration_months || 1,
      });
      
      const discountMsg = discount > 0 
        ? ` avec ${discount}% de réduction (${values.promotion_name || 'promotion'})` 
        : '';
      
      message.success(
        `Abonnement "${values.name}" créé avec succès ! Prix mensuel : ${finalPrice.toLocaleString('fr-FR')} FCFA${discountMsg}`
      );
      form.resetFields();
      await fetchSubscriptions();
    } catch (error) {
      message.error(error.message || "Erreur lors de la création de l'abonnement");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    try {
      await api.delete(`/subscriptions/${id}`);
      message.success(`Abonnement "${name}" supprimé avec succès`);
      await fetchSubscriptions();
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || "Erreur lors de la suppression";
      message.error(errorMessage);
    }
  };

  // Plans fixes avec leurs fonctionnalités définies
  const fixedPlans = {
    'Basic': {
      price: 3000,
      features: [
        'Accès aux vidéos de base',
        'Suivi des entraînements',
        'Support communautaire'
      ]
    },
    'Premium': {
      price: 8000,
      features: [
        'Tout du plan Basic',
        'Vidéos exclusives',
        'Coaching personnalisé',
        'Nutrition avancée'
      ]
    }
  };

  const planOptions = Object.keys(fixedPlans).map(name => ({ value: name }));

  const handlePlanSelect = (value) => {
    const selected = fixedPlans[value];
    if (selected) {
      form.setFieldsValue({
        name: value,
        price: selected.price,
        features: selected.features.join(', '),
        discount_percent: 0,
        promotion_name: '',
      });
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <Title level={2} style={{ marginBottom: 24, color: '#1890ff' }}>
        <PlusOutlined style={{ marginRight: 8 }} />
        Créer un Nouvel Abonnement
      </Title>

      <Row gutter={[16, 16]}>
        {/* Formulaire */}
        <Col xs={24} md={24}>
          <Card title={<Space><ScheduleOutlined style={{ color: '#1890ff' }} />Nouveau Plan d'Abonnement</Space>}>
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
            >
              <Form.Item
                name="name"
                label="Nom du Plan"
                rules={[{ required: true, message: "Le nom du plan est requis" }]}
              >
                <Select
                  placeholder="Sélectionner un plan (Basic ou Premium)"
                  onChange={handlePlanSelect}
                >
                  <Option value="Basic">Basic - 3000 FCFA/mois</Option>
                  <Option value="Premium">Premium - 8000 FCFA/mois</Option>
                </Select>
              </Form.Item>

              <Form.Item shouldUpdate={(prevValues, currentValues) => prevValues.name !== currentValues.name}>
                {({ getFieldValue }) => {
                  const planName = getFieldValue('name');
                  const isFixedPlan = planName && fixedPlans[planName];
                  
                  return isFixedPlan ? (
                    <Alert
                      message={`Plan ${planName} sélectionné`}
                      description={`Les fonctionnalités sont fixes pour ce plan. Vous pouvez uniquement modifier le prix et ajouter une promotion.`}
                      type="info"
                      showIcon
                      style={{ marginBottom: 16 }}
                    />
                  ) : null;
                }}
              </Form.Item>

              <Form.Item
                name="price"
                label="Prix mensuel (FCFA)"
                rules={[{ required: true, message: "Le prix est requis" }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  min={0}
                  formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
                  parser={value => value.replace(/\s?/g, '')}
                  placeholder="3000 pour Basic, 8000 pour Premium"
                />
                <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 4 }}>
                  💡 Vous pouvez modifier le prix (augmenter ou diminuer) selon les promotions
                </Text>
              </Form.Item>

              <Form.Item
                name="features"
                label="Fonctionnalités (fixes pour Basic et Premium)"
                rules={[{ required: true, message: "Les fonctionnalités sont requises" }]}
              >
                {({ getFieldValue }) => {
                  const planName = getFieldValue('name');
                  const isFixedPlan = planName && fixedPlans[planName];
                  
                  return (
                    <TextArea
                      rows={4}
                      readOnly={isFixedPlan}
                      style={isFixedPlan ? { backgroundColor: '#f5f5f5', cursor: 'not-allowed' } : {}}
                      placeholder={isFixedPlan ? "Les fonctionnalités sont automatiquement définies" : "Ex: Accès aux vidéos premium, Coaching personnalisé"}
                    />
                  );
                }}
              </Form.Item>

              <Divider>Promotions et Réductions</Divider>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="discount_percent"
                    label="Réduction (%)"
                    initialValue={0}
                    tooltip="Pourcentage de réduction (ex: 20 pour Black Friday = -20%)"
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      min={0}
                      max={100}
                      placeholder="0"
                      formatter={value => value ? `${value}%` : '0%'}
                      parser={value => value.replace('%', '')}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="promotion_name"
                    label="Nom de la promotion"
                    tooltip="Ex: Black Friday, Promo été, Réduction spéciale"
                  >
                    <Input
                      placeholder="Ex: Black Friday, Promo été"
                      prefix={<TagOutlined />}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item shouldUpdate={(prevValues, currentValues) => 
                prevValues.discount_percent !== currentValues.discount_percent || 
                prevValues.price !== currentValues.price
              }>
                {({ getFieldValue }) => {
                  const price = getFieldValue('price') || 0;
                  const discount = getFieldValue('discount_percent') || 0;
                  const finalPrice = price * (1 - discount / 100);
                  
                  return discount > 0 ? (
                    <Alert
                      message={`Prix final après réduction : ${finalPrice.toLocaleString('fr-FR')} FCFA`}
                      description={`Prix original : ${price.toLocaleString('fr-FR')} FCFA - Réduction : ${discount}%`}
                      type="success"
                      showIcon
                      style={{ marginBottom: 16 }}
                    />
                  ) : null;
                }}
              </Form.Item>

              <Form.Item
                name="duration_months"
                label="Durée par défaut (mois)"
                initialValue={1}
              >
                <Select>
                  <Option value={1}>1 mois</Option>
                  <Option value={3}>3 mois (-5%)</Option>
                  <Option value={6}>6 mois (-10%)</Option>
                  <Option value={12}>12 mois (-20%)</Option>
                </Select>
              </Form.Item>

              <Form.Item>
                <Button type="primary" size="large" block htmlType="submit" loading={loading}>
                  Créer l'Abonnement
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* Plans existants */}
        <Col xs={24}>
          <Card title={<Space><BarChartOutlined /> Plans Existants ({subscriptions.length})</Space>}>
            <div style={{ marginTop: 8, maxHeight: 400, overflowY: 'auto' }}>
              {subscriptions.length === 0 ? (
                <Text type="secondary">Aucun plan créé</Text>
              ) : (
                subscriptions.map((sub) => (
                  <Card 
                    key={sub.id} 
                    size="small" 
                    style={{ 
                      marginBottom: 8,
                      backgroundColor: sub.is_active ? '#f6ffed' : '#fff1f0',
                      border: sub.is_active ? '1px solid #b7eb8f' : '1px solid #ffccc7'
                    }}
                  >
                    <Space direction="vertical" size={4} style={{ width: '100%' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text strong>{sub.name}</Text>
                        <Space>
                          <Tag color={sub.is_active ? 'green' : 'red'}>
                            {sub.is_active ? 'Actif' : 'Inactif'}
                          </Tag>
                          <Popconfirm
                            title={`Supprimer l'abonnement "${sub.name}" ?`}
                            description="Cette action est irréversible. L'abonnement sera définitivement supprimé."
                            onConfirm={() => handleDelete(sub.id, sub.name)}
                            okText="Oui, supprimer"
                            cancelText="Annuler"
                            okButtonProps={{ danger: true }}
                          >
                            <Button
                              type="text"
                              danger
                              size="small"
                              icon={<DeleteOutlined />}
                              title="Supprimer cet abonnement"
                            />
                          </Popconfirm>
                        </Space>
                      </div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Prix: {sub.original_price && sub.original_price > sub.price ? (
                          <>
                            <Text delete style={{ marginRight: 4 }}>
                              {sub.original_price.toLocaleString('fr-FR')}
                            </Text>
                            <Text strong>{sub.price?.toLocaleString('fr-FR')} FCFA/mois</Text>
                            {sub.discount_percent > 0 && (
                              <Tag color="orange" size="small" style={{ marginLeft: 4 }}>
                                -{sub.discount_percent}%
                              </Tag>
                            )}
                          </>
                        ) : (
                          <Text strong>{sub.price?.toLocaleString('fr-FR')} FCFA/mois</Text>
                        )}
                      </Text>
                      {sub.promotion_name && (
                        <Tag color="red" size="small" style={{ marginTop: 4 }}>
                          {sub.promotion_name}
                        </Tag>
                      )}
                      {sub.duration_months && (
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          Durée: {sub.duration_months} mois ({sub.duration_days} jours)
                        </Text>
                      )}
                      {sub.features && (
                        <div style={{ marginTop: 4 }}>
                          <Text type="secondary" style={{ fontSize: 11 }}>Fonctionnalités:</Text>
                          <div style={{ marginTop: 4 }}>
                            {Array.isArray(sub.features) ? (
                              sub.features.slice(0, 2).map((feature, idx) => (
                                <Tag key={idx} size="small" style={{ marginBottom: 2 }}>
                                  {feature}
                                </Tag>
                              ))
                            ) : (
                              <Text style={{ fontSize: 11 }}>
                                {typeof sub.features === 'string' 
                                  ? sub.features.substring(0, 50) + (sub.features.length > 50 ? '...' : '')
                                  : 'N/A'}
                              </Text>
                            )}
                            {Array.isArray(sub.features) && sub.features.length > 2 && (
                              <Text type="secondary" style={{ fontSize: 10, marginLeft: 4 }}>
                                +{sub.features.length - 2} autres
                              </Text>
                            )}
                          </div>
                        </div>
                      )}
                    </Space>
                  </Card>
                ))
              )}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AddSubscription;
