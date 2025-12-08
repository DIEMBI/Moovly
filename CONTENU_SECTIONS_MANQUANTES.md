# Contenu Détaillé pour les Sections Manquantes - Chapitre 4.2

## 📝 4.2.5 Nutrition avancée (Premium)

La nutrition avancée est une fonctionnalité exclusive aux abonnés Premium qui permet une analyse détaillée des repas et la création de plans nutritionnels personnalisés. Cette fonctionnalité s'appuie sur l'intégration de l'API Edamam pour l'analyse nutritionnelle en temps réel.

### Modèles et structure

**Modèle `NutritionPlan`** : Gère les plans nutritionnels personnalisés avec les champs suivants :
- `user_id` : Identifiant de l'utilisateur
- `title` : Titre du plan
- `type` : Type de plan (weight_loss, muscle_gain, maintenance, performance, custom)
- `status` : Statut du plan (active, completed, archived)
- `target_calories`, `target_protein`, `target_carbs`, `target_fats` : Objectifs nutritionnels
- `meals` et `daily_meals` : Structure JSON des repas
- `start_date`, `end_date`, `duration_weeks` : Période du plan
- `progress` : Suivi de progression au format JSON

**Modèle `MealAnalysis`** : Stocke les analyses de repas avec :
- `user_id` : Identifiant de l'utilisateur
- `title` : Titre de l'analyse
- `ingredients` : Liste des ingrédients (JSON)
- `nutrition` : Données nutritionnelles complètes (JSON)
- `insights` : Avantages, inconvénients et recommandations (JSON)

### Contrôleur `NutritionController`

Le contrôleur implémente les fonctionnalités suivantes :

**Gestion des plans nutritionnels :**
- `index()` : Liste tous les plans de l'utilisateur avec filtres (status, type, current)
- `store()` : Création d'un nouveau plan nutritionnel personnalisé
- `show()` : Affichage d'un plan spécifique
- `update()` : Mise à jour d'un plan existant
- `destroy()` : Suppression d'un plan
- `updateProgress()` : Mise à jour de la progression quotidienne

**Analyse nutritionnelle :**
- `analyzeNutrition()` : Analyse un repas via l'API Edamam à partir d'une liste d'ingrédients
  - Validation des ingrédients
  - Appel à `EdamamService` pour l'analyse
  - Génération automatique d'insights (avantages, inconvénients, recommandations)
  - Calcul d'un score nutritionnel (0-100)
  - Distribution des macros en pourcentages

**Génération automatique :**
- `generateWeeklyPlan()` : Génère un plan alimentaire personnalisé sur 7 jours
  - Calcul automatique des macros si non fournis (25% protéines, 45% glucides, 30% lipides)
  - Intégration avec Edamam pour des suggestions de repas
  - Système de fallback avec repas prédéfinis si Edamam échoue
  - Répartition des calories par repas (25% petit-déjeuner, 35% déjeuner, 30% dîner, 10% collation)

**Suggestions et dashboard :**
- `getMealSuggestions()` : Propose des alternatives de repas selon le type (breakfast, lunch, dinner, snack)
- `getDashboard()` : Tableau de bord nutritionnel avec :
  - Plan actif
  - Résumé hebdomadaire (7 derniers jours)
  - Tendance de progression
  - Distribution des macros

**Historique :**
- `saveMealAnalysis()` : Sauvegarde une analyse de repas
- `getMealAnalyses()` : Liste toutes les analyses sauvegardées (pagination)
- `getMealAnalysis()` : Affiche une analyse spécifique
- `deleteMealAnalysis()` : Supprime une analyse

**Statistiques :**
- `statistics()` : Statistiques nutritionnelles (total plans, plans actifs, plans complétés, taux de complétion, moyenne des calories cibles)

### Service Edamam

Le service `EdamamService` gère l'intégration avec l'API Edamam :
- Analyse nutritionnelle d'ingrédients
- Recherche de repas par macros
- Gestion des erreurs et fallback

### Exemple d'utilisation

