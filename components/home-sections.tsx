"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, ArrowUp, ArrowUpRight, AudioLines, Blinds, House, LampCeiling, Lightbulb,
  Mail, MoonStar, Phone, Plus, ShieldCheck, Sunrise, Thermometer, ThermometerSun
} from "lucide-react";
import { SiteLogo } from "@/components/site-logo";
import "../app/home-sections.css";

const projectPath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const contactEndpoint = `${projectPath}/api/contact.php`;
const estimatePath = `${projectPath}/wycena/`;

const solutions = [
  { title: "Oświetlenie", icon: LampCeiling, summary: "Jedna przestrzeń, wiele nastrojów.", detail: "Połącz lampy, taśmy LED i światło punktowe. Jednym przyciskiem ustaw jasność dobraną do kolacji, czytania lub odpoczynku." },
  { title: "Klimat i rolety", icon: ThermometerSun, summary: "Komfort od pierwszych promieni słońca.", detail: "Zsynchronizuj rolety z ogrzewaniem i wentylacją. Ustal osobną temperaturę dla sypialni i salonu oraz osłoń wnętrze w upalny dzień." },
  { title: "Bezpieczeństwo", icon: ShieldCheck, summary: "Spokój w domu i poza nim.", detail: "Sprawdź stan okien, alarmu i bramy. Scena wyjścia może uzbroić ochronę po zamknięciu domu oraz zgasić pozostawione światła." },
  { title: "Dźwięk i multimedia", icon: AudioLines, summary: "Twoja muzyka podąża za Tobą.", detail: "Wybieraj muzykę dla każdego pomieszczenia lub połącz kilka stref. Na seans przygotuj jednym przyciskiem dźwięk, ekran i oświetlenie." }
];

const scenes = [
  { key: "morning", name: "Poranek", icon: Sunrise, title: "Łagodna pobudka", text: "Rolety stopniowo wpuszczają słońce, a światło przy łóżku rozjaśnia się wraz z nim.", light: "35%", blinds: "Otwarte", climate: "22°C" },
  { key: "evening", name: "Wieczór", icon: MoonStar, title: "Czas na odpoczynek", text: "Rolety zasłaniają okna. Główne lampy przygasają, pozostawiając ciepłe światło przy sofie.", light: "20%", blinds: "Zamknięte", climate: "21°C" },
  { key: "away", name: "Wyjście", icon: House, title: "Dom w trybie oszczędnym", text: "Światła gasną, temperatura spada, a rolety ustawiają się w pozycji zaplanowanej na Twoją nieobecność.", light: "0%", blinds: "Opuszczone", climate: "18°C" }
];

const steps = [
  { title: "Poznajemy Twój dom", detail: "Rozmawiamy o planie wnętrz i rytmie dnia. Zaczynamy od miejsc, w których automatyka naprawdę ułatwi Ci życie." },
  { title: "Projektujemy system", detail: "Ustalamy sceny, rozmieszczenie przycisków i zakres instalacji. Dobieramy rozwiązania do architektury i budżetu." },
  { title: "Uruchamiamy i dostrajamy", detail: "Integrujemy urządzenia, testujemy sceny i wspólnie dopasowujemy ustawienia, gdy zaczynasz korzystać z domu." }
];

