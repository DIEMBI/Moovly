<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserExercise extends Model
{
    protected $fillable = [
        'user_id',
        'exercise_id',
        'completed_at',
        'duration_minutes',
        'calories_burned',
        'points_earned',
    ];

    protected $casts = [
        'completed_at' => 'date',
        'duration_minutes' => 'integer',
        'calories_burned' => 'integer',
        'points_earned' => 'integer',
    ];

    // Relations
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function exercise()
    {
        return $this->belongsTo(Exercise::class);
    }
}