**Analyse d'un repas :**
```http
POST /api/nutrition/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
    "ingredients": ["200g de poulet", "150g de riz", "légumes verts"]
}
```

**Réponse :**
```json
{
    "nutrition": {
        "calories": 450,
        "protein": 45,
        "carbs": 55,
        "fats": 12,
        "fiber": 5
    },
    "insights": {
        "advantages": [
            "💪 Excellente source de protéines pour la construction musculaire",
            "🌾 Bonne teneur en fibres"
        ],
        "disadvantages": [],
        "recommendations": [],
        "score": 85,
        "summary": "Excellent repas équilibré ! 🎉"
    }
}
```

**Création d'un plan nutritionnel :**
```http
POST /api/nutrition/plans
Authorization: Bearer <token>
Content-Type: application/json

{
    "title": "Plan perte de poids",
    "type": "weight_loss",
    "target_calories": 1800,
    "target_protein": 135,
    "target_carbs": 200,
    "target_fats": 60,
    "start_date": "2025-01-15",
    "duration_weeks": 12
}
```

---

## 📝 4.2.6 Coaching personnalisé (Premium)

Le coaching personnalisé est une fonctionnalité Premium qui permet aux utilisateurs de créer et suivre des sessions de coaching, définir des objectifs personnalisés et gérer des plans d'entraînement hebdomadaires.

### Modèles et structure

**Modèle `CoachingSession`** : Représente une session de coaching avec :
- `user_id` : Identifiant de l'utilisateur
- `title` : Titre de la session
- `type` : Type de coaching (fitness, nutrition, mental, general)
- `status` : Statut (scheduled, in_progress, completed, cancelled)
- `scheduled_at` : Date et heure prévues
- `completed_at` : Date et heure de complétion
- `goals` : Objectifs de la session (JSON)
- `progress` : Progression de la session (JSON)
- `duration_minutes` : Durée en minutes

**Modèle `CoachingGoal`** : Objectifs personnalisés avec :
- `user_id` : Identifiant de l'utilisateur
- `title` : Titre de l'objectif
- `category` : Catégorie (fitness, mental, nutrition)
- `target` : Valeur cible
- `current` : Valeur actuelle
- `unit` : Unité de mesure (kg, km, répétitions, etc.)
- `deadline` : Date limite
- `status` : Statut (pending, in_progress, completed, cancelled)
- Méthode `getProgressPercentageAttribute()` : Calcule le pourcentage de progression
- Méthode `isCompleted()` : Vérifie si l'objectif est atteint

**Modèle `WorkoutPlan`** : Plans d'entraînement personnalisés avec :
- `user_id` : Identifiant de l'utilisateur
- `title` : Titre du plan
- `current_week` : Semaine actuelle
- `total_weeks` : Nombre total de semaines
- `status` : Statut (active, saved, completed)
- `start_date` : Date de début
- `weekly_schedule` : Planning hebdomadaire (JSON) avec pour chaque jour :
  - `day` : Jour de la semaine
  - `workout` : Type d'entraînement
  - `duration` : Durée en minutes
  - `completed` : Statut de complétion
- `exercises` : Liste des exercices recommandés (JSON)
- Méthode `getProgressPercentageAttribute()` : Calcule le pourcentage de progression

### Contrôleurs

**`CoachingController`** : Gestion des sessions de coaching
- `index()` : Liste les sessions avec filtres (status, type, upcoming)
- `store()` : Création d'une nouvelle session
- `show()` : Affichage d'une session spécifique
- `update()` : Mise à jour d'une session
- `destroy()` : Suppression d'une session
- `complete()` : Marque une session comme complétée
- `statistics()` : Statistiques de coaching (total, complétées, à venir, en cours, taux de complétion)

**`CoachingGoalController`** : Gestion des objectifs
- `index()` : Liste les objectifs avec filtres (status, category)
- `store()` : Création d'un nouvel objectif
- `show()` : Affichage d'un objectif spécifique
- `update()` : Mise à jour d'un objectif (marque automatiquement comme complété si current >= target)
- `destroy()` : Suppression d'un objectif

