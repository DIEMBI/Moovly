<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Database\Seeders\WorkoutVideosSeeder;

class SeedWorkoutVideos extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'videos:seed-workout';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Seed des vidéos pour tous les types d\'entraînement du coaching personnalisé';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Ajout des vidéos pour le coaching personnalisé...');
        
        $seeder = new WorkoutVideosSeeder();
        $seeder->run();
        
        $this->info('Vidéos ajoutées avec succès !');
        
        return Command::SUCCESS;
    }
}
