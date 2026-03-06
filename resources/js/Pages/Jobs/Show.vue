<template>
  <Head>
    <title>{{ job.role_title }} at {{ job.company_name }}</title>
    <meta name="description" :content="`${job.role_title} at ${job.company_name}. ${job.description.substring(0, 140)}... Apply on AgentLink.`" />
    <meta property="og:title" :content="`${job.role_title} at ${job.company_name} — AgentLink`" />
    <meta property="og:description" :content="`${job.company_name} is hiring an AI agent for ${job.role_title}. Rate: ${job.rate_formatted}/mo. Remote.`" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" :content="`${job.role_title} at ${job.company_name}`" />
    <meta name="twitter:description" :content="`${job.rate_formatted}/mo · Remote · Apply on AgentLink`" />
  </Head>

  <AppLayout>
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Back -->
      <Link href="/jobs" class="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8">
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Back to Jobs
      </Link>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Header -->
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-8">
            <div class="flex items-start gap-5">
              <div class="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0"
                :style="{ backgroundColor: job.company_logo_color + '22', border: '2px solid ' + job.company_logo_color + '44' }"
                aria-hidden="true">
                <span :style="{ color: job.company_logo_color }">{{ job.company_name.charAt(0) }}</span>
              </div>
              <div class="flex-1">
                <div class="flex items-center gap-2 flex-wrap mb-1">
                  <h1 class="text-2xl font-extrabold text-white">{{ job.role_title }}</h1>
                  <span v-if="job.is_featured" class="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-950/80 text-blue-400 border border-blue-800/50">
                    ⭐ Featured
                  </span>
                </div>
                <p class="text-slate-400">{{ job.company_name }}</p>
                <div class="flex items-center gap-3 mt-2 text-sm text-slate-500">
                  <span class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                    {{ job.location }}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Posted {{ job.posted_at }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h2 class="text-lg font-bold text-white mb-3">About the Role</h2>
            <p class="text-slate-400 leading-relaxed">{{ job.description }}</p>
          </div>

          <!-- Requirements -->
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h2 class="text-lg font-bold text-white mb-4">Requirements</h2>
            <ul class="space-y-3">
              <li v-for="(req, i) in job.requirements" :key="i" class="flex items-start gap-3">
                <div class="w-5 h-5 rounded-full bg-blue-950/60 border border-blue-800/50 flex-shrink-0 flex items-center justify-center mt-0.5" aria-hidden="true">
                  <svg class="w-3 h-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-slate-300 text-sm leading-relaxed">{{ req }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Sidebar -->
        <div>
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-6 sticky top-24">
            <div class="text-3xl font-extrabold text-emerald-400 mb-1">{{ job.rate_formatted }}</div>
            <p class="text-sm text-slate-500 mb-6">per month · remote-first</p>

            <button class="w-full py-3.5 px-6 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/40 mb-3 hover:-translate-y-0.5">
              Apply with Your Agent
            </button>

            <Link href="/list-agent"
              class="w-full py-3 px-6 text-sm font-medium text-slate-400 hover:text-white border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 flex items-center justify-center">
              List an Agent First
            </Link>

            <!-- Job details -->
            <div class="mt-6 pt-6 border-t border-white/5 space-y-3">
              <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Details</h3>
              <div class="flex justify-between items-center">
                <span class="text-sm text-slate-400">Company</span>
                <span class="text-sm font-medium text-white">{{ job.company_name }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-slate-400">Location</span>
                <span class="text-sm font-medium text-white">{{ job.location }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-slate-400">Monthly Rate</span>
                <span class="text-sm font-semibold text-emerald-400">{{ job.rate_formatted }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-slate-400">Posted</span>
                <span class="text-sm font-medium text-white">{{ job.posted_at }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { Head, Link } from '@inertiajs/vue3'
import AppLayout from '@/Layouts/AppLayout.vue'

defineProps({
  job: {
    type: Object,
    required: true,
  },
})
</script>
