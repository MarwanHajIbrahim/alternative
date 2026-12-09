type SiteLogoProps = {
  href?: string;
  className?: string;
  tone?: "dark" | "light";
};

export function SiteLogo({
  href = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`,
  className = "",
  tone = "light"
}: SiteLogoProps) {
  const onDark = tone === "dark";

  return (
    <a
      href={href}
      aria-label="Living Smart — strona główna"
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap ${className}`}
      style={{ color: onDark ? "#F7F1E6" : "#30382E", textDecoration: "none" }}
    >
      <svg width="35" height="43" viewBox="0 0 36 44" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12.3 32.5v-2.7c0-3.1-1.6-5.3-3.8-7.8a12.1 12.1 0 1 1 19 0c-2.2 2.5-3.8 4.7-3.8 7.8v2.7H12.3Z" />
          <path d="M12.8 36h10.4m-8.6 3.4h6.8" />
        </g>
        <g stroke={onDark ? "#E3B58B" : "#985F3B"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16.1 32v-8l-3.5-3.5v-3.2m7.3 14.7V21.8l3.5-3.5v-3.1" />
          <circle cx="12.6" cy="15.7" r="1.5" />
          <circle cx="23.4" cy="13.7" r="1.5" />
        </g>
      </svg>
      <span className="text-[1.42rem] leading-none tracking-[-0.06em]">
        <span className="font-semibold">Living</span>{" "}
        <span className="font-normal">Smart</span>
      </span>
    </a>
  );
}
