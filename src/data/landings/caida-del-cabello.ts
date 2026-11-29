import type { Landing } from "./types";

const landing: Landing = {
  slug: "caida-del-cabello",
  needId: "caida-cabello",
  treatmentSlug: "hair-loss",
  title: "Caída del cabello: valoración | Luvania",
  description: "¿Notas más pelo en el cepillo o menos volumen? Agenda una valoración por caída del cabello en Luvania, Bogotá.",
  heroKicker: "Valoración capilar en Bogotá",
  heroTitle: "¿Se te está cayendo más el pelo?",
  heroIntro: "Si ves más pelo en el cepillo, notas las entradas más marcadas o tienes menos volumen, podemos orientarte. En la valoración revisamos tu cuero cabelludo y hablamos de qué hacer.",
  promoFilter: "related",
  simulation: true,
  showPersonalSimulation: false,
  showResults: true,
  showDoctor: false,
  questions: [
    {
      id: "desde-cuando",
      prompt: "¿Hace cuánto empezaste a notar esta necesidad?",
      choices: [
        { id: "semanas", label: "Hace unas semanas" },
        { id: "meses", label: "Hace unos meses" },
        { id: "ano", label: "Más de un año" },
        { id: "no-se", label: "No estoy segura" },
      ],
    },
    {
      id: "zona",
      prompt: "¿En qué zona específica te gustaría enfocarte?",
      choices: [
        { id: "entradas", label: "Entradas" },
        { id: "coronilla", label: "Coronilla" },
        { id: "raya", label: "Zona superior" },
        { id: "parches", label: "Parches" },
        { id: "todo", label: "Todo el cuero" },
      ],
    },
    {
      id: "probado",
      prompt: "¿Qué cambios has probado y cómo te fue?",
      choices: [
        { id: "topico", label: "Champú o tónico" },
        { id: "suplemento", label: "Suplementos" },
        { id: "cabina", label: "Otro tratamiento en cabina" },
        { id: "nada", label: "Nada todavía" },
      ],
    },
    {
      id: "satisfecha",
      prompt: "¿Con qué cambio te sentirías satisfecha?",
      choices: [
        { id: "causa", label: "Entender la causa" },
        { id: "caida", label: "Mirar la caída que noto" },
        { id: "cuero", label: "Cuidar el cuero cabelludo" },
        { id: "no-se", label: "Aún no lo sé" },
      ],
    },
    {
      id: "cuando",
      prompt: "¿Cuándo te gustaría empezar?",
      choices: [
        { id: "semana", label: "Lo antes posible" },
        { id: "mes", label: "En el próximo mes" },
        { id: "tres", label: "Solo estoy explorando" },
      ],
    },
    {
      id: "decision",
      prompt: "¿Qué te ayudaría a tomar una decisión?",
      choices: [
        { id: "precio", label: "Ver el precio" },
        { id: "sede", label: "Saber la sede y el horario" },
        { id: "valoracion", label: "Una valoración sin compromiso" },
        { id: "hablar", label: "Hablar con alguien" },
      ],
    },
  ],
};

export default landing;
