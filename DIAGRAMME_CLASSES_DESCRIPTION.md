# Diagramme de Classes - Moovly
## Description des Classes et Relations

## Vue d'ensemble

Ce diagramme de classes représente la structure des modèles Eloquent de l'application Moovly, basée sur Laravel. Il montre les entités principales, leurs attributs, leurs méthodes et leurs relations.

---

## Package 1 : Modèles Utilisateur

### Classe User

**Description** : Modèle principal représentant tous les types d'utilisateurs (Gratuit, Basic, Premium, Admin).

**Attributs principaux** :
- Informations personnelles : `name`, `first_name`, `last_name`, `username`, `email`
- Authentification : `password`, `verification_code`, `email_verified_at`
- Progression : `level`, `points`, `progress`, `exercises_completed`, `performance_score`
- Profil : `avatar`, `date_of_birth`, `gender`, `weight`, `height`, `fitness_goal`, `bio`
- Statut : `status`, `role`, `level_manually_set`

**Méthodes principales** :
- `isAdmin()` : Vérifie si l'utilisateur est administrateur
- `hasActiveSubscription()` : Vérifie si l'utilisateur a un abonnement actif
- `hasPremiumSubscription()` : Vérifie si l'utilisateur a un abonnement Premium
- `isFreeUser()` : Vérifie si l'utilisateur est sur le plan gratuit
- `canWatchVideo()` : Vérifie si l'utilisateur peut voir une vidéo (limite 3/jour pour gratuit)
- `canCompleteExerciseLevel()` : Vérifie si l'utilisateur peut compléter un exercice d'un niveau donné
- `canAccessPersonalizedCoaching()` : Vérifie l'accès au coaching (Premium uniquement)
- `canAccessAdvancedNutrition()` : Vérifie l'accès à la nutrition (Premium uniquement)
- `calculateLevelFromPoints()` : Calcule le niveau selon les points
- `getLevelProgressInfo()` : Obtient les informations de progression

**Relations** :
- `hasMany` UserSubscription
- `hasMany` UserVideoView
- `hasMany` UserVideoFavorite
- `hasMany` UserExercise
- `hasMany` VideoRating
- `hasMany` Notification
- `hasMany` AppFeedback
- `hasMany` CoachingSession
- `hasMany` CoachingGoal
- `hasMany` WorkoutPlan
- `hasMany` NutritionPlan
- `hasMany` MealAnalysis
- `belongsToMany` Exercise
- `hasOne` UserNotificationPreference

### Classe UserSubscription

**Description** : Représente l'abonnement actif d'un utilisateur.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `subscription_id` : ID de l'abonnement
- `start_date` : Date de début
- `end_date` : Date de fin
- `status` : Statut (Actif, Expiré, Annulé)
- `payment_method` : Méthode de paiement

**Relations** :
- `belongsTo` User
- `belongsTo` Subscription

### Classe UserNotificationPreference

**Description** : Préférences de notifications d'un utilisateur.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `email_notifications` : Notifications par email
- `push_notifications` : Notifications push
- `sms_notifications` : Notifications SMS
- `notification_types` : Types de notifications (JSON)

**Relations** :
- `belongsTo` User

### Classe UserVideoView

**Description** : Enregistre les vues de vidéos par les utilisateurs.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `video_id` : ID de la vidéo
- `viewed_at` : Date de visualisation

**Relations** :
- `belongsTo` User
- `belongsTo` Video

### Classe UserVideoFavorite

**Description** : Favoris vidéos des utilisateurs.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `video_id` : ID de la vidéo
- `created_at` : Date d'ajout

**Relations** :
- `belongsTo` User
- `belongsTo` Video

### Classe UserExercise

**Description** : Exercices complétés par les utilisateurs.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `exercise_id` : ID de l'exercice
- `completed_at` : Date de complétion
- `duration_minutes` : Durée en minutes
- `calories_burned` : Calories brûlées
- `points_earned` : Points gagnés

**Relations** :
- `belongsTo` User
- `belongsTo` Exercise

---

## Package 2 : Modèles Contenu

### Classe Video

**Description** : Représente une vidéo d'entraînement.

**Attributs** :
- `title` : Titre de la vidéo
- `instructor` : Nom de l'instructeur
- `category` : Catégorie
- `youtube_url` : URL YouTube
- `thumbnail` : Image miniature
- `status` : Statut (Publié, Brouillon)
- `is_exclusive` : Vidéo exclusive Premium
- `views` : Nombre de vues
- `likes` : Nombre de likes

**Méthodes** :
- `getAverageRatingAttribute()` : Note moyenne
- `getRatingsCountAttribute()` : Nombre d'avis
- `hasUserRating()` : Vérifie si un utilisateur a noté
- `getUserRating()` : Obtient la note d'un utilisateur

**Relations** :
- `hasMany` VideoRating
- `hasMany` UserVideoView
- `hasMany` UserVideoFavorite

### Classe VideoRating

**Description** : Notes et avis sur les vidéos.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `video_id` : ID de la vidéo
- `rating` : Note (1-5)
- `comment` : Commentaire
- `created_at` : Date de notation

**Relations** :
- `belongsTo` User
- `belongsTo` Video

### Classe Exercise

**Description** : Exercice d'entraînement.

**Attributs** :
- `title` : Titre
- `description` : Description
- `category` : Catégorie
- `level` : Niveau (beginner, intermediate, advanced, elite, legend)
- `duration_minutes` : Durée en minutes
- `calories_burned` : Calories brûlées
- `points_reward` : Points de récompense
- `instructions` : Instructions détaillées
- `video_url` : URL vidéo
- `image_url` : URL image
- `status` : Statut

