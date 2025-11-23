<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Exercise;
use App\Models\UserExercise;
use Illuminate\Http\Request;
use Laravel\Sanctum\PersonalAccessToken;

class ExerciseController extends Controller
{
    public function index(Request $request)
    {
        $query = Exercise::query();

        // Recherche
        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        // Filtre par niveau
        if ($request->has('level')) {
            $query->where('level', $request->level);
        }

        $exercises = $query->orderBy('created_at', 'asc')->get();
        
        // Essayer d'obtenir l'utilisateur authentifié
        $user = $request->user();
        
        // Si pas d'utilisateur via $request->user(), essayer de l'obtenir via le token
        if (!$user) {
            $token = $request->bearerToken();
            if ($token) {
                $accessToken = PersonalAccessToken::findToken($token);
                if ($accessToken) {
                    $user = $accessToken->tokenable;
                }
            }
        }

        // Limiter le nombre d'exercices par niveau selon le type d'abonnement
        // Les admins voient tous les exercices sans limitation
        if (!$user || !$user->isAdmin()) {
            // Déterminer le nombre d'exercices autorisés par niveau
            $exercisesPerLevel = 1; // Par défaut : utilisateurs gratuits ou non connectés
            if ($user && $user->hasPremiumSubscription()) {
                $exercisesPerLevel = 3; // Premium : 3 exercices par niveau
            } elseif ($user && $user->hasBasicSubscription()) {
                $exercisesPerLevel = 2; // Basic : 2 exercices par niveau
            }

            // Grouper les exercices par niveau et limiter le nombre
            $exercisesByLevel = $exercises->groupBy('level');
            $filteredExercises = collect();

            foreach ($exercisesByLevel as $level => $levelExercises) {
                // Prendre seulement les N premiers exercices de ce niveau
                $limitedExercises = $levelExercises->take($exercisesPerLevel);
                $filteredExercises = $filteredExercises->merge($limitedExercises);
            }

            $exercises = $filteredExercises;
        }

        // Pour les utilisateurs non-admin, ajouter une indication si l'exercice est accessible
        if ($user && !$user->isAdmin()) {
            $exercises = $exercises->map(function ($exercise) use ($user) {
                $exercise->can_complete = $user->canCompleteExerciseLevel($exercise->level);
                return $exercise;
            });
        }

        return response()->json($exercises->values());
    }

