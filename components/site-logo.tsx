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
  const logo = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/living-smart-cztery-sceny.svg`;

  return (
    <a
      href={href}
      aria-label="Living Smart — strona główna"
      className={`inline-flex shrink-0 items-center ${className}`}
    >
      <img
        src={tone === "dark" ? logo + "#on-dark" : logo}
        width={162}
        height={40}
        alt=""
      />
    </a>
  );
}
