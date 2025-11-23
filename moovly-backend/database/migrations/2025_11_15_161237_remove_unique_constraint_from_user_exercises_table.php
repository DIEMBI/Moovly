<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Supprime la contrainte unique qui empêche de compléter le même exercice plusieurs fois le même jour
     */
    public function up(): void
    {
        Schema::table('user_exercises', function (Blueprint $table) {
            // Supprimer la contrainte unique sur user_id, exercise_id, completed_at
            // Laravel génère automatiquement le nom de l'index comme: user_exercises_user_id_exercise_id_completed_at_unique
            $table->dropUnique(['user_id', 'exercise_id', 'completed_at']);
        });
    }

    /**
     * Reverse the migrations.
     * Remet la contrainte unique si on fait un rollback
     */
    public function down(): void
    {
        Schema::table('user_exercises', function (Blueprint $table) {
            // Remettre la contrainte unique
            $table->unique(['user_id', 'exercise_id', 'completed_at']);
        });
    }
};
