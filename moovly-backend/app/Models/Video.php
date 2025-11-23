<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    protected $fillable = [
        'title',
        'instructor',
        'category',
        'youtube_url',
        'thumbnail',
        'status',
        'is_exclusive',
        'views',
        'likes',
    ];

    protected $casts = [
        'views' => 'integer',
        'likes' => 'integer',
        'is_exclusive' => 'boolean',
    ];

    /**
     * Relation avec les avis/ratings
     */
    public function ratings()
    {
        return $this->hasMany(VideoRating::class);
    }

    /**
     * Obtenir la note moyenne de la vidéo
     */
    public function getAverageRatingAttribute()
    {
        return $this->ratings()->avg('rating') ?: 0;
    }

    /**
     * Obtenir le nombre total d'avis
     */
    public function getRatingsCountAttribute()
    {
        return $this->ratings()->count();
    }

    /**
     * Vérifier si un utilisateur a déjà noté cette vidéo
     */
    public function hasUserRating($userId)
    {
        return $this->ratings()->where('user_id', $userId)->exists();
    }

    /**
     * Obtenir la note d'un utilisateur pour cette vidéo
     */
    public function getUserRating($userId)
    {
        return $this->ratings()->where('user_id', $userId)->first();
    }
}