function Solutions() {
  return (
    <section id="rozwiazania" className="ls-section ls-solutions">
      <div className="ls-container">
        <p className="ls-kicker">Rozwiązania</p>
        <div className="ls-section-head">
          <h2>Komfort ma <em>wiele wymiarów.</em></h2>
          <p>Światło, temperatura, bezpieczeństwo i dźwięk pod wspólną kontrolą.</p>
        </div>
        <div className="ls-solutions-grid">
          {solutions.map(({ title, icon: Icon, summary, detail }) => (
            <details className="ls-solution" key={title}>
              <summary>
                <span className="ls-solution-icon"><Icon size={34} strokeWidth={1.35} aria-hidden="true" /></span>
                <span className="ls-solution-name">{title}</span>
                <span className="ls-solution-caption">{summary}</span>
                <Plus className="ls-solution-plus" size={16} aria-hidden="true" />
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeScenes() {
  const [selected, setSelected] = useState(0);
  const scene = scenes[selected];

  return (
    <section id="przyklady-scen" className="ls-section ls-scenes">
      <div className="ls-container ls-scenes-layout">
        <div className="ls-intro">
          <p className="ls-kicker">Sceny domowe</p>
          <h2>Dom ma <em>swój rytm.</em></h2>
          <p>Scena łączy kilka ustawień w jeden gest. Zobacz, jak ten sam dom może zachowywać się o różnych porach dnia.</p>
        </div>
        <div className={`ls-scene-console ls-scene-${scene.key}`} style={{backgroundImage: `linear-gradient(90deg, rgba(28,33,24,.94), rgba(38,39,28,.76) 62%, rgba(35,32,22,.45)), url("${projectPath}/images/scenes.webp")`}}>
          <div className="ls-scene-buttons" role="group" aria-label="Wybierz przykładową scenę">
            {scenes.map(({ name, key, icon: Icon }, index) => (
              <button type="button" key={key} aria-pressed={selected === index} onClick={() => setSelected(index)}>
                <Icon size={16} strokeWidth={1.6} aria-hidden="true" />{name}
              </button>
            ))}
          </div>
          <div className="ls-scene-content" aria-live="polite" aria-atomic="true">
            <h3>{scene.title}</h3>
            <p>{scene.text}</p>
            <dl className="ls-scene-readings">
              <div><dt><Lightbulb size={15} aria-hidden="true" />Światło</dt><dd>{scene.light}</dd></div>
              <div><dt><Blinds size={15} aria-hidden="true" />Rolety</dt><dd>{scene.blinds}</dd></div>
              <div><dt><Thermometer size={15} aria-hidden="true" />Temperatura</dt><dd>{scene.climate}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="proces" className="ls-section ls-process">
      <div className="ls-container">
        <p className="ls-kicker">Współpraca</p>
        <div className="ls-section-head">
          <h2>Od rozmowy <em>do uruchomienia.</em></h2>
          <a className="ls-inline-link" href={estimatePath}>Otwórz kreator wyceny <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <ol className="ls-steps">
          {steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

function ContactForm() {
  const [emailMode, setEmailMode] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "draft" | "error">("idle");

  useEffect(() => {
    setEmailMode(window.location.hostname.endsWith(".github.io"));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (emailMode) {
      const subject = `Zapytanie o automatykę — ${data.get("projectType")}`;
      const body = `${data.get("message")}\n\n${data.get("name")}\nTelefon: ${data.get("phone")}\nE-mail: ${data.get("email")}`;
      window.location.assign(`mailto:info@living-smart.pl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      setStatus("draft");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(contactEndpoint, { method: "POST", body: data });
      if (!response.ok || (await response.json()).ok !== true) throw new Error("Contact request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="ls-contact-form" action={contactEndpoint} method="post" onSubmit={submit}>
      <input type="text" name="company" hidden tabIndex={-1} autoComplete="off" />
      <div className="ls-form-pair">
        <label>Imię i nazwisko<input name="name" required autoComplete="name" /></label>
        <label>Telefon<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <div className="ls-form-pair">
        <label>Adres e-mail<input name="email" type="email" required autoComplete="email" /></label>
        <label>Typ inwestycji<select name="projectType" defaultValue="Dom"><option>Dom</option><option>Mieszkanie</option><option>Apartament</option><option>Biuro</option><option>Modernizacja instalacji</option></select></label>
      </div>
      <label>Co planujesz?<textarea name="message" rows={3} required /></label>
      <div className="ls-form-action">
        <button type="submit" disabled={status === "sending"}>{emailMode ? "Otwórz w poczcie" : status === "sending" ? "Wysyłanie…" : "Wyślij wiadomość"}<ArrowRight size={18} aria-hidden="true" /></button>
        {emailMode && <span>Wyślesz zapytanie ze swojej skrzynki.</span>}
      </div>
      {status === "draft" && <p role="status">Wyślij przygotowaną wiadomość w programie pocztowym. Możesz również napisać na <a href="mailto:info@living-smart.pl">info@living-smart.pl</a>.</p>}
      {status === "sent" && <p role="status">Dziękujemy za wiadomość. Odezwiemy się, żeby omówić Twój projekt.</p>}
      {status === "error" && <p role="alert">Wysyłka się nie powiodła. Napisz do nas na <a href="mailto:info@living-smart.pl">info@living-smart.pl</a> lub zadzwoń pod <a href="tel:+48502699604">502 699 604</a>.</p>}
    </form>
  );
}

export default function HomeSections() {
  return (
    <div className="ls-editorial">
      <Solutions />
      <HomeScenes />
      <Process />
      <section id="kontakt" className="ls-section ls-contact">
        <div className="ls-container ls-contact-layout">
          <div className="ls-intro">
            <p className="ls-kicker">Kontakt</p>
            <h2>Porozmawiajmy <em>o Twoim domu.</em></h2>
            <p>Opowiedz o przestrzeni, którą urządzasz. Wspólnie znajdziemy dobry punkt wyjścia do projektu automatyki.</p>
            <div className="ls-contact-links">
              <a href="tel:+48502699604"><Phone size={17} aria-hidden="true" />502 699 604</a>
              <a href="mailto:info@living-smart.pl"><Mail size={17} aria-hidden="true" />info@living-smart.pl</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <footer className="ls-footer">
        <div className="ls-container">
          <SiteLogo href={`${projectPath}/`} />
          <a className="ls-inline-link" href={estimatePath}>Wycena <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="ls-inline-link" href="#start">Wróć na górę <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}
