import React, { useState, useEffect, useCallback } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Form,
  InputNumber,
  Input,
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
  Tooltip,
  Tabs,
  Empty,
  List,
  Popconfirm,
} from 'antd';
import {
  CalendarOutlined,
  FireOutlined,
  CalculatorOutlined,
  SwapOutlined,
  QuestionCircleOutlined,
  ThunderboltOutlined,
  SaveOutlined,
  HistoryOutlined,
  EyeOutlined,
  DeleteOutlined,
  InfoCircleOutlined,
  BulbOutlined,
  PlusOutlined,
  MinusCircleOutlined,
  SearchOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ReloadOutlined,
  BookOutlined,
} from '@ant-design/icons';
import api from '../config/api';
import { canAccessAdvancedNutrition } from '../utils/subscription';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from 'recharts';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

// Composant pour le diagramme circulaire des macros
const MacroPieChart = ({ nutrition, isMobile }) => {
  const protein = nutrition?.protein || 0;
  const carbs = nutrition?.carbs || 0;
  const fats = nutrition?.fats || 0;
  
  // Calculer les calories de chaque macro
  const proteinCalories = protein * 4;
  const carbsCalories = carbs * 4;
  const fatsCalories = fats * 9;
  const totalCalories = proteinCalories + carbsCalories + fatsCalories;
  
  // Calculer les pourcentages
  const proteinPercent = totalCalories > 0 ? Math.round((proteinCalories / totalCalories) * 100) : 0;
  const carbsPercent = totalCalories > 0 ? Math.round((carbsCalories / totalCalories) * 100) : 0;
  const fatsPercent = totalCalories > 0 ? Math.round((fatsCalories / totalCalories) * 100) : 0;
  
  const data = [
    { name: 'Protéines', value: proteinPercent, calories: proteinCalories, grams: protein, color: '#1890ff' },
    { name: 'Glucides', value: carbsPercent, calories: carbsCalories, grams: carbs, color: '#52c41a' },
    { name: 'Lipides', value: fatsPercent, calories: fatsCalories, grams: fats, color: '#faad14' },
  ].filter(item => item.value > 0);
  
  const COLORS = {
    'Protéines': '#1890ff',
    'Glucides': '#52c41a',
    'Lipides': '#faad14',
  };
  
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div style={{
          backgroundColor: 'white',
          padding: '12px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
        }}>
          <p style={{ margin: 0, fontWeight: 'bold', color: data.payload.color }}>
            {data.name}
          </p>
          <p style={{ margin: '4px 0 0 0', fontSize: isMobile ? 11 : 12 }}>
            {data.value}% ({data.payload.grams}g)
          </p>
          <p style={{ margin: '2px 0 0 0', fontSize: isMobile ? 11 : 12, color: '#666' }}>
            {data.payload.calories} kcal
          </p>
        </div>
      );
    }
    return null;
  };
  
  if (data.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <Text type="secondary">Aucune donnée nutritionnelle disponible</Text>
      </div>
    );
  }
  
  return (
    <div>
      <ResponsiveContainer width="100%" height={isMobile ? 250 : 300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={isMobile ? 80 : 100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
            ))}
          </Pie>
          <RechartsTooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value, entry) => (
              <span style={{ color: entry.color, fontSize: isMobile ? 11 : 12 }}>
                {value}: {entry.payload?.value}% ({entry.payload?.grams}g)
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        <Space size="small" wrap>
          <Tag color="blue" style={{ fontSize: isMobile ? 11 : 12 }}>
            Protéines: {proteinPercent}%
          </Tag>
          <Tag color="green" style={{ fontSize: isMobile ? 11 : 12 }}>
            Glucides: {carbsPercent}%
          </Tag>
          <Tag color="orange" style={{ fontSize: isMobile ? 11 : 12 }}>
            Lipides: {fatsPercent}%
          </Tag>
        </Space>
      </div>
    </div>
  );
};

// Hook personnalisé pour gérer la taille de l'écran
const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
};

// Définitions ludiques des termes nutritionnels
const nutritionTerms = {
  calories: {
    title: '🔥 Calories - L\'énergie de ton corps',
    emoji: '🔥',
    simple: 'Les calories, c\'est comme le carburant de ta voiture !',
    explanation: 'Les calories sont l\'énergie que ton corps utilise pour fonctionner. Chaque fois que tu manges, tu fais le plein d\'énergie. Si tu en consommes trop, ton corps les stocke (prise de poids). Si tu n\'en as pas assez, ton corps puise dans ses réserves (perte de poids).',
    examples: [
      '🍎 Une pomme = ~80 calories (petit snack)',
      '🍔 Un hamburger = ~500 calories (repas complet)',
      '🏃 30 min de course = ~300 calories brûlées',
    ],
    tip: '💡 Astuce : Pour perdre du poids, il faut consommer moins de calories que ce que tu brûles !',
  },
  protein: {
    title: '💪 Protéines - Les briques de tes muscles',
    emoji: '💪',
    simple: 'Les protéines, c\'est comme les briques qui construisent ta maison !',
    explanation: 'Les protéines sont essentielles pour construire et réparer tes muscles. Après un entraînement, tes muscles ont besoin de protéines pour se reconstruire plus forts. C\'est comme réparer une maison après une tempête !',
    examples: [
      '🥩 100g de poulet = ~25g de protéines',
      '🥚 2 œufs = ~12g de protéines',
      '🥛 1 verre de lait = ~8g de protéines',
    ],
    tip: '💡 Astuce : Mange des protéines après ton entraînement pour récupérer plus vite !',
  },
  carbs: {
    title: '⚡ Glucides - Le super carburant',
    emoji: '⚡',
    simple: 'Les glucides, c\'est comme le super carburant pour ton cerveau et tes muscles !',
    explanation: 'Les glucides sont transformés en glucose, qui est la source d\'énergie préférée de ton cerveau et de tes muscles. C\'est comme mettre de l\'essence premium dans ta voiture ! Sans glucides, tu te sens fatigué et tu as du mal à réfléchir.',
    examples: [
      '🍌 Une banane = ~25g de glucides (énergie rapide)',
      '🍝 100g de pâtes = ~75g de glucides (énergie longue durée)',
      '🍞 2 tranches de pain = ~30g de glucides',
    ],
    tip: '💡 Astuce : Mange des glucides avant ton entraînement pour avoir plus d\'énergie !',
  },
  fats: {
    title: '🥑 Lipides - Les réserves intelligentes',
    emoji: '🥑',
    simple: 'Les lipides, c\'est comme une réserve d\'énergie intelligente !',
    explanation: 'Les lipides (graisses) sont importants pour ton corps ! Ils protègent tes organes, aident à absorber certaines vitamines, et sont une réserve d\'énergie pour les moments difficiles. C\'est comme avoir un compte d\'épargne pour les urgences !',
    examples: [
      '🥑 1 avocat = ~20g de lipides (bonnes graisses)',
      '🥜 30g de noix = ~15g de lipides',
      '🐟 100g de saumon = ~12g de lipides (oméga-3)',
    ],
    tip: '💡 Astuce : Privilégie les "bonnes graisses" (avocat, noix, poisson) plutôt que les "mauvaises" (frites, chips) !',
  },
};

