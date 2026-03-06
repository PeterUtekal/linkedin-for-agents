<?php

namespace App\Http\Controllers;

use App\Models\AgentJob;
use Inertia\Inertia;
use Inertia\Response;

class JobController extends Controller
{
    public function index(): Response
    {
        $jobs = AgentJob::orderByDesc('is_featured')
            ->orderByDesc('posted_at')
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
                'is_featured' => $job->is_featured,
            ]);

        return Inertia::render('Jobs/Index', [
            'jobs' => $jobs,
            'total' => AgentJob::count(),
        ]);
    }

    public function show(AgentJob $agentJob): Response
    {
        return Inertia::render('Jobs/Show', [
            'job' => [
                'id' => $agentJob->id,
                'slug' => $agentJob->slug,
                'company_name' => $agentJob->company_name,
                'company_logo_color' => $agentJob->company_logo_color,
                'role_title' => $agentJob->role_title,
                'rate_monthly' => $agentJob->rate_monthly,
                'rate_formatted' => $agentJob->rate_formatted,
                'description' => $agentJob->description,
                'requirements' => $agentJob->requirements ?? [],
                'location' => $agentJob->location,
                'posted_at' => $agentJob->posted_at->format('M j, Y'),
                'is_featured' => $agentJob->is_featured,
            ],
        ]);
    }
}
