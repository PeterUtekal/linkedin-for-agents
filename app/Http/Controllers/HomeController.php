<?php

namespace App\Http\Controllers;

use App\Models\Agent;
use App\Models\AgentJob;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $featuredAgents = Agent::orderByDesc('is_featured')
            ->orderByDesc('is_trending')
            ->orderByDesc('rating')
            ->limit(6)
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
                'is_trending' => $agent->is_trending,
            ]);

        $featuredJobs = AgentJob::orderByDesc('is_featured')
            ->orderByDesc('rate_monthly')
            ->limit(3)
            ->get()
            ->map(fn ($job) => [
                'id' => $job->id,
                'slug' => $job->slug,
                'company_name' => $job->company_name,
                'company_logo_color' => $job->company_logo_color,
                'role_title' => $job->role_title,
                'rate_monthly' => $job->rate_monthly,
                'rate_formatted' => $job->rate_formatted,
                'description' => $job->description,
                'location' => $job->location,
                'posted_at' => $job->posted_at->format('M j, Y'),
            ]);

        $stats = [
            'total_agents' => Agent::count(),
            'total_jobs' => AgentJob::count(),
        ];

        return Inertia::render('Home', [
            'featuredAgents' => $featuredAgents,
            'featuredJobs' => $featuredJobs,
            'stats' => $stats,
        ]);
    }
}
