<?php

namespace Database\Seeders;

use App\Models\Subscription;
use Illuminate\Database\Seeder;

class SubscriptionSeeder extends Seeder
{
    public function run(): void
    {
        // Plan gratuit (Free) - Pas besoin de créer un abonnement, c'est le défaut
        // Les utilisateurs sans abonnement ont automatiquement accès au plan gratuit
        
        Subscription::create([
            'name' => 'Basic',
            'description' => 'Plan de base avec accès aux fonctionnalités essentielles',
            'price' => 3000.00, // Prix abordable
            'currency' => 'FCFA',
            'duration_days' => 30,
            'features' => [
                'Accès aux vidéos de base',
                'Suivi des entraînements',
                'Support communautaire',
            ],
            'is_active' => true,
        ]);

        Subscription::create([
            'name' => 'Premium',
            'description' => 'Plan premium avec toutes les fonctionnalités',
            'price' => 8000.00, // Prix abordable
            'currency' => 'FCFA',
            'duration_days' => 30,
            'features' => [
                'Tout du plan Basic',
                'Vidéos exclusives',
                'Coaching personnalisé',
                'Nutrition avancée',
            ],
            'is_active' => true,
        ]);
    }
}
