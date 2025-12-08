import React, { useState, useEffect } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  Typography,
  Divider,
  Alert,
  Tag,
  Statistic,
  Modal,
  message,
  Spin,
  Table,
  DatePicker,
  TimePicker,
  Popconfirm,
  Empty,
  List,
  Badge,
  Progress,
  Tabs,
  Timeline,
  Avatar,
  Tooltip,
  Calendar,
  Checkbox,
} from 'antd';

import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CalendarOutlined,
  TrophyOutlined,
  UserOutlined,
  ReloadOutlined,
  FireOutlined,
  HeartOutlined,
  GlobalOutlined,
  AimOutlined,
  RiseOutlined,
  BarChartOutlined,
  BulbOutlined,
  StarOutlined,
  ThunderboltOutlined,
  TeamOutlined,
  BookOutlined,
  DashboardOutlined,
  PlayCircleOutlined,
  YoutubeOutlined,
} from '@ant-design/icons';
import api from '../config/api';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

dayjs.locale('fr');

const Coaching = () => {
  const [activeTab, setActiveTab] = useState('workout');
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statistics, setStatistics] = useState(null);
  const [userData, setUserData] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [goalModalVisible, setGoalModalVisible] = useState(false);
  const [sessionModalVisible, setSessionModalVisible] = useState(false);
  const [completeModalVisible, setCompleteModalVisible] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [form] = Form.useForm();
  const [goalForm] = Form.useForm();
  const [sessionForm] = Form.useForm();
  const [completeForm] = Form.useForm();
  const [hasAccess, setHasAccess] = useState(true);
  const [goals, setGoals] = useState([]);
  const [workoutPlan, setWorkoutPlan] = useState(null);
  const [workoutPlanModalVisible, setWorkoutPlanModalVisible] = useState(false);
  const [workoutPlanForm] = Form.useForm();
  const [selectedDays, setSelectedDays] = useState([]);
  const [savedPlans, setSavedPlans] = useState([]);
  const [savedPlansModalVisible, setSavedPlansModalVisible] = useState(false);
  const [videos, setVideos] = useState([]);
  const [loadingVideos, setLoadingVideos] = useState(false);

  useEffect(() => {
    fetchUserData();
    fetchWorkoutPlan();
    fetchSavedPlans();
    fetchVideos();
  }, []);

  // Fonction pour mapper les types d'entraînement aux catégories de vidéos
  const getVideoCategoryForWorkout = (workoutType) => {
    const categoryMap = {
      'Cardio HIIT': 'hiit',
      'Musculation - Haut du corps': 'upper-body',
      'Musculation - Bas du corps': 'lower-body',
      'Musculation - Corps complet': 'full-body',
      'Cardio - Course': 'cardio',
      'Cardio - Vélo': 'cardio',
      'Yoga / Récupération': 'yoga',
      'Pilates': 'pilates',
      'Entraînement complet': 'full-body',
      'Repos actif': 'stretching',
      'Repos': null,
    };
    return categoryMap[workoutType] || 'full-body';
  };

  // Fonction pour obtenir les exercices recommandés selon le type d'entraînement
  const getRecommendedExercises = (workoutType) => {
    const exercisesMap = {
      'Cardio HIIT': [
        { name: 'Burpees', sets: '3x10', rest: '30s', description: 'Exercice complet pour tout le corps' },
        { name: 'Mountain Climbers', sets: '3x20', rest: '30s', description: 'Cardio intense' },
        { name: 'Jumping Jacks', sets: '3x30', rest: '20s', description: 'Échauffement cardio' },
        { name: 'High Knees', sets: '3x30', rest: '30s', description: 'Cardio dynamique' },
        { name: 'Planche sautée', sets: '3x10', rest: '45s', description: 'Renforcement + cardio' },
      ],
      'Musculation - Haut du corps': [
        { name: 'Pompes', sets: '3x12', rest: '60s', description: 'Pectoraux, triceps, épaules' },
        { name: 'Dips', sets: '3x10', rest: '60s', description: 'Triceps et épaules' },
        { name: 'Tractions', sets: '3x8', rest: '90s', description: 'Dos et biceps' },
        { name: 'Développé incliné', sets: '3x10', rest: '90s', description: 'Pectoraux supérieurs' },
        { name: 'Élévations latérales', sets: '3x15', rest: '45s', description: 'Épaules' },
      ],
      'Musculation - Bas du corps': [
        { name: 'Squats', sets: '4x12', rest: '90s', description: 'Quadriceps, fessiers' },
        { name: 'Fentes', sets: '3x12 chaque jambe', rest: '60s', description: 'Jambes et fessiers' },
        { name: 'Soulevé de terre', sets: '3x10', rest: '120s', description: 'Ischio-jambiers, dos' },
        { name: 'Hip Thrust', sets: '3x15', rest: '90s', description: 'Fessiers' },
        { name: 'Mollets', sets: '4x20', rest: '45s', description: 'Mollets' },
      ],
      'Musculation - Corps complet': [
        { name: 'Squats', sets: '3x12', rest: '60s', description: 'Jambes' },
        { name: 'Pompes', sets: '3x12', rest: '60s', description: 'Haut du corps' },
        { name: 'Planche', sets: '3x45s', rest: '60s', description: 'Gainage' },
        { name: 'Burpees', sets: '3x8', rest: '90s', description: 'Corps complet' },
        { name: 'Mountain Climbers', sets: '3x20', rest: '45s', description: 'Cardio + gainage' },
      ],
      'Cardio - Course': [
        { name: 'Échauffement 5 min', sets: '1x5min', rest: '-', description: 'Course légère' },
        { name: 'Intervalles rapides', sets: '5x1min', rest: '2min', description: 'Course rapide' },
        { name: 'Récupération active', sets: '5x2min', rest: '-', description: 'Marche rapide' },
        { name: 'Étirements', sets: '1x10min', rest: '-', description: 'Retour au calme' },
      ],
      'Cardio - Vélo': [
        { name: 'Échauffement 5 min', sets: '1x5min', rest: '-', description: 'Résistance légère' },
        { name: 'Intervalles', sets: '5x2min', rest: '1min', description: 'Résistance élevée' },
        { name: 'Récupération', sets: '5x2min', rest: '-', description: 'Résistance légère' },
        { name: 'Retour au calme', sets: '1x5min', rest: '-', description: 'Étirements' },
      ],
      'Yoga / Récupération': [
        { name: 'Posture de l\'enfant', sets: '3x30s', rest: '30s', description: 'Détente dos' },
        { name: 'Chat-vache', sets: '2x10', rest: '30s', description: 'Mobilité colonne' },
        { name: 'Torsion assise', sets: '2x30s chaque côté', rest: '30s', description: 'Détente' },
        { name: 'Pigeon', sets: '2x45s chaque jambe', rest: '30s', description: 'Hanche' },
        { name: 'Savasana', sets: '1x5min', rest: '-', description: 'Relaxation' },
      ],
      'Pilates': [
        { name: 'The Hundred', sets: '1x100', rest: '30s', description: 'Échauffement' },
        { name: 'Roll Up', sets: '3x8', rest: '30s', description: 'Abdominaux' },
        { name: 'Single Leg Stretch', sets: '2x10 chaque jambe', rest: '30s', description: 'Abdos + jambes' },
        { name: 'Criss Cross', sets: '2x20', rest: '30s', description: 'Obliques' },
        { name: 'Plank', sets: '3x30s', rest: '60s', description: 'Gainage' },
      ],
      'Entraînement complet': [
        { name: 'Squats', sets: '3x12', rest: '60s', description: 'Jambes' },
        { name: 'Pompes', sets: '3x12', rest: '60s', description: 'Haut du corps' },
        { name: 'Burpees', sets: '3x8', rest: '90s', description: 'Corps complet' },
        { name: 'Planche', sets: '3x45s', rest: '60s', description: 'Gainage' },
        { name: 'Mountain Climbers', sets: '3x20', rest: '45s', description: 'Cardio' },
      ],
      'Repos actif': [
        { name: 'Marche', sets: '1x20min', rest: '-', description: 'Marche légère' },
        { name: 'Étirements légers', sets: '1x10min', rest: '-', description: 'Mobilité' },
        { name: 'Respiration', sets: '1x5min', rest: '-', description: 'Relaxation' },
      ],
      'Repos': [],
    };
    return exercisesMap[workoutType] || [];
  };

  const fetchVideos = async () => {
    try {
      setLoadingVideos(true);
      const videosData = await api.get('/videos');
      setVideos(Array.isArray(videosData) ? videosData : []);
    } catch (error) {
      console.error('Erreur lors du chargement des vidéos:', error);
      setVideos([]);
    } finally {
      setLoadingVideos(false);
    }
  };

  // Fonction pour obtenir les vidéos pour un type d'entraînement
  const getVideosForWorkout = (workoutType) => {
    const category = getVideoCategoryForWorkout(workoutType);
    if (!category) return [];
    return videos.filter(video => 
      video.category === category && video.status === 'published'
    ).slice(0, 3); // Limiter à 3 vidéos par type
  };

  const fetchUserData = async () => {
    try {
      const data = await api.get('/user');
      setUserData(data);
    } catch (error) {
      console.error('Erreur lors du chargement des données utilisateur:', error);
    }
  };

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const data = await api.get('/coaching/sessions');
      setSessions(Array.isArray(data) ? data : []);
      setHasAccess(true);
    } catch (error) {
      console.error('Erreur lors du chargement des sessions:', error);
      if (error.message?.includes('Premium') || error.message?.includes('403')) {
        setHasAccess(false);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const stats = await api.get('/coaching/sessions/statistics');
      setStatistics(stats);
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
    }
  };

  const fetchGoals = async () => {
    try {
      const data = await api.get('/coaching/goals');
      setGoals(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Erreur lors du chargement des objectifs:', error);
      setGoals([]);
    }
  };

  const fetchWorkoutPlan = async () => {
    try {
      const data = await api.get('/coaching/workout-plan');
      // Si pas de plan, l'API retourne has_plan: false
      if (data.has_plan === false) {
        setWorkoutPlan(null);
        return;
      }
      // Adapter les données de l'API au format attendu
      setWorkoutPlan({
        weeklySchedule: data.weekly_schedule || [],
        currentWeek: data.current_week || 1,
        totalWeeks: data.total_weeks || 12,
        exercises: data.exercises || [],
        id: data.id,
        title: data.title,
        description: data.description,
      });
    } catch (error) {
      console.error('Erreur lors du chargement du plan d\'entraînement:', error);
      setWorkoutPlan(null);
    }
  };

  const handleCreateGoal = async (values) => {
    try {
      const data = {
        ...values,
        deadline: values.deadline.format('YYYY-MM-DD'),
      };
      await api.post('/coaching/goals', data);
      message.success('Objectif créé avec succès');
      setGoalModalVisible(false);
      goalForm.resetFields();
      setSelectedGoal(null);
      fetchGoals();
    } catch (error) {
      console.error('Erreur lors de la création de l\'objectif:', error);
      message.error(error.message || 'Erreur lors de la création de l\'objectif');
    }
  };

  const handleEditGoal = (goal) => {
    setSelectedGoal(goal);
    goalForm.setFieldsValue({
      title: goal.title,
      category: goal.category,
      target: goal.target,
      unit: goal.unit,
      deadline: goal.deadline ? dayjs(goal.deadline) : null,
    });
    setGoalModalVisible(true);
  };

  const handleUpdateGoal = async (values) => {
    try {
      const data = {
        ...values,
        deadline: values.deadline.format('YYYY-MM-DD'),
      };
      await api.put(`/coaching/goals/${selectedGoal.id}`, data);
      message.success('Objectif mis à jour avec succès');
      setGoalModalVisible(false);
      goalForm.resetFields();
      setSelectedGoal(null);
      fetchGoals();
    } catch (error) {
      console.error('Erreur lors de la mise à jour de l\'objectif:', error);
      message.error(error.message || 'Erreur lors de la mise à jour de l\'objectif');
    }
  };

  const handleDeleteGoal = async (id) => {
    try {
      await api.delete(`/coaching/goals/${id}`);
      message.success('Objectif supprimé avec succès');
      fetchGoals();
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'objectif:', error);
      message.error(error.message || 'Erreur lors de la suppression de l\'objectif');
    }
  };

  const handleCreateSession = () => {
    setSelectedSession(null);
    sessionForm.resetFields();
    setSessionModalVisible(true);
  };

  const handleEditSession = (session) => {
    setSelectedSession(session);
    sessionForm.setFieldsValue({
      title: session.title,
      description: session.description,
      type: session.type || 'general',
      scheduled_at: session.scheduled_at ? dayjs(session.scheduled_at) : null,
      duration_minutes: session.duration_minutes || 60,
      goals: Array.isArray(session.goals) ? session.goals : [],
    });
    setSessionModalVisible(true);
  };

  const handleSubmitSession = async (values) => {
    try {
      const data = {
        ...values,
        scheduled_at: values.scheduled_at.format('YYYY-MM-DD HH:mm:ss'),
        goals: values.goals || [],
      };

      if (selectedSession) {
        await api.put(`/coaching/sessions/${selectedSession.id}`, data);
        message.success('Session mise à jour avec succès');
      } else {
        await api.post('/coaching/sessions', data);
        message.success('Session créée avec succès');
      }

      setSessionModalVisible(false);
      sessionForm.resetFields();
      setSelectedSession(null);
      fetchSessions();
      fetchStatistics();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      message.error(error.message || 'Erreur lors de la sauvegarde de la session');
    }
  };

  const handleDeleteSession = async (id) => {
    try {
      await api.delete(`/coaching/sessions/${id}`);
      message.success('Session supprimée avec succès');
      fetchSessions();
      fetchStatistics();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      message.error(error.message || 'Erreur lors de la suppression de la session');
    }
  };

  const handleCompleteSession = (session) => {
    setSelectedSession(session);
    completeForm.setFieldsValue({
      notes: session.notes || '',
      objectifs_atteints: session.progress?.objectifs_atteints || undefined,
      objectifs_totaux: session.progress?.objectifs_totaux || undefined,
      satisfaction: session.progress?.satisfaction || undefined,
    });
    setCompleteModalVisible(true);
  };

  const handleCompleteSubmit = async (values) => {
    try {
      const progress = {};
      if (values.objectifs_atteints !== undefined) progress.objectifs_atteints = values.objectifs_atteints;
      if (values.objectifs_totaux !== undefined) progress.objectifs_totaux = values.objectifs_totaux;
      if (values.satisfaction !== undefined) progress.satisfaction = values.satisfaction;

      const data = {
        notes: values.notes || null,
        progress: Object.keys(progress).length > 0 ? progress : null,
      };

      await api.post(`/coaching/sessions/${selectedSession.id}/complete`, data);
      message.success('Session marquée comme complétée');
      setCompleteModalVisible(false);
      completeForm.resetFields();
      setSelectedSession(null);
      fetchSessions();
      fetchStatistics();
    } catch (error) {
      console.error('Erreur lors de la complétion:', error);
      message.error(error.message || 'Erreur lors de la complétion de la session');
    }
  };

  const fetchSavedPlans = async () => {
    try {
      const data = await api.get('/coaching/workout-plans');
      setSavedPlans(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Erreur lors du chargement des plans sauvegardés:', error);
      setSavedPlans([]);
    }
  };

  const handleCreateWorkoutPlan = () => {
    // Toujours créer un nouveau plan (formulaire vide)
    workoutPlanForm.resetFields();
    setSelectedDays([]);
    setWorkoutPlanModalVisible(true);
  };

  const handleSaveCurrentPlan = async () => {
    if (!workoutPlan) {
      message.warning('Aucun plan actif à sauvegarder');
      return;
    }
    try {
      await api.post(`/coaching/workout-plans/${workoutPlan.id}/save`);
      message.success('Plan sauvegardé avec succès');
      fetchSavedPlans();
      fetchWorkoutPlan();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      message.error(error.message || 'Erreur lors de la sauvegarde du plan');
    }
  };

  const handleActivatePlan = async (planId) => {
    try {
      await api.post(`/coaching/workout-plans/${planId}/activate`);
      message.success('Plan activé avec succès');
      setSavedPlansModalVisible(false);
      fetchWorkoutPlan();
      fetchSavedPlans();
    } catch (error) {
      console.error('Erreur lors de l\'activation:', error);
      message.error(error.message || 'Erreur lors de l\'activation du plan');
    }
  };

  const handleDeletePlan = async (planId) => {
    try {
      await api.delete(`/coaching/workout-plans/${planId}`);
      message.success('Plan supprimé avec succès');
      fetchSavedPlans();
      if (workoutPlan && workoutPlan.id === planId) {
        fetchWorkoutPlan();
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      message.error(error.message || 'Erreur lors de la suppression du plan');
    }
  };

  const handleSubmitWorkoutPlan = async (values) => {
    try {
      // Construire le planning hebdomadaire à partir des jours sélectionnés
      const weeklySchedule = [];
      const daysOfWeek = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
      
      daysOfWeek.forEach(day => {
        if (selectedDays.includes(day)) {
          const workoutType = values[`workout_${day}`] || 'Entraînement';
          const selectedVideos = values[`videos_${day}`] || [];
          
          // Toujours créer un nouveau plan avec completed: false
          weeklySchedule.push({
            day: day,
            workout: workoutType,
            duration: values[`duration_${day}`] || 30,
            completed: false, // Toujours false pour un nouveau plan
            videos: selectedVideos, // Vidéos sélectionnées pour ce jour
          });
        }
      });

      if (weeklySchedule.length === 0) {
        message.error('Veuillez sélectionner au moins un jour d\'entraînement');
        return;
      }

      const planData = {
        title: values.title || 'Plan d\'entraînement personnalisé',
        description: values.description || '',
        total_weeks: values.total_weeks || 12,
        weekly_schedule: weeklySchedule,
        exercises: [],
      };

      await api.post('/coaching/workout-plan', planData);
      message.success('Nouveau plan d\'entraînement créé avec succès');
      setWorkoutPlanModalVisible(false);
      workoutPlanForm.resetFields();
      setSelectedDays([]);
      fetchWorkoutPlan();
      fetchSavedPlans();
    } catch (error) {
      console.error('Erreur lors de la création du plan:', error);
      message.error(error.message || 'Erreur lors de la création du plan');
    }
  };

  const getProgressData = () => {
    // Données simulées pour les graphiques
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      last7Days.push({
        date: dayjs().subtract(i, 'day').format('DD/MM'),
        calories: Math.floor(Math.random() * 500) + 200,
        workouts: Math.floor(Math.random() * 3) + 1,
        weight: userData?.weight ? (userData.weight - (6 - i) * 0.1).toFixed(1) : null,
      });
    }
    return last7Days;
  };

  const getGoalProgressData = () => {
    if (goals.length === 0) return [];
    return goals.map(goal => ({
      name: goal.title.length > 15 ? goal.title.substring(0, 15) + '...' : goal.title,
      value: Math.round((goal.current / goal.target) * 100),
      target: goal.target,
      current: goal.current,
    }));
  };

  const COLORS = ['#1890ff', '#52c41a', '#faad14', '#f5222d', '#722ed1'];

  if (!hasAccess) {
    return (
      <div style={{ padding: '20px' }}>
        <Alert
          message="Accès réservé aux abonnés Premium"
          description="Le coaching personnalisé est une fonctionnalité exclusive pour les utilisateurs Premium. Veuillez mettre à niveau votre abonnement pour accéder à cette fonctionnalité."
          type="warning"
          showIcon
          action={
            <Button type="primary" href="#/dashboard?key=5-1">
              Voir les abonnements
            </Button>
          }
        />
      </div>
    );
  }

  const renderDashboard = () => (
    <div>
      {/* Vue d'ensemble */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Sessions cette semaine"
              value={statistics?.upcoming_sessions || 0}
              prefix={<CalendarOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Objectifs actifs"
              value={goals.filter(g => g.status === 'in_progress').length}
              prefix={<AimOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Taux de complétion"
              value={statistics?.completion_rate || 0}
              suffix="%"
              prefix={<TrophyOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Niveau actuel"
              value={userData?.level || 'beginner'}
              prefix={<StarOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Graphiques de progression */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="Progression sur 7 jours" extra={<BarChartOutlined />}>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={getProgressData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <RechartsTooltip />
                <Legend />
                <Line type="monotone" dataKey="calories" stroke="#1890ff" name="Calories brûlées" />
                <Line type="monotone" dataKey="workouts" stroke="#52c41a" name="Séances" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Progression des objectifs" extra={<AimOutlined />}>
            {getGoalProgressData().length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={getGoalProgressData()}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {getGoalProgressData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <Empty description="Aucun objectif" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            )}
          </Card>
        </Col>
      </Row>

      {/* Objectifs en cours */}
      <Card
        title={
          <Space>
            <AimOutlined />
            Mes Objectifs
          </Space>
        }
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setGoalModalVisible(true)}>
            Nouvel objectif
          </Button>
        }
        style={{ marginBottom: 24 }}
      >
        <Row gutter={[16, 16]}>
          {goals.filter(g => g.status === 'in_progress').slice(0, 4).map(goal => (
            <Col xs={24} sm={12} md={6} key={goal.id}>
              <Card size="small">
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Text strong>{goal.title}</Text>
                  <Progress
                    percent={Math.round((goal.current / goal.target) * 100)}
                    status={goal.current >= goal.target ? 'success' : 'active'}
                  />
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {goal.current} / {goal.target} {goal.unit}
                  </Text>
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    Échéance: {dayjs(goal.deadline).format('DD/MM/YYYY')}
                  </Text>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Recommandations */}
      <Card
        title={
          <Space>
            <BulbOutlined />
            Recommandations personnalisées
          </Space>
        }
      >
        <List
          dataSource={[
            { type: 'success', icon: <ThunderboltOutlined />, title: 'Excellent travail !', message: 'Vous avez complété 5 séances cette semaine. Continuez ainsi !' },
            { type: 'warning', icon: <HeartOutlined />, title: 'Récupération', message: 'N\'oubliez pas de prendre un jour de repos cette semaine.' },
            { type: 'info', icon: <FireOutlined />, title: 'Intensité', message: 'Augmentez progressivement l\'intensité de vos entraînements pour de meilleurs résultats.' },
          ]}
          renderItem={item => (
            <List.Item>
              <List.Item.Meta
                avatar={<Avatar icon={item.icon} style={{ backgroundColor: item.type === 'success' ? '#52c41a' : item.type === 'info' ? '#1890ff' : '#faad14' }} />}
                title={item.title}
                description={item.message}
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );

  const renderWorkoutPlan = () => {
    // Calculer les statistiques
    const totalDays = workoutPlan?.weeklySchedule?.length || 0;
    const completedDays = workoutPlan?.weeklySchedule?.filter(d => d.completed).length || 0;
    const completionRate = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;
    const totalDuration = workoutPlan?.weeklySchedule?.reduce((sum, day) => sum + (day.duration || 0), 0) || 0;

    return (
    <div>
      {/* En-tête avec statistiques */}
      {workoutPlan && (
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24} sm={6}>
            <Card>
              <Statistic
                title="Semaine actuelle"
                value={workoutPlan?.currentWeek || 1}
                suffix={`/ ${workoutPlan?.totalWeeks || 12}`}
                prefix={<CalendarOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card>
              <Statistic
                title="Progression"
                value={completionRate}
                suffix="%"
                prefix={<RiseOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card>
              <Statistic
                title="Séances complétées"
                value={completedDays}
                suffix={`/ ${totalDays}`}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#722ed1' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card>
              <Statistic
                title="Temps total/semaine"
                value={totalDuration}
                suffix="min"
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#faad14' }}
              />
            </Card>
          </Col>
        </Row>
      )}

      <Card
        title={
          <Space>
            <FireOutlined />
            Plan d'entraînement personnalisé
          </Space>
        }
        extra={
          <Space>
            {workoutPlan && (
              <>
                <Progress
                  type="circle"
                  percent={Math.round(((workoutPlan?.currentWeek || 1) / (workoutPlan?.totalWeeks || 12)) * 100)}
                  size={60}
                  format={(percent) => `${percent}%`}
                />
                <Button 
                  icon={<BookOutlined />}
                  onClick={handleSaveCurrentPlan}
                >
                  Sauvegarder ce plan
                </Button>
              </>
            )}
            <Button 
              icon={<BookOutlined />}
              onClick={() => setSavedPlansModalVisible(true)}
            >
              Mes plans sauvegardés ({savedPlans ? savedPlans.filter(p => p.status === 'saved').length : 0})
            </Button>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={handleCreateWorkoutPlan}
              size="large"
            >
              Nouveau plan
            </Button>
          </Space>
        }
        style={{ marginBottom: 24 }}
      >
        {!workoutPlan ? (
          <Empty 
            description="Vous n'avez pas encore de plan d'entraînement personnalisé"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreateWorkoutPlan}>
              Créer mon plan d'entraînement
            </Button>
          </Empty>
        ) : (
          <Row gutter={[16, 16]}>
            {workoutPlan?.weeklySchedule?.map((day, index) => (
              <Col xs={24} sm={12} md={8} lg={6} key={index}>
                <Card
                  size="small"
                  style={{
                    border: day.completed ? '2px solid #52c41a' : '1px solid #d9d9d9',
                    backgroundColor: day.completed ? '#f6ffed' : '#fff',
                  }}
                  hoverable
                >
                  <Space direction="vertical" style={{ width: '100%' }} size="small">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text strong style={{ fontSize: 16 }}>{day.day}</Text>
                      {day.completed ? (
                        <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 20 }} />
                      ) : (
                        <ClockCircleOutlined style={{ color: '#1890ff', fontSize: 20 }} />
                      )}
                    </div>
                    <Divider style={{ margin: '8px 0' }} />
                    <Text strong style={{ color: '#1890ff' }}>{day.workout}</Text>
                    <Space>
                      <Tag icon={<ClockCircleOutlined />} color="blue">
                        {day.duration} min
                      </Tag>
                      {day.completed && <Tag color="green">Complété</Tag>}
                    </Space>
                    {!day.completed && (
                      <Button
                        type="primary"
                        block
                        icon={<CheckCircleOutlined />}
                        onClick={async () => {
                          try {
                            await api.post('/coaching/workout-plan/progress', {
                              day: day.day,
                              completed: true,
                            });
                            message.success(`${day.day} marqué comme complété !`);
                            fetchWorkoutPlan();
                          } catch (error) {
                            message.error('Erreur lors de la mise à jour');
                          }
                        }}
                      >
                        Marquer comme complété
                      </Button>
                    )}
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Card>

      {workoutPlan && (
        <>
          {/* Vidéos recommandées par jour */}
          {workoutPlan?.weeklySchedule && workoutPlan.weeklySchedule.length > 0 && (
            <Card 
              title={
                <Space>
                  <YoutubeOutlined />
                  Vidéos d'entraînement recommandées
                </Space>
              }
              style={{ marginTop: 24 }}
            >
              <Row gutter={[16, 16]}>
                {workoutPlan.weeklySchedule.map((day, index) => {
                  // Utiliser les vidéos sélectionnées dans le plan, sinon les vidéos recommandées
                  const dayVideos = day.videos && day.videos.length > 0
                    ? videos.filter(v => day.videos.includes(v.id))
                    : getVideosForWorkout(day.workout);
                  if (dayVideos.length === 0) return null;
                  
                  return (
                    <Col xs={24} sm={12} md={8} key={index}>
                      <Card
                        size="small"
                        title={
                          <Space>
                            <PlayCircleOutlined />
                            <Text strong>{day.day}</Text>
                            <Tag color="blue">{day.workout}</Tag>
                          </Space>
                        }
                        style={{ height: '100%' }}
                      >
                        <List
                          dataSource={dayVideos}
                          renderItem={(video) => (
                            <List.Item
                              style={{ padding: '8px 0', cursor: 'pointer' }}
                              onClick={() => {
                                const youtubeUrl = video.youtube_url || video.youtubeUrl;
                                if (youtubeUrl) {
                                  window.open(youtubeUrl, '_blank');
                                }
                              }}
                            >
                              <List.Item.Meta
                                avatar={
                                  <Avatar 
                                    icon={<PlayCircleOutlined />}
                                    style={{ backgroundColor: '#ff4d4f' }}
                                  />
                                }
                                title={
                                  <Text 
                                    ellipsis 
                                    style={{ fontSize: 13 }}
                                  >
                                    {video.title}
                                  </Text>
                                }
                                description={
                                  <Space>
                                    <Text type="secondary" style={{ fontSize: 11 }}>
                                      {video.instructor}
                                    </Text>
                                    {video.rating && (
                                      <Space size={4}>
                                        <StarOutlined style={{ color: '#faad14', fontSize: 12 }} />
                                        <Text type="secondary" style={{ fontSize: 11 }}>
                                          {video.rating}
                                        </Text>
                                      </Space>
                                    )}
                                  </Space>
                                }
                              />
                            </List.Item>
                          )}
                        />
                      </Card>
                    </Col>
                  );
                })}
              </Row>
              {workoutPlan.weeklySchedule.every(day => getVideosForWorkout(day.workout).length === 0) && (
                <Empty 
                  description="Aucune vidéo disponible pour ces types d'entraînement"
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
              )}
            </Card>
          )}

          <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
            <Col xs={24} lg={12}>
              <Card 
                title={
                  <Space>
                    <BulbOutlined />
                    Exercices recommandés
                  </Space>
                }
                extra={
                  <Badge 
                    count={(() => {
                      const allExercises = [];
                      if (workoutPlan?.weeklySchedule) {
                        workoutPlan.weeklySchedule.forEach(day => {
                          const exercises = getRecommendedExercises(day.workout);
                          exercises.forEach(ex => {
                            if (!allExercises.find(e => e.name === ex.name)) {
                              allExercises.push(ex);
                            }
                          });
                        });
                      }
                      return allExercises.length;
                    })()}
                  />
                }
              >
                {(() => {
                  // Obtenir les exercices recommandés pour le plan actuel
                  const allExercises = [];
                  if (workoutPlan?.weeklySchedule) {
                    workoutPlan.weeklySchedule.forEach(day => {
                      const exercises = getRecommendedExercises(day.workout);
                      exercises.forEach(ex => {
                        if (!allExercises.find(e => e.name === ex.name)) {
                          allExercises.push(ex);
                        }
                      });
                    });
                  }
                  
                  // Ajouter les exercices du plan s'il y en a
                  if (workoutPlan?.exercises && workoutPlan.exercises.length > 0) {
                    workoutPlan.exercises.forEach(ex => {
                      if (!allExercises.find(e => e.name === ex.name)) {
                        allExercises.push(ex);
                      }
                    });
                  }

                  return allExercises.length > 0 ? (
                    <List
                      dataSource={allExercises}
                      renderItem={(item, index) => (
                        <List.Item>
                          <List.Item.Meta
                            avatar={
                              <Avatar 
                                style={{ backgroundColor: '#1890ff' }}
                                icon={<FireOutlined />}
                              >
                                {index + 1}
                              </Avatar>
                            }
                            title={<Text strong>{item.name}</Text>}
                            description={
                              <Space direction="vertical" size="small">
                                <Space>
                                  <Tag color="blue">{item.sets}</Tag>
                                  <Text type="secondary">Repos: {item.rest}</Text>
                                </Space>
                                {item.description && (
                                  <Text type="secondary" style={{ fontSize: 12 }}>
                                    {item.description}
                                  </Text>
                                )}
                              </Space>
                            }
                          />
                        </List.Item>
                      )}
                    />
                  ) : (
                    <Empty description="Aucun exercice recommandé" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                  );
                })()}
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card 
                title={
                  <Space>
                    <TeamOutlined />
                    Conseils du coach
                  </Space>
                }
              >
                <List
                  dataSource={[
                    { icon: <ThunderboltOutlined />, text: 'Échauffez-vous 5-10 minutes avant chaque séance', color: '#1890ff' },
                    { icon: <HeartOutlined />, text: 'Hydratez-vous régulièrement pendant l\'entraînement', color: '#52c41a' },
                    { icon: <ClockCircleOutlined />, text: 'Respectez les temps de repos entre les séries', color: '#faad14' },
                    { icon: <BulbOutlined />, text: 'Écoutez votre corps et adaptez l\'intensité si nécessaire', color: '#722ed1' },
                  ]}
                  renderItem={item => (
                    <List.Item>
                      <List.Item.Meta
                        avatar={<Avatar icon={item.icon} style={{ backgroundColor: item.color }} />}
                        description={<Text>{item.text}</Text>}
                      />
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          </Row>

          {/* Graphique de progression hebdomadaire */}
          <Card 
            title={
              <Space>
                <BarChartOutlined />
                Progression de la semaine
              </Space>
            }
            style={{ marginTop: 24 }}
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={workoutPlan?.weeklySchedule?.map(day => ({
                jour: day.day.substring(0, 3),
                durée: day.duration,
                complété: day.completed ? day.duration : 0,
              })) || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="jour" />
                <YAxis />
                <RechartsTooltip />
                <Legend />
                <Bar dataKey="durée" fill="#1890ff" name="Durée (min)" />
                <Bar dataKey="complété" fill="#52c41a" name="Complété (min)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </>
      )}
    </div>
    );
  };

  const renderGoals = () => (
    <div>
      <Card
        title={
          <Space>
            <AimOutlined />
            Mes Objectifs
          </Space>
        }
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setGoalModalVisible(true)}>
            Nouvel objectif
          </Button>
        }
        style={{ marginBottom: 24 }}
      >
        <Table
          dataSource={goals}
          rowKey="id"
          columns={[
            {
              title: 'Objectif',
              dataIndex: 'title',
              key: 'title',
              render: (text, record) => (
                <Space>
                  {record.category === 'fitness' && <FireOutlined />}
                  {record.category === 'mental' && <HeartOutlined />}
                  <Text strong>{text}</Text>
                </Space>
              ),
            },
            {
              title: 'Progression',
              key: 'progress',
              render: (_, record) => (
                <Progress
                  percent={Math.round((record.current / record.target) * 100)}
                  status={record.current >= record.target ? 'success' : 'active'}
                  format={() => `${record.current}/${record.target} ${record.unit}`}
                />
              ),
            },
            {
              title: 'Échéance',
              dataIndex: 'deadline',
              key: 'deadline',
              render: (date) => dayjs(date).format('DD/MM/YYYY'),
            },
            {
              title: 'Statut',
              dataIndex: 'status',
              key: 'status',
              render: (status) => (
                <Tag color={status === 'completed' ? 'green' : status === 'in_progress' ? 'blue' : 'default'}>
                  {status === 'completed' ? 'Atteint' : status === 'in_progress' ? 'En cours' : 'En attente'}
                </Tag>
              ),
            },
            {
              title: 'Actions',
              key: 'actions',
              render: (_, record) => (
                <Space>
                  <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEditGoal(record)}>
                    Modifier
                  </Button>
                  <Popconfirm 
                    title="Supprimer cet objectif ?" 
                    onConfirm={() => handleDeleteGoal(record.id)}
                    okText="Oui"
                    cancelText="Non"
                  >
                    <Button type="link" danger size="small" icon={<DeleteOutlined />}>
                      Supprimer
                    </Button>
                  </Popconfirm>
                </Space>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );

  const renderSessions = () => (
    <div>
      <Card
        title={
          <Space>
            <CalendarOutlined />
            Sessions de coaching
          </Space>
        }
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreateSession}>
            Nouvelle session
          </Button>
        }
      >
        {sessions.length === 0 ? (
          <Empty description="Aucune session de coaching" />
        ) : (
          <List
            dataSource={sessions}
            renderItem={session => (
              <List.Item
                actions={[
                  session.status === 'scheduled' && (
                    <Button 
                      type="link" 
                      size="small" 
                      icon={<CheckCircleOutlined />}
                      onClick={() => handleCompleteSession(session)}
                    >
                      Compléter
                    </Button>
                  ),
                  <Button 
                    type="link" 
                    size="small" 
                    icon={<EditOutlined />}
                    onClick={() => handleEditSession(session)}
                  >
                    Modifier
                  </Button>,
                  <Popconfirm
                    title="Supprimer cette session ?"
                    description="Cette action est irréversible."
                    onConfirm={() => handleDeleteSession(session.id)}
                    okText="Oui"
                    cancelText="Non"
                  >
                    <Button type="link" danger size="small" icon={<DeleteOutlined />}>
                      Supprimer
                    </Button>
                  </Popconfirm>,
                ].filter(Boolean)}
              >
                <List.Item.Meta
                  avatar={
                    <Avatar 
                      icon={
                        session.type === 'fitness' ? <FireOutlined /> : 
                        session.type === 'mental' ? <HeartOutlined /> : 
                        session.type === 'nutrition' ? <BookOutlined /> :
                        <GlobalOutlined />
                      } 
                    />
                  }
                  title={session.title}
                  description={
                    <Space direction="vertical" size="small">
                      <Text>{session.description}</Text>
                      <Space>
                        <Tag>{dayjs(session.scheduled_at).format('DD/MM/YYYY HH:mm')}</Tag>
                        <Tag color={session.status === 'completed' ? 'green' : session.status === 'scheduled' ? 'blue' : 'orange'}>
                          {session.status === 'completed' ? 'Complétée' : session.status === 'scheduled' ? 'Planifiée' : 'En cours'}
                        </Tag>
                      </Space>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Card>
    </div>
  );

  return (
    <div style={{ padding: '20px' }}>
      <Title level={2} style={{ marginBottom: 20, color: '#1890ff' }}>
        <TrophyOutlined style={{ marginRight: 8 }} />
        Coaching Personnalisé
      </Title>

      {renderWorkoutPlan()}

      {/* Modal pour créer/modifier un objectif */}
      <Modal
        title={selectedGoal ? "Modifier l'objectif" : "Nouvel objectif"}
        open={goalModalVisible}
        onCancel={() => {
          setGoalModalVisible(false);
          goalForm.resetFields();
          setSelectedGoal(null);
        }}
        footer={null}
        width={600}
      >
        <Form form={goalForm} layout="vertical" onFinish={selectedGoal ? handleUpdateGoal : handleCreateGoal}>
          <Form.Item
            name="title"
            label="Titre de l'objectif"
            rules={[{ required: true, message: 'Veuillez entrer un titre' }]}
          >
            <Input placeholder="Ex: Perdre 5kg" />
          </Form.Item>
          <Form.Item
            name="category"
            label="Catégorie"
            rules={[{ required: true }]}
            initialValue="fitness"
          >
            <Select>
              <Option value="fitness">
                <Space>
                  <FireOutlined /> Fitness
                </Space>
              </Option>
              <Option value="mental">
                <Space>
                  <HeartOutlined /> Mental
                </Space>
              </Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="target"
            label="Objectif"
            rules={[{ required: true, message: 'Veuillez entrer un objectif' }]}
          >
            <InputNumber style={{ width: '100%' }} min={1} placeholder="Ex: 5" />
          </Form.Item>
          <Form.Item
            name="unit"
            label="Unité"
            rules={[{ required: true }]}
            initialValue="kg"
          >
            <Select>
              <Option value="kg">kg</Option>
              <Option value="km">km</Option>
              <Option value="jours">jours</Option>
              <Option value="séances">séances</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="deadline"
            label="Date limite"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {selectedGoal ? 'Modifier' : 'Créer'}
              </Button>
              <Button onClick={() => {
                setGoalModalVisible(false);
                goalForm.resetFields();
                setSelectedGoal(null);
              }}>
                Annuler
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal pour créer/modifier une session */}
      <Modal
        title={selectedSession ? 'Modifier la session' : 'Nouvelle session de coaching'}
        open={sessionModalVisible}
        onCancel={() => {
          setSessionModalVisible(false);
          sessionForm.resetFields();
          setSelectedSession(null);
        }}
        footer={null}
        width={600}
      >
        <Form
          form={sessionForm}
          layout="vertical"
          onFinish={handleSubmitSession}
        >
          <Form.Item
            name="title"
            label="Titre"
            rules={[{ required: true, message: 'Veuillez entrer un titre' }]}
          >
            <Input placeholder="Ex: Plan d'entraînement personnalisé" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <TextArea
              rows={3}
              placeholder="Description détaillée de la session..."
            />
          </Form.Item>

          <Form.Item
            name="type"
            label="Type de coaching"
            initialValue="general"
          >
            <Select>
              <Option value="fitness">
                <Space>
                  <FireOutlined /> Fitness
                </Space>
              </Option>
              <Option value="mental">
                <Space>
                  <HeartOutlined /> Mental
                </Space>
              </Option>
              <Option value="nutrition">
                <Space>
                  <BookOutlined /> Nutrition
                </Space>
              </Option>
              <Option value="general">
                <Space>
                  <GlobalOutlined /> Général
                </Space>
              </Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="scheduled_at"
            label="Date et heure"
            rules={[{ required: true, message: 'Veuillez sélectionner une date' }]}
          >
            <DatePicker
              showTime
              format="DD/MM/YYYY HH:mm"
              style={{ width: '100%' }}
              disabledDate={(current) => current && current < dayjs().startOf('day')}
            />
          </Form.Item>

          <Form.Item
            name="duration_minutes"
            label="Durée (minutes)"
            initialValue={60}
            rules={[
              { required: true, message: 'Veuillez entrer une durée' },
              { type: 'number', min: 15, max: 300, message: 'Durée entre 15 et 300 minutes' },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={15}
              max={300}
              placeholder="60"
            />
          </Form.Item>

          <Form.Item
            name="goals"
            label="Objectifs"
            tooltip="Liste des objectifs pour cette session"
          >
            <Select
              mode="tags"
              placeholder="Ajoutez des objectifs (appuyez sur Entrée pour ajouter)"
              style={{ width: '100%' }}
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {selectedSession ? 'Modifier' : 'Créer'}
              </Button>
              <Button onClick={() => {
                setSessionModalVisible(false);
                sessionForm.resetFields();
                setSelectedSession(null);
              }}>
                Annuler
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal de complétion de session */}
      <Modal
        title="Marquer la session comme complétée"
        open={completeModalVisible}
        onCancel={() => {
          setCompleteModalVisible(false);
          completeForm.resetFields();
          setSelectedSession(null);
        }}
        footer={null}
        width={600}
      >
        {selectedSession && (
          <div style={{ marginBottom: 20 }}>
            <Text strong>Titre : </Text>
            <Text>{selectedSession.title}</Text>
            <br />
            <Text strong>Date : </Text>
            <Text>{dayjs(selectedSession.scheduled_at).format('DD/MM/YYYY HH:mm')}</Text>
          </div>
        )}

        <Form
          form={completeForm}
          layout="vertical"
          onFinish={handleCompleteSubmit}
        >
          <Form.Item
            name="notes"
            label="Notes"
            tooltip="Notes sur la session (optionnel)"
          >
            <TextArea
              rows={4}
              placeholder="Ajoutez des notes sur la session..."
            />
          </Form.Item>

          <Form.Item
            name="objectifs_atteints"
            label="Objectifs atteints"
            tooltip="Nombre d'objectifs atteints (optionnel)"
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              placeholder="Ex: 2"
            />
          </Form.Item>

          <Form.Item
            name="objectifs_totaux"
            label="Objectifs totaux"
            tooltip="Nombre total d'objectifs (optionnel)"
          >
            <InputNumber
              style={{ width: '100%' }}
              min={1}
              placeholder="Ex: 3"
            />
          </Form.Item>

          <Form.Item
            name="satisfaction"
            label="Satisfaction (1-5)"
            tooltip="Note de satisfaction de 1 à 5 (optionnel)"
          >
            <InputNumber
              style={{ width: '100%' }}
              min={1}
              max={5}
              placeholder="Ex: 5"
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Marquer comme complétée
              </Button>
              <Button onClick={() => {
                setCompleteModalVisible(false);
                completeForm.resetFields();
                setSelectedSession(null);
              }}>
                Annuler
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal pour créer/modifier le plan d'entraînement */}
      <Modal
        title="Créer un nouveau plan d'entraînement"
        open={workoutPlanModalVisible}
        onCancel={() => {
          setWorkoutPlanModalVisible(false);
          workoutPlanForm.resetFields();
          setSelectedDays([]);
        }}
        footer={null}
        width={800}
      >
        <Form
          form={workoutPlanForm}
          layout="vertical"
          onFinish={handleSubmitWorkoutPlan}
        >
          <Form.Item
            name="title"
            label="Titre du plan"
            rules={[{ required: true, message: 'Veuillez entrer un titre' }]}
            initialValue="Plan d'entraînement personnalisé"
          >
            <Input placeholder="Ex: Mon plan d'entraînement" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <TextArea
              rows={2}
              placeholder="Description de votre plan d'entraînement..."
            />
          </Form.Item>

          <Form.Item
            name="total_weeks"
            label="Durée du plan (semaines)"
            rules={[{ required: true, message: 'Veuillez entrer le nombre de semaines' }]}
            initialValue={12}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={1}
              max={52}
              placeholder="12"
            />
          </Form.Item>

          <Divider>Jours d'entraînement</Divider>
          
          <Form.Item
            label="Sélectionnez vos jours d'entraînement"
            required
          >
            <Checkbox.Group
              value={selectedDays}
              onChange={setSelectedDays}
              style={{ width: '100%' }}
            >
              <Row gutter={[16, 16]}>
                {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map(day => (
                  <Col xs={24} sm={12} md={8} key={day}>
                    <Checkbox value={day}>{day}</Checkbox>
                  </Col>
                ))}
              </Row>
            </Checkbox.Group>
          </Form.Item>

          {selectedDays.length > 0 && (
            <>
              <Divider>Configuration des entraînements</Divider>
              {selectedDays.map(day => {
                const dayData = workoutPlan?.weeklySchedule?.find(d => d.day === day);
                return (
                  <Card
                    key={day}
                    size="small"
                    title={day}
                    style={{ marginBottom: 16 }}
                  >
                    <Row gutter={16}>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          name={`workout_${day}`}
                          label="Type d'entraînement"
                          initialValue={dayData?.workout || ''}
                          rules={[{ required: true, message: 'Veuillez sélectionner un type d\'entraînement' }]}
                        >
                          <Select placeholder="Sélectionnez le type d'entraînement">
                            <Option value="Cardio HIIT">Cardio HIIT</Option>
                            <Option value="Musculation - Haut du corps">Musculation - Haut du corps</Option>
                            <Option value="Musculation - Bas du corps">Musculation - Bas du corps</Option>
                            <Option value="Musculation - Corps complet">Musculation - Corps complet</Option>
                            <Option value="Entraînement complet">Entraînement complet</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          name={`duration_${day}`}
                          label="Durée (minutes)"
                          initialValue={dayData?.duration || 30}
                          rules={[{ required: true, message: 'Veuillez entrer une durée' }]}
                        >
                          <InputNumber
                            style={{ width: '100%' }}
                            min={10}
                            max={180}
                            placeholder="30"
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                    
                    {/* Sélection de vidéos pour ce type d'entraînement */}
                    <Form.Item
                      noStyle
                      shouldUpdate={(prevValues, currentValues) => 
                        prevValues[`workout_${day}`] !== currentValues[`workout_${day}`]
                      }
                    >
                      {({ getFieldValue }) => {
                        const workoutType = getFieldValue(`workout_${day}`);
                        const availableVideos = workoutType ? getVideosForWorkout(workoutType) : [];
                        const selectedVideos = getFieldValue(`videos_${day}`) || dayData?.videos || [];
                        
                        if (availableVideos.length === 0 && workoutType && workoutType !== 'Repos') {
                          return (
                            <Alert
                              message="Aucune vidéo disponible"
                              description={`Aucune vidéo n'est disponible pour le type "${workoutType}". Les vidéos seront ajoutées automatiquement lorsqu'elles seront disponibles.`}
                              type="info"
                              showIcon
                              style={{ marginTop: 16 }}
                            />
                          );
                        }
                        
                        if (workoutType && workoutType !== 'Repos' && availableVideos.length > 0) {
                          return (
                            <Form.Item
                              name={`videos_${day}`}
                              label={
                                <Space>
                                  <YoutubeOutlined />
                                  Vidéos à compléter (optionnel)
                                </Space>
                              }
                              initialValue={selectedVideos}
                              style={{ marginTop: 16 }}
                            >
                              <Checkbox.Group
                                style={{ width: '100%' }}
                                options={availableVideos.map(video => ({
                                  label: (
                                    <Space>
                                      <PlayCircleOutlined style={{ color: '#ff4d4f' }} />
                                      <Text>{video.title}</Text>
                                      {video.instructor && (
                                        <Text type="secondary" style={{ fontSize: 12 }}>
                                          ({video.instructor})
                                        </Text>
                                      )}
                                      {video.rating && (
                                        <Space size={4}>
                                          <StarOutlined style={{ color: '#faad14', fontSize: 12 }} />
                                          <Text type="secondary" style={{ fontSize: 12 }}>
                                            {video.rating}
                                          </Text>
                                        </Space>
                                      )}
                                    </Space>
                                  ),
                                  value: video.id,
                                }))}
                              />
                            </Form.Item>
                          );
                        }
                        
                        return null;
                      }}
                    </Form.Item>
                  </Card>
                );
              })}
            </>
          )}

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {workoutPlan ? 'Modifier' : 'Créer'}
              </Button>
              <Button onClick={() => {
                setWorkoutPlanModalVisible(false);
                workoutPlanForm.resetFields();
                setSelectedDays([]);
              }}>
                Annuler
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal pour les plans sauvegardés */}
      <Modal
        title={
          <Space>
            <BookOutlined />
            Mes plans sauvegardés
          </Space>
        }
        open={savedPlansModalVisible}
        onCancel={() => setSavedPlansModalVisible(false)}
        footer={null}
        width={900}
      >
        <List
          dataSource={savedPlans || []}
          renderItem={(plan) => {
            const isActive = plan.status === 'active';
            const isSaved = plan.status === 'saved';
            const totalDays = plan.weekly_schedule?.length || 0;
            const completedDays = plan.weekly_schedule?.filter(d => d.completed).length || 0;
            
            return (
              <List.Item
                actions={[
                  isSaved && (
                    <Button
                      type="primary"
                      icon={<ThunderboltOutlined />}
                      onClick={() => handleActivatePlan(plan.id)}
                    >
                      Activer
                    </Button>
                  ),
                  <Popconfirm
                    title="Supprimer ce plan ?"
                    description="Cette action est irréversible."
                    onConfirm={() => handleDeletePlan(plan.id)}
                    okText="Oui"
                    cancelText="Non"
                  >
                    <Button
                      danger
                      icon={<DeleteOutlined />}
                    >
                      Supprimer
                    </Button>
                  </Popconfirm>,
                ].filter(Boolean)}
              >
                <List.Item.Meta
                  avatar={
                    <Avatar 
                      style={{ backgroundColor: isActive ? '#52c41a' : '#1890ff' }}
                      icon={isActive ? <CheckCircleOutlined /> : <BookOutlined />}
                    />
                  }
                  title={
                    <Space>
                      <Text strong>{plan.title}</Text>
                      {isActive && <Tag color="green">Actif</Tag>}
                      {isSaved && <Tag color="blue">Sauvegardé</Tag>}
                      {plan.status === 'completed' && <Tag color="default">Terminé</Tag>}
                    </Space>
                  }
                  description={
                    <Space direction="vertical" size="small">
                      {plan.description && <Text type="secondary">{plan.description}</Text>}
                      <Space>
                        <Text type="secondary">
                          <CalendarOutlined /> Semaine {plan.current_week || 1} / {plan.total_weeks || 12}
                        </Text>
                        {totalDays > 0 && (
                          <Text type="secondary">
                            <CheckCircleOutlined /> {completedDays} / {totalDays} séances complétées
                          </Text>
                        )}
                        <Text type="secondary">
                          <ClockCircleOutlined /> Créé le {dayjs(plan.created_at).format('DD/MM/YYYY')}
                        </Text>
                      </Space>
                    </Space>
                  }
                />
              </List.Item>
            );
          }}
        />
        {(!savedPlans || savedPlans.length === 0) && (
          <Empty 
            description="Aucun plan sauvegardé"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        )}
      </Modal>
    </div>
  );
};

export default Coaching;
