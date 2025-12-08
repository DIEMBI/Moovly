<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\VideoController;
use App\Http\Controllers\Api\ExerciseController;
use App\Http\Controllers\Api\SubscriptionController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\NotificationPreferenceController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\CoachingController;
use App\Http\Controllers\Api\CoachingGoalController;
use App\Http\Controllers\Api\WorkoutPlanController;
use App\Http\Controllers\Api\NutritionController;
use App\Http\Controllers\Api\FeedbackController;

// Route d'information sur l'API
Route::get('/', function () {
    return response()->json([
        'message' => 'Moovly API',
        'version' => '1.0.0',
        'status' => 'active',
        'endpoints' => [
            'auth' => [
                'POST /api/register' => 'Inscription',
                'POST /api/login' => 'Connexion',
                'POST /api/logout' => 'Déconnexion (protégé)',
                'GET /api/user' => 'Informations utilisateur (protégé)',
            ],
            'dashboard' => [
                'GET /api/dashboard/statistics' => 'Statistiques générales',
                'GET /api/dashboard/weekly-goals' => 'Objectifs hebdomadaires',
                'GET /api/dashboard/community-ranking' => 'Classement communautaire',
                'GET /api/dashboard/recent-activities' => 'Activités récentes',
            ],
            'videos' => [
                'GET /api/videos' => 'Liste des vidéos',
                'GET /api/videos/popular' => 'Vidéos populaires',
                'GET /api/videos/{id}' => 'Détails d\'une vidéo',
                'POST /api/videos' => 'Créer une vidéo (protégé)',
            ],
            'exercises' => [
                'GET /api/exercises' => 'Liste des exercices',
                'GET /api/exercises/{id}' => 'Détails d\'un exercice',
                'POST /api/exercises/{id}/complete' => 'Compléter un exercice (protégé)',
            ],
            'subscriptions' => [
                'GET /api/subscriptions' => 'Liste des abonnements',
                'GET /api/current-subscription' => 'Abonnement actuel (protégé)',
                'POST /api/subscribe' => 'S\'abonner (protégé)',
            ],
        ],
        'documentation' => 'Consultez README.md pour plus d\'informations',
    ]);
});

// Routes publiques
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/verify-email', [AuthController::class, 'verifyEmail']);
Route::post('/resend-verification-code', [AuthController::class, 'resendVerificationCode']);

// Routes publiques pour la consultation
Route::get('/videos', [VideoController::class, 'index']);
Route::get('/videos/popular', [VideoController::class, 'popular']);
Route::get('/videos/{id}/ratings', [VideoController::class, 'getRatings']); // Public pour voir les avis
// Note: /videos/{id} est déplacé après les routes protégées pour éviter les conflits avec /videos/favorites
Route::get('/exercises', [ExerciseController::class, 'index']);
Route::get('/exercises/{id}', [ExerciseController::class, 'show']);
Route::get('/subscriptions', [SubscriptionController::class, 'index']);
Route::get('/users/level-thresholds', [UserController::class, 'levelThresholds']); // Public pour afficher les seuils
// Note: La route /subscriptions/{id} est déplacée dans les routes protégées pour éviter les conflits

