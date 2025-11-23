<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VideoRating extends Model
{
    protected $fillable = [
        'user_id',
        'video_id',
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

    /**
     * Relation avec la vidéo
     */
    public function video()
    {
        return $this->belongsTo(Video::class);
    }
}
