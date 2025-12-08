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
        Schema::create('workout_plans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title')->default('Plan d\'entraînement personnalisé');
            $table->text('description')->nullable();
            $table->integer('current_week')->default(1);
            $table->integer('total_weeks')->default(12);
            $table->enum('status', ['active', 'completed', 'paused', 'cancelled'])->default('active');
            $table->date('start_date');
            $table->date('end_date')->nullable();
            $table->json('weekly_schedule')->nullable(); // Structure hebdomadaire
            $table->json('exercises')->nullable(); // Exercices recommandés
            $table->json('progress')->nullable(); // Suivi de progression
            $table->text('notes')->nullable();
            $table->timestamps();
            
            $table->index('user_id');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('workout_plans');
    }
};
