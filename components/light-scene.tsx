"use client";

import { useId, useState, type CSSProperties } from "react";
import { LampCeiling, MousePointer2, Radio, Sun, SunDim } from "lucide-react";

const sceneImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/salon.webp`;

export default function LightScene() {
  const [isOn, setIsOn] = useState(true);
  const [level, setLevel] = useState(70);
  const [expanded, setExpanded] = useState(false);
  const controlId = useId();
  const brightness = isOn ? level : 0;
  function toggle() {
    setIsOn(!isOn);
    setExpanded(true);
  }
  function dim(value: number) {
    setIsOn(value > 0);
    if (value > 0) setLevel(value);
  }
  return (
    <div className="light-stage" style={{ "--intensity": brightness / 100 } as CSSProperties}>
      <div className="light-photo">
        <img src={sceneImage} width="1536" height="1024" fetchPriority="high" alt="Salon z lnianą sofą, mleczną lampą wiszącą i linią LED na ścianie."/>
        <div className="light-bounce" aria-hidden="true"/>
        <div className="light-globe" aria-hidden="true"/>
        <button type="button" className="light-hotspot" data-testid="lamp-toggle" onClick={toggle}
          aria-label="Lampa nad kanapą" aria-pressed={isOn} aria-expanded={expanded} aria-controls={controlId}>
          <span className="hotspot-circle" aria-hidden="true"/>
          {!expanded && <span className="hotspot-label"><MousePointer2 size={12}/> Kliknij lampę</span>}
        </button>
      </div>
      <div className="scene-stamp"><Radio size={14} aria-hidden="true"/> Scena interaktywna</div>
      <div className="scene-console">
        <div className="scene-row">
          <span className="scene-icon"><LampCeiling size={21} strokeWidth={1.5}/></span>
          <div className="scene-name"><span>Salon</span><strong>Lampa nad kanapą</strong></div>
          <span className="scene-value" aria-hidden="true">{brightness}%</span>
          <button type="button" className="scene-switch" role="switch" aria-label="Zasilanie lampy" aria-checked={isOn} aria-controls={controlId} onClick={toggle}><span/></button>
        </div>
        <div id={controlId} className="scene-dimmer" hidden={!expanded}>
          <SunDim size={16} aria-hidden="true"/>
          <input type="range" min="0" max="100" step="1" value={brightness} data-testid="lamp-range" aria-label="Jasność lampy" aria-valuetext={brightness + "%"} onChange={e => dim(Number(e.target.value))}/>
          <Sun size={16} aria-hidden="true"/>
        </div>
      </div>
    </div>
  );
}
