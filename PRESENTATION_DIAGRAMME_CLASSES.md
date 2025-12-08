# Présentation Complète du Diagramme de Classes - Moovly Fitness

## Vue d'ensemble

Ce document présente le diagramme de classes complet du système Moovly Fitness, incluant toutes les classes, leurs attributs, opérations, interfaces, héritage, généralisation, spécialisation, associations, agrégation, composition et multiplicités.

---

## 1. Classes, Attributs et Opérations

### 1.1 Classe Centrale : User

#### Attributs
- **Identification** : `id`, `name`, `first_name`, `last_name`, `username`, `email`, `password`
- **Profil** : `date_of_birth`, `gender`, `weight`, `height`, `phone`, `fitness_goal`, `bio`, `avatar`
- **Progression** : `level`, `points`, `progress`, `exercises_completed`, `performance_score`
- **Système** : `role`, `status`, `level_manually_set`
- **Vérification** : `verification_code`, `verification_code_expires_at`, `email_verified_at`
- **Timestamps** : `created_at`, `updated_at`, `remember_token`

#### Opérations Principales
- **Vérifications d'accès** :
  - `isAdmin() : bool` - Vérifie si l'utilisateur est administrateur
  - `hasActiveSubscription() : bool` - Vérifie si l'utilisateur a un abonnement actif
  - `hasPremiumSubscription() : bool` - Vérifie si l'utilisateur a un abonnement Premium
  - `hasBasicSubscription() : bool` - Vérifie si l'utilisateur a un abonnement Basic
  - `isFreeUser() : bool` - Vérifie si l'utilisateur est gratuit
- **Contrôles d'accès** :
  - `canAccessExclusiveVideos() : bool` - Accès aux vidéos exclusives
  - `canAccessPersonalizedCoaching() : bool` - Accès au coaching personnalisé
  - `canAccessAdvancedNutrition() : bool` - Accès à la nutrition avancée
  - `canWatchVideo() : bool` - Peut regarder une vidéo (limite 3/jour pour gratuit)
  - `canAccessAdvancedExercises() : bool` - Accès aux exercices avancés
  - `canCompleteExerciseLevel(level) : bool` - Peut compléter un exercice d'un niveau
- **Gestion des niveaux** :
  - `calculateLevelFromPoints() : string` - Calcule le niveau selon les points
  - `getLevelProgressInfo() : array` - Informations de progression vers le prochain niveau
  - `updateLevelFromPoints() : bool` - Met à jour le niveau automatiquement
  - `getLevelThresholds() : array` - Seuils de points par niveau
- **Fonctionnalités** :
  - `getAvailableFeatures() : array` - Liste des fonctionnalités disponibles
  - `hasFeature(feature) : bool` - Vérifie l'accès à une fonctionnalité
  - `getTodayVideoViewsCount() : int` - Nombre de vues vidéo aujourd'hui
  - `getActiveSubscription() : UserSubscription` - Récupère l'abonnement actif

### 1.2 Classe Video

#### Attributs
- **Informations** : `id`, `title`, `instructor`, `category`, `youtube_url`, `thumbnail`
- **Statut** : `status`, `is_exclusive`
- **Statistiques** : `views`, `likes`
- **Timestamps** : `created_at`, `updated_at`

#### Opérations
- `getAverageRatingAttribute() : float` - Note moyenne de la vidéo
- `getRatingsCountAttribute() : int` - Nombre total d'avis
- `hasUserRating(userId) : bool` - Vérifie si un utilisateur a noté
- `getUserRating(userId) : VideoRating` - Récupère la note d'un utilisateur

### 1.3 Classe WorkoutPlan

#### Attributs
- **Informations** : `id`, `user_id`, `title`, `description`
- **Progression** : `current_week`, `total_weeks`, `status`, `start_date`, `end_date`
- **Données structurées** : `weekly_schedule` (array), `exercises` (array), `progress` (array)
- **Notes** : `notes`
- **Timestamps** : `created_at`, `updated_at`

#### Opérations
- `getProgressPercentageAttribute() : float` - Pourcentage de progression

