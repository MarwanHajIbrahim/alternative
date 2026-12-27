"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Expand, X } from "lucide-react";

const imagePath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/dom-przekroj`;
type Feature = {
  name: string;
  detail: string;
  at: [number, number];
  mobile: [number, number];
};

// Positions are percentages of the uncropped image. On phones, short leaders
// connect spaced touch targets to the same equipment.
const features: Feature[] = [
  { name: "Oświetlenie", detail: "Scena kolacji przyciemnia lampę nad stołem. Po zmroku czujnik ruchu może zapalić tylko delikatne światło przejścia.", at: [40, 51], mobile: [29, 63] },
  { name: "Rolety", detail: "Rolety mogą podnosić się o poranku i osłaniać sypialnię, gdy słońce zaczyna nagrzewać wnętrze.", at: [32, 27], mobile: [28, 36] },
  { name: "Ogrzewanie", detail: "Regulator dobiera czas otwarcia zaworu podłogówki, aby utrzymać wybraną temperaturę w pokoju.", at: [39, 72], mobile: [40, 89] },
  { name: "Chłodzenie", detail: "Klimatyzacja może schłodzić sypialnię przed snem i wstrzymać pracę, gdy otworzysz okno.", at: [48, 25], mobile: [47, 36] },
  { name: "Wentylacja", detail: "Gdy czujnik wykryje wzrost stężenia CO₂, wentylacja zwiększa dopływ świeżego powietrza do sypialni.", at: [40, 18], mobile: [39, 10] },
  { name: "Kontrola dostępu", detail: "Wideodomofon pokazuje, kto stoi przed wejściem. Z telefonu możesz otworzyć furtkę lub nadać gościowi czasowy kod.", at: [57.7, 57], mobile: [61, 64] },
  { name: "System alarmowy", detail: "Po uzbrojeniu domu otwarcie chronionego okna może uruchomić syrenę i wysłać powiadomienie na telefon.", at: [57.5, 48], mobile: [63, 36] },
  { name: "Audio", detail: "Scena wieczorna może włączyć ulubioną playlistę w salonie i ustawić głośność odpowiednią do pory dnia.", at: [51, 59], mobile: [45, 63] },
  { name: "Nawadnianie", detail: "Ogród podlewa się strefami o świcie. Czujnik wilgotności gleby pozwala pominąć podlewanie po deszczu.", at: [18, 78], mobile: [14, 86] },
  { name: "Magazyn energii", detail: "Dom może ładować akumulator nadwyżką energii z dachu i korzystać z zapasu wieczorem.", at: [73, 55], mobile: [78, 57] },
  { name: "Fotowoltaika", detail: "System śledzi produkcję paneli. Gdy pojawia się nadwyżka, może uruchomić odbiornik, na przykład grzałkę zasobnika wody.", at: [66, 19], mobile: [67, 11] },
  { name: "Ładowanie pojazdu", detail: "Ładowarka dopasowuje moc do zużycia energii w domu. Auto może też ładować się nadwyżką z fotowoltaiki.", at: [82.4, 63.5], mobile: [89, 80] },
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
        {features.map((feature, index) => (
          <button key={feature.name} type="button" className="house-pin"
            style={{ "--x": feature.at[0]+"%", "--y": feature.at[1]+"%", "--mx": feature.mobile[0]+"%", "--my": feature.mobile[1]+"%" } as CSSProperties}
            aria-label={feature.name} title={feature.name} aria-expanded={selected === feature} aria-controls="house-note"
            onClick={event => {
              opener.current = event.currentTarget;
              setSelected(selected === feature ? null : feature);
            }}>
            <span aria-hidden="true">{index + 1}</span>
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
        <label htmlFor="house-feature">Wybierz punkt na domu lub z listy</label>
        <select id="house-feature" value={selected?.name ?? ""} onChange={event => {
          opener.current = event.currentTarget;
          setSelected(features.find(feature => feature.name === event.target.value) ?? null);
        }}>
          <option value="">Wybierz funkcję</option>
          {features.map((feature, index) => <option key={feature.name} value={feature.name}>{index + 1}. {feature.name}</option>)}
        </select>
        <a href={imagePath + ".webp"}><Expand size={16} aria-hidden="true"/>Pełny rozmiar</a>
      </figcaption>
    </figure>
  );
}
