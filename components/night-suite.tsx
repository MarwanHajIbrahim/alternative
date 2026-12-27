"use client";

import { useRef, useState } from "react";
import { Moon, RotateCcw } from "lucide-react";

const asset = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function NightSuite() {
  const [night, setNight] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const player = useRef<HTMLAudioElement>(null);

  function toggleScene() {
    const audio = player.current;
    setAudioError(false);
    setNight(!night);
    if (!audio) return;
    if (night) {
      audio.pause();
      audio.currentTime = 0;
      return;
    }
    audio.volume = 0.28;
    void audio.play().catch((error: Error) => {
      if (error.name !== "AbortError") setAudioError(true);
    });
  }

  return (
    <div className="sg-panel">
      <div className={`sg-photo bedroom${night ? " asleep" : ""}`}>
        <img loading="lazy" src={asset + "/images/night-suite.webp"} alt="Sypialnia z głośnikiem przy łóżku i widokiem na salon." />
        <img loading="lazy" className="night-photo" src={asset + "/images/night-off.webp"} alt="" />
        <div className="ac-flow" /><div className={`pod-light${playing ? " playing" : ""}`} />
        <button type="button" className="night-trigger" onClick={toggleScene}>
          {night ? <RotateCcw size={17} /> : <Moon size={17} />}
          {night ? "Przywróć wieczór" : "Uruchom scenę"}
        </button>
      </div>
      <p className="sr-only" role="status">{night ? "Scena nocna. Światła zgasły, okna są zasłonięte, telewizor i klimatyzacja są wyłączone." : "Scena wieczorna."}</p>
      {night && audioError && <p className="sg-status">Przeglądarka nie odtworzyła dźwięku.</p>}
      <audio ref={player} src={asset + "/audio/goodnight.wav"} loop preload="none" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    </div>
  );
}
