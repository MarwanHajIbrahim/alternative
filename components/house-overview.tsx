"use client";

import { useRef, useState, type CSSProperties } from "react";
import {
  BatteryCharging, Blinds, Droplets, Expand, Fan, KeyRound, LampCeiling, PlugZap,
  ShieldCheck, Snowflake, SolarPanel, ThermometerSun, Volume2, X, type LucideIcon
} from "lucide-react";

const imagePath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/dom-przekroj`;
type Feature = {
  name: string;
  icon: LucideIcon;
  detail: string;
  at: [number, number];
  mobile: [number, number];
};

// Positions are percentages of the uncropped image. On phones, short leaders
// connect spaced touch targets to the same equipment.
const features: Feature[] = [
  { name: "Oświetlenie", icon: LampCeiling, detail: "Trzy przyciski włączają zapisane sceny dla grup lamp, a czwarty gasi światło. Przytrzymanie przycisku uruchamia dodatkową funkcję.", at: [40, 51], mobile: [29, 63] },
  { name: "Rolety", icon: Blinds, detail: "Sterujesz jedną roletą lub całą grupą. Rolety mogą też reagować na położenie słońca, żeby podczas pracy światło nie padało na monitor.", at: [32, 27], mobile: [28, 36] },
  { name: "Ogrzewanie", icon: ThermometerSun, detail: "W każdym pokoju wybierasz temperaturę osobno. Termostat automatycznie steruje ogrzewaniem, by ją utrzymać.", at: [39, 72], mobile: [40, 89] },
  { name: "Chłodzenie", icon: Snowflake, detail: "Klimatyzacja współpracuje z termostatem, by utrzymać wybraną temperaturę. Otwarcie okna może automatycznie wyłączyć chłodzenie.", at: [48, 25], mobile: [47, 36] },
  { name: "Wentylacja", icon: Fan, detail: "Wentylacja dobiera wydajność do obecności domowników. Gdy dom jest pusty, przechodzi w tryb oszczędny.", at: [40, 18], mobile: [39, 10] },
  { name: "Kontrola dostępu", icon: KeyRound, detail: "Widzisz na telefonie, kto dzwoni do furtki. Możesz ją otworzyć, odblokować skrytkę na paczki lub nadać gościowi czasowy kod dostępu.", at: [57.7, 57], mobile: [61, 64] },
  { name: "System alarmowy", icon: ShieldCheck, detail: "Alarm uzbrajasz i rozbrajasz z tego samego panelu, którym sterujesz domem. Dzięki integracji osobna klawiatura alarmowa w przedpokoju jest zbędna.", at: [57.5, 48], mobile: [63, 36] },
  { name: "Audio", icon: Volume2, detail: "W łazience pora dnia może decydować o wyborze playlisty. W trybie multiroom ten sam utwór gra synchronicznie w kilku pomieszczeniach.", at: [51, 59], mobile: [45, 63] },
  { name: "Nawadnianie", icon: Droplets, detail: "Ogród podlewa się według planu ogrodnika. Prognoza deszczu lub praca robota koszącego blokuje podlewanie, a obecność osób na tarasie opóźnia start.", at: [18, 78], mobile: [14, 86] },
  { name: "Magazyn energii", icon: BatteryCharging, detail: "Magazyn ładuje się nadwyżką z fotowoltaiki lub z sieci, gdy prąd jest tańszy. Wieczorem dom korzysta ze zgromadzonej energii.", at: [73, 55], mobile: [78, 57] },
  { name: "Fotowoltaika", icon: SolarPanel, detail: "System śledzi produkcję paneli. Gdy jest więcej energii, niż dom zużywa, może włączyć grzałkę zasobnika i podgrzać wodę.", at: [66, 19], mobile: [67, 11] },
  { name: "Ładowanie pojazdu", icon: PlugZap, detail: "Ładowarka dobiera moc do zużycia energii w domu i aktualnej ceny prądu. Może też ładować auto nadwyżką z fotowoltaiki.", at: [82.4, 63.5], mobile: [89, 80] },
];

export default function HouseOverview() {
  const [selected, setSelected] = useState<Feature | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  function closeDescription() {
    setSelected(null);
    opener.current?.focus({ preventScroll: true });
  }

  return (
    <figure className="house-overview" onKeyDown={event => {
      if (event.key === "Escape" && selected) {
        event.preventDefault();
        closeDescription();
      }
    }}>
      <div className="house-map">
        <img src={imagePath + ".webp"} srcSet={`${imagePath}-840.webp 840w, ${imagePath}.webp 1672w`}
          sizes="(max-width: 760px) calc(100vw - 24px), (min-width: 1540px) 1040px, 67.5vw"
          width={1672} height={941} fetchPriority="high"
          alt="Przekrój piętrowego domu z ogrodem, instalacjami we wnętrzu, panelami na dachu i samochodem przy ładowarce." />
        <svg className="house-leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {features.map(({name, at, mobile}) => <line key={name} x1={at[0]} y1={at[1]} x2={mobile[0]} y2={mobile[1]} vectorEffect="non-scaling-stroke" />)}
        </svg>
        {features.map(feature => (
          <button key={feature.name} type="button" className="house-pin"
            style={{ "--x": feature.at[0]+"%", "--y": feature.at[1]+"%", "--mx": feature.mobile[0]+"%", "--my": feature.mobile[1]+"%" } as CSSProperties}
            aria-label={feature.name} title={feature.name} aria-expanded={selected === feature} aria-controls="house-note"
            onClick={event => {
              opener.current = event.currentTarget;
              setSelected(selected === feature ? null : feature);
            }}>
            <span aria-hidden="true"><feature.icon size={18} strokeWidth={1.8} /></span>
          </button>
        ))}
        <div id="house-note" className="house-note" hidden={!selected}
          data-above={selected && selected.at[1] > 51} data-mobile-above={selected && selected.mobile[1] > 50}
          style={{ "--x": selected?.at[0]+"%", "--y": selected?.at[1]+"%" } as CSSProperties}>
          <div aria-live="polite" aria-atomic="true">
            {selected && <><strong>{selected.name}</strong><p>{selected.detail}</p></>}
          </div>
          <button type="button" aria-label="Zamknij opis" onClick={closeDescription}><X size={18}/></button>
        </div>
      </div>
      <figcaption className="house-tools">
        <label htmlFor="house-feature">Wybierz ikonę na domu lub funkcję z listy</label>
        <select id="house-feature" value={selected?.name ?? ""} onChange={event => {
          opener.current = event.currentTarget;
          setSelected(features.find(feature => feature.name === event.target.value) ?? null);
        }}>
          <option value="">Wybierz funkcję</option>
          {features.map(feature => <option key={feature.name} value={feature.name}>{feature.name}</option>)}
        </select>
        <a href={imagePath + ".webp"}><Expand size={16} aria-hidden="true"/>Pełny rozmiar</a>
      </figcaption>
    </figure>
  );
}
