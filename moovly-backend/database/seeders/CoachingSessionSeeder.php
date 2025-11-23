<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\CoachingSession;
use App\Models\UserSubscription;
use Carbon\Carbon;

class CoachingSessionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Trouver un utilisateur Premium
        $premiumUser = User::whereHas('subscriptions', function($q) {
            $q->where('status', 'Actif')
              ->where('end_date', '>=', now())
              ->whereHas('subscription', function($sq) {
                  $sq->where('name', 'Premium');
              });
        })->first();

        if (!$premiumUser) {
            $this->command->warn('Aucun utilisateur Premium trouvé. Créez un abonnement Premium pour tester le coaching.');
            return;
        }

        // Créer quelques sessions de coaching
        $sessions = [
            [
                'title' => 'Session Fitness - Plan d\'entraînement personnalisé',
                'description' => 'Évaluation de votre condition physique et création d\'un plan d\'entraînement adapté à vos objectifs.',
                'type' => 'fitness',
                'status' => 'scheduled',
                'scheduled_at' => Carbon::now()->addDays(2)->setTime(10, 0),
                'goals' => [
                    'Améliorer la force',
                    'Augmenter l\'endurance',
                    'Perdre 5kg en 3 mois'
                ],
                'duration_minutes' => 60,
            ],
            [
                'title' => 'Session Nutrition - Plan alimentaire équilibré',
                'description' => 'Création d\'un plan nutritionnel personnalisé selon vos besoins et objectifs.',
                'type' => 'nutrition',
                'status' => 'completed',
                'scheduled_at' => Carbon::now()->subDays(5)->setTime(14, 0),
                'completed_at' => Carbon::now()->subDays(5)->setTime(15, 0),
                'goals' => [
                    'Adopter une alimentation équilibrée',
                    'Réduire les sucres raffinés',
                    'Augmenter l\'apport en protéines'
                ],
                'notes' => 'Excellent progrès ! Le plan nutritionnel est bien suivi. Continuez ainsi.',
                'progress' => [
                    'objectifs_atteints' => 2,
                    'objectifs_totaux' => 3,
                    'satisfaction' => 5
                ],
                'duration_minutes' => 45,
            ],
            [
                'title' => 'Session Mental - Motivation et bien-être',
                'description' => 'Séance de coaching mental pour améliorer votre motivation et votre bien-être général.',
                'type' => 'mental',
                'status' => 'in_progress',
                'scheduled_at' => Carbon::now()->setTime(16, 0),
                'goals' => [
                    'Améliorer la motivation',
                    'Réduire le stress',
                    'Développer la confiance en soi'
                ],
                'duration_minutes' => 30,
            ],
            [
                'title' => 'Session Générale - Bilan mensuel',
                'description' => 'Bilan complet de votre progression et ajustement des objectifs.',
                'type' => 'general',
                'status' => 'scheduled',
                'scheduled_at' => Carbon::now()->addDays(7)->setTime(11, 0),
                'goals' => [
                    'Faire le point sur la progression',
                    'Ajuster les objectifs',
                    'Planifier le mois suivant'
                ],
                'duration_minutes' => 60,
            ],
        ];

        foreach ($sessions as $sessionData) {
            CoachingSession::create(array_merge($sessionData, [
                'user_id' => $premiumUser->id,
            ]));
        }

        $this->command->info('Sessions de coaching créées avec succès pour ' . $premiumUser->email);
    }
}
