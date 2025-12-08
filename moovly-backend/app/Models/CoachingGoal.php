<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CoachingGoal extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'category',
        'target',
        'current',
        'unit',
        'deadline',
        'status',
        'description',
    ];

    protected $casts = [
        'target' => 'decimal:2',
        'current' => 'decimal:2',
        'deadline' => 'date',
    ];

    /**
     * Relation avec l'utilisateur
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Scope pour les objectifs en cours
     */
    public function scopeInProgress($query)
    {
        return $query->where('status', 'in_progress');
    }

    /**
     * Scope pour les objectifs complétés
     */
    public function scopeCompleted($query)
    {
        return $query->where('status', 'completed');
    }

    /**
     * Scope pour les objectifs par catégorie
     */
    public function scopeByCategory($query, string $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Calculer le pourcentage de progression
     */
    public function getProgressPercentageAttribute(): float
    {
        if ($this->target == 0) {
            return 0;
        }
        return min(100, round(($this->current / $this->target) * 100, 2));
    }

    /**
     * Vérifier si l'objectif est atteint
     */
    public function isCompleted(): bool
    {
        return $this->current >= $this->target;
    }
}

