"use client";

import { useState } from "react";
import { Blinds, LampCeiling, Scan, ToggleRight, Zap } from "lucide-react";

export default function KnxDiagram() {
  const [evening, setEvening] = useState(false);
  return (
    <figure className="knx-diagram">
      <svg viewBox="0 0 540 325" role="img" aria-labelledby="bus-title bus-desc">
        <title id="bus-title">Jak polecenie z przycisku trafia do lampy i rolety</title>
        <desc id="bus-desc">Zasilacz magistrali, przycisk, czujnik i moduły wykonawcze łączy wspólny przewód KNX. Moduły sterują osobnymi obwodami lampy i napędu rolety.</desc>
        <g fill="none" stroke="#a9c5a6" strokeWidth="4" strokeLinecap="round">
          <path d="M75 85 V137 H410 V105 M194 85 V137 M300 85 V137" />
        </g>
        <g className="knx-device"><Zap x={58} y={28} size={34}/><ToggleRight x={177} y={28} size={34}/><Scan x={283} y={28} size={34}/></g>
        <g className="knx-label"><text x="75" y="80">Zasilacz KNX</text><text x="194" y="80">Przycisk</text><text x="300" y="80">Czujnik</text></g>
        <g fill="#a9c5a6">{[75,194,300].map(x=><circle key={x} cx={x} cy="137" r="5"/>)}</g>
        <text x="182" y="166" className="knx-label knx-bus-label">Magistrala KNX</text>
        <rect x="361" y="40" width="157" height="65" rx="9" fill="#435044" stroke="#b9cbb4"/>
        <g className="knx-label"><text x="439" y="67">Moduły</text><text x="439" y="89">wykonawcze</text></g>
        <g stroke="#d7a672" fill="none" strokeWidth="3" strokeDasharray="6 5">
          <path d="M450 106 V191 H230 V214 M474 106 V214"/>
        </g>
        <text x="118" y="236" className="knx-small">Obwody</text><text x="118" y="256" className="knx-small">zasilania</text>
        <LampCeiling x={208} y={212} size={44} color={evening ? "#d9b382" : "#ffdfab"} />
        <Blinds x={450} y={212} size={44} color="#f0ddbe"/>
        <g className="knx-label"><text x="230" y="282">Lampa</text><text x="472" y="282">Roleta</text></g>
        <g className="knx-small"><text x="230" y="306">{evening ? "30%" : "80%"}</text><text x="472" y="306">{evening ? "opuszczona" : "podniesiona"}</text></g>
      </svg>
      <figcaption>
        <div className="knx-switch" role="group" aria-label="Wypróbuj scenę">
          {["Dzień","Wieczór"].map((name,index)=><button type="button" key={name} aria-pressed={evening === (index === 1)} onClick={() => setEvening(index === 1)}>{name}</button>)}
        </div>
        <span aria-live="polite">{evening ? "Wieczór: lampa przygasa, roleta się opuszcza." : "Dzień: lampa świeci mocniej, roleta jest podniesiona."}</span>
      </figcaption>
    </figure>
  );
}
