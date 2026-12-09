import { Zap } from "lucide-react";

type SiteLogoProps = {
  href?: string;
  className?: string;
  tone?: "dark" | "light";
};

export function SiteLogo({ href = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`, className = "", tone = "dark" }: SiteLogoProps) {
  const textClass = tone === "light" ? "text-graphite" : "text-white";
  const subTextClass = tone === "light" ? "text-graphite/60" : "text-white/[0.52]";
  const frameClass =
    tone === "light"
      ? "border-graphite/15 bg-graphite/[0.04]"
      : "border-white/[0.16] bg-white/[0.05]";
  const markClass = tone === "light" ? "text-graphite" : "text-white";

  return (
    <a
      href={href}
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Living Smart"
    >
      <span
        className={`relative grid size-11 place-items-center overflow-hidden rounded-[10px] border shadow-glow ${frameClass}`}
      >
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(39,215,255,0.45),transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.15),rgba(255,255,255,0.02))]" />
        <svg
          className={`relative size-7 ${markClass}`}
          viewBox="0 0 32 32"
          aria-hidden="true"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 16.3 16 8l9 8.3v8.2a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 24.5v-8.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M11.2 20.5h4.2m1.2 0h4.2M16 15v11"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <circle cx="11.2" cy="20.5" r="1.7" fill="#27D7FF" />
          <circle cx="20.8" cy="20.5" r="1.7" fill="#397CFF" />
          <circle cx="16" cy="15" r="1.7" fill="#27D7FF" />
        </svg>
        <Zap className="absolute right-1.5 top-1.5 size-3.5 text-cyanGlow" strokeWidth={2} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-base font-semibold tracking-[0.01em] ${textClass}`}>
          living-smart
        </span>
        <span className={`mt-1 text-[10px] uppercase ${subTextClass}`}>
          inteligentne instalacje
        </span>
      </span>
    </a>
  );
}
