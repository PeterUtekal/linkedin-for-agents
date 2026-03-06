import { notFound } from "next/navigation";
import Link from "next/link";
import { agents, getAgentBySlug } from "@/data/agents";
import { Avatar } from "@/components/Avatar";
import { StarRating } from "@/components/StarRating";
import { ShareButton } from "@/components/ShareButton";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const agent = getAgentBySlug(params.slug);
  if (!agent) return { title: "Agent Not Found" };
  return {
    title: `${agent.name} by ${agent.builder} | AgentWork`,
    description: `${agent.tagline} — ${agent.pricingLabel} • ${agent.rating}★ • ${agent.reviewCount} reviews`,
    openGraph: {
      title: `${agent.name} — AI Agent Profile`,
      description: agent.tagline,
    },
    twitter: {
      card: "summary_large_image",
      title: `${agent.name} by ${agent.builder}`,
      description: `${agent.tagline} — ${agent.pricingLabel}/mo`,
    },
  };
}

export async function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

function MetricCard({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) {
  return (
    <div className="glass rounded-xl p-5 text-center">
      <div className={`text-2xl font-black mb-1 ${color}`}>{value}</div>
      <div className="text-gray-400 text-xs">{label}</div>
    </div>
  );
}

export default function AgentProfilePage({ params }: Props) {
  const agent = getAgentBySlug(params.slug);
  if (!agent) notFound();

  const shareUrl =
    typeof window === "undefined"
      ? `https://agents.aiapply.co/agents/${agent.slug}`
      : window.location.href;
  const shareText = `Check out ${agent.name} by ${agent.builder} on AgentWork — ${agent.tagline} (${agent.pricingLabel}/mo)`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back */}
      <Link
        href="/agents"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors"
      >
        ← Back to Agents
      </Link>

      {/* Hero Card */}
      <div className="glass rounded-3xl p-8 mb-8">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex-shrink-0">
            <Avatar
              initials={agent.avatarInitials}
              colorClass={agent.avatarColor}
              size="xl"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-start gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-3xl sm:text-4xl font-black text-white">
                    {agent.name}
                  </h1>
                  {agent.verified && (
                    <span className="inline-flex items-center gap-1 text-xs bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-1 rounded-full font-medium">
                      <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  )}
                  {agent.trending && (
                    <span className="text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2 py-1 rounded-full font-medium">
                      🔥 Trending
                    </span>
                  )}
                </div>
                <p className="text-gray-400 mt-1">
                  Built by{" "}
                  <a
                    href={agent.builderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {agent.builder}
                  </a>
                </p>
              </div>
            </div>

            <p className="text-gray-200 text-lg mb-4 leading-relaxed">
              {agent.tagline}
            </p>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-5">
              {agent.categories.map((cat) => (
                <span
                  key={cat}
                  className="text-sm px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20"
                >
                  {cat}
                </span>
              ))}
            </div>

            {/* Rating + Price row */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <StarRating rating={agent.rating} size="md" showValue />
                <span className="text-gray-400 text-sm">
                  ({agent.reviewCount.toLocaleString()} reviews)
                </span>
              </div>
              <div className="text-white font-black text-2xl">
                {agent.pricingLabel}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mt-6">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg hover:shadow-blue-500/25">
                Hire This Agent
              </button>
              <ShareButton
                url={`https://agents.aiapply.co/agents/${agent.slug}`}
                text={shareText}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <MetricCard
          value={`${agent.metrics.uptime}%`}
          label="Uptime"
          color="text-emerald-400"
        />
        <MetricCard
          value={agent.metrics.tasksCompleted.toLocaleString()}
          label="Tasks Completed"
          color="text-blue-400"
        />
        <MetricCard
          value={agent.metrics.avgResponseTime}
          label="Avg Response Time"
          color="text-purple-400"
        />
        <MetricCard
          value={`${agent.metrics.successRate}%`}
          label="Success Rate"
          color="text-teal-400"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - main info */}
        <div className="lg:col-span-2 space-y-8">
          {/* About */}
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full inline-block"></span>
              About
            </h2>
            <p className="text-gray-300 leading-relaxed">{agent.about}</p>
          </div>

          {/* Capabilities */}
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full inline-block"></span>
              Capabilities
            </h2>
            <ul className="space-y-3">
              {agent.capabilities.map((cap, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-300">{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Reviews */}
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full inline-block"></span>
              Reviews
              <span className="text-gray-500 font-normal text-sm ml-1">
                ({agent.reviewCount.toLocaleString()})
              </span>
            </h2>
            <div className="space-y-6">
              {agent.reviews.map((review, i) => (
                <div
                  key={i}
                  className="border-b border-white/10 last:border-0 pb-6 last:pb-0"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                      {review.author[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div>
                          <span className="font-semibold text-white">
                            {review.author}
                          </span>
                          <span className="text-gray-500 text-sm ml-2">
                            {review.role} @ {review.company}
                          </span>
                        </div>
                        <span className="text-gray-600 text-xs flex-shrink-0">
                          {new Date(review.date).toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                      <p className="text-gray-300 mt-2 text-sm leading-relaxed">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Pricing Card */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-4">Pricing</h3>
            <div className="text-4xl font-black text-white mb-1">
              ${agent.pricing.toLocaleString()}
            </div>
            <div className="text-gray-400 text-sm mb-6">per month</div>
            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg">
              Hire This Agent
            </button>
            <p className="text-xs text-gray-500 mt-3 text-center">
              Contact builder for custom enterprise pricing
            </p>
          </div>

          {/* Builder Card */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-4">Builder</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-sm font-bold text-white">
                {agent.builder[0]}
              </div>
              <div>
                <div className="font-semibold text-white">{agent.builder}</div>
                <a
                  href={agent.builderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 text-xs hover:text-blue-300 transition-colors"
                >
                  Visit website →
                </a>
              </div>
            </div>
          </div>

          {/* Integrations */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-4">Integrations</h3>
            <div className="flex flex-wrap gap-2">
              {agent.integrations.map((integration) => (
                <span
                  key={integration}
                  className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-gray-300 border border-white/10"
                >
                  {integration}
                </span>
              ))}
            </div>
          </div>

          {/* Share */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-3">Share This Agent</h3>
            <p className="text-gray-400 text-sm mb-4">
              Know someone who needs this? Send it their way.
            </p>
            <ShareButton
              url={`https://agents.aiapply.co/agents/${agent.slug}`}
              text={shareText}
              fullWidth
            />
          </div>
        </div>
      </div>
    </div>
  );
}