**Relations** :
- `belongsToMany` User (via UserExercise)

---

## Package 3 : Modèles Abonnement

### Classe Subscription

**Description** : Plan d'abonnement disponible.

**Attributs** :
- `name` : Nom (Gratuit, Basic, Premium)
- `description` : Description
- `price` : Prix
- `duration_days` : Durée en jours
- `features` : Fonctionnalités (JSON)
- `status` : Statut

**Méthodes** :
- `isActive()` : Vérifie si l'abonnement est actif

**Relations** :
- `hasMany` UserSubscription

---

## Package 4 : Modèles Coaching

### Classe CoachingSession

**Description** : Session de coaching personnalisé (Premium uniquement).

**Attributs** :
- `user_id` : ID de l'utilisateur
- `title` : Titre de la session
- `description` : Description
- `type` : Type de session
- `status` : Statut (scheduled, in_progress, completed, cancelled)
- `scheduled_at` : Date planifiée
- `completed_at` : Date de complétion
- `notes` : Notes
- `goals` : Objectifs (JSON)
- `progress` : Progression (JSON)
- `duration_minutes` : Durée en minutes

**Méthodes (Scopes)** :
- `scopeScheduled()` : Sessions planifiées
- `scopeInProgress()` : Sessions en cours
- `scopeCompleted()` : Sessions complétées
- `scopeUpcoming()` : Sessions à venir

**Relations** :
- `belongsTo` User

### Classe CoachingGoal

**Description** : Objectif de coaching.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `title` : Titre
- `description` : Description
- `category` : Catégorie
- `target_date` : Date cible
- `status` : Statut
- `progress` : Progression (%)

**Relations** :
- `belongsTo` User

### Classe WorkoutPlan

**Description** : Plan d'entraînement personnalisé.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `name` : Nom du plan
- `description` : Description
- `exercises` : Liste d'exercices (JSON)
- `schedule` : Planning (JSON)
- `status` : Statut
- `start_date` : Date de début
- `end_date` : Date de fin

**Relations** :
- `belongsTo` User

---

## Package 5 : Modèles Nutrition

### Classe NutritionPlan

**Description** : Plan nutritionnel personnalisé (Premium uniquement).

**Attributs** :
- `user_id` : ID de l'utilisateur
- `name` : Nom du plan
- `description` : Description
- `meals` : Repas (JSON)
- `daily_calories` : Calories quotidiennes
- `macros` : Macros (JSON)
- `start_date` : Date de début
- `end_date` : Date de fin

**Relations** :
- `belongsTo` User

### Classe MealAnalysis

**Description** : Analyse nutritionnelle d'un repas via API Edamam (Premium uniquement).

**Attributs** :
- `user_id` : ID de l'utilisateur
- `meal_name` : Nom du repas
- `ingredients` : Ingrédients (JSON)
- `calories` : Calories
- `protein` : Protéines (g)
- `carbs` : Glucides (g)
- `fat` : Lipides (g)
- `fiber` : Fibres (g)
- `analyzed_at` : Date d'analyse

**Relations** :
- `belongsTo` User

---

## Package 6 : Modèles Notification

### Classe Notification

**Description** : Notification envoyée à un utilisateur.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `type` : Type de notification
- `title` : Titre
- `message` : Message
- `data` : Données supplémentaires (JSON)
- `read_at` : Date de lecture
- `created_at` : Date de création

**Méthodes** :
- `markAsRead()` : Marquer comme lu
- `isRead()` : Vérifier si lu

**Relations** :
- `belongsTo` User

### Classe AppFeedback

**Description** : Avis et feedbacks des utilisateurs sur l'application.

**Attributs** :
- `user_id` : ID de l'utilisateur
- `rating` : Note (1-5)
- `comment` : Commentaire
- `category` : Catégorie
- `status` : Statut
- `created_at` : Date de création

**Relations** :
- `belongsTo` User

---

## Relations principales

### Relations User (1 → *)
- User → UserSubscription
- User → UserVideoView
- User → UserVideoFavorite
- User → UserExercise
- User → VideoRating
- User → Notification
- User → AppFeedback
- User → CoachingSession
- User → CoachingGoal
- User → WorkoutPlan
- User → NutritionPlan
- User → MealAnalysis

### Relations User (1 → 1)
- User → UserNotificationPreference

### Relations User (Many → Many)
- User ↔ Exercise (via UserExercise)

### Relations Subscription
- UserSubscription → User (belongsTo)
- UserSubscription → Subscription (belongsTo)

### Relations Video
- Video → VideoRating (hasMany)
- Video → UserVideoView (hasMany)
- Video → UserVideoFavorite (hasMany)

### Relations Exercise
- Exercise ↔ User (belongsToMany via UserExercise)

---

## Points clés du diagramme

1. **Centralité de User** : La classe User est au centre de toutes les relations
2. **Relations Many-to-Many** : User ↔ Exercise via la table pivot UserExercise
3. **Relations One-to-Many** : La plupart des relations sont 1 → *
4. **Modèles Premium** : CoachingSession, NutritionPlan, MealAnalysis sont réservés aux Premium
5. **JSON pour données complexes** : Utilisation de JSON pour goals, progress, features, etc.
6. **Scopes Eloquent** : Utilisation de scopes pour filtrer les données

---

## Technologies utilisées

- **ORM** : Eloquent (Laravel)
- **Base de données** : SQLite/MySQL
- **Relations** : hasMany, belongsTo, belongsToMany, hasOne
- **Types de données** : JSON pour structures complexes
- **Timestamps** : created_at, updated_at automatiques

