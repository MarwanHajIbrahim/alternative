"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const technologies = [
  "KNX", "Loxone", "Control4", "Home Assistant", "Shelly",
  "Apple Home", "Google Home", "1Home", "Zigbee", "Philips Hue"
];

function advance(track: HTMLUListElement, direction: number) {
  const end = track.scrollWidth - track.clientWidth;
  const items = Array.from(track.children, item => (item as HTMLElement).offsetLeft);
  const position = direction > 0
    ? items.find(left => left > track.scrollLeft + 2)
    : items.reverse().find(left => left < track.scrollLeft - 2);
  const wrap = direction > 0 ? track.scrollLeft >= end - 2 : track.scrollLeft <= 2;
  const target = wrap ? (direction > 0 ? 0 : end) : (position ?? (direction > 0 ? end : 0));
  const animate = !wrap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  track.scrollTo({ left: target, behavior: animate ? "smooth" : "instant" });
}

export default function Technologies() {
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => setPlaying(!preference.matches);
    applyPreference();
    preference.addEventListener("change", applyPreference);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (track.current) observer.observe(track.current);
    return () => {
      preference.removeEventListener("change", applyPreference);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || hovered) return;
    const timer = window.setInterval(() => {
      if (track.current && !document.hidden) advance(track.current, 1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [playing, visible, hovered]);

  function move(direction: number) {
    setPlaying(false);
    if (track.current) advance(track.current, direction);
  }

  return (
    <section id="technologie" className="ls-section" aria-labelledby="technologies-title">
      <div id="systemy" className="ls-container">
        <div className="tech-heading">
          <h2 id="technologies-title">Technologie, które <em>integrujemy.</em></h2>
          <div className="tech-controls" role="group" aria-label="Sterowanie karuzelą">
            <button type="button" aria-label="Poprzednia technologia" onClick={() => move(-1)}><ChevronLeft /></button>
            <button type="button" aria-label={playing ? "Zatrzymaj przewijanie" : "Włącz przewijanie"} onClick={() => setPlaying(!playing)}>{playing ? <Pause /> : <Play />}</button>
            <button type="button" aria-label="Następna technologia" onClick={() => move(1)}><ChevronRight /></button>
          </div>
        </div>
        <ul ref={track} className="tech-track" aria-label="Integrowane technologie" tabIndex={0}
          onFocus={() => setPlaying(false)} onPointerDown={() => setPlaying(false)}
          onPointerEnter={event => setHovered(event.pointerType === "mouse")} onPointerLeave={() => setHovered(false)}
          onKeyDown={event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowRight" ? 1 : -1);
            }
          }}>
          {technologies.map(name => <li key={name}>{name}</li>)}
        </ul>
      </div>
    </section>
  );
}
