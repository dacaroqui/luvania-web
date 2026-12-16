"use client";

import { catalog } from "@/data/catalog";
import caidaLanding from "@/data/landings/caida-del-cabello";
import { needById } from "@/data/taxonomy";
import type { ExtraNeed, InterestLanding, LandingQuestion } from "@/data/landings/types";
import { needPages } from "@/lib/hubs";
import { createMockAgenda, type AgendaSlot } from "@/lib/agenda/provider";
import { defaultContactCountry, parseContactPhone } from "@/lib/contact-phone";
import { agendaLink } from "@/lib/whatsapp";
import { submitCrmLead, type CrmAnswer } from "@/lib/crm-lead";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CountryCode } from "libphonenumber-js";
import { InterestComparisonFrame } from "./interest-comparison-frame";
import { InterestAreaPhoto, hasInterestAreaPhotos } from "./interest-area-photo";
import { InterestAreaArt } from "./interest-area-art";
import { AppointmentCalendar } from "./appointment-calendar";
import { useBoalahAvailability } from "./use-boalah-availability";
import { BookingReward } from "./booking-reward";
import { ContactPhoneField } from "./contact-phone-field";
import { bogotaDay, nextTwoBogotaDays, preferredHours, upcomingBranchDays } from "@/lib/agenda/branch-hours";
import { site } from "@/data/site";
import { appointmentPrices } from "@/data/landings/appointment-prices";
import { flags } from "@/lib/flags";
import type { AgendaSede } from "@/data/types";
import { CloseButton } from "../close-button";
import { CapillaryZoneArt, capillaryProfiles, type CapillaryProfile } from "./capillary-choice-art";

type Answer = { opciones: string[]; texto: string };
type Modality = "presencial" | "virtual";
type Sede = AgendaSede;

const empty = (): Answer => ({ opciones: [], texto: "" });

const ANTES: LandingQuestion = {
  id: "antes",
  prompt: "¿Has probado algo antes?",
  choices: [
    { id: "primera", label: "No, sería mi primera vez" },
    { id: "cabina", label: "Sí, tratamientos en cabina" },
    { id: "productos", label: "Sí, productos o suplementos" },
  ],
};

const CAPILLARY_BEFORE: LandingQuestion = {
  ...ANTES,
  choices: [...ANTES.choices, { id: "todo-antes", label: "Todo lo anterior" }],
};

const ZONA: LandingQuestion = {
  id: "zona-general",
  prompt: "¿En qué zona deseas enfocarte?",
  choices: [
    { id: "rostro", label: "Rostro" },
    { id: "cuerpo", label: "Cuerpo" },
    { id: "cabello", label: "Cabello" },
    { id: "no-se", label: "No lo sé" },
  ],
};

const valuationZones: Partial<Record<string, string>> = {
  rostro: "Rostro",
  cuello: "Rostro",
  capilar: "Cabello",
  abdomen: "Cuerpo",
  piernas: "Cuerpo",
  brazos: "Cuerpo",
  gluteos: "Cuerpo",
  intima: "Cuerpo",
  manos: "Cuerpo",
  corporal: "Cuerpo",
};

const STEPS = [
  { title: "¿Qué quieres mejorar?", photo: "/stock/hero.webp" },
  { title: "Tu experiencia", photo: "/stock/faciales.webp" },
  { title: "¿Cómo prefieres tu valoración?", photo: "/stock/experiencia.webp" },
  { title: "¿Cómo te contactamos?", photo: "/stock/wellness.webp" },
];

const capillaryModalityPhotos = {
  presencial: { src: "/images/valoracion-presencial.webp", description: "Visita una sede para la prevaloración." },
  virtual: { src: "/images/prevaloracion-capilar-virtual.webp", description: "Conversa con el equipo por videollamada." },
};

const modalities = [
  { id: "presencial", title: "Presencial", description: "En una sede", icon: "M4 20V7l8-4 8 4v13M3 20h18M10 20v-5h4v5M8 10h1m6 0h1" },
  { id: "virtual", title: "Virtual", description: "Por videollamada", icon: "M4 7h11v10H4zM15 10l5-3v10l-5-3" },
] as const;

