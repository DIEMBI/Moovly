<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasSubscription
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  $feature  La fonctionnalité requise (premium, basic, etc.)
     */
    public function handle(Request $request, Closure $next, string $feature = 'premium'): Response
    {
        $user = $request->user();

        if (!$user) {
            return response()->json([
                'message' => 'Non authentifié',
            ], 401);
        }

        // Les admins ont accès à tout
        if ($user->isAdmin()) {
            return $next($request);
        }

        // Vérifier selon le type de fonctionnalité
        if ($feature === 'premium') {
            if (!$user->hasPremiumSubscription()) {
                return response()->json([
                    'message' => 'Cette fonctionnalité nécessite un abonnement Premium',
                ], 403);
            }
        } elseif ($feature === 'basic') {
            if (!$user->hasActiveSubscription()) {
                return response()->json([
                    'message' => 'Cette fonctionnalité nécessite un abonnement actif',
                ], 403);
            }
        } elseif ($feature === 'exclusive_videos') {
            if (!$user->canAccessExclusiveVideos()) {
                return response()->json([
                    'message' => 'Accès aux vidéos exclusives réservé aux abonnés Premium',
                ], 403);
            }
        }

        return $next($request);
    }
}
