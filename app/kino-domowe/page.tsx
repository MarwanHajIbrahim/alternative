import type { Metadata } from "next";
import StudioPage from "@/components/studio-page";
import { siteUrl } from "../site-url";
import CinemaRoom from "@/components/cinema-room";
import "../gallery.css";

export const metadata: Metadata = {
  title: "Kino Domowe · Dolby Atmos",
  alternates: { canonical: new URL("kino-domowe/", siteUrl).href }
};

export default function Page() {
  return (
    <StudioPage current="kino-domowe/">
      <section id="kino" className="sg-row">
        <div className="studio-width sg-grid">
          <div className="sg-copy">
            <p className="studio-kicker"><span/>Kino domowe · Dolby Atmos</p>
            <h1>W samym środku dźwięku.</h1>
            <div className="sg-description">
              <p>Projektujemy kina domowe Dolby Atmos zintegrowane z automatyką domu. Rozmieszczenie głośników i adaptację akustyczną dobieramy do kształtu i wymiarów sali.</p>
              <p>Do obsługi kina wystarczy jeden pilot. Sprzęt możesz też włączyć i wyłączyć z przycisku na ścianie. Scena „Seans” uruchamia amplituner i projektor, wybiera w amplitunerze wejście Apple TV i przyciemnia światła do minimum.</p>
              <p>Na ilustracji zobaczysz elementy przykładowego systemu 9.4.6. Liczbę głośników dobieramy do wielkości pomieszczenia i budżetu.</p>
            </div>
          </div>
          <div className="sg-visual"><CinemaRoom /></div>
        </div>
      </section>
    </StudioPage>
  );
}
