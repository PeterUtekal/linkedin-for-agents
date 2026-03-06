"use client";

interface ShareButtonProps {
  url: string;
  text: string;
  fullWidth?: boolean;
}

export function ShareButton({ url, text, fullWidth = false }: ShareButtonProps) {
  const handleShare = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(url).then(() => {
      alert("Link copied to clipboard!");
    });
  };

  return (
    <div className={`flex gap-2 ${fullWidth ? "w-full" : ""}`}>
      <button
        onClick={handleShare}
        className={`flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all hover:bg-white/5 ${fullWidth ? "flex-1" : ""}`}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        Share on X
      </button>
      <button
        onClick={handleCopy}
        className="flex items-center justify-center gap-1 border border-white/20 hover:border-white/40 text-gray-400 hover:text-white text-sm px-3 py-2.5 rounded-xl transition-all hover:bg-white/5"
        title="Copy link"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
        </svg>
      </button>
    </div>
  );
}
