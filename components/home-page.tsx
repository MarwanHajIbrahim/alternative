"use client";

import {
  type CSSProperties,
  type FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import {
  ArrowRight,
  BatteryCharging,
  Camera,
  Check,
  ChevronDown,
  Headphones,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PenTool,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  ThermometerSun,
  Volume2,
  Wrench,
  X,
  Mic2
} from "lucide-react";
import { motion, type Transition, useScroll, useTransform } from "framer-motion";
import { SiteLogo } from "@/components/site-logo";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const estimateHref = `${basePath}/wycena/`;
const contactEndpoint = `${basePath}/api/contact.php`;

const navItems = [
  { label: "Usługi", href: "#uslugi" },
  { label: "Proces", href: "#proces" },
  { label: "Realizacje", href: "#realizacje" },
  { label: "Technologie", href: "#technologie" },
  { label: "Wycena", href: estimateHref },
  { label: "Kontakt", href: "#kontakt" }
];

const services = [
  {
    title: "Automatyka oświetlenia",
    description:
      "Sceny świetlne dopasowane do pory dnia, nastroju oraz synchronizowane z naturalnym światłem dziennym.",
    icon: Lightbulb
  },
  {
    title: "Inteligentne ogrzewanie",
    description: "Precyzyjne sterowanie temperaturą, strefami i zużyciem energii w czasie rzeczywistym.",
    icon: ThermometerSun
  },
  {
    title: "Systemy alarmowe",
    description: "Zintegrowane zabezpieczenia, powiadomienia i automatyczne reakcje domu.",
    icon: ShieldCheck
  },
  {
    title: "Monitoring CCTV",
    description:
      "Kamery 4K, podgląd z poziomu jednej aplikacji oraz inteligentna analiza zdarzeń.",
    icon: Camera
  },
  {
    title: "Sterowanie roletami",
    description: "Automatyczne rolety, żaluzje i osłony reagujące na porę dnia oraz pogodę.",
    icon: SlidersHorizontal
  },
  {
    title: "Multiroom audio",
    description: "Wysokiej jakości dźwięk w każdym pomieszczeniu, sterowany z jednej aplikacji.",
    icon: Volume2
  },
  {
    title: "Sterowanie głosowe",
    description: "Komfortowe sterowanie scenami, urządzeniami i funkcjami domu za pomocą głosu.",
    icon: Mic2
  },
  {
    title: "Zarządzanie energią",
    description:
      "Optymalizacja pracy urządzeń, minimalizacja strat energii oraz inteligentne wykorzystanie taryf dynamicznych.",
    icon: BatteryCharging
  }
];

const steps = [
  {
    title: "Konsultacja",
    description: "Poznajemy dom, potrzeby i styl życia, aby dobrać technologię bez nadmiaru.",
    icon: MessageCircle
  },
  {
    title: "Projekt systemu",
    description: "Tworzymy architekturę instalacji, scenariusze automatyzacji i listę urządzeń.",
    icon: PenTool
  },
  {
    title: "Instalacja",
    description: "Konfigurujemy system, integrujemy urządzenia i testujemy każdy scenariusz.",
    icon: Wrench
  },
  {
    title: "Wsparcie i serwis",
    description: "Zapewniamy opiekę po wdrożeniu, aktualizacje oraz dalszy rozwój systemu.",
    icon: Headphones
  }
];

const galleryFilters = ["Wszystkie", "Apartamenty", "Domy", "Biura", "Energia"] as const;

const projects = [
  {
    title: "Apartament – Gdańsk",
    category: "Apartamenty",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1300&q=85",
    detail: "KNX, sceny świetlne, rolety, audio multiroom"
  },
  {
    title: "Dom jednorodzinny – Warszawa",
    category: "Domy",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    detail: "Alarm, monitoring, ogrzewanie strefowe"
  },
  {
    title: "Biuro zarządu – Katowice",
    category: "Biura",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    detail: "Automatyka sal, dostęp, klimat i energia"
  },
  {
    title: "Dom inteligentny – Poznań",
    category: "Energia",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    detail: "PV, magazyn energii, ładowanie EV"
  },
  {
    title: "Apartament prywatny – Sopot",
    category: "Apartamenty",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    detail: "Control4, Apple Home, audio i kino domowe"
  },
  {
    title: "Nowoczesne biuro – Wrocław",
    category: "Biura",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
    detail: "CCTV, rezerwacje sal, sterowanie światłem"
  }
];

const technologies = [
  "KNX",
  "1Home",
  "Loxone",
  "Shelly",
  "Control4",
  "Google Home",
  "Apple Home",
  "Matter",
  "Modbus"
];

const revealTransition: Transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1]
};

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.24 },
  transition: revealTransition
};

function FacebookMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14.2 8.2H16V5.4C15.7 5.35 14.65 5.25 13.45 5.25C10.95 5.25 9.25 6.78 9.25 9.58V12H6.5V15.15H9.25V22H12.55V15.15H15.3L15.75 12H12.55V9.9C12.55 8.98 12.8 8.2 14.2 8.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.7" cy="7.35" r="1" fill="currentColor" />
    </svg>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] =
    useState<(typeof galleryFilters)[number]>("Wszystkie");
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "Wszystkie") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = new FormData(form);

    setFormStatus("sending");

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        body: payload
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || result?.ok === false) {
        throw new Error("Form submission failed");
      }

      setFormStatus("success");
      form.reset();
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-graphite text-white">
      <a href="#start" className="skip-link">
        Przejdź do treści
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-graphite/[0.78] shadow-[0_14px_44px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
          aria-label="Główna nawigacja"
        >
          <SiteLogo href="#start" />

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link text-sm text-white/[0.68] transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a href="tel:+48502699604" className="icon-link" aria-label="Zadzwoń">
              <Phone className="size-4" />
            </a>
            <a href="#kontakt" className="premium-button">
              Umów konsultację
              <ArrowRight className="size-4" />
            </a>
          </div>

          <button
            type="button"
            className="icon-link lg:hidden"
            aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="min-h-[calc(100svh-5rem)] border-t border-white/10 bg-graphite/95 px-5 py-8 backdrop-blur-xl lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-[8px] px-3 py-3 text-white/[0.78] transition hover:bg-white/[0.07] hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a href="#kontakt" className="premium-button mt-2 justify-center">
                Umów konsultację
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <section
        id="start"
        ref={heroRef}
        className="relative flex min-h-screen items-center overflow-hidden pt-20"
      >
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0"
          aria-hidden="true"
        >
          <img
            src={`${basePath}/images/hero-smart-home.png`}
            alt=""
            className="hero-media h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,13,0.94)_0%,rgba(11,11,13,0.68)_42%,rgba(11,11,13,0.34)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,13,0)_40%,#0B0B0D_100%)]" />
          <div className="scan-lines absolute inset-0 opacity-[0.16]" />
        </motion.div>

        <div className="particle-field" aria-hidden="true">
          {Array.from({ length: 34 }).map((_, index) => (
            <span
              key={index}
              style={
                {
                  "--x": `${(index * 29) % 100}%`,
                  "--y": `${(index * 47) % 100}%`,
                  "--d": `${3 + (index % 7)}s`,
                  "--s": `${1 + (index % 3)}px`
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-24 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl"
          >
            <h1 className="mx-auto max-w-5xl text-5xl font-semibold leading-[1.04] text-white sm:text-6xl md:text-7xl xl:text-8xl">
              Inteligentny dom przyszłości
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/[0.74] sm:text-lg md:text-xl">
              Projektujemy i wdrażamy nowoczesne systemy Smart Home, które
              zwiększają komfort, bezpieczeństwo i oszczędność energii.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a href="#kontakt" className="premium-button premium-button-lg">
                Umów konsultację
                <ArrowRight className="size-5" />
              </a>
              <a href={estimateHref} className="ghost-button">
                Bezpłatna wycena
                <ArrowRight className="size-5" />
              </a>
            </div>
          </motion.div>
        </div>

        <a
          href="#uslugi"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-xs uppercase text-white/[0.46]"
          aria-label="Przewiń do usług"
        >
          <span>Scroll</span>
          <ChevronDown className="scroll-indicator size-5" />
        </a>
      </section>

      <section id="uslugi" className="section-shell">
        <div className="section-header">
          <motion.p {...reveal} className="eyebrow">
            Usługi
          </motion.p>
          <motion.h2 {...reveal} className="section-title">
            Automatyka, która znika w architekturze
          </motion.h2>
          <motion.p {...reveal} className="section-copy">
            Łączymy instalacje, urządzenia i scenariusze w jeden elegancki
            ekosystem, dopasowany do domu, apartamentu lub nowoczesnego biura.
          </motion.p>
        </div>

        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.04 }}
                className="glass-card group rounded-[8px] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyanGlow/40 hover:shadow-glow"
              >
                <div className="mb-8 grid size-12 place-items-center rounded-[8px] border border-white/[0.12] bg-white/[0.04] text-cyanGlow transition group-hover:border-cyanGlow/50 group-hover:bg-cyanGlow/10">
                  <Icon className="size-6" strokeWidth={1.6} />
                </div>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/[0.58]">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="proces" className="section-shell bg-carbon/70">
        <div className="section-header">
          <motion.p {...reveal} className="eyebrow">
            Jak to działa
          </motion.p>
          <motion.h2 {...reveal} className="section-title">
            Od rozmowy do gotowego ekosystemu
          </motion.h2>
        </div>

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative grid gap-5 lg:grid-cols-4">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-12 hidden h-px origin-left bg-premium-line lg:block"
              aria-hidden="true"
            />
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: index * 0.08 }}
                  className="relative rounded-[8px] border border-white/10 bg-graphite/60 p-6 backdrop-blur-xl"
                >
                  <div className="relative z-10 mb-7 flex size-14 items-center justify-center rounded-[8px] border border-cyanGlow/[0.35] bg-cyanGlow/10 text-cyanGlow shadow-glow">
                    <Icon className="size-6" strokeWidth={1.6} />
                  </div>
                  <span className="text-xs uppercase text-white/[0.38]">0{index + 1}</span>
                  <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/[0.58]">{step.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="realizacje" className="section-shell">
        <div className="section-header">
          <motion.p {...reveal} className="eyebrow">
            Realizacje
          </motion.p>
          <motion.h2 {...reveal} className="section-title">
            Inteligencja ukryta w detalach
          </motion.h2>
          <motion.p {...reveal} className="section-copy">
            Przykładowe kierunki wdrożeń dla wymagających wnętrz, rezydencji i
            nowoczesnych przestrzeni pracy.
          </motion.p>
        </div>

        <motion.div
          {...reveal}
          className="mx-auto mb-10 flex max-w-7xl flex-wrap justify-center gap-3 px-5 sm:px-8"
        >
          {galleryFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`filter-button ${
                activeFilter === filter ? "filter-button-active" : ""
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <div className="mx-auto max-w-7xl columns-1 gap-5 px-5 sm:px-8 md:columns-2 xl:columns-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.03 }}
              className={`project-card group mb-5 break-inside-avoid overflow-hidden rounded-[8px] ${
                index % 3 === 1 ? "md:mt-10" : ""
              }`}
            >
              <img
                src={project.image}
                alt={`${project.title} - ${project.detail}`}
                className="h-full min-h-[360px] w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.78))]" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="mb-3 text-xs uppercase text-cyanGlow">{project.category}</p>
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm text-white/[0.64]">{project.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="technologie" className="section-shell bg-carbon/70">
        <div className="section-header">
          <motion.p {...reveal} className="eyebrow">
            Technologie
          </motion.p>
          <motion.h2 {...reveal} className="section-title">
            Integracje dla wymagających instalacji
          </motion.h2>
        </div>

        <motion.div {...reveal} className="marquee mx-auto max-w-7xl">
          <div className="marquee-track">
            {[...technologies, ...technologies].map((tech, index) => (
              <span key={`${tech}-${index}`} className="tech-logo">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section-shell">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div {...reveal}>
            <p className="eyebrow">Ekosystem</p>
            <h2 className="section-title max-w-3xl">
              Jeden system dla światła, bezpieczeństwa i energii
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/[0.68]">
              Projektujemy logikę działania domu tak, aby codzienne scenariusze
              były proste, przewidywalne i dostępne z poziomu jednej aplikacji.
            </p>
            <a href={estimateHref} className="premium-button premium-button-lg mt-8">
              Przejdź do wyceny
              <ArrowRight className="size-5" />
            </a>
          </motion.div>

          <motion.div {...reveal} className="system-map" aria-label="Schemat systemu Smart Home">
            {["Oświetlenie", "Rolety", "Alarm", "CCTV", "Audio", "Energia"].map(
              (item, index) => (
                <span key={item} style={{ "--i": index } as CSSProperties}>
                  {item}
                </span>
              )
            )}
            <div className="system-map-core">
              <span>Living Smart</span>
              <small>centrum sterowania</small>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="kontakt" className="relative overflow-hidden py-28 sm:py-32">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(39,215,255,0.12),rgba(57,124,255,0.18)_42%,rgba(11,11,13,0)_78%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-premium-line" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div {...reveal}>
            <p className="eyebrow">Kontakt</p>
            <h2 className="section-title max-w-3xl">
              Zbuduj inteligentny dom razem z nami
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/[0.64]">
              Opowiedz nam o inwestycji. Przygotujemy koncepcję automatyki,
              integracji i etapowania prac pod Twój dom lub lokal.
            </p>

            <div className="mt-10 grid gap-4">
              <a href="tel:+48502699604" className="contact-line">
                <Phone className="size-5 text-cyanGlow" />
                502 699 604
              </a>
              <a href="mailto:info@living-smart.pl" className="contact-line">
                <Mail className="size-5 text-cyanGlow" />
                info@living-smart.pl
              </a>
              <div className="contact-line">
                <MapPin className="size-5 text-cyanGlow" />
                living-smart.pl
              </div>
            </div>
          </motion.div>

          <motion.form
            {...reveal}
            className="glass-card grid gap-4 rounded-[8px] p-5 sm:p-7"
            action={contactEndpoint}
            method="post"
            onSubmit={handleContactSubmit}
          >
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="field-label">
                Imię i nazwisko
                <input required name="name" type="text" className="field-input" />
              </label>
              <label className="field-label">
                Telefon
                <input required name="phone" type="tel" className="field-input" />
              </label>
            </div>
            <label className="field-label">
              Email
              <input required name="email" type="email" className="field-input" />
            </label>
            <label className="field-label">
              Typ inwestycji
              <select name="projectType" className="field-input">
                <option>Dom</option>
                <option>Mieszkanie</option>
                <option>Apartament</option>
                <option>Biuro</option>
                <option>Modernizacja instalacji</option>
              </select>
            </label>
            <label className="field-label">
              Wiadomość
              <textarea
                required
                name="message"
                rows={5}
                className="field-input resize-none"
              />
            </label>
            <button
              type="submit"
              className="premium-button premium-button-lg justify-center"
              disabled={formStatus === "sending"}
            >
              {formStatus === "sending" ? "Wysyłanie..." : "Wyślij"}
              <ArrowRight className="size-5" />
            </button>
            {formStatus === "success" && (
              <p className="flex items-center gap-2 text-sm text-cyanGlow" role="status">
                <Check className="size-4" />
                Dziękujemy. Skontaktujemy się najszybciej, jak to możliwe.
              </p>
            )}
            {formStatus === "error" && (
              <p className="text-sm text-white/[0.68]" role="alert">
                Nie udało się wysłać formularza. Napisz do nas na
                info@living-smart.pl lub zadzwoń pod 502 699 604.
              </p>
            )}
          </motion.form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#070708]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_0.8fr_0.8fr_1fr]">
          <div>
            <SiteLogo href="#start" />
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/[0.62]">
              Automatyka budynkowa, Smart Home i integracje dla domów,
              apartamentów oraz nowoczesnych biur.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="https://facebook.com" className="icon-link" aria-label="Facebook">
                <FacebookMark className="size-4" />
              </a>
              <a href="https://instagram.com" className="icon-link" aria-label="Instagram">
                <InstagramMark className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-title">Linki</h3>
            <div className="mt-5 grid gap-3">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="footer-link">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="footer-title">Kontakt</h3>
            <div className="mt-5 grid gap-3 text-sm text-white/[0.56]">
              <a href="tel:+48502699604" className="footer-link">
                502 699 604
              </a>
              <a href="mailto:info@living-smart.pl" className="footer-link">
                info@living-smart.pl
              </a>
              <span>living-smart.pl</span>
            </div>
          </div>

          <div>
            <h3 className="footer-title">Newsletter</h3>
            <form
              className="mt-5 flex gap-2"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="sr-only" htmlFor="newsletter-email">
                Email
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Twój email"
                className="field-input min-w-0 flex-1"
              />
              <button type="submit" className="icon-link" aria-label="Zapisz do newslettera">
                <ArrowRight className="size-4" />
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/[0.38]">
          © 2026 Living Smart. Inteligentne instalacje Smart Home.
        </div>
      </footer>
    </main>
  );
}