export function ValuationWizard({
  preview,
  needId,
  path,
  questions,
  interest,
  extras,
  sedes,
  frame = "page",
  capillaryProfile = "neutral",
  origin = null,
  promo,
  initialSede = null,
  deliverWhatsapp = false,
  onClose,
  interestPicker,
}: {
  preview: boolean;
  needId: string;
  path: string;
  questions: LandingQuestion[];
  interest?: InterestLanding;
  extras: ExtraNeed[];
  sedes: Sede[];
  frame?: "page" | "dialog";
  capillaryProfile?: CapillaryProfile;
  origin?: { id: string; name: string } | null;
  promo?: string;
  initialSede?: string | null;
  deliverWhatsapp?: boolean;
  onClose?: () => void;
  interestPicker?: { options: { slug: string; label: string; image: string }[]; select: (slug: string) => void };
}) {
  const [campaignInterest, setCampaignInterest] = useState("");
  const agenda = useMemo(() => createMockAgenda(preview), [preview]);
  const isCapillaryDialog = frame === "dialog" && path.replace(/\/$/, "") === `/lp/${caidaLanding.slug}`;
  const isGuidedFlow = (isCapillaryDialog && needId === caidaLanding.needId) || Boolean(interest);
  const provided = questions.length ? questions : caidaLanding.questions;
  const bank = [...provided];
  for (const question of interest ? [] : caidaLanding.questions) {
    if (!bank.some((item) => item.id === question.id)) bank.push(question);
  }
  const byId = (id: string) => bank.find((item) => item.id === id);
  const guidedQuestions = [[byId("zona"), byId("desde-cuando")], [CAPILLARY_BEFORE, byId("cuando")]]
    .flatMap((group, step) => group.flatMap((question) => question && question.choices.length > 1 ? [{ step, question }] : []));
  const scrollArea = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(() => isGuidedFlow ? guidedQuestions[0]?.step ?? 2 : 0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const profile = capillaryProfile;
  const heading = useRef<HTMLHeadingElement>(null);
  const [appointmentDetails, setAppointmentDetails] = useState(false);
  const [agendaRevision, setAgendaRevision] = useState(0);
  const [bookingView, setBookingView] = useState<"sede" | "fecha" | "hora">("sede");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [patient, setPatient] = useState({ nombre: "", celular: "", email: "" });
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>(defaultContactCountry);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const primaryNeed = needPages.find((need) => need.slug === needId) ?? needById(needId);
  const [answers, setAnswers] = useState<Record<string, Answer>>(() => {
    const zone = catalog.find((item) => item.slug === origin?.id)?.zones[0];
    const initialZone = zone ? valuationZones[zone] : undefined;
    return initialZone ? { [ZONA.id]: { opciones: [initialZone], texto: "" } } : {};
  });
  const [picked, setPicked] = useState<string[]>(() => primaryNeed ? [needId] : []);
  const [otra, setOtra] = useState("");
  const [modality, setModality] = useState<Modality | null>(null);
  const [sede, setSede] = useState<string | null>(initialSede);
  const [slots, setSlots] = useState<AgendaSlot[]>([]);
  const [day, setDay] = useState<string | null>(null);
  const [preferredTime, setPreferredTime] = useState<string | null>(null);
  const [slot, setSlot] = useState<AgendaSlot | null>(null);
  const [meetState, setMeetState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [meetSlots, setMeetSlots] = useState<AgendaSlot[]>([]);
  const [meetUrl, setMeetUrl] = useState("");
  const [meetPending, setMeetPending] = useState(false);
  const meetRequest = useRef<{ start: string; id: string } | null>(null);
  const bookingInFlight = useRef(false);
  const [reservationId, setReservationId] = useState<string | null>(null);
  const [phase, setPhase] = useState<"form" | "recibida">("form");
  const [note, setNote] = useState("");
  const [whatsappFallback, setWhatsappFallback] = useState("");
  const [pending, setPending] = useState(false);
  const [utm, setUtm] = useState({ source: null as string | null, campaign: null as string | null });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUtm({ source: params.get("utm_source"), campaign: params.get("utm_campaign") });
  }, []);

  const shouldLoadMeet = step === 2 && (!isGuidedFlow || (appointmentDetails && modality === "virtual"));

  useEffect(() => {
    if (!shouldLoadMeet) return;
    const controller = new AbortController();
    setMeetState("loading");
    void fetch("/api/agenda/meet", { signal: controller.signal }).then(async (response) => {
      if (!response.ok) throw new Error("agenda");
      const data = await response.json() as { enabled: boolean; slots: AgendaSlot[] };
      if (controller.signal.aborted) return;
      setMeetState(data.enabled ? "ready" : "unavailable");
      setMeetSlots(data.enabled ? data.slots : []);
    }).catch(() => {
      if (controller.signal.aborted) return;
      setMeetState("unavailable");
      setMeetSlots([]);
    });
    return () => controller.abort();
  }, [shouldLoadMeet]);

  useEffect(() => {
    if (step !== 2 || !modality) return;
    let live = true;
    function showSlots(next: AgendaSlot[]) {
      if (!live) return;
      setSlots(next);
      setDay((current) => next.some((item) => item.day === current) ? current : isGuidedFlow ? null : next[0]?.day ?? null);
      setSlot((current) => next.find((item) => item.id === current?.id) ?? null);
    }
    if (modality === "virtual") showSlots(meetSlots);
    else if (!isGuidedFlow) void agenda.getSlots({ modality, sede, days: 5 }).then(showSlots);
    return () => { live = false; };
  }, [agenda, isGuidedFlow, meetSlots, modality, sede, step]);

  const answerOf = (id: string): Answer => {
    const question = byId(id);
    if (question?.choices.length === 1) return { opciones: [question.choices[0].label], texto: "" };
    return answers[id] ?? empty();
  };
  const chooseOne = (question: LandingQuestion, label: string) => {
    setAnswers({ ...answers, [question.id]: { ...answerOf(question.id), opciones: [label] } });
    setErrors((current) => ({ ...current, [question.id]: "" }));
  };
  const toggleMany = (question: LandingQuestion, label: string) => {
    const current = answerOf(question.id);
    const selectAll = interest && question.id === "zona" ? question.choices.find((choice) => choice.label.startsWith("Todas "))?.label : undefined;
    const opciones = current.opciones.includes(label)
      ? current.opciones.filter((item) => item !== label)
      : label === selectAll ? [label]
      : [...current.opciones.filter((item) => item !== selectAll), label];
    setAnswers({ ...answers, [question.id]: { ...current, opciones } });
    setErrors((currentErrors) => ({ ...currentErrors, [question.id]: "" }));
  };

  const availableModalities = modalities.filter(({ id }) =>
    id === "presencial" || isGuidedFlow || modality === "virtual" || (meetState === "ready" && meetSlots.length > 0),
  );
  const needsSede = modality === "presencial";
  const wantsSlot = modality !== null;
  const branch = needsSede ? sedes.find((item) => item.slug === sede) : undefined;
  const bookingNow = new Date();
  const agendaSede = isGuidedFlow && deliverWhatsapp && bookingView !== "sede" ? branch?.slug : undefined;
  const realDates = useBoalahAvailability(agendaSede, undefined, agendaRevision);
  const directBooking = realDates.status === "ready";
  const realTimes = useBoalahAvailability(directBooking && day ? agendaSede : undefined, day ?? undefined, agendaRevision);
  const branchDays = directBooking ? realDates.values
    : branch && isGuidedFlow ? upcomingBranchDays(branch.hours, true, bookingNow) : [];
  const branchTimes = directBooking ? realTimes.values : branch && day ? preferredHours(branch.hours, day, bookingNow) : [];
  const bookingState = bookingView === "hora" && directBooking ? realTimes.status : realDates.status;
  const offerDays = isGuidedFlow && modality === "presencial" && branch
    ? nextTwoBogotaDays(bookingNow).filter((date) =>
      branchDays.includes(date) && (directBooking || preferredHours(branch.hours, date, bookingNow).length > 0))
    : [];
  const bookingOffer = day && offerDays.includes(day)
    ? flags.publicPrices ? "20 % de descuento + Glow facial de regalo" : "Glow facial de regalo"
    : null;
  const thanksPath = bookingOffer ? "/lp/gracias?regalo=1" : "/lp/gracias";
  const programPrice = flags.publicPrices ? appointmentPrices[path.replace(/\/$/, "")] : undefined;
  const appointmentPreference = isGuidedFlow && branch && day
    ? { fecha: day, ...(preferredTime ? { hora: preferredTime } : {}) } : null;
  const selectedAreas = answerOf("zona").opciones;
  const privateInterest = interest?.slug === "rejuvenecimiento-intimo" || interest?.slug === "detoxificacion";
  const sharedAreas = interest && !privateInterest ? selectedAreas : [];
  const hairDetail = picked.includes("caida-cabello") || answerOf("zona-general").opciones.includes("Cabello");
  const days = [...new Set(slots.map((item) => item.day))];
  const guidedHair = needId === "caida-cabello" && picked.includes(needId);
  const cards = needPages.filter((need) => need.slug === needId || extras.some((item) => item.id === need.slug));
  if (primaryNeed && !cards.some((need) => need.slug === needId)) {
    cards.unshift({ slug: needId, name: primaryNeed.name, text: "" });
  }

  function validate(index: number, internationalPhone?: string) {
    const next: Record<string, string> = {};
    if (index === 0) {
      if (interest && !selectedAreas.length) next.zona = "Elige al menos un área.";
      if (!interest && !origin && picked.length === 0 && !otra.trim()) next.mejorar = "Elige al menos una necesidad.";
      if (picked.includes("otra") && !otra.trim()) next.otra = "Cuéntanos esa otra necesidad.";
      if (!interest && !guidedHair && !answerOf("zona-general").opciones.length) next[ZONA.id] = "Elige una zona.";
      if (hairDetail && byId("zona") && !answerOf("zona").opciones.length) next.zona = "Elige la zona del cuero.";
      if (!answerOf("desde-cuando").opciones.length) next["desde-cuando"] = "Elige hace cuánto lo notas.";
    }
    if (index === 1) {
      if (!answerOf("antes").opciones.length) next.antes = "Elige una opción.";
      if (!answerOf("cuando").opciones.length) next.cuando = "Elige un momento.";
    }
    if (index === 2) {
      if (!modality) next.modalidad = "Elige cómo quieres la valoración.";
      if (modality === "virtual" && (meetState !== "ready" || !slot)) next.horario = "Elige un horario disponible para continuar.";
      if (needsSede && !branch) next.sede = "Elige una sede.";
      if (isGuidedFlow && branch && (!day || !branchDays.includes(day))) next.horario = "Selecciona una fecha.";
      else if (isGuidedFlow && (directBooking || branchTimes.length > 0) && !branchTimes.includes(preferredTime ?? "")) next.horario = "Selecciona una hora.";
      if (modality === "virtual" && meetState === "unavailable") next.horario = "Puedes llamar a Luvania o elegir la valoración presencial.";
    }
    if (index === 3) {
      if (patient.nombre.trim().length < 2) next.nombre = "Escribe tu nombre.";
      if (!internationalPhone) next.celular = "Escribe un celular válido con el indicativo de tu país.";
      if ((modality === "virtual" || directBooking) && patient.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patient.email.trim())) next.email = "Revisa el correo o déjalo vacío.";
      if (!consent) next.consentimiento = "Hace falta la autorización para contactarte.";
    }
    setErrors(next);
    const hasErrors = Object.keys(next).length > 0;
    if (hasErrors) {
      requestAnimationFrame(() => scrollArea.current?.querySelector(".vx-error")?.scrollIntoView({ block: "nearest" }));
    }
    return !hasErrors;
  }

  function go(nextStep: number, nextQuestion = 0) {
    if (scrollArea.current) scrollArea.current.scrollTop = 0;
    setAppointmentDetails(false);
    setStep(nextStep);
    setQuestionIndex(nextQuestion);
    setNote("");
    setErrors({});
    if (isGuidedFlow) focusHeading();
  }

  function pack(question: LandingQuestion, value: Answer | undefined): CrmAnswer {
    const current = value ?? empty();
    return { id: question.id, pregunta: question.prompt, opciones: current.opciones, texto: current.texto.trim() };
  }

  async function finishMeet(selected: AgendaSlot, phone: string) {
    if (bookingInFlight.current) return;
    bookingInFlight.current = true;
    setPending(true);
    setNote("");
    const previous = meetRequest.current;
    const id = previous?.start === selected.start ? previous.id : crypto.randomUUID();
    meetRequest.current = { start: selected.start, id };
    try {
      const response = await fetch("/api/agenda/meet", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          requestId: id, start: selected.start, name: patient.nombre.trim(), phone,
          email: patient.email.trim() || undefined, consent, website,
        }),
      });
      const result = await response.json() as { status?: string; url?: string; error?: string };
      if (response.ok && result.status === "confirmed" && result.url) {
        setMeetUrl(result.url);
        setMeetPending(false);
        if (scrollArea.current) scrollArea.current.scrollTop = 0;
        setPhase("recibida");
      } else if (response.status === 202) {
        setMeetPending(true);
        setNote("Estamos preparando tu enlace de Meet. Pulsa «Consultar enlace» en unos segundos.");
      } else {
        setNote(result.error || "No pudimos confirmar la cita. Intenta de nuevo.");
      }
    } catch {
      setNote("No pudimos comprobar la reserva. Intenta de nuevo con el mismo horario.");
    } finally {
      bookingInFlight.current = false;
      setPending(false);
    }
  }

  async function finish() {
    const phone = parseContactPhone(patient.celular, phoneCountry)?.number;
    if (pending || !validate(3, phone) || !modality || !phone) return;
    if (modality === "virtual") {
      if (validate(2) && slot) await finishMeet(slot, phone);
      return;
    }
    if (directBooking && branch) {
      if (bookingInFlight.current || !appointmentPreference?.hora) return;
      bookingInFlight.current = true;
      setPending(true);
      setNote("");
      try {
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            nombre: patient.nombre.trim(), celular: phone, sede: branch.slug,
            tratamiento: privateInterest ? "Valoración personalizada" : origin?.name || interest?.interest || needId,
            correo: patient.email.trim() || undefined, consentimiento: true, website,
            preferencia: appointmentPreference, reservar: true,
          }),
        });
        const result = await response.json() as { appointmentId?: number | string; error?: string };
        if (response.status === 409) {
          setPreferredTime(null);
          setAgendaRevision((revision) => revision + 1);
          changeBookingView("fecha");
          go(2);
          setErrors({ horario: result.error ?? "Elige otro horario." });
          return;
        }
        if (!response.ok || result.appointmentId == null) {
          setNote(result.error ?? "Consulta con la sede antes de enviar la solicitud de nuevo.");
          return;
        }
        window.location.assign(`/lp/gracias?confirmada=1${bookingOffer ? "&regalo=1" : ""}`);
      } catch {
        setNote("No pudimos verificar la reserva. Consulta con la sede antes de enviarla de nuevo.");
      } finally {
        bookingInFlight.current = false;
        setPending(false);
      }
      return;
    }
    if (agendaSede && realDates.status !== "legacy") return;
    const chosen = sedes.find((item) => item.slug === sede);
    const handoff = deliverWhatsapp && chosen?.whatsapp
      ? agendaLink({
        sede: chosen.name,
        whatsapp: chosen.whatsapp,
        tratamiento: origin?.name || interest?.interest || (isCapillaryDialog ? "Caída del cabello" : "Valoración personalizada"),
        nombre: patient.nombre.trim(),
        url: window.location.href,
        preferencia: appointmentPreference,
        promo: bookingOffer,
        areas: sharedAreas,
      })
      : null;
    const whatsappTab = handoff ? window.open("", "_blank") : null;
    if (whatsappTab) whatsappTab.opener = null;

    setPending(true);
    setNote("");
    let reserved = reservationId;
    if (preview && slot && wantsSlot) {
      try {
        const result = await agenda.reserve(slot, "sede");
        reserved = result.reservationId;
        setReservationId(result.reservationId);
      } catch {
        reserved = null;
      }
    }
    const shared = (interest ? [CAPILLARY_BEFORE, ...bank] : [ZONA, ANTES, ...bank]).filter((question, index, list) => list.findIndex((item) => item.id === question.id) === index);
    const confirmed = Boolean(reserved && !reserved.startsWith("ejemplo-"));
    const crm = !privateInterest && submitCrmLead({
      paciente: { nombre: patient.nombre.trim(), celular: phone, email: patient.email.trim() || null },
      fuente: { utm_source: utm.source, utm_campaign: utm.campaign, path },
      necesidad: needId,
      origen: origin,
      confirmacion: confirmed ? "cita-confirmada" : "solicitud-recibida",
      necesidades: [
        {
          id: needId,
          principal: true,
          respuestas: [
            ...shared.map((question) => pack(question, answerOf(question.id))),
            ...(otra.trim() ? [{ id: "otra", pregunta: "Otra necesidad", opciones: [], texto: otra.trim() }] : []),
          ],
        },
        ...picked.flatMap((id) => {
          if (id === needId) return [];
          const need = extras.find((item) => item.id === id);
          if (!need) return [];
          return [{ id, principal: false, respuestas: [] }];
        }),
      ],
      modalidad: { tipo: modality, virtual: null },
      slot: slot && reserved ? { id: slot.id, start: slot.start, end: slot.end, reservationId: reserved } : null,
      sede: needsSede ? sede : null,
      upsell: null,
      pago: { status: "no-disponible", amount: null, currency: "COP" },
    });
    if (handoff && chosen) {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          nombre: patient.nombre.trim(),
          celular: phone,
          sede: chosen.slug,
          tratamiento: origin?.name || interest?.interest || needId,
          ...(sharedAreas.length ? { areas: sharedAreas } : {}),
          promo: bookingOffer ?? promo ?? "",
          ...(appointmentPreference ? { preferencia: appointmentPreference } : {}),
          consentimiento: true,
          website,
        }),
      }).catch(() => null);
      setPending(false);
      if (!response?.ok) {
        whatsappTab?.close();
        const payload = (await response?.json().catch(() => null)) as { error?: string } | null;
        setNote(payload?.error || "No pudimos enviar tus datos. Inténtalo de nuevo.");
        return;
      }
      if (whatsappTab && !whatsappTab.closed) {
        whatsappTab.location.replace(handoff);
        window.location.assign(thanksPath);
        return;
      }
      setWhatsappFallback(handoff);
      setPhase("recibida");
      return;
    }
    setPending(false);
    setNote(crm && crm.ok
      ? "Quedó en la consola de este navegador. No se envió a un servicio."
      : "El envío al CRM aún no está conectado. No guardamos estos datos.");
    setPhase("recibida");
  }

  const summary = [
    ["Necesidad", interest?.interest ?? cards.filter((item) => picked.includes(item.slug)).map((item) => item.name).concat(otra.trim() ? [otra.trim()] : []).join(", ")],
    ["Zona", (interest ? selectedAreas : answerOf("zona-general").opciones).join(", ")],
    ["Preferencias", [answerOf("antes").opciones[0], answerOf("cuando").opciones[0]].filter(Boolean).join(" · ")],
    ["Sede", needsSede ? branch?.name ?? "" : ""],
    ["Modalidad", modalities.find((item) => item.id === modality)?.title ?? ""],
    ["Tratamiento", origin?.name ?? ""],
    ["Horario", appointmentPreference ? `${appointmentPreference.fecha}${preferredTime ? ` a las ${preferredTime}` : ""} · por confirmar` : slot ? `${slot.dayLabel} ${slot.label}${preview && modality !== "virtual" ? " · ejemplo, sin confirmar" : " · hora Colombia"}` : preview || modality === "virtual" ? "" : "Te confirmaremos la disponibilidad"],
    ["Promoción", bookingOffer ? directBooking ? bookingOffer : `${bookingOffer} al confirmar por WhatsApp` : ""],
  ].filter(([, value]) => value);

  const guidedQuestion = isGuidedFlow && step < 2 ? guidedQuestions[questionIndex]?.question : undefined;
  const densityStyle = profile === "mujer" ? "femenino" : "masculino";
  const hasAreaPhotos = Boolean(interest && hasInterestAreaPhotos(interest.slug));
  const portrait = !interest && step < 2 ? capillaryProfiles.find((item) => item.id === profile)?.image : undefined;
  const showDoctorPortrait = step >= 2 && modality === "presencial";
  const selectedZones = byId("zona")?.choices.filter((zone) => answerOf("zona").opciones.includes(zone.label)) ?? [];
  const [lastZone, setLastZone] = useState<string>();
  const illustratedZone = selectedZones.find((zone) => zone.id === lastZone) ?? selectedZones.at(-1);
  const virtualContact = step === 3 && modality === "virtual";
  const virtualBooking = step === 2 && appointmentDetails && modality === "virtual";
  const guidedBooking = isGuidedFlow && step === 2 && appointmentDetails;
  const submitStep = virtualBooking
    ? !guidedBooking || bookingView === "hora"
    : step === 3 && !virtualContact;
  const progress = isGuidedFlow
    ? step < 2 ? questionIndex + 1 : guidedQuestions.length + (virtualBooking || submitStep ? 3 : virtualContact || appointmentDetails ? 2 : 1)
    : virtualBooking ? 4 : virtualContact ? 3 : step + 1;
  const totalSteps = isGuidedFlow ? guidedQuestions.length + 3 : STEPS.length;
  const title = phase === "recibida" ? (meetUrl ? "Valoración confirmada" : "Solicitud recibida")
    : !interest && guidedQuestion?.id === "zona" ? "¿En qué zona notas el cambio?"
    : !interest && guidedQuestion?.id === "desde-cuando" ? "¿Desde cuándo notas la caída?"
    : guidedQuestion ? guidedQuestion.prompt
    : virtualContact ? "Tus datos de contacto"
    : guidedBooking ? { sede: "Elige tu sede", fecha: "Elige una fecha", hora: "Elige una hora" }[bookingView]
    : step === 2 && appointmentDetails ? "Elige los detalles de tu cita"
    : STEPS[step].title;

  function focusHeading() {
    if (scrollArea.current) scrollArea.current.scrollTop = 0;
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  }

  function changeBookingView(view: typeof bookingView) {
    setBookingView(view);
    setErrors({});
    focusHeading();
  }

  function back() {
    if (guidedBooking && bookingView === "hora") {
      changeBookingView("fecha");
    } else if (guidedBooking && bookingView === "fecha" && needsSede) {
      changeBookingView("sede");
    } else if (virtualBooking) {
      go(3);
    } else if (virtualContact) {
      go(2);
    } else if (step === 2 && appointmentDetails) {
      setAppointmentDetails(false);
      setErrors({});
      if (isGuidedFlow) focusHeading();
    } else if (isGuidedFlow && step <= 2) {
      const previous = step === 2 ? guidedQuestions.length - 1 : questionIndex - 1;
      if (guidedQuestions[previous]) go(guidedQuestions[previous].step, previous);
    } else if (isGuidedFlow && step === 3) {
      setStep(2);
      setAppointmentDetails(true);
      changeBookingView("hora");
    } else {
      go(step - 1);
    }
  }

  function advance() {
    if (interestPicker) {
      if (interestPicker.options.some((option) => option.slug === campaignInterest)) interestPicker.select(campaignInterest);
      else setErrors({ mejorar: "Selecciona un interés para continuar." });
      return;
    }
    if (guidedQuestion && !answerOf(guidedQuestion.id).opciones.length) {
      setErrors({ [guidedQuestion.id]: "Selecciona una opción para continuar." });
      return;
    }
    if (guidedQuestion) {
      const next = guidedQuestions[questionIndex + 1];
      if (next?.step === step || validate(step)) go(next?.step ?? 2, questionIndex + 1);
      return;
    }
    if (step === 2 && !appointmentDetails) {
      if (!modality) {
        setErrors({ modalidad: "Elige cómo quieres la valoración." });
        return;
      }
      if (modality === "virtual") {
        go(3);
        return;
      }
      setErrors({});
      setAppointmentDetails(true);
      if (isGuidedFlow) changeBookingView("sede");
      return;
    }
    if (virtualContact) {
      if (!validate(3, parseContactPhone(patient.celular, phoneCountry)?.number)) return;
      setStep(2);
      setAppointmentDetails(true);
      changeBookingView("fecha");
      return;
    }
    if (guidedBooking && bookingView === "sede") {
      if (branch) changeBookingView("fecha");
      else setErrors({ sede: "Elige una sede." });
      return;
    }
    if (guidedBooking && bookingView === "fecha") {
      if (day && (branch ? branchDays : days).includes(day)) changeBookingView("hora");
      else setErrors({ horario: modality === "virtual" && meetState === "unavailable"
        ? "Puedes llamar a Luvania o elegir la valoración presencial." : "Elige una fecha para ver los horarios." });
      return;
    }
    if (validate(step)) go(step + 1);
  }

  const centerStep = isGuidedFlow && phase === "form"
    && (Boolean(guidedQuestion) || (step === 2 && !appointmentDetails));
  const questionHeading = (
    <div className={guidedBooking ? "vx-heading vx-booking-heading" : "vx-heading"}>
      {interest && guidedQuestion && (guidedQuestion.id !== "zona" || !hasAreaPhotos) ? (
        <div className="vx-question-portrait"><InterestComparisonFrame slug={interest.slug} style={densityStyle} side="antes" /></div>
      ) : null}
      <h3 className="display" id="vx-question" ref={heading} tabIndex={-1}>{title}</h3>
    </div>
  );

  const shell = (
    <div className={`vx ${frame === "dialog" ? "is-dialog" : ""}${isGuidedFlow ? " vx-capillary-dialog" : ""}`}>
      {isGuidedFlow ? (
        <aside className="vx-clinician" aria-label={interest ? interest.interest : "Quién te atiende"}>
          <div className="vx-clinician-photo" data-zone={portrait && illustratedZone?.id}>
            {showDoctorPortrait ? (
              <Image src={capillaryModalityPhotos.presencial.src} alt="" width={720} height={480} sizes="(min-width: 900px) 22vw, 100vw" />
            ) : interest ? (
              guidedQuestion?.id === "zona" && illustratedZone && hasAreaPhotos
                ? <InterestAreaPhoto slug={interest.slug} area={illustratedZone.id} style={densityStyle} />
                : <InterestComparisonFrame slug={interest.slug} style={densityStyle} side="antes" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={portrait ?? "/images/valoracion-capilar-ilustrativa.webp"} width={portrait ? 750 : 720}
                height={portrait ? 750 : 1080} alt="" decoding="async" />
            )}
            {interest && illustratedZone && guidedQuestion?.id === "zona" ? (
              <div className="vx-photo-zone"><InterestAreaArt slug={interest.slug} area={illustratedZone.id} /><span>{illustratedZone.label}</span></div>
            ) : portrait && illustratedZone && guidedQuestion?.id === "zona" ? (
              <div className="vx-photo-zone"><CapillaryZoneArt zone={illustratedZone.id} profile={profile} /><span>{illustratedZone.label}</span></div>
            ) : null}
          </div>
          <div className="vx-clinician-copy">
            <p>{interest ? "Valoración personalizada" : "Valoración capilar"}</p>
            <strong className="display">{interest?.interest ?? (portrait ? "Referencia capilar" : "Equipo Luvania")}</strong>
            {interest || portrait ? null : <span>Profesional por confirmar</span>}
            <small>Imagen ilustrativa</small>
          </div>
        </aside>
      ) : (
        <aside className="vx-side" onWheel={interestPicker && frame === "dialog" ? (event) => {
          const content = scrollArea.current;
          if (!content || !event.deltaY || event.ctrlKey) return;
          const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? content.clientHeight : 1;
          content.scrollTop += event.deltaY * unit;
        } : undefined}>
          {/* provisional: stock */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={STEPS[step].photo} alt="" />
        </aside>
      )}
      <div className="vx-main">
        <header className="vx-top">
          <p>{isCapillaryDialog ? "Prevaloración capilar" : "Valoración personalizada"}</p>
          <div className="vx-top-end">
            <p aria-label={`Paso ${progress} de ${totalSteps}`}>0{progress} / 0{totalSteps}</p>
            {frame === "dialog" && onClose ? <CloseButton onClick={onClose} /> : null}
          </div>
        </header>
        <div className="vx-progress" style={{ gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))` }} aria-hidden="true">
          {Array.from({ length: totalSteps }, (_, index) => (
            <span key={index} className={index < progress ? "is-done" : ""} />
          ))}
        </div>
        {!centerStep ? questionHeading : null}
        <div className={`vx-scroll${frame !== "dialog" ? " thin-scroll" : ""}${centerStep ? " vx-scroll-centered" : ""}`}
          ref={scrollArea} role={frame === "dialog" ? "region" : undefined}
          aria-labelledby={frame === "dialog" ? "vx-question" : undefined}
          tabIndex={frame === "dialog" ? 0 : undefined}>
          <div className="vx-question-content">
            {centerStep ? questionHeading : null}
            {phase === "recibida" ? (
              <div className="vx-step">
                <ul className="vx-summary">
                  {summary.map(([label, value]) => (
                    <li key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </li>
                  ))}
                </ul>
                {meetUrl ? (
                  <a className="btn-coral" href={meetUrl} target="_blank" rel="noreferrer">Entrar a Google Meet</a>
                ) : whatsappFallback ? (
                  <a className="btn-coral" href={whatsappFallback} target="_blank" rel="noopener noreferrer"
                    onClick={() => window.location.assign(thanksPath)}>Abrir WhatsApp</a>
                ) : <p>{note || "Siguiente paso: te escribimos al celular que dejaste para acordar la sede y la hora."}</p>}
              </div>
            ) : (
              <div className="vx-step" key={progress}>
                {guidedQuestion ? renderGuidedQuestion(guidedQuestion) : null}
                {step === 0 && !isGuidedFlow ? renderStepOne() : null}
                {step === 1 && !isGuidedFlow ? renderStepTwo() : null}
                {step === 2 ? renderStepThree() : null}
                {step === 3 ? renderStepFour() : null}
                {virtualBooking && note ? <p role="status">{note}</p> : null}
              </div>
            )}
          </div>
        </div>
        {phase === "form" ? (
          <div className="vx-nav">
            {progress > 1 ? (
              <button type="button" className="btn-line" disabled={pending || meetPending} onClick={back}>
                Volver
              </button>
            ) : (
              <span />
            )}
            {!submitStep ? (
              <button
                type="button"
                className="btn-coral"
                onClick={advance}
                disabled={guidedBooking && needsSede && bookingView !== "sede" && (bookingState === "loading" || bookingState === "error")}
              >
                {virtualContact || (guidedBooking && bookingView === "sede") ? "Ver calendario" : guidedBooking && bookingView === "fecha" ? "Ver horarios" : "Continuar"}
              </button>
            ) : (
              <button type="button" className="btn-coral" disabled={pending} onClick={finish}>
                {pending ? "Confirmando…" : meetPending ? "Consultar enlace" : modality === "virtual" || directBooking ? "Confirmar valoración" : "Enviar solicitud"}
              </button>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );

  function renderFieldError({ id }: { id: string }) {
    if (!errors[id]) return null;
    return (
      <p id={`${id}-error`} className="vx-error" role="alert">
        {errors[id]}
      </p>
    );
  }

  function renderGuidedQuestion(question: LandingQuestion) {
    const isZone = question.id === "zona";
    const selected = answerOf(question.id).opciones;
    const uncertainLabel = interest ? "No lo sé" : profile === "mujer" ? "No estoy segura" : profile === "hombre" ? "No estoy seguro" : "No lo sé";
    return (
      <fieldset className="vx-field" aria-labelledby="vx-question">
        {isZone ? (
          <div className="vx-zone-intro">
            {!interest && portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="vx-zone-portrait" src={portrait} alt="" width={48} height={48} />
            ) : null}
            <p className="vx-question-help">Puedes seleccionar más de una opción.{privateInterest ? " Los detalles se conversan en consulta." : ""}</p>
          </div>
        ) : null}
        <div className={`vx-cards vx-capillary-options${isZone && hasAreaPhotos ? " vx-area-photo-options" : ""}`}>
          {question.choices.map(({ id, label }) => {
            const on = selected.includes(label);
            return (
              <button key={id} type="button" className={`${on ? "is-on" : ""}${interest && isZone ? " vx-interest-area" : ""}`} aria-pressed={on}
                onClick={() => {
                  if (isZone) { toggleMany(question, label); setLastZone(id); }
                  else chooseOne(question, label);
                }}>
                {isZone && interest && hasAreaPhotos ? <InterestAreaPhoto slug={interest.slug} area={id} style={densityStyle} />
                  : isZone ? (interest ? <InterestAreaArt slug={interest.slug} area={id} /> : <CapillaryZoneArt zone={id} profile={profile} />)
                  : <ExperienceIcon id={id} />}
                <span>{id === "no-se" ? uncertainLabel : experienceLabels[id] ?? label}</span>
                {on ? <i aria-hidden="true">✓</i> : null}
              </button>
            );
          })}
        </div>
        {renderFieldError({ id: question.id })}
      </fieldset>
    );
  }

  function renderStepOne() {
    if (interestPicker) {
      return (
        <fieldset className="vx-field" aria-labelledby="vx-question" aria-describedby={errors.mejorar ? "mejorar-error" : undefined}>
          <div className="vx-cards vx-interest-grid">
            {interestPicker.options.map((option) => (
              <button key={option.slug} type="button" aria-pressed={campaignInterest === option.slug}
                className={campaignInterest === option.slug ? "is-on" : ""}
                onClick={() => { setCampaignInterest(option.slug); setErrors({}); }}>
                <span className="vx-interest-image" aria-hidden="true">
                  <Image src={option.image} alt="" fill sizes="(min-width: 900px) 220px, (min-width: 540px) 300px, 46vw" />
                  {campaignInterest === option.slug && <span className="vx-interest-checked">✓</span>}
                </span>
                <span className="vx-interest-label">{option.label}</span>
              </button>
            ))}
          </div>
          {renderFieldError({ id: "mejorar" })}
        </fieldset>
      );
    }
    const desde = byId("desde-cuando");
    const detalle = byId("zona");
    const guided = guidedHair || Boolean(origin);
    return (
      <>
        {origin ? (
          <p className="vx-treatment-choice"><span>Tratamiento seleccionado</span><strong>{origin.name}</strong></p>
        ) : null}
        <details className="vx-optional" open={!guided || Boolean(errors.mejorar || errors.otra) || undefined}>
        <summary>{guided ? "Agregar otra necesidad" : "Elegir necesidades"}</summary>
        <fieldset className="vx-field" aria-describedby={errors.mejorar ? "mejorar-error" : undefined}>
          <legend>¿Qué te gustaría mejorar?</legend>
          <div className="vx-cards vx-needs-grid">
            {cards.map((need) => {
              const on = picked.includes(need.slug);
              return (
                <button
                  key={need.slug}
                  type="button"
                  className={on ? "is-on" : ""}
                  aria-pressed={on}
                  onClick={() => setPicked(on ? picked.filter((id) => id !== need.slug) : [...picked, need.slug])}
                >
                  <NeedThumbnail id={need.slug} />
                  <span>{need.name}</span>
                  {on ? <i aria-hidden="true">✓</i> : null}
                </button>
              );
            })}
            <button
              type="button"
              className={picked.includes("otra") ? "is-on" : ""}
              aria-pressed={picked.includes("otra")}
              onClick={() => setPicked(picked.includes("otra") ? picked.filter((id) => id !== "otra") : [...picked, "otra"])}
            >
              <NeedThumbnail id="otra" />
              <span>Otra necesidad</span>
              {picked.includes("otra") ? <i aria-hidden="true">✓</i> : null}
            </button>
          </div>
          {renderFieldError({ id: "mejorar" })}
        </fieldset>
        {picked.includes("otra") ? (
          <label className="vx-field">
            Cuéntanos esa otra necesidad
            <input value={otra} onChange={(event) => setOtra(event.target.value)} />
            {renderFieldError({ id: "otra" })}
          </label>
        ) : null}
        </details>
        {!guidedHair ? renderOneField({ question: ZONA }) : null}
        {hairDetail && detalle ? renderManyField({ question: detalle }) : null}
        {desde ? renderOneField({ question: desde }) : null}
      </>
    );
  }

  function renderStepTwo() {
    const cuando = byId("cuando");
    return (
      <>
        {renderOneField({ question: ANTES, visual: true })}
        {cuando ? renderOneField({ question: cuando, visual: true }) : null}
      </>
    );
  }

  function renderStepThree() {
    if (!appointmentDetails) {
      return (
        <>
          {promo ? <p className="agenda-summary">{promo}</p> : null}
          <div className="vx-cards vx-modalities" role="group" aria-label="Modalidad">
            {availableModalities.map(({ id, title, description, icon }) => (
              <button key={id} type="button" className={modality === id ? "is-on" : ""} aria-pressed={modality === id}
                onClick={() => {
                  if (modality !== id) {
                    setSlots([]);
                    setDay(null);
                    setSlot(null);
                    setPreferredTime(null);
                  }
                  setModality(id);
                  setErrors({});
                }}>
                {isGuidedFlow ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={capillaryModalityPhotos[id].src} alt="" decoding="async" />
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
                )}
                <strong>{title}</strong>
                <span>{isGuidedFlow ? capillaryModalityPhotos[id].description : description}</span>
              </button>
            ))}
          </div>
          {renderFieldError({ id: "modalidad" })}
        </>
      );
    }
    if (isGuidedFlow) {
      return (
        <>
          {bookingView === "sede" ? (
            <fieldset className="vx-field">
              <legend>Sedes en Bogotá</legend>
              <div className="vx-sedes">
                {sedes.map((item) => (
                  <button key={item.slug} type="button" className="vx-sede-card"
                    aria-pressed={sede === item.slug} onClick={() => {
                      if (sede !== item.slug) { setDay(null); setPreferredTime(null); }
                      setSede(item.slug);
                      setErrors({});
                    }}>
                    <Image className="vx-sede-photo" src={item.photo} alt="" width={720} height={480}
                      sizes="(max-width: 520px) 44vw, 220px" />
                    <span className="vx-sede-details">
                      <strong>{item.name}</strong>
                      <span>{item.address}</span>
                    </span>
                  </button>
                ))}
              </div>
              {renderFieldError({ id: "sede" })}
            </fieldset>
          ) : null}
          {branch && bookingView !== "sede" ? (
            <>
              {bookingView === "fecha" && <p className="vx-booking-context"><strong>{branch.name}</strong></p>}
              {bookingState === "loading" ? <p role="status">Consultando cupos de la sede…</p>
                : bookingState === "error" ? (
                  <div>
                    <p role="status">No pudimos consultar los cupos de esta sede.</p>
                    <button type="button" className="btn-line" onClick={() => setAgendaRevision((revision) => revision + 1)}>Reintentar</button>
                  </div>
                ) : <AppointmentCalendar key={branch.slug} view={bookingView} preferred={!directBooking}
                directBooking={directBooking} branchName={branch.name} dates={branchDays} day={day} today={bogotaDay(bookingNow)} offerDays={offerDays} programPrice={programPrice}
                onDay={(value) => {
                  if (day !== value) { setDay(value); setPreferredTime(null); }
                  changeBookingView("hora");
                }}
                times={branchTimes.map((hour) => ({ id: hour, label: hour }))}
                time={preferredTime} onTime={(value) => { setPreferredTime(value); setErrors({}); }} />}
            </>
          ) : null}
          {modality === "virtual" && bookingView !== "sede" ? (
            meetState === "loading" ? <p role="status">Consultando horarios…</p> : days.length ? (
              <AppointmentCalendar key="meet" view={bookingView} dates={days} day={day}
                onDay={(value) => {
                  if (day !== value) { setDay(value); setSlot(null); }
                  changeBookingView("hora");
                }}
                times={slots.filter((item) => item.day === day)}
                time={slot?.id} onTime={(id) => {
                  setSlot(slots.find((item) => item.id === id && item.day === day) ?? null);
                  setErrors({});
                }} />
            ) : (
              <p>No hay horarios virtuales para reservar en línea. <a className="underline" href={`tel:${site.mobileTel}`}>Llama a Luvania</a>.</p>
            )
          ) : null}
          {renderFieldError({ id: "horario" })}
        </>
      );
    }
    return (
      <>
        {modality === "virtual" ? (
          meetState === "loading" ? <p role="status">Consultando horarios…</p> :
            meetState === "unavailable" ? <p>La agenda virtual aún no está disponible. Puedes volver y elegir otra modalidad.</p> :
            !days.length ? <p>No hay cupos virtuales disponibles en los próximos días.</p> : (
              <div className="vx-contact">
                <label className="vx-field">
                  Día
                  <select value={day ?? ""} onChange={(event) => { setDay(event.target.value); setSlot(null); }}>
                    {days.map((item) => <option key={item} value={item}>{slots.find((option) => option.day === item)?.dayLabel}</option>)}
                  </select>
                </label>
                <label className="vx-field">
                  Hora de Colombia
                  <select value={slot?.id ?? ""} onChange={(event) => setSlot(slots.find((item) => item.id === event.target.value && item.day === day) ?? null)}>
                    <option value="">Elige una hora</option>
                    {slots.filter((item) => item.day === day).map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                  </select>
                </label>
              </div>
            )
        ) : null}
        {needsSede ? (
          <fieldset className="vx-field">
            <legend>Sede</legend>
            <div className="vx-chips">
              {["chico", "modelia", "restrepo", "venecia", "colina"]
                .map((slug) => sedes.find((item) => item.slug === slug))
                .filter((item): item is Sede => Boolean(item))
                .map((item) => (
                  <button key={item.slug} type="button" className={sede === item.slug ? "is-on" : ""} aria-pressed={sede === item.slug} onClick={() => setSede(item.slug)}>
                    {item.name}
                  </button>
                ))}
            </div>
            {renderFieldError({ id: "sede" })}
          </fieldset>
        ) : null}
        {modality !== "virtual" && wantsSlot && (!needsSede || sede) ? (
          preview && slots.length && !isGuidedFlow ? (
            <div>
              <span className="lp-badge">Horarios de ejemplo (opcional)</span>
              <div className="vx-chips">
                {days.map((item) => (
                  <button key={item} type="button" className={day === item ? "is-on" : ""} onClick={() => { setDay(item); setSlot(null); }}>
                    {slots.find((slotItem) => slotItem.day === item)?.dayLabel}
                  </button>
                ))}
              </div>
              <div className="vx-chips">
                {slots.filter((item) => item.day === day).map((item) => (
                  <button key={item.id} type="button" className={slot?.id === item.id ? "is-on" : ""} onClick={() => setSlot(item)}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p>Te confirmaremos la disponibilidad. No hay horarios publicados.</p>
          )
        ) : null}
        {renderFieldError({ id: "horario" })}
      </>
    );
  }

  function renderStepFour() {
    return (
      <>
        {bookingOffer && <BookingReward detail={directBooking ? "Confirma tu cita y recibe tu Glow facial al llegar." : "Confirma por WhatsApp y recibe tu Glow facial al llegar."} />}
        <details className="vx-optional">
          <summary>Revisar mi solicitud</summary>
          <ul className="vx-summary">
            {summary.map(([label, value]) => (
              <li key={label}><span>{label}</span><strong>{value}</strong></li>
            ))}
          </ul>
        </details>
        {modality === "presencial" && !bookingOffer && (
          <p className="vx-question-help">{directBooking ? "Usaremos tus datos para registrar la cita." : "Te contactaremos por WhatsApp."}</p>
        )}
        <div className="vx-contact vx-contact-form">
        <label className="vx-field">
          Nombre completo
          <input autoComplete="name" value={patient.nombre} onChange={(event) => setPatient({ ...patient, nombre: event.target.value })} />
          {renderFieldError({ id: "nombre" })}
        </label>
        <div className="vx-field">
          <ContactPhoneField
            country={phoneCountry}
            value={patient.celular}
            errorId={errors.celular ? "celular-error" : undefined}
            onChange={(country, celular) => {
              setPhoneCountry(country);
              setPatient((current) => ({ ...current, celular }));
            }}
          />
          {renderFieldError({ id: "celular" })}
        </div>
        <label className="vx-field">
          Correo (opcional)
          <input autoComplete="email" inputMode="email" value={patient.email} onChange={(event) => setPatient({ ...patient, email: event.target.value })} />
          {renderFieldError({ id: "email" })}
        </label>
        </div>
        <label className="vx-check">
          <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
          <span>
            Autorizo a Luvania a usar los datos del formulario para gestionar esta solicitud de valoración, según la{" "}
            <Link href="/politicas/datos-personales">política de datos</Link>.
          </span>
        </label>
        {renderFieldError({ id: "consentimiento" })}
        <label className="absolute -left-[9999px]" aria-hidden="true">
          Sitio web
          <input value={website} tabIndex={-1} autoComplete="off" onChange={(event) => setWebsite(event.target.value)} />
        </label>
        {note ? <p role="status">{note}</p> : null}
      </>
    );
  }

  function renderOneField({ question, visual = false }: { question: LandingQuestion; visual?: boolean }) {
    if (question.choices.length === 1) return null;
    const current = answerOf(question.id).opciones[0];
    return (
      <fieldset className="vx-field" aria-describedby={errors[question.id] ? `${question.id}-error` : undefined}>
        <legend>{question.prompt}</legend>
        <div className={visual ? "vx-cards vx-visual-options" : "vx-chips"}>
          {question.choices.map((choice) => (
            <button key={choice.id} type="button" className={current === choice.label ? "is-on" : ""} aria-pressed={current === choice.label} onClick={() => chooseOne(question, choice.label)}>
              {visual ? <ExperienceIcon id={choice.id} /> : null}
              <span>{visual ? experienceLabels[choice.id] ?? choice.label : choice.label}</span>
              {visual ? <i aria-hidden="true">{current === choice.label ? "✓" : ""}</i> : null}
            </button>
          ))}
        </div>
        {renderFieldError({ id: question.id })}
      </fieldset>
    );
  }

  function renderManyField({ question }: { question: LandingQuestion }) {
    if (question.choices.length === 1) return null;
    const current = answerOf(question.id);
    return (
      <fieldset className="vx-field">
        <legend>{question.prompt}</legend>
        <div className="vx-chips">
          {question.choices.map((choice) => {
            const on = current.opciones.includes(choice.label);
            return (
              <button key={choice.id} type="button" className={on ? "is-on" : ""} aria-pressed={on} onClick={() => toggleMany(question, choice.label)}>
                {choice.label}
              </button>
            );
          })}
        </div>
        {renderFieldError({ id: question.id })}
      </fieldset>
    );
  }

  if (frame === "dialog") return shell;
  return (
    <section id="valoracion" className="ficha-block vx-wrap">
      {shell}
    </section>
  );
}

const experienceLabels: Record<string, string> = {
  primera: "Es mi primera vez", cabina: "Tratamiento en cabina", productos: "Productos o suplementos",
  semana: "Lo antes posible", mes: "El próximo mes", tres: "Estoy explorando",
};
const experienceIcons: Record<string, string> = {
  semanas: "M5 6h14v14H5zM8 4v4m8-4v4M5 10h14m2 4h4",
  meses: "M5 6h14v14H5zM8 4v4m8-4v4M5 10h14m2 4h4m2 0h4m-10 3h4",
  ano: "M5 6h14v14H5zM8 4v4m8-4v4M5 10h14m3 6 3 2 5-5",
  "no-se": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.5-12a2.5 2.5 0 1 1 3 2.5l-.5 1.5m0 3h.01",
  "todo-antes": "M5 6h3m3 0h8M5 12h3m3 0h8M5 18h3m3 0h8",
  "primera": "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z",
  "cabina": "M4 19V7l8-4 8 4v12M3 19h18M10 19v-5h4v5",
  "productos": "M9 4h6v4l3 3v8H6v-8l3-3zm-3 9h12",
  "semana": "M13 3L5 14h6l-1 7 9-11h-6z",
  "mes": "M5 6h14v14H5zM8 4v4m8-4v4M5 10h14",
  "tres": "M12 3l8 8-8 10-8-10zM9 14l6-5-2 6z"
};

function ExperienceIcon({ id }: { id: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={experienceIcons[id] ?? experienceIcons.mes} /></svg>;
}

const needImages: Partial<Record<string, string>> = {
  "arrugas": "/tratamientos/toxina-botulinica-tipo-a.webp",
  "flacidez": "/tratamientos/lifting-facial.webp",
  "acne": "/tratamientos/acne.webp",
  "manchas": "/landings/comparaciones/piel.webp",
  "ojeras": "/tratamientos/eliminar-ojeras.webp",
  "grasa-localizada": "/landings/abdomen.webp",
  "celulitis": "/tratamientos/celulitis.webp",
  "caida-cabello": "/tratamientos/hair-loss.webp",
  "sudoracion": "/landings/hiperhidrosis.webp"
};

function NeedThumbnail({ id }: { id: string }) {
  const src = Object.hasOwn(needImages, id) ? needImages[id] : undefined;
  return (
    <span className="vx-need-thumb" aria-hidden="true">
      {src ? <Image src={src} alt="" width={56} height={56} sizes="56px" /> : (
        <svg viewBox="0 0 24 24" focusable="false"><path d="M12 6v12M6 12h12" /></svg>
      )}
    </span>
  );
}
