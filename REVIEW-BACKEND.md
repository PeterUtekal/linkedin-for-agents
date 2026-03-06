# Backend Code Review — AgentLink POC

**Reviewer:** Laco (AI Engineering Review)  
**Date:** 2026-03-06  
**Stack:** Laravel 12 · PHP 8.4 · SQLite · Inertia.js  
**Scope:** All PHP files in `app/`, `database/`, `routes/`

---

## Executive Summary

Solid POC foundation — clean architecture, proper route model binding, sensible model design. The main issues are: unvalidated query parameters going directly into arithmetic/queries (type error + injection risk), missing DB indexes for the query patterns in use, and a few type-hint gaps. Fixed directly where marked.

---

## ✅ What's Good

### Architecture
- **Single-action controllers** (`ListAgentController`, `PostJobController`) — correct SRP usage for simple page renders
- **Route model binding with slug** — `{agent:slug}` and `{agentJob:slug}` correctly declared in both routes AND `getRouteKeyName()` in models. No manual `Agent::where('slug', ...)->firstOrFail()` anywhere
- **Inertia return types** — all controller methods typed as `Response` from `Inertia\Response`
- **Explicit data projection** — controllers map model attributes to arrays explicitly instead of dumping entire models to the frontend. Correct: avoids accidental data leaks
- **CSRF** — the `POST /waitlist` route lives in the `web` middleware group; Laravel's `VerifyCsrfToken` middleware covers it automatically

### Models
- **`$fillable` defined on all models** — no `$guarded = []` shortcuts
- **JSON casts** — `capabilities` and `reviews` cast to `array` on both Agent and AgentJob
- **Boolean casts** — `is_featured`, `is_trending` correctly cast; no raw `0/1` leaking to frontend
- **`pricing_monthly` and `rate_monthly` stored as cents** — correct approach, avoids float precision issues
- **`getRouteKeyName()`** — properly overriding slug as route key on Agent and AgentJob

### Migrations
- **`slug` uniquely indexed** on both `agents` and `agent_jobs`
- **`email` uniquely indexed** on `waitlist_entries`
- **`down()` methods exist** on all custom migrations
- **Enum column for `category`** in agents table — enforces valid values at DB level

### Validation (WaitlistController)
- Email and type are validated before write
- `firstOrCreate` avoids duplicate entries cleanly

---

## ⚠️ Issues Found

### 1. Unvalidated arithmetic on user input — `AgentController::index()`
**File:** `app/Http/Controllers/AgentController.php` — lines 18–24  
**Severity:** 🔴 Critical

```php
// BEFORE (bug):
if ($request->filled('min_price')) {
    $query->where('pricing_monthly', '>=', $request->min_price * 100);  // TypeError if non-numeric
}
```

`$request->min_price` is a raw string from user input. Multiplying a non-numeric string by 100 in PHP 8 throws a `TypeError`. A request like `?min_price=abc` crashes the controller.

**Fix:** Validate all filter parameters before use. ✅ Fixed in code.

---

### 2. Unvalidated `category` filter — `AgentController::index()`
**File:** `app/Http/Controllers/AgentController.php` — line 14  
**Severity:** ⚠️ Important

```php
// BEFORE:
if ($request->filled('category')) {
    $query->where('category', $request->category);  // any string accepted
}
```

While Eloquent parameterises the value (no SQL injection), passing an arbitrary string means a query for `?category=foobar` silently returns zero results rather than a 422. Should be validated against the known enum. ✅ Fixed in code.

---

### 3. Unused import in `WaitlistController`
**File:** `app/Http/Controllers/WaitlistController.php` — line 7  
**Severity:** ⚠️ Minor

```php
use Illuminate\Validation\ValidationException;  // never used
```

Dead import. ✅ Removed.

---

### 4. Using raw `$request->email` / `$request->type` after `validate()`
**File:** `app/Http/Controllers/WaitlistController.php` — lines 14–17  
**Severity:** ⚠️ Important

```php
// BEFORE:
$request->validate([...]);
WaitlistEntry::firstOrCreate(
    ['email' => $request->email],   // raw input, not validated output
    ['type' => $request->type]
);
```

Best practice: use `$request->validated()` to get only the keys that passed validation. This ensures no extra fields can slip through and clearly communicates intent. ✅ Fixed in code.

---

### 5. No rate limiting on `POST /waitlist`
**File:** `routes/web.php`  
**Severity:** ⚠️ Important

The waitlist endpoint accepts unlimited POSTs per IP. A single script could enumerate the entire `agent_builder`/`job_poster` signup for spam or abuse. ✅ Fixed — throttle middleware added.

