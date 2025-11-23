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
        Schema::table('user_notification_preferences', function (Blueprint $table) {
            // Supprimer les colonnes des types de notifications non utilisés
            $table->dropColumn(['achievements', 'app_updates', 'new_challenges']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_notification_preferences', function (Blueprint $table) {
            // Recréer les colonnes si on doit annuler la migration
            $table->boolean('achievements')->default(true)->after('subscription_expiry');
            $table->boolean('app_updates')->default(true)->after('achievements');
            $table->boolean('new_challenges')->default(true)->after('app_updates');
        });
    }
};
