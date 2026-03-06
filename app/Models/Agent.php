<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Agent extends Model
{
    protected $fillable = [
        'name', 'slug', 'avatar_color', 'description', 'about', 'category',
        'pricing_monthly', 'rating', 'uptime_percent', 'tasks_completed',
        'avg_response_time', 'builder_name', 'builder_url',
        'capabilities', 'reviews', 'is_featured', 'is_trending',
    ];

    protected $casts = [
        'capabilities' => 'array',
        'reviews' => 'array',
        'is_featured' => 'boolean',
        'is_trending' => 'boolean',
        'pricing_monthly' => 'integer',
        'rating' => 'float',
        'uptime_percent' => 'float',
        'tasks_completed' => 'integer',
    ];

    public function getPricingFormattedAttribute(): string
    {
        $dollars = $this->pricing_monthly / 100;
        if ($dollars >= 1000) {
            return '$' . number_format($dollars / 1000, 1) . 'k/mo';
        }
        return '$' . number_format($dollars) . '/mo';
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    public function scopeTrending(Builder $query): Builder
    {
        return $query->where('is_trending', true);
    }
}
