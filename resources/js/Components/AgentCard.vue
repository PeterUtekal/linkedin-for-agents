<template>
  <Link :href="`/agents/${agent.slug}`" class="group block">
    <div class="relative h-full bg-slate-900/60 backdrop-blur-sm border border-white/5 hover:border-white/15 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30">
      <!-- Trending badge -->
      <div v-if="agent.is_trending" class="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-orange-950/80 text-orange-400 border border-orange-800/50">
        🔥 Trending
      </div>

      <!-- Avatar + Name -->
      <div class="flex items-start gap-3 mb-4">
        <div class="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg"
          :style="{ backgroundColor: agent.avatar_color + '33', border: '1px solid ' + agent.avatar_color + '44' }"
          aria-hidden="true">
          <span :style="{ color: agent.avatar_color }">{{ agent.name.charAt(0) }}</span>
        </div>
        <div class="min-w-0">
          <h3 class="font-semibold text-white group-hover:text-blue-300 transition-colors truncate">{{ agent.name }}</h3>
          <p class="text-xs text-slate-500">by {{ agent.builder_name }}</p>
        </div>
      </div>

      <!-- Description -->
      <p class="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-2">{{ agent.description }}</p>

      <!-- Footer: category + price + rating -->
      <div class="flex items-center justify-between mt-auto">
        <div class="flex items-center gap-2">
          <span class="px-2 py-0.5 rounded-md text-xs font-medium capitalize border"
            :class="categoryClass(agent.category)">
            {{ agent.category }}
          </span>
        </div>
        <div class="flex items-center gap-3 text-sm">
          <div class="flex items-center gap-1" :aria-label="`Rated ${agent.rating} out of 5`">
            <svg class="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <span class="font-medium text-white">{{ agent.rating }}</span>
          </div>
          <span class="text-slate-500" aria-hidden="true">·</span>
          <span class="font-semibold text-emerald-400">{{ agent.pricing_formatted }}</span>
        </div>
      </div>
    </div>
  </Link>
</template>

<script setup>
import { Link } from '@inertiajs/vue3'
import { useCategoryClass } from '@/Composables/useCategoryClass.js'

defineProps({
  agent: {
    type: Object,
    required: true,
  },
})

const { categoryClass } = useCategoryClass()
</script>
