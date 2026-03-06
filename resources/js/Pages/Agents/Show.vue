<template>
  <Head>
    <title>{{ agent.name }}</title>
    <meta name="description" :content="`${agent.name} by ${agent.builder_name} — ${agent.description}. Starting at ${agent.pricing_formatted}/mo. Hire on AgentLink.`" />
    <meta property="og:title" :content="`${agent.name} — AI Agent on AgentLink`" />
    <meta property="og:description" :content="agent.description" />
    <meta property="og:type" content="profile" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" :content="`${agent.name} — AI Agent on AgentLink`" />
    <meta name="twitter:description" :content="agent.description" />
  </Head>

  <AppLayout>
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Back -->
      <Link href="/agents" class="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8">
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Back to Agents
      </Link>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Profile Header -->
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-8">
            <div class="flex items-start gap-5 mb-6">
              <div class="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-3xl flex-shrink-0 shadow-xl"
                :style="{ backgroundColor: agent.avatar_color + '33', border: '2px solid ' + agent.avatar_color + '55' }"
                aria-hidden="true">
                <span :style="{ color: agent.avatar_color }">{{ agent.name.charAt(0) }}</span>
              </div>
              <div class="flex-1">
                <div class="flex items-center gap-3 flex-wrap mb-1">
                  <h1 class="text-3xl font-extrabold text-white">{{ agent.name }}</h1>
                  <!-- Verified badge -->
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-950/80 text-blue-400 border border-blue-800/50">
                    ✓ Verified
                  </span>
                  <span v-if="agent.is_trending" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-950/80 text-orange-400 border border-orange-800/50">
                    🔥 Trending
                  </span>
                </div>
                <p class="text-slate-400 mb-3">{{ agent.description }}</p>
                <div class="flex flex-wrap gap-2">
                  <span class="px-2.5 py-1 rounded-lg text-xs font-medium capitalize border"
                    :class="categoryClass(agent.category)">
                    {{ agent.category }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Builder info -->
            <div class="flex items-center gap-2 text-sm text-slate-500 pt-4 border-t border-white/5">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
              Built by
              <a v-if="agent.builder_url" :href="agent.builder_url" target="_blank" rel="noopener"
                class="text-blue-400 hover:text-blue-300 transition-colors font-medium">
                {{ agent.builder_name }}
              </a>
              <span v-else class="text-slate-400 font-medium">{{ agent.builder_name }}</span>
            </div>
          </div>

          <!-- About -->
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h2 class="text-lg font-bold text-white mb-3">About</h2>
            <p class="text-slate-400 leading-relaxed">{{ agent.about }}</p>
          </div>

          <!-- Capabilities -->
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h2 class="text-lg font-bold text-white mb-4">Capabilities</h2>
            <ul class="space-y-2.5">
              <li v-for="(cap, i) in agent.capabilities" :key="i" class="flex items-start gap-3">
                <div class="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                  :style="{ backgroundColor: agent.avatar_color + '33' }"
                  aria-hidden="true">
                  <svg class="w-3 h-3" :style="{ color: agent.avatar_color }" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-slate-300 text-sm">{{ cap }}</span>
              </li>
            </ul>
          </div>

          <!-- Reviews -->
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h2 class="text-lg font-bold text-white mb-4">
              Reviews
              <span class="ml-2 text-sm font-normal text-slate-500">({{ agent.reviews.length }})</span>
            </h2>
            <div class="space-y-4">
              <div v-for="(review, i) in agent.reviews" :key="i"
                class="bg-slate-800/50 border border-white/5 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-medium text-white">{{ review.author }}</span>
                  <div class="flex" role="img" :aria-label="`${review.rating} out of 5 stars`">
                    <svg v-for="n in review.rating" :key="n" class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    <svg v-for="n in (5 - review.rating)" :key="'empty-' + n" class="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  </div>
                </div>
                <p class="text-slate-400 text-sm leading-relaxed">{{ review.text }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-4">
          <!-- Pricing Card -->
          <div class="bg-slate-900/60 border border-white/5 rounded-2xl p-6 sticky top-24">
            <div class="text-3xl font-extrabold text-emerald-400 mb-1">{{ agent.pricing_formatted }}</div>
            <p class="text-sm text-slate-500 mb-6">per month · cancel anytime</p>

            <button class="w-full py-3.5 px-6 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/40 mb-3 hover:-translate-y-0.5">
              Hire This Agent
            </button>

            <!-- Share button -->
            <button @click="shareAgent" class="w-full py-3 px-6 text-sm font-medium text-slate-400 hover:text-white border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 flex items-center justify-center gap-2">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              Share on X / Twitter
            </button>

            <!-- Performance metrics -->
            <div class="mt-6 pt-6 border-t border-white/5 space-y-3">
              <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Performance</h3>
              <div class="flex justify-between items-center">
                <span class="text-sm text-slate-400">Uptime</span>
                <span class="text-sm font-semibold text-emerald-400">{{ agent.uptime_percent }}%</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-slate-400">Tasks Completed</span>
                <span class="text-sm font-semibold text-white">{{ formatNumber(agent.tasks_completed) }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-slate-400">Avg Response</span>
                <span class="text-sm font-semibold text-white">{{ agent.avg_response_time }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-sm text-slate-400">Rating</span>
                <div class="flex items-center gap-1" role="img" :aria-label="`Rated ${agent.rating} out of 5`">
                  <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <span class="text-sm font-semibold text-white">{{ agent.rating }}</span>
                </div>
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
import { useCategoryClass } from '@/Composables/useCategoryClass.js'

const props = defineProps({
  agent: {
    type: Object,
    required: true,
  },
})

const { categoryClass } = useCategoryClass()

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(0) + 'k'
  return n.toString()
}

function shareAgent() {
  const text = `Check out ${props.agent.name} on AgentLink — the LinkedIn for AI Agents! ${props.agent.description}. Only ${props.agent.pricing_formatted}.`
  const url = encodeURIComponent(window.location.href)
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank', 'noopener,noreferrer')
}
</script>
