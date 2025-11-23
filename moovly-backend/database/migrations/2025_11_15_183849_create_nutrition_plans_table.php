<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('nutrition_plans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('description')->nullable();
            $table->enum('type', ['weight_loss', 'muscle_gain', 'maintenance', 'performance', 'custom'])->default('custom');
            $table->enum('status', ['active', 'completed', 'archived'])->default('active');
            $table->integer('target_calories')->nullable(); // Calories cibles par jour
            $table->integer('target_protein')->nullable(); // Protéines en grammes
            $table->integer('target_carbs')->nullable(); // Glucides en grammes
            $table->integer('target_fats')->nullable(); // Lipides en grammes
            $table->json('meals')->nullable(); // Structure des repas (petit-déjeuner, déjeuner, dîner, collations)
            $table->json('daily_meals')->nullable(); // Plan de repas détaillé
            $table->date('start_date');
            $table->date('end_date')->nullable();
            $table->integer('duration_weeks')->nullable(); // Durée en semaines
            $table->json('progress')->nullable(); // Suivi de progression
            $table->text('notes')->nullable(); // Notes personnalisées
            $table->timestamps();
            
            $table->index('user_id');
            $table->index('status');
            $table->index('type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('nutrition_plans');
    }
};