### 1.4 Classe CoachingGoal

#### Attributs
- **Informations** : `id`, `user_id`, `title`, `description`, `category`
- **Objectifs** : `target`, `current`, `unit`, `deadline`, `status`
- **Timestamps** : `created_at`, `updated_at`

#### Opérations
- `getProgressPercentageAttribute() : float` - Pourcentage de progression
- `isCompleted() : bool` - Vérifie si l'objectif est atteint

---

## 2. Interfaces et Classes Abstraites

### 2.1 Interface Notifiable
- **Méthodes** :
  - `notify(Notification) : void` - Envoie une notification
  - `notifications() : HasMany` - Relation avec les notifications
  - `unreadNotifications() : HasMany` - Notifications non lues
- **Implémentation** : `User implements Notifiable`

### 2.2 Classe Abstraite Authenticatable
- **Méthodes abstraites** :
  - `getAuthIdentifierName() : string`
  - `getAuthIdentifier() : mixed`
  - `getAuthPassword() : string`
  - `getRememberToken() : string`
  - `setRememberToken(value) : void`
  - `getRememberTokenName() : string`
- **Héritage** : `User extends Authenticatable`

### 2.3 Classe Abstraite Model
- **Attributs protégés** :
  - `fillable : array` - Attributs assignables en masse
  - `hidden : array` - Attributs cachés lors de la sérialisation
  - `casts : array` - Conversions de types
  - `timestamps : boolean` - Active/désactive les timestamps
- **Méthodes** :
  - `save() : bool` - Sauvegarde le modèle
  - `update(array) : bool` - Met à jour le modèle
  - `delete() : bool` - Supprime le modèle
  - `find(id) : Model` - Trouve un modèle par ID
  - `create(array) : Model` - Crée un nouveau modèle
- **Héritage** : Toutes les classes de modèle `extends Model`

---

## 3. Héritage, Généralisation et Spécialisation

### 3.1 Hiérarchie d'Héritage

```
Authenticatable (classe abstraite Laravel)
    └── User (spécialisation)

Model (classe abstraite Eloquent)
    ├── Subscription
    ├── UserSubscription
    ├── Notification
    ├── UserNotificationPreference
    ├── Video
    ├── VideoRating
    ├── UserVideoView
    ├── UserVideoFavorite
    ├── Exercise
    ├── UserExercise
    ├── CoachingSession
    ├── CoachingGoal
    ├── WorkoutPlan
    ├── NutritionPlan
    ├── MealAnalysis
    └── AppFeedback
```

### 3.2 Implémentation d'Interfaces

```
Notifiable (interface)
    └── User (implémente)
```

### 3.3 Spécialisation

- **User** est une spécialisation de **Authenticatable** pour l'authentification Laravel
- Toutes les classes de modèle sont des spécialisations de **Model** pour la persistance Eloquent

---

## 4. Associations

### 4.1 Associations One-to-Many (1 → 0..*)

| Relation | Multiplicité | Description |
|----------|--------------|-------------|
| User → UserSubscription | 1 → 0..* | Un utilisateur peut avoir plusieurs abonnements (historique) |
| User → Notification | 1 → 0..* | Un utilisateur peut recevoir plusieurs notifications |
| User → CoachingSession | 1 → 0..* | Un utilisateur peut avoir plusieurs sessions de coaching |
| User → CoachingGoal | 1 → 0..* | Un utilisateur peut avoir plusieurs objectifs |
| User → WorkoutPlan | 1 → 0..* | Un utilisateur peut avoir plusieurs plans d'entraînement |
| User → NutritionPlan | 1 → 0..* | Un utilisateur peut avoir plusieurs plans nutritionnels |
| User → MealAnalysis | 1 → 0..* | Un utilisateur peut avoir plusieurs analyses de repas |
| User → UserVideoView | 1 → 0..* | Un utilisateur peut voir plusieurs vidéos |
| User → VideoRating | 1 → 0..* | Un utilisateur peut noter plusieurs vidéos |
| User → AppFeedback | 1 → 0..* | Un utilisateur peut donner plusieurs avis |
| Subscription → UserSubscription | 1 → 0..* | Un type d'abonnement peut être souscrit par plusieurs utilisateurs |
| Video → VideoRating | 1 → 0..* | Une vidéo peut avoir plusieurs notes |
| Video → UserVideoView | 1 → 0..* | Une vidéo peut être vue par plusieurs utilisateurs |
| Exercise → UserExercise | 1 → 0..* | Un exercice peut être complété par plusieurs utilisateurs |

