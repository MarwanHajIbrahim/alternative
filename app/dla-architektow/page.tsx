import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import StudioPage from "@/components/studio-page";
import ContactForm from "@/components/contact-form";
import "../home-sections.css";
import { siteUrl } from "../site-url";
import "../editorial-pages.css";

const url = new URL("dla-architektow/", siteUrl).href;
const description = "Współpraca z architektami przy projektowaniu automatyki, osprzętu i oświetlenia. Indywidualne szkolenia w Warszawie i okolicach.";
const images = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images`;

export const metadata: Metadata = {
  title: "Dla architektów", description, alternates: { canonical: url },
  openGraph: { title: "Dla architektów | Living Smart", description, url,
    images: [{ url: new URL("images/architekci-wnetrze.webp", siteUrl).href, alt: "Scena wieczorna w salonie z dyskretnym przyciskiem przy wejściu." }] }
};

export default function Page() {
  return (
    <StudioPage current="dla-architektow/" contactHref="#kontakt">
      <div className="ed-page">
        <section className="studio-width ed-split ed-band ed-arch-hero">
          <div className="ed-copy">
            <p className="studio-kicker"><span/>Dla architektów</p>
            <h1>Twoja wizja wnętrza. <em>Automatyka w tle.</em></h1>
            <p>To Ty decydujesz, jak dom ma wyglądać i jaki nastrój ma w nim panować. Wspólnie czytamy rzuty i dobieramy sterowanie tak, by światło, osłony i temperatura wspierały Twój zamysł od progu po ostatni pokój.</p>
            <a className="studio-text-link" href="#szkolenie">Poznaj szkolenie <ArrowDownRight size={17}/></a>
          </div>
          <img className="ed-photo" src={images + "/architekci-wnetrze.webp"} srcSet={`${images}/architekci-wnetrze-720.webp 720w, ${images}/architekci-wnetrze.webp 1440w`} sizes="(max-width: 760px) 90vw, 52vw" width={1440} height={960} fetchPriority="high" alt="Wieczorne światło podkreśla kamienną ścianę i półki salonu. Przy wejściu widać jeden mosiężny przycisk scen." />
        </section>
        <section id="osprzet" className="ed-tint">
          <div className="studio-width ed-split ed-band ed-materials">
            <div className="ed-copy">
              <h2>Detal, który <em>zostaje na widoku.</em></h2>
              <p>Przyciski, czujniki i termostaty trafiają na ściany oraz sufity, które projektujesz. Zestawiamy ich kolor, fakturę i proporcje z próbkami Twoich materiałów. Uzgadniamy też miejsce montażu, żeby osprzęt miał wygodną wysokość i wpisywał się w podziały okładzin.</p>
            </div>
            <figure>
              <img className="ed-photo" loading="lazy" src={images + "/architekci-materialy.webp"} srcSet={`${images}/architekci-materialy-720.webp 720w, ${images}/architekci-materialy.webp 1440w`} sizes="(max-width: 760px) 90vw, 48vw" width={1440} height={960} alt="Czteroklawiszowa Gira 4.95 i termostat Interra iSwitch+ z pionowym LCD w brązowym metalu, obok czujnika i próbek trawertynu." />
              <figcaption>Gira 4.95 w wykończeniu Bronze PVD oraz Interra iSwitch+ z LCD w szczotkowanym aluminium w kolorze brązu.</figcaption>
            </figure>
          </div>
        </section>
        <section id="szkolenie" className="ed-workshop">
          <div className="studio-width ed-split ed-band">
            <div className="ed-copy">
              <p className="studio-kicker"><span/>Warszawa i okolice</p>
              <h2>Indywidualne szkolenie <em>dla architekta.</em></h2>
              <p>Spotkanie jest niezobowiązujące. Możemy pracować na rzucie Twojego projektu i omówić decyzje, które warto podjąć przed przekazaniem rysunków elektrykowi.</p>
              <a className="studio-primary" href="#kontakt">Zapytaj o spotkanie <ArrowUpRight size={17}/></a>
            </div>
            <img className="ed-photo" loading="lazy" src={images + "/architekci-spotkanie.webp"} srcSet={`${images}/architekci-spotkanie-720.webp 720w, ${images}/architekci-spotkanie.webp 1440w`} sizes="(max-width: 760px) 90vw, 52vw" width={1440} height={960} alt="Architekt i integrator omawiają na rzucie i makiecie rozkład światła w salonie." />
          </div>
        </section>
        <section className="studio-width ed-closing ed-band">
          <h2>To samo wnętrze, <em>inny wieczór.</em></h2>
          <p>Przy kolacji światło skupia się na stole. Po niej jeden gest przygasza lampę i wydobywa fakturę ściany za sofą. Domownicy inaczej odbierają tę samą przestrzeń, choć żaden mebel nie zmienił miejsca. A na ścianie zamiast szeregu tradycyjnych włączników wystarcza jeden przycisk scen.</p>
        </section>
        <section id="kontakt" className="ed-tint">
          <div className="studio-width ed-split ed-band">
            <div className="ed-copy">
              <p className="studio-kicker"><span/>Kontakt dla architektów</p>
              <h2>Porozmawiajmy <em>o Twoim projekcie.</em></h2>
              <p>Opisz wnętrze, nad którym pracujesz, lub zaproponuj termin indywidualnego szkolenia w Warszawie i okolicach.</p>
              <a className="studio-text-link" href="mailto:info@living-smart.pl">info@living-smart.pl <ArrowUpRight size={16}/></a>
            </div>
            <ContactForm architect />
          </div>
        </section>
      </div>
    </StudioPage>
  );
}
