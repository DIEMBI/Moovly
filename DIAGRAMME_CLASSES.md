# Diagramme de Classes - Moovly Fitness

## Diagramme UML avec Multiplicités

```mermaid
classDiagram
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
        +isAdmin() bool
        +getActiveSubscription() UserSubscription
        +hasActiveSubscription() bool
        +hasPremiumSubscription() bool
        +hasBasicSubscription() bool
        +isFreeUser() bool
        +canAccessExclusiveVideos() bool
        +canAccessPersonalizedCoaching() bool
        +canAccessAdvancedNutrition() bool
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
        +int user_id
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
        +getAverageRatingAttribute() float
        +getRatingsCountAttribute() int
        +hasUserRating(int) bool
        +getUserRating(int) VideoRating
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

    %% Relations User
    User "1" --> "0..*" UserSubscription : subscriptions
    User "1" --> "0..1" UserNotificationPreference : notificationPreferences
    User "1" --> "0..*" Notification : notifications
    User "1" --> "0..*" CoachingSession : coachingSessions
    User "1" --> "0..*" CoachingGoal : coachingGoals
    User "1" --> "0..*" WorkoutPlan : workoutPlans
    User "1" --> "0..*" NutritionPlan : nutritionPlans
    User "1" --> "0..*" MealAnalysis : mealAnalyses
    User "1" --> "0..*" UserVideoView : videoViews
    User "1" --> "0..*" VideoRating : videoRatings
    User "1" --> "0..*" AppFeedback : appFeedbacks
    User "1" --> "0..1" UserSubscription : activeSubscription

    %% Relations Subscription
    Subscription "1" --> "0..*" UserSubscription : userSubscriptions

    %% Relations UserSubscription
    UserSubscription "N" --> "1" User : user
    UserSubscription "N" --> "1" Subscription : subscription

    %% Relations Video
    Video "1" --> "0..*" VideoRating : ratings
    Video "1" --> "0..*" UserVideoView : views
    Video "*" <--> "*" User : favorites (via UserVideoFavorite)

    %% Relations VideoRating
    VideoRating "N" --> "1" User : user
    VideoRating "N" --> "1" Video : video

    %% Relations UserVideoView
    UserVideoView "N" --> "1" User : user
    UserVideoView "N" --> "1" Video : video

    %% Relations UserVideoFavorite
    UserVideoFavorite "N" --> "1" User : user
    UserVideoFavorite "N" --> "1" Video : video

    %% Relations Exercise
    Exercise "*" <--> "*" User : users (via UserExercise)
    Exercise "1" --> "0..*" UserExercise : userExercises

    %% Relations UserExercise
    UserExercise "N" --> "1" User : user
    UserExercise "N" --> "1" Exercise : exercise

    %% Relations CoachingSession
    CoachingSession "N" --> "1" User : user

    %% Relations CoachingGoal
    CoachingGoal "N" --> "1" User : user

    %% Relations WorkoutPlan
    WorkoutPlan "N" --> "1" User : user

    %% Relations NutritionPlan
    NutritionPlan "N" --> "1" User : user

    %% Relations MealAnalysis
    MealAnalysis "N" --> "1" User : user

    %% Relations AppFeedback
    AppFeedback "N" --> "1" User : user
```

## Légende des Multiplicités

### Multiplicités utilisées :
- **1** : Exactement un (obligatoire)
- **0..1** : Zéro ou un (optionnel)
- **0..*** : Zéro ou plusieurs (optionnel, plusieurs)
- **1..*** : Un ou plusieurs (obligatoire, plusieurs)
- **N** : Plusieurs (dans les relations many-to-many)

## Description des Relations

### Relations One-to-Many (1 → 0..*)

