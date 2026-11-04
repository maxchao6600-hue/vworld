import { siteConfig } from "@/lib/site";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-ink ${className}`}>
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#e2b657" />
        <path d="M9 10 L18 27 L27 10" fill="none" stroke="#14120c" strokeWidth="2.4" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-[0.18em]">{siteConfig.name}</span>
    </span>
  );
}
