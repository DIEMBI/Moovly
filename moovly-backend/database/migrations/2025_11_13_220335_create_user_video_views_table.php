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
        Schema::create('user_video_views', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('video_id')->constrained()->onDelete('cascade');
            $table->timestamp('viewed_at')->useCurrent();
            $table->timestamps();
            
            // Index pour améliorer les performances des requêtes
            $table->index(['user_id', 'viewed_at']);
            $table->index(['video_id', 'viewed_at']);
            
            // Note: On ne peut pas utiliser une contrainte unique avec viewed_at car c'est un timestamp
            // La vérification des doublons se fait dans le code (VideoController)
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_video_views');
    }
};
