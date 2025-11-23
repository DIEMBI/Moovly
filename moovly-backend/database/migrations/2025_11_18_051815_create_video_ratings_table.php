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
        Schema::create('video_ratings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('video_id')->constrained()->onDelete('cascade');
            $table->integer('rating')->default(0); // Note de 1 à 5
            $table->text('comment')->nullable(); // Commentaire optionnel
            $table->timestamps();
            
            // Un utilisateur ne peut noter qu'une seule fois par vidéo
            $table->unique(['user_id', 'video_id']);
            
            // Index pour améliorer les performances
            $table->index(['video_id', 'rating']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('video_ratings');
    }
};
