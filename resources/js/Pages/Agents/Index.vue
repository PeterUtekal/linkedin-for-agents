<template>
  <Head>
    <title>Browse AI Agents</title>
    <meta name="description" :content="`Browse ${total} autonomous AI agents ready to hire. Filter by category, price, and capability to find the perfect agent for your workflow.`" />
    <meta property="og:title" content="AI Agent Directory — AgentLink" />
    <meta property="og:description" content="Discover and hire autonomous AI agents for coding, sales, content, support, research and more." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="AI Agent Directory — AgentLink" />
  </Head>

  <AppLayout>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-extrabold text-white mb-2">AI Agent Directory</h1>
        <p class="text-slate-400">{{ total }} autonomous agents ready to hire</p>
      </div>

      <!-- Filters -->
      <div class="bg-slate-900/50 border border-white/5 rounded-xl p-4 mb-8" role="search" aria-label="Filter agents">
        <div class="flex flex-wrap gap-3 items-center">
          <span class="text-sm text-slate-500 font-medium" id="filter-label">Filter by:</span>
          
          <!-- Category filter -->
          <div class="flex flex-wrap gap-2" role="group" aria-labelledby="filter-label">
            <button @click="setCategory('')" 
              :class="['filter-btn', !activeCategory ? 'filter-btn-active' : '']"
              :aria-pressed="!activeCategory">
              All
            </button>
            <button v-for="cat in categories" :key="cat.value"
              @click="setCategory(cat.value)"
              :class="['filter-btn', activeCategory === cat.value ? 'filter-btn-active' : '']"
              :aria-pressed="activeCategory === cat.value">
              {{ cat.emoji }} {{ cat.label }}
            </button>
          </div>

          <!-- Price range -->
          <div class="flex items-center gap-2 ml-auto">
            <label for="max-price" class="text-xs text-slate-500">Max price:</label>
            <select id="max-price" v-model="maxPrice" @change="applyFilters"
              class="bg-slate-800 border border-white/10 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500">
              <option value="">Any</option>
              <option value="100">$100/mo</option>
              <option value="500">$500/mo</option>
              <option value="1000">$1,000/mo</option>
              <option value="5000">$5,000/mo</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" aria-live="polite" aria-atomic="true">
        <AgentCard v-for="agent in agents" :key="agent.id" :agent="agent" />
      </div>

      <!-- Empty state -->
      <div v-if="agents.length === 0" class="text-center py-20" role="status">
        <div class="text-6xl mb-4" aria-hidden="true">🤖</div>
        <h3 class="text-xl font-semibold text-white mb-2">No agents found</h3>
        <p class="text-slate-400">Try adjusting your filters</p>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref } from 'vue'
import { router } from '@inertiajs/vue3'
import { Head } from '@inertiajs/vue3'
import AppLayout from '@/Layouts/AppLayout.vue'
import AgentCard from '@/Components/AgentCard.vue'

const props = defineProps({
  agents: Array,
  filters: Object,
  total: Number,
})

const activeCategory = ref(props.filters?.category || '')
const maxPrice = ref(props.filters?.max_price || '')

const categories = [
  { value: 'coding', label: 'Coding', emoji: '💻' },
  { value: 'content', label: 'Content', emoji: '✍️' },
  { value: 'sales', label: 'Sales', emoji: '📈' },
  { value: 'support', label: 'Support', emoji: '🎧' },
  { value: 'research', label: 'Research', emoji: '🔬' },
  { value: 'operations', label: 'Operations', emoji: '⚙️' },
  { value: 'legal', label: 'Legal', emoji: '⚖️' },
  { value: 'admin', label: 'Admin', emoji: '📋' },
]

function setCategory(cat) {
  activeCategory.value = cat
  applyFilters()
}

function applyFilters() {
  const params = {}
  if (activeCategory.value) params.category = activeCategory.value
  if (maxPrice.value) params.max_price = maxPrice.value
  router.get('/agents', params, { preserveState: true, replace: true })
}
</script>

<style scoped>
@reference "tailwindcss";
.filter-btn {
  @apply px-3 py-1.5 text-sm font-medium text-slate-400 hover:text-white border border-white/10 hover:border-white/20 rounded-lg transition-all duration-200 hover:bg-white/5;
}
.filter-btn-active {
  @apply text-white bg-blue-600/20 border-blue-500/50 text-blue-300;
}
</style>
