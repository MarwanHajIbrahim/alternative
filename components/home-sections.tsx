"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, ArrowUp, ArrowUpRight, AudioLines, Blinds, LampCeiling,
  Mail, Phone, ShieldCheck, ThermometerSun, Workflow
} from "lucide-react";
import Technologies from "./technologies";
import { SiteLogo } from "@/components/site-logo";
import "../app/home-sections.css";

const projectPath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const contactEndpoint = `${projectPath}/api/contact.php`;
const estimatePath = `${projectPath}/wycena/`;

const solutions = [
  { title: "Oświetlenie", icon: LampCeiling, summary: "Sterowanie sceniczne." },
  { title: "Rolety", icon: Blinds, summary: "Sterowanie indywidualne i zbiorcze." },
  { title: "Komfort", icon: ThermometerSun, summary: "Ogrzewanie, chłodzenie i wentylacja." },
  { title: "Bezpieczeństwo", icon: ShieldCheck, summary: "Kontrola dostępu, monitoring i system alarmowy." },
  { title: "Dźwięk i multimedia", icon: AudioLines, summary: "Muzyka w wielu pokojach i nastrój na wieczór." },
  { title: "Automatyzacje w tle", icon: Workflow, summary: "Dom sam dba o Twój komfort." }
];

const steps = [
  { title: "Poznajemy Twój dom", detail: "Oglądamy plany wnętrz i rozmawiamy o tym, jak spędzacie dzień. Ustalamy, w których pomieszczeniach automatyka przyda się najbardziej." },
  { title: "Omawiamy funkcjonalności", detail: "Wspólnie wybieramy, co ma dziać się samo, a czym chcesz sterować. Ustalamy sceny i sposób obsługi każdego pomieszczenia." },
  { title: "Projektujemy", detail: "Przygotowujemy dla elektryka plan okablowania. Wskazujemy rodzaje i trasy przewodów oraz miejsca podłączenia przycisków, czujników i urządzeń." },
  { title: "Instalujemy", detail: "Montujemy urządzenia, łączymy je w jeden system i testujemy uzgodnione sceny. Pokazujemy Ci, jak korzystać z nich na co dzień." },
  { title: "Dostrajamy", detail: "Po dwóch miesiącach od zamieszkania wracamy do ustawień. Dopasowujemy sceny, harmonogramy i temperatury do potrzeb, które pojawiły się w codziennym użytkowaniu domu." },
  { title: "Serwisujemy", detail: "Przez dwa lata gwarancji na usługę raz w roku wykonujemy przegląd systemu. Oba przeglądy są wliczone w cenę usługi." }
];

export function Solutions() {
  return (
    <section id="rozwiazania" className="ls-editorial ls-section ls-solutions" aria-labelledby="solutions-title">
      <div className="ls-container">
        <p className="ls-kicker">Automatyka domowa</p>
        <div className="ls-section-head">
          <h2 id="solutions-title">Rozwiązania <em>dla Twojego domu.</em></h2>
        </div>
        <ul className="ls-solutions-grid">
          {solutions.map(({ title, icon: Icon, summary }) => (
            <li className="ls-solution" key={title}>
              <Icon className="ls-solution-icon" size={34} strokeWidth={1.35} aria-hidden="true" />
              <h3 className="ls-solution-name">{title}</h3>
              <p className="ls-solution-caption">{summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="proces" className="ls-section ls-process">
      <div className="ls-container">
        <p className="ls-kicker">Proces</p>
        <div className="ls-section-head">
          <h2>Od pierwszej rozmowy <em>po serwis.</em></h2>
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
      <Process />
      <Technologies />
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