1. **User → UserSubscription** : Un utilisateur peut avoir plusieurs abonnements (historique)
2. **User → Notification** : Un utilisateur peut recevoir plusieurs notifications
3. **User → CoachingSession** : Un utilisateur peut avoir plusieurs sessions de coaching
4. **User → CoachingGoal** : Un utilisateur peut avoir plusieurs objectifs
5. **User → WorkoutPlan** : Un utilisateur peut avoir plusieurs plans d'entraînement
6. **User → NutritionPlan** : Un utilisateur peut avoir plusieurs plans nutritionnels
7. **User → MealAnalysis** : Un utilisateur peut avoir plusieurs analyses de repas
8. **User → UserVideoView** : Un utilisateur peut voir plusieurs vidéos
9. **User → VideoRating** : Un utilisateur peut noter plusieurs vidéos
10. **User → AppFeedback** : Un utilisateur peut donner plusieurs avis
11. **Subscription → UserSubscription** : Un type d'abonnement peut être souscrit par plusieurs utilisateurs
12. **Video → VideoRating** : Une vidéo peut avoir plusieurs notes
13. **Video → UserVideoView** : Une vidéo peut être vue par plusieurs utilisateurs
14. **Exercise → UserExercise** : Un exercice peut être complété par plusieurs utilisateurs

### Relations One-to-One (1 → 0..1)

1. **User → UserNotificationPreference** : Un utilisateur a une seule préférence de notification (ou aucune)
2. **User → UserSubscription (activeSubscription)** : Un utilisateur a au maximum un abonnement actif à la fois

### Relations Many-to-Many (* ↔ *)

1. **User ↔ Exercise** : Un utilisateur peut compléter plusieurs exercices, un exercice peut être complété par plusieurs utilisateurs (via UserExercise)
2. **User ↔ Video** : Un utilisateur peut mettre en favoris plusieurs vidéos, une vidéo peut être en favoris de plusieurs utilisateurs (via UserVideoFavorite)

### Relations Many-to-One (N → 1)

1. **UserSubscription → User** : Plusieurs abonnements appartiennent à un utilisateur
2. **UserSubscription → Subscription** : Plusieurs abonnements utilisateurs référencent un type d'abonnement
3. **VideoRating → User** : Plusieurs notes appartiennent à un utilisateur
4. **VideoRating → Video** : Plusieurs notes appartiennent à une vidéo
5. **UserVideoView → User** : Plusieurs vues appartiennent à un utilisateur
6. **UserVideoView → Video** : Plusieurs vues appartiennent à une vidéo
7. **UserVideoFavorite → User** : Plusieurs favoris appartiennent à un utilisateur
8. **UserVideoFavorite → Video** : Plusieurs favoris appartiennent à une vidéo
9. **UserExercise → User** : Plusieurs complétions d'exercices appartiennent à un utilisateur
10. **UserExercise → Exercise** : Plusieurs complétions appartiennent à un exercice
11. **CoachingSession → User** : Plusieurs sessions appartiennent à un utilisateur
12. **CoachingGoal → User** : Plusieurs objectifs appartiennent à un utilisateur
13. **WorkoutPlan → User** : Plusieurs plans appartiennent à un utilisateur
14. **NutritionPlan → User** : Plusieurs plans nutritionnels appartiennent à un utilisateur
15. **MealAnalysis → User** : Plusieurs analyses appartiennent à un utilisateur
16. **AppFeedback → User** : Plusieurs avis appartiennent à un utilisateur
17. **Notification → User** : Plusieurs notifications appartiennent à un utilisateur (peut être null pour notifications globales)

## Notes Importantes

1. **Notification.user_id** peut être `null` pour les notifications globales (ciblées par type d'abonnement)
2. **UserSubscription** : Un utilisateur peut avoir plusieurs abonnements dans l'historique, mais seulement un actif à la fois
3. **UserExercise** : Table pivot pour la relation many-to-many entre User et Exercise, avec des données supplémentaires (completed_at, duration_minutes, etc.)
4. **UserVideoFavorite** : Table pivot pour la relation many-to-many entre User et Video (favoris)
5. Toutes les relations incluent `onDelete('cascade')` sauf indication contraire dans les migrations

