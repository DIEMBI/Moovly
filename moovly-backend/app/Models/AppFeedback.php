<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AppFeedback extends Model
{
    protected $table = 'app_feedbacks';

    protected $fillable = [
        'user_id',
        'rating',
        'comment',
    ];

    protected $casts = [
        'rating' => 'integer',
    ];

    /**
     * Relation avec l'utilisateur
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}

