<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Subscription;
use App\Models\UserSubscription;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SubscriptionController extends Controller
{
    public function index(Request $request)
    {
        // Pour les admins, permettre de voir tous les plans (actifs et inactifs)
        $user = $request->user();
        $showAll = $request->get('all', false);
        
        if ($user && $user->isAdmin() && $showAll) {
            $subscriptions = Subscription::orderBy('created_at', 'desc')->get();
        } else {
            $subscriptions = Subscription::where('is_active', true)->get();
        }

        return response()->json($subscriptions);
    }

    public function show($id)
    {
        $subscription = Subscription::findOrFail($id);

        return response()->json($subscription);
    }

    public function destroy($id)
    {
        $subscription = Subscription::findOrFail($id);

        // Vérifier si des utilisateurs ont cet abonnement actif
        $activeUsers = UserSubscription::where('subscription_id', $id)
            ->where('status', 'Actif')
            ->where('end_date', '>=', now())
            ->count();

        if ($activeUsers > 0) {
            return response()->json([
                'message' => 'Impossible de supprimer cet abonnement car ' . $activeUsers . ' utilisateur(s) l\'utilise(nt) actuellement. Veuillez d\'abord désactiver l\'abonnement.',
                'active_users_count' => $activeUsers,
            ], 422);
        }

        // Si des utilisateurs ont eu cet abonnement dans le passé, on peut le supprimer
        // car ils ne l'utilisent plus activement
        $subscription->delete();

        return response()->json([
            'message' => 'Abonnement supprimé avec succès',
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'features' => 'required',
            'duration_months' => 'sometimes|integer|min:1',
        ], [
            'name.required' => 'Le nom de l\'abonnement est requis.',
            'price.required' => 'Le prix est requis.',
            'price.numeric' => 'Le prix doit être un nombre.',
            'features.required' => 'Les fonctionnalités sont requises.',
        ]);

        $durationMonths = $request->duration_months ?? 1;
        $durationDays = $durationMonths * 30; // Approximation: 1 mois = 30 jours

        // Convertir features en tableau si c'est une chaîne ou un tableau JSON
        $features = $request->features;
        if (is_string($features)) {
            // Essayer de décoder JSON d'abord
            $decoded = json_decode($features, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $features = $decoded;
            } else {
                // Sinon, traiter comme une chaîne séparée par virgules
                $features = array_map('trim', explode(',', $features));
            }
        } elseif (!is_array($features)) {
            $features = [$features];
        }

        // Calculer le prix final si réduction fournie
        $originalPrice = $request->original_price ?? $request->price;
        $discountPercent = $request->discount_percent ?? 0;
        $finalPrice = $discountPercent > 0 
            ? $originalPrice * (1 - $discountPercent / 100)
            : $request->price;

        $subscription = Subscription::create([
            'name' => $request->name,
            'price' => $finalPrice,
            'original_price' => $request->original_price ?? null,
            'discount_percent' => $discountPercent,
            'promotion_name' => $request->promotion_name ?? null,
            'features' => $features,
            'duration_months' => $durationMonths,
            'duration_days' => $durationDays,
            'is_active' => true,
        ]);

        return response()->json([
            'message' => 'Abonnement créé avec succès',
            'subscription' => $subscription,
        ], 201);
    }

    public function userSubscriptions(Request $request)
    {
        $user = $request->user();
        
        $subscriptions = UserSubscription::with('subscription')
                                         ->where('user_id', $user->id)
                                         ->orderBy('created_at', 'desc')
                                         ->get();

        return response()->json($subscriptions);
    }

    public function currentSubscription(Request $request)
    {
        $user = $request->user();
        
        $subscription = UserSubscription::with('subscription')
                                       ->where('user_id', $user->id)
                                       ->where('status', 'Actif')
                                       ->where('end_date', '>=', now())
                                       ->first();

        return response()->json($subscription);
    }

    public function subscribe(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'subscription_id' => 'required|exists:subscriptions,id',
        ]);

        $subscription = Subscription::findOrFail($request->subscription_id);

        // Désactiver les autres abonnements actifs
        UserSubscription::where('user_id', $user->id)
                       ->where('status', 'Actif')
                       ->update(['status' => 'Annulé']);

        // Créer le nouvel abonnement
        $userSubscription = UserSubscription::create([
            'user_id' => $user->id,
            'subscription_id' => $subscription->id,
            'start_date' => now(),
            'end_date' => now()->addDays($subscription->duration_days),
            'status' => 'Actif',
            'auto_renew' => $request->auto_renew ?? false,
        ]);

        return response()->json([
            'message' => 'Abonnement créé avec succès',
            'subscription' => $userSubscription->load('subscription'),
        ], 201);
    }

    public function cancel(Request $request, $id)
    {
        $user = $request->user();
        
        $userSubscription = UserSubscription::where('id', $id)
                                           ->where('user_id', $user->id)
                                           ->firstOrFail();

        $userSubscription->update([
            'status' => 'Annulé',
            'auto_renew' => false,
        ]);

        return response()->json([
            'message' => 'Abonnement annulé avec succès',
        ]);
    }

    public function renew(Request $request, $id)
    {
        $user = $request->user();
        
        $userSubscription = UserSubscription::where('id', $id)
                                           ->where('user_id', $user->id)
                                           ->firstOrFail();

        $subscription = $userSubscription->subscription;
        
        // Sauvegarder les anciennes dates pour le log
        $oldStartDate = $userSubscription->start_date;
        $oldEndDate = $userSubscription->end_date;

        // Calculer les nouvelles dates
        // Si l'abonnement n'est pas encore expiré, prolonger à partir de la date d'expiration actuelle
        // Sinon, commencer à partir d'aujourd'hui
        $currentEndDate = \Carbon\Carbon::parse($userSubscription->end_date);
        $now = now();
        
        if ($currentEndDate->isFuture()) {
            // L'abonnement n'est pas encore expiré, prolonger à partir de la date d'expiration
            $newStartDate = $currentEndDate;
            $newEndDate = $currentEndDate->copy()->addDays($subscription->duration_days);
        } else {
            // L'abonnement est expiré, commencer à partir d'aujourd'hui
            $newStartDate = $now;
            $newEndDate = $now->copy()->addDays($subscription->duration_days);
        }

        $userSubscription->update([
            'start_date' => $newStartDate,
            'end_date' => $newEndDate,
            'status' => 'Actif',
        ]);

        // Recharger depuis la base de données pour être sûr d'avoir les bonnes dates
        $userSubscription->refresh();
        $userSubscription->load('subscription');

        \Log::info('Renouvellement abonnement', [
            'user_id' => $user->id,
            'subscription_id' => $id,
            'old_start' => $oldStartDate,
            'old_end' => $oldEndDate,
            'new_start' => $userSubscription->start_date,
            'new_end' => $userSubscription->end_date,
        ]);

        return response()->json([
            'message' => 'Abonnement renouvelé avec succès',
            'subscription' => $userSubscription,
        ]);
    }

    public function statistics()
    {
        // Récupérer les utilisateurs avec leurs abonnements actifs
        $activeSubscriptions = UserSubscription::with(['user', 'subscription'])
            ->where('status', 'Actif')
            ->where('end_date', '>=', now())
            ->whereHas('user', function($q) {
                $q->where(function($query) {
                    $query->where('role', '!=', 'admin')
                          ->orWhereNull('role');
                });
            })
            ->get();

        $usersWithSubscriptions = $activeSubscriptions->map(function($userSubscription) {
            return [
                'user_id' => $userSubscription->user_id,
                'user_name' => $userSubscription->user->name ?? $userSubscription->user->username,
                'user_email' => $userSubscription->user->email,
                'subscription_name' => $userSubscription->subscription->name ?? 'N/A',
                'subscription_price' => $userSubscription->subscription->price ?? 0,
                'start_date' => $userSubscription->start_date,
                'end_date' => $userSubscription->end_date,
            ];
        });

        // Calculer les statistiques
        $totalSubscribers = $activeSubscriptions->count();
        $premiumCount = 0;
        $basicCount = 0;
        
        foreach ($activeSubscriptions as $sub) {
            if ($sub->subscription) {
                $subscriptionName = $sub->subscription->name;
                if ($subscriptionName === 'Premium') {
                    $premiumCount++;
                } elseif ($subscriptionName === 'Basic') {
                    $basicCount++;
                }
            }
        }

        $stats = [
            'total_subscribers' => $totalSubscribers,
            'premium_count' => $premiumCount,
            'basic_count' => $basicCount,
            'users' => $usersWithSubscriptions,
        ];

        return response()->json($stats);
    }

    public function creationStatistics()
    {
        // Objectif mensuel par défaut : 5 plans par mois
        $monthlyGoal = 5;
        
        // Compter les plans créés ce mois
        $startOfMonth = now()->startOfMonth();
        $endOfMonth = now()->endOfMonth();
        
        $plansCreatedThisMonth = Subscription::whereBetween('created_at', [$startOfMonth, $endOfMonth])->count();
        
        // Calculer le pourcentage par rapport à l'objectif
        $plansCreatedPercent = $monthlyGoal > 0 
            ? min(100, round(($plansCreatedThisMonth / $monthlyGoal) * 100))
            : 0;
        
        // Calculer le pourcentage de l'objectif mensuel (basé sur le nombre de jours écoulés)
        $daysInMonth = now()->daysInMonth;
        $daysElapsed = now()->day;
        $monthlyGoalPercent = min(100, round(($daysElapsed / $daysInMonth) * 100));
        
        return response()->json([
            'plans_created_this_month' => $plansCreatedThisMonth,
            'monthly_goal' => $monthlyGoal,
            'plans_created_percent' => $plansCreatedPercent,
            'monthly_goal_percent' => $monthlyGoalPercent,
            'days_elapsed' => $daysElapsed,
            'days_in_month' => $daysInMonth,
        ]);
    }
}
