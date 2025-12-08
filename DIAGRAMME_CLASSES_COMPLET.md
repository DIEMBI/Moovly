# Diagramme de Classes Complet - Moovly Fitness

## Présentation Complète avec Multiplicités, Héritage, Associations, Agrégation et Composition

```mermaid
classDiagram
    %% ==================== INTERFACES ET CLASSES ABSTRAITES ====================
    class Authenticatable {
        <<abstract>>
        +getAuthIdentifierName() string
        +getAuthIdentifier() mixed
        +getAuthPassword() string
        +getRememberToken() string
        +setRememberToken(value) void
        +getRememberTokenName() string
    }

    class Model {
        <<abstract>>
        +fillable : array
        +hidden : array
        +casts : array
        +timestamps : boolean
        +save() bool
        +update(array) bool
        +delete() bool
        +find(id) Model
        +create(array) Model
    }

    class Notifiable {
        <<interface>>
        +notify(Notification) void
        +notifications() HasMany
        +unreadNotifications() HasMany
    }

    %% ==================== CLASSES PRINCIPALES ====================
    class User {
        +int id
        +string name
        +string first_name
        +string last_name
        +string username
        +string email
        +string password
        +string level
        +int points
        +int progress
        +int exercises_completed
        +float performance_score
        +string status
        +string avatar
        +string role
        +date date_of_birth
        +string gender
        +float weight
        +float height
        +string phone
        +string fitness_goal
        +text bio
        +boolean level_manually_set
        +string verification_code
        +datetime verification_code_expires_at
        +datetime email_verified_at
        +datetime created_at
        +datetime updated_at
        +datetime remember_token
        --
        +isAdmin() bool
        +getActiveSubscription() UserSubscription
        +hasActiveSubscription() bool
        +hasPremiumSubscription() bool
        +hasBasicSubscription() bool
        +isFreeUser() bool
        +canAccessExclusiveVideos() bool
        +canAccessPersonalizedCoaching() bool
        +canAccessAdvancedNutrition() bool
        +canWatchVideo() bool
        +canAccessAdvancedExercises() bool
        +canCompleteExerciseLevel(level) bool
        +getTodayVideoViewsCount() int
        +getLevelThresholds() array
        +calculateLevelFromPoints() string
        +getLevelProgressInfo() array
        +updateLevelFromPoints() bool
        +getAvailableFeatures() array
        +hasFeature(feature) bool
    }

    class Subscription {
        +int id
        +string name
        +text description
        +decimal price
        +decimal original_price
        +decimal discount_percent
        +string promotion_name
        +string currency
        +int duration_days
        +int duration_months
        +array features
        +boolean is_active
        +datetime created_at
        +datetime updated_at
    }

    class UserSubscription {
        +int id
        +int user_id
        +int subscription_id
        +date start_date
        +date end_date
        +string status
        +boolean auto_renew
        +datetime created_at
        +datetime updated_at
    }

    class Notification {
        +int id
        +int user_id {nullable}
        +string title
        +text message
        +string type
        +string target_subscription_type
        +boolean is_read
        +datetime read_at
        +datetime created_at
        +datetime updated_at
    }

    class UserNotificationPreference {
        +int id
        +int user_id
        +boolean email_enabled
        +boolean push_enabled
        +boolean workout_reminders
        +boolean community_notifications
        +boolean subscription_expiry
        +datetime created_at
        +datetime updated_at
    }

    class Video {
        +int id
        +string title
        +string instructor
        +string category
        +text youtube_url
        +string thumbnail
        +string status
        +boolean is_exclusive
        +int views
        +int likes
        +datetime created_at
        +datetime updated_at
        --
        +getAverageRatingAttribute() float
        +getRatingsCountAttribute() int
        +hasUserRating(userId) bool
        +getUserRating(userId) VideoRating
    }

    class VideoRating {
        +int id
        +int user_id
        +int video_id
        +int rating
        +text comment
        +datetime created_at
        +datetime updated_at
    }

    class UserVideoView {
        +int id
        +int user_id
        +int video_id
        +datetime viewed_at
        +datetime created_at
        +datetime updated_at
    }

    class UserVideoFavorite {
        +int id
        +int user_id
        +int video_id
        +datetime created_at
        +datetime updated_at
    }

    class Exercise {
        +int id
        +string title
        +text description
        +string level
        +string category
        +string location
        +string youtube_url
        +int points_reward
        +datetime created_at
        +datetime updated_at
    }

    class UserExercise {
        +int id
        +int user_id
        +int exercise_id
        +date completed_at
        +int duration_minutes
        +int calories_burned
        +int points_earned
        +datetime created_at
        +datetime updated_at
    }

    class CoachingSession {
        +int id
        +int user_id
        +string title
        +text description
        +string type
        +string status
        +datetime scheduled_at
        +datetime completed_at
        +text notes
        +array goals
        +array progress
        +int duration_minutes
        +datetime created_at
        +datetime updated_at
    }

    class CoachingGoal {
        +int id
        +int user_id
        +string title
        +text description
        +string category
        +float target
        +float current
        +string unit
        +date deadline
        +string status
        +datetime created_at
        +datetime updated_at
        --
        +getProgressPercentageAttribute() float
        +isCompleted() bool
    }

    class WorkoutPlan {
        +int id
        +int user_id
        +string title
        +text description
        +int current_week
        +int total_weeks
        +string status
        +date start_date
        +date end_date
        +array weekly_schedule
        +array exercises
        +array progress
        +text notes
        +datetime created_at
        +datetime updated_at
        --
        +getProgressPercentageAttribute() float
    }

    class NutritionPlan {
        +int id
        +int user_id
        +string title
        +text description
        +string type
        +string status
        +int target_calories
        +int target_protein
        +int target_carbs
        +int target_fats
        +array meals
        +array daily_meals
        +date start_date
        +date end_date
        +int duration_weeks
        +array progress
        +text notes
        +datetime created_at
        +datetime updated_at
    }

    class MealAnalysis {
        +int id
        +int user_id
        +string title
        +array ingredients
        +array nutrition
        +array insights
        +text notes
        +datetime created_at
        +datetime updated_at
    }

    class AppFeedback {
        +int id
        +int user_id
        +int rating
        +text comment
        +datetime created_at
        +datetime updated_at
    }

    %% ==================== HÉRITAGE ET GÉNÉRALISATION ====================
    Authenticatable <|-- User : extends
    Model <|-- Subscription : extends
    Model <|-- UserSubscription : extends
    Model <|-- Notification : extends
    Model <|-- UserNotificationPreference : extends
    Model <|-- Video : extends
    Model <|-- VideoRating : extends
    Model <|-- UserVideoView : extends
    Model <|-- UserVideoFavorite : extends
    Model <|-- Exercise : extends
    Model <|-- UserExercise : extends
    Model <|-- CoachingSession : extends
    Model <|-- CoachingGoal : extends
    Model <|-- WorkoutPlan : extends
    Model <|-- NutritionPlan : extends
    Model <|-- MealAnalysis : extends
    Model <|-- AppFeedback : extends
    Notifiable <|.. User : implements

    %% ==================== ASSOCIATIONS SIMPLES (One-to-Many) ====================
    User "1" --> "0..*" UserSubscription : subscriptions
    User "1" --> "0..*" Notification : notifications
    User "1" --> "0..*" CoachingSession : coachingSessions
    User "1" --> "0..*" CoachingGoal : coachingGoals
    User "1" --> "0..*" WorkoutPlan : workoutPlans
    User "1" --> "0..*" NutritionPlan : nutritionPlans
    User "1" --> "0..*" MealAnalysis : mealAnalyses
    User "1" --> "0..*" UserVideoView : videoViews
    User "1" --> "0..*" VideoRating : videoRatings
    User "1" --> "0..*" AppFeedback : appFeedbacks
    Subscription "1" --> "0..*" UserSubscription : userSubscriptions
    Video "1" --> "0..*" VideoRating : ratings
    Video "1" --> "0..*" UserVideoView : views
    Exercise "1" --> "0..*" UserExercise : userExercises

    %% ==================== ASSOCIATIONS ONE-TO-ONE ====================
    User "1" --> "0..1" UserNotificationPreference : notificationPreferences
    User "1" --> "0..1" UserSubscription : activeSubscription

    %% ==================== ASSOCIATIONS MANY-TO-ONE (Inverse) ====================
    UserSubscription "N" --> "1" User : user
    UserSubscription "N" --> "1" Subscription : subscription
    Notification "N" --> "0..1" User : user {nullable}
    UserNotificationPreference "N" --> "1" User : user
    CoachingSession "N" --> "1" User : user
    CoachingGoal "N" --> "1" User : user
    WorkoutPlan "N" --> "1" User : user
    NutritionPlan "N" --> "1" User : user
    MealAnalysis "N" --> "1" User : user
    UserVideoView "N" --> "1" User : user
    UserVideoView "N" --> "1" Video : video
    VideoRating "N" --> "1" User : user
    VideoRating "N" --> "1" Video : video
    UserExercise "N" --> "1" User : user
    UserExercise "N" --> "1" Exercise : exercise
    AppFeedback "N" --> "1" User : user

    %% ==================== ASSOCIATIONS MANY-TO-MANY (via Tables Pivots) ====================
    User "1" --> "0..*" UserVideoFavorite : favorites
    Video "1" --> "0..*" UserVideoFavorite : favorites
    UserVideoFavorite "N" --> "1" User : user
    UserVideoFavorite "N" --> "1" Video : video

    User "1" --> "0..*" UserExercise : userExercises
    Exercise "1" --> "0..*" UserExercise : userExercises
    UserExercise "N" --> "1" User : user
    UserExercise "N" --> "1" Exercise : exercise

    %% ==================== COMPOSITION (WorkoutPlan contient weekly_schedule) ====================
    WorkoutPlan *-- "weekly_schedule" : composition
    WorkoutPlan *-- "exercises" : composition
    WorkoutPlan *-- "progress" : composition

    %% ==================== COMPOSITION (NutritionPlan contient meals) ====================
    NutritionPlan *-- "meals" : composition
    NutritionPlan *-- "daily_meals" : composition
    NutritionPlan *-- "progress" : composition

    %% ==================== COMPOSITION (MealAnalysis contient ingredients) ====================
    MealAnalysis *-- "ingredients" : composition
    MealAnalysis *-- "nutrition" : composition
    MealAnalysis *-- "insights" : composition

    %% ==================== COMPOSITION (CoachingSession contient goals) ====================
    CoachingSession *-- "goals" : composition
    CoachingSession *-- "progress" : composition

    %% ==================== AGRÉGATION (UserSubscription fait partie de User) ====================
    User o-- "0..*" UserSubscription : aggregation {historique}
```

