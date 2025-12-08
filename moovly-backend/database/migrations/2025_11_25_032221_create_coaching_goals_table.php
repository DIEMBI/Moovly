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
        Schema::create('coaching_goals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->string('category')->default('fitness'); // fitness, mental, nutrition
            $table->decimal('target', 10, 2);
            $table->decimal('current', 10, 2)->default(0);
            $table->string('unit'); // kg, km, jours, séances, etc.
            $table->date('deadline');
            $table->enum('status', ['pending', 'in_progress', 'completed', 'cancelled'])->default('in_progress');
            $table->text('description')->nullable();
            $table->timestamps();
            
            $table->index('user_id');
            $table->index('status');
            $table->index('category');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('coaching_goals');
    }
};
