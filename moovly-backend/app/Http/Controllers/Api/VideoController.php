<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Video;
use App\Models\VideoRating;
use Illuminate\Http\Request;

class VideoController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Video::query();

        // Recherche
        if ($request->has('search')) {
            $query->where(function($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('instructor', 'like', '%' . $request->search . '%');
            });
        }

        // Filtre par catégorie
        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        // Filtre par statut
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Ne pas filtrer les vidéos exclusives dans la liste
        // Les utilisateurs gratuits doivent voir les vidéos premium pour pouvoir cliquer dessus
        // et obtenir le preview de 30 secondes
        // Le contrôle d'accès se fait dans la méthode show() quand ils cliquent sur une vidéo

        $videos = $query->orderBy('created_at', 'desc')->get();
        
        // Ajouter les informations de rating à chaque vidéo
        $videos = $videos->map(function($video) {
            return [
                ...$video->toArray(),
                'rating' => round($video->average_rating, 1),
                'reviews' => $video->ratings_count,
            ];
        });

        return response()->json($videos);
    }

    public function show(Request $request, $id)
    {
        $user = $request->user();
        $video = Video::findOrFail($id);
        
        \Log::info('VideoController::show', [
            'user_id' => $user ? $user->id : null,
            'video_id' => $video->id,
            'video_is_exclusive' => $video->is_exclusive,
            'user_is_free' => $user ? $user->isFreeUser() : null,
        ]);
        
        // Vérifier l'accès aux vidéos exclusives
        $isPreviewMode = false;
        if ($video->is_exclusive) {
            if (!$user) {
                return response()->json([
                    'message' => 'Cette vidéo est réservée aux abonnés Premium. Veuillez vous connecter.',
                ], 403);
            }
            
            if (!$user->canAccessExclusiveVideos()) {
                // Mode preview pour les utilisateurs gratuits : permettre l'accès mais avec limitation
                if ($user->isFreeUser()) {
                    $isPreviewMode = true;
                } else {
                    return response()->json([
                        'message' => 'Cette vidéo est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                    ], 403);
                }
            }
        }

        // Vérifier la limite de vidéos pour les utilisateurs gratuits (3/jour)
        // IMPORTANT: Seules les vidéos NON-EXCLUSIVES comptent dans la limite
        // Les vidéos premium (exclusives) ont un aperçu de 30s mais ne comptent pas dans la limite
        if ($user && $user->isFreeUser() && !$video->is_exclusive) {
            // Vérifier AVANT d'enregistrer la vue
            $currentViews = $user->getTodayVideoViewsCount();
            
            \Log::info('Enregistrement de la vue (vidéo non-exclusive)', [
                'user_id' => $user->id,
                'video_id' => $video->id,
                'current_views' => $currentViews,
            ]);
            
            if ($currentViews >= 3) {
                return response()->json([
                    'message' => 'Vous avez atteint votre limite quotidienne de 3 vidéos gratuites. Passez à Premium pour un accès illimité !',
                    'upgrade_required' => true,
                ], 403);
            }
            
            // Enregistrer la vue pour les utilisateurs gratuits (pour le comptage)
            // Chaque visionnage compte, même si c'est la même vidéo plusieurs fois
            // MAIS seulement pour les vidéos non-exclusives
            try {
                $view = \App\Models\UserVideoView::create([
                    'user_id' => $user->id,
                    'video_id' => $video->id,
                    'viewed_at' => now(),
                ]);
                
                \Log::info('Vue enregistrée avec succès (vidéo non-exclusive)', [
                    'view_id' => $view->id,
                    'user_id' => $user->id,
                    'video_id' => $video->id,
                ]);
            } catch (\Exception $e) {
                \Log::error('Erreur lors de l\'enregistrement de la vue', [
                    'error' => $e->getMessage(),
                    'user_id' => $user->id,
                    'video_id' => $video->id,
                ]);
            }
            
            // Recharger l'utilisateur pour avoir les données à jour
            $user->refresh();
        } else if ($user && $user->isFreeUser() && $video->is_exclusive) {
            // Pour les vidéos premium, on ne compte PAS la vue dans la limite
            // L'utilisateur peut voir l'aperçu de 30 secondes sans que ça compte
            \Log::info('Vidéo premium - aperçu de 30s (ne compte pas dans la limite)', [
                'user_id' => $user->id,
                'video_id' => $video->id,
            ]);
        }
        
        // Incrémenter les vues globales de la vidéo
        $video->increment('views');

        // Charger les informations de rating
        $video->load('ratings.user');
        $averageRating = $video->average_rating;
        $ratingsCount = $video->ratings_count;
        $userRating = $user ? $video->getUserRating($user->id) : null;

        // Si c'est le mode preview, retourner avec preview_mode
        if ($isPreviewMode) {
            return response()->json([
                'video' => $video,
                'preview_mode' => true,
                'preview_duration' => 30, // 30 secondes
                'message' => 'Aperçu de 30 secondes disponible. Passez à Premium pour voir la vidéo complète.',
                'rating' => round($averageRating, 1),
                'reviews' => $ratingsCount,
                'user_rating' => $userRating ? $userRating->rating : null,
            ]);
        }

        return response()->json([
            ...$video->toArray(),
            'rating' => round($averageRating, 1),
            'reviews' => $ratingsCount,
            'user_rating' => $userRating ? $userRating->rating : null,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'instructor' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'youtube_url' => 'required|string',
            'thumbnail' => 'nullable|string',
            'status' => 'nullable|in:published,draft',
            'is_exclusive' => 'nullable|boolean',
        ]);

        $video = Video::create($request->all());

        return response()->json([
            'message' => 'Vidéo créée avec succès',
            'video' => $video,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $video = Video::findOrFail($id);

        $request->validate([
            'title' => 'sometimes|string|max:255',
            'instructor' => 'sometimes|string|max:255',
            'category' => 'nullable|string|max:255',
            'youtube_url' => 'sometimes|string',
            'thumbnail' => 'nullable|string',
            'status' => 'sometimes|in:published,draft',
            'is_exclusive' => 'nullable|boolean',
        ]);

        // Préparer les données à mettre à jour
        $data = $request->only([
            'title',
            'instructor',
            'category',
            'youtube_url',
            'thumbnail',
            'status',
        ]);

        // Gérer is_exclusive explicitement pour s'assurer qu'il est bien un booléen
        if ($request->has('is_exclusive')) {
            $data['is_exclusive'] = filter_var($request->is_exclusive, FILTER_VALIDATE_BOOLEAN);
        }

        $video->update($data);

        // Recharger la vidéo pour avoir les données à jour
        $video->refresh();

        return response()->json([
            'message' => 'Vidéo mise à jour avec succès',
            'video' => $video,
        ]);
    }

    public function destroy(Request $request, $id)
    {
        \Log::info('VideoController::destroy', [
            'video_id' => $id,
            'user_id' => $request->user() ? $request->user()->id : null,
        ]);
        
        $video = Video::findOrFail($id);
        
        // Supprimer les relations associées (ratings, favorites, views)
        \App\Models\VideoRating::where('video_id', $video->id)->delete();
        \App\Models\UserVideoFavorite::where('video_id', $video->id)->delete();
        \App\Models\UserVideoView::where('video_id', $video->id)->delete();
        
        $video->delete();

        \Log::info('Vidéo supprimée avec succès', ['video_id' => $id]);

        return response()->json([
            'message' => 'Vidéo supprimée avec succès',
        ]);
    }

    public function popular(Request $request)
    {
        $user = $request->user();
        $query = Video::where('status', 'published');

        // Filtrer les vidéos exclusives selon l'abonnement
        if ($user) {
            if (!$user->canAccessExclusiveVideos()) {
                $query->where('is_exclusive', false);
            }
        } else {
            // Utilisateurs non connectés : seulement les vidéos de base
            $query->where('is_exclusive', false);
        }

        $videos = $query->orderBy('views', 'desc')
                       ->orderBy('likes', 'desc')
                       ->limit(10)
                       ->get();

        return response()->json($videos);
    }

    public function like($id)
    {
        $video = Video::findOrFail($id);
        $video->increment('likes');

        return response()->json([
            'message' => 'Vidéo aimée',
            'likes' => $video->likes,
        ]);
    }

    /**
     * Ajouter une vidéo aux favoris
     */
    public function addToFavorites(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json([
                'message' => 'Vous devez être connecté pour ajouter aux favoris',
            ], 401);
        }

        $video = Video::findOrFail($id);

        // Vérifier si la vidéo est déjà dans les favoris
        $existingFavorite = \App\Models\UserVideoFavorite::where('user_id', $user->id)
            ->where('video_id', $video->id)
            ->first();

        if ($existingFavorite) {
            return response()->json([
                'message' => 'Cette vidéo est déjà dans vos favoris',
                'is_favorite' => true,
            ], 200);
        }

        // Ajouter aux favoris
        \App\Models\UserVideoFavorite::create([
            'user_id' => $user->id,
            'video_id' => $video->id,
        ]);

        return response()->json([
            'message' => 'Vidéo ajoutée aux favoris',
            'is_favorite' => true,
        ], 201);
    }

    /**
     * Retirer une vidéo des favoris
     */
    public function removeFromFavorites(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json([
                'message' => 'Vous devez être connecté',
            ], 401);
        }

        $video = Video::findOrFail($id);

        $favorite = \App\Models\UserVideoFavorite::where('user_id', $user->id)
            ->where('video_id', $video->id)
            ->first();

        if (!$favorite) {
            return response()->json([
                'message' => 'Cette vidéo n\'est pas dans vos favoris',
                'is_favorite' => false,
            ], 404);
        }

        $favorite->delete();

        return response()->json([
            'message' => 'Vidéo retirée des favoris',
            'is_favorite' => false,
        ]);
    }

    /**
     * Toggle favoris (ajouter ou retirer)
     */
    public function toggleFavorite(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json([
                'message' => 'Vous devez être connecté pour gérer vos favoris',
            ], 401);
        }

        $video = Video::findOrFail($id);

        $favorite = \App\Models\UserVideoFavorite::where('user_id', $user->id)
            ->where('video_id', $video->id)
            ->first();

        if ($favorite) {
            $favorite->delete();
            $isFavorite = false;
            $message = 'Vidéo retirée des favoris';
        } else {
            \App\Models\UserVideoFavorite::create([
                'user_id' => $user->id,
                'video_id' => $video->id,
            ]);
            $isFavorite = true;
            $message = 'Vidéo ajoutée aux favoris';
        }

        return response()->json([
            'message' => $message,
            'is_favorite' => $isFavorite,
        ]);
    }

    /**
     * Vérifier si une vidéo est dans les favoris
     */
    public function checkFavorite(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json([
                'is_favorite' => false,
            ]);
        }

        $isFavorite = \App\Models\UserVideoFavorite::where('user_id', $user->id)
            ->where('video_id', $id)
            ->exists();

        return response()->json([
            'is_favorite' => $isFavorite,
        ]);
    }

    /**
     * Liste des vidéos favorites de l'utilisateur
     */
    public function favorites(Request $request)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json([
                'message' => 'Vous devez être connecté',
            ], 401);
        }

        $favorites = \App\Models\UserVideoFavorite::with('video')
            ->where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function($favorite) {
                return $favorite->video;
            })
            ->filter(function($video) {
                return $video !== null; // Retirer les vidéos supprimées
            })
            ->values(); // Réindexer le tableau

        return response()->json($favorites);
    }

    /**
     * Noter une vidéo
     */
    public function rate(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json([
                'message' => 'Vous devez être connecté pour noter une vidéo',
            ], 401);
        }

        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $video = Video::findOrFail($id);

        // Vérifier si l'utilisateur a déjà noté cette vidéo
        $existingRating = VideoRating::where('user_id', $user->id)
            ->where('video_id', $video->id)
            ->first();

        if ($existingRating) {
            // Mettre à jour la note existante
            $existingRating->update([
                'rating' => $request->rating,
                'comment' => $request->comment,
            ]);
            $rating = $existingRating;
            $message = 'Votre note a été mise à jour';
        } else {
            // Créer une nouvelle note
            $rating = VideoRating::create([
                'user_id' => $user->id,
                'video_id' => $video->id,
                'rating' => $request->rating,
                'comment' => $request->comment,
            ]);
            $message = 'Merci pour votre avis !';
        }

        // Recharger la vidéo pour avoir les nouvelles statistiques
        $video->refresh();
        $averageRating = $video->average_rating;
        $ratingsCount = $video->ratings_count;

        return response()->json([
            'message' => $message,
            'rating' => $rating,
            'average_rating' => round($averageRating, 1),
            'ratings_count' => $ratingsCount,
        ]);
    }

    /**
     * Obtenir les avis d'une vidéo
     */
    public function getRatings(Request $request, $id)
    {
        $video = Video::findOrFail($id);
        
        $ratings = VideoRating::with('user:id,first_name,last_name,username')
            ->where('video_id', $video->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'ratings' => $ratings,
            'average_rating' => round($video->average_rating, 1),
            'ratings_count' => $video->ratings_count,
        ]);
    }

    /**
     * Supprimer sa note
     */
    public function deleteRating(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json([
                'message' => 'Vous devez être connecté',
            ], 401);
        }

        $rating = VideoRating::where('user_id', $user->id)
            ->where('video_id', $id)
            ->first();

        if (!$rating) {
            return response()->json([
                'message' => 'Avis non trouvé',
            ], 404);
        }

        $rating->delete();

        // Recharger la vidéo pour avoir les nouvelles statistiques
        $video = Video::findOrFail($id);
        $video->refresh();
        $averageRating = $video->average_rating;
        $ratingsCount = $video->ratings_count;

        return response()->json([
            'message' => 'Votre avis a été supprimé',
            'average_rating' => round($averageRating, 1),
            'ratings_count' => $ratingsCount,
        ]);
    }
}
