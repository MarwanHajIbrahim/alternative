"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import { SiteLogo } from "./site-logo";
import LightScene from "./light-scene";
import SceneGallery from "./scene-gallery";
import HomeSections from "./home-sections";
import "../app/studio.css";

const estimateHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/wycena/`;
const navItems = [
  ["Rozwiązania", "#rozwiazania"], ["Sceny domowe", "#sceny"],
  ["Jak pracujemy", "#proces"], ["Wycena", estimateHref]
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="studio-page">
      <a className="skip-link" href="#start">Przejdź do treści</a>
      <header className="studio-header" onKeyDown={e => {
        if (e.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          document.getElementById("menu-trigger")?.focus();
        }
      }}>
        <div className="studio-width studio-nav">
          <SiteLogo href="#start" />
          <nav id="studio-links" aria-label="Nawigacja główna" className={menuOpen ? "is-open" : ""}>
            {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="nav-mobile-contact" href="#kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a>
          </nav>
          <div className="studio-nav-actions">
            <a className="studio-consult" href="#kontakt" onClick={() => setMenuOpen(false)}>Porozmawiajmy <ArrowUpRight size={16}/></a>
            <button type="button" className="studio-menu" id="menu-trigger" aria-expanded={menuOpen} aria-controls="studio-links" aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>
      <main>
        <section id="start" className="studio-hero studio-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="studio-kicker"><span/> Inteligentne wnętrza</p>
            <h1 id="hero-title">Dom w dobrym<br/><em>świetle.</em></h1>
            <p className="hero-lead">Projektujemy automatykę, która łączy oświetlenie, klimat i bezpieczeństwo w jeden dom. Dopasowany do Twojego rytmu.</p>
            <div className="hero-actions">
              <a className="studio-primary" href="#rozwiazania">Poznaj rozwiązania <ArrowDownRight size={18}/></a>
              <a className="studio-text-link" href={estimateHref}>Wyceń projekt <ArrowUpRight size={16}/></a>
            </div>
            <div className="hero-partners" aria-label="Systemy, które integrujemy">
              <span>Integrujemy</span>
              <div><b className="knx">KNX</b><b className="loxone">Loxone</b><b className="control4">Control4</b></div>
            </div>
          </div>
          <LightScene/>
        </section>
        <SceneGallery/>
        <HomeSections/>
      </main>
    </div>
  );
}