### 4.2 Associations One-to-One (1 → 0..1)

| Relation | Multiplicité | Description |
|----------|--------------|-------------|
| User → UserNotificationPreference | 1 → 0..1 | Un utilisateur a une seule préférence de notification (ou aucune) |
| User → UserSubscription (activeSubscription) | 1 → 0..1 | Un utilisateur a au maximum un abonnement actif à la fois |

### 4.3 Associations Many-to-Many (* ↔ *)

| Relation | Table Pivot | Multiplicité | Description |
|----------|-------------|--------------|-------------|
| User ↔ Exercise | UserExercise | * ↔ * | Un utilisateur peut compléter plusieurs exercices, un exercice peut être complété par plusieurs utilisateurs |
| User ↔ Video | UserVideoFavorite | * ↔ * | Un utilisateur peut mettre en favoris plusieurs vidéos, une vidéo peut être en favoris de plusieurs utilisateurs |

**Tables Pivots** :
- **UserExercise** : Contient `completed_at`, `duration_minutes`, `calories_burned`, `points_earned`
- **UserVideoFavorite** : Simple table de liaison pour les favoris

### 4.4 Associations Many-to-One (N → 1)

Toutes les classes dépendantes pointent vers User avec la multiplicité N → 1 :
- UserSubscription → User
- Notification → User (nullable pour notifications globales)
- UserNotificationPreference → User
- CoachingSession → User
- CoachingGoal → User
- WorkoutPlan → User
- NutritionPlan → User
- MealAnalysis → User
- UserVideoView → User
- VideoRating → User
- UserExercise → User
- AppFeedback → User

---

## 5. Agrégation

### 5.1 Définition
L'agrégation est une relation faible où l'objet agrégé peut exister indépendamment de l'objet agrégateur.

### 5.2 Relations d'Agrégation

| Relation | Multiplicité | Description |
|----------|--------------|-------------|
| User o-- UserSubscription | 1 o-- 0..* | L'historique des abonnements peut être conservé même si l'utilisateur est supprimé (archivage) |

**Justification** : Les abonnements peuvent être archivés pour des raisons légales ou de traçabilité, même si l'utilisateur est supprimé.

---

## 6. Composition

### 6.1 Définition
La composition est une relation forte où l'objet composé possède et contrôle le cycle de vie de ses composants. Si l'objet composé est supprimé, ses composants sont également supprimés.

### 6.2 Relations de Composition

| Relation | Multiplicité | Description |
|----------|--------------|-------------|
| WorkoutPlan *-- weekly_schedule | 1 *-- 1 | Le planning hebdomadaire est une partie intégrante du plan d'entraînement |
| WorkoutPlan *-- exercises | 1 *-- 1 | Les exercices sont une partie intégrante du plan d'entraînement |
| WorkoutPlan *-- progress | 1 *-- 1 | La progression est une partie intégrante du plan d'entraînement |
| NutritionPlan *-- meals | 1 *-- 1 | Les repas sont une partie intégrante du plan nutritionnel |
| NutritionPlan *-- daily_meals | 1 *-- 1 | Les repas quotidiens sont une partie intégrante du plan nutritionnel |
| NutritionPlan *-- progress | 1 *-- 1 | La progression est une partie intégrante du plan nutritionnel |
| MealAnalysis *-- ingredients | 1 *-- 1 | Les ingrédients sont une partie intégrante de l'analyse |
| MealAnalysis *-- nutrition | 1 *-- 1 | Les données nutritionnelles sont une partie intégrante de l'analyse |
| MealAnalysis *-- insights | 1 *-- 1 | Les insights sont une partie intégrante de l'analyse |
| CoachingSession *-- goals | 1 *-- 1 | Les objectifs sont une partie intégrante de la session |
| CoachingSession *-- progress | 1 *-- 1 | La progression est une partie intégrante de la session |

