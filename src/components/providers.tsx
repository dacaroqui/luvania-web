"use client";

import { landingDefaultProfiles } from "@/data/landings/default-profiles";
import type { AgendaSede } from "@/data/types";
import { captureUtm, remember, track } from "@/lib/analytics";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AgendaSheet } from "./agenda-sheet";
import { CartDrawer } from "./cart-drawer";
import { CartProvider } from "./cart-store";
import { DemoCartProvider } from "./demo-cart";
import { SedeGate } from "./sede-gate";

type AgendaRequest = { tratamiento?: string; tratamientoId?: string; necesidad?: string; sede?: string; promo?: string };

type CapillaryStyle = "masculino" | "femenino";

type AgendaApi = {
  capillaryStyle: CapillaryStyle;
  setCapillaryStyle: (style: CapillaryStyle) => void;
  openAgenda: (request?: AgendaRequest) => void;
  sedes: AgendaSede[];
};

const AgendaContext = createContext<AgendaApi>({
  openAgenda: () => undefined,
  capillaryStyle: "masculino",
  setCapillaryStyle: () => undefined,
  sedes: [],
});

export function useAgenda() {
  return useContext(AgendaContext);
}

export function Providers({
  children,
  sedes,
  demoCart,
}: {
  children: React.ReactNode;
  sedes: AgendaSede[];
  demoCart: boolean;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname().replace(/\/$/, "");
  const initialStyle = landingDefaultProfiles[pathname] ?? "masculino";
  const [profileChoice, setProfileChoice] = useState<{ pathname: string; style?: CapillaryStyle }>({ pathname });
  if (profileChoice.pathname !== pathname) setProfileChoice({ pathname });
  const capillaryStyle = profileChoice.pathname === pathname ? profileChoice.style ?? initialStyle : initialStyle;
  const setCapillaryStyle = useCallback((style: CapillaryStyle) => setProfileChoice({ pathname, style }), [pathname]);
  useLayoutEffect(() => {
    if (!Object.hasOwn(landingDefaultProfiles, pathname)) return;
    const syncProfile = () => {
      const { hash } = window.location;
      if (hash === "#hombre") setCapillaryStyle("masculino");
      else if (hash === "#mujer") setCapillaryStyle("femenino");
      else if (!hash) setProfileChoice({ pathname });
    };
    syncProfile();
    window.addEventListener("hashchange", syncProfile);
    return () => window.removeEventListener("hashchange", syncProfile);
  }, [pathname, setCapillaryStyle]);

  const [tratamiento, setTratamiento] = useState<string | undefined>();
  const [tratamientoId, setTratamientoId] = useState<string | undefined>();
  const [necesidad, setNecesidad] = useState<string | undefined>();
  const [sede, setSede] = useState<string | undefined>();
  const [promo, setPromo] = useState<string | undefined>();

  const openAgenda = useCallback((request?: AgendaRequest) => {
    setTratamiento(request?.tratamiento);
    setTratamientoId(request?.tratamientoId);
    setNecesidad(request?.necesidad);
    setSede(request?.sede);
    setPromo(request?.promo);
    setOpen(true);
    remember("luvania_origen", window.location.pathname);
    if (request?.tratamiento) remember("luvania_tratamiento", request.tratamiento);
    const sedeName = sedes.find((item) => item.slug === request?.sede)?.name;
    if (sedeName) remember("luvania_sede", sedeName);
    track("cta_click", { tratamiento: request?.tratamiento, sede: sedeName });
  }, [sedes]);

  useEffect(() => {
    captureUtm();
    const sync = () => {
      const { hash, pathname } = window.location;
      if (hash === "#agendar" || (hash === "#valoracion" && pathname.startsWith("/lp/"))) openAgenda();
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [openAgenda]);

  const api = useMemo(() => ({ openAgenda, sedes, capillaryStyle, setCapillaryStyle }), [openAgenda, sedes, capillaryStyle, setCapillaryStyle]);

  return (
    <AgendaContext.Provider value={api}>
      <DemoCartProvider allowed={demoCart}>
        <CartProvider>
          {children}
          <CartDrawer sedes={sedes} />
          <SedeGate sedes={sedes} />
          <AgendaSheet
            open={open}
            capillaryProfile={capillaryStyle === "femenino" ? "mujer" : "hombre"}
            preview={demoCart}
            tratamientoInicial={tratamiento}
            tratamientoId={tratamientoId}
            necesidadId={necesidad}
            sedeInicial={sede}
            promoInicial={promo}
            sedes={sedes}
            onClose={() => setOpen(false)}
          />
        </CartProvider>
      </DemoCartProvider>
    </AgendaContext.Provider>
  );
}
