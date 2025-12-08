<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\WorkoutPlan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class WorkoutPlanController extends Controller
{
    /**
     * Afficher le plan d'entraînement actif de l'utilisateur
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $plan = WorkoutPlan::where('user_id', $user->id)
            ->where('status', 'active')
            ->first();

        // Ne plus créer automatiquement un plan par défaut
        // L'utilisateur doit créer son propre plan
        if (!$plan) {
            return response()->json([
                'message' => 'Aucun plan d\'entraînement actif. Créez votre plan personnalisé.',
                'has_plan' => false,
            ]);
        }

        return response()->json($plan);
    }

    /**
     * Créer ou mettre à jour un plan d'entraînement
     */
    public function store(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'total_weeks' => 'nullable|integer|min:1|max:52',
            'weekly_schedule' => 'nullable|array',
            'exercises' => 'nullable|array',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Archiver le plan actif s'il existe (le mettre en 'saved')
        $existingPlan = WorkoutPlan::where('user_id', $user->id)
            ->where('status', 'active')
            ->first();

        if ($existingPlan) {
            // Sauvegarder l'ancien plan au lieu de le modifier
            $existingPlan->update([
                'status' => 'saved',
            ]);
        }

        // Créer un nouveau plan
        // S'assurer que tous les jours ont completed: false
        $weeklySchedule = $request->weekly_schedule ?? $this->getDefaultWeeklySchedule();
        if (is_array($weeklySchedule)) {
            foreach ($weeklySchedule as &$day) {
                if (!isset($day['completed'])) {
                    $day['completed'] = false;
                }
            }
        }
        
        $plan = WorkoutPlan::create([
            'user_id' => $user->id,
            'title' => $request->title ?? 'Plan d\'entraînement personnalisé',
            'description' => $request->description,
            'current_week' => 1,
            'total_weeks' => $request->total_weeks ?? 12,
            'status' => 'active',
            'start_date' => now(),
            'weekly_schedule' => $weeklySchedule,
            'exercises' => $request->exercises ?? $this->getDefaultExercises(),
            'notes' => $request->notes,
        ]);

        return response()->json([
            'message' => 'Plan d\'entraînement créé avec succès',
            'plan' => $plan,
        ], 201);
    }

    /**
     * Lister tous les plans de l'utilisateur (actifs et sauvegardés)
     */
    public function list(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $plans = WorkoutPlan::where('user_id', $user->id)
            ->whereIn('status', ['active', 'saved', 'completed'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($plans);
    }

    /**
     * Sauvegarder le plan actif (le mettre en 'saved')
     */
    public function save(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $plan = WorkoutPlan::where('user_id', $user->id)->findOrFail($id);
        
        $plan->update([
            'status' => 'saved',
        ]);

        return response()->json([
            'message' => 'Plan sauvegardé avec succès',
            'plan' => $plan->fresh(),
        ]);
    }

    /**
     * Activer un plan sauvegardé
     */
    public function activate(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        // Désactiver tous les plans actifs
        WorkoutPlan::where('user_id', $user->id)
            ->where('status', 'active')
            ->update(['status' => 'saved']);

        // Activer le plan sélectionné
        $plan = WorkoutPlan::where('user_id', $user->id)->findOrFail($id);
        $plan->update([
            'status' => 'active',
            'current_week' => 1, // Réinitialiser la semaine
            'start_date' => now(),
        ]);

        return response()->json([
            'message' => 'Plan activé avec succès',
            'plan' => $plan->fresh(),
        ]);
    }

    /**
     * Supprimer un plan
     */
    public function destroy(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $plan = WorkoutPlan::where('user_id', $user->id)->findOrFail($id);
        $plan->delete();

        return response()->json([
            'message' => 'Plan supprimé avec succès',
        ]);
    }

    /**
     * Mettre à jour la progression du plan
     */
    public function updateProgress(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'day' => 'required|string',
            'completed' => 'required|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $plan = WorkoutPlan::where('user_id', $user->id)
            ->where('status', 'active')
            ->firstOrFail();

        $weeklySchedule = $plan->weekly_schedule ?? [];
        
        // Mettre à jour le statut du jour
        foreach ($weeklySchedule as &$day) {
            if ($day['day'] === $request->day) {
                $day['completed'] = $request->completed;
                break;
            }
        }

        $plan->update([
            'weekly_schedule' => $weeklySchedule,
        ]);

        return response()->json([
            'message' => 'Progression mise à jour avec succès',
            'plan' => $plan->fresh(),
        ]);
    }

    /**
     * Créer un plan par défaut
     */
    private function createDefaultPlan($user)
    {
        return WorkoutPlan::create([
            'user_id' => $user->id,
            'title' => 'Plan d\'entraînement personnalisé',
            'description' => 'Plan d\'entraînement adapté à votre niveau',
            'current_week' => 1,
            'total_weeks' => 12,
            'status' => 'active',
            'start_date' => now(),
            'weekly_schedule' => $this->getDefaultWeeklySchedule(),
            'exercises' => $this->getDefaultExercises(),
        ]);
    }

    /**
     * Obtenir le planning hebdomadaire par défaut
     */
    private function getDefaultWeeklySchedule(): array
    {
        return [
            ['day' => 'Lundi', 'workout' => 'Cardio HIIT', 'duration' => 30, 'completed' => false],
            ['day' => 'Mardi', 'workout' => 'Musculation - Haut du corps', 'duration' => 45, 'completed' => false],
            ['day' => 'Mercredi', 'workout' => 'Yoga / Récupération', 'duration' => 30, 'completed' => false],
            ['day' => 'Jeudi', 'workout' => 'Cardio - Course', 'duration' => 40, 'completed' => false],
            ['day' => 'Vendredi', 'workout' => 'Musculation - Bas du corps', 'duration' => 45, 'completed' => false],
            ['day' => 'Samedi', 'workout' => 'Entraînement complet', 'duration' => 60, 'completed' => false],
            ['day' => 'Dimanche', 'workout' => 'Repos actif', 'duration' => 20, 'completed' => false],
        ];
    }

    /**
     * Obtenir les exercices recommandés par défaut
     */
    private function getDefaultExercises(): array
    {
        return [
            ['name' => 'Squats', 'sets' => '3x12', 'rest' => '60s'],
            ['name' => 'Pompes', 'sets' => '3x10', 'rest' => '45s'],
            ['name' => 'Planche', 'sets' => '3x30s', 'rest' => '60s'],
            ['name' => 'Burpees', 'sets' => '3x8', 'rest' => '90s'],
        ];
    }
}

