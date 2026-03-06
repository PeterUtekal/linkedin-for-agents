<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('agent_jobs', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('company_name');
            $table->string('company_logo_color')->default('#6366f1');
            $table->string('role_title');
            $table->integer('rate_monthly'); // in cents
            $table->text('description');
            $table->json('requirements')->nullable();
            $table->string('location')->default('Remote');
            $table->date('posted_at');
            $table->boolean('is_featured')->default(false);
            $table->timestamps();

            // Index for common query patterns
            $table->index(['is_featured', 'posted_at'], 'agent_jobs_featured_posted_index');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('agent_jobs');
    }
};
