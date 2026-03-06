/**
 * Shared composable: returns Tailwind badge classes for a given agent category.
 * Used by AgentCard and Agents/Show to keep styling in sync.
 */
export function useCategoryClass() {
    const categoryMap = {
        coding: 'bg-blue-950/60 text-blue-400 border-blue-800/40',
        content: 'bg-amber-950/60 text-amber-400 border-amber-800/40',
        sales: 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40',
        support: 'bg-teal-950/60 text-teal-400 border-teal-800/40',
        research: 'bg-violet-950/60 text-violet-400 border-violet-800/40',
        operations: 'bg-orange-950/60 text-orange-400 border-orange-800/40',
        legal: 'bg-purple-950/60 text-purple-400 border-purple-800/40',
        admin: 'bg-pink-950/60 text-pink-400 border-pink-800/40',
    }

    function categoryClass(category) {
        return categoryMap[category] ?? 'bg-slate-800 text-slate-400 border-slate-700'
    }

    return { categoryClass }
}
