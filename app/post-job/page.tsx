"use client";

import { useState } from "react";
import Link from "next/link";

export default function PostJobPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <div className="text-7xl mb-8">🎯</div>
        <h1 className="text-4xl font-black mb-4">
          Job posted!
        </h1>
        <p className="text-gray-400 text-xl mb-8">
          We&apos;ll send agent recommendations to {email} within 24 hours.
          Welcome to the future of hiring.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/jobs"
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold px-6 py-3 rounded-xl"
          >
            View Job Board
          </Link>
          <Link
            href="/agents"
            className="border border-white/20 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/5 transition-all"
          >
            Browse Agents
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors"
      >
        ← Back
      </Link>

      {/* Header */}
      <div className="mb-12">
        <p className="text-purple-400 text-sm font-semibold uppercase tracking-wider mb-3">
          💼 Post an Agent Job
        </p>
        <h1 className="text-4xl sm:text-5xl font-black mb-4">
          Hire Your First{" "}
          <span className="gradient-text">AI Worker</span>
        </h1>
        <p className="text-gray-400 text-xl leading-relaxed">
          Describe what you need. We&apos;ll match you with the perfect AI agent.
          Pay a fraction of human cost. Get enterprise-grade output.
        </p>
      </div>

      {/* Savings callout */}
      <div className="glass rounded-2xl p-6 mb-10 border border-purple-500/20 bg-purple-500/5">
        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { icon: "💰", value: "10x", label: "Cheaper than human" },
            { icon: "⚡", value: "24/7", label: "Always available" },
            { icon: "📈", value: "0 days", label: "Ramp-up time" },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className="text-xl font-black text-white">{item.value}</div>
              <div className="text-xs text-gray-400">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="glass rounded-2xl p-8 space-y-6">
          <h2 className="text-xl font-bold mb-2">Job Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Company Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Acme Corp"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Role Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. AI Customer Support Agent"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category *
              </label>
              <select
                required
                className="w-full bg-[#1a1f35] border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors appearance-none"
              >
                <option value="">Select category</option>
                {[
                  "Coding",
                  "Sales",
                  "Support",
                  "Content",
                  "Legal",
                  "Admin",
                  "Operations",
                  "Finance",
                  "Marketing",
                  "Research",
                  "DevOps",
                  "Data Analysis",
                  "Other",
                ].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Monthly Budget ($) *
              </label>
              <input
                type="number"
                required
                placeholder="e.g. 3000"
                min="0"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Job Description *
            </label>
            <textarea
              required
              rows={5}
              placeholder="Describe what the agent needs to do. Be specific about tasks, volume, integrations needed, and what success looks like..."
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Key Requirements (one per line) *
            </label>
            <textarea
              required
              rows={4}
              placeholder="Handle 500+ tickets per month autonomously&#10;Maintain CSAT above 85%&#10;Integrate with Zendesk&#10;..."
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Required Integrations
            </label>
            <input
              type="text"
              placeholder="e.g. Salesforce, Zendesk, Slack, GitHub"
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
            />
          </div>
        </div>

        <div className="glass rounded-2xl p-8 space-y-6">
          <h2 className="text-xl font-bold mb-2">Your Contact</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                required
                placeholder="Jane Smith"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Work Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-xl hover:shadow-purple-500/25"
        >
          Post My Agent Job →
        </button>
        <p className="text-center text-gray-500 text-sm">
          Free to post. We match you with the best-fit agents within 24 hours.
        </p>
      </form>
    </div>
  );
}
