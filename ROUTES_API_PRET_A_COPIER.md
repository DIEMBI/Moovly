# Routes API - Prêt à Copier-Coller

## 📋 Code Final Optimisé

Copiez-collez directement ce code dans votre mémoire :

---

## 💻 Version Simplifiée (Recommandée)

```php
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ExerciseController;
use App\Http\Controllers\Api\VideoController;
use App\Http\Controllers\Api\SubscriptionController;

// Routes publiques
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/verify-email', [AuthController::class, 'verifyEmail']);

// Routes publiques pour la consultation
Route::get('/exercises', [ExerciseController::class, 'index']);
Route::get('/exercises/{id}', [ExerciseController::class, 'show']);
Route::get('/videos', [VideoController::class, 'index']);
Route::get('/subscriptions', [SubscriptionController::class, 'index']);

// Routes protégées (authentification requise)
Route::middleware('auth:sanctum')->group(function () {
    // Authentification
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Exercices
    Route::post('/exercises', [ExerciseController::class, 'store'])->middleware('admin');
    Route::put('/exercises/{id}', [ExerciseController::class, 'update'])->middleware('admin');
    Route::delete('/exercises/{id}', [ExerciseController::class, 'destroy'])->middleware('admin');
    Route::post('/exercises/{id}/complete', [ExerciseController::class, 'complete']);

    // Vidéos
    Route::post('/videos', [VideoController::class, 'store'])->middleware('admin');
    Route::post('/videos/{id}/favorite', [VideoController::class, 'addToFavorites']);
    Route::post('/videos/{id}/rate', [VideoController::class, 'rate']);

    // Abonnements
    Route::get('/current-subscription', [SubscriptionController::class, 'currentSubscription']);
    Route::post('/subscribe', [SubscriptionController::class, 'subscribe']);
});
```

---

## 📝 Note à Ajouter Après le Code

Copiez-collez cette note juste après le code :

```
*Note : Le fichier `api.php` contient l'ensemble des routes de l'API (~200 lignes) organisées par fonctionnalité : authentification, dashboard, vidéos, exercices, coaching personnalisé (Premium), nutrition avancée (Premium), abonnements, notifications et feedbacks. Les routes sont organisées en deux groupes principaux : routes publiques (consultation, inscription) et routes protégées (requièrent l'authentification via Laravel Sanctum). Certaines routes nécessitent également le middleware `admin` pour les opérations de modification.*
```

---

## 📄 Version Alternative : Plus Complète

Si vous préférez montrer plus de fonctionnalités :

```php
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ExerciseController;
use App\Http\Controllers\Api\VideoController;
use App\Http\Controllers\Api\SubscriptionController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\CoachingController;
use App\Http\Controllers\Api\NutritionController;

// Routes publiques - Authentification
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/verify-email', [AuthController::class, 'verifyEmail']);

// Routes publiques - Consultation
Route::get('/exercises', [ExerciseController::class, 'index']);
Route::get('/exercises/{id}', [ExerciseController::class, 'show']);
Route::get('/videos', [VideoController::class, 'index']);
Route::get('/subscriptions', [SubscriptionController::class, 'index']);

// Routes protégées (authentification requise)
Route::middleware('auth:sanctum')->group(function () {
    
    // Authentification
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Dashboard
    Route::get('/dashboard/statistics', [DashboardController::class, 'statistics']);
    Route::get('/dashboard/weekly-goals', [DashboardController::class, 'weeklyGoals']);

    // Exercices
    Route::post('/exercises', [ExerciseController::class, 'store'])->middleware('admin');
    Route::put('/exercises/{id}', [ExerciseController::class, 'update'])->middleware('admin');
    Route::delete('/exercises/{id}', [ExerciseController::class, 'destroy'])->middleware('admin');
    Route::post('/exercises/{id}/complete', [ExerciseController::class, 'complete']);

    // Vidéos
    Route::post('/videos', [VideoController::class, 'store'])->middleware('admin');
    Route::post('/videos/{id}/favorite', [VideoController::class, 'addToFavorites']);
    Route::post('/videos/{id}/rate', [VideoController::class, 'rate']);

    // Abonnements
    Route::get('/current-subscription', [SubscriptionController::class, 'currentSubscription']);
    Route::post('/subscribe', [SubscriptionController::class, 'subscribe']);

    // Coaching personnalisé (Premium uniquement)
    Route::get('/coaching/sessions', [CoachingController::class, 'index']);
    Route::post('/coaching/sessions', [CoachingController::class, 'store']);

    // Nutrition avancée (Premium uniquement)
    Route::post('/nutrition/analyze', [NutritionController::class, 'analyzeNutrition']);
    Route::get('/nutrition/plans', [NutritionController::class, 'index']);
});
```

**Note pour la version complète :**
```
*Note : Le fichier `api.php` contient l'ensemble des routes de l'API (~200 lignes) organisées par fonctionnalité. Les routes sont organisées en deux groupes principaux : routes publiques (consultation, inscription) et routes protégées (requièrent l'authentification via Laravel Sanctum). Certaines routes nécessitent également le middleware `admin` pour les opérations de modification. Le fichier inclut également des routes pour le dashboard, les notifications, les feedbacks et d'autres fonctionnalités avancées.*
```

---

## 📊 Statistiques

- **Version simplifiée :** ~40 lignes
- **Version complète :** ~60 lignes
- **Fichier réel :** ~200 lignes
- **Concepts démontrés :**
  - ✅ Organisation des routes
  - ✅ Routes publiques vs protégées
  - ✅ Middleware d'authentification
  - ✅ Middleware admin
  - ✅ Structure REST

---

## ✅ Recommandation

**Utilisez la version simplifiée** pour rester concis et montrer l'essentiel. La note mentionne les autres fonctionnalités.

✅ **Prêt à être inclus dans votre mémoire !**

