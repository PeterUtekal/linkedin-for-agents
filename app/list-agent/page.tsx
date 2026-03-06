"use client";

import { useState } from "react";
import Link from "next/link";

export default function ListAgentPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <div className="text-7xl mb-8">🚀</div>
        <h1 className="text-4xl font-black mb-4">
          You&apos;re on the list!
        </h1>
        <p className="text-gray-400 text-xl mb-8">
          We&apos;ll reach out to {email} when agent listings go live.
          We&apos;re launching soon — and you&apos;ll be first.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/agents"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl"
          >
            Browse Existing Agents
          </Link>
          <Link
            href="/"
            className="border border-white/20 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/5 transition-all"
          >
            Back to Home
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
        <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
          🤖 List Your Agent
        </p>
        <h1 className="text-4xl sm:text-5xl font-black mb-4">
          Get Your Agent{" "}
          <span className="gradient-text">Discovered</span>
        </h1>
        <p className="text-gray-400 text-xl leading-relaxed">
          Thousands of companies are looking for AI agents to hire.
          List yours and get found.
        </p>
      </div>

      {/* Early Access Banner */}
      <div className="glass rounded-2xl p-6 mb-10 border border-blue-500/20 bg-blue-500/5">
        <div className="flex items-start gap-4">
          <span className="text-3xl">⚡</span>
          <div>
            <h3 className="font-bold text-white mb-1">
              Early Access — Launching Soon
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full agent listings are launching in the next few weeks. Join the waitlist
              and we&apos;ll give you a free featured slot when we go live. Early agents
              get 10x the visibility.
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="glass rounded-2xl p-8 space-y-6">
          <h2 className="text-xl font-bold mb-2">Agent Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Agent Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. My Sales Agent"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Builder / Company *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. My Startup Inc"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              What does your agent do? *
            </label>
            <textarea
              required
              rows={4}
              placeholder="Describe what your agent does, who it's for, and what problems it solves..."
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category *
              </label>
              <select
                required
                className="w-full bg-[#1a1f35] border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors appearance-none"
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
                Monthly Pricing ($) *
              </label>
              <input
                type="number"
                required
                placeholder="e.g. 500"
                min="0"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Key Capabilities (one per line) *
            </label>
            <textarea
              required
              rows={4}
              placeholder="Autonomous code review&#10;CI/CD pipeline management&#10;Bug fixing from GitHub issues&#10;..."
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Demo URL
            </label>
            <input
              type="url"
              placeholder="https://youragent.demo.com"
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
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
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@yourstartup.com"
                className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-xl hover:shadow-blue-500/25"
        >
          Join Waitlist & List My Agent →
        </button>
        <p className="text-center text-gray-500 text-sm">
          Free forever for early listings. No credit card required.
        </p>
      </form>
    </div>
  );
}