// Routes protégées
Route::middleware('auth:sanctum')->group(function () {
    // Authentification
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Dashboard
    Route::get('/dashboard/statistics', [DashboardController::class, 'statistics']);
    Route::get('/dashboard/weekly-goals', [DashboardController::class, 'weeklyGoals']);
    Route::get('/dashboard/community-ranking', [DashboardController::class, 'communityRanking']);
    Route::get('/dashboard/recent-activities', [DashboardController::class, 'recentActivities']);
    Route::get('/dashboard/daily-challenges', [DashboardController::class, 'dailyChallenges']);

    // Utilisateurs
    Route::get('/users', [UserController::class, 'index'])->middleware('admin');
    Route::post('/users', [UserController::class, 'store'])->middleware('admin');
    Route::get('/users/popular', [UserController::class, 'popular']);
    Route::get('/users/features', [UserController::class, 'features']);
    Route::get('/users/level-thresholds', [UserController::class, 'levelThresholds']);
    Route::get('/users/{id}', [UserController::class, 'show']);
    Route::put('/users/{id}', [UserController::class, 'update'])->middleware('admin');
    Route::delete('/users/{id}', [UserController::class, 'destroy'])->middleware('admin');
    Route::put('/profile', [UserController::class, 'updateProfile']);

    // Vidéos (modification et consultation protégée)
    // IMPORTANT: Les routes spécifiques doivent être AVANT les routes avec {id}
    Route::get('/videos/favorites', [VideoController::class, 'favorites']);
    Route::post('/videos', [VideoController::class, 'store'])->middleware('admin');
    // Route pour voir une vidéo (authentification optionnelle pour permettre l'enregistrement des vues)
    Route::get('/videos/{id}', [VideoController::class, 'show']);
    Route::put('/videos/{id}', [VideoController::class, 'update'])->middleware('admin');
    Route::delete('/videos/{id}', [VideoController::class, 'destroy'])->middleware('admin');
    Route::post('/videos/{id}/like', [VideoController::class, 'like']);
    Route::post('/videos/{id}/favorite', [VideoController::class, 'addToFavorites']);
    Route::delete('/videos/{id}/favorite', [VideoController::class, 'removeFromFavorites']);
    Route::post('/videos/{id}/toggle-favorite', [VideoController::class, 'toggleFavorite']);
    Route::get('/videos/{id}/is-favorite', [VideoController::class, 'checkFavorite']);
    Route::post('/videos/{id}/rate', [VideoController::class, 'rate']);
    Route::delete('/videos/{id}/rating', [VideoController::class, 'deleteRating']);

    // Exercices (modification)
    Route::post('/exercises', [ExerciseController::class, 'store'])->middleware('admin');
    Route::put('/exercises/{id}', [ExerciseController::class, 'update'])->middleware('admin');
    Route::delete('/exercises/{id}', [ExerciseController::class, 'destroy'])->middleware('admin');
    Route::post('/exercises/{id}/complete', [ExerciseController::class, 'complete']);

    // Coaching personnalisé (Premium uniquement)
    Route::get('/coaching/sessions', [CoachingController::class, 'index']);
    Route::post('/coaching/sessions', [CoachingController::class, 'store']);
    Route::get('/coaching/sessions/statistics', [CoachingController::class, 'statistics']);
    Route::get('/coaching/sessions/{id}', [CoachingController::class, 'show']);
    Route::put('/coaching/sessions/{id}', [CoachingController::class, 'update']);
    Route::delete('/coaching/sessions/{id}', [CoachingController::class, 'destroy']);
    Route::post('/coaching/sessions/{id}/complete', [CoachingController::class, 'complete']);

    // Objectifs de coaching (Premium uniquement)
    Route::get('/coaching/goals', [CoachingGoalController::class, 'index']);
    Route::post('/coaching/goals', [CoachingGoalController::class, 'store']);
    Route::get('/coaching/goals/{id}', [CoachingGoalController::class, 'show']);
    Route::put('/coaching/goals/{id}', [CoachingGoalController::class, 'update']);
    Route::delete('/coaching/goals/{id}', [CoachingGoalController::class, 'destroy']);

    // Plans d'entraînement (Premium uniquement)
    Route::get('/coaching/workout-plan', [WorkoutPlanController::class, 'index']);
    Route::get('/coaching/workout-plans', [WorkoutPlanController::class, 'list']);
    Route::post('/coaching/workout-plan', [WorkoutPlanController::class, 'store']);
    Route::post('/coaching/workout-plan/progress', [WorkoutPlanController::class, 'updateProgress']);
    Route::post('/coaching/workout-plans/{id}/save', [WorkoutPlanController::class, 'save']);
    Route::post('/coaching/workout-plans/{id}/activate', [WorkoutPlanController::class, 'activate']);
    Route::delete('/coaching/workout-plans/{id}', [WorkoutPlanController::class, 'destroy']);

    // Nutrition avancée (Premium uniquement)
    Route::get('/nutrition/plans', [NutritionController::class, 'index']);
    Route::post('/nutrition/plans', [NutritionController::class, 'store']);
    Route::get('/nutrition/plans/statistics', [NutritionController::class, 'statistics']);
    Route::get('/nutrition/plans/{id}', [NutritionController::class, 'show']);
    Route::put('/nutrition/plans/{id}', [NutritionController::class, 'update']);
    Route::delete('/nutrition/plans/{id}', [NutritionController::class, 'destroy']);
    Route::post('/nutrition/plans/{id}/progress', [NutritionController::class, 'updateProgress']);
    
    // Nouvelles routes pour Nutrition Avancée
    Route::post('/nutrition/generate-weekly-plan', [NutritionController::class, 'generateWeeklyPlan']);
    Route::get('/nutrition/meal-suggestions', [NutritionController::class, 'getMealSuggestions']);
    Route::get('/nutrition/dashboard', [NutritionController::class, 'getDashboard']);
    Route::get('/nutrition/search-foods', [NutritionController::class, 'searchFoods']);
    Route::get('/nutrition/foods/{foodId}', [NutritionController::class, 'getFoodNutrition']);
    Route::post('/nutrition/analyze', [NutritionController::class, 'analyzeNutrition']);
    Route::post('/nutrition/meal-analyses', [NutritionController::class, 'saveMealAnalysis']);
    Route::get('/nutrition/meal-analyses', [NutritionController::class, 'getMealAnalyses']);
    Route::get('/nutrition/meal-analyses/{id}', [NutritionController::class, 'getMealAnalysis']);
    Route::delete('/nutrition/meal-analyses/{id}', [NutritionController::class, 'deleteMealAnalysis']);

    // Abonnements (gestion)
    Route::post('/subscriptions', [SubscriptionController::class, 'store'])->middleware('admin');
    Route::get('/user-subscriptions', [SubscriptionController::class, 'userSubscriptions']);
    Route::get('/current-subscription', [SubscriptionController::class, 'currentSubscription']);
    Route::post('/subscribe', [SubscriptionController::class, 'subscribe']);
    // IMPORTANT: Les routes spécifiques doivent être AVANT les routes avec {id} pour éviter les conflits
    Route::get('/subscriptions/statistics', [SubscriptionController::class, 'statistics'])->middleware('admin');
    Route::get('/subscriptions/creation-statistics', [SubscriptionController::class, 'creationStatistics'])->middleware('admin');
    Route::get('/subscriptions/{id}', [SubscriptionController::class, 'show']);
    Route::delete('/subscriptions/{id}', [SubscriptionController::class, 'destroy'])->middleware('admin');
    Route::post('/subscriptions/{id}/cancel', [SubscriptionController::class, 'cancel']);
    Route::post('/subscriptions/{id}/renew', [SubscriptionController::class, 'renew']);

    // Notifications
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::get('/notifications/unread', [NotificationController::class, 'unread']);
    Route::get('/notifications/count', [NotificationController::class, 'count']);
    Route::post('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllAsRead']);
    
    // Préférences de notifications
    Route::get('/notification-preferences', [NotificationPreferenceController::class, 'index']);
    Route::put('/notification-preferences', [NotificationPreferenceController::class, 'update']);
    
    // Notifications Admin
    Route::get('/admin/notifications', [NotificationController::class, 'adminIndex'])->middleware('admin');
    Route::post('/admin/notifications', [NotificationController::class, 'store'])->middleware('admin');
    Route::get('/admin/notifications/statistics', [NotificationController::class, 'statistics'])->middleware('admin');
    Route::put('/admin/notifications/{id}', [NotificationController::class, 'update'])->middleware('admin');
    Route::delete('/admin/notifications/{id}', [NotificationController::class, 'destroy'])->middleware('admin');

    // Avis et commentaires (Feedbacks)
    Route::get('/feedbacks', [FeedbackController::class, 'index']);
    Route::post('/feedbacks', [FeedbackController::class, 'store']);
    Route::delete('/feedbacks/{id}', [FeedbackController::class, 'destroy']);
    
    // Avis Admin
    Route::get('/admin/feedbacks', [FeedbackController::class, 'adminIndex'])->middleware('admin');
    Route::get('/admin/feedbacks/statistics', [FeedbackController::class, 'statistics'])->middleware('admin');
    Route::delete('/admin/feedbacks/{id}', [FeedbackController::class, 'adminDestroy'])->middleware('admin');
});
