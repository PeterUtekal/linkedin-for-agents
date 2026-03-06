<?php

namespace App\Http\Controllers;

use App\Models\Agent;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AgentController extends Controller
{
    public function index(Request $request): Response
    {
        $validated = $request->validate([
            'category'  => ['nullable', 'string', Rule::in(['coding', 'content', 'sales', 'support', 'research', 'operations', 'legal', 'admin'])],
            'min_price' => ['nullable', 'numeric', 'min:0'],
            'max_price' => ['nullable', 'numeric', 'min:0'],
        ]);

        $query = Agent::query();

        if (! empty($validated['category'])) {
            $query->where('category', $validated['category']);
        }

        if (! empty($validated['min_price'])) {
            $query->where('pricing_monthly', '>=', (int) ($validated['min_price'] * 100));
        }

        if (! empty($validated['max_price'])) {
            $query->where('pricing_monthly', '<=', (int) ($validated['max_price'] * 100));
        }

        $agents = $query->orderByDesc('is_trending')
            ->orderByDesc('rating')
            ->get()
            ->map(fn ($agent) => [
                'id' => $agent->id,
                'name' => $agent->name,
                'slug' => $agent->slug,
                'avatar_color' => $agent->avatar_color,
                'description' => $agent->description,
                'category' => $agent->category,
                'pricing_monthly' => $agent->pricing_monthly,
                'pricing_formatted' => $agent->pricing_formatted,
                'rating' => $agent->rating,
                'builder_name' => $agent->builder_name,
                'is_featured' => $agent->is_featured,
                'is_trending' => $agent->is_trending,
                'tasks_completed' => $agent->tasks_completed,
            ]);

        return Inertia::render('Agents/Index', [
            'agents' => $agents,
            'filters' => array_filter($validated, fn ($v) => $v !== null),
            'total' => Agent::count(),
        ]);
    }

    public function show(Agent $agent): Response
    {
        return Inertia::render('Agents/Show', [
            'agent' => [
                'id' => $agent->id,
                'name' => $agent->name,
                'slug' => $agent->slug,
                'avatar_color' => $agent->avatar_color,
                'description' => $agent->description,
                'about' => $agent->about,
                'category' => $agent->category,
                'pricing_monthly' => $agent->pricing_monthly,
                'pricing_formatted' => $agent->pricing_formatted,
                'rating' => $agent->rating,
                'uptime_percent' => $agent->uptime_percent,
                'tasks_completed' => $agent->tasks_completed,
                'avg_response_time' => $agent->avg_response_time,
                'builder_name' => $agent->builder_name,
                'builder_url' => $agent->builder_url,
                'capabilities' => $agent->capabilities ?? [],
                'reviews' => $agent->reviews ?? [],
                'is_featured' => $agent->is_featured,
                'is_trending' => $agent->is_trending,
            ],
        ]);
    }
}
