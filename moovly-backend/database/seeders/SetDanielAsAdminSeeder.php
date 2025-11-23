<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class SetDanielAsAdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Chercher Daniel par nom ou email
        $daniel = User::where('name', 'like', '%Daniel%')
            ->orWhere('first_name', 'like', '%Daniel%')
            ->orWhere('last_name', 'like', '%Diembi%')
            ->orWhere('username', 'like', '%daniel%')
            ->orWhere('email', 'like', '%daniel%')
            ->first();

        if ($daniel) {
            $daniel->update(['role' => 'admin']);
            $this->command->info("✅ Utilisateur Daniel configuré comme admin (ID: {$daniel->id})");
        } else {
            // Créer Daniel s'il n'existe pas
            $daniel = User::create([
                'first_name' => 'Daniel',
                'last_name' => 'Diembi',
                'name' => 'Daniel Diembi',
                'username' => 'daniel',
                'email' => 'diembidaniel@gmail.com',
                'password' => Hash::make('password'), // À changer après
                'level' => 'advanced',
                'points' => 0,
                'progress' => 0,
                'exercises_completed' => 0,
                'performance_score' => 0,
                'status' => 'Actif',
                'role' => 'admin',
            ]);
            $this->command->info("✅ Utilisateur Daniel créé et configuré comme admin (ID: {$daniel->id})");
        }
    }
}
