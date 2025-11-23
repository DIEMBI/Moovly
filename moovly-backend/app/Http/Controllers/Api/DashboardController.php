<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Video;
use App\Models\Exercise;
use App\Models\UserExercise;
use App\Models\UserSubscription;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function statistics()
    {
        // Utilisateurs actifs : tous les utilisateurs avec le statut "Actif" (sauf les administrateurs)
        $activeUsersCount = User::where('status', 'Actif')
                            ->where(function($query) {
                                $query->where('role', '!=', 'admin')
                                      ->orWhereNull('role');
                            })
                            ->count();

        // Calculer le pourcentage de changement (utilisateurs actifs cette semaine vs semaine dernière)
        // Pour cela, on compare le nombre d'utilisateurs actifs aujourd'hui avec ceux de la semaine dernière
        $thisWeekActive = User::where('status', 'Actif')
                          ->where(function($query) {
                              $query->where('role', '!=', 'admin')
                                    ->orWhereNull('role');
                          })
                          ->whereDate('updated_at', '>=', now()->startOfWeek()->toDateString())
                          ->count();

        $lastWeekActive = User::where('status', 'Actif')
                           ->where(function($query) {
                               $query->where('role', '!=', 'admin')
                                     ->orWhereNull('role');
                           })
                           ->whereBetween('updated_at', [
                               now()->subWeek()->startOfWeek()->toDateString(),
                               now()->subWeek()->endOfWeek()->toDateString()
                           ])
                           ->count();

        $activeUsersChange = $lastWeekActive > 0 
            ? round((($thisWeekActive - $lastWeekActive) / $lastWeekActive) * 100)
            : ($thisWeekActive > 0 ? 100 : 0);

        $stats = [
            'active_users' => $activeUsersCount,
            'active_users_change' => $activeUsersChange,
            'sessions_today' => UserExercise::whereDate('completed_at', today())->count(),
            'sessions_today_change' => 0, // Peut être calculé si nécessaire
            'total_calories_burned' => (int)(UserExercise::whereDate('completed_at', today())
                                                   ->whereNotNull('calories_burned')
                                                   ->sum('calories_burned') ?? 0),
            'total_training_time' => (int)(UserExercise::whereDate('completed_at', today())
                                                 ->whereNotNull('duration_minutes')
                                                 ->sum('duration_minutes') ?? 0),
            'training_time_hours' => round((UserExercise::whereDate('completed_at', today())
                                                 ->whereNotNull('duration_minutes')
                                                 ->sum('duration_minutes') ?? 0) / 60, 1),
            'total_users' => User::where(function($query) {
                                $query->where('role', '!=', 'admin')
                                      ->orWhereNull('role');
                            })->count(),
            'total_exercises' => UserExercise::count(),
            'average_performance' => round(User::where(function($query) {
                                            $query->where('role', '!=', 'admin')
                                                  ->orWhereNull('role');
                                        })->avg('performance_score') ?? 0),
        ];

        return response()->json($stats);
    }

    /**
     * Calculer les objectifs hebdomadaires pour un utilisateur spécifique
     */
    private function calculateWeeklyGoalsForUser($userId, $weekStart, $weekEnd)
    {
        // Compter les exercices cardio de la semaine
        $cardioCount = UserExercise::where('user_id', $userId)
                                  ->whereBetween('completed_at', [$weekStart->toDateString(), $weekEnd->toDateString()])
                                  ->whereHas('exercise', function($q) {
                                      $q->where(function($query) {
                                          $query->where('category', 'like', '%Cardio%')
                                                ->orWhere('category', 'like', '%cardio%')
                                                ->orWhereRaw('LOWER(title) LIKE ?', ['%cardio%'])
                                                ->orWhereRaw('LOWER(title) LIKE ?', ['%course%'])
                                                ->orWhereRaw('LOWER(title) LIKE ?', ['%running%'])
                                                ->orWhereRaw('LOWER(title) LIKE ?', ['%burpee%']);
                                      });
                                  })
                                  ->count();

        // Compter les exercices de musculation de la semaine
        $strengthCount = UserExercise::where('user_id', $userId)
                                    ->whereBetween('completed_at', [$weekStart->toDateString(), $weekEnd->toDateString()])
                                    ->whereHas('exercise', function($q) {
                                        $q->where(function($query) {
                                            $query->where('category', 'like', '%Musculation%')
                                                  ->orWhere('category', 'like', '%musculation%')
                                                  ->orWhere('category', 'like', '%Force%')
                                                  ->orWhereRaw('LOWER(title) LIKE ?', ['%pompe%'])
                                                  ->orWhereRaw('LOWER(title) LIKE ?', ['%squat%'])
                                                  ->orWhereRaw('LOWER(title) LIKE ?', ['%traction%'])
                                                  ->orWhereRaw('LOWER(title) LIKE ?', ['%planche%']);
                                        });
                                    })
                                    ->count();

        // Compter les exercices de flexibilité de la semaine
        $flexibilityCount = UserExercise::where('user_id', $userId)
                                       ->whereBetween('completed_at', [$weekStart->toDateString(), $weekEnd->toDateString()])
                                       ->whereHas('exercise', function($q) {
                                           $q->where(function($query) {
                                               $query->where('category', 'like', '%Flexibilité%')
                                                     ->orWhere('category', 'like', '%flexibilité%')
                                                     ->orWhere('category', 'like', '%Yoga%')
                                                     ->orWhereRaw('LOWER(title) LIKE ?', ['%yoga%'])
                                                     ->orWhereRaw('LOWER(title) LIKE ?', ['%étirement%']);
                                           });
                                       })
                                       ->count();

        // Si aucun exercice n'a de catégorie, compter tous les exercices complétés
        $totalExercises = UserExercise::where('user_id', $userId)
                                     ->whereBetween('completed_at', [$weekStart->toDateString(), $weekEnd->toDateString()])
                                     ->count();

        // Si aucun exercice n'a été trouvé avec les catégories mais qu'il y a des exercices complétés,
        // répartir les exercices selon leur titre
        if ($cardioCount === 0 && $strengthCount === 0 && $flexibilityCount === 0 && $totalExercises > 0) {
            // Récupérer tous les exercices complétés cette semaine
            $allExercises = UserExercise::where('user_id', $userId)
                                       ->whereBetween('completed_at', [$weekStart->toDateString(), $weekEnd->toDateString()])
                                       ->with('exercise')
                                       ->get();
            
            // Classer manuellement selon le titre
            foreach ($allExercises as $userExercise) {
                $title = strtolower($userExercise->exercise->title ?? '');
                
                // Cardio
                if (str_contains($title, 'burpee') || str_contains($title, 'cardio') || str_contains($title, 'course')) {
                    $cardioCount++;
                }
                // Musculation
                elseif (str_contains($title, 'pompe') || str_contains($title, 'squat') || str_contains($title, 'traction') || 
                        str_contains($title, 'musculation') || str_contains($title, 'force')) {
                    $strengthCount++;
                }
                // Flexibilité
                elseif (str_contains($title, 'yoga') || str_contains($title, 'étirement') || str_contains($title, 'flexibilité')) {
                    $flexibilityCount++;
                }
                // Par défaut, considérer comme musculation
                else {
                    $strengthCount++;
                }
            }
        }

        return [
            'cardio' => [
                'target' => 5,
                'completed' => $cardioCount,
                'percentage' => min(100, round(($cardioCount / 5) * 100)),
            ],
            'strength' => [
                'target' => 4,
                'completed' => $strengthCount,
                'percentage' => min(100, round(($strengthCount / 4) * 100)),
            ],
            'flexibility' => [
                'target' => 3,
                'completed' => $flexibilityCount,
                'percentage' => min(100, round(($flexibilityCount / 3) * 100)),
            ],
        ];
    }

    public function weeklyGoals(Request $request)
    {
        $currentUser = $request->user();
        $isAdmin = $currentUser->isAdmin();
        
        // Utiliser Carbon pour les dates de début et fin de semaine
        $weekStart = now()->startOfWeek();
        $weekEnd = now()->endOfWeek();

        // Si l'admin demande les objectifs d'un utilisateur spécifique
        if ($isAdmin && $request->has('user_id')) {
            $targetUserId = $request->input('user_id');
            $targetUser = User::findOrFail($targetUserId);
            
            $goals = $this->calculateWeeklyGoalsForUser($targetUserId, $weekStart, $weekEnd);
            
            return response()->json([
                'user_id' => $targetUserId,
                'user_name' => $targetUser->name ?? $targetUser->username,
                'goals' => $goals,
            ]);
        }

        // Si l'admin demande tous les objectifs de tous les utilisateurs
        if ($isAdmin && $request->has('all_users') && $request->input('all_users') === 'true') {
            $users = User::where(function($query) {
                            $query->where('role', '!=', 'admin')
                                  ->orWhereNull('role');
                        })
                        ->get();
            
            $allUsersGoals = [];
            foreach ($users as $user) {
                $goals = $this->calculateWeeklyGoalsForUser($user->id, $weekStart, $weekEnd);
                $allUsersGoals[] = [
                    'user_id' => $user->id,
                    'user_name' => $user->name ?? $user->username,
                    'email' => $user->email,
                    'goals' => $goals,
                ];
            }
            
            return response()->json([
                'all_users' => true,
                'users_goals' => $allUsersGoals,
            ]);
        }

        // Par défaut, retourner les objectifs de l'utilisateur connecté
        $goals = $this->calculateWeeklyGoalsForUser($currentUser->id, $weekStart, $weekEnd);
        
        return response()->json($goals);
    }

    public function communityRanking(Request $request)
    {
        $user = $request->user();
        
        // Vérifier que l'utilisateur a un abonnement actif (Basic ou Premium)
        if (!$user || (!$user->isAdmin() && !$user->hasActiveSubscription())) {
            return response()->json([
                'message' => 'Le classement communautaire est réservé aux abonnés. Veuillez souscrire à un abonnement Basic ou Premium pour accéder à cette fonctionnalité.',
                'upgrade_required' => true,
            ], 403);
        }
        
        // Récupérer uniquement les utilisateurs qui ont un abonnement actif (Basic ou Premium)
        // Exclure les admins du classement
        $ranking = User::where(function($query) {
                        // Exclure les admins
                        $query->where(function($q) {
                            $q->where('role', '!=', 'admin')
                              ->orWhereNull('role');
                        });
                     })
                     // ET avoir un abonnement actif
                     ->whereHas('subscriptions', function($q) {
                         $q->where('status', 'Actif')
                           ->where('end_date', '>=', now());
                     })
                     ->orderBy('points', 'desc')
                     ->orderBy('exercises_completed', 'desc')
                     ->limit(10)
                     ->select('id', 'name', 'username', 'first_name', 'last_name', 'points', 'exercises_completed', 'role')
                     ->get()
                     ->map(function($userItem) use ($user) {
                         return [
                             'id' => $userItem->id,
                             'name' => $userItem->name ?? ($userItem->first_name && $userItem->last_name 
                                 ? $userItem->first_name . ' ' . $userItem->last_name 
                                 : $userItem->username ?? 'Utilisateur'),
                             'user' => $userItem->name ?? ($userItem->first_name && $userItem->last_name 
                                 ? $userItem->first_name . ' ' . $userItem->last_name 
                                 : $userItem->username ?? 'Utilisateur'),
                             'points' => $userItem->points ?? 0,
                             'exercises_completed' => $userItem->exercises_completed ?? 0,
                             'is_current_user' => $userItem->id === $user->id,
                         ];
                     });

        \Log::info('Community Ranking', [
            'user_id' => $user->id,
            'ranking_count' => $ranking->count(),
            'ranking' => $ranking->toArray(),
        ]);

        return response()->json($ranking);
    }

    public function recentActivities(Request $request)
    {
        $user = $request->user();
        
        // Vérifier que l'utilisateur a un abonnement actif (Basic ou Premium)
        if (!$user || (!$user->isAdmin() && !$user->hasActiveSubscription())) {
            return response()->json([
                'message' => 'Les activités récentes sont réservées aux abonnés. Veuillez souscrire à un abonnement Basic ou Premium pour accéder à cette fonctionnalité.',
                'upgrade_required' => true,
            ], 403);
        }
        
        // Filtrer uniquement les activités des utilisateurs avec un abonnement Basic ou Premium actif
        $activities = UserExercise::with(['user:id,name,username,first_name,last_name', 'exercise:id,title,category'])
                                  ->whereHas('user', function($query) {
                                      // Exclure les admins
                                      $query->where(function($q) {
                                          $q->where('role', '!=', 'admin')
                                            ->orWhereNull('role');
                                      })
                                      // ET avoir un abonnement Basic ou Premium actif
                                      ->whereHas('subscriptions', function($subQuery) {
                                          $subQuery->where('status', 'Actif')
                                                   ->where('end_date', '>=', now())
                                                   ->whereHas('subscription', function($subscriptionQuery) {
                                                       $subscriptionQuery->whereIn('name', ['Basic', 'Premium']);
                                                   });
                                      });
                                  })
                                  ->orderBy('created_at', 'desc')
                                  ->limit(20)
                                  ->get()
                                  ->map(function($activity) {
                                      // Déterminer le type d'activité selon la catégorie de l'exercice
                                      $exerciseTitle = strtolower($activity->exercise->title ?? '');
                                      $category = strtolower($activity->exercise->category ?? '');
                                      
                                      $type = 'exercise';
                                      if (str_contains($category, 'cardio') || str_contains($exerciseTitle, 'cardio') || 
                                          str_contains($exerciseTitle, 'course') || str_contains($exerciseTitle, 'burpee')) {
                                          $type = 'cardio';
                                      } elseif (str_contains($category, 'musculation') || str_contains($category, 'force') ||
                                                str_contains($exerciseTitle, 'pompe') || str_contains($exerciseTitle, 'squat') ||
                                                str_contains($exerciseTitle, 'traction') || str_contains($exerciseTitle, 'musculation')) {
                                          $type = 'musculation';
                                      } elseif (str_contains($category, 'flexibilité') || str_contains($category, 'yoga') ||
                                                str_contains($exerciseTitle, 'yoga') || str_contains($exerciseTitle, 'étirement')) {
                                          $type = 'flexibilité';
                                      }
                                      
                                      $userName = $activity->user->name ?? 
                                                 ($activity->user->first_name && $activity->user->last_name 
                                                  ? $activity->user->first_name . ' ' . $activity->user->last_name 
                                                  : $activity->user->username ?? 'Utilisateur');
                                      
                                      return [
                                          'user' => $userName,
                                          'name' => $userName,
                                          'action' => 'a complété l\'exercice ' . ($activity->exercise->title ?? 'exercice'),
                                          'message' => 'a complété l\'exercice ' . ($activity->exercise->title ?? 'exercice'),
                                          'time' => $activity->created_at->diffForHumans(),
                                          'created_at' => $activity->created_at->toIso8601String(),
                                          'type' => $type,
                                          'calories' => $activity->calories_burned,
                                      ];
                                  });

        return response()->json($activities);
    }

    public function dailyChallenges()
    {
        $challenges = [
            [
                'id' => 1,
                'title' => 'Défi Musculation',
                'description' => '100 pompes en 10 min',
                'type' => 'strength',
                'points' => 50,
                'icon' => 'ThunderboltOutlined',
            ],
            [
                'id' => 2,
                'title' => 'Défi Cardio',
                'description' => '5km en moins de 25 min',
                'type' => 'cardio',
                'points' => 75,
                'icon' => 'FireOutlined',
            ],
            [
                'id' => 3,
                'title' => 'Défi Flexibilité',
                'description' => 'Split complet en 30 jours',
                'type' => 'flexibility',
                'points' => 100,
                'icon' => 'ExperimentOutlined',
            ],
        ];

        return response()->json($challenges);
    }
}
