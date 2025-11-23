<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\NutritionPlan;
use Carbon\Carbon;

class NutritionPlanSeeder extends Seeder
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
            $this->command->warn('Aucun utilisateur Premium trouvé. Créez un abonnement Premium pour tester la nutrition.');
            return;
        }

        // Créer quelques plans nutritionnels
        $plans = [
            [
                'title' => 'Plan Perte de Poids - 2000 calories',
                'description' => 'Plan nutritionnel équilibré pour une perte de poids saine et progressive.',
                'type' => 'weight_loss',
                'status' => 'active',
                'target_calories' => 2000,
                'target_protein' => 150,
                'target_carbs' => 200,
                'target_fats' => 65,
                'meals' => [
                    'breakfast' => 'Petit-déjeuner équilibré',
                    'lunch' => 'Déjeuner protéiné',
                    'dinner' => 'Dîner léger',
                    'snacks' => 'Collations saines'
                ],
                'daily_meals' => [
                    'breakfast' => [
                        'name' => 'Oeufs brouillés avec légumes',
                        'calories' => 350,
                        'protein' => 25,
                        'carbs' => 15,
                        'fats' => 20
                    ],
                    'lunch' => [
                        'name' => 'Poulet grillé avec riz et légumes',
                        'calories' => 600,
                        'protein' => 50,
                        'carbs' => 60,
                        'fats' => 20
                    ],
                    'dinner' => [
                        'name' => 'Saumon avec quinoa et brocoli',
                        'calories' => 550,
                        'protein' => 40,
                        'carbs' => 50,
                        'fats' => 20
                    ],
                    'snacks' => [
                        'name' => 'Yaourt grec et fruits',
                        'calories' => 200,
                        'protein' => 15,
                        'carbs' => 25,
                        'fats' => 5
                    ]
                ],
                'start_date' => Carbon::now()->subDays(7),
                'duration_weeks' => 12,
                'notes' => 'Suivre le plan quotidiennement et ajuster selon les résultats.',
            ],
            [
                'title' => 'Plan Prise de Masse - 3000 calories',
                'description' => 'Plan nutritionnel riche en protéines pour la prise de masse musculaire.',
                'type' => 'muscle_gain',
                'status' => 'active',
                'target_calories' => 3000,
                'target_protein' => 200,
                'target_carbs' => 350,
                'target_fats' => 85,
                'meals' => [
                    'breakfast' => 'Petit-déjeuner riche en protéines',
                    'lunch' => 'Déjeuner copieux',
                    'dinner' => 'Dîner équilibré',
                    'snacks' => 'Collations protéinées'
                ],
                'start_date' => Carbon::now()->subDays(3),
                'duration_weeks' => 16,
                'notes' => 'Augmenter progressivement les portions si nécessaire.',
            ],
            [
                'title' => 'Plan Maintien - 2500 calories',
                'description' => 'Plan nutritionnel pour maintenir le poids actuel et la santé.',
                'type' => 'maintenance',
                'status' => 'completed',
                'target_calories' => 2500,
                'target_protein' => 175,
                'target_carbs' => 275,
                'target_fats' => 75,
                'start_date' => Carbon::now()->subDays(30),
                'end_date' => Carbon::now()->subDays(7),
                'duration_weeks' => 4,
                'progress' => [
                    Carbon::now()->subDays(30)->toDateString() => [
                        'calories_consumed' => 2450,
                        'protein' => 170,
                        'carbs' => 270,
                        'fats' => 73,
                        'weight' => 75.5
                    ],
                    Carbon::now()->subDays(20)->toDateString() => [
                        'calories_consumed' => 2520,
                        'protein' => 178,
                        'carbs' => 280,
                        'fats' => 76,
                        'weight' => 75.3
                    ],
                ],
                'notes' => 'Plan complété avec succès. Poids maintenu stable.',
            ],
            [
                'title' => 'Plan Performance Sportive',
                'description' => 'Plan nutritionnel optimisé pour les performances sportives.',
                'type' => 'performance',
                'status' => 'active',
                'target_calories' => 2800,
                'target_protein' => 180,
                'target_carbs' => 400,
                'target_fats' => 70,
                'start_date' => Carbon::now(),
                'duration_weeks' => 8,
                'notes' => 'Adapter selon l\'intensité des entraînements.',
            ],
        ];

        foreach ($plans as $planData) {
            NutritionPlan::create(array_merge($planData, [
                'user_id' => $premiumUser->id,
            ]));
        }

        $this->command->info('Plans nutritionnels créés avec succès pour ' . $premiumUser->email);
    }
}
