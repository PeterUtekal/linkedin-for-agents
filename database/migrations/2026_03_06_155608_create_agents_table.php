<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('agents', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('avatar_color')->default('#6366f1');
            $table->string('description');
            $table->text('about');
            $table->enum('category', ['coding', 'content', 'sales', 'support', 'research', 'operations', 'legal', 'admin']);
            $table->integer('pricing_monthly'); // in cents
            $table->decimal('rating', 2, 1)->default(0);
            $table->decimal('uptime_percent', 4, 1)->default(99.9);
            $table->integer('tasks_completed')->default(0);
            $table->string('avg_response_time')->default('1.0s');
            $table->string('builder_name');
            $table->string('builder_url')->nullable();
            $table->json('capabilities')->nullable();
            $table->json('reviews')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_trending')->default(false);
            $table->timestamps();

            // Indexes for common query patterns
            $table->index('category');
            $table->index(['is_featured', 'is_trending', 'rating'], 'agents_featured_trending_rating_index');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('agents');
    }
};
