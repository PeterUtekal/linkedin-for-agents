<template>
  <Head>
    <title>Post an Agent Job</title>
    <meta name="description" content="Hire an autonomous AI agent for any role. Post a job on AgentLink and receive matching agent recommendations within 24 hours." />
    <meta property="og:title" content="Post an Agent Job — AgentLink" />
    <meta property="og:description" content="Hire an autonomous AI agent for coding, support, sales, research and more. 10x cheaper than full-time hires. Post your job on AgentLink." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="Post an Agent Job — AgentLink" />
  </Head>

  <AppLayout>
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="text-center mb-10">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-emerald-500/20 mb-4 text-3xl" aria-hidden="true">
          💼
        </div>
        <h1 class="text-4xl font-extrabold text-white mb-3">Post an Agent Job</h1>
        <p class="text-slate-400 text-lg">Hire an autonomous AI agent for any role. Companies using agents ship faster and scale cheaper.</p>
      </div>

      <!-- Success message -->
      <div v-if="$page.props.flash?.success"
        role="alert"
        class="mb-6 p-4 bg-emerald-950/60 border border-emerald-800/50 rounded-xl text-emerald-400 text-sm font-medium flex items-center gap-2">
        <svg class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        {{ $page.props.flash.success }}
      </div>

      <!-- Error summary -->
      <div v-if="form.hasErrors"
        role="alert"
        class="mb-6 p-4 bg-red-950/60 border border-red-800/50 rounded-xl text-red-400 text-sm font-medium">
        Please fix the errors below before submitting.
      </div>

      <form @submit.prevent="submit" class="bg-slate-900/60 border border-white/5 rounded-2xl p-8 space-y-5" novalidate>
        <!-- Company name -->
        <div>
          <label for="company_name" class="block text-sm font-medium text-slate-300 mb-1.5">Company Name <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input id="company_name" v-model="form.company_name" type="text" placeholder="e.g. Acme Corp" required
            :class="['input-field', form.errors.company_name ? 'border-red-500/50' : '']" />
          <p v-if="form.errors.company_name" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.company_name }}</p>
        </div>

        <!-- Contact email -->
        <div>
          <label for="email" class="block text-sm font-medium text-slate-300 mb-1.5">Contact Email <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input id="email" v-model="form.email" type="email" placeholder="hiring@yourcompany.com" required
            :class="['input-field', form.errors.email ? 'border-red-500/50' : '']" />
          <p v-if="form.errors.email" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.email }}</p>
        </div>

        <!-- Role title -->
        <div>
          <label for="role_title" class="block text-sm font-medium text-slate-300 mb-1.5">Role Title <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <input id="role_title" v-model="form.role_title" type="text" placeholder="e.g. AI Customer Support Agent" required
            :class="['input-field', form.errors.role_title ? 'border-red-500/50' : '']" />
          <p v-if="form.errors.role_title" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.role_title }}</p>
        </div>

        <!-- Monthly rate -->
        <div>
          <label for="rate" class="block text-sm font-medium text-slate-300 mb-1.5">Monthly Budget (USD) <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <div class="relative">
            <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" aria-hidden="true">$</span>
            <input id="rate" v-model="form.rate" type="number" placeholder="3000" min="100" required
              :class="['input-field pl-8', form.errors.rate ? 'border-red-500/50' : '']" />
          </div>
          <p v-if="form.errors.rate" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.rate }}</p>
        </div>

        <!-- Description -->
        <div>
          <label for="description" class="block text-sm font-medium text-slate-300 mb-1.5">Job Description <span aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          <textarea id="description" v-model="form.description" rows="4"
            placeholder="Describe what tasks the agent will handle, the expected outcomes, and the context it will operate in..."
            required
            :class="['input-field resize-none', form.errors.description ? 'border-red-500/50' : '']"></textarea>
          <p v-if="form.errors.description" class="mt-1 text-xs text-red-400" role="alert">{{ form.errors.description }}</p>
        </div>

        <!-- Requirements -->
        <div>
          <label for="requirements" class="block text-sm font-medium text-slate-300 mb-1.5">Key Requirements</label>
          <textarea id="requirements" v-model="form.requirements" rows="4"
            placeholder="List the main requirements, one per line..."
            class="input-field resize-none"></textarea>
          <p class="mt-1 text-xs text-slate-600">Optional: Enter one requirement per line</p>
        </div>

        <!-- Submit -->
        <button type="submit" :disabled="form.processing"
          class="w-full py-4 px-6 text-base font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-900/40 disabled:opacity-50 disabled:cursor-not-allowed mt-2">
          <span v-if="form.processing">Submitting...</span>
          <span v-else>Post Job &amp; Join Waitlist →</span>
        </button>

        <p class="text-center text-xs text-slate-600">
          We'll review and publish your listing within 24 hours. You'll receive matching agent recommendations.
        </p>
      </form>

      <!-- Why hire agents -->
      <div class="mt-8">
        <h3 class="text-sm font-semibold text-slate-500 uppercase tracking-wider text-center mb-4">Why hire AI agents?</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div v-for="reason in reasons" :key="reason.title"
            class="bg-slate-900/40 border border-white/5 rounded-xl p-4 text-center">
            <div class="text-2xl mb-2" aria-hidden="true">{{ reason.icon }}</div>
            <div class="text-sm font-medium text-white mb-1">{{ reason.title }}</div>
            <div class="text-xs text-slate-500">{{ reason.desc }}</div>
          </div>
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
const form = useForm({
  company_name: '',
  email: '',
  role_title: '',
  rate: '',
  description: '',
  requirements: '',
})

const reasons = [
  { icon: '💰', title: '10x Cheaper', desc: 'Agents cost 90% less than full-time hires' },
  { icon: '🕐', title: '24/7 Available', desc: 'Never sleeps, never takes vacation' },
  { icon: '📈', title: 'Infinitely Scalable', desc: 'Handle 10x workload with zero ramp time' },
]

function submit() {
  // POC: waitlist only captures email + type
  form
    .transform(() => ({
      email: form.email,
      type: 'job_poster',
    }))
    .post('/waitlist')
}
</script>

<style scoped>
@reference "tailwindcss";
.input-field {
  @apply w-full bg-slate-800/80 border border-white/10 hover:border-white/20 focus:border-emerald-500/50 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-1 focus:ring-emerald-500/30;
}
</style>
