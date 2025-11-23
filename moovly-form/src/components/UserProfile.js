import React, { useState, useEffect } from "react";
import { Card, Avatar, Button, Modal, Form, Input, InputNumber, Select, DatePicker, message, Spin, Tag, Row, Col, Divider } from "antd";
import { UserOutlined, PhoneOutlined, CalendarOutlined, ManOutlined, WomanOutlined, AimOutlined } from "@ant-design/icons";
import profil from "../assets/profil.png";
import api, { auth } from "../config/api";

const { TextArea } = Input;
const { Option } = Select;

// Helper pour convertir une date string en format dayjs (utilisé par Ant Design DatePicker)
// Utilisation d'un import conditionnel pour éviter les problèmes de source-map
let dayjsInstance = null;
try {
  // Import dynamique pour éviter les problèmes de compilation
  dayjsInstance = require('dayjs');
} catch (e) {
  console.warn('dayjs non disponible, utilisation de fallback');
}

const parseDate = (dateString) => {
  if (!dateString) return null;
  if (dayjsInstance) {
    return dayjsInstance(dateString);
  }
  // Fallback: utiliser Date native (Ant Design DatePicker peut accepter Date)
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return null;
  return date;
};

// Helper pour formater une date en YYYY-MM-DD
const formatDate = (date) => {
  if (!date) return null;
  if (typeof date === 'string') return date;
  if (dayjsInstance && dayjsInstance.isDayjs && dayjsInstance.isDayjs(date)) {
    return date.format('YYYY-MM-DD');
  }
  if (date.format && typeof date.format === 'function') {
    // C'est un objet dayjs
    return date.format('YYYY-MM-DD');
  }
  // C'est un objet Date
  const d = new Date(date);
  if (isNaN(d.getTime())) return null;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const UserProfile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async (forceRefresh = false) => {
    try {
      setLoading(true);
      let userData = null;
      
      // Si forceRefresh est true, toujours récupérer depuis l'API
      if (forceRefresh) {
        userData = await api.get("/user");
        if (userData) {
          auth.setUser(userData);
        }
      } else {
        // Essayer d'abord depuis le localStorage
        userData = auth.user();
        
        // Si pas dans le localStorage, récupérer depuis l'API
        if (!userData) {
          userData = await api.get("/user");
          if (userData) {
            auth.setUser(userData);
          }
        }
      }
      
      setUser(userData);
    } catch (error) {
      message.error("Erreur lors du chargement du profil");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return null;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const calculateBMI = (weight, height) => {
    if (!weight || !height || height === 0) return null;
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
  };

  const getBMICategory = (bmi) => {
    if (!bmi) return null;
    if (bmi < 18.5) return { label: "Sous-poids", color: "blue" };
    if (bmi < 25) return { label: "Normal", color: "green" };
    if (bmi < 30) return { label: "Surpoids", color: "orange" };
    return { label: "Obésité", color: "red" };
  };

  const fitnessGoalMap = {
    weight_loss: "Perte de poids",
    muscle_gain: "Prise de masse musculaire",
    endurance: "Endurance",
    flexibility: "Flexibilité",
    general_fitness: "Forme générale",
  };

  const genderMap = {
    male: "Homme",
    female: "Femme",
    other: "Autre",
  };

  const openEditModal = () => {
    form.setFieldsValue({
      first_name: user?.first_name || "",
      last_name: user?.last_name || "",
      username: user?.username || "",
      email: user?.email || "",
      date_of_birth: parseDate(user?.date_of_birth),
      gender: user?.gender || undefined,
      weight: user?.weight || null,
      height: user?.height || null,
      phone: user?.phone || "",
      fitness_goal: user?.fitness_goal || undefined,
      bio: user?.bio || "",
    });
    setIsModalOpen(true);
  };

  const handleUpdate = async () => {
    try {
      // Valider tous les champs du formulaire
      const values = await form.validateFields();
      
      // Validation supplémentaire de la date de naissance
      if (values.date_of_birth) {
        let dateToCheck;
        if (values.date_of_birth.format) {
          // C'est un objet dayjs
          dateToCheck = values.date_of_birth.toDate();
        } else if (values.date_of_birth instanceof Date) {
          dateToCheck = values.date_of_birth;
        } else {
          dateToCheck = new Date(values.date_of_birth);
        }
        
        const today = new Date();
        today.setHours(23, 59, 59, 999);
        
        if (dateToCheck >= today) {
          message.error("La date de naissance doit être antérieure à aujourd'hui. Veuillez corriger cette erreur.");
          return;
        }
      }
      
      // Formater la date de naissance si elle existe
      const updateData = { ...values };
      if (values.date_of_birth) {
        updateData.date_of_birth = formatDate(values.date_of_birth);
      }
      
      const response = await api.put("/profile", updateData);
      
      // Mettre à jour les données utilisateur avec la réponse de l'API
      if (response && response.user) {
        auth.setUser(response.user);
        setUser(response.user);
      }
      
      message.success({
        content: "Profil mis à jour avec succès !",
        duration: 3,
      });
      setIsModalOpen(false);
      
      // Forcer le rafraîchissement depuis l'API pour s'assurer d'avoir les dernières données
      await fetchUserProfile(true);
    } catch (error) {
      // Gérer les erreurs de validation du formulaire
      if (error.errorFields) {
        // Erreurs de validation Ant Design
        const firstError = error.errorFields[0];
        message.error({
          content: firstError.errors[0] || "Veuillez corriger les erreurs dans le formulaire",
          duration: 4,
        });
      } else {
        // Erreurs de l'API
        const errorMessage = error.message || "Erreur lors de la mise à jour du profil";
        message.error({
          content: errorMessage,
          duration: 5,
        });
      }
    }
  };

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
        <Spin size="large" />
      </div>
    );
  }

  const levelMap = {
    beginner: "Débutant",
    intermediate: "Intermédiaire",
    advanced: "Avancé",
    elite: "Élite",
    legend: "Légende",
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
      <Card
        title="Mon Profil"
        style={{
          width: "100%",
          maxWidth: 500,
          borderRadius: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: 20,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <Avatar src={profil} size={100} />
          <h2 style={{ marginTop: 10 }}>
            {user?.name || `${user?.first_name || ''} ${user?.last_name || ''}`.trim() || user?.username || 'Utilisateur'}
          </h2>
          <p style={{ color: "#888", marginBottom: 5 }}>{user?.email}</p>
          <div style={{ marginBottom: 5 }}>
            <Tag color={user?.role === 'admin' ? 'red' : 'blue'}>
              {user?.role === 'admin' ? 'Administrateur' : 'Utilisateur'}
            </Tag>
            {user?.level && (
              <Tag color="green">
                {levelMap[user.level] || user.level}
              </Tag>
            )}
          </div>
          {user?.points !== undefined && (
            <p style={{ color: "#1890ff", fontWeight: "bold" }}>
              Points: {user.points} | Exercices complétés: {user.exercises_completed || 0}
            </p>
          )}
        </div>

        {/* Informations de fitness */}
        <Divider orientation="left">Informations de Fitness</Divider>
        {(!user?.date_of_birth && !user?.gender && !user?.height && !user?.weight && !user?.phone && !user?.fitness_goal && !user?.bio) ? (
          <p style={{ color: "#999", textAlign: "center", padding: "20px 0" }}>
            Aucune information de fitness renseignée. Cliquez sur "Modifier profil" pour ajouter vos informations.
          </p>
        ) : (
          <Row gutter={[16, 16]}>
            {user?.date_of_birth && (
              <Col xs={24} sm={12}>
                <p><CalendarOutlined /> <strong>Âge:</strong> {calculateAge(user.date_of_birth)} ans</p>
              </Col>
            )}
            {user?.gender && (
              <Col xs={24} sm={12}>
                <p>
                  {user.gender === 'male' ? <ManOutlined /> : user.gender === 'female' ? <WomanOutlined /> : <UserOutlined />}
                  <strong> Genre:</strong> {genderMap[user.gender] || user.gender}
                </p>
              </Col>
            )}
            {user?.height && (
              <Col xs={24} sm={12}>
                <p><strong>Taille:</strong> {user.height} cm</p>
              </Col>
            )}
            {user?.weight && (
              <Col xs={24} sm={12}>
                <p><strong>Poids:</strong> {user.weight} kg</p>
              </Col>
            )}
            {user?.weight && user?.height && (
              <Col xs={24}>
                <p>
                  <strong>IMC:</strong> {calculateBMI(user.weight, user.height)} 
                  {getBMICategory(calculateBMI(user.weight, user.height)) && (
                    <Tag color={getBMICategory(calculateBMI(user.weight, user.height)).color} style={{ marginLeft: 8 }}>
                      {getBMICategory(calculateBMI(user.weight, user.height)).label}
                    </Tag>
                  )}
                </p>
              </Col>
            )}
            {user?.phone && (
              <Col xs={24} sm={12}>
                <p><PhoneOutlined /> <strong>Téléphone:</strong> {user.phone}</p>
              </Col>
            )}
            {user?.fitness_goal && (
              <Col xs={24} sm={12}>
                <p>
                  <AimOutlined /> <strong>Objectif:</strong>{" "}
                  <Tag color="purple">{fitnessGoalMap[user.fitness_goal] || user.fitness_goal}</Tag>
                </p>
              </Col>
            )}
            {user?.bio && (
              <Col xs={24}>
                <p><strong>Bio:</strong> {user.bio}</p>
              </Col>
            )}
          </Row>
        )}

        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <Button type="primary" onClick={openEditModal}>
            Modifier profil
          </Button>
        </div>

        <Modal
          title="Modifier Mon Profil"
          open={isModalOpen}
          onOk={handleUpdate}
          onCancel={() => setIsModalOpen(false)}
          okText="Enregistrer"
          cancelText="Annuler"
          width="90%"
          maxWidth={700}
          getContainer={false}
        >
          <Form form={form} layout="vertical">
            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Prénom"
                  name="first_name"
                  rules={[{ required: true, message: "Veuillez entrer votre prénom" }]}
                >
                  <Input prefix={<UserOutlined />} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Nom"
                  name="last_name"
                  rules={[{ required: true, message: "Veuillez entrer votre nom" }]}
                >
                  <Input prefix={<UserOutlined />} />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Nom d'utilisateur"
                  name="username"
                  rules={[{ required: true, message: "Veuillez entrer votre nom d'utilisateur" }]}
                >
                  <Input prefix={<UserOutlined />} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: "Veuillez entrer votre email" },
                    { type: "email", message: "Email invalide" },
                  ]}
                >
                  <Input type="email" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Date de naissance"
                  name="date_of_birth"
                  rules={[
                    {
                      validator: (_, value) => {
                        if (!value) {
                          return Promise.resolve();
                        }
                        // Vérifier si c'est un objet dayjs ou Date
                        let dateToCheck;
                        if (value.format) {
                          // C'est un objet dayjs
                          dateToCheck = value.toDate();
                        } else if (value instanceof Date) {
                          dateToCheck = value;
                        } else {
                          dateToCheck = new Date(value);
                        }
                        
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        dateToCheck.setHours(0, 0, 0, 0);
                        
                        if (dateToCheck >= today) {
                          return Promise.reject(new Error("La date de naissance doit être antérieure à aujourd'hui"));
                        }
                        
                        // Vérifier que la date n'est pas trop ancienne (par exemple, plus de 150 ans)
                        const minDate = new Date();
                        minDate.setFullYear(minDate.getFullYear() - 150);
                        if (dateToCheck < minDate) {
                          return Promise.reject(new Error("La date de naissance semble invalide"));
                        }
                        
                        return Promise.resolve();
                      },
                    },
                  ]}
                >
                  <DatePicker 
                    style={{ width: "100%" }} 
                    format="DD/MM/YYYY"
                    disabledDate={(current) => {
                      // Désactiver les dates futures et les dates trop anciennes
                      if (!current) return false;
                      
                      // Utiliser dayjs si disponible, sinon Date native
                      let today, minDate;
                      if (dayjsInstance) {
                        today = dayjsInstance();
                        minDate = dayjsInstance().subtract(150, 'year');
                        return current && (current.isAfter(today, 'day') || current.isBefore(minDate, 'day'));
                      } else {
                        // Fallback avec Date native
                        today = new Date();
                        today.setHours(23, 59, 59, 999);
                        minDate = new Date();
                        minDate.setFullYear(minDate.getFullYear() - 150);
                        const currentDate = current.toDate ? current.toDate() : new Date(current);
                        return currentDate > today || currentDate < minDate;
                      }
                    }}
                    placeholder="Sélectionner votre date de naissance"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Genre"
                  name="gender"
                >
                  <Select placeholder="Sélectionner votre genre">
                    <Option value="male">Homme</Option>
                    <Option value="female">Femme</Option>
                    <Option value="other">Autre</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Poids (kg)"
                  name="weight"
                  rules={[
                    { type: "number", min: 0, max: 500, message: "Le poids doit être entre 0 et 500 kg" },
                  ]}
                >
                  <InputNumber 
                    style={{ width: "100%" }} 
                    placeholder="Ex: 70" 
                    min={0} 
                    max={500} 
                    step={0.1}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Taille (cm)"
                  name="height"
                  rules={[
                    { type: "number", min: 0, max: 300, message: "La taille doit être entre 0 et 300 cm" },
                  ]}
                >
                  <InputNumber 
                    style={{ width: "100%" }} 
                    placeholder="Ex: 175" 
                    min={0} 
                    max={300} 
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Téléphone"
                  name="phone"
                >
                  <Input prefix={<PhoneOutlined />} placeholder="Ex: +33 6 12 34 56 78" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Objectif de fitness"
                  name="fitness_goal"
                >
                  <Select placeholder="Sélectionner votre objectif">
                    <Option value="weight_loss">Perte de poids</Option>
                    <Option value="muscle_gain">Prise de masse musculaire</Option>
                    <Option value="endurance">Endurance</Option>
                    <Option value="flexibility">Flexibilité</Option>
                    <Option value="general_fitness">Forme générale</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Bio"
              name="bio"
            >
              <TextArea rows={3} placeholder="Parlez-nous de vous et de vos objectifs fitness..." maxLength={500} showCount />
            </Form.Item>
          </Form>
        </Modal>
      </Card>
    </div>
  );
};

export default UserProfile;