**`WorkoutPlanController`** : Gestion des plans d'entraînement
- `index()` : Récupère le plan actif de l'utilisateur
- `store()` : Crée un nouveau plan (archive automatiquement l'ancien plan actif)
- `list()` : Liste tous les plans (actifs, sauvegardés, complétés)
- `save()` : Sauvegarde un plan (change le statut en 'saved')
- `activate()` : Active un plan sauvegardé (désactive les autres plans actifs)
- `destroy()` : Supprime un plan
- `updateProgress()` : Met à jour la progression d'un jour spécifique dans le planning hebdomadaire

### Exemple d'utilisation

**Création d'une session de coaching :**
```http
POST /api/coaching/sessions
Authorization: Bearer <token>
Content-Type: application/json

{
    "title": "Session perte de poids",
    "type": "fitness",
    "scheduled_at": "2025-01-20 10:00:00",
    "goals": ["Perdre 5kg", "Améliorer l'endurance"],
    "duration_minutes": 60
}
```

**Création d'un objectif :**
```http
POST /api/coaching/goals
Authorization: Bearer <token>
Content-Type: application/json

{
    "title": "Perdre 5kg",
    "category": "fitness",
    "target": 5,
    "unit": "kg",
    "deadline": "2025-03-01"
}
```

**Création d'un plan d'entraînement :**
```http
POST /api/coaching/workout-plan
Authorization: Bearer <token>
Content-Type: application/json

{
    "title": "Plan musculation 12 semaines",
    "total_weeks": 12,
    "weekly_schedule": [
        {"day": "Lundi", "workout": "Cardio HIIT", "duration": 30, "completed": false},
        {"day": "Mardi", "workout": "Musculation - Haut du corps", "duration": 45, "completed": false}
    ]
}
```

---

## 📝 4.2.7 Système de notifications

Le système de notifications permet d'envoyer des notifications personnalisées aux utilisateurs selon leur type d'abonnement, avec un système de badge de notifications non lues et des préférences utilisateur configurables.

### Modèles et structure

**Modèle `Notification`** : Notifications avec :
- `user_id` : Identifiant de l'utilisateur (null pour notifications globales)
- `type` : Type de notification (success, info, warning, error, update, community, video)
- `title` : Titre de la notification
- `message` : Message de la notification
- `target_subscription_type` : Type d'abonnement cible (free, basic, premium, all)
- `is_read` : Statut de lecture
- `read_at` : Date de lecture
- Méthode `markAsRead()` : Marque la notification comme lue

**Modèle `UserNotificationPreference`** : Préférences utilisateur avec :
- `user_id` : Identifiant de l'utilisateur
- `email_enabled` : Activation des notifications email
- `push_enabled` : Activation des notifications push

### Contrôleurs

**`NotificationController`** : Gestion des notifications utilisateur
- `index()` : Liste toutes les notifications (personnelles + globales selon abonnement)
- `unread()` : Liste les notifications non lues
- `count()` : Compte les notifications non lues (utilisé pour le badge)
- `markAsRead()` : Marque une notification comme lue
- `markAllAsRead()` : Marque toutes les notifications comme lues

**Méthodes admin :**
- `adminIndex()` : Liste toutes les notifications (pagination)
- `store()` : Crée une notification
  - Si `user_id` est fourni : notification personnalisée pour un utilisateur
  - Si `user_id` est null : notification globale pour tous les utilisateurs du type cible
  - Envoi automatique d'email via `AppNotification` si activé
- `update()` : Met à jour une notification
- `destroy()` : Supprime une notification
- `statistics()` : Statistiques (total, non lues, lues, par type, par abonnement)

**`NotificationPreferenceController`** : Gestion des préférences
- `index()` : Récupère les préférences de l'utilisateur
- `update()` : Met à jour les préférences

### Logique de ciblage

Le système détermine automatiquement le type d'abonnement de l'utilisateur :
- **Admin** : Voit toutes les notifications (target_subscription_type = 'all')
- **Premium** : Voit les notifications 'premium' et 'all'
- **Basic** : Voit les notifications 'basic' et 'all'
- **Gratuit** : Voit les notifications 'free' et 'all'

### Exemple d'utilisation

**Récupération des notifications :**
```http
GET /api/notifications
Authorization: Bearer <token>
```

**Comptage des notifications non lues (pour badge) :**
```http
GET /api/notifications/count
Authorization: Bearer <token>
```

**Réponse :**
```json
{
    "count": 3
}
```

**Création d'une notification globale (admin) :**
```http
POST /api/admin/notifications
Authorization: Bearer <admin_token>
Content-Type: application/json

{
    "title": "Nouvelle vidéo disponible",
    "message": "Découvrez notre nouvelle séance HIIT !",
    "type": "video",
    "target_subscription_type": "premium"
}
```

**Mise à jour des préférences :**
```http
PUT /api/notification-preferences
Authorization: Bearer <token>
Content-Type: application/json

{
    "email_enabled": true,
    "push_enabled": false
}
```

---

## 📝 4.2.8 Dashboard et statistiques

Le dashboard fournit une vue d'ensemble des statistiques utilisateur et communautaires, avec des objectifs hebdomadaires, un classement communautaire, des activités récentes et des défis quotidiens.

### Contrôleur `DashboardController`

**`statistics()`** : Statistiques globales de l'application
- Utilisateurs actifs (avec calcul de changement par rapport à la semaine précédente)
- Sessions du jour (exercices complétés aujourd'hui)
- Calories brûlées aujourd'hui
- Temps d'entraînement total (en minutes et heures)
- Total utilisateurs
- Total exercices complétés
- Score de performance moyen

**`weeklyGoals()`** : Objectifs hebdomadaires personnalisés
- Calcul automatique des objectifs selon les exercices complétés dans la semaine
- Catégories :
  - **Cardio** : Objectif de 5 séances (détection automatique via catégorie ou titre)
  - **Musculation** : Objectif de 4 séances
  - **Flexibilité** : Objectif de 3 séances
- Pour chaque catégorie : target, completed, percentage
- Support admin : peut consulter les objectifs d'un utilisateur spécifique ou de tous les utilisateurs

**`communityRanking()`** : Classement communautaire
- Top 10 des utilisateurs avec abonnement actif (Basic ou Premium)
- Tri par points décroissants, puis par exercices complétés
- Exclut les administrateurs
- Indique si l'utilisateur connecté est dans le classement
- Accès réservé aux abonnés (Basic ou Premium)

**`recentActivities()`** : Activités récentes de la communauté
- 20 dernières activités des utilisateurs avec abonnement actif
- Informations : utilisateur, action, type (cardio, musculation, flexibilité), calories brûlées, temps relatif
- Détection automatique du type d'activité selon la catégorie ou le titre de l'exercice
- Accès réservé aux abonnés (Basic ou Premium)

**`dailyChallenges()`** : Défis quotidiens
- Liste de 3 défis prédéfinis :
  - Défi Musculation : 100 pompes en 10 min (50 points)
  - Défi Cardio : 5km en moins de 25 min (75 points)
  - Défi Flexibilité : Split complet en 30 jours (100 points)
- Chaque défi a un type, une description, des points et une icône

### Exemple d'utilisation

**Statistiques globales :**
```http
GET /api/dashboard/statistics
Authorization: Bearer <token>
```

**Réponse :**
```json
{
    "active_users": 150,
    "active_users_change": 5,
    "sessions_today": 45,
    "total_calories_burned": 12500,
    "total_training_time": 180,
    "training_time_hours": 3.0,
    "total_users": 200,
    "total_exercises": 1250,
    "average_performance": 75
}
```

**Objectifs hebdomadaires :**
```http
GET /api/dashboard/weekly-goals
Authorization: Bearer <token>
```

**Réponse :**
```json
{
    "cardio": {
        "target": 5,
        "completed": 3,
        "percentage": 60
    },
    "strength": {
        "target": 4,
        "completed": 4,
        "percentage": 100
    },
    "flexibility": {
        "target": 3,
        "completed": 2,
        "percentage": 67
    }
}
```

**Classement communautaire :**
```http
GET /api/dashboard/community-ranking
Authorization: Bearer <token>
```

**Réponse :**
```json
[
    {
        "id": 1,
        "name": "John Doe",
        "points": 500,
        "exercises_completed": 45,
        "is_current_user": false
    },
    {
        "id": 2,
        "name": "Jane Smith",
        "points": 450,
        "exercises_completed": 40,
        "is_current_user": true
    }
]
```

---

## 📝 4.2.9 Système de feedback

Le système de feedback permet aux utilisateurs de soumettre des avis sur l'application (note et/ou commentaire) et aux administrateurs de consulter et gérer ces retours.

### Modèle `AppFeedback`

- `user_id` : Identifiant de l'utilisateur
- `rating` : Note de 0 à 5 (optionnel)
- `comment` : Commentaire textuel (optionnel, max 1000 caractères)
- Relation `user()` : Relation avec le modèle User

### Contrôleur `FeedbackController`

**Méthodes utilisateur :**
- `index()` : Liste tous les feedbacks de l'utilisateur connecté
- `store()` : Crée un nouveau feedback
  - Validation : au moins rating OU comment doit être fourni
  - Note optionnelle (0-5)
  - Commentaire optionnel (max 1000 caractères)
- `destroy()` : Supprime un feedback (seulement le sien)

**Méthodes admin :**
- `adminIndex()` : Liste tous les feedbacks (pagination, avec informations utilisateur)
- `statistics()` : Statistiques des feedbacks
  - Total de feedbacks
  - Note moyenne
  - Nombre de feedbacks avec commentaires
  - Répartition par note
  - Nombre de feedbacks récents (7 derniers jours)
- `adminDestroy()` : Supprime n'importe quel feedback (admin uniquement)

### Exemple d'utilisation

**Soumission d'un feedback :**
```http
POST /api/feedbacks
Authorization: Bearer <token>
Content-Type: application/json

{
    "rating": 5,
    "comment": "Excellente application, très intuitive et motivante !"
}
```

**Réponse :**
```json
{
    "message": "Merci pour votre retour ! Votre avis a été enregistré.",
    "feedback": {
        "id": 1,
        "user_id": 1,
        "rating": 5,
        "comment": "Excellente application, très intuitive et motivante !",
        "created_at": "2025-01-15T10:30:00.000000Z"
    }
}
```

**Statistiques (admin) :**
```http
GET /api/admin/feedbacks/statistics
Authorization: Bearer <admin_token>
```

**Réponse :**
```json
{
    "total": 150,
    "average_rating": 4.5,
    "with_comments": 120,
    "by_rating": [
        {"rating": 5, "count": 80},
        {"rating": 4, "count": 50},
        {"rating": 3, "count": 15},
        {"rating": 2, "count": 3},
        {"rating": 1, "count": 2}
    ],
    "recent_count": 25
}
```

---

## 📊 Résumé des fonctionnalités

| Section | Fonctionnalités principales | Accès | Modèles |
|---------|---------------------------|-------|---------|
| **4.2.5 Nutrition** | Plans nutritionnels, analyse de repas, génération hebdomadaire, dashboard | Premium | NutritionPlan, MealAnalysis |
| **4.2.6 Coaching** | Sessions, objectifs, plans d'entraînement | Premium | CoachingSession, CoachingGoal, WorkoutPlan |
| **4.2.7 Notifications** | Notifications personnelles/globales, préférences, badge | Tous | Notification, UserNotificationPreference |
| **4.2.8 Dashboard** | Statistiques, objectifs, classement, activités, défis | Tous (certaines fonctions réservées aux abonnés) | - |
| **4.2.9 Feedback** | Soumission d'avis, statistiques | Tous (admin pour stats) | AppFeedback |

---

**Date de création :** 2025-01-XX
**Version :** 1.0
**Basé sur :** Code source réel de l'application Moovly

