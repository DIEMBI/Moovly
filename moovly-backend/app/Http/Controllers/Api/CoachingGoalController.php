<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CoachingGoal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CoachingGoalController extends Controller
{
    /**
     * Afficher la liste des objectifs de l'utilisateur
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

        $query = CoachingGoal::where('user_id', $user->id);

        // Filtres optionnels
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        $goals = $query->orderBy('deadline', 'asc')->get();

        return response()->json($goals);
    }

    /**
     * Créer un nouvel objectif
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
            'title' => 'required|string|max:255',
            'category' => 'nullable|in:fitness,mental,nutrition',
            'target' => 'required|numeric|min:0',
            'unit' => 'required|string|max:50',
            'deadline' => 'required|date|after:today',
            'description' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $goal = CoachingGoal::create([
            'user_id' => $user->id,
            'title' => $request->title,
            'category' => $request->category ?? 'fitness',
            'target' => $request->target,
            'current' => 0,
            'unit' => $request->unit,
            'deadline' => $request->deadline,
            'description' => $request->description,
            'status' => 'in_progress',
        ]);

        return response()->json([
            'message' => 'Objectif créé avec succès',
            'goal' => $goal,
        ], 201);
    }

    /**
     * Afficher un objectif spécifique
     */
    public function show(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $goal = CoachingGoal::where('user_id', $user->id)->findOrFail($id);

        return response()->json($goal);
    }

    /**
     * Mettre à jour un objectif
     */
    public function update(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $goal = CoachingGoal::where('user_id', $user->id)->findOrFail($id);

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|string|max:255',
            'category' => 'nullable|in:fitness,mental,nutrition',
            'target' => 'sometimes|numeric|min:0',
            'current' => 'sometimes|numeric|min:0',
            'unit' => 'sometimes|string|max:50',
            'deadline' => 'sometimes|date',
            'status' => 'nullable|in:pending,in_progress,completed,cancelled',
            'description' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Si current >= target, marquer comme complété
        if (isset($request->current) && $request->current >= ($request->target ?? $goal->target)) {
            $request->merge(['status' => 'completed']);
        }

        $goal->update($request->only([
            'title',
            'category',
            'target',
            'current',
            'unit',
            'deadline',
            'status',
            'description',
        ]));

        return response()->json([
            'message' => 'Objectif mis à jour avec succès',
            'goal' => $goal,
        ]);
    }

    /**
     * Supprimer un objectif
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

        $goal = CoachingGoal::where('user_id', $user->id)->findOrFail($id);
        $goal->delete();

        return response()->json([
            'message' => 'Objectif supprimé avec succès',
        ]);
    }
}

