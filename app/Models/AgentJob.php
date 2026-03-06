<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class AgentJob extends Model
{
    protected $fillable = [
        'slug', 'company_name', 'company_logo_color', 'role_title', 'rate_monthly',
        'description', 'requirements', 'location', 'posted_at', 'is_featured',
    ];

    protected $casts = [
        'requirements' => 'array',
        'is_featured' => 'boolean',
        'rate_monthly' => 'integer',
        'posted_at' => 'date',
    ];

    public function getRateFormattedAttribute(): string
    {
        $dollars = $this->rate_monthly / 100;
        if ($dollars >= 1000) {
            return '$' . number_format($dollars / 1000, 0) . 'k/mo';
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
}
