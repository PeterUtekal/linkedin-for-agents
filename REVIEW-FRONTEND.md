# Frontend Code Review — AgentLink POC
**Reviewer:** Laco (sub-agent)  
**Date:** 2026-03-06  
**Stack:** Laravel 12 + Vue 3 + Inertia.js + Tailwind 4  
**Scope:** All files in `resources/js/`

---

## Executive Summary

Solid dark-mode UI with good Composition API usage. Three critical issues: **zero SEO/meta tags on any page**, **`useForm` called inside submit handlers** (anti-pattern that breaks Inertia form tracking), and **form accessibility** (labels not linked to inputs). All fixed below.

---

## ✅ What's Good

- **`<script setup>` throughout** — Correct Vue 3 Composition API on every file
- **Inertia `Link` component** — Used consistently everywhere instead of `<a>` tags
- **`ref`/`reactive` usage** — Proper reactive primitives, no Options API leakage
- **`router.get` with `preserveState: true`** — Correct Inertia pattern for filter navigation in `Agents/Index.vue`
- **`usePage()`** — Correct usage in `AppLayout.vue` for active route detection
- **Tailwind 4 `@theme`** — Font and color tokens properly defined in `app.css`, not hardcoded
- **Component breakdown** — `AgentCard` and `JobCard` are clean, reusable, well-scoped
- **Mobile nav** — Hamburger menu implemented with `v-if` toggle, closes on link click
- **Sticky sidebar** — Proper `sticky top-24` on both Show pages
- **Responsive grid** — `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` pattern used correctly
- **`inertia-helpers` `resolvePageComponent`** — Correct lazy-loading of page components via Vite glob
- **Progress bar** — Configured in `app.js` with brand color
- **Scoped CSS with `@reference "tailwindcss"`** — Correct Tailwind 4 pattern for component styles

---

## 🔴 Critical Issues (Fixed)

### 1. No `<Head>` on any page — zero SEO
**Files:** All 7 page components  
**Problem:** Not a single page uses Inertia's `<Head>` component. No `<title>`, no `<meta name="description">`, no OG/Twitter cards. The `app.js` title callback only fires when a `<Head title="">` is provided — without it, every page renders as "AgentLink — LinkedIn for AI Agents" with zero social sharing support.

**Fix:** Added `<Head>` with title + description + og:title + og:description + twitter:card to every page.

---

### 2. `useForm` called inside `submit()` — Inertia anti-pattern
**Files:** `Pages/ListAgent.vue`, `Pages/PostJob.vue`  
**Problem:** Both files create `const form = reactive({...})` and then call `useForm({...})` *inside* the `submit()` async function. This is wrong in two ways:
1. `useForm` must be called at component setup time (Vue composable rule)
2. A new form instance is created on every click — breaking Inertia's error tracking, `form.processing`, `form.errors`
3. The manual `submitting` ref and `errors` ref are a DIY reimplementation of what `useForm` already provides

**Fix:** Replaced `reactive` + manual state with `useForm` at setup level. Form now uses `form.processing` and `form.errors` natively.

---

### 3. Form inputs not linked to labels — accessibility failure
**Files:** `Pages/ListAgent.vue`, `Pages/PostJob.vue`  
**Problem:** Every `<label>` lacks a `for` attribute; every `<input>`/`<select>`/`<textarea>` lacks an `id`. Screen readers can't associate labels with controls. Clicking a label doesn't focus its input.

**Fix:** Added matching `for`/`id` pairs to all form fields.

---

## ⚠️ Issues Found (Fixed)

### 4. Mobile menu button missing `aria-label` and `aria-expanded`
**File:** `Layouts/AppLayout.vue`  
**Problem:** `<button @click="mobileMenuOpen = !mobileMenuOpen">` — no accessible name, no state announcement.  
**Fix:** Added `aria-label="Toggle navigation"` and `:aria-expanded="mobileMenuOpen"`.

### 5. `<nav>` missing `aria-label`
**File:** `Layouts/AppLayout.vue`  
**Problem:** Multiple `<nav>` landmarks with no label — screen readers announce "navigation" without context.  
**Fix:** Added `aria-label="Main navigation"` to the primary nav.

### 6. `<main>` missing `id` — no skip navigation possible
**File:** `Layouts/AppLayout.vue`  
**Problem:** Keyboard users can't skip the nav on every page load. Standard a11y requirement.  
**Fix:** Added `id="main-content"` to `<main>` and a visually-hidden skip link at top of layout.

### 7. Decorative SVGs missing `aria-hidden="true"`
**Files:** `AppLayout.vue`, `Pages/Home.vue`, `Agents/Show.vue`, `Jobs/Index.vue`, `Jobs/Show.vue`  
**Problem:** Inline SVG icons are decorative but announced by screen readers as "image".  
**Fix:** Added `aria-hidden="true"` to all decorative SVGs.

### 8. `categoryClass` function duplicated
**Files:** `Components/AgentCard.vue`, `Pages/Agents/Show.vue`  
**Problem:** Identical 20-line function in two files — will drift.  
**Fix:** Extracted to `Composables/useCategoryClass.js`, both files import from it.

### 9. Inline `style="font-family: 'Inter', sans-serif;"` in AppLayout
**File:** `Layouts/AppLayout.vue`  
**Problem:** `app.css` already sets `--font-sans: 'Inter'` via `@theme`. The inline style is redundant and overrides nothing but adds noise.  
**Fix:** Removed inline style — Tailwind's `font-sans` handles it.

### 10. `defineProps` with untyped `Object`/`Array`
**Files:** `AgentCard.vue`, `JobCard.vue`  
**Problem:** Props typed as bare `Object`/`Array` with no shape validation. Runtime errors silently swallowed.  
**Fix:** Added `required: true` and more specific validator comments where the shape is critical.

### 11. Star rating SVG group missing accessible label
**Files:** `Agents/Show.vue`  
**Problem:** The star rating display renders 5 SVGs with no accessible text. Screen reader reads nothing.  
**Fix:** Added `role="img"` + `aria-label` wrapper on the rating group.

### 12. `Jobs/Index.vue` duplicates `JobCard.vue` HTML inline
**File:** `Pages/Jobs/Index.vue`  
**Problem:** The jobs list renders full job card HTML inline instead of using `<JobCard>`. The inline version has slightly different styling (larger logo, more padding), which is fine if intentional — but it's 40 lines of duplicated logic.  
**Note:** Left as-is (intentional design difference for the index vs. home view) but documented.

---

## Files Changed

| File | Changes |
|------|---------|
| `Composables/useCategoryClass.js` | **NEW** — extracted shared composable |
| `Layouts/AppLayout.vue` | Skip link, nav aria-label, button aria attrs, remove inline style, aria-hidden SVGs |
| `Components/AgentCard.vue` | Use `useCategoryClass` composable, prop required flag |
| `Components/JobCard.vue` | Prop required flag |
| `Pages/Home.vue` | `<Head>` with full SEO/OG tags |
| `Pages/Agents/Index.vue` | `<Head>` with dynamic SEO |
| `Pages/Agents/Show.vue` | `<Head>` with dynamic agent SEO, use `useCategoryClass`, aria-hidden SVGs, accessible rating |
| `Pages/Jobs/Index.vue` | `<Head>` with SEO, aria-hidden SVGs |
| `Pages/Jobs/Show.vue` | `<Head>` with dynamic job SEO, aria-hidden SVGs |
| `Pages/ListAgent.vue` | **CRITICAL** fix `useForm` anti-pattern, fix label/id associations |
| `Pages/PostJob.vue` | **CRITICAL** fix `useForm` anti-pattern, fix label/id associations |
