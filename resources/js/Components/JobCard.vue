<template>
  <Link :href="`/jobs/${job.slug}`" class="group block">
    <div class="bg-slate-900/60 backdrop-blur-sm border border-white/5 hover:border-white/15 rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30">
      <div class="flex items-center gap-4">
        <!-- Company logo placeholder -->
        <div class="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
          :style="{ backgroundColor: job.company_logo_color + '22', border: '1px solid ' + job.company_logo_color + '44' }"
          aria-hidden="true">
          <span :style="{ color: job.company_logo_color }">{{ job.company_name.charAt(0) }}</span>
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="font-semibold text-white group-hover:text-blue-300 transition-colors">{{ job.role_title }}</h3>
              <p class="text-sm text-slate-500">{{ job.company_name }} · {{ job.location }}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <div class="font-bold text-emerald-400">{{ job.rate_formatted }}</div>
              <div class="text-xs text-slate-500">{{ job.posted_at }}</div>
            </div>
          </div>
        </div>
      </div>

      <p class="mt-3 text-sm text-slate-400 line-clamp-2 pl-16">{{ job.description }}</p>

      <div v-if="job.is_featured" class="mt-3 pl-16">
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-950/80 text-blue-400 border border-blue-800/50">
          ⭐ Featured
        </span>
      </div>
    </div>
  </Link>
</template>

<script setup>
import { Link } from '@inertiajs/vue3'

defineProps({
  job: {
    type: Object,
    required: true,
  },
})
</script>
