<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AppFeedback;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class FeedbackController extends Controller
{
    /**
     * Récupérer les avis de l'utilisateur connecté
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        $feedbacks = AppFeedback::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($feedbacks);
    }

    /**
     * Créer un nouvel avis
     */
    public function store(Request $request)
    {
        $user = $request->user();

        $validator = Validator::make($request->all(), [
            'rating' => 'nullable|integer|min:0|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Vérifier qu'au moins rating ou comment est fourni
        if (!$request->rating && (!$request->comment || trim($request->comment) === '')) {
            return response()->json([
                'message' => 'Veuillez fournir au moins une note ou un commentaire',
            ], 422);
        }

        $feedback = AppFeedback::create([
            'user_id' => $user->id,
            'rating' => $request->rating ?? 0,
            'comment' => $request->comment ? trim($request->comment) : null,
        ]);

        return response()->json([
            'message' => 'Merci pour votre retour ! Votre avis a été enregistré.',
            'feedback' => $feedback->load('user:id,first_name,last_name,username,email'),
        ], 201);
    }

    /**
     * Supprimer un avis (seulement le sien)
     */
    public function destroy(Request $request, $id)
    {
        $user = $request->user();

        $feedback = AppFeedback::where('id', $id)
            ->where('user_id', $user->id)
            ->firstOrFail();

        $feedback->delete();

        return response()->json([
            'message' => 'Avis supprimé avec succès',
        ]);
    }

    // ==================== MÉTHODES ADMIN ====================

    /**
     * Liste tous les avis (admin uniquement)
     */
    public function adminIndex(Request $request)
    {
        $user = $request->user();
        
        if (!$user->isAdmin()) {
            return response()->json([
                'message' => 'Accès refusé. Administrateur requis.',
            ], 403);
        }

        $feedbacks = AppFeedback::with('user:id,first_name,last_name,username,email')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($feedbacks);
    }

    /**
     * Obtenir les statistiques des avis (admin uniquement)
     */
    public function statistics(Request $request)
    {
        $user = $request->user();
        
        if (!$user->isAdmin()) {
            return response()->json([
                'message' => 'Accès refusé. Administrateur requis.',
            ], 403);
        }

        $stats = [
            'total' => AppFeedback::count(),
            'average_rating' => round(AppFeedback::where('rating', '>', 0)->avg('rating') ?? 0, 2),
            'with_comments' => AppFeedback::whereNotNull('comment')->where('comment', '!=', '')->count(),
            'by_rating' => AppFeedback::select('rating', DB::raw('count(*) as count'))
                ->where('rating', '>', 0)
                ->groupBy('rating')
                ->orderBy('rating', 'desc')
                ->get(),
            'recent_count' => AppFeedback::where('created_at', '>=', now()->subDays(7))->count(),
        ];

        return response()->json($stats);
    }

    /**
     * Supprimer un avis (admin peut supprimer n'importe quel avis)
     */
    public function adminDestroy(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user->isAdmin()) {
            return response()->json([
                'message' => 'Accès refusé. Administrateur requis.',
            ], 403);
        }

        $feedback = AppFeedback::findOrFail($id);
        $feedback->delete();

        return response()->json([
            'message' => 'Avis supprimé avec succès',
        ]);
    }
}

