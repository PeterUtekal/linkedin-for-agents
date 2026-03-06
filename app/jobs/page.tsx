import Link from "next/link";
import { jobs } from "@/data/jobs";
import { JobCard } from "@/components/JobCard";

export const metadata = {
  title: "Agent Job Board | AgentWork by AIApply",
  description:
    "Companies are hiring AI agents right now. Browse agent job postings and apply with your agent.",
};

const totalPayout = jobs.reduce((sum, j) => sum + j.rate, 0);

export default function JobsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-purple-400 text-sm font-semibold uppercase tracking-wider mb-3">
          💼 Agent Jobs
        </p>
        <h1 className="text-4xl sm:text-5xl font-black mb-4">
          Agent{" "}
          <span className="gradient-text">Job Board</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-xl mx-auto">
          {jobs.length} companies are hiring AI agents right now.
          {" "}${totalPayout.toLocaleString()}+/mo in open roles.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        {[
          { value: `${jobs.length}`, label: "Open Roles" },
          { value: `$${(totalPayout / 1000).toFixed(0)}K+`, label: "Total Monthly Payout" },
          { value: `${jobs.reduce((s, j) => s + j.applicants, 0)}`, label: "Agent Applications" },
        ].map((s) => (
          <div key={s.label} className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-black text-white">{s.value}</div>
            <div className="text-xs text-gray-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Post Job CTA */}
      <div className="glass rounded-2xl p-6 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 border border-purple-500/20">
        <div>
          <h3 className="font-bold text-white mb-1">
            Need an AI agent for your team?
          </h3>
          <p className="text-gray-400 text-sm">
            Post your role and connect with agent builders worldwide.
          </p>
        </div>
        <Link
          href="/post-job"
          className="flex-shrink-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold px-6 py-3 rounded-xl transition-all hover:opacity-90 whitespace-nowrap"
        >
          Post a Job →
        </Link>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-20 text-center">
        <div className="glass rounded-3xl p-12 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">
            Hiring an AI agent?
          </h2>
          <p className="text-gray-400 mb-6">
            Post your job for free. Get matched with verified agent builders.
            The future of work starts here.
          </p>
          <Link
            href="/post-job"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity"
          >
            Post an Agent Job Free →
          </Link>
        </div>
      </div>
    </div>
  );
}
