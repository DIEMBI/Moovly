<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class AppNotification extends Notification implements ShouldQueue
{
    use Queueable;

    protected $notification;

    /**
     * Create a new notification instance.
     */
    public function __construct($notification)
    {
        $this->notification = $notification;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        $channels = ['database'];
        
        // Vérifier les préférences de l'utilisateur
        $preferences = $notifiable->notificationPreferences;
        
        if ($preferences && $preferences->email_enabled) {
            // Vérifier si ce type de notification est activé
            $notificationType = $this->getNotificationType($this->notification->type);
            
            if ($this->isNotificationTypeEnabled($preferences, $notificationType)) {
                $channels[] = 'mail';
            }
        }
        
        return $channels;
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
                    ->subject($this->notification->title)
                    ->line($this->notification->message)
                    ->action('Voir dans l\'application', url('/notifications'))
                    ->line('Merci d\'utiliser notre application!');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'id' => $this->notification->id,
            'title' => $this->notification->title,
            'message' => $this->notification->message,
            'type' => $this->notification->type,
            'created_at' => $this->notification->created_at,
        ];
    }

    /**
     * Déterminer le type de notification pour les préférences
     */
    private function getNotificationType($type)
    {
        $mapping = [
            'community' => 'community_notifications',
            'video' => 'workout_reminders',
            'update' => 'workout_reminders', // Les mises à jour utilisent les rappels d'entraînement
            'success' => 'workout_reminders', // Les succès utilisent les rappels d'entraînement
            'warning' => 'subscription_expiry', // Les avertissements peuvent être liés à l'abonnement
        ];
        
        return $mapping[$type] ?? 'workout_reminders';
    }

    /**
     * Vérifier si un type de notification est activé
     */
    private function isNotificationTypeEnabled($preferences, $type)
    {
        // Vérifier si le type existe dans les préférences
        if (!isset($preferences->$type)) {
            return true; // Par défaut, activé si le champ n'existe pas
        }
        return $preferences->$type ?? true;
    }
}

