import type { Metadata } from "next";
import { ArrowDownRight, Mail, Phone } from "lucide-react";
import StudioPage from "@/components/studio-page";
import ContactForm from "@/components/contact-form";
import { siteUrl } from "../site-url";
import "../home-sections.css";
import "../editorial-pages.css";

const url = new URL("serwis/", siteUrl).href;
const description = "Dostrojenie automatyki po zamieszkaniu, coroczne przeglądy i serwis instalacji KNX, Control4 oraz Loxone wykonanych przez innych instalatorów.";

export const metadata: Metadata = {
  title: "Serwis automatyki domowej", description,
  alternates: { canonical: url },
  openGraph: { title: "Serwis automatyki domowej | Living Smart", description, url }
};

export default function Page() {
  return (
    <StudioPage current="serwis/" contactHref="#kontakt">
      <div className="ed-page">
        <section className="studio-width ed-split ed-band">
          <div className="ed-copy">
            <p className="studio-kicker"><span/>Serwis</p>
            <h1>Opieka nad domem <em>po zamieszkaniu.</em></h1>
            <p>Pierwsze tygodnie najlepiej pokazują, czy dom działa tak, jak lubisz. Wracamy do ustawień po przeprowadzce, a później sprawdzamy instalację podczas przeglądów.</p>
            <a className="studio-primary" href="#kontakt">Zgłoś sprawę serwisową <ArrowDownRight size={17}/></a>
          </div>
          <div className="ed-milestones">
            <article><p className="ed-label">Po dwóch miesiącach od zamieszkania</p><h2>Dostrojenie do rytmu domowników</h2><p>Rozmawiamy o tym, co sprawdziło się na co dzień. Jeśli światło na korytarzu gaśnie za szybko albo sypialnia nagrzewa się zbyt wcześnie, dostosowujemy sceny, czasy i harmonogramy.</p></article>
            <article><p className="ed-label">Raz w roku</p><h2>Przegląd w ramach gwarancji</h2><p>W czasie dwuletniej gwarancji na naszą usługę wykonujemy jeden przegląd systemu rocznie. Oba przeglądy są wliczone w cenę usługi.</p></article>
          </div>
        </section>
        <section className="ed-tint">
          <div className="studio-width ed-split ed-band">
            <h2>Serwis instalacji <em>innego wykonawcy.</em></h2>
            <div className="ed-text">
              <p>Możemy przejąć opiekę nad istniejącą instalacją, także w technologiach KNX, Control4 i Loxone. Jeśli przycisk wywołuje inną scenę, niż powinien, albo urządzenia reagują w złej kolejności, sprawdzamy konfigurację i możemy skorygować błędne ustawienia.</p>
              <p>Napisz, z jakiego systemu korzystasz i co wymaga poprawy. Po kontakcie omówimy możliwości naprawy, zakres dalszej opieki i kolejne kroki.</p>
            </div>
          </div>
        </section>
        <section id="kontakt" className="studio-width ed-split ed-band">
          <div className="ed-copy">
            <p className="studio-kicker"><span/>Kontakt serwisowy</p>
            <h2>Co w Twoim domu <em>wymaga uwagi?</em></h2>
            <p>Opisz sytuację własnymi słowami. Jeśli znasz nazwę systemu, podaj ją w zgłoszeniu.</p>
            <div className="ls-contact-links">
              <a href="tel:+48502699604"><Phone size={17} />502 699 604</a>
              <a href="mailto:info@living-smart.pl"><Mail size={17} />info@living-smart.pl</a>
            </div>
          </div>
          <ContactForm service />
        </section>
      </div>
    </StudioPage>
  );
}