---

### 6. Missing database indexes for query patterns in use
**Files:** Both agent/job migrations  
**Severity:** ⚠️ Important

The queries issued by controllers:
- `AgentController::index()` — `WHERE category = ?` + `ORDER BY is_trending DESC, rating DESC`
- `JobController::index()` — `ORDER BY is_featured DESC, posted_at DESC`
- `HomeController::index()` — `ORDER BY is_featured DESC, is_trending DESC, rating DESC`

None of the columns used in `WHERE` or `ORDER BY` have indexes beyond `slug`. With even a few thousand agents, these turn into full table scans.

✅ Fixed — added indexes to both migrations.

---

### 7. Model scopes missing type hints
**Files:** `app/Models/Agent.php`, `app/Models/AgentJob.php`  
**Severity:** ⚠️ Minor

```php
// BEFORE:
public function scopeFeatured($query)  // no parameter type, no return type
```

Scopes should be typed against `Illuminate\Database\Eloquent\Builder`. ✅ Fixed in code.

---

### 8. `WaitlistEntry` has no `$casts`
**File:** `app/Models/WaitlistEntry.php`  
**Severity:** ⚠️ Minor

The `type` column is an enum at the DB level but `WaitlistEntry::$casts` is absent entirely. PHP enum casting (`AgentType::class`) isn't needed for a POC, but at minimum the `type` attribute should be acknowledged. Added for explicitness. ✅ Fixed.

---

### 9. Extra DB queries — `Agent::count()` and `AgentJob::count()`
**Files:** `HomeController.php`, `AgentController.php`, `JobController.php`  
**Severity:** ⚠️ Minor

```php
// AgentController::index() — two hits to agents table:
$agents = $query->...->get();
'total' => Agent::count(),   // second query, ignores filters
```

The `total` reflects all agents, not the filtered count. The stats banner in HomeController similarly runs two independent `count()` queries when `get()` already fetched the data. For POC this is acceptable but worth noting. Not auto-fixed (pagination would be the real fix here).

---

### 10. Old-style Laravel accessors
**Files:** `app/Models/Agent.php`, `app/Models/AgentJob.php`  
**Severity:** ⚠️ Minor (style)

```php
// Works, but deprecated style from Laravel 8:
public function getPricingFormattedAttribute(): string { ... }
```

Laravel 9+ recommends the new `Attribute::make()` casting API. The old style still works in Laravel 12 but will be removed eventually.

```php
// Preferred style:
use Illuminate\Database\Eloquent\Casts\Attribute;

protected function pricingFormatted(): Attribute
{
    return Attribute::make(
        get: fn () => $this->formatPrice($this->pricing_monthly),
    );
}
```

Not fixed (POC, both styles work) — flagged for future refactor.

---

### 11. `decimal('rating', 2, 1)` — confusing precision
**File:** `database/migrations/2026_03_06_155608_create_agents_table.php`  
**Severity:** ⚠️ Minor

`decimal(2, 1)` means 2 total digits, 1 decimal place: supports 0.0–9.9. That works for a 0–5 rating but the number `2` reads as "two decimal places" at first glance. Consider `decimal(3, 1)` (supports 0.0–99.9, clearly more readable intent) or add a comment. Not changed since the DB semantics are correct.

---

## 🔴 Summary of Critical Issues

| # | File | Issue | Fixed |
|---|------|-------|-------|
| 1 | `AgentController.php` | `$request->min_price * 100` — TypeError on non-numeric input | ✅ |
| 2 | `AgentController.php` | `category` filter unvalidated against enum | ✅ |

All critical issues have been fixed in code. Important issues (rate limiting, indexes, type hints, validated()) also fixed.

---

## Changes Applied to Code

1. **`app/Http/Controllers/AgentController.php`** — Added `validate()` call for all three filter params with `Rule::in()` for category and `numeric/min:0` for prices
2. **`app/Http/Controllers/WaitlistController.php`** — Removed unused import, switched to `$request->validated()`
3. **`routes/web.php`** — Added `throttle:10,1` middleware to waitlist route
4. **`app/Models/Agent.php`** — Added `Builder` type hints to scopes
5. **`app/Models/AgentJob.php`** — Added `Builder` type hints to scopes
6. **`app/Models/WaitlistEntry.php`** — Added `$casts` array
7. **`database/migrations/2026_03_06_155608_create_agents_table.php`** — Added indexes on `category`, composite on `(is_featured, is_trending, rating)`
8. **`database/migrations/2026_03_06_155609_create_agent_jobs_table.php`** — Added composite index on `(is_featured, posted_at)`
