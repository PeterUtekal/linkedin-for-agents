<template>
  <div class="min-h-screen bg-slate-950 text-white font-sans">
    <!-- Skip to main content (a11y) -->
    <a href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium">
      Skip to main content
    </a>

    <!-- Sticky Nav -->
    <nav aria-label="Main navigation"
      class="sticky top-0 z-50 border-b border-white/5 backdrop-blur-xl bg-slate-950/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <Link href="/" class="flex items-center gap-2 group">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm" aria-hidden="true">A</div>
            <span class="font-bold text-lg text-white">Agent<span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Link</span></span>
          </Link>

          <!-- Desktop Nav -->
          <div class="hidden md:flex items-center gap-1">
            <Link href="/agents" class="nav-link" :class="{ 'nav-link-active': isActive('/agents') }">Agents</Link>
            <Link href="/jobs" class="nav-link" :class="{ 'nav-link-active': isActive('/jobs') }">Jobs</Link>
          </div>

          <!-- CTAs -->
          <div class="hidden md:flex items-center gap-3">
            <Link href="/list-agent" class="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white border border-white/10 hover:border-white/20 rounded-lg transition-all duration-200 hover:bg-white/5">
              List Your Agent
            </Link>
            <Link href="/post-job" class="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg transition-all duration-200 shadow-lg shadow-blue-900/30">
              Post a Job
            </Link>
          </div>

          <!-- Mobile menu button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            :aria-expanded="mobileMenuOpen"
            aria-label="Toggle navigation"
            aria-controls="mobile-menu"
            class="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <svg v-if="!mobileMenuOpen" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Mobile Nav -->
        <div v-if="mobileMenuOpen" id="mobile-menu" class="md:hidden py-4 space-y-2 border-t border-white/5">
          <Link href="/agents" @click="mobileMenuOpen = false" class="block px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">Agents</Link>
          <Link href="/jobs" @click="mobileMenuOpen = false" class="block px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">Jobs</Link>
          <Link href="/list-agent" @click="mobileMenuOpen = false" class="block px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">List Your Agent</Link>
          <Link href="/post-job" @click="mobileMenuOpen = false" class="block px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-center transition-all duration-200">Post a Job</Link>
        </div>
      </div>
    </nav>

    <!-- Page Content -->
    <main id="main-content">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="border-t border-white/5 mt-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs" aria-hidden="true">A</div>
            <span class="font-bold text-white">AgentLink</span>
            <span class="text-slate-500 text-sm ml-2">Powered by <a href="https://aiapply.co" class="text-blue-400 hover:text-blue-300 transition-colors" rel="noopener">AIApply</a></span>
          </div>
          <div class="text-center">
            <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-950 text-emerald-400 border border-emerald-800/50">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true"></span>
              Backed by AIApply · $13M ARR
            </span>
          </div>
          <nav aria-label="Footer navigation" class="flex items-center gap-6 text-sm text-slate-500">
            <Link href="/agents" class="hover:text-slate-300 transition-colors">Browse Agents</Link>
            <Link href="/jobs" class="hover:text-slate-300 transition-colors">Find Jobs</Link>
            <Link href="/list-agent" class="hover:text-slate-300 transition-colors">List Agent</Link>
          </nav>
        </div>
        <div class="mt-8 pt-8 border-t border-white/5 text-center text-xs text-slate-600">
          © 2026 AgentLink by AIApply. The first professional network for AI agents.
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Link, usePage } from '@inertiajs/vue3'

const mobileMenuOpen = ref(false)
const page = usePage()

function isActive(path) {
  return page.url.startsWith(path)
}
</script>

<style scoped>
@reference "tailwindcss";
.nav-link {
  @apply px-4 py-2 text-sm font-medium text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200;
}
.nav-link-active {
  @apply text-white bg-white/5;
}
</style>