## Légende des Relations

### Types de Relations

#### 1. Héritage / Généralisation (`<|--`)
- **User extends Authenticatable** : User hérite de Authenticatable (Laravel)
- **Toutes les classes extends Model** : Toutes les classes de modèle héritent de Model (Laravel Eloquent)
- **User implements Notifiable** : User implémente l'interface Notifiable (Laravel)

#### 2. Associations Simples (`-->`)
- **One-to-Many** : Une instance d'une classe peut être associée à plusieurs instances d'une autre classe
- **Many-to-One** : Plusieurs instances d'une classe sont associées à une instance d'une autre classe

#### 3. Associations Many-to-Many (`<-->`)
- **Via tables pivots** : User ↔ Exercise (via UserExercise), User ↔ Video (via UserVideoFavorite)

#### 4. Composition (`*--`)
- **Relation forte** : L'objet composé possède et contrôle le cycle de vie de ses composants
- **Exemples** :
  - WorkoutPlan *-- weekly_schedule (array)
  - WorkoutPlan *-- exercises (array)
  - WorkoutPlan *-- progress (array)
  - NutritionPlan *-- meals (array)
  - NutritionPlan *-- daily_meals (array)
  - MealAnalysis *-- ingredients (array)
  - MealAnalysis *-- nutrition (array)
  - CoachingSession *-- goals (array)

