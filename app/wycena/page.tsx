import type { Metadata } from "next";
import { ArrowUpLeft } from "lucide-react";
import EstimateWizard from "@/components/estimate-wizard";
import { SiteLogo } from "@/components/site-logo";
import { siteUrl } from "../site-url";
import "./estimate.css";

const estimateUrl = new URL("wycena/", siteUrl).href;
const homeHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`;

export const metadata: Metadata = {
  title: "Wycena inteligentnego domu",
  description: "Wybierz funkcje inteligentnego domu i przygotuj zapytanie o wycenę instalacji.",
  alternates: { canonical: estimateUrl },
  openGraph: {
    title: "Wycena inteligentnego domu | Living Smart",
    description: "Zaplanuj oświetlenie, ogrzewanie i automatykę dopasowane do Twojego domu.",
    url: estimateUrl
  }
};

export default function EstimatePage() {
  return (
    <div className="estimate-studio">
      <header className="estimate-masthead">
        <nav className="estimate-width" aria-label="Nawigacja wyceny">
          <SiteLogo />
          <a className="estimate-back" href={homeHref}>
            <ArrowUpLeft aria-hidden="true" size={17} /> Strona główna
          </a>
        </nav>
      </header>
      <main className="estimate-width estimate-layout">
        <div className="estimate-intro">
          <p className="estimate-kicker">Wycena instalacji</p>
          <h1>Twój dom,<br /><em>Twój zakres.</em></h1>
          <p className="estimate-lead">
            Wybierz funkcje, które chcesz mieć w domu. Przygotuj zakres instalacji i prześlij go nam do indywidualnej wyceny.
          </p>
        </div>
        <EstimateWizard />
      </main>
    </div>
  );
}
