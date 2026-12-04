"use client";

import { catalog } from "@/data/catalog";
import { landingDefaultProfiles } from "@/data/landings/default-profiles";
import type { AgendaSede } from "@/data/types";
import { extraNeedsFor, getLanding, valuationInterests } from "@/data/landings";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CapillaryProfile } from "./lp/capillary-choice-art";
import { ValuationWizard } from "./lp/valuation-wizard";

export function AgendaSheet({
  open,
  capillaryProfile,
  tratamientoInicial,
  tratamientoId,
  necesidadId,
  sedeInicial,
  promoInicial,
  sedes,
  preview,
  onClose,
}: {
  open: boolean;
  capillaryProfile: CapillaryProfile;
  tratamientoInicial?: string;
  tratamientoId?: string;
  necesidadId?: string;
  sedeInicial?: string;
  promoInicial?: string;
  sedes: AgendaSede[];
  preview: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const pathname = usePathname() ?? "/";
  const [selection, setSelection] = useState<{ pathname: string; slug: string }>();
  const selected = selection?.pathname === pathname ? selection.slug : undefined;
  const path = selected ? `/lp/${selected}` : pathname;
  const slug = /^\/lp\/([^/]+)\/?$/.exec(path)?.[1];
  const landing = slug ? getLanding(slug) : undefined;
  const treatmentSlug = /^\/tratamientos\/([^/]+)\/?$/.exec(path)?.[1];
  const treatment = catalog.find((item) => item.slug === (tratamientoId || (!tratamientoInicial ? treatmentSlug : undefined)));
  const origin = tratamientoInicial
    ? { id: tratamientoId || tratamientoInicial, name: tratamientoInicial }
    : treatment
      ? { id: treatment.slug, name: treatment.name }
      : null;
  const needId = necesidadId || treatment?.needs[0] || landing?.needId || "valoracion";
  const questions = landing?.needId === needId ? landing.questions : [];
  const interestPicker = !origin && needId === "valoracion" ? {
    options: valuationInterests,
    select: (slug: string) => setSelection({ pathname, slug }),
  } : undefined;
  const selectedProfile = landingDefaultProfiles[path];

  function close() {
    setSelection(undefined);
    onClose();
  }

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    }
    if (!open && dialog.open) {
      dialog.close();
      returnFocus.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const previous = body.style.overflow;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="sheet agenda-dialog vx-dialog"
      aria-label={landing?.slug === "caida-del-cabello" ? "Prevaloración capilar" : "Agenda tu valoración"}
      onClose={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      {open ? (
        <ValuationWizard
          key={`${path}:${origin?.id ?? ""}:${needId}`}
          frame="dialog"
          capillaryProfile={selected && selectedProfile ? (selectedProfile === "femenino" ? "mujer" : "hombre") : capillaryProfile}
          interestPicker={interestPicker}
          preview={preview}
          needId={needId}
          path={path}
          questions={questions}
          interest={landing?.needId === needId ? landing.interest : undefined}
          extras={extraNeedsFor(needId)}
          sedes={sedes}
          origin={origin}
          promo={promoInicial}
          initialSede={sedeInicial ?? null}
          deliverWhatsapp
          onClose={close}
        />
      ) : null}
    </dialog>
  );
}
