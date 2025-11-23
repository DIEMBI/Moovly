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
            $table->date('date_of_birth')->nullable()->after('avatar');
            $table->enum('gender', ['male', 'female', 'other'])->nullable()->after('date_of_birth');
            $table->decimal('weight', 5, 2)->nullable()->after('gender')->comment('Poids en kg');
            $table->integer('height')->nullable()->after('weight')->comment('Taille en cm');
            $table->string('phone')->nullable()->after('height');
            $table->enum('fitness_goal', ['weight_loss', 'muscle_gain', 'endurance', 'flexibility', 'general_fitness'])->nullable()->after('phone');
            $table->text('bio')->nullable()->after('fitness_goal');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'date_of_birth',
                'gender',
                'weight',
                'height',
                'phone',
                'fitness_goal',
                'bio'
            ]);
        });
    }
};

