# Localisation de la Structure Backend - Moovly

## 📍 Emplacement des Fichiers dans le Projet

Toutes les informations mentionnées dans votre document se trouvent dans le dossier **`moovly-backend/`** à la racine du projet.

---

## 📂 Structure du Backend

### Emplacement : `revision-ant-design/moovly-backend/`

```
moovly-backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/          # Contrôleurs API
│   │   └── Middleware/       # Middlewares
│   ├── Models/               # Modèles Eloquent
│   ├── Services/             # Services métier (ex: EdamamService)
│   ├── Notifications/        # Notifications Laravel
│   └── Providers/            # Service Providers
├── routes/
│   └── api.php               # Routes API
├── database/
│   ├── migrations/            # Migrations
│   ├── seeders/              # Seeders
│   └── factories/            # Factories
└── config/                    # Configuration
```

---

## 📄 Fichiers Spécifiques

### 1. **Modèle Exercise**

**Chemin :** `moovly-backend/app/Models/Exercise.php`

**Contenu réel :**
- ✅ Correspond exactement à l'exemple fourni
- ✅ Contient les champs `fillable` : title, description, level, category, location, youtube_url, points_reward
- ✅ Contient la relation `users()` avec la table pivot `user_exercises`
- ⚠️ **Note :** Le modèle réel n'a pas le `$casts` pour `points_reward` et `created_at` (mais cela fonctionne quand même car Laravel gère automatiquement les types)

**Différence mineure :**
```php
// Dans votre document (exemple)
protected $casts = [
    'points_reward' => 'integer',
    'created_at' => 'datetime',
];

// Dans le fichier réel
// Pas de $casts défini (mais Laravel gère automatiquement)
```

---

### 2. **Contrôleur ExerciseController**

**Chemin :** `moovly-backend/app/Http/Controllers/Api/ExerciseController.php`

**Contenu réel :**
- ✅ Contient la méthode `index()` avec recherche et filtrage par niveau
- ✅ Contient la méthode `store()` avec validation
- ✅ **PLUS :** Le contrôleur réel contient beaucoup plus de logique métier :
  - Méthode `complete()` très complète (gestion des points, niveaux, répétitions)
  - Méthode `show()`, `update()`, `destroy()`
  - Gestion des abonnements (limitation selon Premium/Basic/Free)
  - Gestion des niveaux utilisateur
  - Calcul automatique des calories et durée

**Méthodes présentes dans le fichier réel :**
1. `index()` - Liste des exercices avec filtres
2. `show($id)` - Détails d'un exercice
3. `store()` - Créer un exercice (admin)
4. `update()` - Modifier un exercice (admin)
5. `destroy()` - Supprimer un exercice (admin)
6. `complete()` - Compléter un exercice (logique complexe)

---

### 3. **Routes API**

**Chemin :** `moovly-backend/routes/api.php`

**Contenu réel :**
- ✅ Contient les routes pour les exercices
- ✅ Utilise le middleware `auth:sanctum` pour les routes protégées
- ✅ **PLUS :** Le fichier réel contient beaucoup plus de routes :
  - Routes d'authentification
  - Routes pour les vidéos
  - Routes pour les abonnements
  - Routes pour le coaching (Premium)
  - Routes pour la nutrition (Premium)
  - Routes pour les notifications
  - Routes pour le dashboard
  - Routes pour les feedbacks

**Routes exercices dans le fichier réel :**
```php
// Routes publiques
Route::get('/exercises', [ExerciseController::class, 'index']);
Route::get('/exercises/{id}', [ExerciseController::class, 'show']);

// Routes protégées
Route::post('/exercises', [ExerciseController::class, 'store'])->middleware('admin');
Route::put('/exercises/{id}', [ExerciseController::class, 'update'])->middleware('admin');
Route::delete('/exercises/{id}', [ExerciseController::class, 'destroy'])->middleware('admin');
Route::post('/exercises/{id}/complete', [ExerciseController::class, 'complete']);
```

---

## 📋 Autres Fichiers Importants

### Modèles Eloquent

Tous les modèles se trouvent dans : `moovly-backend/app/Models/`

**Modèles présents :**
- ✅ `Exercise.php` - Modèle des exercices
- ✅ `User.php` - Modèle des utilisateurs
- ✅ `Video.php` - Modèle des vidéos
- ✅ `Subscription.php` - Modèle des abonnements
- ✅ `UserExercise.php` - Table pivot utilisateur-exercice
- ✅ `UserSubscription.php` - Table pivot utilisateur-abonnement
- ✅ `CoachingSession.php` - Sessions de coaching
- ✅ `CoachingGoal.php` - Objectifs de coaching
- ✅ `WorkoutPlan.php` - Plans d'entraînement
- ✅ `NutritionPlan.php` - Plans nutritionnels
- ✅ `MealAnalysis.php` - Analyses de repas
- ✅ `Notification.php` - Notifications
- ✅ `AppFeedback.php` - Avis utilisateurs
- ✅ Et d'autres...

### Contrôleurs API

Tous les contrôleurs se trouvent dans : `moovly-backend/app/Http/Controllers/Api/`

**Contrôleurs présents :**
- ✅ `ExerciseController.php`
- ✅ `AuthController.php`
- ✅ `VideoController.php`
- ✅ `SubscriptionController.php`
- ✅ `NutritionController.php`
- ✅ `CoachingController.php`
- ✅ `DashboardController.php`
- ✅ `NotificationController.php`
- ✅ `FeedbackController.php`
- ✅ Et d'autres...

### Services

Les services se trouvent dans : `moovly-backend/app/Services/`

**Services présents :**
- ✅ `EdamamService.php` - Service d'analyse nutritionnelle via API Edamam

### Middlewares

Les middlewares se trouvent dans : `moovly-backend/app/Http/Middleware/`

**Middlewares présents :**
- ✅ Middleware d'authentification
- ✅ Middleware admin
- ✅ Middleware CORS

### Migrations

Les migrations se trouvent dans : `moovly-backend/database/migrations/`

**34 fichiers de migrations** pour créer toutes les tables de la base de données.

### Seeders

Les seeders se trouvent dans : `moovly-backend/database/seeders/`

**Seeders présents :**
- ✅ `ExerciseSeeder.php` - Données d'exercices
- ✅ `VideoSeeder.php` - Données de vidéos
- ✅ `SubscriptionSeeder.php` - Données d'abonnements
- ✅ `CoachingSessionSeeder.php` - Données de coaching
- ✅ `NutritionPlanSeeder.php` - Données nutritionnelles
- ✅ `DatabaseSeeder.php` - Seeder principal
- ✅ Et d'autres...

---

## ✅ Résumé

**Toutes les informations mentionnées dans votre document se trouvent bien dans le projet :**

1. ✅ **Structure du backend** : `moovly-backend/`
2. ✅ **Modèle Exercise** : `moovly-backend/app/Models/Exercise.php`
3. ✅ **Contrôleur ExerciseController** : `moovly-backend/app/Http/Controllers/Api/ExerciseController.php`
4. ✅ **Routes API** : `moovly-backend/routes/api.php`

**Note importante :** Les fichiers réels contiennent **beaucoup plus de fonctionnalités** que les exemples simplifiés mentionnés dans votre document. C'est normal car les exemples sont des versions simplifiées pour la documentation, tandis que les fichiers réels contiennent toute la logique métier complète.

---

**Date :** 2025-01-XX  
**Version :** 1.0  
**Statut :** ✅ Tous les fichiers localisés

