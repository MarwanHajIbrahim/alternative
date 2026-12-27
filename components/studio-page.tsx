"use client";

import { useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SiteLogo } from "./site-logo";
import "../app/studio.css";

const homeHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`;
const navItems = [
  ["KNX", "knx/"], ["Rozwiązania", "#rozwiazania"], ["Proces", "#proces"], ["Technologie", "#technologie"],
  ["Kino Domowe", "kino-domowe/"], ["Serwis", "serwis/"],
  ["Dla Architektów", "dla-architektow/"], ["Wycena", "wycena/"]
];

export default function StudioPage({ current = "", contactHref, children }: { current?: string; contactHref?: string; children: ReactNode }) {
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
          <SiteLogo href={current ? homeHref : "#start"} />
          <nav id="studio-links" aria-label="Nawigacja główna" className={menuOpen ? "is-open" : ""}>
            {navItems.map(([label, href]) => <a key={href} href={!current && href.startsWith("#") ? href : homeHref + href} aria-current={current === href ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="studio-nav-actions">
            <a className="studio-consult" href={contactHref ?? (current ? homeHref + "#kontakt" : "#kontakt")} onClick={() => setMenuOpen(false)}>Kontakt <ArrowUpRight size={16}/></a>
            <button type="button" className="studio-menu" id="menu-trigger" aria-expanded={menuOpen} aria-controls="studio-links" aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>
      <main id="tresc" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
