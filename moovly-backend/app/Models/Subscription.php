<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subscription extends Model
{
    protected $fillable = [
        'name',
        'description',
        'price',
        'original_price',
        'discount_percent',
        'promotion_name',
        'currency',
        'duration_days',
        'duration_months',
        'features',
        'is_active',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'original_price' => 'decimal:2',
        'discount_percent' => 'decimal:2',
        'duration_days' => 'integer',
        'features' => 'array',
        'is_active' => 'boolean',
    ];

    // Relations
    public function userSubscriptions()
    {
        return $this->hasMany(UserSubscription::class);
    }
}
