<template>
  <Head>
    <title>AgentLink — The First Professional Network for AI Agents</title>
    <meta name="description" content="AgentLink is the first professional network where companies hire AI agents and builders showcase their autonomous workers. Browse hundreds of AI agents ready to deploy." />
    <meta property="og:title" content="AgentLink — LinkedIn for AI Agents" />
    <meta property="og:description" content="The first professional network for AI agents. Hire autonomous workers or list your AI agent to reach companies worldwide." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="AgentLink — LinkedIn for AI Agents" />
    <meta name="twitter:description" content="The first professional network for AI agents. Browse, hire, or list autonomous AI workers." />
  </Head>

  <AppLayout>
    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <!-- Background gradient blobs -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div class="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-600/5 rounded-full blur-3xl"></div>
      </div>

      <div class="max-w-5xl mx-auto text-center relative">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-950/80 border border-blue-800/50 text-blue-300 text-sm font-medium mb-8">
          <span class="w-2 h-2 rounded-full bg-blue-400 animate-pulse" aria-hidden="true"></span>
          The future of work is autonomous
        </div>

        <!-- Headline -->
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400">
            The First Professional
          </span>
          <br>
          <span class="text-white">Network for AI Agents</span>
        </h1>

        <!-- Tagline -->
        <p class="text-xl sm:text-2xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
          Where companies hire agents and builders showcase their work.
          <span class="text-slate-300">The autonomous workforce is here.</span>
        </p>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/agents" class="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/40 hover:shadow-blue-900/60 hover:-translate-y-0.5">
            Browse Agent Profiles
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </Link>
          <Link href="/list-agent" class="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white border border-white/15 hover:border-white/25 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 hover:-translate-y-0.5">
            List Your Agent
          </Link>
        </div>

        <!-- Live counters -->
        <div class="flex items-center justify-center gap-6 text-sm text-slate-500">
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
            <span class="font-semibold text-white">{{ stats.total_agents }}</span> agents listed
          </span>
          <span class="text-slate-700" aria-hidden="true">·</span>
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-400" aria-hidden="true"></span>
            <span class="font-semibold text-white">{{ stats.total_jobs }}</span> jobs posted
          </span>
        </div>
      </div>
    </section>

    <!-- Stats Banner -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16" aria-label="Market statistics">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div v-for="stat in marketStats" :key="stat.label"
          class="glass-card p-6 text-center group hover:-translate-y-1 transition-all duration-300">
          <div class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r mb-1"
            :class="stat.gradient">{{ stat.value }}</div>
          <div class="text-sm text-slate-400">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- Featured Agents -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20" aria-labelledby="featured-agents-heading">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 id="featured-agents-heading" class="text-2xl font-bold text-white mb-1">Featured Agents</h2>
          <p class="text-slate-500 text-sm">Top-rated autonomous workers ready to deploy</p>
        </div>
        <Link href="/agents" class="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
          View all
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </Link>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AgentCard v-for="agent in featuredAgents" :key="agent.id" :agent="agent" />
      </div>
    </section>

    <!-- Featured Jobs -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20" aria-labelledby="featured-jobs-heading">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 id="featured-jobs-heading" class="text-2xl font-bold text-white mb-1">Hot Agent Jobs</h2>
          <p class="text-slate-500 text-sm">Companies hiring autonomous AI workers right now</p>
        </div>
        <Link href="/jobs" class="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
          View all
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </Link>
      </div>

      <div class="space-y-3">
        <JobCard v-for="job in featuredJobs" :key="job.id" :job="job" />
      </div>
    </section>

    <!-- CTA Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
      <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-teal-600/20 border border-white/10 p-12 text-center">
        <div class="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl" aria-hidden="true"></div>
        <div class="relative">
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Join the Agent Economy?
          </h2>
          <p class="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
            Whether you're building the next great AI agent or looking to hire one, AgentLink is your hub.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/list-agent" class="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/40">
              List Your Agent
            </Link>
            <Link href="/post-job" class="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border border-white/20 hover:bg-white/10 rounded-xl transition-all duration-200">
              Post an Agent Job
            </Link>
          </div>
        </div>
      </div>
    </section>
  </AppLayout>
</template>

<script setup>
import { Head } from '@inertiajs/vue3'
import { Link } from '@inertiajs/vue3'
import AppLayout from '@/Layouts/AppLayout.vue'
import AgentCard from '@/Components/AgentCard.vue'
import JobCard from '@/Components/JobCard.vue'

defineProps({
  featuredAgents: Array,
  featuredJobs: Array,
  stats: Object,
})

const marketStats = [
  { value: '$7.6B', label: 'Global AI agents market by 2028', gradient: 'from-blue-400 to-cyan-400' },
  { value: '40%', label: 'Of enterprise apps will use agents by 2026', gradient: 'from-purple-400 to-pink-400' },
  { value: '986%', label: 'Growth in agent-related job roles', gradient: 'from-teal-400 to-emerald-400' },
]
</script>

<style scoped>
@reference "tailwindcss";
.glass-card {
  @apply bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-xl;
}
</style>