#### 5. Agrégation (`o--`)
- **Relation faible** : L'objet agrégé peut exister indépendamment
- **Exemple** : User o-- UserSubscription (l'historique des abonnements peut être conservé même si l'utilisateur est supprimé)

## Multiplicités Détaillées

### Multiplicités Utilisées

| Notation | Signification | Exemple |
|----------|---------------|---------|
| **1** | Exactement un (obligatoire) | User → UserNotificationPreference (1) |
| **0..1** | Zéro ou un (optionnel) | User → activeSubscription (0..1) |
| **0..*** | Zéro ou plusieurs | User → UserSubscription (0..*) |
| **1..*** | Un ou plusieurs (obligatoire) | Subscription → UserSubscription (1..*) |
| **N** | Plusieurs (dans relations many-to-many) | UserSubscription → User (N) |
| **nullable** | Peut être null | Notification.user_id (nullable) |

### Détail des Multiplicités par Relation

#### Relations User (Classe Centrale)

| Relation | Multiplicité | Type | Description |
|----------|--------------|------|-------------|
| User → UserSubscription | 1 → 0..* | Association | Historique des abonnements |
| User → UserSubscription (active) | 1 → 0..1 | Association | Abonnement actif uniquement |
| User → UserNotificationPreference | 1 → 0..1 | Association | Préférences de notification |
| User → Notification | 1 → 0..* | Association | Notifications reçues |
| User → CoachingSession | 1 → 0..* | Association | Sessions de coaching |
| User → CoachingGoal | 1 → 0..* | Association | Objectifs de coaching |
| User → WorkoutPlan | 1 → 0..* | Association | Plans d'entraînement |
| User → NutritionPlan | 1 → 0..* | Association | Plans nutritionnels |
| User → MealAnalysis | 1 → 0..* | Association | Analyses de repas |
| User → UserVideoView | 1 → 0..* | Association | Historique des vues |
| User → VideoRating | 1 → 0..* | Association | Notes données |
| User → AppFeedback | 1 → 0..* | Association | Avis donnés |
| User ↔ Exercise | * ↔ * | Association (via UserExercise) | Exercices complétés |
| User ↔ Video | * ↔ * | Association (via UserVideoFavorite) | Vidéos favorites |

