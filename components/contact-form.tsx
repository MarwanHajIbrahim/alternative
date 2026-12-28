"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const contactEndpoint = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/contact.php`;

export default function ContactForm({ service = false, architect = false }: { service?: boolean; architect?: boolean }) {
  const [emailMode, setEmailMode] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "draft" | "error">("idle");

  useEffect(() => {
    setEmailMode(window.location.hostname.endsWith(".github.io"));
  }, []);

  const topic = architect ? "Kontakt dla architektów" : service ? "Zgłoszenie serwisowe" : "Zapytanie o automatykę";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (emailMode) {
      const subject = `${topic} — ${data.get("projectType")}`;
      const body = `${data.get("message")}\n\n${data.get("name")}\nTelefon: ${data.get("phone")}\nE-mail: ${data.get("email")}`;
      window.location.assign(`mailto:info@living-smart.pl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      setStatus("draft");
      return;
    }

    if (service || architect) data.set("message", `${topic}\n\n${data.get("message")}`);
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
        {architect ? <label>Temat kontaktu<select name="projectType" defaultValue="Współpraca przy projekcie"><option>Współpraca przy projekcie</option><option>Indywidualne szkolenie</option><option>Inne pytanie</option></select></label> : <label>Typ inwestycji<select name="projectType" defaultValue="Dom"><option>Dom</option><option>Mieszkanie</option><option>Apartament</option><option>Biuro</option><option>Modernizacja instalacji</option></select></label>}
      </div>
      <label>{architect ? "O czym chcesz porozmawiać?" : service ? "W czym możemy pomóc?" : "Co planujesz?"}<textarea name="message" rows={3} required /></label>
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
