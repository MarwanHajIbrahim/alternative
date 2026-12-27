"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SiteLogo } from "./site-logo";
import SceneGallery from "./scene-gallery";
import HomeSections, { Solutions } from "./home-sections";
import "../app/studio.css";

const houseImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/dom-przekroj`;
const estimateHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/wycena/`;
const navItems = [
  ["Rozwiązania", "#rozwiazania"], ["Proces", "#proces"],
  ["Systemy", "#systemy"], ["Wycena", estimateHref]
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
        <figure className="studio-width house-overview">
          <a className="house-overview-image" href={houseImage + ".webp"} aria-label="Otwórz przekrój inteligentnego domu w pełnym rozmiarze">
            <img
              src={houseImage + ".webp"}
              srcSet={`${houseImage}-840.webp 840w, ${houseImage}.webp 1672w`}
              sizes="(min-width: 1540px) 1386px, (min-width: 440px) 90vw, calc(100vw - 44px)"
              width={1672}
              height={941}
              fetchPriority="high"
              alt="Przekrój piętrowego domu. Na dachu są panele słoneczne, pod posadzką salonu widać pętle grzewcze, a przy podjeździe samochód podłączony do ładowarki."
            />
          </a>
          <figcaption className="house-overview-legend">
            <div><strong>Wnętrza</strong><span>Oświetlenie, rolety i audio</span></div>
            <div><strong>Klimat</strong><span>Ogrzewanie, chłodzenie i wentylacja</span></div>
            <div><strong>Wejście i ogród</strong><span>Kontrola dostępu, system alarmowy i nawadnianie</span></div>
            <div><strong>Energia</strong><span>Fotowoltaika, magazyn energii i ładowanie pojazdu</span></div>
          </figcaption>
        </figure>
        <Solutions/>
        <SceneGallery/>
        <HomeSections/>
      </main>
    </div>
  );
}
