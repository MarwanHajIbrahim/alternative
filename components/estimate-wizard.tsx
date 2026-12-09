"use client";

import { type FormEvent, type ReactNode, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  DoorOpen,
  Info,
  Lightbulb,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  Wifi,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  ThermometerSun,
  Video,
  Volume2,
  Wind
} from "lucide-react";
import { AnimatePresence, motion, type Transition } from "framer-motion";

const estimateEndpoint = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/estimate.php`;

type SystemId =
  | "lighting"
  | "blinds"
  | "heating"
  | "cooling"
  | "ventilation"
  | "multiroom"
  | "alarm"
  | "cctv"
  | "network"
  | "gate"
  | "intercom"
  | "smartLock";

type DetailId =
  | "lighting"
  | "blinds"
  | "heating"
  | "multiroom"
  | "alarm"
  | "cctv"
  | "network"
  | "gate"
  | "intercom";

type StaticStepId =
  | "systems"
  | "wiring"
  | "rooms"
  | "roomControl"
  | "relays"
  | "contact";
type WizardStepId = StaticStepId | DetailId;
type DetailValues = Record<string, string>;
type ContactValues = {
  name: string;
  city: string;
  phone: string;
  email: string;
  estimateConsent: boolean;
};

const temporaryQuote = "00000 PLN netto + VAT";
const wiringOptions = [
  "Nowe okablowanie dostosowane do systemu",
  "Tradycyjne z urządzeniami dopuszkowymi"
] as const;
const traditionalWiringType = wiringOptions[1];
const roomControlOptions = [
  "Klawiatura 4-10 przyciskowa",
  "Włączniki tradycyjne (dzwonkowe)"
] as const;
const alarmTypeOptions = ["Przewodowy", "Bezprzewodowy"] as const;
const wirelessAlarmType = alarmTypeOptions[1];
const baseDetailFields = [
  "roomCount",
  "corridorCount",
  "bathroomCount",
  "roomControlType",
  "roomControlCount",
  "additionalRelayCount"
];
const requiredNumberFields = [
  "roomCount",
  "corridorCount",
  "bathroomCount",
  "roomControlCount"
];

const systemOptions: Array<{
  id: SystemId;
  label: string;
  icon: typeof Lightbulb;
}> = [
  { id: "lighting", label: "Oświetlenie", icon: Lightbulb },
  { id: "blinds", label: "Rolety / Żaluzje", icon: SlidersHorizontal },
  { id: "heating", label: "Ogrzewanie", icon: ThermometerSun },
  { id: "cooling", label: "Chłodzenie", icon: Snowflake },
  { id: "ventilation", label: "Wentylacja", icon: Wind },
  { id: "multiroom", label: "Multiroom Audio", icon: Volume2 },
  { id: "alarm", label: "System alarmowy", icon: ShieldCheck },
  { id: "cctv", label: "Monitoring CCTV", icon: Video },
  { id: "network", label: "Urządzenia sieciowe", icon: Wifi },
  { id: "gate", label: "Sterowanie bramą / garażem", icon: DoorOpen },
  { id: "intercom", label: "Wideodomofon", icon: Phone },
  {
    id: "smartLock",
    label: "Inteligentny zamek z dostępem zdalnym",
    icon: LockKeyhole
  }
];

const detailOrder: DetailId[] = [
  "lighting",
  "blinds",
  "heating",
  "multiroom",
  "alarm",
  "cctv",
  "network",
  "gate",
  "intercom"
];

const detailMeta: Record<
  DetailId,
  { systemId: SystemId; eyebrow: string; title: string; copy: string }
> = {
  lighting: {
    systemId: "lighting",
    eyebrow: "Szczegóły oświetlenia",
    title: "Jak rozbudowane będzie sterowanie światłem?",
    copy: "Podaj tylko te wartości, które znasz. Pozostałe doprecyzujemy na etapie projektu."
  },
  blinds: {
    systemId: "blinds",
    eyebrow: "Szczegóły rolet i żaluzji",
    title: "Ile napędów ma być objętych sterowaniem?",
    copy: "Wycena zakłada typowe sterowanie fazowe. Inne silniki wymagają weryfikacji."
  },
  heating: {
    systemId: "heating",
    eyebrow: "Szczegóły ogrzewania",
    title: "Jak wygląda instalacja grzewcza?",
    copy: "Wprowadź orientacyjne liczby dla ogrzewania podłogowego lub kaloryferów."
  },
  multiroom: {
    systemId: "multiroom",
    eyebrow: "Szczegóły audio",
    title: "Ile stref audio planujesz?",
    copy: "Jedna strefa to zwykle osobno sterowane pomieszczenie lub obszar odsłuchowy."
  },
  alarm: {
    systemId: "alarm",
    eyebrow: "Szczegóły alarmu",
    title: "Jak ma wyglądać system alarmowy?",
    copy: "Wybierz typ systemu i wpisz liczbę elementów, które mają zostać uwzględnione."
  },
  cctv: {
    systemId: "cctv",
    eyebrow: "Szczegóły CCTV",
    title: "Jakie parametry monitoringu przyjąć?",
    copy: "Podaj liczbę kamer, rozdzielczość i oczekiwany czas zapisu na dysku."
  },
  network: {
    systemId: "network",
    eyebrow: "Szczegóły sieci",
    title: "Jakie urządzenia sieciowe uwzględnić?",
    copy: "Podaj liczbę punktów sieciowych oraz access pointów potrzebnych do stabilnego pokrycia Wi-Fi."
  },
  gate: {
    systemId: "gate",
    eyebrow: "Szczegóły bramy",
    title: "Ile napędów bram lub garażu kontrolujemy?",
    copy: "Wycena zakłada kontrolę przez przekaźniki, typową dla większości napędów."
  },
  intercom: {
    systemId: "intercom",
    eyebrow: "Szczegóły wideodomofonu",
    title: "Jaki wideodomofon i metody dostępu?",
    copy: "Wybierz typ montażu oraz sposoby kontroli wejścia."
  }
};

const fieldsBySystem: Record<SystemId, string[]> = {
  lighting: [
    "lightingOnOff",
    "lightingPhaseDimming",
    "lightingDali",
    "lightingLedStrips"
  ],
  blinds: ["blindPhaseMotors"],
  heating: ["heatingFloorRooms", "heatingLoops", "heatingRadiators"],
  cooling: [],
  ventilation: [],
  multiroom: ["multiroomZones"],
  alarm: [
    "alarmType",
    "alarmPirInside",
    "alarmPetImmune",
    "alarmPirOutside",
    "alarmSmoke",
    "alarmCarbonMonoxide",
    "alarmNaturalGas",
    "alarmLpg",
    "alarmWallControllers",
    "alarmSirens",
    "alarmRemotes",
    "alarmPanicButtons",
    "alarmFloodSensors",
    "alarmReedSwitches",
    "alarmSmartHomeIntegration"
  ],
  cctv: ["cctvCameras", "cctvPtz", "cctvResolution", "cctvRetention"],
  network: ["networkSockets", "networkAccessPoints"],
  gate: ["gateMotors"],
  intercom: ["intercomMountType", "intercomAccessMethods"],
  smartLock: []
};

const fieldLabels: Record<string, string> = {
  roomCount: "Ilość pomieszczeń (bez korytarzy)",
  corridorCount: "Ilość korytarzy",
  bathroomCount: "Ilość łazienek",
  roomControlType: "Sposób kontroli pomieszczeń",
  roomControlCount: "Ilość elementów kontroli pomieszczeń",
  additionalRelayCount: "Pozostałe przekaźniki",
  lightingOnOff: "Oświetlenie: obwody on/off",
  lightingPhaseDimming: "Oświetlenie: obwody ściemniania fazowego",
  lightingDali: "Oświetlenie: oprawy DALI",
  lightingLedStrips: "Oświetlenie: obwody pasków LED",
  blindPhaseMotors: "Rolety/żaluzje: silniki sterowane fazowo",
  heatingFloorRooms: "Ogrzewanie: pomieszczenia ogrzewane podłogowo",
  heatingLoops: "Ogrzewanie: pętle ogrzewania podłogowego",
  heatingRadiators: "Ogrzewanie: kaloryfery",
  multiroomZones: "Multiroom Audio: strefy",
  alarmType: "Alarm: typ systemu",
  alarmPirInside: "Alarm: czujniki PIR wewnętrzne",
  alarmPetImmune: "Alarm: czujniki PIR ignorujące zwierzęta do 10 kg",
  alarmPirOutside: "Alarm: czujniki PIR zewnętrzne",
  alarmSmoke: "Alarm: czujki dymu",
  alarmCarbonMonoxide: "Alarm: czujki czadu",
  alarmNaturalGas: "Alarm: czujki gazu ziemnego",
  alarmLpg: "Alarm: czujki gazu LPG",
  alarmWallControllers: "Alarm: ścienne kontrolery",
  alarmSirens: "Alarm: syreny",
  alarmRemotes: "Alarm: piloty bezprzewodowe",
  alarmPanicButtons: "Alarm: przyciski napadowe",
  alarmFloodSensors: "Alarm: czujki zalania",
  alarmReedSwitches: "Alarm: kontaktrony do obsługi",
  alarmSmartHomeIntegration: "Alarm: integracja ze Smart Home",
  cctvCameras: "CCTV: liczba kamer",
  cctvPtz: "CCTV: kamery obrotowe",
  cctvResolution: "CCTV: technologia",
  cctvRetention: "CCTV: długość zapisu danych",
  networkSockets: "Sieć: gniazdka sieciowe",
  networkAccessPoints: "Sieć: access pointy",
  gateMotors: "Brama/garaż: silniki do kontroli",
  intercomMountType: "Wideodomofon: rodzaj montażu",
  intercomAccessMethods: "Wideodomofon: sposoby kontroli"
};

const finalNotes: Partial<Record<SystemId, string>> = {
  cooling:
    "Chłodzenie: wycena zakłada sterowanie po magistrali Modbus RTU, co zostanie zweryfikowane na etapie projektowym.",
  ventilation:
    "Wentylacja: wycena zakłada sterowanie po magistrali Modbus RTU, co zostanie zweryfikowane na etapie projektowym.",
  smartLock:
    "Inteligentny zamek: realizujemy zamki bezprzewodowe wymagające ładowania. Drzwi muszą mieć zamek pozwalający na otwieranie, gdy od wewnątrz jest włożony klucz; potwierdzamy to na etapie projektowym."
};
const alarmContactorNote =
  "System alarmowy: w przypadku wariantu przewodowego wycena zakłada podłączenie kontaktronów wbudowanych w drzwi i okna. W wariancie bezprzewodowym wycena zakłada montaż bezprzewodowych kontaktronów.";

const transition: Transition = { duration: 0.34, ease: [0.22, 1, 0.36, 1] };

function splitList(value: string | undefined) {
  return value ? value.split(", ").filter(Boolean) : [];
}

function isDetailStep(stepId: WizardStepId): stepId is DetailId {
  return detailOrder.includes(stepId as DetailId);
}

function NumberField({
  label,
  hint,
  disabled = false,
  required = false,
  value,
  onChange
}: {
  label: string;
  hint?: string;
  disabled?: boolean;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className={`field-label ${disabled ? "field-label-disabled" : ""}`}>
      {label}
      <input
        type="number"
        min="0"
        step="1"
        inputMode="numeric"
        disabled={disabled}
        required={!disabled && required}
        className="field-input"
        placeholder="0"
        value={disabled ? "" : value}
        onChange={(event) => {
          if (!disabled) {
            onChange(event.target.value);
          }
        }}
      />
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

function SelectCard({
  active,
  children,
  onClick
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`choice-card choice-card-large ${active ? "choice-card-active" : ""}`}
      aria-pressed={active}
      onClick={onClick}
    >
      <Check className="size-5" strokeWidth={1.7} />
      <span>{children}</span>
    </button>
  );
}

function ToggleCard({
  active,
  children,
  onClick
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`choice-card ${active ? "choice-card-active" : ""}`}
      aria-pressed={active}
      onClick={onClick}
    >
      <Check className="size-5" strokeWidth={1.7} />
      <span>{children}</span>
    </button>
  );
}

export default function EstimateWizard() {
  const [step, setStep] = useState(0);
  const [systems, setSystems] = useState<SystemId[]>([]);
  const [details, setDetails] = useState<DetailValues>({});
  const [contact, setContact] = useState<ContactValues>({
    name: "",
    city: "",
    phone: "",
    email: "",
    estimateConsent: false
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [quoteResult, setQuoteResult] = useState<"success" | "error" | null>(
    null
  );

  const selectedLabels = useMemo(
    () =>
      systems.map(
        (id) => systemOptions.find((option) => option.id === id)?.label ?? id
      ),
    [systems]
  );

  const selectedDetailSteps = useMemo(
    () =>
      detailOrder.filter((id) => systems.includes(detailMeta[id].systemId)),
    [systems]
  );

  const wizardSteps = useMemo<WizardStepId[]>(() => {
    const steps: WizardStepId[] = ["systems", "wiring", "rooms"];
    let roomControlAdded = false;
    let relaysAdded = false;

    selectedDetailSteps.forEach((detailStep) => {
      steps.push(detailStep);
      if (detailStep === "blinds") {
        steps.push("relays");
        relaysAdded = true;
        steps.push("roomControl");
        roomControlAdded = true;
      }
    });

    if (!roomControlAdded) {
      steps.push("roomControl");
    }

    if (!relaysAdded) {
      steps.push("relays");
    }

    steps.push("contact");
    return steps;
  }, [selectedDetailSteps]);

  const activeDetailEntries = useMemo(() => {
    const activeFields = new Set(
      [
        ...baseDetailFields,
        ...systems.flatMap((systemId) => fieldsBySystem[systemId])
      ]
        .filter(
          (field) =>
            !(
              field === "lightingDali" &&
              details.wiringType === traditionalWiringType
            ) &&
            !(
              (field === "alarmNaturalGas" || field === "alarmLpg") &&
              details.alarmType === wirelessAlarmType
            )
        )
    );

    return Object.entries(details).filter(
      ([key, value]) => value !== "" && activeFields.has(key)
    );
  }, [details, systems]);

  const selectedNotes = useMemo(() => {
    const notes = systems
      .map((systemId) => finalNotes[systemId])
      .filter((note): note is string => Boolean(note));

    if (systems.includes("alarm")) {
      notes.push(alarmContactorNote);
    }

    return notes;
  }, [systems]);

  const totalSteps = wizardSteps.length;
  const finalStep = totalSteps - 1;
  const currentStepIndex = Math.min(step, finalStep);
  const currentStepId = wizardSteps[currentStepIndex] ?? "systems";
  const progress = ((currentStepIndex + 1) / totalSteps) * 100;
  const currentDetailId = isDetailStep(currentStepId) ? currentStepId : null;
  const isTraditionalWiring = details.wiringType === traditionalWiringType;
  const isWirelessAlarm = details.alarmType === wirelessAlarmType;
  const roomControlCountLabel =
    details.roomControlType === roomControlOptions[0]
      ? "Ilość klawiatur 4-10 przyciskowych"
      : details.roomControlType === roomControlOptions[1]
        ? "Ilość włączników tradycyjnych (dzwonkowych)"
        : "Ilość elementów sterujących";
  const finalContactComplete =
    contact.name.trim() !== "" &&
    contact.city.trim() !== "" &&
    contact.phone.trim() !== "" &&
    contact.email.trim() !== "" &&
    contact.estimateConsent;
  const showQuoteResult =
    currentStepId === "contact" && finalContactComplete && quoteResult !== null;
  const quoteSummaryDetails = activeDetailEntries.map(([key, value]) => ({
    label: fieldLabels[key] ?? key,
    value
  }));

  const pageCopy = currentDetailId
    ? detailMeta[currentDetailId]
    : currentStepId === "systems"
      ? {
          eyebrow: "Krok 1",
          title: "Jakie elementy chcesz wdrożyć?",
          copy: "Wybierz wszystkie obszary, które mają znaleźć się w systemie."
        }
      : currentStepId === "wiring"
        ? {
            eyebrow: "Założenia",
            title: "Doprecyzuj sposób wykonania instalacji",
            copy: "Ten krok porządkuje założenia techniczne przed pytaniami szczegółowymi."
          }
        : currentStepId === "rooms"
          ? {
              eyebrow: "Pomieszczenia",
              title: "Ile przestrzeni obejmie system?",
              copy: "Podaj liczbę pomieszczeń, korytarzy i łazienek, żeby wycena mogła uwzględnić skalę instalacji."
            }
          : currentStepId === "roomControl"
            ? {
                eyebrow: "Kontrola pomieszczeń",
                title: "W jaki sposób będzie kontrolowane pomieszczenie?",
                copy: "Wybierz główny sposób sterowania używany w pomieszczeniach."
              }
            : currentStepId === "relays"
              ? {
                  eyebrow: "Dodatkowe obwody",
                  title: "Pozostałe przekaźniki",
                  copy: "Podaj orientacyjną liczbę dodatkowych obwodów sterowanych przekaźnikowo."
                }
              : {
                  eyebrow: "Ostatni krok",
                  title: "Sprawdź wstępną wycenę",
                  copy: "Podaj dane kontaktowe. Wszystkie pola w tym kroku są wymagane."
                };

  const clearSubmitFeedback = () => {
    setQuoteResult(null);
    setStatus("idle");
  };

  const setDetail = (key: string, value: string) => {
    clearSubmitFeedback();
    setDetails((current) => ({ ...current, [key]: value }));
  };

  const selectWiringType = (value: string) => {
    clearSubmitFeedback();
    setDetails((current) => {
      const next: DetailValues = { ...current, wiringType: value };
      if (value === traditionalWiringType) {
        delete next.lightingDali;
      }
      return next;
    });
  };

  const selectRoomControlType = (value: string) => {
    clearSubmitFeedback();
    setDetails((current) => {
      if (current.roomControlType === value) {
        return current;
      }

      const next: DetailValues = { ...current, roomControlType: value };
      delete next.roomControlCount;
      return next;
    });
  };

  const selectAlarmType = (value: string) => {
    clearSubmitFeedback();
    setDetails((current) => {
      const next: DetailValues = { ...current, alarmType: value };
      if (value === wirelessAlarmType) {
        delete next.alarmNaturalGas;
        delete next.alarmLpg;
      }
      return next;
    });
  };

  const setContactField = (
    key: keyof ContactValues,
    value: string | boolean
  ) => {
    clearSubmitFeedback();
    setContact((current) => ({ ...current, [key]: value }));
  };

  const toggleListDetail = (key: string, value: string) => {
    clearSubmitFeedback();
    setDetails((current) => {
      const values = splitList(current[key]);
      const next = values.includes(value)
        ? values.filter((item) => item !== value)
        : [...values, value];

      return { ...current, [key]: next.join(", ") };
    });
  };

  const toggleBooleanDetail = (key: string) => {
    clearSubmitFeedback();
    setDetails((current) => ({
      ...current,
      [key]: current[key] === "Tak" ? "" : "Tak"
    }));
  };

  const clearSystemDetails = (systemId: SystemId) => {
    const fields = fieldsBySystem[systemId];
    if (fields.length === 0) return;

    setDetails((current) => {
      const next = { ...current };
      fields.forEach((field) => delete next[field]);
      return next;
    });
  };

  const toggleSystem = (systemId: SystemId) => {
    clearSubmitFeedback();
    setSystems((current) => {
      if (current.includes(systemId)) {
        clearSystemDetails(systemId);
        return current.filter((item) => item !== systemId);
      }

      return [...current, systemId];
    });
  };

  const canContinue = () => {
    if (currentStepId === "systems") return systems.length > 0;
    if (currentStepId === "wiring") return Boolean(details.wiringType);
    if (currentStepId === "rooms") {
      return Boolean(
        details.roomCount && details.corridorCount && details.bathroomCount
      );
    }
    if (currentStepId === "roomControl") {
      return Boolean(details.roomControlType && details.roomControlCount);
    }
    if (currentDetailId === "alarm") return Boolean(details.alarmType);
    if (currentDetailId === "cctv") {
      return Boolean(details.cctvResolution && details.cctvRetention);
    }
    if (currentDetailId === "intercom") return Boolean(details.intercomMountType);
    return true;
  };

  const goNext = () => {
    clearSubmitFeedback();
    setStep((current) => Math.min(current + 1, finalStep));
  };

  const goBack = () => {
    clearSubmitFeedback();
    setStep((current) => Math.max(current - 1, 0));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currentStepId !== "contact") return;
    if (!event.currentTarget.reportValidity()) return;
    if (!finalContactComplete) return;

    const payload = new FormData(event.currentTarget);
    payload.set("systems", selectedLabels.join(", "));
    payload.set("estimatedPrice", temporaryQuote);

    setQuoteResult(null);
    setStatus("sending");

    try {
      const response = await fetch(estimateEndpoint, {
        method: "POST",
        body: payload
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || result?.ok === false) {
        throw new Error("Estimate submission failed");
      }

      setStatus("success");
      setQuoteResult("success");
    } catch {
      setStatus("error");
      setQuoteResult("error");
    }
  };

  const renderNumberField = (
    key: string,
    label: string,
    hint?: string,
    disabled = false
  ) => (
    <NumberField
      key={key}
      label={label}
      hint={hint}
      disabled={disabled}
      required={requiredNumberFields.includes(key)}
      value={details[key] ?? ""}
      onChange={(value) => setDetail(key, value)}
    />
  );

  const renderDetailStep = () => {
    switch (currentDetailId) {
      case "lighting":
        return (
          <div className="grid gap-5">
            <div className="grid gap-3">
              {!isTraditionalWiring && (
                <div className="wizard-note">
                  <Info className="size-5" />
                  <p>
                    DALI w wycenie obejmuje wysterowanie opraw przez odpowiednią
                    bramkę. Wycena nie obejmuje samych opraw oświetleniowych.
                  </p>
                </div>
              )}
              <div className="wizard-note">
                <Info className="size-5" />
                <p>
                  Wycena nie obejmuje pasków LED, zasilaczy ani sterowników LED,
                  ponieważ ich koszt zależy od długości i mocy pasków. Możemy
                  dobrać paski, zasilacze i sterowniki po doprecyzowaniu
                  instalacji.
                </p>
              </div>
            </div>

            <div className="detail-grid">
              {renderNumberField("lightingOnOff", "Ilość obwodów on/off")}
              {renderNumberField(
                "lightingPhaseDimming",
                "Ilość obwodów ściemniania fazowego"
              )}
              {!isTraditionalWiring &&
                renderNumberField("lightingDali", "Ilość opraw DALI")}
              {renderNumberField(
                "lightingLedStrips",
                "Ilość obwodów pasków LED"
              )}
            </div>
          </div>
        );

      case "blinds":
        return (
          <div className="grid gap-5">
            <div className="wizard-note">
              <Info className="size-5" />
              <p>
                Inne typy silników, na przykład radiowe Somfy, wymagają
                indywidualnej weryfikacji kompatybilności.
              </p>
            </div>
            <div className="detail-grid">
              {renderNumberField(
                "blindPhaseMotors",
                "Ilość silników sterowanych fazowo"
              )}
            </div>
          </div>
        );

      case "heating":
        return (
          <div className="detail-grid">
            {renderNumberField(
              "heatingFloorRooms",
              "Ilość ogrzewanych podłogowo pomieszczeń"
            )}
            {renderNumberField(
              "heatingLoops",
              "Ilość pętli ogrzewania podłogowego"
            )}
            {renderNumberField(
              "heatingRadiators",
              "Ilość kaloryferów",
              "Wypełnij, jeżeli w instalacji mają zostać objęte sterowaniem grzejniki."
            )}
          </div>
        );

      case "multiroom":
        return (
          <div className="grid gap-5">
            <div className="wizard-note">
              <Info className="size-5" />
              <p>Wycena multiroom audio jest oparta o nagłośnienie marki Sonos.</p>
            </div>
            <div className="detail-grid">
              {renderNumberField("multiroomZones", "Ilość stref audio")}
            </div>
          </div>
        );

      case "alarm":
        return (
          <div className="grid gap-6">
            <div className="wizard-note">
              <Info className="size-5" />
              <p>Wycena systemu alarmowego obejmuje rozwiązania marki Satel.</p>
            </div>

            <div>
              <p className="field-group-title">Typ systemu alarmowego</p>
              <div className="wizard-grid wizard-grid-compact mt-3">
                {alarmTypeOptions.map((option) => (
                  <SelectCard
                    key={option}
                    active={details.alarmType === option}
                    onClick={() => selectAlarmType(option)}
                  >
                    {option}
                  </SelectCard>
                ))}
              </div>
            </div>

            <div className="detail-grid">
              {renderNumberField("alarmPirInside", "Ilość czujników PIR wew.")}
              {renderNumberField("alarmPirOutside", "Ilość czujników PIR zew.")}
              {renderNumberField("alarmSmoke", "Ilość czujek dymu")}
              {renderNumberField("alarmCarbonMonoxide", "Ilość czujek czadu")}
              {renderNumberField(
                "alarmNaturalGas",
                "Ilość czujek gazu ziemnego",
                isWirelessAlarm
                  ? "Niedostępne dla bezprzewodowego systemu alarmowego."
                  : undefined,
                isWirelessAlarm
              )}
              {renderNumberField(
                "alarmLpg",
                "Ilość czujek gazu LPG",
                isWirelessAlarm
                  ? "Niedostępne dla bezprzewodowego systemu alarmowego."
                  : undefined,
                isWirelessAlarm
              )}
              {renderNumberField("alarmWallControllers", "Ilość ściennych kontrolerów")}
              {renderNumberField("alarmSirens", "Ilość syren")}
              {renderNumberField("alarmRemotes", "Ilość pilotów bezprzewodowych")}
              {renderNumberField("alarmPanicButtons", "Ilość przycisków napadowych")}
              {renderNumberField("alarmFloodSensors", "Ilość czujek zalania")}
              {renderNumberField(
                "alarmReedSwitches",
                "Ilość kontaktronów do obsługi"
              )}
            </div>

            <div className="wizard-grid wizard-grid-compact">
              <ToggleCard
                active={details.alarmPetImmune === "Tak"}
                onClick={() => toggleBooleanDetail("alarmPetImmune")}
              >
                Czujniki PIR wew. ignorujące zwierzęta do 10 kg
              </ToggleCard>
              <ToggleCard
                active={details.alarmSmartHomeIntegration === "Tak"}
                onClick={() => toggleBooleanDetail("alarmSmartHomeIntegration")}
              >
                System alarmowy ma być zintegrowany ze Smart Home
              </ToggleCard>
            </div>
          </div>
        );

      case "cctv":
        return (
          <div className="grid gap-6">
            <div className="wizard-note">
              <Info className="size-5" />
              <p>
                Wycena monitoringu CCTV opiera się o rozwiązania Ubiquiti
                UniFi.
              </p>
            </div>

            <div className="detail-grid">
              {renderNumberField("cctvCameras", "Ilość kamer")}
            </div>

            <div className="wizard-grid wizard-grid-compact">
              <ToggleCard
                active={details.cctvPtz === "Tak"}
                onClick={() => toggleBooleanDetail("cctvPtz")}
              >
                Kamery obrotowe / ruchome
              </ToggleCard>
            </div>

            <div>
              <p className="field-group-title">Technologia</p>
              <div className="wizard-grid wizard-grid-compact mt-3">
                {["2K", "4K"].map((option) => (
                  <SelectCard
                    key={option}
                    active={details.cctvResolution === option}
                    onClick={() => setDetail("cctvResolution", option)}
                  >
                    {option}
                  </SelectCard>
                ))}
              </div>
            </div>

            <div>
              <p className="field-group-title">Długość zapisu danych na dysku</p>
              <div className="wizard-grid mt-3">
                {["7 dni", "14 dni", "30 dni"].map((option) => (
                  <SelectCard
                    key={option}
                    active={details.cctvRetention === option}
                    onClick={() => setDetail("cctvRetention", option)}
                  >
                    {option}
                  </SelectCard>
                ))}
              </div>
            </div>
          </div>
        );

      case "network":
        return (
          <div className="grid gap-5">
            <div className="detail-grid">
              {renderNumberField(
                "networkSockets",
                "Ilość gniazdek sieciowych"
              )}
              {renderNumberField(
                "networkAccessPoints",
                "Ilość potrzebnych access pointów"
              )}
            </div>

            <div className="wizard-note">
              <Info className="size-5" />
              <p>
                Access point to punkt dostępowy Wi-Fi, czyli urządzenie
                rozprowadzające stabilną sieć bezprzewodową w domu lub
                mieszkaniu. W ramach wyceny proponowany jest router Ubiquiti,
                pozwalający podłączyć internet od dostawcy przez router
                operatora, np. Orange, skrętką CAT6 lub światłowodem w
                przypadku ONT.
              </p>
            </div>
          </div>
        );

      case "gate":
        return (
          <div className="grid gap-5">
            <div className="wizard-note">
              <Info className="size-5" />
              <p>
                Wycena zakłada kontrolę przez przekaźniki. Większość napędów
                bram pozwala wywołać otwieranie i zamykanie przez zwarcie
                odpowiednich wejść na płycie sterownika bramy; taki typ kontroli
                jest uwzględniony w tej wycenie.
              </p>
            </div>
            <div className="detail-grid">
              {renderNumberField("gateMotors", "Ilość silników do kontroli")}
            </div>
          </div>
        );

      case "intercom":
        return (
          <div className="grid gap-6">
            <div>
              <p className="field-group-title">Rodzaj montażu</p>
              <div className="wizard-grid wizard-grid-compact mt-3">
                {["Natynkowy", "Podtynkowy"].map((option) => (
                  <SelectCard
                    key={option}
                    active={details.intercomMountType === option}
                    onClick={() => setDetail("intercomMountType", option)}
                  >
                    {option}
                  </SelectCard>
                ))}
              </div>
            </div>

            <div>
              <p className="field-group-title">Sposoby kontroli</p>
              <div className="wizard-grid mt-3">
                {[
                  "Klawiatura",
                  "Czytnik pastylek / kart",
                  "Czytnik linii papilarnych"
                ].map((option) => (
                  <ToggleCard
                    key={option}
                    active={splitList(details.intercomAccessMethods).includes(option)}
                    onClick={() => toggleListDetail("intercomAccessMethods", option)}
                  >
                    {option}
                  </ToggleCard>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <form
      className="wizard-shell"
      action={estimateEndpoint}
      method="post"
      onSubmit={handleSubmit}
      onChange={() => {
        if (status !== "idle" || quoteResult) {
          clearSubmitFeedback();
        }
      }}
    >
      <input type="hidden" name="systems" value={selectedLabels.join(", ")} />
      <input type="hidden" name="wiringType" value={details.wiringType ?? ""} />
      <input type="hidden" name="estimatedPrice" value={temporaryQuote} />
      {activeDetailEntries.map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="wizard-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow">{pageCopy.eyebrow}</p>
          <h1 className="wizard-title">{pageCopy.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/[0.68]">
            {pageCopy.copy}
          </p>
        </div>
        <span className="hidden rounded-full border border-white/10 px-4 py-2 text-sm text-white/60 sm:inline-flex">
          {currentStepIndex + 1}/{totalSteps}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${step}-${currentDetailId ?? "base"}`}
          initial={{ opacity: 0, x: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, x: -24, filter: "blur(8px)" }}
          transition={transition}
        >
          {currentStepId === "systems" && (
            <div className="wizard-grid">
              {systemOptions.map((option) => {
                const Icon = option.icon;
                const active = systems.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`choice-card ${active ? "choice-card-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => toggleSystem(option.id)}
                  >
                    <Icon className="size-5" strokeWidth={1.7} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {currentStepId === "wiring" && (
            <div className="grid gap-6">
              <div className="wizard-note">
                <Info className="size-5" />
                <p>
                  Formularz jest dopasowany do większości typowych instalacji.
                  Bardziej zaawansowane wymagania funkcjonalne są możliwe do
                  realizacji, ale wymagają indywidualnego podejścia i
                  weryfikacji projektowej.
                </p>
              </div>

              <div>
                <p className="field-group-title">Rodzaj okablowania</p>
                <div className="wizard-grid wizard-grid-compact mt-3">
                  {wiringOptions.map((option) => (
                    <SelectCard
                      key={option}
                      active={details.wiringType === option}
                      onClick={() => selectWiringType(option)}
                    >
                      {option}
                    </SelectCard>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStepId === "rooms" && (
            <div className="detail-grid">
              {renderNumberField(
                "roomCount",
                "Ilość pomieszczeń (bez korytarzy)"
              )}
              {renderNumberField("corridorCount", "Ilość korytarzy")}
              {renderNumberField("bathroomCount", "Ilość łazienek")}
            </div>
          )}

          {currentStepId === "roomControl" && (
            <div className="grid gap-6">
              <div className="wizard-note">
                <Info className="size-5" />
                <p>
                  Klawiatury są droższym rozwiązaniem, ale ograniczają ilość
                  okablowania i mają wbudowane czujniki temperatury, a w razie
                  potrzeby, na przykład w łazienkach, również wilgotności. Przy
                  włącznikach dzwonkowych oraz wybranym ogrzewaniu lub
                  chłodzeniu wycena uwzględni osobne czujniki temperatury
                  chowane w puszkach elektrycznych dla każdego pomieszczenia.
                </p>
              </div>

              <div className="wizard-grid wizard-grid-compact">
                {roomControlOptions.map((option) => (
                  <SelectCard
                    key={option}
                    active={details.roomControlType === option}
                    onClick={() => selectRoomControlType(option)}
                  >
                    {option}
                  </SelectCard>
                ))}
              </div>

              {details.roomControlType && (
                <div className="detail-grid">
                  {renderNumberField("roomControlCount", roomControlCountLabel)}
                </div>
              )}
            </div>
          )}

          {currentStepId === "relays" && (
            <div className="grid gap-5">
              <div className="wizard-note">
                <Info className="size-5" />
                <p>
                  Wpisz tutaj wyłącznie dodatkowe obwody sterowane
                  przekaźnikowo, takie jak sterowane gniazdka elektryczne,
                  obwody nawadniania, wentylatory, ogrzewanie luster albo
                  ogrzewanie rynien. Nie wpisuj w tym miejscu obwodów ogrzewania
                  podłogowego, ponieważ ogrzewanie budynku jest wyceniane w
                  osobnej sekcji.
                </p>
              </div>

              <div className="detail-grid">
                {renderNumberField(
                  "additionalRelayCount",
                  "Ilość pozostałych przekaźników"
                )}
              </div>
            </div>
          )}

          {currentDetailId && renderDetailStep()}

          {currentStepId === "contact" && (
            <div className="grid gap-6">
              {selectedNotes.length > 0 && (
                <div className="grid gap-3">
                  {selectedNotes.map((note) => (
                    <div key={note} className="wizard-note">
                      <Info className="size-5" />
                      <p>{note}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field-label">
                  Imię
                  <input
                    required
                    name="name"
                    type="text"
                    className="field-input"
                    value={contact.name}
                    onChange={(event) =>
                      setContactField("name", event.target.value)
                    }
                  />
                </label>
                <label className="field-label">
                  Miejscowość
                  <span className="relative">
                    <MapPin className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-cyanGlow" />
                    <input
                      required
                      name="city"
                      type="text"
                      className="field-input field-input-with-icon"
                      value={contact.city}
                      onChange={(event) =>
                        setContactField("city", event.target.value)
                      }
                    />
                  </span>
                </label>
                <label className="field-label">
                  Telefon
                  <span className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-cyanGlow" />
                    <input
                      required
                      name="phone"
                      type="tel"
                      className="field-input field-input-with-icon"
                      value={contact.phone}
                      onChange={(event) =>
                        setContactField("phone", event.target.value)
                      }
                    />
                  </span>
                </label>
                <label className="field-label">
                  Adres email
                  <span className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-cyanGlow" />
                    <input
                      required
                      name="email"
                      type="email"
                      className="field-input field-input-with-icon"
                      value={contact.email}
                      onChange={(event) =>
                        setContactField("email", event.target.value)
                      }
                    />
                  </span>
                </label>
              </div>

              <label className="consent-box">
                <input
                  required
                  name="estimateConsent"
                  type="checkbox"
                  value="Tak"
                  checked={contact.estimateConsent}
                  onChange={(event) =>
                    setContactField("estimateConsent", event.target.checked)
                  }
                />
                <span>
                  Wyrażam zgodę na przesłanie informacji do Living Smart w celu
                  analizy automatycznej wyceny przedstawionej w formularzu oraz
                  jej doprecyzowania zgodnie z moimi preferencjami. Przyjmuję do
                  wiadomości, że podsumowanie wypełnionego formularza zostanie
                  przesłane również na podany przeze mnie adres e-mail.
                </span>
              </label>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row">
        <button
          type="button"
          className="ghost-button"
          onClick={goBack}
          disabled={step === 0 || status === "sending"}
        >
          <ArrowLeft className="size-5" />
          Wstecz
        </button>

        {currentStepIndex < finalStep ? (
          <button
            type="button"
            className="premium-button premium-button-lg"
            disabled={!canContinue()}
            onClick={goNext}
          >
            Dalej
            <ArrowRight className="size-5" />
          </button>
        ) : (
          <button
            type="submit"
            className="premium-button premium-button-lg"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sprawdzanie..." : "Sprawdź wycenę"}
            <Send className="size-5" />
          </button>
        )}
      </div>

      {showQuoteResult && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          className="quote-card mt-7"
          role="status"
        >
          {quoteResult === "success" ? (
            <div className="quote-status quote-status-success">
              <Check className="size-5" />
              <span>
                Formularz został wysłany. Kopia podsumowania została przesłana
                na podany adres e-mail.
              </span>
            </div>
          ) : (
            <div className="quote-status quote-status-error" role="alert">
              <Info className="size-5" />
              <span>
                Nie udało się wysłać formularza. Skontaktuj się bezpośrednio:
                info@living-smart.pl lub 502 699 604.
              </span>
            </div>
          )}

          <p className="eyebrow">Wstępna kwota</p>
          <strong>{temporaryQuote}</strong>
          <p>
            23% VAT lub 8% VAT gdy prace dotyczą budynków lub lokali
            mieszkalnych objętych społecznym programem mieszkaniowym, takich jak
            domy do 300 m² i mieszkania do 150 m².
          </p>

          <div className="quote-summary">
            <div>
              <span>Wycena obejmuje:</span>
              <ul>
                {selectedLabels.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
            </div>
            <div>
              <span>Rodzaj okablowania:</span>
              <p>{details.wiringType}</p>
            </div>
            {quoteSummaryDetails.length > 0 && (
              <div>
                <span>Uwzględnione parametry:</span>
                <ul>
                  {quoteSummaryDetails.map(({ label, value }) => (
                    <li key={label}>
                      {label}: {value}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </form>
  );
}