const Nutrition = () => {
  // Hook pour la taille de l'écran
  const { width: windowWidth } = useWindowSize();
  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  
  // États pour le chargement et l'accès
  const [loading, setLoading] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  
  // États pour le plan hebdomadaire
  const [weeklyPlan, setWeeklyPlan] = useState(null);
  
  // États pour les suggestions de repas
  const [suggestionsModalVisible, setSuggestionsModalVisible] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [mealSuggestions, setMealSuggestions] = useState([]);
  
  // États pour les calories recommandées
  const [recommendedCalories, setRecommendedCalories] = useState(null);
  
  // États pour l'historique des plans
  const [savedPlans, setSavedPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [planDetailsModalVisible, setPlanDetailsModalVisible] = useState(false);
  
  // États pour la sauvegarde du plan
  const [savePlanModalVisible, setSavePlanModalVisible] = useState(false);
  const [savePlanForm] = Form.useForm();
  
  // États pour les onglets
  const [activeTab, setActiveTab] = useState('generate');
  
  // État pour les modals explicatifs
  const [nutritionInfoModal, setNutritionInfoModal] = useState({ visible: false, term: null });
  
  // États pour l'analyse de repas
  const [mealAnalysis, setMealAnalysis] = useState(null);
  const [mealIngredients, setMealIngredients] = useState([{ quantity: '', name: '', unit: 'g' }]);
  const [analyzingMeal, setAnalyzingMeal] = useState(false);
  const [savingAnalysis, setSavingAnalysis] = useState(false);
  
  // États pour l'historique des analyses
  const [savedAnalyses, setSavedAnalyses] = useState([]);
  const [loadingAnalyses, setLoadingAnalyses] = useState(false);
  const [analysisHistoryModalVisible, setAnalysisHistoryModalVisible] = useState(false);
  
  // Mesures par défaut pour les aliments courants (en grammes pour 1 unité)
  const defaultMeasures = {
    'ŒUF': { default: 1, unit: 'unité', weight: 50 },
    'ŒUFS': { default: 1, unit: 'unité', weight: 50 },
    'OEUF': { default: 1, unit: 'unité', weight: 50 },
    'OEUFS': { default: 1, unit: 'unité', weight: 50 },
    'œuf': { default: 1, unit: 'unité', weight: 50 },
    'œufs': { default: 1, unit: 'unité', weight: 50 },
    'oeuf': { default: 1, unit: 'unité', weight: 50 },
    'oeufs': { default: 1, unit: 'unité', weight: 50 },
    'POMME': { default: 1, unit: 'unité', weight: 150 },
    'pomme': { default: 1, unit: 'unité', weight: 150 },
    'BANANE': { default: 1, unit: 'unité', weight: 120 },
    'banane': { default: 1, unit: 'unité', weight: 120 },
    'ORANGE': { default: 1, unit: 'unité', weight: 130 },
    'orange': { default: 1, unit: 'unité', weight: 130 },
    'TOMATE': { default: 1, unit: 'unité', weight: 100 },
    'tomate': { default: 1, unit: 'unité', weight: 100 },
    'POMME DE TERRE': { default: 1, unit: 'unité', weight: 150 },
    'pomme de terre': { default: 1, unit: 'unité', weight: 150 },
    'CAROTTE': { default: 1, unit: 'unité', weight: 60 },
    'carotte': { default: 1, unit: 'unité', weight: 60 },
    'OIGNON': { default: 1, unit: 'unité', weight: 100 },
    'oignon': { default: 1, unit: 'unité', weight: 100 },
    'PAIN': { default: 1, unit: 'tranche', weight: 30 },
    'pain': { default: 1, unit: 'tranche', weight: 30 },
    'TRANCHE DE PAIN': { default: 1, unit: 'tranche', weight: 30 },
    'tranche de pain': { default: 1, unit: 'tranche', weight: 30 },
    'YAOURT': { default: 1, unit: 'pot', weight: 125 },
    'yaourt': { default: 1, unit: 'pot', weight: 125 },
    'FROMAGE': { default: 1, unit: 'portion', weight: 30 },
    'fromage': { default: 1, unit: 'portion', weight: 30 },
    'LAIT': { default: 1, unit: 'verre', weight: 250 },
    'lait': { default: 1, unit: 'verre', weight: 250 },
    'VERRE DE LAIT': { default: 1, unit: 'verre', weight: 250 },
    'verre de lait': { default: 1, unit: 'verre', weight: 250 },
  };
  
  // Formulaire principal
  const [form] = Form.useForm();

  // Fonction pour charger les plans sauvegardés (mémorisée pour éviter les re-renders)
  const loadSavedPlans = useCallback(async () => {
    try {
      setLoading(true);
      const plans = await api.get('/nutrition/plans');
      setSavedPlans(plans || []);
    } catch (error) {
      console.error('Erreur lors du chargement des plans:', error);
      message.error('Erreur lors du chargement de l\'historique');
    } finally {
      setLoading(false);
    }
  }, []); // Pas de dépendances car cette fonction ne dépend d'aucun état

  // Initialisation au montage du composant
  useEffect(() => {
    checkAccess();
    calculateRecommendedCalories();
  }, []); // Exécuté une seule fois au montage

  // Charger les plans sauvegardés quand l'accès est disponible
  useEffect(() => {
    if (hasAccess) {
      loadSavedPlans();
    }
  }, [hasAccess, loadSavedPlans]); // Exécuté quand hasAccess change

  const calculateRecommendedCalories = () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      if (!user.weight || !user.height || !user.gender || !user.date_of_birth) {
        setRecommendedCalories(null);
        return;
      }

      // Calculer l'âge
      const today = new Date();
      const birthDate = new Date(user.date_of_birth);
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      // Formule de Mifflin-St Jeor pour BMR (Basal Metabolic Rate)
      let bmr;
      if (user.gender === 'male') {
        bmr = 10 * user.weight + 6.25 * user.height - 5 * age + 5;
      } else if (user.gender === 'female') {
        bmr = 10 * user.weight + 6.25 * user.height - 5 * age - 161;
      } else {
        // Pour 'other', utiliser la moyenne
        bmr = 10 * user.weight + 6.25 * user.height - 5 * age - 78;
      }

      // Facteur d'activité (par défaut: sédentaire = 1.2)
      // On pourrait améliorer cela avec un champ activity_level dans le profil
      const activityFactor = 1.2; // Sédentaire par défaut
      let tdee = Math.round(bmr * activityFactor);

      // Ajuster selon l'objectif fitness
      if (user.fitness_goal === 'weight_loss') {
        tdee = Math.round(tdee * 0.85); // Déficit de 15% pour perte de poids
      } else if (user.fitness_goal === 'muscle_gain') {
        tdee = Math.round(tdee * 1.15); // Surplus de 15% pour prise de masse
      }

      // Plage recommandée (±200 calories)
      const minCalories = Math.max(1200, Math.round(tdee - 200));
      const maxCalories = Math.min(4000, Math.round(tdee + 200));

      setRecommendedCalories({
        recommended: tdee,
        min: minCalories,
        max: maxCalories,
        bmr: Math.round(bmr),
      });
    } catch (error) {
      console.error('Erreur lors du calcul des calories recommandées:', error);
      setRecommendedCalories(null);
    }
  };

  const checkAccess = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const hasPremiumAccess = canAccessAdvancedNutrition(user);
      setHasAccess(hasPremiumAccess);
      
      if (!hasPremiumAccess) {
        message.warning('La nutrition avancée est réservée aux abonnés Premium');
      }
    } catch (error) {
      console.error('Erreur lors de la vérification d\'accès:', error);
      setHasAccess(false);
    }
  };

  const handleGeneratePlan = async (values) => {
    try {
      setLoading(true);
      const data = await api.post('/nutrition/generate-weekly-plan', values);
      setWeeklyPlan(data.weekly_plan);
      message.success('Plan alimentaire généré avec succès !');
    } catch (error) {
      console.error('Erreur lors de la génération du plan:', error);
      message.error(error.response?.data?.message || 'Erreur lors de la génération du plan');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = () => {
    if (!weeklyPlan) {
      message.warning('Veuillez d\'abord générer un plan');
      return;
    }
    setSavePlanModalVisible(true);
  };

  const handleSavePlanSubmit = async (values) => {
    try {
      setLoading(true);
      
      // Récupérer les valeurs du formulaire de génération pour les objectifs
      const formValues = form.getFieldsValue();
      
      // Calculer la date de début (aujourd'hui) et la date de fin (dans 7 jours)
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + 7);
      
      // Formater le plan pour la sauvegarde
      const planData = {
        title: values.title,
        description: values.description || `Plan alimentaire sur 7 jours généré le ${new Date().toLocaleDateString('fr-FR')}`,
        type: formValues.goal || 'custom',
        target_calories: formValues.target_calories,
        target_protein: formValues.target_protein,
        target_carbs: formValues.target_carbs,
        target_fats: formValues.target_fats,
        daily_meals: weeklyPlan, // Le plan complet sur 7 jours
        start_date: startDate.toISOString().split('T')[0],
        end_date: endDate.toISOString().split('T')[0],
        duration_weeks: 1,
        status: 'active',
      };

      await api.post('/nutrition/plans', planData);
      message.success('Plan alimentaire sauvegardé avec succès !');
      setSavePlanModalVisible(false);
      savePlanForm.resetFields();
      await loadSavedPlans(); // Recharger l'historique
      setActiveTab('history'); // Basculer vers l'onglet historique
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du plan:', error);
      message.error(error.response?.data?.message || 'Erreur lors de la sauvegarde du plan');
    } finally {
      setLoading(false);
    }
  };

  const handleViewPlan = (plan) => {
    setSelectedPlan(plan);
    setPlanDetailsModalVisible(true);
  };

  const handleDeletePlan = async (planId) => {
    try {
      setLoading(true);
      await api.delete(`/nutrition/plans/${planId}`);
      message.success('Plan supprimé avec succès');
      await loadSavedPlans();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      message.error('Erreur lors de la suppression du plan');
    } finally {
      setLoading(false);
    }
  };

  const handleGetSuggestions = async (meal) => {
    try {
      console.log('🔍 Meal data:', meal); // Debug
      setSelectedMeal(meal);
      
      // Vérifier que les données nécessaires sont présentes
      if (!meal.type || meal.calories === undefined || meal.calories === null) {
        message.warning('Données du repas incomplètes. Calories: ' + meal.calories);
        return;
      }

      setLoading(true);
      
      const response = await api.get('/nutrition/meal-suggestions', {
        params: {
          meal_type: meal.type,
          calories: meal.calories,
          protein: meal.protein || 0,
        },
      });
      
      console.log('✅ Suggestions response:', response); // Debug
      
      // Gérer la réponse selon la structure
      const suggestions = response?.suggestions || response?.data?.suggestions || response;
      
      if (suggestions && Array.isArray(suggestions) && suggestions.length > 0) {
        setMealSuggestions(suggestions);
        setSuggestionsModalVisible(true);
        console.log('✅ Modal ouverte avec', suggestions.length, 'suggestions');
      } else {
        message.warning('Aucune suggestion disponible pour ce repas');
        console.warn('⚠️ Aucune suggestion:', suggestions);
      }
    } catch (error) {
      console.error('❌ Erreur lors de la récupération des suggestions:', error);
      console.error('❌ Error response:', error.response?.data);
      console.error('❌ Error status:', error.response?.status);
      
      if (error.response?.status === 403) {
        message.error('Accès Premium requis pour cette fonctionnalité');
      } else if (error.response?.status === 422) {
        message.error('Données invalides: ' + (error.response?.data?.message || 'Erreur de validation'));
      } else {
        message.error(error.response?.data?.message || 'Erreur lors de la récupération des suggestions');
      }
    } finally {
      setLoading(false);
    }
  };

  const getDefaultMeasure = (ingredientName) => {
    const upperName = ingredientName.toUpperCase().trim();
    // Chercher aussi avec le nom en minuscules
    const lowerName = ingredientName.toLowerCase().trim();
    return defaultMeasures[upperName] || defaultMeasures[lowerName] || { default: 100, unit: 'g', weight: 100 };
  };

  const formatIngredientForAPI = (ingredient) => {
    const name = ingredient.name.trim();
    if (!name) return null;
    
    // Vérifier que le nom est assez long (au moins 2 caractères)
    if (name.length < 2) return null;
    
    let quantity = ingredient.quantity.trim();
    let unit = ingredient.unit.trim() || 'g';
    
    // Si aucune quantité n'est saisie, utiliser les valeurs par défaut
    if (!quantity) {
      const defaultMeasure = getDefaultMeasure(name);
      quantity = defaultMeasure.default.toString();
      unit = defaultMeasure.unit;
    }
    
    // Formater pour l'API Edamam (en minuscules pour meilleure compatibilité)
    const nameLower = name.toLowerCase();
    
    if (unit === 'unité' || unit === 'unités' || unit === 'tranche' || unit === 'tranches' || unit === 'pot' || unit === 'pots' || unit === 'portion' || unit === 'portions' || unit === 'verre' || unit === 'verres') {
      // Pour les unités, convertir en grammes en utilisant le poids par défaut
      const defaultMeasure = getDefaultMeasure(name);
      const totalWeight = parseFloat(quantity) * defaultMeasure.weight;
      return `${Math.round(totalWeight)}g ${nameLower}`;
    } else {
      // Pour les autres unités (g, kg, ml, etc.), utiliser directement
      return `${quantity}${unit} ${nameLower}`;
    }
  };

  const handleAnalyzeMeal = async () => {
    // Filtrer les ingrédients avec au moins un nom de 2 caractères minimum
    const validIngredients = mealIngredients
      .filter(ing => ing.name && ing.name.trim().length >= 2)
      .map(ing => formatIngredientForAPI(ing))
      .filter(ing => ing !== null);
    
    if (validIngredients.length === 0) {
      message.warning('Veuillez saisir au moins un ingrédient avec un nom valide (minimum 2 caractères)');
      return;
    }

    try {
      setAnalyzingMeal(true);
      const response = await api.post('/nutrition/analyze', {
        ingredients: validIngredients,
      });
      
      setMealAnalysis(response);
      
      // Vérifier s'il y a des ingrédients exclus
      if (response.excluded_ingredients && response.excluded_ingredients.length > 0) {
        const excludedCount = response.excluded_count || response.excluded_ingredients.length;
        const excludedList = response.excluded_ingredients.join(', ');
        
        message.warning({
          content: `${excludedCount} ingrédient(s) n'a/ont pas pu être analysé(s) : ${excludedList}. L'analyse a été effectuée avec les autres ingrédients.`,
          duration: 8,
        });
      } else {
        message.success('Analyse terminée avec succès !');
      }
      
      // Faire défiler vers les résultats après un court délai pour laisser le DOM se mettre à jour
      setTimeout(() => {
        const resultsElement = document.getElementById('meal-analysis-results');
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } catch (error) {
      console.error('Erreur lors de l\'analyse:', error);
      console.error('Erreur détaillée:', error.response?.data);
      
      if (error.response?.status === 403) {
        message.error('Cette fonctionnalité est réservée aux abonnés Premium');
      } else if (error.response?.status === 422) {
        const errorData = error.response?.data;
        
        // Si c'est une erreur de type "no_valid_ingredients"
        if (errorData?.error_type === 'no_valid_ingredients') {
          const excludedList = errorData.excluded_ingredients?.join(', ') || 'les ingrédients saisis';
          message.error({
            content: `Aucun ingrédient valide n'a pu être analysé. Les ingrédients suivants ne peuvent pas être analysés : ${excludedList}. Veuillez utiliser des noms d'aliments valides (ex: "poulet", "riz", "pomme").`,
            duration: 8,
          });
        } else {
          message.error(errorData?.message || 'Veuillez vérifier que tous les ingrédients sont correctement saisis');
        }
      } else if (error.response?.status === 500) {
        const errorMsg = error.response?.data?.message || 'Erreur lors de l\'analyse du repas';
        message.error({
          content: errorMsg + '. Vérifiez que les ingrédients sont correctement saisis.',
          duration: 6,
        });
      } else {
        message.error(error.response?.data?.message || 'Erreur lors de l\'analyse du repas. Veuillez réessayer.');
      }
    } finally {
      setAnalyzingMeal(false);
    }
  };

  const addIngredientField = () => {
    setMealIngredients([...mealIngredients, { quantity: '', name: '', unit: 'g' }]);
  };

  const removeIngredientField = (index) => {
    if (mealIngredients.length > 1) {
      const newIngredients = mealIngredients.filter((_, i) => i !== index);
      setMealIngredients(newIngredients);
    }
  };

  const updateIngredient = (index, field, value) => {
    const newIngredients = [...mealIngredients];
    newIngredients[index] = { ...newIngredients[index], [field]: value };
    
    // Si le nom change, mettre à jour l'unité par défaut si aucune unité n'est saisie
    if (field === 'name' && value) {
      const defaultMeasure = getDefaultMeasure(value);
      if (!newIngredients[index].unit || newIngredients[index].unit === 'g') {
        newIngredients[index].unit = defaultMeasure.unit;
      }
      // Si aucune quantité n'est saisie, mettre la quantité par défaut
      if (!newIngredients[index].quantity) {
        newIngredients[index].quantity = defaultMeasure.default.toString();
      }
    }
    
    setMealIngredients(newIngredients);
  };

  const resetMealAnalysis = () => {
    setMealAnalysis(null);
    setMealIngredients([{ quantity: '', name: '', unit: 'g' }]);
  };

  const refreshMealAnalysis = () => {
    // Réinitialiser tout : champs et résultats
    setMealAnalysis(null);
    setMealIngredients([{ quantity: '', name: '', unit: 'g' }]);
    message.info('Champs réinitialisés. Vous pouvez saisir de nouveaux ingrédients.');
  };

  const saveMealAnalysis = async () => {
    if (!mealAnalysis) {
      message.warning('Aucune analyse à sauvegarder');
      return;
    }

    try {
      setSavingAnalysis(true);
      const response = await api.post('/nutrition/meal-analyses', {
        title: `Analyse - ${new Date().toLocaleDateString('fr-FR')}`,
        ingredients: mealAnalysis.ingredients || [],
        nutrition: mealAnalysis.nutrition || {},
        insights: mealAnalysis.insights || {},
        notes: null,
      });
      
      message.success('Analyse sauvegardée avec succès !');
      // Recharger la liste des analyses
      loadSavedAnalyses();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      if (error.response?.status === 403) {
        message.error('La sauvegarde est réservée aux abonnés Premium');
      } else {
        message.error('Erreur lors de la sauvegarde de l\'analyse');
      }
    } finally {
      setSavingAnalysis(false);
    }
  };

  const loadSavedAnalyses = async () => {
    try {
      setLoadingAnalyses(true);
      const response = await api.get('/nutrition/meal-analyses');
      setSavedAnalyses(response.data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des analyses:', error);
      if (error.response?.status !== 403) {
        message.error('Erreur lors du chargement de l\'historique');
      }
    } finally {
      setLoadingAnalyses(false);
    }
  };

  const deleteMealAnalysis = async (id) => {
    try {
      await api.delete(`/nutrition/meal-analyses/${id}`);
      message.success('Analyse supprimée avec succès');
      loadSavedAnalyses();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      message.error('Erreur lors de la suppression de l\'analyse');
    }
  };

  const calculateMacros = (values) => {
    const { target_calories, activity_level, goal } = values;
    
    if (!target_calories) return null;

    let proteinPercent = 0.25; // 25% par défaut
    let carbsPercent = 0.45; // 45% par défaut
    let fatsPercent = 0.30; // 30% par défaut

    // Ajuster selon l'objectif
    if (goal === 'weight_loss') {
      proteinPercent = 0.30;
      carbsPercent = 0.40;
      fatsPercent = 0.30;
    } else if (goal === 'muscle_gain') {
      proteinPercent = 0.30;
      carbsPercent = 0.45;
      fatsPercent = 0.25;
    }

    const protein = Math.round((target_calories * proteinPercent) / 4);
    const carbs = Math.round((target_calories * carbsPercent) / 4);
    const fats = Math.round((target_calories * fatsPercent) / 9);

    form.setFieldsValue({
      target_protein: protein,
      target_carbs: carbs,
      target_fats: fats,
    });

    return { protein, carbs, fats };
  };

  if (!hasAccess) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <Alert
          message="Accès Premium requis"
          description="La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement pour accéder à cette fonctionnalité."
          type="warning"
          showIcon
        />
      </div>
    );
  }

  const mealTypeLabels = {
    breakfast: 'Petit-déjeuner',
    lunch: 'Déjeuner',
    dinner: 'Dîner',
    snack: 'Collation',
  };


  const renderPlanDetails = (plan) => {
    if (!plan || !plan.daily_meals) {
      return <Empty description="Aucun détail disponible pour ce plan" />;
    }

    const dailyMeals = plan.daily_meals;

    return (
      <div>
        <Card style={{ marginBottom: 16 }}>
          <Row gutter={[16, 16]}>
            <Col xs={12} sm={12} md={6} lg={6}>
              <Statistic
                title={<span style={{ fontSize: isMobile ? 11 : 12 }}>Calories cibles</span>}
                value={plan.target_calories || 0}
                suffix="kcal"
                valueStyle={{ fontSize: isMobile ? 18 : 24 }}
              />
            </Col>
            <Col xs={12} sm={12} md={6} lg={6}>
              <Statistic
                title={<span style={{ fontSize: isMobile ? 11 : 12 }}>Protéines</span>}
                value={plan.target_protein || 0}
                suffix="g"
                valueStyle={{ fontSize: isMobile ? 18 : 24 }}
              />
            </Col>
            <Col xs={12} sm={12} md={6} lg={6}>
              <Statistic
                title={<span style={{ fontSize: isMobile ? 11 : 12 }}>Glucides</span>}
                value={plan.target_carbs || 0}
                suffix="g"
                valueStyle={{ fontSize: isMobile ? 18 : 24 }}
              />
            </Col>
            <Col xs={12} sm={12} md={6} lg={6}>
              <Statistic
                title={<span style={{ fontSize: isMobile ? 11 : 12 }}>Lipides</span>}
                value={plan.target_fats || 0}
                suffix="g"
                valueStyle={{ fontSize: isMobile ? 18 : 24 }}
              />
            </Col>
          </Row>
        </Card>

        <Row gutter={[16, 16]}>
          {Object.entries(dailyMeals).map(([day, data], index) => {
            const dayColors = [
              { border: '#1890ff', bg: '#e6f7ff' },
              { border: '#52c41a', bg: '#f6ffed' },
              { border: '#faad14', bg: '#fffbe6' },
              { border: '#f5222d', bg: '#fff1f0' },
              { border: '#722ed1', bg: '#f9f0ff' },
              { border: '#13c2c2', bg: '#e6fffb' },
              { border: '#eb2f96', bg: '#fff0f6' },
            ];
            const dayColor = dayColors[index % dayColors.length];
            
            return (
              <Col xs={24} sm={24} md={12} lg={8} xl={8} key={day} style={{ marginBottom: 16 }}>
                <Card
                  title={
                    <Space wrap>
                      <CalendarOutlined style={{ color: dayColor.border, fontSize: isMobile ? 14 : 16 }} />
                      <Text strong style={{ fontSize: isMobile ? 14 : 16 }}>{day}</Text>
                      {data.date && (
                        <Text type="secondary" style={{ fontSize: isMobile ? 10 : 12 }}>
                          {dayjs(data.date).format('DD/MM/YYYY')}
                        </Text>
                      )}
                    </Space>
                  }
                  size="small"
                  style={{ 
                    height: '100%',
                    border: `2px solid ${dayColor.border}`,
                    borderRadius: 8,
                  }}
                  styles={{ header: { backgroundColor: dayColor.bg } }}
                >
                  <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                    {data.meals && Object.entries(data.meals).map(([type, meal]) => (
                      <Card 
                        key={type} 
                        size="small" 
                        style={{ 
                          backgroundColor: '#fafafa',
                          border: `1px solid ${dayColor.border}`,
                          borderRadius: 6,
                        }}
                      >
                        <Space direction="vertical" size={0} style={{ width: '100%' }}>
                          <Text strong style={{ color: dayColor.border, fontSize: isMobile ? 12 : 14 }}>
                            {mealTypeLabels[type]}
                          </Text>
                          <Text style={{ fontSize: isMobile ? 12 : 14, marginBottom: 8, display: 'block', fontWeight: 500 }}>
                            {meal.name}
                          </Text>
                          <Space size="small" wrap style={{ width: '100%' }}>
                            <Tag color="red" icon={<FireOutlined />} style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>
                              {meal.calories || 0} kcal
                            </Tag>
                            <Tag color="blue" style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>P: {meal.protein || 0}g</Tag>
                            <Tag color="green" style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>C: {meal.carbs || 0}g</Tag>
                            <Tag color="orange" style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>L: {meal.fats || 0}g</Tag>
                          </Space>
                        </Space>
                      </Card>
                    ))}
                    
                    {data.total && (
                      <>
                        <Divider style={{ margin: '12px 0', borderColor: dayColor.border }} />
                        <Card 
                          size="small" 
                          style={{ 
                            backgroundColor: dayColor.bg, 
                            border: `2px solid ${dayColor.border}`,
                            borderRadius: 6,
                          }}
                        >
                          <Space direction="vertical" size={0} style={{ width: '100%' }}>
                            <Text strong style={{ fontSize: isMobile ? 13 : 15, color: dayColor.border, marginBottom: 8, display: 'block' }}>
                              📊 Total du jour
                            </Text>
                            <Space size="small" style={{ marginTop: 8 }}>
                              <Statistic
                                value={data.total.calories}
                                suffix="kcal"
                                valueStyle={{ fontSize: isMobile ? 18 : 20, fontWeight: 'bold', color: dayColor.border }}
                              />
                            </Space>
                            <Row gutter={8} style={{ marginTop: 8 }}>
                              <Col xs={8} sm={8} md={8}>
                                <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block' }}>
                                  Protéines
                                </Text>
                                <Text strong style={{ fontSize: isMobile ? 12 : 13, color: dayColor.border }}>
                                  {data.total.protein || 0}g
                                </Text>
                              </Col>
                              <Col xs={8} sm={8} md={8}>
                                <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block' }}>
                                  Glucides
                                </Text>
                                <Text strong style={{ fontSize: isMobile ? 12 : 13, color: dayColor.border }}>
                                  {data.total.carbs || 0}g
                                </Text>
                              </Col>
                              <Col xs={8} sm={8} md={8}>
                                <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block' }}>
                                  Lipides
                                </Text>
                                <Text strong style={{ fontSize: isMobile ? 12 : 13, color: dayColor.border }}>
                                  {data.total.fats || 0}g
                                </Text>
                              </Col>
                            </Row>
                          </Space>
                        </Card>
                      </>
                    )}
                  </Space>
                </Card>
              </Col>
            );
          })}
        </Row>
      </div>
    );
  };

  return (
    <div style={{ padding: isMobile ? 12 : 24 }}>
      <Title level={2} style={{ color: '#1890ff', marginBottom: 8, fontSize: isMobile ? 20 : 24 }}>
        <ThunderboltOutlined style={{ marginRight: 8, color: '#1890ff', fontSize: isMobile ? 20 : 24 }} />
        Nutrition Avancée
      </Title>
      <Text type="secondary" style={{ display: 'block', marginBottom: 24, fontSize: isMobile ? 12 : 14 }}>
        Plan alimentaire personnalisé sur 7 jours avec calcul automatique des macros et suggestions de repas alternatifs
      </Text>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'generate',
            label: (
              <span>
                <CalculatorOutlined />
                Plan 7 jours
              </span>
            ),
            children: (
              <div>
          <Card
            title={
              <Space>
                <CalculatorOutlined style={{ color: '#1890ff' }} />
                <span>Générer un plan alimentaire personnalisé</span>
              </Space>
            }
            extra={
              <Tooltip title="Le plan sera généré automatiquement en fonction de vos objectifs caloriques et macros">
                <QuestionCircleOutlined />
              </Tooltip>
            }
            style={{ marginBottom: 24 }}
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={handleGeneratePlan}
            >
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={24} md={12}>
                  <Form.Item
                    name="target_calories"
                    label={
                      <Space wrap>
                        <span style={{ fontSize: isMobile ? 13 : 14 }}>Calories cibles par jour</span>
                        <Button
                          type="text"
                          size="small"
                          icon={<InfoCircleOutlined />}
                          onClick={() => setNutritionInfoModal({ visible: true, term: 'calories' })}
                          style={{ padding: 0 }}
                        />
                      </Space>
                    }
                    rules={[{ required: true, message: 'Veuillez entrer les calories cibles' }]}
                    extra={
                      recommendedCalories ? (
                        <div style={{ marginTop: 8 }}>
                          <Space direction="vertical" size={4} style={{ width: '100%' }}>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              💡 Calories recommandées basées sur votre profil :
                            </Text>
                            <Space size="small" wrap>
                              <Tag 
                                color="blue" 
                                style={{ cursor: 'pointer' }}
                                onClick={() => {
                                  form.setFieldsValue({ target_calories: recommendedCalories.recommended });
                                  calculateMacros({ ...form.getFieldsValue(), target_calories: recommendedCalories.recommended });
                                }}
                              >
                                {recommendedCalories.recommended} kcal (recommandé)
                              </Tag>
                              <Tag 
                                color="green" 
                                style={{ cursor: 'pointer' }}
                                onClick={() => {
                                  form.setFieldsValue({ target_calories: recommendedCalories.min });
                                  calculateMacros({ ...form.getFieldsValue(), target_calories: recommendedCalories.min });
                                }}
                              >
                                {recommendedCalories.min} kcal (min)
                              </Tag>
                              <Tag 
                                color="orange" 
                                style={{ cursor: 'pointer' }}
                                onClick={() => {
                                  form.setFieldsValue({ target_calories: recommendedCalories.max });
                                  calculateMacros({ ...form.getFieldsValue(), target_calories: recommendedCalories.max });
                                }}
                              >
                                {recommendedCalories.max} kcal (max)
                              </Tag>
                            </Space>
                            <Text type="secondary" style={{ fontSize: 11 }}>
                              Cliquez sur une valeur pour l'utiliser
                            </Text>
                          </Space>
                        </div>
                      ) : (
                        <Text type="secondary" style={{ fontSize: 12, marginTop: 4, display: 'block' }}>
                          💡 Complétez votre profil (poids, taille, genre, date de naissance) pour obtenir des recommandations personnalisées
                        </Text>
                      )
                    }
                  >
                    <InputNumber
                      min={1200}
                      max={4000}
                      step={50}
                      style={{ width: '100%' }}
                      placeholder={recommendedCalories ? recommendedCalories.recommended.toString() : "2000"}
                      controls={true}
                      onChange={(value) => {
                        if (value) {
                          calculateMacros({ ...form.getFieldsValue(), target_calories: value });
                        }
                      }}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={24} md={12}>
                  <Form.Item
                    name="goal"
                    label={<span style={{ fontSize: isMobile ? 13 : 14 }}>Objectif</span>}
                  >
                    <Select 
                      placeholder="Sélectionner un objectif" 
                      size={isMobile ? 'large' : 'middle'}
                      onChange={(value) => {
                        calculateMacros({ ...form.getFieldsValue(), goal: value });
                      }}
                    >
                      <Option value="weight_loss">Perte de poids</Option>
                      <Option value="muscle_gain">Prise de masse</Option>
                      <Option value="maintenance">Maintien</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8}>
                  <Form.Item
                    name="target_protein"
                    label={
                      <Space wrap>
                        <span style={{ fontSize: isMobile ? 13 : 14 }}>Protéines (g)</span>
                        <Button
                          type="text"
                          size="small"
                          icon={<InfoCircleOutlined />}
                          onClick={() => setNutritionInfoModal({ visible: true, term: 'protein' })}
                          style={{ padding: 0 }}
                        />
                      </Space>
                    }
                  >
                    <InputNumber
                      min={50}
                      max={300}
                      style={{ width: '100%' }}
                      size={isMobile ? 'large' : 'middle'}
                      placeholder="Calculé automatiquement"
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8}>
                  <Form.Item
                    name="target_carbs"
                    label={
                      <Space wrap>
                        <span style={{ fontSize: isMobile ? 13 : 14 }}>Glucides (g)</span>
                        <Button
                          type="text"
                          size="small"
                          icon={<InfoCircleOutlined />}
                          onClick={() => setNutritionInfoModal({ visible: true, term: 'carbs' })}
                          style={{ padding: 0 }}
                        />
                      </Space>
                    }
                  >
                    <InputNumber
                      min={100}
                      max={600}
                      style={{ width: '100%' }}
                      size={isMobile ? 'large' : 'middle'}
                      placeholder="Calculé automatiquement"
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8}>
                  <Form.Item
                    name="target_fats"
                    label={
                      <Space wrap>
                        <span style={{ fontSize: isMobile ? 13 : 14 }}>Lipides (g)</span>
                        <Button
                          type="text"
                          size="small"
                          icon={<InfoCircleOutlined />}
                          onClick={() => setNutritionInfoModal({ visible: true, term: 'fats' })}
                          style={{ padding: 0 }}
                        />
                      </Space>
                    }
                  >
                    <InputNumber
                      min={30}
                      max={150}
                      style={{ width: '100%' }}
                      size={isMobile ? 'large' : 'middle'}
                      placeholder="Calculé automatiquement"
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  icon={<CalculatorOutlined />} 
                  loading={loading}
                  size={isMobile ? 'large' : 'middle'}
                  block={isMobile}
                >
                  Générer le plan 7 jours
                </Button>
              </Form.Item>
            </Form>
          </Card>

          {weeklyPlan && (
            <div>
              <Card 
                title={
                  <Space>
                    <CalendarOutlined style={{ color: '#1890ff', fontSize: 20 }} />
                    <span style={{ fontSize: 18, fontWeight: 'bold' }}>Votre plan alimentaire sur 7 jours</span>
                  </Space>
                }
                style={{ marginBottom: 16 }}
                extra={
                  !isMobile ? (
                    <Space>
                      {weeklyPlan && (
                        <Button
                          type="primary"
                          icon={<SaveOutlined />}
                          onClick={handleSavePlan}
                          loading={loading}
                        >
                          Sauvegarder le plan
                        </Button>
                      )}
                      <Tag color="blue" style={{ fontSize: 14, padding: '4px 12px' }}>
                        <FireOutlined /> Plan complet
                      </Tag>
                    </Space>
                  ) : null
                }
              >
                {isMobile && weeklyPlan && (
                  <div style={{ marginBottom: 16 }}>
                    <Button
                      type="primary"
                      icon={<SaveOutlined />}
                      onClick={handleSavePlan}
                      loading={loading}
                      block
                    >
                      Sauvegarder le plan
                    </Button>
                  </div>
                )}
                <Row gutter={[16, 16]}>
                  {Object.entries(weeklyPlan).map(([day, data], index) => {
                    const dayColors = [
                      { border: '#1890ff', bg: '#e6f7ff' },
                      { border: '#52c41a', bg: '#f6ffed' },
                      { border: '#faad14', bg: '#fffbe6' },
                      { border: '#f5222d', bg: '#fff1f0' },
                      { border: '#722ed1', bg: '#f9f0ff' },
                      { border: '#13c2c2', bg: '#e6fffb' },
                      { border: '#eb2f96', bg: '#fff0f6' },
                    ];
                    const dayColor = dayColors[index % dayColors.length];
                    
                    return (
                      <Col xs={24} sm={24} md={12} lg={8} xl={8} key={day} style={{ marginBottom: 16 }}>
                        <Card
                          title={
                            <Space>
                              <CalendarOutlined style={{ color: dayColor.border }} />
                              <Text strong style={{ fontSize: 16 }}>{day}</Text>
                              <Text type="secondary" style={{ fontSize: 12 }}>
                                {dayjs(data.date).format('DD/MM/YYYY')}
                              </Text>
                            </Space>
                          }
                          size="small"
                          style={{ 
                            height: '100%',
                            border: `2px solid ${dayColor.border}`,
                            borderRadius: 8,
                          }}
                          styles={{ header: { backgroundColor: dayColor.bg } }}
                          extra={
                            <Tag color={dayColor.border === '#1890ff' ? 'blue' : 'default'} style={{ 
                              borderColor: dayColor.border,
                              color: dayColor.border,
                            }}>
                              <FireOutlined /> {data.total.calories} kcal
                            </Tag>
                          }
                        >
                          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                          {Object.entries(data.meals).map(([type, meal]) => (
                            <Card 
                              key={type} 
                              size="small" 
                              style={{ 
                                backgroundColor: '#fafafa',
                                border: `1px solid ${dayColor.border}`,
                                borderRadius: 6,
                              }}
                            >
                              <Space direction="vertical" size={0} style={{ width: '100%' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
                                  <Text strong style={{ color: dayColor.border, fontSize: isMobile ? 13 : 14 }}>
                                    {mealTypeLabels[type]}
                                  </Text>
                                  <Button
                                    type="link"
                                    size="small"
                                    icon={<SwapOutlined />}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleGetSuggestions({ ...meal, type });
                                    }}
                                    loading={loading}
                                    style={{ padding: 0, fontSize: isMobile ? 11 : 12 }}
                                  >
                                    {isMobile ? 'Alt.' : 'Alternatives'}
                                  </Button>
                                </div>
                                <Text style={{ fontSize: isMobile ? 13 : 14, marginBottom: 8, display: 'block', fontWeight: 500 }}>
                                  {meal.name}
                                </Text>
                                <Space size="small" wrap style={{ width: '100%' }}>
                                  <Tag color="red" icon={<FireOutlined />} style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>
                                    {meal.calories || 0} kcal
                                  </Tag>
                                  <Tag color="blue" style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>P: {meal.protein || 0}g</Tag>
                                  <Tag color="green" style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>C: {meal.carbs || 0}g</Tag>
                                  <Tag color="orange" style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>L: {meal.fats || 0}g</Tag>
                                  {meal.fiber && (
                                    <Tag color="purple" style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>Fibres: {meal.fiber}g</Tag>
                                  )}
                                  {meal.sugar !== undefined && (
                                    <Tag color="cyan" style={{ fontSize: isMobile ? 10 : 11, marginBottom: 4 }}>Sucres: {meal.sugar}g</Tag>
                                  )}
                                </Space>
                              </Space>
                            </Card>
                          ))}
                          
                          <Divider style={{ margin: '12px 0', borderColor: dayColor.border }} />
                          
                          <Card 
                            size="small" 
                            style={{ 
                              backgroundColor: dayColor.bg, 
                              border: `2px solid ${dayColor.border}`,
                              borderRadius: 6,
                            }}
                          >
                            <Space direction="vertical" size={0} style={{ width: '100%' }}>
                              <Text strong style={{ fontSize: 15, color: dayColor.border, marginBottom: 8, display: 'block' }}>
                                📊 Total du jour
                              </Text>
                              <Space size="small" style={{ marginTop: 8 }}>
                                <Statistic
                                  value={data.total.calories}
                                  suffix="kcal"
                                  valueStyle={{ fontSize: 20, fontWeight: 'bold', color: dayColor.border }}
                                />
                                <Button
                                  type="text"
                                  size="small"
                                  icon={<InfoCircleOutlined />}
                                  onClick={() => setNutritionInfoModal({ visible: true, term: 'calories' })}
                                  style={{ padding: 0, height: 'auto' }}
                                />
                              </Space>
                              <Row gutter={8} style={{ marginTop: 8 }}>
                                <Col xs={8} sm={8} md={8}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                                    <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block' }}>
                                      Protéines
                                    </Text>
                                    <Button
                                      type="text"
                                      size="small"
                                      icon={<InfoCircleOutlined />}
                                      onClick={() => setNutritionInfoModal({ visible: true, term: 'protein' })}
                                      style={{ padding: 0, height: 'auto', fontSize: 10 }}
                                    />
                                  </div>
                                  <Text strong style={{ fontSize: isMobile ? 12 : 13, color: dayColor.border }}>
                                    {data.total.protein || 0}g
                                  </Text>
                                </Col>
                                <Col xs={8} sm={8} md={8}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                                    <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block' }}>
                                      Glucides
                                    </Text>
                                    <Button
                                      type="text"
                                      size="small"
                                      icon={<InfoCircleOutlined />}
                                      onClick={() => setNutritionInfoModal({ visible: true, term: 'carbs' })}
                                      style={{ padding: 0, height: 'auto', fontSize: 10 }}
                                    />
                                  </div>
                                  <Text strong style={{ fontSize: isMobile ? 12 : 13, color: dayColor.border }}>
                                    {data.total.carbs || 0}g
                                  </Text>
                                </Col>
                                <Col xs={8} sm={8} md={8}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                                    <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block' }}>
                                      Lipides
                                    </Text>
                                    <Button
                                      type="text"
                                      size="small"
                                      icon={<InfoCircleOutlined />}
                                      onClick={() => setNutritionInfoModal({ visible: true, term: 'fats' })}
                                      style={{ padding: 0, height: 'auto', fontSize: 10 }}
                                    />
                                  </div>
                                  <Text strong style={{ fontSize: isMobile ? 12 : 13, color: dayColor.border }}>
                                    {data.total.fats || 0}g
                                  </Text>
                                </Col>
                              </Row>
                              {(data.total.fiber || data.total.sugar) && (
                                <Row gutter={8} style={{ marginTop: 8 }}>
                                  {data.total.fiber && (
                                    <Col xs={12} sm={12} md={12}>
                                      <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block' }}>
                                        Fibres
                                      </Text>
                                      <Text strong style={{ fontSize: isMobile ? 12 : 13, color: dayColor.border }}>
                                        {data.total.fiber}g
                                      </Text>
                                    </Col>
                                  )}
                                  {data.total.sugar !== undefined && (
                                    <Col xs={12} sm={12} md={12}>
                                      <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block' }}>
                                        Sucres
                                      </Text>
                                      <Text strong style={{ fontSize: isMobile ? 12 : 13, color: dayColor.border }}>
                                        {data.total.sugar}g
                                      </Text>
                                    </Col>
                                  )}
                                </Row>
                              )}
                            </Space>
                          </Card>
                          </Space>
                        </Card>
                    </Col>
                  );
                })}
                </Row>
              </Card>

              {/* Résumé global du plan */}
              <Card 
                title={
                  <Space>
                    <FireOutlined style={{ color: '#1890ff' }} />
                    <span>Résumé du plan</span>
                  </Space>
                }
              >
                <Row gutter={[16, 16]}>
                  <Col xs={12} sm={12} md={6} lg={6}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <Statistic
                        title={<span style={{ fontSize: isMobile ? 11 : 12 }}>Calories moyennes/jour</span>}
                        value={Math.round(
                          Object.values(weeklyPlan).reduce((sum, day) => sum + (day.total?.calories || 0), 0) / 7
                        )}
                        suffix="kcal"
                        prefix={<FireOutlined style={{ color: '#ff4d4f', fontSize: isMobile ? 14 : 16 }} />}
                        valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                      />
                      <Button
                        type="text"
                        size="small"
                        icon={<InfoCircleOutlined />}
                        onClick={() => setNutritionInfoModal({ visible: true, term: 'calories' })}
                        style={{ padding: 0 }}
                      />
                    </div>
                  </Col>
                  <Col xs={12} sm={12} md={6} lg={6}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <Statistic
                        title={<span style={{ fontSize: isMobile ? 11 : 12 }}>Protéines moyennes/jour</span>}
                        value={Math.round(
                          Object.values(weeklyPlan).reduce((sum, day) => sum + (day.total?.protein || 0), 0) / 7
                        )}
                        suffix="g"
                        valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                      />
                      <Button
                        type="text"
                        size="small"
                        icon={<InfoCircleOutlined />}
                        onClick={() => setNutritionInfoModal({ visible: true, term: 'protein' })}
                        style={{ padding: 0 }}
                      />
                    </div>
                  </Col>
                  <Col xs={12} sm={12} md={6} lg={6}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <Statistic
                        title={<span style={{ fontSize: isMobile ? 11 : 12 }}>Glucides moyennes/jour</span>}
                        value={Math.round(
                          Object.values(weeklyPlan).reduce((sum, day) => sum + (day.total?.carbs || 0), 0) / 7
                        )}
                        suffix="g"
                        valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                      />
                      <Button
                        type="text"
                        size="small"
                        icon={<InfoCircleOutlined />}
                        onClick={() => setNutritionInfoModal({ visible: true, term: 'carbs' })}
                        style={{ padding: 0 }}
                      />
                    </div>
                  </Col>
                  <Col xs={12} sm={12} md={6} lg={6}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <Statistic
                        title={<span style={{ fontSize: isMobile ? 11 : 12 }}>Lipides moyennes/jour</span>}
                        value={Math.round(
                          Object.values(weeklyPlan).reduce((sum, day) => sum + (day.total?.fats || 0), 0) / 7
                        )}
                        suffix="g"
                        valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                      />
                      <Button
                        type="text"
                        size="small"
                        icon={<InfoCircleOutlined />}
                        onClick={() => setNutritionInfoModal({ visible: true, term: 'fats' })}
                        style={{ padding: 0 }}
                      />
                    </div>
                  </Col>
                </Row>
              </Card>
            </div>
          )}
              </div>
            ),
          },
          {
            key: 'history',
            label: (
              <span>
                <HistoryOutlined />
                Historique
              </span>
            ),
            children: (
              <div>
                <Card
                  title={
                    <Space wrap>
                      <HistoryOutlined style={{ color: '#1890ff', fontSize: isMobile ? 18 : 20 }} />
                      <span style={{ fontSize: isMobile ? 14 : 16 }}>Mes plans alimentaires sauvegardés</span>
                    </Space>
                  }
                  extra={
                    <Button
                      icon={<HistoryOutlined />}
                      onClick={loadSavedPlans}
                      loading={loading}
                      size={isMobile ? 'small' : 'middle'}
                    >
                      {isMobile ? 'Actualiser' : 'Actualiser'}
                    </Button>
                  }
                >
                  {loading && savedPlans.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: isMobile ? 20 : 40 }}>
                      <Spin size="large" />
                    </div>
                  ) : savedPlans.length === 0 ? (
                    <Empty
                      description={
                        <Text style={{ fontSize: isMobile ? 12 : 14 }}>
                          Aucun plan sauvegardé
                        </Text>
                      }
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                    >
                      <Text type="secondary" style={{ fontSize: isMobile ? 11 : 12 }}>
                        Générez et sauvegardez un plan dans l'onglet "Plan 7 jours" pour le voir ici
                      </Text>
                    </Empty>
                  ) : (
                    <List
                      dataSource={savedPlans}
                      renderItem={(plan) => (
                        <List.Item
                          actions={
                            isMobile ? [
                              <Space direction="vertical" size="small" style={{ width: '100%' }}>
                                <Button
                                  type="primary"
                                  icon={<EyeOutlined />}
                                  onClick={() => handleViewPlan(plan)}
                                  block
                                  size="small"
                                >
                                  Voir
                                </Button>
                                <Popconfirm
                                  title="Supprimer ce plan ?"
                                  description="Cette action est irréversible"
                                  onConfirm={() => handleDeletePlan(plan.id)}
                                  okText="Oui"
                                  cancelText="Non"
                                >
                                  <Button
                                    danger
                                    icon={<DeleteOutlined />}
                                    block
                                    size="small"
                                  >
                                    Supprimer
                                  </Button>
                                </Popconfirm>
                              </Space>
                            ] : [
                              <Button
                                type="link"
                                icon={<EyeOutlined />}
                                onClick={() => handleViewPlan(plan)}
                                size="small"
                              >
                                Voir
                              </Button>,
                              <Popconfirm
                                title="Supprimer ce plan ?"
                                description="Cette action est irréversible"
                                onConfirm={() => handleDeletePlan(plan.id)}
                                okText="Oui"
                                cancelText="Non"
                              >
                                <Button
                                  type="link"
                                  danger
                                  icon={<DeleteOutlined />}
                                  size="small"
                                >
                                  Supprimer
                                </Button>
                              </Popconfirm>,
                            ]
                          }
                          style={{
                            padding: isMobile ? '12px 0' : '16px 0',
                            borderBottom: '1px solid #f0f0f0',
                          }}
                        >
                          <List.Item.Meta
                            title={
                              <Space wrap>
                                <Text strong style={{ fontSize: isMobile ? 14 : 16 }}>{plan.title}</Text>
                                <Tag 
                                  color={plan.status === 'active' ? 'green' : plan.status === 'completed' ? 'blue' : 'default'}
                                  style={{ fontSize: isMobile ? 10 : 12 }}
                                >
                                  {plan.status === 'active' ? 'Actif' : plan.status === 'completed' ? 'Terminé' : 'Archivé'}
                                </Tag>
                              </Space>
                            }
                            description={
                              <Space direction="vertical" size={4} style={{ width: '100%' }}>
                                {plan.description && (
                                  <Text type="secondary" style={{ fontSize: isMobile ? 11 : 12, display: 'block' }}>
                                    {plan.description}
                                  </Text>
                                )}
                                <Space size="small" wrap style={{ width: '100%' }}>
                                  {plan.target_calories && (
                                    <Tag icon={<FireOutlined />} style={{ fontSize: isMobile ? 10 : 12, marginBottom: 4 }}>
                                      {plan.target_calories} kcal/jour
                                    </Tag>
                                  )}
                                  {plan.type && (
                                    <Tag style={{ fontSize: isMobile ? 10 : 12, marginBottom: 4 }}>
                                      {plan.type === 'weight_loss' ? 'Perte de poids' : 
                                       plan.type === 'muscle_gain' ? 'Prise de masse' : 
                                       plan.type === 'maintenance' ? 'Maintien' : 'Personnalisé'}
                                    </Tag>
                                  )}
                                </Space>
                                {plan.start_date && (
                                  <Text type="secondary" style={{ fontSize: isMobile ? 10 : 12, display: 'block' }}>
                                    Du {dayjs(plan.start_date).format('DD/MM/YYYY')}
                                    {plan.end_date && ` au ${dayjs(plan.end_date).format('DD/MM/YYYY')}`}
                                  </Text>
                                )}
                                <Text type="secondary" style={{ fontSize: isMobile ? 10 : 12, display: 'block' }}>
                                  Créé le {dayjs(plan.created_at).format('DD/MM/YYYY à HH:mm')}
                                </Text>
                              </Space>
                            }
                          />
                        </List.Item>
                      )}
                    />
                  )}
                </Card>
              </div>
            ),
          },
          {
            key: 'analyze',
            label: (
              <span>
                <SearchOutlined />
                Analyser un repas
              </span>
            ),
            children: (
              <div>
                <Card
                  title={
                    <Space>
                      <SearchOutlined style={{ color: '#1890ff' }} />
                      <span>Analyse nutritionnelle de votre repas</span>
                    </Space>
                  }
                  extra={
                    <Tooltip title="Saisissez les ingrédients de votre repas pour obtenir une analyse complète">
                      <QuestionCircleOutlined />
                    </Tooltip>
                  }
                  style={{ marginBottom: 24 }}
                >
                  <Space direction="vertical" size="large" style={{ width: '100%' }}>
                    <div>
                      <Text strong style={{ fontSize: isMobile ? 13 : 14, display: 'block', marginBottom: 12 }}>
                        Ingrédients de votre repas
                      </Text>
                      <Text type="secondary" style={{ fontSize: isMobile ? 11 : 12, display: 'block', marginBottom: 16 }}>
                        Saisissez vos ingrédients. La quantité et l'unité sont optionnelles - elles seront ajoutées automatiquement si nécessaire (par défaut: 100g).
                        <br />
                        <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, fontStyle: 'italic' }}>
                          Note: L'eau et les épices (sel, poivre) sont automatiquement exclues car elles n'ont pas de valeur nutritionnelle significative.
                        </Text>
                      </Text>
                      
                      {mealIngredients.map((ingredient, index) => {
                        const defaultMeasure = ingredient.name ? getDefaultMeasure(ingredient.name) : { default: 100, unit: 'g', weight: 100 };
                        const showQuantity = defaultMeasure.unit === 'unité' || defaultMeasure.unit === 'tranche' || defaultMeasure.unit === 'pot' || defaultMeasure.unit === 'portion' || defaultMeasure.unit === 'verre';
                        
                        return (
                          <Card 
                            key={index} 
                            size="small" 
                            style={{ 
                              marginBottom: 12, 
                              backgroundColor: '#fafafa',
                              border: '1px solid #d9d9d9'
                            }}
                            title={
                              <Space>
                                <Text strong style={{ fontSize: isMobile ? 13 : 14 }}>
                                  Ingrédient {index + 1}
                                </Text>
                                {mealIngredients.length > 1 && (
                                  <Button
                                    type="text"
                                    danger
                                    size="small"
                                    icon={<MinusCircleOutlined />}
                                    onClick={() => removeIngredientField(index)}
                                  />
                                )}
                              </Space>
                            }
                          >
                            <Row gutter={[8, 8]}>
                              {/* Champ Nom de l'ingrédient */}
                              <Col xs={24} sm={showQuantity ? 10 : 24} md={showQuantity ? 8 : 12}>
                                <Text type="secondary" style={{ fontSize: isMobile ? 11 : 12, display: 'block', marginBottom: 4 }}>
                                  Nom de l'ingrédient *
                                </Text>
                                <Input
                                  placeholder="Ex: poulet, pomme de terre, œuf"
                                  value={ingredient.name}
                                  onChange={(e) => {
                                    updateIngredient(index, 'name', e.target.value);
                                  }}
                                  size={isMobile ? 'large' : 'middle'}
                                />
                              </Col>
                              
                              {/* Champ Quantité - affiché seulement pour les unités */}
                              {showQuantity && (
                                <Col xs={12} sm={7} md={4}>
                                  <Text type="secondary" style={{ fontSize: isMobile ? 11 : 12, display: 'block', marginBottom: 4 }}>
                                    Quantité
                                  </Text>
                                  <InputNumber
                                    placeholder={defaultMeasure.default.toString()}
                                    value={ingredient.quantity ? parseFloat(ingredient.quantity) : undefined}
                                    onChange={(value) => updateIngredient(index, 'quantity', value ? value.toString() : '')}
                                    min={0}
                                    step={0.5}
                                    size={isMobile ? 'large' : 'middle'}
                                    style={{ width: '100%' }}
                                  />
                                </Col>
                              )}
                              
                              {/* Champ Unité */}
                              <Col xs={showQuantity ? 12 : 24} sm={showQuantity ? 7 : 24} md={showQuantity ? 4 : 12}>
                                <Text type="secondary" style={{ fontSize: isMobile ? 11 : 12, display: 'block', marginBottom: 4 }}>
                                  Unité
                                </Text>
                                <Select
                                  value={ingredient.unit || 'g'}
                                  onChange={(value) => updateIngredient(index, 'unit', value)}
                                  size={isMobile ? 'large' : 'middle'}
                                  style={{ width: '100%' }}
                                >
                                  <Option value="g">g (grammes)</Option>
                                  <Option value="kg">kg (kilogrammes)</Option>
                                  <Option value="ml">ml (millilitres)</Option>
                                  <Option value="l">l (litres)</Option>
                                  <Option value="unité">unité</Option>
                                  <Option value="tranche">tranche</Option>
                                  <Option value="pot">pot</Option>
                                  <Option value="portion">portion</Option>
                                  <Option value="verre">verre</Option>
                                  <Option value="cup">tasse</Option>
                                  <Option value="tbsp">cuillère à soupe</Option>
                                  <Option value="tsp">cuillère à café</Option>
                                </Select>
                              </Col>
                              
                              {/* Affichage de l'aperçu */}
                              {ingredient.name && ingredient.name.length >= 2 && (
                                <Col xs={24} sm={24} md={showQuantity ? 8 : 12}>
                                  <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11, display: 'block', marginTop: 8 }}>
                                    Aperçu: {
                                      formatIngredientForAPI({
                                        ...ingredient,
                                        quantity: ingredient.quantity || defaultMeasure.default.toString(),
                                        unit: ingredient.unit || defaultMeasure.unit
                                      }) || 'Saisissez au moins 2 caractères'
                                    }
                                  </Text>
                                </Col>
                              )}
                            </Row>
                          </Card>
                        );
                      })}
                      
                      <Button
                        type="dashed"
                        onClick={addIngredientField}
                        icon={<PlusOutlined />}
                        block={isMobile}
                        size={isMobile ? 'large' : 'middle'}
                        style={{ marginTop: 8 }}
                      >
                        Ajouter un ingrédient
                      </Button>
                    </div>

                    <Space direction={isMobile ? 'vertical' : 'horizontal'} style={{ width: '100%' }} size="middle">
                      <Button
                        type="primary"
                        icon={<SearchOutlined />}
                        onClick={handleAnalyzeMeal}
                        loading={analyzingMeal}
                        block={isMobile}
                        size={isMobile ? 'large' : 'middle'}
                        style={isMobile ? {} : { flex: 1 }}
                      >
                        Analyser le repas
                      </Button>
                      {mealAnalysis && (
                        <>
                          <Button
                            icon={<ReloadOutlined />}
                            onClick={refreshMealAnalysis}
                            loading={analyzingMeal}
                            block={isMobile}
                            size={isMobile ? 'large' : 'middle'}
                            style={isMobile ? {} : { flex: 1 }}
                          >
                            Rafraîchir
                          </Button>
                          <Button
                            type="default"
                            icon={<SaveOutlined />}
                            onClick={saveMealAnalysis}
                            loading={savingAnalysis}
                            block={isMobile}
                            size={isMobile ? 'large' : 'middle'}
                            style={isMobile ? {} : { flex: 1 }}
                          >
                            Sauvegarder
                          </Button>
                          <Button
                            type="default"
                            icon={<BookOutlined />}
                            onClick={() => {
                              loadSavedAnalyses();
                              setAnalysisHistoryModalVisible(true);
                            }}
                            block={isMobile}
                            size={isMobile ? 'large' : 'middle'}
                            style={isMobile ? {} : { flex: 1 }}
                          >
                            Historique
                          </Button>
                        </>
                      )}
                    </Space>
                  </Space>
                </Card>

                {mealAnalysis && (
                  <div id="meal-analysis-results">
                    <Card
                      title={
                        <Space>
                          <FireOutlined style={{ color: '#1890ff' }} />
                          <span>Résultats de l'analyse</span>
                        </Space>
                      }
                      extra={
                        <Button
                          type="text"
                          onClick={resetMealAnalysis}
                          size="small"
                        >
                          Nouvelle analyse
                        </Button>
                      }
                      style={{ marginBottom: 16 }}
                    >
                      <Space direction="vertical" size="large" style={{ width: '100%' }}>
                        {/* Résumé */}
                        <Alert
                          message={mealAnalysis.insights?.summary || 'Analyse terminée'}
                          type={mealAnalysis.insights?.score >= 60 ? 'success' : mealAnalysis.insights?.score >= 40 ? 'info' : 'warning'}
                          showIcon
                          style={{ fontSize: isMobile ? 13 : 14 }}
                        />

                        {/* Score */}
                        {mealAnalysis.insights?.score !== undefined && (
                          <div style={{ textAlign: 'center', padding: '16px 0' }}>
                            <Text type="secondary" style={{ fontSize: isMobile ? 12 : 13, display: 'block', marginBottom: 8 }}>
                              Score nutritionnel
                            </Text>
                            <div style={{ fontSize: isMobile ? 32 : 48, fontWeight: 'bold', color: 
                              mealAnalysis.insights.score >= 80 ? '#52c41a' : 
                              mealAnalysis.insights.score >= 60 ? '#1890ff' : 
                              mealAnalysis.insights.score >= 40 ? '#faad14' : '#ff4d4f'
                            }}>
                              {mealAnalysis.insights.score}/100
                            </div>
                          </div>
                        )}

                        {/* Diagramme circulaire des macros */}
                        {mealAnalysis.nutrition && (
                          <Card
                            title={<span style={{ fontSize: isMobile ? 14 : 16 }}>📊 Répartition des macronutriments</span>}
                            size="small"
                          >
                            <MacroPieChart nutrition={mealAnalysis.nutrition} isMobile={isMobile} />
                          </Card>
                        )}

                        {/* Informations nutritionnelles */}
                        <Card
                          title={<span style={{ fontSize: isMobile ? 14 : 16 }}>📊 Valeurs nutritionnelles</span>}
                          size="small"
                        >
                          <Row gutter={[16, 16]}>
                            <Col xs={12} sm={8} md={6}>
                              <Statistic
                                title="Calories"
                                value={mealAnalysis.nutrition?.calories || 0}
                                suffix="kcal"
                                prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
                                valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                              />
                            </Col>
                            <Col xs={12} sm={8} md={6}>
                              <Statistic
                                title="Protéines"
                                value={mealAnalysis.nutrition?.protein || 0}
                                suffix="g"
                                valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                              />
                            </Col>
                            <Col xs={12} sm={8} md={6}>
                              <Statistic
                                title="Glucides"
                                value={mealAnalysis.nutrition?.carbs || 0}
                                suffix="g"
                                valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                              />
                            </Col>
                            <Col xs={12} sm={8} md={6}>
                              <Statistic
                                title="Lipides"
                                value={mealAnalysis.nutrition?.fats || 0}
                                suffix="g"
                                valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                              />
                            </Col>
                            {mealAnalysis.nutrition?.fiber && (
                              <Col xs={12} sm={8} md={6}>
                                <Statistic
                                  title="Fibres"
                                  value={mealAnalysis.nutrition.fiber}
                                  suffix="g"
                                  valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                                />
                              </Col>
                            )}
                            {mealAnalysis.nutrition?.sugar !== undefined && (
                              <Col xs={12} sm={8} md={6}>
                                <Statistic
                                  title="Sucres"
                                  value={mealAnalysis.nutrition.sugar}
                                  suffix="g"
                                  valueStyle={{ fontSize: isMobile ? 18 : 24 }}
                                />
                              </Col>
                            )}
                          </Row>
                        </Card>

                        {/* Avantages */}
                        {mealAnalysis.insights?.advantages && mealAnalysis.insights.advantages.length > 0 && (
                          <Card
                            title={
                              <Space>
                                <CheckCircleOutlined style={{ color: '#52c41a' }} />
                                <span style={{ fontSize: isMobile ? 14 : 16 }}>Avantages du repas</span>
                              </Space>
                            }
                            size="small"
                            style={{ borderColor: '#52c41a' }}
                          >
                            <List
                              dataSource={mealAnalysis.insights.advantages}
                              renderItem={(item) => (
                                <List.Item style={{ padding: '8px 0', border: 'none' }}>
                                  <Text style={{ fontSize: isMobile ? 12 : 13 }}>{item}</Text>
                                </List.Item>
                              )}
                            />
                          </Card>
                        )}

                        {/* Inconvénients */}
                        {mealAnalysis.insights?.disadvantages && mealAnalysis.insights.disadvantages.length > 0 && (
                          <Card
                            title={
                              <Space>
                                <CloseCircleOutlined style={{ color: '#ff4d4f' }} />
                                <span style={{ fontSize: isMobile ? 14 : 16 }}>Points d'attention</span>
                              </Space>
                            }
                            size="small"
                            style={{ borderColor: '#ff4d4f' }}
                          >
                            <List
                              dataSource={mealAnalysis.insights.disadvantages}
                              renderItem={(item) => (
                                <List.Item style={{ padding: '8px 0', border: 'none' }}>
                                  <Text style={{ fontSize: isMobile ? 12 : 13 }}>{item}</Text>
                                </List.Item>
                              )}
                            />
                          </Card>
                        )}

                        {/* Recommandations */}
                        {mealAnalysis.insights?.recommendations && mealAnalysis.insights.recommendations.length > 0 && (
                          <Card
                            title={
                              <Space>
                                <BulbOutlined style={{ color: '#1890ff' }} />
                                <span style={{ fontSize: isMobile ? 14 : 16 }}>Recommandations</span>
                              </Space>
                            }
                            size="small"
                            style={{ borderColor: '#1890ff' }}
                          >
                            <List
                              dataSource={mealAnalysis.insights.recommendations}
                              renderItem={(item) => (
                                <List.Item style={{ padding: '8px 0', border: 'none' }}>
                                  <Text style={{ fontSize: isMobile ? 12 : 13 }}>{item}</Text>
                                </List.Item>
                              )}
                            />
                          </Card>
                        )}

                        {/* Ingrédients analysés */}
                        <Card
                          title={<span style={{ fontSize: isMobile ? 14 : 16 }}>📝 Ingrédients analysés</span>}
                          size="small"
                        >
                          <Space wrap>
                            {mealAnalysis.ingredients?.map((ing, index) => (
                              <Tag key={index} color="blue" style={{ fontSize: isMobile ? 11 : 12, marginBottom: 4, textTransform: 'uppercase' }}>
                                {ing.toUpperCase()}
                              </Tag>
                            ))}
                          </Space>
                        </Card>
                      </Space>
                    </Card>
                  </div>
                )}
              </div>
            ),
          },
        ]}
      />

      {/* Modal de sauvegarde du plan */}
      <Modal
        title={
          <Space>
            <SaveOutlined style={{ color: '#1890ff' }} />
            <span>Sauvegarder le plan alimentaire</span>
          </Space>
        }
        open={savePlanModalVisible}
        onCancel={() => {
          setSavePlanModalVisible(false);
          savePlanForm.resetFields();
        }}
        footer={null}
        width={500}
      >
        <Form
          form={savePlanForm}
          layout="vertical"
          onFinish={handleSavePlanSubmit}
        >
          <Form.Item
            name="title"
            label="Titre du plan"
            rules={[
              { required: true, message: 'Veuillez entrer un titre pour votre plan' },
              { max: 255, message: 'Le titre ne peut pas dépasser 255 caractères' }
            ]}
            extra="Donnez un nom à votre plan pour le retrouver facilement"
          >
            <Input
              placeholder="Ex: Plan perte de poids - Novembre 2025"
              maxLength={255}
            />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="Description (optionnel)"
            extra="Ajoutez une description pour vous rappeler des détails de ce plan"
          >
            <Input.TextArea
              rows={4}
              placeholder="Ex: Plan personnalisé pour perdre du poids avec 1800 kcal/jour..."
              maxLength={1000}
              showCount
            />
          </Form.Item>
          
          <Form.Item>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                icon={<SaveOutlined />}
                loading={loading}
              >
                Sauvegarder
              </Button>
              <Button onClick={() => {
                setSavePlanModalVisible(false);
                savePlanForm.resetFields();
              }}>
                Annuler
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal de détails du plan */}
      <Modal
        title={
          <Space>
            <CalendarOutlined style={{ color: '#1890ff' }} />
            <span>{selectedPlan?.title || 'Détails du plan'}</span>
          </Space>
        }
        open={planDetailsModalVisible}
        onCancel={() => {
          setPlanDetailsModalVisible(false);
          setSelectedPlan(null);
        }}
        footer={[
          <Button key="close" onClick={() => {
            setPlanDetailsModalVisible(false);
            setSelectedPlan(null);
          }}>
            Fermer
          </Button>
        ]}
        width={isMobile ? '95%' : isTablet ? '90%' : 1200}
        style={{ top: isMobile ? 10 : 20 }}
      >
        {selectedPlan && renderPlanDetails(selectedPlan)}
      </Modal>

      <Modal
        title={
          <span>
            <SwapOutlined /> Suggestions alternatives pour {selectedMeal?.name || 'ce repas'}
          </span>
        }
        open={suggestionsModalVisible}
        onCancel={() => {
          setSuggestionsModalVisible(false);
          setMealSuggestions([]);
          setSelectedMeal(null);
        }}
        footer={[
          <Button key="close" onClick={() => {
            setSuggestionsModalVisible(false);
            setMealSuggestions([]);
            setSelectedMeal(null);
          }}>
            Fermer
          </Button>
        ]}
        width={600}
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin size="large" />
            <div style={{ marginTop: 16 }}>
              <Text>Recherche de suggestions...</Text>
            </div>
          </div>
        ) : mealSuggestions.length > 0 ? (
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <Alert
              message={`${mealSuggestions.length} suggestion(s) trouvée(s)`}
              description="Voici des alternatives pour ce repas avec des valeurs nutritionnelles similaires."
              type="info"
              showIcon
              style={{ marginBottom: 16 }}
            />
            {mealSuggestions.map((suggestion, index) => (
              <Card key={index} size="small" hoverable>
                <Space direction="vertical" size={0} style={{ width: '100%' }}>
                  <Text strong style={{ fontSize: 16 }}>{suggestion.name}</Text>
                  <Space size="small" style={{ marginTop: 8 }}>
                    <Tag color="red" style={{ fontSize: 12 }}>
                      🔥 {suggestion.calories} kcal
                    </Tag>
                    <Tag style={{ fontSize: 12 }}>
                      🥩 Protéines: {suggestion.protein}g
                    </Tag>
                    <Tag style={{ fontSize: 12 }}>
                      🍌 Glucides: {suggestion.carbs}g
                    </Tag>
                    <Tag style={{ fontSize: 12 }}>
                      🥑 Lipides: {suggestion.fats}g
                    </Tag>
                  </Space>
                </Space>
              </Card>
            ))}
          </Space>
        ) : (
          <Alert
            message="Aucune suggestion disponible"
            description="Aucune alternative n'a été trouvée pour ce repas. Essayez avec un autre repas."
            type="warning"
            showIcon
          />
        )}
      </Modal>

      {/* Modal d'information nutritionnelle ludique */}
      <Modal
        title={
          nutritionInfoModal.term && nutritionTerms[nutritionInfoModal.term] ? (
            <Space>
              <span style={{ fontSize: 24 }}>
                {nutritionTerms[nutritionInfoModal.term].emoji}
              </span>
              <span>{nutritionTerms[nutritionInfoModal.term].title}</span>
            </Space>
          ) : (
            'Information nutritionnelle'
          )
        }
        open={nutritionInfoModal.visible}
        onCancel={() => setNutritionInfoModal({ visible: false, term: null })}
        footer={[
          <Button
            key="close"
            type="primary"
            onClick={() => setNutritionInfoModal({ visible: false, term: null })}
          >
            J'ai compris ! 👍
          </Button>
        ]}
        width={600}
      >
        {nutritionInfoModal.term && nutritionTerms[nutritionInfoModal.term] && (
          <div style={{ padding: '16px 0' }}>
            <Alert
              message={nutritionTerms[nutritionInfoModal.term].simple}
              type="info"
              showIcon
              icon={<BulbOutlined />}
              style={{ marginBottom: 20, fontSize: 16 }}
            />
            
            <Paragraph style={{ fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
              {nutritionTerms[nutritionInfoModal.term].explanation}
            </Paragraph>

            <Card
              title={<span style={{ fontSize: 16 }}>📋 Exemples concrets</span>}
              size="small"
              style={{ marginBottom: 20 }}
            >
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                {nutritionTerms[nutritionInfoModal.term].examples.map((example, index) => (
                  <Text key={index} style={{ fontSize: 14, display: 'block' }}>
                    {example}
                  </Text>
                ))}
              </Space>
            </Card>

            <Alert
              message={nutritionTerms[nutritionInfoModal.term].tip}
              type="success"
              showIcon
              style={{ fontSize: 14 }}
            />
          </div>
        )}
      </Modal>

      {/* Modal pour l'historique des analyses */}
      <Modal
        title={
          <Space>
            <BookOutlined />
            <span>Historique des analyses de repas</span>
          </Space>
        }
        open={analysisHistoryModalVisible}
        onCancel={() => setAnalysisHistoryModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setAnalysisHistoryModalVisible(false)}>
            Fermer
          </Button>
        ]}
        width={isMobile ? '95%' : isTablet ? '90%' : 800}
        style={{ top: isMobile ? 10 : 20 }}
      >
        <Spin spinning={loadingAnalyses}>
          {savedAnalyses.length === 0 ? (
            <Empty description="Aucune analyse sauvegardée" />
          ) : (
            <List
              dataSource={savedAnalyses}
              renderItem={(analysis) => (
                <List.Item
                  actions={[
                    <Button
                      type="link"
                      danger
                      size="small"
                      icon={<DeleteOutlined />}
                      onClick={() => {
                        Modal.confirm({
                          title: 'Supprimer cette analyse ?',
                          content: 'Cette action est irréversible.',
                          onOk: () => deleteMealAnalysis(analysis.id),
                        });
                      }}
                    >
                      Supprimer
                    </Button>,
                  ]}
                >
                  <List.Item.Meta
                    title={
                      <Space>
                        <Text strong>{analysis.title || `Analyse du ${dayjs(analysis.created_at).format('DD/MM/YYYY à HH:mm')}`}</Text>
                        {analysis.nutrition?.calories && (
                          <Tag icon={<FireOutlined />} color="orange">
                            {analysis.nutrition.calories} kcal
                          </Tag>
                        )}
                      </Space>
                    }
                    description={
                      <Space direction="vertical" size={4} style={{ width: '100%' }}>
                        <Text type="secondary" style={{ fontSize: isMobile ? 11 : 12 }}>
                          <strong>Ingrédients:</strong> {Array.isArray(analysis.ingredients) ? analysis.ingredients.join(', ') : 'N/A'}
                        </Text>
                        {analysis.nutrition && (
                          <Space size="small" wrap>
                            {analysis.nutrition.protein && (
                              <Tag style={{ fontSize: isMobile ? 10 : 11 }}>
                                Protéines: {analysis.nutrition.protein}g
                              </Tag>
                            )}
                            {analysis.nutrition.carbs && (
                              <Tag style={{ fontSize: isMobile ? 10 : 11 }}>
                                Glucides: {analysis.nutrition.carbs}g
                              </Tag>
                            )}
                            {analysis.nutrition.fats && (
                              <Tag style={{ fontSize: isMobile ? 10 : 11 }}>
                                Lipides: {analysis.nutrition.fats}g
                              </Tag>
                            )}
                          </Space>
                        )}
                        <Text type="secondary" style={{ fontSize: isMobile ? 10 : 11 }}>
                          {dayjs(analysis.created_at).format('DD/MM/YYYY à HH:mm')}
                        </Text>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </Spin>
      </Modal>
    </div>
  );
};

export default Nutrition;
