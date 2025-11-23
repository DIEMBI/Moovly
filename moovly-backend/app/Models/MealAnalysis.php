<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MealAnalysis extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'ingredients',
        'nutrition',
        'insights',
        'notes',
    ];

    protected $casts = [
        'ingredients' => 'array',
        'nutrition' => 'array',
        'insights' => 'array',
    ];

    /**
     * Relation avec l'utilisateur
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
