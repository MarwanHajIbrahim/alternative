import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight, Eye, GitBranch, Moon } from "lucide-react";
import StudioPage from "@/components/studio-page";
import KnxDiagram from "@/components/knx-diagram";
import { siteUrl } from "../site-url";
import "../editorial-pages.css";
import "./knx.css";

const url = new URL("knx/", siteUrl).href;
const description = "Jak działa KNX w domu? Poznaj prosty schemat przewodów, zalety i ograniczenia instalacji oraz przykłady paneli Home Assistant, Control4 i Loxone.";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const metadata: Metadata = {
  title: "KNX w domu", description, alternates: { canonical: url },
  openGraph: { title: "KNX w domu | Living Smart", description, url }
};

const considerations = [
  ["Swoboda wyboru", "Przycisk, czujnik i moduł sterujący mogą pochodzić od różnych producentów. Sprawdzamy, czy wybrane urządzenia KNX obsługują funkcje potrzebne w Twoim domu."],
  ["Koszt na początku", "Urządzenia, rozdzielnica i uruchomienie kosztują więcej niż proste włączniki. Ustalamy, co przyda się od razu, a pod co wystarczy dziś przygotować przewody i miejsce w szafie."],
  ["Zmiany po przeprowadzce", "Jeśli przycisk przy łóżku ma gasić także światło w garderobie, zwykle wystarczy zmiana ustawień. Nowa lampa lub napęd mogą już wymagać dodatkowego obwodu, dlatego omawiamy te plany przed zamknięciem ścian."],
  ["Serwis przez lata", "Zmiana konfiguracji urządzeń KNX wymaga narzędzia ETS i znajomości projektu. Aktualna kopia projektu, opisy przewodów i kopia ustawień serwera ułatwiają naprawę i późniejsze przejęcie serwisu."]
];

