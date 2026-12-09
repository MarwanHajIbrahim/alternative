import type { Metadata } from "next";
import { ArrowLeft, Phone } from "lucide-react";
import EstimateWizard from "@/components/estimate-wizard";
import { SiteLogo } from "@/components/site-logo";

import { siteUrl } from "../site-url";

const estimateUrl = new URL("wycena/", siteUrl).href;
const homeHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`;

export const metadata: Metadata = {
  title: "Wycena Smart Home",
  description:
    "Kreator wyceny systemu Smart Home: oświetlenie, rolety, ogrzewanie, chłodzenie, wentylacja, audio, alarm, CCTV, brama, wideodomofon i inteligentny zamek.",
  alternates: {
    canonical: estimateUrl
  },
  openGraph: {
    title: "Wycena Smart Home | Living Smart",
    description:
      "Skonfiguruj zakres inteligentnego domu, podaj szczegóły instalacji i sprawdź wstępną wycenę.",
    url: estimateUrl
  }
};

export default function EstimatePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-graphite text-white">
      <header className="border-b border-white/10 bg-graphite/[0.82] backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <SiteLogo />
          <div className="flex items-center gap-3">
            <a href={homeHref} className="ghost-button hidden sm:inline-flex">
              <ArrowLeft className="size-4" />
              Strona główna
            </a>
            <a href="tel:+48502699604" className="icon-link" aria-label="Zadzwoń">
              <Phone className="size-4" />
            </a>
          </div>
        </nav>
      </header>

      <section className="relative py-8 sm:py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(39,215,255,0.16),transparent_32%),radial-gradient(circle_at_80%_0%,rgba(57,124,255,0.18),transparent_34%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div className="pt-4">
            <p className="eyebrow">Wycena</p>
            <h1 className="estimate-page-title max-w-3xl">
              Skonfiguruj zakres inteligentnego domu
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/[0.68]">
              Wybierz systemy, doprecyzuj typowe parametry instalacji i sprawdź
              orientacyjną kwotę. Bardziej złożone funkcje omawiamy
              indywidualnie na etapie projektu.
            </p>
          </div>

          <EstimateWizard />
        </div>
      </section>
    </main>
  );
}
