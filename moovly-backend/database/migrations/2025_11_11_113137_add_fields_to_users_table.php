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
        Schema::table('users', function (Blueprint $table) {
            $table->string('first_name')->nullable()->after('name');
            $table->string('last_name')->nullable()->after('first_name');
            $table->string('username', 191)->unique()->nullable()->after('last_name');
            $table->enum('level', ['beginner', 'intermediate', 'advanced', 'elite', 'legend'])->default('beginner')->after('username');
            $table->integer('points')->default(0)->after('level');
            $table->integer('progress')->default(0)->after('points');
            $table->integer('exercises_completed')->default(0)->after('progress');
            $table->integer('performance_score')->default(0)->after('exercises_completed');
            $table->enum('status', ['Actif', 'Inactif'])->default('Actif')->after('performance_score');
            $table->string('avatar')->nullable()->after('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['first_name', 'last_name', 'username', 'level', 'points', 'progress', 'exercises_completed', 'performance_score', 'status', 'avatar']);
        });
    }
};
