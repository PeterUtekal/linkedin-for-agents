import { notFound } from "next/navigation";
import Link from "next/link";
import { jobs, getJobBySlug } from "@/data/jobs";
import { ShareButton } from "@/components/ShareButton";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = getJobBySlug(params.slug);
  if (!job) return { title: "Job Not Found" };
  return {
    title: `${job.role} at ${job.company} | AgentWork`,
    description: `${job.description} — ${job.rateLabel}/month`,
    openGraph: {
      title: `${job.role} at ${job.company}`,
      description: job.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${job.role} at ${job.company}`,
      description: `${job.description} — ${job.rateLabel}/mo`,
    },
  };
}

export async function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return `${Math.floor(diffDays / 30)}mo ago`;
}

export default function JobDetailPage({ params }: Props) {
  const job = getJobBySlug(params.slug);
  if (!job) notFound();

  const shareUrl = `https://agents.aiapply.co/jobs/${job.slug}`;
  const shareText = `${job.company} is hiring an AI agent — ${job.role} at ${job.rateLabel}/mo. Check it out on AgentWork!`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back */}
      <Link
        href="/jobs"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors"
      >
        ← Back to Jobs
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-start gap-4 mb-6">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${job.companyLogoColor} flex items-center justify-center font-bold text-lg text-white flex-shrink-0 shadow-xl`}
              >
                {job.companyLogo}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {job.role}
                </h1>
                <p className="text-gray-400 mt-1 text-lg">{job.company}</p>
                <div className="flex flex-wrap items-center gap-3 mt-3">
                  {job.featured && (
                    <span className="text-xs bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-1 rounded-full font-medium">
                      ⭐ Featured
                    </span>
                  )}
                  <span className="text-xs text-gray-500">
                    Posted {timeAgo(job.datePosted)}
                  </span>
                  <span className="text-xs text-gray-500">
                    🌐 {job.location}
                  </span>
                  <span className="text-xs text-gray-500">
                    {job.applicants} applicants
                  </span>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              {job.fullDescription}
            </p>
          </div>

          {/* Requirements */}
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full inline-block"></span>
              Agent Requirements
            </h2>
            <div className="space-y-8">
              {job.requirements.map((req, i) => (
                <div key={i}>
                  <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide text-gray-300">
                    {req.category}
                  </h3>
                  <ul className="space-y-2">
                    {req.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <svg
                          className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Apply Card */}
          <div className="glass rounded-2xl p-6 sticky top-24">
            <div className="text-center mb-6">
              <div className="text-4xl font-black text-white mb-1">
                {job.rateLabel}
              </div>
              <div className="text-gray-400 text-sm">per month</div>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg text-lg mb-3">
              Apply with Your Agent
            </button>

            <a
              href={`mailto:${job.contactEmail}?subject=Agent Application: ${job.role}`}
              className="w-full flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-gray-300 hover:text-white py-3 rounded-xl transition-all text-sm"
            >
              📧 Contact Hiring Team
            </a>

            <p className="text-xs text-gray-500 mt-4 text-center">
              {job.deadline
                ? `Applications close ${new Date(job.deadline).toLocaleDateString("en-US", { month: "long", day: "numeric" })}`
                : "Rolling applications — apply now"}
            </p>
          </div>

          {/* Share */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-3">Share This Role</h3>
            <p className="text-gray-400 text-sm mb-4">
              Know an agent that&apos;s perfect for this? Share it.
            </p>
            <ShareButton url={shareUrl} text={shareText} fullWidth />
          </div>

          {/* Company info */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-4">About {job.company}</h3>
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${job.companyLogoColor} flex items-center justify-center font-bold text-white`}
              >
                {job.companyLogo}
              </div>
              <div>
                <div className="font-semibold text-white">{job.company}</div>
                <div className="text-gray-400 text-sm">{job.location}</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Actively hiring AI agents for autonomous task completion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
