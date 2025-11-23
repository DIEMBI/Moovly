<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::with(['subscriptions' => function($q) {
            $q->where('status', 'Actif')
              ->where('end_date', '>=', now())
              ->with('subscription')
              ->orderBy('created_at', 'desc')
              ->limit(1);
        }]);

        // Exclure les administrateurs de la liste
        $query->where(function($q) {
            $q->where('role', '!=', 'admin')
              ->orWhereNull('role');
        });

        // Recherche par nom, email ou username
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', '%' . $search . '%')
                  ->orWhere('username', 'like', '%' . $search . '%')
                  ->orWhere('email', 'like', '%' . $search . '%')
                  ->orWhere('first_name', 'like', '%' . $search . '%')
                  ->orWhere('last_name', 'like', '%' . $search . '%');
            });
        }

        // Filtre par niveau
        if ($request->has('level')) {
            $query->where('level', $request->level);
        }

        $users = $query->get()->map(function($user) {
            $userData = $user->toArray();
            
            // Ajouter le nom de l'abonnement actif
            $activeSubscription = $user->subscriptions->first();
            $userData['current_subscription'] = ($activeSubscription && $activeSubscription->subscription) 
                ? $activeSubscription->subscription->name 
                : 'Aucun';
            
            return $userData;
        });

        return response()->json($users);
    }

    public function show($id)
    {
        $user = User::with(['subscriptions.subscription', 'exercises', 'notifications'])
                    ->findOrFail($id);

        return response()->json($user);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);
        $currentUser = $request->user();

        $request->validate([
            'name' => 'sometimes|string|max:255',
            'first_name' => 'sometimes|string|max:255',
            'last_name' => 'sometimes|string|max:255',
            'email' => 'sometimes|string|email|max:255|unique:users,email,' . $id,
            'level' => 'sometimes|in:beginner,intermediate,advanced,elite,legend',
            'status' => 'sometimes|in:Actif,Inactif',
        ]);

        $updateData = $request->only([
            'name', 'first_name', 'last_name', 'email', 'level', 'status'
        ]);

        // Si un admin modifie le niveau, marquer comme défini manuellement
        if ($request->has('level') && $currentUser && $currentUser->isAdmin()) {
            $updateData['level_manually_set'] = true;
        }

        $user->update($updateData);

        return response()->json([
            'message' => 'Utilisateur mis à jour avec succès',
            'user' => $user,
        ]);
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'first_name' => 'sometimes|string|max:255',
            'last_name' => 'sometimes|string|max:255',
            'username' => 'sometimes|string|max:255|unique:users,username,' . $user->id,
            'email' => 'sometimes|string|email|max:255|unique:users,email,' . $user->id,
            'date_of_birth' => 'sometimes|date|before:today',
            'gender' => 'sometimes|in:male,female,other',
            'weight' => 'sometimes|numeric|min:0|max:500',
            'height' => 'sometimes|integer|min:0|max:300',
            'phone' => 'sometimes|string|max:20',
            'fitness_goal' => 'sometimes|in:weight_loss,muscle_gain,endurance,flexibility,general_fitness',
            'bio' => 'sometimes|string|max:500',
        ], [
            'date_of_birth.before' => 'La date de naissance doit être antérieure à aujourd\'hui.',
            'weight.numeric' => 'Le poids doit être un nombre.',
            'weight.min' => 'Le poids doit être supérieur à 0.',
            'weight.max' => 'Le poids ne peut pas dépasser 500 kg.',
            'height.integer' => 'La taille doit être un nombre entier.',
            'height.min' => 'La taille doit être supérieure à 0.',
            'height.max' => 'La taille ne peut pas dépasser 300 cm.',
            'fitness_goal.in' => 'L\'objectif de fitness sélectionné n\'est pas valide.',
        ]);

        $updateData = $request->only([
            'first_name', 'last_name', 'username', 'email',
            'date_of_birth', 'gender', 'weight', 'height',
            'phone', 'fitness_goal', 'bio'
        ]);

        // Mettre à jour le nom complet si prénom ou nom changent
        if (isset($updateData['first_name']) || isset($updateData['last_name'])) {
            $first_name = $updateData['first_name'] ?? $user->first_name;
            $last_name = $updateData['last_name'] ?? $user->last_name;
            $updateData['name'] = trim($first_name . ' ' . $last_name);
        }

        $user->update($updateData);

        return response()->json([
            'message' => 'Profil mis à jour avec succès',
            'user' => $user->fresh(),
        ]);
    }

    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json([
            'message' => 'Utilisateur supprimé avec succès',
        ]);
    }

    public function popular(Request $request)
    {
        $user = $request->user();
        
        // Vérifier que l'utilisateur a un abonnement actif (Basic ou Premium)
        if (!$user || (!$user->isAdmin() && !$user->hasActiveSubscription())) {
            return response()->json([
                'message' => 'Les utilisateurs populaires sont réservés aux abonnés. Veuillez souscrire à un abonnement Basic ou Premium pour accéder à cette fonctionnalité.',
                'upgrade_required' => true,
            ], 403);
        }
        
        // Filtrer uniquement les utilisateurs avec un abonnement Basic ou Premium actif
        $users = User::with(['subscriptions' => function($q) {
                        $q->where('status', 'Actif')
                          ->where('end_date', '>=', now())
                          ->with('subscription')
                          ->orderBy('created_at', 'desc')
                          ->limit(1);
                     }])
                     ->where(function($query) {
                        $query->where('role', '!=', 'admin')
                              ->orWhereNull('role');
                     })
                     ->whereHas('subscriptions', function($q) {
                         $q->where('status', 'Actif')
                           ->where('end_date', '>=', now())
                           ->whereHas('subscription', function($subQuery) {
                               $subQuery->whereIn('name', ['Basic', 'Premium']);
                           });
                     })
                     ->orderBy('points', 'desc')
                     ->orderBy('exercises_completed', 'desc')
                     ->limit(10)
                     ->get()
                     ->map(function($user) {
                         $userData = $user->toArray();
                         
                         // Ajouter le nom de l'abonnement actif
                         $activeSubscription = $user->subscriptions->first();
                         $userData['subscription_type'] = ($activeSubscription && $activeSubscription->subscription) 
                             ? $activeSubscription->subscription->name 
                             : null;
                         
                         return $userData;
                     });

        return response()->json($users);
    }

    /**
     * Obtenir les fonctionnalités disponibles pour l'utilisateur connecté
     */
    public function features(Request $request)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json([
                'is_free' => true,
                'features' => [
                    '3 vidéos gratuites par jour',
                    'Exercices niveau débutant',
                    'Suivi basique de progression',
                    'Preview des vidéos premium (30s)',
                ],
                'subscription_type' => 'free',
            ]);
        }

        // Vérifier si l'utilisateur est admin
        $isAdmin = $user->isAdmin();
        $isFree = $user->isFreeUser();
        $features = $user->getAvailableFeatures();
        $subscription = $user->getActiveSubscription();
        $todayViews = $user->getTodayVideoViewsCount();
        
        // Déterminer le type d'abonnement
        $subscriptionType = 'free';
        if ($isAdmin) {
            $subscriptionType = 'admin';
        } elseif ($subscription && $subscription->subscription) {
            $subscriptionType = strtolower($subscription->subscription->name);
        } elseif (!$isFree) {
            // Si l'utilisateur n'est pas gratuit mais n'a pas d'abonnement actif
            $subscriptionType = 'expired';
        }
        
        \Log::info('UserController::features', [
            'user_id' => $user->id,
            'is_admin' => $isAdmin,
            'is_free' => $isFree,
            'subscription_type' => $subscriptionType,
            'today_video_views' => $todayViews,
            'video_views_count' => $user->videoViews()->count(),
            'today_views_count' => $user->videoViews()
                ->whereBetween('viewed_at', [now()->startOfDay(), now()->endOfDay()])
                ->count(),
        ]);

        return response()->json([
            'is_free' => $isFree,
            'features' => $features,
            'subscription_type' => $subscriptionType,
            'can_watch_video' => $user->canWatchVideo(),
            'today_video_views' => $todayViews,
            'video_limit' => $isFree ? 3 : null,
        ]);
    }

    /**
     * Obtenir les seuils de points pour chaque niveau
     */
    public function levelThresholds()
    {
        return response()->json([
            'thresholds' => User::getLevelThresholds(),
            'message' => 'Seuils de points pour chaque niveau',
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'username' => 'required|string|max:255|unique:users,username',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
            'level' => 'sometimes|in:beginner,intermediate,advanced,elite,legend',
            'status' => 'sometimes|in:Actif,Inactif',
        ], [
            'first_name.required' => 'Le prénom est requis.',
            'last_name.required' => 'Le nom est requis.',
            'username.required' => 'Le nom d\'utilisateur est requis.',
            'username.unique' => 'Ce nom d\'utilisateur est déjà pris.',
            'email.required' => 'L\'email est requis.',
            'email.email' => 'Veuillez entrer un email valide.',
            'email.unique' => 'Cet email est déjà utilisé.',
            'password.required' => 'Le mot de passe est requis.',
            'password.min' => 'Le mot de passe doit contenir au moins 6 caractères.',
        ]);

        $user = User::create([
            'first_name' => $request->first_name,
            'last_name' => $request->last_name,
            'name' => $request->first_name . ' ' . $request->last_name,
            'username' => $request->username,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'level' => $request->level ?? 'beginner',
            'points' => 0,
            'progress' => 0,
            'exercises_completed' => 0,
            'performance_score' => 0,
            'status' => $request->status ?? 'Actif',
        ]);

        return response()->json([
            'message' => 'Utilisateur créé avec succès',
            'user' => $user,
        ], 201);
    }
}
