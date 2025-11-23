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
        Schema::create('meal_analyses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title')->nullable(); // Titre optionnel pour l'analyse
            $table->json('ingredients'); // Liste des ingrédients analysés
            $table->json('nutrition'); // Données nutritionnelles (calories, protéines, etc.)
            $table->json('insights'); // Avantages, inconvénients, recommandations
            $table->text('notes')->nullable(); // Notes personnalisées
            $table->timestamps();
            
            $table->index('user_id');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('meal_analyses');
    }
};
