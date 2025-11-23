<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CoachingSession;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CoachingController extends Controller
{
    /**
     * Afficher la liste des sessions de coaching de l'utilisateur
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

        $query = CoachingSession::where('user_id', $user->id);

        // Filtres optionnels
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        if ($request->has('upcoming') && $request->upcoming) {
            $query->upcoming();
        }

        $sessions = $query->orderBy('scheduled_at', 'desc')->get();

        return response()->json($sessions);
    }

    /**
     * Créer une nouvelle session de coaching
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
            'description' => 'nullable|string',
            'type' => 'nullable|in:fitness,nutrition,mental,general',
            'scheduled_at' => 'required|date|after:now',
            'goals' => 'nullable|array',
            'duration_minutes' => 'nullable|integer|min:15|max:300',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $session = CoachingSession::create([
            'user_id' => $user->id,
            'title' => $request->title,
            'description' => $request->description,
            'type' => $request->type ?? 'general',
            'status' => 'scheduled',
            'scheduled_at' => $request->scheduled_at,
            'goals' => $request->goals,
            'duration_minutes' => $request->duration_minutes ?? 60,
        ]);

        return response()->json([
            'message' => 'Session de coaching créée avec succès',
            'session' => $session->load('user:id,name,email'),
        ], 201);
    }

    /**
     * Afficher une session de coaching spécifique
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

        $session = CoachingSession::where('user_id', $user->id)->findOrFail($id);

        return response()->json($session->load('user:id,name,email'));
    }

    /**
     * Mettre à jour une session de coaching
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

        $session = CoachingSession::where('user_id', $user->id)->findOrFail($id);

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'type' => 'nullable|in:fitness,nutrition,mental,general',
            'status' => 'nullable|in:scheduled,in_progress,completed,cancelled',
            'scheduled_at' => 'nullable|date',
            'completed_at' => 'nullable|date',
            'notes' => 'nullable|string',
            'goals' => 'nullable|array',
            'progress' => 'nullable|array',
            'duration_minutes' => 'nullable|integer|min:15|max:300',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $session->update($request->only([
            'title',
            'description',
            'type',
            'status',
            'scheduled_at',
            'completed_at',
            'notes',
            'goals',
            'progress',
            'duration_minutes',
        ]));

        return response()->json([
            'message' => 'Session de coaching mise à jour avec succès',
            'session' => $session->load('user:id,name,email'),
        ]);
    }

    /**
     * Supprimer une session de coaching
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

        $session = CoachingSession::where('user_id', $user->id)->findOrFail($id);
        $session->delete();

        return response()->json([
            'message' => 'Session de coaching supprimée avec succès',
        ]);
    }

    /**
     * Marquer une session comme complétée
     */
    public function complete(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $session = CoachingSession::where('user_id', $user->id)->findOrFail($id);

        $validator = Validator::make($request->all(), [
            'notes' => 'nullable|string',
            'progress' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $session->update([
            'status' => 'completed',
            'completed_at' => now(),
            'notes' => $request->notes ?? $session->notes,
            'progress' => $request->progress ?? $session->progress,
        ]);

        return response()->json([
            'message' => 'Session de coaching complétée avec succès',
            'session' => $session->load('user:id,name,email'),
        ]);
    }

    /**
     * Obtenir les statistiques de coaching de l'utilisateur
     */
    public function statistics(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès au coaching personnalisé
        if (!$user->canAccessPersonalizedCoaching()) {
            return response()->json([
                'message' => 'Le coaching personnalisé est réservé aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $totalSessions = CoachingSession::where('user_id', $user->id)->count();
        $completedSessions = CoachingSession::where('user_id', $user->id)->where('status', 'completed')->count();
        $upcomingSessions = CoachingSession::where('user_id', $user->id)->upcoming()->count();
        $inProgressSessions = CoachingSession::where('user_id', $user->id)->where('status', 'in_progress')->count();

        return response()->json([
            'total_sessions' => $totalSessions,
            'completed_sessions' => $completedSessions,
            'upcoming_sessions' => $upcomingSessions,
            'in_progress_sessions' => $inProgressSessions,
            'completion_rate' => $totalSessions > 0 ? round(($completedSessions / $totalSessions) * 100, 2) : 0,
        ]);
    }
}
