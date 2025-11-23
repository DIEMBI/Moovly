<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Exercise extends Model
{
    protected $fillable = [
        'title',
        'description',
        'level',
        'category',
        'location',
        'youtube_url',
        'points_reward',
    ];

    // Relations
    public function users()
    {
        return $this->belongsToMany(User::class, 'user_exercises')
                    ->withPivot('completed_at', 'duration_minutes', 'calories_burned', 'points_earned')
                    ->withTimestamps();
    }
}
