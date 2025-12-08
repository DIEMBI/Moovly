<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use App\Models\User;
use App\Notifications\AppNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        
        // Déterminer le type d'abonnement de l'utilisateur
        $userSubscriptionType = $this->getUserSubscriptionType($user);
        
        // Récupérer les notifications pour cet utilisateur
        // Soit des notifications personnelles (user_id = user->id)
        // Soit des notifications globales qui correspondent à son type d'abonnement
        $notifications = Notification::where(function($query) use ($user, $userSubscriptionType) {
            $query->where('user_id', $user->id)
                  ->orWhere(function($q) use ($userSubscriptionType) {
                      $q->whereNull('user_id')
                        ->where(function($subQ) use ($userSubscriptionType) {
                            $subQ->where('target_subscription_type', 'all')
                                 ->orWhere('target_subscription_type', $userSubscriptionType);
                        });
                  });
        })
        ->orderBy('created_at', 'desc')
        ->get();

        return response()->json($notifications);
    }
    
    /**
     * Obtenir le type d'abonnement de l'utilisateur
     */
    private function getUserSubscriptionType($user)
    {
        if ($user->isAdmin()) {
            return 'all'; // Les admins voient toutes les notifications
        }
        
        $subscription = $user->getActiveSubscription();
        
        if (!$subscription || !$subscription->subscription) {
            return 'free'; // Utilisateur gratuit
        }
        
        $subscriptionName = strtolower($subscription->subscription->name);
        
        if ($subscriptionName === 'premium') {
            return 'premium';
        } elseif ($subscriptionName === 'basic') {
            return 'basic';
        }
        
        return 'free';
    }

    public function unread(Request $request)
    {
        $user = $request->user();
        
        // Déterminer le type d'abonnement de l'utilisateur
        $userSubscriptionType = $this->getUserSubscriptionType($user);
        
        // Récupérer les notifications non lues
        $notifications = Notification::where(function($query) use ($user, $userSubscriptionType) {
            $query->where('user_id', $user->id)
                  ->orWhere(function($q) use ($userSubscriptionType) {
                      $q->whereNull('user_id')
                        ->where(function($subQ) use ($userSubscriptionType) {
                            $subQ->where('target_subscription_type', 'all')
                                 ->orWhere('target_subscription_type', $userSubscriptionType);
                        });
                  });
        })
        ->where('is_read', false)
        ->orderBy('created_at', 'desc')
        ->get();

        return response()->json($notifications);
    }

    public function markAsRead(Request $request, $id)
    {
        $user = $request->user();
        
        // Déterminer le type d'abonnement de l'utilisateur
        $userSubscriptionType = $this->getUserSubscriptionType($user);
        
        // Récupérer la notification (personnelle ou globale)
        $notification = Notification::where('id', $id)
            ->where(function($query) use ($user, $userSubscriptionType) {
                $query->where('user_id', $user->id)
                      ->orWhere(function($q) use ($userSubscriptionType) {
                          $q->whereNull('user_id')
                            ->where(function($subQ) use ($userSubscriptionType) {
                                $subQ->where('target_subscription_type', 'all')
                                     ->orWhere('target_subscription_type', $userSubscriptionType);
                            });
                      });
            })
            ->firstOrFail();

        $notification->update([
            'is_read' => true,
            'read_at' => now(),
        ]);

        return response()->json([
            'message' => 'Notification marquée comme lue',
            'notification' => $notification,
        ]);
    }

    public function markAllAsRead(Request $request)
    {
        $user = $request->user();
        
        // Déterminer le type d'abonnement de l'utilisateur
        $userSubscriptionType = $this->getUserSubscriptionType($user);
        
        // Marquer toutes les notifications (personnelles et globales) comme lues
        Notification::where(function($query) use ($user, $userSubscriptionType) {
            $query->where('user_id', $user->id)
                  ->orWhere(function($q) use ($userSubscriptionType) {
                      $q->whereNull('user_id')
                        ->where(function($subQ) use ($userSubscriptionType) {
                            $subQ->where('target_subscription_type', 'all')
                                 ->orWhere('target_subscription_type', $userSubscriptionType);
                        });
                  });
        })
        ->where('is_read', false)
        ->update([
            'is_read' => true,
            'read_at' => now(),
        ]);

        return response()->json([
            'message' => 'Toutes les notifications ont été marquées comme lues',
        ]);
    }

    public function count(Request $request)
    {
        $user = $request->user();
        
        // Déterminer le type d'abonnement de l'utilisateur
        $userSubscriptionType = $this->getUserSubscriptionType($user);
        
        // Compter les notifications non lues
        $count = Notification::where(function($query) use ($user, $userSubscriptionType) {
            $query->where('user_id', $user->id)
                  ->orWhere(function($q) use ($userSubscriptionType) {
                      $q->whereNull('user_id')
                        ->where(function($subQ) use ($userSubscriptionType) {
                            $subQ->where('target_subscription_type', 'all')
                                 ->orWhere('target_subscription_type', $userSubscriptionType);
                        });
                  });
        })
        ->where('is_read', false)
        ->count();

        return response()->json(['count' => $count]);
    }
    
    // ==================== MÉTHODES ADMIN ====================
    
    /**
     * Liste toutes les notifications (admin uniquement)
     */
    public function adminIndex(Request $request)
    {
        $user = $request->user();
        
        if (!$user->isAdmin()) {
            return response()->json([
                'message' => 'Accès refusé. Administrateur requis.',
            ], 403);
        }
        
        $notifications = Notification::with('user:id,name,email')
                                    ->orderBy('created_at', 'desc')
                                    ->paginate(20);
        
        return response()->json($notifications);
    }
    
    /**
     * Créer une nouvelle notification (admin uniquement)
     */
    public function store(Request $request)
    {
        $user = $request->user();
        
        if (!$user->isAdmin()) {
            return response()->json([
                'message' => 'Accès refusé. Administrateur requis.',
            ], 403);
        }
        
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'message' => 'required|string',
            'type' => 'required|in:success,info,warning,error,update,community,video',
            'target_subscription_type' => 'required|in:free,basic,premium,all',
            'user_id' => 'nullable|exists:users,id', // Si null, notification globale
        ]);
        
        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }
        
        // Si user_id est null, créer une notification globale pour tous les utilisateurs du type cible
        if ($request->user_id) {
            // Notification personnalisée pour un utilisateur spécifique
            $user = User::findOrFail($request->user_id);
            
            $notification = Notification::create([
                'user_id' => $request->user_id,
                'title' => $request->title,
                'message' => $request->message,
                'type' => $request->type,
                'target_subscription_type' => $request->target_subscription_type,
            ]);
            
            // Envoyer la notification par email si activé
            try {
                $user->notify(new AppNotification($notification));
            } catch (\Exception $e) {
                \Log::error('Erreur envoi email notification: ' . $e->getMessage());
            }
            
            return response()->json([
                'message' => 'Notification créée avec succès',
                'notification' => $notification->load('user:id,name,email'),
            ], 201);
        } else {
            // Notification globale : créer pour tous les utilisateurs du type cible
            $targetType = $request->target_subscription_type;
            
            // Récupérer les utilisateurs cibles
            $targetUsers = $this->getTargetUsers($targetType);
            
            $createdNotifications = [];
            $emailsSent = 0;
            
            DB::transaction(function() use ($request, $targetUsers, &$createdNotifications, &$emailsSent) {
                foreach ($targetUsers as $targetUser) {
                    $notification = Notification::create([
                        'user_id' => $targetUser->id,
                        'title' => $request->title,
                        'message' => $request->message,
                        'type' => $request->type,
                        'target_subscription_type' => $request->target_subscription_type,
                    ]);
                    $createdNotifications[] = $notification;
                    
                    // Envoyer la notification par email si activé
                    try {
                        $targetUser->notify(new AppNotification($notification));
                        $emailsSent++;
                    } catch (\Exception $e) {
                        \Log::error('Erreur envoi email notification: ' . $e->getMessage());
                    }
                }
            });
            
            return response()->json([
                'message' => "Notification créée pour {$targetUsers->count()} utilisateur(s)",
                'notifications_count' => count($createdNotifications),
                'emails_sent' => $emailsSent,
            ], 201);
        }
    }
    
    /**
     * Obtenir les utilisateurs cibles selon le type d'abonnement
     */
    private function getTargetUsers($targetType)
    {
        if ($targetType === 'all') {
            return User::where('role', '!=', 'admin')->get();
        }
        
        // Si c'est 'free', récupérer les utilisateurs sans abonnement actif
        if ($targetType === 'free') {
            $usersWithSubscription = DB::table('user_subscriptions')
                ->where('status', 'Actif')
                ->where('end_date', '>=', now())
                ->pluck('user_id');
            
            return User::where('role', '!=', 'admin')
                      ->whereNotIn('id', $usersWithSubscription)
                      ->get();
        }
        
        // Pour basic et premium, récupérer les utilisateurs avec l'abonnement actif correspondant
        $subscriptionIds = DB::table('subscriptions')
            ->whereRaw('LOWER(name) = ?', [strtolower($targetType)])
            ->pluck('id');
        
        $userIds = DB::table('user_subscriptions')
            ->whereIn('subscription_id', $subscriptionIds)
            ->where('status', 'Actif')
            ->where('end_date', '>=', now())
            ->pluck('user_id');
        
        return User::where('role', '!=', 'admin')
                  ->whereIn('id', $userIds)
                  ->get();
    }
    
    /**
     * Mettre à jour une notification (admin uniquement)
     */
    public function update(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user->isAdmin()) {
            return response()->json([
                'message' => 'Accès refusé. Administrateur requis.',
            ], 403);
        }
        
        $notification = Notification::findOrFail($id);
        
        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|string|max:255',
            'message' => 'sometimes|string',
            'type' => 'sometimes|in:success,info,warning,error,update,community,video',
            'target_subscription_type' => 'sometimes|in:free,basic,premium,all',
        ]);
        
        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }
        
        $notification->update($request->only([
            'title',
            'message',
            'type',
            'target_subscription_type',
        ]));
        
        return response()->json([
            'message' => 'Notification mise à jour avec succès',
            'notification' => $notification->load('user:id,name,email'),
        ]);
    }
    
    /**
     * Supprimer une notification (admin uniquement)
     */
    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        
        if (!$user->isAdmin()) {
            return response()->json([
                'message' => 'Accès refusé. Administrateur requis.',
            ], 403);
        }
        
        $notification = Notification::findOrFail($id);
        $notification->delete();
        
        return response()->json([
            'message' => 'Notification supprimée avec succès',
        ]);
    }
    
    /**
     * Obtenir les statistiques des notifications (admin uniquement)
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
            'total' => Notification::count(),
            'unread' => Notification::where('is_read', false)->count(),
            'read' => Notification::where('is_read', true)->count(),
            'by_type' => Notification::select('type', DB::raw('count(*) as count'))
                                    ->groupBy('type')
                                    ->get(),
            'by_subscription_type' => Notification::select('target_subscription_type', DB::raw('count(*) as count'))
                                                ->groupBy('target_subscription_type')
                                                ->get(),
        ];
        
        return response()->json($stats);
    }
}
