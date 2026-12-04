import { useEffect, useState } from "react";

type Availability = { status: "idle" | "loading" | "legacy" | "ready" | "error"; values: string[] };

export function useBoalahAvailability(sede?: string, date?: string, revision = 0): Availability {
  const url = sede ? `/api/agenda/boalah?sede=${encodeURIComponent(sede)}${date ? `&date=${date}` : ""}` : "";
  const key = `${url}:${revision}`;
  const [result, setResult] = useState<{ key: string; availability: Availability }>();

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    void fetch(url, { signal: controller.signal, cache: "no-store" }).then(async (response) => {
      if (!response.ok) throw new Error("availability");
      const data = await response.json() as { enabled: boolean; values?: string[] };
      if (!controller.signal.aborted) setResult({ key, availability: {
        status: data.enabled ? "ready" : "legacy", values: data.values ?? [],
      } });
    }).catch(() => {
      if (!controller.signal.aborted) setResult({ key, availability: { status: "error", values: [] } });
    });
    return () => controller.abort();
  }, [key, url]);

  return result?.key === key ? result.availability : { status: url ? "loading" : "idle", values: [] };
}