**Justification** : Ces arrays sont stockés directement dans les colonnes JSON des tables. Ils n'existent pas en tant qu'entités séparées et sont supprimés avec l'objet parent.

---

## 7. Multiplicités Détaillées

### 7.1 Notation des Multiplicités

| Notation | Signification | Exemple |
|----------|---------------|---------|
| **1** | Exactement un (obligatoire) | User → UserNotificationPreference (1) |
| **0..1** | Zéro ou un (optionnel) | User → activeSubscription (0..1) |
| **0..*** | Zéro ou plusieurs | User → UserSubscription (0..*) |
| **1..*** | Un ou plusieurs (obligatoire) | Subscription → UserSubscription (1..*) |
| **N** | Plusieurs (dans relations many-to-many) | UserSubscription → User (N) |
| **nullable** | Peut être null | Notification.user_id (nullable) |

### 7.2 Cas Particuliers

#### Notification.user_id (nullable)
- **Multiplicité** : N → 0..1
- **Raison** : Les notifications peuvent être globales (user_id = null) et ciblées par type d'abonnement
- **Comportement** : Si `user_id` est null, la notification est visible par tous les utilisateurs du type d'abonnement spécifié dans `target_subscription_type`

#### UserSubscription (Abonnement actif)
- **Relation** : User → UserSubscription (activeSubscription)
- **Multiplicité** : 1 → 0..1
- **Raison** : Un utilisateur peut avoir plusieurs abonnements dans l'historique, mais seulement un actif à la fois
- **Filtre** : `status = 'Actif'` et `end_date >= now()`

---

## 8. Statistiques du Modèle

- **Total de classes** : 17 classes métier + 3 classes abstraites/interfaces = 20 classes
- **Relations One-to-Many** : 14
- **Relations One-to-One** : 2
- **Relations Many-to-Many** : 2 (via tables pivots)
- **Relations Many-to-One** : 17
- **Relations de Composition** : 10
- **Relations d'Agrégation** : 1
- **Classe centrale** : User (relations avec toutes les autres classes)
- **Héritage** : 16 classes héritent de Model, 1 classe hérite de Authenticatable
- **Implémentation d'interfaces** : 1 classe implémente Notifiable

---

## 9. Diagrammes Disponibles

1. **DIAGRAMME_CLASSES_COMPLET.md** : Diagramme Mermaid complet avec tous les éléments UML
2. **DIAGRAMME_CLASSES_COMPLET_PLANTUML.puml** : Diagramme PlantUML complet avec notes et couleurs
3. **DIAGRAMME_CLASSES.md** : Version simplifiée en Mermaid
4. **DIAGRAMME_CLASSES_PLANTUML.puml** : Version simplifiée en PlantUML
5. **RESUME_RELATIONS.md** : Résumé des relations par type

---

## 10. Notes Importantes

1. **Cascade Delete** : La plupart des relations ont `onDelete('cascade')` dans les migrations Laravel
2. **Timestamps** : Toutes les classes ont `created_at` et `updated_at` (sauf si `timestamps = false`)
3. **Soft Deletes** : Aucune classe n'utilise actuellement les soft deletes
4. **Polymorphism** : Aucune relation polymorphe n'est utilisée dans ce modèle
5. **JSON Columns** : Les arrays (weekly_schedule, exercises, meals, etc.) sont stockés dans des colonnes JSON

---

## Conclusion

Ce diagramme de classes représente l'architecture complète du système Moovly Fitness avec :
- ✅ Toutes les classes avec leurs attributs et opérations
- ✅ Les interfaces et classes abstraites
- ✅ L'héritage et la généralisation
- ✅ Les associations avec multiplicités
- ✅ L'agrégation et la composition
- ✅ Une documentation complète

Le diagramme peut être visualisé dans des outils compatibles Mermaid (GitHub, GitLab) ou PlantUML (Visual Studio Code, IntelliJ IDEA, etc.).

