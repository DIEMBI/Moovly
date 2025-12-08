<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WorkoutPlan extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'description',
        'current_week',
        'total_weeks',
        'status',
        'start_date',
        'end_date',
        'weekly_schedule',
        'exercises',
        'progress',
        'notes',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'weekly_schedule' => 'array',
        'exercises' => 'array',
        'progress' => 'array',
        'current_week' => 'integer',
        'total_weeks' => 'integer',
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
     * Scope pour les plans sauvegardés
     */
    public function scopeSaved($query)
    {
        return $query->where('status', 'saved');
    }

    /**
     * Calculer le pourcentage de progression
     */
    public function getProgressPercentageAttribute(): float
    {
        if ($this->total_weeks == 0) {
            return 0;
        }
        return min(100, round(($this->current_week / $this->total_weeks) * 100, 2));
    }
}

