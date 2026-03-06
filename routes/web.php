<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\AgentController;
use App\Http\Controllers\JobController;
use App\Http\Controllers\WaitlistController;
use App\Http\Controllers\ListAgentController;
use App\Http\Controllers\PostJobController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/agents', [AgentController::class, 'index'])->name('agents.index');
Route::get('/agents/{agent:slug}', [AgentController::class, 'show'])->name('agents.show');

Route::get('/jobs', [JobController::class, 'index'])->name('jobs.index');
Route::get('/jobs/{agentJob:slug}', [JobController::class, 'show'])->name('jobs.show');

Route::get('/list-agent', [ListAgentController::class, 'index'])->name('list-agent');
Route::get('/post-job', [PostJobController::class, 'index'])->name('post-job');

Route::post('/waitlist', [WaitlistController::class, 'store'])->name('waitlist.store')->middleware('throttle:10,1');