export default function Page() {
  return (
    <StudioPage current="knx/">
      <div className="ed-page knx-page">
        <section className="studio-width ed-split ed-band">
          <div className="ed-copy">
            <p className="studio-kicker"><span/>KNX w domu</p>
            <h1>Jeden przycisk. <em>Cała scena.</em></h1>
            <p>Wchodzisz do salonu i wybierasz „Wieczór”. Światło przygasa, roleta się opuszcza. KNX to wspólny język urządzeń: przycisk wysyła polecenie, a moduły przypisane do tej sceny wiedzą, jak ma zareagować każde z nich.</p>
            <a className="studio-text-link" href="#okablowanie">Jak biegną przewody? <ArrowDownRight size={17}/></a>
          </div>
          <KnxDiagram />
        </section>

        <section className="ed-tint" id="okablowanie">
          <div className="studio-width ed-split ed-band">
            <div className="ed-copy">
              <h2>Dwie role <em>przewodów.</em></h2>
              <figure className="knx-plan">
                <svg viewBox="0 0 480 230" role="img" aria-labelledby="plan-title plan-desc">
                  <title id="plan-title">Przykładowa trasa magistrali w mieszkaniu</title>
                  <desc id="plan-desc">Od rozdzielnicy w holu magistrala rozgałęzia się do przycisku w salonie i do czujnika w sypialni.</desc>
                  <g stroke="#857a69" strokeWidth="5" fill="#f3ede1" strokeLinejoin="round">
                    <rect x="10" y="12" width="460" height="201" rx="3" />
                    <path d="M10 144H92 M134 144H304 M346 144H470 M250 13V144" fill="none" />
                  </g>
                  <g fill="#4a5146" fontSize="22" fontFamily="Georgia,serif"><text x="29" y="48">Salon</text><text x="271" y="48">Sypialnia</text><text x="34" y="187">Hol</text></g>
                  <path d="M198 178H340V90 M198 178H115V90" fill="none" stroke="#487555" strokeWidth="4" strokeLinejoin="round"/>
                  <g fill="#487555"><circle cx="115" cy="90" r="7"/><circle cx="340" cy="90" r="7"/><rect x="184" y="166" width="25" height="24" rx="2"/></g>
                  <g fill="#354a37" fontSize="17"><text x="129" y="96">Przycisk</text><text x="353" y="96">Czujnik</text><text x="217" y="202">Rozdzielnica</text></g>
                </svg>
                <figcaption>Przykład rozgałęzienia magistrali KNX na dwa pokoje.</figcaption>
              </figure>
            </div>
            <div className="ed-text">
              <p><strong>Polecenie.</strong> W przewodowej instalacji KNX przyciski i czujniki mogą korzystać ze wspólnego przewodu nazywanego magistralą. Na schemacie to zielona linia. Może przechodzić z pokoju do pokoju i rozgałęziać się do kolejnych urządzeń.</p>
              <p><strong>Zasilanie.</strong> W pokazanym układzie lampę i napęd rolety zasilają osobne obwody z rozdzielnicy. Zaznaczyliśmy je linią przerywaną. Dzięki temu do przycisku przy drzwiach nie trzeba prowadzić osobnego przewodu od każdej lampy, którą ma obsługiwać.</p>
              <p>Podstawowe funkcje konfigurujemy bezpośrednio w urządzeniach KNX. Przy sprawnej magistrali i zasilaniu przycisk może nadal zapalać światło, nawet gdy internet lub serwer aplikacji jest niedostępny.</p>
              <a className="studio-text-link" href="https://www.knx.org/knx-technology">Więcej o standardzie KNX <ArrowUpRight size={15}/></a>
            </div>
          </div>
        </section>

        <section className="studio-width ed-band">
          <h2>Co zyskujesz <em>i co warto zaplanować?</em></h2>
          <dl className="knx-facts">{considerations.map(([title,text])=><div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </section>

        <section className="ed-workshop">
          <div className="studio-width ed-split ed-band">
            <div className="ed-copy">
              <h2>Kiedy dom ma <em>podjąć decyzję.</em></h2>
              <p>Wizualizacja pokazuje na telefonie lub panelu, co dzieje się w domu. Procesor logiczny łączy informacje z kilku urządzeń i ustala, kiedy wykonać daną czynność. Dzięki temu ten sam czujnik może uruchomić inne światło w dzień, a inne w nocy.</p>
              <p>Jeśli zaawansowana reguła działa na serwerze, zależy od jego dostępności. Dlatego zwykłe włączenie światła przyciskiem projektujemy tak, by działało samodzielnie.</p>
            </div>
            <ol className="knx-logic" aria-label="Przykład nocnego przejścia przez korytarz">
              <li><Eye/><div><strong>Czujnik wykrywa ruch</strong><span>Ktoś wchodzi na korytarz.</span></div></li>
              <li><GitBranch/><div><strong>Procesor sprawdza warunki</strong><span>Jest ciemno, a domownicy włączyli tryb nocny.</span></div></li>
              <li><Moon/><div><strong>Zapala się światło przy podłodze</strong><span>Główna lampa pozostaje zgaszona. Po przejściu korytarz znów ciemnieje.</span></div></li>
            </ol>
          </div>
        </section>

        <section id="panele" className="studio-width ed-band">
          <div className="ed-copy knx-panels-intro">
            <h2>Twój dom. <em>Twój panel.</em></h2>
            <p>Najpierw pytamy, co chcesz mieć pod ręką. Dla jednej rodziny to rolety, temperatura i energia. Dla innej – muzyka, kino i scena wyjścia. Do tych potrzeb dobieramy wizualizację, sterownik i sposób połączenia z KNX.</p>
          </div>
          <div className="knx-panels">
            <article><figure><img loading="lazy" src={base+"/images/knx-home-assistant.webp"} width="900" height="610" alt="Panel z widokiem salonu, temperaturą 22 stopni i kafelkami światła, rolet oraz energii."/><figcaption>Koncepcja panelu Living Smart</figcaption></figure>
              <h3>Home Assistant</h3><p>Home Assistant bywa kojarzony z projektami „zrób to sam”. My wdrażamy go również zawodowo. Dzięki otwartemu kodowi i integracjom rozwijanym przez społeczność możemy połączyć urządzenia, które w innych instalacjach wymagają osobnych aplikacji. Przez lokalny interfejs KNX/IP łączymy instalację z panelem zaprojektowanym dla Twojej rodziny. Dobieramy integracje, testujemy aktualizacje i planujemy kopie zapasowe.</p><a href="https://www.home-assistant.io/integrations/knx/">Integracja z KNX <ArrowUpRight size={15}/></a></article>
            <article><figure><img loading="lazy" src={base+"/images/knx-control4.webp"} width="772" height="529" alt="Ekran Control4 X4 na tablecie z widokiem pokoju, multimediami, oświetleniem i klimatem."/><figcaption>Control4 X4 · materiał producenta</figcaption></figure>
              <h3>Control4</h3><p>Gdy dom ma rozbudowane kino lub nagłośnienie w kilku pokojach, wygodnie mieć multimedia i sterowanie pomieszczeniem na jednym ekranie. Dobieramy połączenie z KNX do urządzeń i scen przewidzianych w projekcie.</p><a href="https://www.control4.com/get-control4-appx">Zobacz aplikację Control4 <ArrowUpRight size={15}/></a></article>
            <article><figure><img className="knx-device-family" loading="lazy" src={base+"/images/knx-loxone.webp"} width="728" height="820" alt="Aplikacja Loxone z ulubionymi funkcjami domu na kilku typach ekranów."/><figcaption>Aplikacja Loxone · materiał producenta</figcaption></figure>
              <h3>Loxone</h3><p>Miniserver może przejąć rozbudowaną logikę domu, a aplikacja grupuje funkcje według pomieszczeń. Moduł KNX Extension pozwala powiązać zdarzenia z magistrali z regułami Loxone, na przykład uzależnić osłony od słońca i temperatury w salonie.</p><a href="https://www.loxone.com/plpl/produkty/apps/">Zobacz aplikację Loxone <ArrowUpRight size={15}/></a></article>
          </div>
        </section>
      </div>
    </StudioPage>
  );
}
