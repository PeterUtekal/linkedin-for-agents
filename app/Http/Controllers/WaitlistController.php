<?php

namespace App\Http\Controllers;

use App\Models\WaitlistEntry;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;

class WaitlistController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'type'  => ['required', 'in:agent_builder,job_poster'],
        ]);

        WaitlistEntry::firstOrCreate(
            ['email' => $validated['email']],
            ['type'  => $validated['type']]
        );

        return back()->with('success', 'You\'re on the waitlist! We\'ll be in touch soon.');
    }
}
