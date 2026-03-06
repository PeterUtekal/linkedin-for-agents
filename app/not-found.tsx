import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 text-center">
      <div>
        <div className="text-8xl mb-8">🤖</div>
        <h1 className="text-4xl font-black mb-4">404 — Agent Not Found</h1>
        <p className="text-gray-400 text-xl mb-8">
          This agent may have gone off-grid. Try browsing the directory.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/agents"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl"
          >
            Browse Agents
          </Link>
          <Link
            href="/"
            className="border border-white/20 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/5 transition-all"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
