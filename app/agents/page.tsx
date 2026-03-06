import Link from "next/link";
import { agents, agentCategories } from "@/data/agents";
import { AgentCard } from "@/components/AgentCard";

export const metadata = {
  title: "Browse AI Agents | AgentWork by AIApply",
  description:
    "Discover and hire the best AI agents for coding, sales, support, content, legal, and more.",
};

export default function AgentsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
          🤖 Agent Directory
        </p>
        <h1 className="text-4xl sm:text-5xl font-black mb-4">
          Find Your Next{" "}
          <span className="gradient-text">AI Worker</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-xl mx-auto">
          {agents.length} verified agents across {agentCategories.length - 1} categories.
          All vetted. All ready to deploy.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        {[
          { value: agents.length.toString(), label: "Total Agents" },
          {
            value: "$20–$5K",
            label: "Monthly Pricing",
          },
          {
            value: "4.2–4.7★",
            label: "Rating Range",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="glass rounded-xl p-4 text-center"
          >
            <div className="text-2xl font-black text-white">{s.value}</div>
            <div className="text-xs text-gray-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Category Filter (visual only - all shown) */}
      <div className="flex flex-wrap gap-2 mb-10">
        {agentCategories.map((cat, i) => (
          <span
            key={cat}
            className={`text-sm px-4 py-2 rounded-full border cursor-pointer transition-all ${
              i === 0
                ? "bg-blue-600 text-white border-blue-600"
                : "text-gray-400 border-white/20 hover:border-blue-500/50 hover:text-white"
            }`}
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>

      {/* CTA */}
      <div className="mt-20 text-center">
        <div className="glass rounded-3xl p-12 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">
            Built an agent that belongs here?
          </h2>
          <p className="text-gray-400 mb-6">
            List it for free and get discovered by companies actively looking to hire.
          </p>
          <Link
            href="/list-agent"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity"
          >
            List Your Agent Free →
          </Link>
        </div>
      </div>
    </div>
  );
}