#### Relations Autres Classes

| Relation | Multiplicité | Type | Description |
|----------|--------------|------|-------------|
| Subscription → UserSubscription | 1 → 0..* | Association | Abonnements souscrits |
| Video → VideoRating | 1 → 0..* | Association | Notes reçues |
| Video → UserVideoView | 1 → 0..* | Association | Vues enregistrées |
| Exercise → UserExercise | 1 → 0..* | Association | Complétions par utilisateurs |

## Attributs et Opérations

### Classe User (Principale)

#### Attributs Principaux
- **Identification** : id, name, first_name, last_name, username, email, password
- **Profil** : date_of_birth, gender, weight, height, phone, fitness_goal, bio, avatar
- **Progression** : level, points, progress, exercises_completed, performance_score
- **Système** : role, status, level_manually_set
- **Vérification** : verification_code, verification_code_expires_at, email_verified_at
- **Timestamps** : created_at, updated_at, remember_token

#### Opérations Principales
- **Vérifications** : isAdmin(), hasActiveSubscription(), hasPremiumSubscription(), hasBasicSubscription(), isFreeUser()
- **Accès** : canAccessExclusiveVideos(), canAccessPersonalizedCoaching(), canAccessAdvancedNutrition(), canWatchVideo(), canAccessAdvancedExercises()
- **Niveaux** : calculateLevelFromPoints(), getLevelProgressInfo(), updateLevelFromPoints(), getLevelThresholds()
- **Fonctionnalités** : getAvailableFeatures(), hasFeature(feature)
- **Vidéos** : getTodayVideoViewsCount(), canCompleteExerciseLevel(level)

### Classe Video

#### Attributs
- **Informations** : id, title, instructor, category, youtube_url, thumbnail
- **Statut** : status, is_exclusive
- **Statistiques** : views, likes
- **Timestamps** : created_at, updated_at

#### Opérations
- **Ratings** : getAverageRatingAttribute(), getRatingsCountAttribute(), hasUserRating(userId), getUserRating(userId)

### Classe WorkoutPlan

#### Attributs
- **Informations** : id, user_id, title, description
- **Progression** : current_week, total_weeks, status, start_date, end_date
- **Données structurées** : weekly_schedule (array), exercises (array), progress (array)
- **Notes** : notes
- **Timestamps** : created_at, updated_at

#### Opérations
- **Progression** : getProgressPercentageAttribute()

### Classe CoachingGoal

#### Attributs
- **Informations** : id, user_id, title, description, category
- **Objectifs** : target, current, unit, deadline, status
- **Timestamps** : created_at, updated_at

#### Opérations
- **Progression** : getProgressPercentageAttribute(), isCompleted()

## Interfaces et Classes Abstraites

### Interfaces
- **Notifiable** : Interface Laravel pour les notifications
  - Méthodes : notify(Notification), notifications(), unreadNotifications()

### Classes Abstraites
- **Authenticatable** : Classe abstraite Laravel pour l'authentification
  - User extends Authenticatable
- **Model** : Classe abstraite Laravel Eloquent
  - Toutes les classes de modèle extends Model

## Notes Importantes

1. **Notification.user_id nullable** : Permet les notifications globales ciblées par type d'abonnement
2. **Composition vs Agrégation** :
   - **Composition** : Les arrays (weekly_schedule, exercises, meals, etc.) sont des parties intégrantes des objets
   - **Agrégation** : UserSubscription est une agrégation de User (peut exister indépendamment dans l'historique)
3. **Tables Pivots** : UserExercise et UserVideoFavorite servent de tables pivots pour les relations many-to-many
4. **Cascade Delete** : La plupart des relations ont `onDelete('cascade')` dans les migrations

