// Tarifas de tratamientos del Ayudaventas Luvania, versión Feb/03/2026.
export const appointmentPrices: Readonly<Record<string, { name: string; cash: number; financed?: number }>> = {
  "/lp/caida-del-cabello": { name: "Hair Loss", cash: 990_000, financed: 1_002_000 },
  "/lp/ojeras": { name: "Eyes Factor", cash: 614_000 },
  "/lp/papada": { name: "Tonificante de papada con hilos", cash: 1_000_000 },
  "/lp/arrugas-y-flacidez-en-el-cuello": { name: "Lifting de cuello", cash: 990_000 },
  "/lp/escote": { name: "Lifting de escote", cash: 1_228_000 },
};
