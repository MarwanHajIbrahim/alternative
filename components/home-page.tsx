"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SiteLogo } from "./site-logo";
import HouseOverview from "./house-overview";
import SceneGallery from "./scene-gallery";
import HomeSections, { Solutions } from "./home-sections";
import "../app/studio.css";

const estimateHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/wycena/`;
const navItems = [
  ["Rozwiązania", "#rozwiazania"], ["Proces", "#proces"],
  ["Technologie", "#technologie"], ["Wycena", estimateHref]
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="studio-page">
      <a className="skip-link" href="#tresc">Przejdź do treści</a>
      <header id="start" className="studio-header" onKeyDown={e => {
        if (e.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          document.getElementById("menu-trigger")?.focus();
        }
      }}>
        <div className="studio-width studio-nav">
          <SiteLogo href="#start" />
          <nav id="studio-links" aria-label="Nawigacja główna" className={menuOpen ? "is-open" : ""}>
            {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="studio-nav-actions">
            <a className="studio-consult" href="#kontakt" onClick={() => setMenuOpen(false)}>Porozmawiajmy <ArrowUpRight size={16}/></a>
            <button type="button" className="studio-menu" id="menu-trigger" aria-expanded={menuOpen} aria-controls="studio-links" aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>
      <main id="tresc" tabIndex={-1}>
        <h1 className="home-headline">Dom, w którym odpoczywasz <em>po swojemu.</em></h1>
        <HouseOverview/>
        <Solutions/>
        <SceneGallery/>
        <HomeSections/>
      </main>
    </div>
  );
}
