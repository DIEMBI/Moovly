<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'first_name',
        'last_name',
        'username',
        'email',
        'password',
        'level',
        'points',
        'progress',
        'exercises_completed',
        'performance_score',
        'status',
        'avatar',
        'role',
        'date_of_birth',
        'gender',
        'weight',
        'height',
        'phone',
        'fitness_goal',
        'bio',
        'level_manually_set',
        'verification_code',
        'verification_code_expires_at',
        'email_verified_at',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    // Relations
    public function subscriptions()
    {
        return $this->hasMany(UserSubscription::class);
    }

    public function exercises()
    {
        return $this->belongsToMany(Exercise::class, 'user_exercises')
                    ->withPivot('completed_at', 'duration_minutes', 'calories_burned', 'points_earned')
                    ->withTimestamps();
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }

    public function notificationPreferences()
    {
        return $this->hasOne(UserNotificationPreference::class);
    }

    public function videoViews()
    {
        return $this->hasMany(UserVideoView::class);
    }

    public function videoRatings()
    {
        return $this->hasMany(VideoRating::class);
    }

    public function appFeedbacks()
    {
        return $this->hasMany(AppFeedback::class);
    }

    public function coachingSessions()
    {
        return $this->hasMany(CoachingSession::class);
    }

    public function coachingGoals()
    {
        return $this->hasMany(CoachingGoal::class);
    }

    public function workoutPlans()
    {
        return $this->hasMany(WorkoutPlan::class);
    }

    public function nutritionPlans()
    {
        return $this->hasMany(NutritionPlan::class);
    }

    public function activeSubscription()
    {
        return $this->hasOne(UserSubscription::class)->where('status', 'Actif')
                    ->where('end_date', '>=', now());
    }

    /**
     * Vérifier si l'utilisateur est un administrateur
     */
    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    /**
     * Obtenir l'abonnement actif de l'utilisateur
     */
    public function getActiveSubscription()
    {
        return UserSubscription::with('subscription')
            ->where('user_id', $this->id)
            ->where('status', 'Actif')
            ->where('end_date', '>=', now())
            ->first();
    }

    /**
     * Vérifier si l'utilisateur a un abonnement actif
     */
    public function hasActiveSubscription(): bool
    {
        return $this->getActiveSubscription() !== null;
    }

    /**
     * Vérifier si l'utilisateur a un abonnement Premium
     */
    public function hasPremiumSubscription(): bool
    {
        $subscription = $this->getActiveSubscription();
        return $subscription && $subscription->subscription && 
               strtolower($subscription->subscription->name) === 'premium';
    }

    /**
     * Vérifier si l'utilisateur a un abonnement Basic
     */
    public function hasBasicSubscription(): bool
    {
        $subscription = $this->getActiveSubscription();
        return $subscription && $subscription->subscription && 
               strtolower($subscription->subscription->name) === 'basic';
    }

    /**
     * Vérifier si l'utilisateur est sur le plan gratuit (sans abonnement)
     */
    public function isFreeUser(): bool
    {
        if ($this->isAdmin()) {
            return false;
        }
        return !$this->hasActiveSubscription();
    }

    /**
     * Obtenir le nombre de vidéos vues aujourd'hui par l'utilisateur gratuit
     * Limite : 3 vidéos/jour pour les utilisateurs gratuits
     */
    public function getTodayVideoViewsCount(): int
    {
        $today = now()->toDateString();
        
        $count = $this->videoViews()
            ->whereDate('viewed_at', $today)
            ->count();
        
        \Log::info('User::getTodayVideoViewsCount', [
            'user_id' => $this->id,
            'today' => $today,
            'count' => $count,
            'total_views' => $this->videoViews()->count(),
            'sample_views' => $this->videoViews()
                ->orderBy('viewed_at', 'desc')
                ->limit(5)
                ->get(['id', 'video_id', 'viewed_at'])
                ->map(function($view) {
                    return [
                        'id' => $view->id,
                        'video_id' => $view->video_id,
                        'viewed_at' => $view->viewed_at ? $view->viewed_at->toDateTimeString() : null,
                        'viewed_at_date' => $view->viewed_at ? $view->viewed_at->toDateString() : null,
                    ];
                }),
        ]);
        
        return $count;
    }

    /**
     * Vérifier si l'utilisateur gratuit peut voir une vidéo (limite de 3/jour)
     */
    public function canWatchVideo(): bool
    {
        if ($this->isAdmin() || $this->hasActiveSubscription()) {
            return true;
        }

        // Utilisateurs gratuits : limite de 3 vidéos par jour
        return $this->getTodayVideoViewsCount() < 3;
    }

    /**
     * Vérifier si l'utilisateur peut accéder aux exercices avancés
     * Les utilisateurs gratuits ont accès uniquement aux exercices de niveau débutant
     */
    public function canAccessAdvancedExercises(): bool
    {
        if ($this->isAdmin() || $this->hasActiveSubscription()) {
            return true;
        }
        // Utilisateurs gratuits : seulement niveau débutant
        return false;
    }

    /**
     * Vérifier si l'utilisateur peut compléter un exercice d'un certain niveau
     */
    public function canCompleteExerciseLevel(string $exerciseLevel): bool
    {
        // Les admins peuvent tout faire
        if ($this->isAdmin()) {
            return true;
        }

        // Définir l'ordre des niveaux
        $levelOrder = [
            'beginner' => 1,
            'intermediate' => 2,
            'advanced' => 3,
            'elite' => 4,
            'legend' => 5,
        ];

        $userLevel = $this->level ?? 'beginner';
        $userLevelOrder = $levelOrder[$userLevel] ?? 1;
        $exerciseLevelOrder = $levelOrder[$exerciseLevel] ?? 1;

        // L'utilisateur peut compléter un exercice de son niveau ou d'un niveau inférieur
        return $exerciseLevelOrder <= $userLevelOrder;
    }

    /**
     * Obtenir les seuils de points pour chaque niveau
     */
    public static function getLevelThresholds(): array
    {
        return [
            'beginner' => [
                'min' => 0,
                'max' => 200,
                'label' => 'Débutant',
            ],
            'intermediate' => [
                'min' => 200,
                'max' => 500,
                'label' => 'Intermédiaire',
            ],
            'advanced' => [
                'min' => 500,
                'max' => 1000,
                'label' => 'Avancé',
            ],
            'elite' => [
                'min' => 1000,
                'max' => 2000,
                'label' => 'Élite',
            ],
            'legend' => [
                'min' => 2000,
                'max' => 5000,
                'label' => 'Légende',
            ],
        ];
    }

    /**
     * Calculer le niveau approprié selon les points accumulés
     */
    public function calculateLevelFromPoints(): string
    {
        $points = $this->points ?? 0;
        $thresholds = self::getLevelThresholds();

        // Parcourir les niveaux du plus élevé au plus bas
        foreach (array_reverse(array_keys($thresholds)) as $level) {
            if ($points >= $thresholds[$level]['min']) {
                return $level;
            }
        }

        return 'beginner';
    }

    /**
     * Obtenir les informations de progression vers le prochain niveau
     */
    public function getLevelProgressInfo(): array
    {
        $points = $this->points ?? 0;
        $currentLevel = $this->level ?? 'beginner';
        $thresholds = self::getLevelThresholds();
        
        // Trouver le niveau actuel réel basé sur les points
        $actualLevel = $this->calculateLevelFromPoints();
        $currentThreshold = $thresholds[$actualLevel];
        
        // Trouver le prochain niveau
        $levelOrder = ['beginner', 'intermediate', 'advanced', 'elite', 'legend'];
        $currentIndex = array_search($actualLevel, $levelOrder);
        $nextLevel = $currentIndex < count($levelOrder) - 1 ? $levelOrder[$currentIndex + 1] : null;
        
        $progressInfo = [
            'current_level' => $actualLevel,
            'current_level_label' => $currentThreshold['label'],
            'current_points' => $points,
            'points_in_current_level' => $points - $currentThreshold['min'],
            'points_needed_for_current_level' => $currentThreshold['max'] - $currentThreshold['min'],
            'progress_percentage' => 0,
            'is_max_level' => $nextLevel === null,
        ];
        
        // Calculer le pourcentage de progression dans le niveau actuel
        $range = $currentThreshold['max'] - $currentThreshold['min'];
        if ($range > 0) {
            $progressInfo['progress_percentage'] = min(100, max(0, round((($points - $currentThreshold['min']) / $range) * 100)));
        } else {
            $progressInfo['progress_percentage'] = 100; // Niveau max atteint
        }
        
        // Informations sur le prochain niveau
        if ($nextLevel) {
            $nextThreshold = $thresholds[$nextLevel];
            $pointsNeeded = $nextThreshold['min'] - $points;
            $progressInfo['next_level'] = $nextLevel;
            $progressInfo['next_level_label'] = $nextThreshold['label'];
            $progressInfo['points_needed_for_next_level'] = max(0, $pointsNeeded);
            $progressInfo['next_level_min_points'] = $nextThreshold['min'];
        } else {
            $progressInfo['next_level'] = null;
            $progressInfo['next_level_label'] = null;
            $progressInfo['points_needed_for_next_level'] = 0;
            $progressInfo['next_level_min_points'] = null;
        }
        
        return $progressInfo;
    }

    /**
     * Mettre à jour automatiquement le niveau de l'utilisateur selon ses points
     * Ne met pas à jour si le niveau a été défini manuellement par un admin
     */
    public function updateLevelFromPoints(): bool
    {
        // Si le niveau a été défini manuellement par un admin, ne pas le modifier automatiquement
        if ($this->level_manually_set) {
            return false;
        }

        $newLevel = $this->calculateLevelFromPoints();
        $currentLevel = $this->level ?? 'beginner';

        // Si le niveau a changé, le mettre à jour
        if ($newLevel !== $currentLevel) {
            $this->level = $newLevel;
            $this->save();
            return true; // Le niveau a été mis à jour
        }

        return false; // Le niveau n'a pas changé
    }

    /**
     * Obtenir les fonctionnalités disponibles pour l'utilisateur
     */
    public function getAvailableFeatures(): array
    {
        if ($this->isAdmin()) {
            return ['all'];
        }

        if ($this->isFreeUser()) {
            return [
                '3 vidéos gratuites par jour',
                'Exercices niveau débutant',
                'Suivi basique de progression',
                'Accès à la communauté (lecture)',
                'Preview des vidéos premium (30s)',
            ];
        }

        $subscription = $this->getActiveSubscription();
        if (!$subscription || !$subscription->subscription) {
            return [];
        }

        $features = $subscription->subscription->features ?? [];
        if (is_string($features)) {
            $features = json_decode($features, true) ?? explode(',', $features);
        }

        return $features;
    }

    /**
     * Vérifier si l'utilisateur a accès à une fonctionnalité spécifique
     */
    public function hasFeature(string $feature): bool
    {
        // Les admins ont accès à tout
        if ($this->isAdmin()) {
            return true;
        }

        $subscription = $this->getActiveSubscription();
        
        // Si pas d'abonnement actif, pas d'accès aux fonctionnalités premium
        if (!$subscription || !$subscription->subscription) {
            return false;
        }

        $subscriptionName = strtolower($subscription->subscription->name);
        $features = $subscription->subscription->features ?? [];

        // Convertir features en tableau si c'est une chaîne
        if (is_string($features)) {
            $features = json_decode($features, true) ?? explode(',', $features);
        }

        // Vérifier si la fonctionnalité est dans la liste
        $featuresLower = array_map('strtolower', $features);
        $featureLower = strtolower($feature);

        // Vérifier directement
        if (in_array($featureLower, $featuresLower)) {
            return true;
        }

        // Vérifier les fonctionnalités Premium (incluent toutes les fonctionnalités Basic)
        if ($subscriptionName === 'premium') {
            $basicFeatures = [
                'accès aux vidéos de base',
                'suivi des entraînements',
                'support communautaire'
            ];
            if (in_array($featureLower, $basicFeatures)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Vérifier si l'utilisateur peut accéder aux vidéos exclusives
     */
    public function canAccessExclusiveVideos(): bool
    {
        // Les admins ont accès à tout
        if ($this->isAdmin()) {
            return true;
        }

        $subscription = $this->getActiveSubscription();
        
        // Si pas d'abonnement actif, pas d'accès
        if (!$subscription || !$subscription->subscription) {
            return false;
        }

        $subscriptionName = strtolower($subscription->subscription->name);
        
        // Premium a automatiquement accès aux vidéos exclusives
        if ($subscriptionName === 'premium') {
            return true;
        }

        // Vérifier si la fonctionnalité est explicitement dans les features
        return $this->hasFeature('Vidéos exclusives');
    }

    /**
     * Vérifier si l'utilisateur peut accéder au coaching personnalisé
     */
    public function canAccessPersonalizedCoaching(): bool
    {
        // Les admins ont accès à tout
        if ($this->isAdmin()) {
            return true;
        }

        $subscription = $this->getActiveSubscription();
        
        // Si pas d'abonnement actif, pas d'accès
        if (!$subscription || !$subscription->subscription) {
            return false;
        }

        $subscriptionName = strtolower($subscription->subscription->name);
        
        // Premium a automatiquement accès au coaching personnalisé
        if ($subscriptionName === 'premium') {
            return true;
        }

        return $this->hasFeature('Coaching personnalisé');
    }

    /**
     * Vérifier si l'utilisateur peut accéder à la nutrition avancée
     */
    public function canAccessAdvancedNutrition(): bool
    {
        // Les admins ont accès à tout
        if ($this->isAdmin()) {
            return true;
        }

        $subscription = $this->getActiveSubscription();
        
        // Si pas d'abonnement actif, pas d'accès
        if (!$subscription || !$subscription->subscription) {
            return false;
        }

        $subscriptionName = strtolower($subscription->subscription->name);
        
        // Premium a automatiquement accès à la nutrition avancée
        if ($subscriptionName === 'premium') {
            return true;
        }

        return $this->hasFeature('Nutrition avancée');
    }
}