    public function show($id)
    {
        $exercise = Exercise::findOrFail($id);

        return response()->json($exercise);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'level' => 'required|in:beginner,intermediate,advanced,elite,legend',
            'location' => 'nullable|string|max:255',
            'youtube_url' => 'nullable|string',
            'points_reward' => 'nullable|integer|min:0',
        ]);

        $exercise = Exercise::create($request->all());

        return response()->json([
            'message' => 'Exercice créé avec succès',
            'exercise' => $exercise,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $exercise = Exercise::findOrFail($id);

        $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'level' => 'sometimes|in:beginner,intermediate,advanced,elite,legend',
            'location' => 'nullable|string|max:255',
            'youtube_url' => 'nullable|string',
            'points_reward' => 'nullable|integer|min:0',
        ]);

        $exercise->update($request->all());

        return response()->json([
            'message' => 'Exercice mis à jour avec succès',
            'exercise' => $exercise,
        ]);
    }

    public function destroy($id)
    {
        $exercise = Exercise::findOrFail($id);
        $exercise->delete();

        return response()->json([
            'message' => 'Exercice supprimé avec succès',
        ]);
    }

    public function complete(Request $request, $id)
    {
        $user = $request->user();
        $exercise = Exercise::findOrFail($id);

        // Vérifier si l'utilisateur peut compléter cet exercice selon son niveau
        if (!$user->canCompleteExerciseLevel($exercise->level)) {
            $levelLabels = [
                'beginner' => 'Débutant',
                'intermediate' => 'Intermédiaire',
                'advanced' => 'Avancé',
                'elite' => 'Élite',
                'legend' => 'Légende',
            ];
            
            $userLevelLabel = $levelLabels[$user->level ?? 'beginner'] ?? 'Débutant';
            $exerciseLevelLabel = $levelLabels[$exercise->level] ?? $exercise->level;
            
            return response()->json([
                'message' => "Vous ne pouvez pas compléter cet exercice. Votre niveau actuel est '{$userLevelLabel}'. Cet exercice nécessite le niveau '{$exerciseLevelLabel}'. Continuez à vous entraîner pour progresser !",
                'user_level' => $user->level,
                'required_level' => $exercise->level,
            ], 403);
        }

        // Vérifier combien de fois l'exercice a déjà été complété aujourd'hui
        // Permettre plusieurs complétions mais avec des points réduits après la première fois
        $today = now()->toDateString();
        $todayCompletions = UserExercise::where('user_id', $user->id)
                                        ->where('exercise_id', $id)
                                        ->where('completed_at', $today)
                                        ->count();
        
        // Calculer les points selon le nombre de complétions aujourd'hui
        // Première fois : 100% des points
        // Deuxième fois : 50% des points
        // Troisième fois et plus : 25% des points
        $pointsMultiplier = 1.0;
        $isRepeat = $todayCompletions > 0;
        
        if ($todayCompletions === 1) {
            $pointsMultiplier = 0.5; // 50% des points pour la deuxième fois
        } elseif ($todayCompletions >= 2) {
            $pointsMultiplier = 0.25; // 25% des points pour la troisième fois et plus
        }
        
        $pointsToEarn = (int)round($exercise->points_reward * $pointsMultiplier);

        // Calculer automatiquement la durée selon le niveau
        $durationByLevel = [
            'beginner' => 15,
            'intermediate' => 25,
            'advanced' => 35,
            'elite' => 45,
            'legend' => 60,
        ];
        $durationMinutes = $durationByLevel[$exercise->level] ?? 20;

        // Calculer automatiquement les calories selon le niveau et la catégorie
        $caloriesByLevel = [
            'beginner' => 100,
            'intermediate' => 200,
            'advanced' => 300,
            'elite' => 400,
            'legend' => 500,
        ];
        
        $baseCalories = $caloriesByLevel[$exercise->level] ?? 150;
        
        // Détecter la catégorie depuis le champ category, le titre ou la description
        $category = strtolower($exercise->category ?? '');
        $title = strtolower($exercise->title ?? '');
        $description = strtolower($exercise->description ?? '');
        $searchText = $category . ' ' . $title . ' ' . $description;
        
        // Ajuster selon la catégorie détectée
        if (str_contains($searchText, 'cardio') || str_contains($searchText, 'hiit') || 
            str_contains($searchText, 'burpee') || str_contains($searchText, 'course') ||
            str_contains($searchText, 'running') || str_contains($searchText, 'sprint')) {
            $caloriesBurned = (int)($baseCalories * 1.5); // Cardio brûle plus
        } elseif (str_contains($searchText, 'musculation') || str_contains($searchText, 'force') ||
                  str_contains($searchText, 'pompe') || str_contains($searchText, 'squat') ||
                  str_contains($searchText, 'traction') || str_contains($searchText, 'planche') ||
                  str_contains($searchText, 'renforce') || str_contains($searchText, 'travail')) {
            $caloriesBurned = (int)($baseCalories * 1.2); // Musculation brûle un peu plus
        } elseif (str_contains($searchText, 'yoga') || str_contains($searchText, 'flexibilité') || 
                  str_contains($searchText, 'étirement') || str_contains($searchText, 'stretching') ||
                  str_contains($searchText, 'méditation')) {
            $caloriesBurned = (int)($baseCalories * 0.7); // Yoga/flexibilité brûle moins
        } else {
            $caloriesBurned = $baseCalories;
        }

        // Créer l'enregistrement avec les valeurs calculées automatiquement
        $userExercise = UserExercise::create([
            'user_id' => $user->id,
            'exercise_id' => $id,
            'completed_at' => $today,
            'duration_minutes' => $durationMinutes,
            'calories_burned' => $caloriesBurned,
            'points_earned' => $pointsToEarn,
        ]);

        // Mettre à jour les statistiques de l'utilisateur
        // Toujours incrémenter le compteur d'exercices complétés (pour les statistiques)
        $user->increment('exercises_completed');
        // Ajouter les points (réduits si c'est une répétition)
        $user->increment('points', $pointsToEarn);
        
        // Calculer le score de performance (basé sur les exercices complétés)
        $totalExercises = Exercise::count();
        if ($totalExercises > 0) {
            $user->performance_score = round(($user->exercises_completed / $totalExercises) * 100);
        }
        
        // Sauvegarder les modifications (points, exercises_completed, etc.)
        $user->save();
        
        // Recharger l'utilisateur pour avoir les données à jour (notamment level_manually_set)
        $user->refresh();
        
        // Sauvegarder le niveau actuel et le flag level_manually_set AVANT toute modification
        $originalLevel = $user->level;
        $levelManuallySet = $user->level_manually_set;
        
        // Mettre à jour automatiquement le niveau selon les points accumulés
        // Ne pas mettre à jour si le niveau a été défini manuellement par un admin
        $levelUpdated = false;
        if (!$levelManuallySet) {
            $levelUpdated = $user->updateLevelFromPoints();
            // Recharger à nouveau après la mise à jour du niveau
            if ($levelUpdated) {
                $user->refresh();
            }
        } else {
            // Si le niveau a été défini manuellement, s'assurer qu'il n'a pas été modifié
            // et le restaurer si nécessaire
            if ($user->level !== $originalLevel) {
                \Log::warning("Niveau écrasé alors qu'il était défini manuellement", [
                    'user_id' => $user->id,
                    'original_level' => $originalLevel,
                    'current_level' => $user->level,
                    'level_manually_set' => $levelManuallySet,
                ]);
                $user->level = $originalLevel;
                $user->level_manually_set = true;
                $user->save();
            }
        }
        
        // Message personnalisé selon si c'est une répétition ou non
        $message = 'Exercice complété avec succès';
        if ($isRepeat) {
            $completionNumber = $todayCompletions + 1;
            if ($completionNumber === 2) {
                $message = 'Exercice complété à nouveau ! Points réduits à 50% pour cette répétition.';
            } else {
                $message = "Exercice complété pour la {$completionNumber}ème fois aujourd'hui ! Points réduits à 25% pour cette répétition.";
            }
        }
        
        $responseData = [
            'message' => $message,
            'user_exercise' => $userExercise,
            'user' => $user,
            'is_repeat' => $isRepeat,
            'points_earned' => $pointsToEarn,
            'points_original' => $exercise->points_reward,
            'completions_today' => $todayCompletions + 1,
        ];
        
        // Ajouter un message si le niveau a été mis à jour
        if ($levelUpdated) {
            $levelLabels = [
                'beginner' => 'Débutant',
                'intermediate' => 'Intermédiaire',
                'advanced' => 'Avancé',
                'elite' => 'Élite',
                'legend' => 'Légende',
            ];
            $newLevelLabel = $levelLabels[$user->level] ?? $user->level;
            $responseData['level_up'] = true;
            $responseData['level_up_message'] = "Félicitations ! Vous avez atteint le niveau '{$newLevelLabel}' !";
        }

        // Ajouter les informations de progression vers le prochain niveau
        $progressInfo = $user->getLevelProgressInfo();
        $responseData['level_progress'] = $progressInfo;

        return response()->json($responseData);
    }
}
