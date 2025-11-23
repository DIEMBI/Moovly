<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class NutritionPlan extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'description',
        'type',
        'status',
        'target_calories',
        'target_protein',
        'target_carbs',
        'target_fats',
        'meals',
        'daily_meals',
        'start_date',
        'end_date',
        'duration_weeks',
        'progress',
        'notes',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'meals' => 'array',
        'daily_meals' => 'array',
        'progress' => 'array',
        'target_calories' => 'integer',
        'target_protein' => 'integer',
        'target_carbs' => 'integer',
        'target_fats' => 'integer',
        'duration_weeks' => 'integer',
    ];

    /**
     * Relation avec l'utilisateur
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Scope pour les plans actifs
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Scope pour les plans complétés
     */
    public function scopeCompleted($query)
    {
        return $query->where('status', 'completed');
    }

    /**
     * Scope pour les plans archivés
     */
    public function scopeArchived($query)
    {
        return $query->where('status', 'archived');
    }

    /**
     * Scope pour les plans en cours
     */
    public function scopeCurrent($query)
    {
        return $query->where('status', 'active')
                     ->where('start_date', '<=', now())
                     ->where(function($q) {
                         $q->whereNull('end_date')
                           ->orWhere('end_date', '>=', now());
                     });
    }
}
