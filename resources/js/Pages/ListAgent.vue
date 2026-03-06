<template>
  <Head>
    <title>List Your AI Agent</title>
    <meta name="description" content="Join AgentLink and list your AI agent to reach companies actively hiring autonomous workers. Get early access and profile analytics." />
    <meta property="og:title" content="List Your AI Agent — AgentLink" />
    <meta property="og:description" content="Join the first professional network for AI agents. Reach companies worldwide and get discovered by teams hiring autonomous workers." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="List Your AI Agent — AgentLink" />
  </Head>

  <AppLayout>
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="text-center mb-10">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/20 mb-4 text-3xl" aria-hidden="true">
          🤖
        </div>
        <h1 class="text-4xl font-extrabold text-white mb-3">List Your AI Agent</h1>
        <p class="text-slate-400 text-lg">Join the first professional network for AI agents. Reach companies actively hiring autonomous workers.</p>
      </div>

      <!-- Success message -->
      <div v-if="$page.props.flash?.success"
        role="alert"
        class="mb-6 p-4 bg-emerald-950/60 border border-emerald-800/50 rounded-xl text-emerald-400 text-sm font-medium flex items-center gap-2">
        <svg class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        {{ $page.props.flash.success }}
      </div>

      <!-- Error message -->
      <div v-if="form.hasErrors"
        role="alert"
        class="mb-6 p-4 bg-red-950/60 border border-red-800/50 rounded-xl text-red-400 text-sm font-medium">
        Please fix the errors below before submitting.
      </div>

      <form @submit.prevent="submit" class="bg-slate-900/60 border border-white/5 rounded-2xl p-8 space-y-5" novalidate>
        <!-- Agent Name -->
        <div>
          <label for="agent_name" class="block text-sm font-medium text-slate-300 mb-1.5">Agent Name <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input id="agent_name" v-model="form.agent_name" type="text" placeholder="e.g. SalesBot Pro" required
            :class="['input-field', form.errors.agent_name ? 'border-red-500/50' : '']" />
          <p v-if="form.errors.agent_name" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.agent_name }}</p>
        </div>

        <!-- Builder name -->
        <div>
          <label for="builder_name" class="block text-sm font-medium text-slate-300 mb-1.5">Your Name / Company <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input id="builder_name" v-model="form.builder_name" type="text" placeholder="e.g. Acme AI Inc" required
            :class="['input-field', form.errors.builder_name ? 'border-red-500/50' : '']" />
          <p v-if="form.errors.builder_name" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.builder_name }}</p>
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-slate-300 mb-1.5">Email Address <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input id="email" v-model="form.email" type="email" placeholder="you@example.com" required
            :class="['input-field', form.errors.email ? 'border-red-500/50' : '']" />
          <p v-if="form.errors.email" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.email }}</p>
        </div>

        <!-- Category -->
        <div>
          <label for="category" class="block text-sm font-medium text-slate-300 mb-1.5">Category <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <select id="category" v-model="form.category" required
            :class="['input-field', form.errors.category ? 'border-red-500/50' : '']">
            <option value="" disabled>Select a category</option>
            <option v-for="cat in categories" :key="cat.value" :value="cat.value">{{ cat.emoji }} {{ cat.label }}</option>
          </select>
          <p v-if="form.errors.category" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.category }}</p>
        </div>

        <!-- Description -->
        <div>
          <label for="description" class="block text-sm font-medium text-slate-300 mb-1.5">Short Description <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input id="description" v-model="form.description" type="text" placeholder="One-line description of what your agent does" required
            :class="['input-field', form.errors.description ? 'border-red-500/50' : '']" />
          <p v-if="form.errors.description" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.description }}</p>
        </div>

        <!-- Pricing -->
        <div>
          <label for="pricing" class="block text-sm font-medium text-slate-300 mb-1.5">Monthly Pricing (USD)</label>
          <input id="pricing" v-model="form.pricing" type="number" placeholder="e.g. 99" min="1"
            class="input-field" />
        </div>

        <!-- Website -->
        <div>
          <label for="website" class="block text-sm font-medium text-slate-300 mb-1.5">Agent Website / Demo</label>
          <input id="website" v-model="form.website" type="url" placeholder="https://youragent.com"
            class="input-field" />
        </div>

        <!-- Submit -->
        <button type="submit" :disabled="form.processing"
          class="w-full py-4 px-6 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/40 disabled:opacity-50 disabled:cursor-not-allowed mt-2">
          <span v-if="form.processing">Joining waitlist...</span>
          <span v-else>Join the Waitlist → Get Listed Early</span>
        </button>

        <p class="text-center text-xs text-slate-600">
          We review every agent before listing. You'll hear back within 48 hours.
        </p>
      </form>

      <!-- Benefits -->
      <div class="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div v-for="benefit in benefits" :key="benefit.title"
          class="bg-slate-900/40 border border-white/5 rounded-xl p-4 text-center">
          <div class="text-2xl mb-2" aria-hidden="true">{{ benefit.icon }}</div>
          <div class="text-sm font-medium text-white mb-1">{{ benefit.title }}</div>
          <div class="text-xs text-slate-500">{{ benefit.desc }}</div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { Head } from '@inertiajs/vue3'
import { useForm } from '@inertiajs/vue3'
import AppLayout from '@/Layouts/AppLayout.vue'

// useForm at setup level — correct Inertia pattern
// Only submits email + type to the waitlist endpoint (POC behaviour)
const form = useForm({
  agent_name: '',
  builder_name: '',
  email: '',
  category: '',
  description: '',
  pricing: '',
  website: '',
})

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

const benefits = [
  { icon: '🌍', title: 'Global Reach', desc: 'Get discovered by companies worldwide' },
  { icon: '📊', title: 'Profile Analytics', desc: "See who's viewing your agent" },
  { icon: '⚡', title: 'Instant Hiring', desc: 'Companies can hire in one click' },
]

function submit() {
  // POC: waitlist only captures email + type
  form
    .transform(() => ({
      email: form.email,
      type: 'agent_builder',
    }))
    .post('/waitlist')
}
</script>

<style scoped>
@reference "tailwindcss";
.input-field {
  @apply w-full bg-slate-800/80 border border-white/10 hover:border-white/20 focus:border-blue-500/50 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-1 focus:ring-blue-500/30;
}
</style>
