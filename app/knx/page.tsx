import type { Metadata } from "next";
import { ArrowUpRight, BatteryCharging, Clapperboard, Layers, Network, Wrench } from "lucide-react";
import StudioPage from "@/components/studio-page";
import KnxTopologies from "./topologies";
import { siteUrl } from "../site-url";
import "../editorial-pages.css";
import "./knx.css";

const url = new URL("knx/", siteUrl).href;
const description = "Poznaj przewodowy standard KNX, trzy sposoby prowadzenia magistrali oraz możliwości połączenia domu z fotowoltaiką, magazynem energii i kinem domowym.";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const metadata: Metadata = {
  title: "KNX w domu", description, alternates: { canonical: url },
  openGraph: { title: "KNX w domu | Living Smart", description, url }
};

export default function Page() {
  return (
    <StudioPage current="knx/">
      <div className="ed-page knx-page">
        <section className="studio-width ed-split ed-band">
          <div className="ed-copy">
            <p className="studio-kicker"><span/>KNX w domu</p>
            <h1>Instalacja <em>na lata.</em></h1>
            <p>KNX to otwarty standard automatyki budynkowej. Jego historia sięga 1990 roku, kiedy producenci osprzętu elektrycznego zaczęli wspólnie rozwijać europejską magistralę instalacyjną EIB. Dziś KNX należy do najlepiej ugruntowanych standardów na rynku i skupia ponad 500 producentów.</p>
            <a className="studio-text-link" href="https://www.knx.org/news/knxis35-knx-history-and-evolution">Historia standardu KNX <ArrowUpRight size={15}/></a>
          </div>
          <dl className="knx-principles">
            <div><Network aria-hidden="true"/><dt>Urządzenia działają samodzielnie</dt><dd>KNX jest zdecentralizowany. Przycisk wysyła polecenie bezpośrednio do modułu oświetlenia. Przy sprawnym zasilaniu i magistrali zapalisz światło także wtedy, gdy serwer wizualizacji jest wyłączony.</dd></div>
            <div><Wrench aria-hidden="true"/><dt>Trwały osprzęt, swoboda wyboru</dt><dd>Przewodowe moduły KNX projektuje się do wieloletniej pracy w budynku. Możesz dobrać przyciski jednej marki i moduły wykonawcze innej. Zgodność kolejnych generacji KNX pozwala zachować sprawne urządzenia, a zużyty element wymienić na model o odpowiednich funkcjach.</dd></div>
            <div><Layers aria-hidden="true"/><dt>Baza do dalszej rozbudowy</dt><dd>Wiele platform automatyki współpracuje z KNX. Do tej samej instalacji możemy z czasem dołączyć panel Home Assistant, sterownik Loxone lub kino z Control4.</dd></div>
          </dl>
        </section>

        <section className="ed-tint" id="okablowanie">
          <div className="studio-width ed-band">
            <div className="ed-copy">
              <h2>Jak biegnie <em>magistrala KNX?</em></h2>
              <p>Magistrala to wspólny przewód, przez który urządzenia wymieniają polecenia. W obrębie jednej linii KNX TP trasę można dopasować do układu pomieszczeń na trzy sposoby.</p>
            </div>
            <KnxTopologies />
            <p className="knx-wiring-note">Te układy można łączyć. Końce przewodu pozostają rozdzielone, aby magistrala nie tworzyła zamkniętego pierścienia.</p>
          </div>
        </section>

        <section className="ed-workshop">
          <div className="studio-width ed-split ed-band">
            <div className="ed-copy">
              <h2>Co łączy energię, <em>światło i kino?</em></h2>
              <p>Procesor logiczny łączy instalację KNX z innymi systemami domu. Odczytuje dane z kilku źródeł, sprawdza warunki i ustala kolejność poleceń. Podstawowe sterowanie światłem czy roletami nadal odbywa się w urządzeniach KNX.</p>
            </div>
            <dl className="knx-principles knx-examples">
              <div><BatteryCharging aria-hidden="true"/><dt>Fotowoltaika i magazyn energii</dt><dd>Procesor porównuje produkcję paneli, zużycie domu i stan akumulatora. Zgodnie z wybranym priorytetem może najpierw skierować nadwyżkę do magazynu, a po jego naładowaniu włączyć grzanie wody.</dd></div>
              <div><Clapperboard aria-hidden="true"/><dt>Obraz, dźwięk i światło</dt><dd>Przycisk „Seans” na ścianie daje sygnał do uruchomienia projektora i amplitunera. Po wybraniu źródła obrazu procesor wywołuje w KNX scenę z opuszczonymi roletami i przygaszonym światłem.</dd></div>
            </dl>
          </div>
        </section>

        <section id="panele" className="studio-width ed-band">
          <div className="ed-copy knx-panels-intro">
            <h2>Twój dom. <em>Twój panel.</em></h2>
            <p>Najpierw pytamy, co chcesz mieć pod ręką. Dla jednej rodziny to rolety, temperatura i energia. Dla innej – muzyka, kino i scena wyjścia. Do tych potrzeb dobieramy wizualizację, sterownik i sposób połączenia z KNX.</p>
          </div>
          <div className="knx-panels">
            <article><figure><img loading="lazy" src={base+"/images/knx-panel-salon.webp"} width="900" height="600" alt="Jasny panel Home Assistant z zakładkami pomieszczeń, jasnością lamp, sterowaniem TV, klimatem i czujnikiem zalania."/><figcaption>Koncepcja panelu Living Smart</figcaption></figure>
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
