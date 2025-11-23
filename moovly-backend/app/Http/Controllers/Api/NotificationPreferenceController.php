<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserNotificationPreference;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotificationPreferenceController extends Controller
{
    /**
     * Obtenir les préférences de notifications de l'utilisateur
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        $preferences = UserNotificationPreference::firstOrCreate(
            ['user_id' => $user->id],
            [
                'email_enabled' => false,
                'push_enabled' => true,
                'workout_reminders' => true,
                'community_notifications' => true,
                'subscription_expiry' => true,
            ]
        );
        
        // Ajouter le type d'abonnement de l'utilisateur pour le frontend
        $subscription = $user->getActiveSubscription();
        $subscriptionType = 'free';
        if ($user->isAdmin()) {
            $subscriptionType = 'admin';
        } elseif ($subscription && $subscription->subscription) {
            $subscriptionType = strtolower($subscription->subscription->name);
        }
        
        return response()->json([
            ...$preferences->toArray(),
            'subscription_type' => $subscriptionType,
        ]);
    }

    /**
     * Mettre à jour les préférences de notifications
     */
    public function update(Request $request)
    {
        $user = $request->user();
        
        $validator = Validator::make($request->all(), [
            'email_enabled' => 'sometimes|boolean',
            'push_enabled' => 'sometimes|boolean',
            'workout_reminders' => 'sometimes|boolean',
            'community_notifications' => 'sometimes|boolean',
            'subscription_expiry' => 'sometimes|boolean',
        ]);
        
        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }
        
        $preferences = UserNotificationPreference::updateOrCreate(
            ['user_id' => $user->id],
            $request->only([
                'email_enabled',
                'push_enabled',
                'workout_reminders',
                'community_notifications',
                'subscription_expiry',
            ])
        );
        
        return response()->json([
            'message' => 'Préférences mises à jour avec succès',
            'preferences' => $preferences,
        ]);
    }
}

