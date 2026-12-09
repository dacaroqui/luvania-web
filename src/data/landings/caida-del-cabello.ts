import type { Landing } from "./types";

const landing: Landing = {
  slug: "caida-del-cabello",
  needId: "caida-cabello",
  treatmentSlug: "hair-loss",
  title: "Caída del cabello: valoración | Luvania",
  description: "¿Notas más pelo en el cepillo o menos volumen? Agenda una valoración por caída del cabello en Luvania, Bogotá.",
  heroKicker: "Valoración capilar en Bogotá",
  heroTitle: "¿Se te está cayendo más el pelo?",
  heroIntro: "Revisamos tu cuero cabelludo y te orientamos.",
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
        { id: "entradas", label: "Frente y entradas" },
        { id: "raya", label: "Raya central" },
        { id: "coronilla", label: "Coronilla" },
        { id: "todo", label: "Pérdida generalizada" },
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
        { id: "precio", label: "Consultar el precio" },
        { id: "sede", label: "Saber la sede y el horario" },
        { id: "valoracion", label: "Una valoración sin compromiso" },
        { id: "hablar", label: "Hablar con alguien" },
      ],
    },
  ],
};

export default landing;

export const capillaryOverview = [
  {
    id: "que-es",
    title: "Qué revisamos",
    text: "Conversamos sobre cuándo empezó la caída y observamos el cuero cabelludo. Revisamos las zonas donde has notado el cambio y qué has probado hasta ahora.",
    icon: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Zm9 2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
  },
  {
    id: "beneficios",
    title: "Qué te llevas",
    text: "Una explicación de las opciones para tu caso, qué podrías esperar de cada una y si conviene consultar con dermatología antes de empezar.",
    icon: "M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M9 4h6v3H9V4Zm0 9 3 3 8-8"
  },
  {
    id: "para-quien",
    title: "Cuándo consultar",
    text: "Si notas más pelo al peinarte, entradas más marcadas, una raya central más ancha o menos volumen en la coronilla o en todo el cabello.",
    icon: "M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 8v-1a6 6 0 0 1 12 0v1M4 8V5h3m13 3V5h-3"
  }
];

export const capillaryFaqs = [
  {
    q: "¿Qué pasa en la primera valoración capilar?",
    a: "Te preguntamos desde cuándo notas la caída, en qué zonas se ve más y qué productos o tratamientos has usado. Al revisar el cuero cabelludo, te explicamos qué opciones podrían tener sentido para ti. Si el cambio requiere un diagnóstico médico, te orientamos para que consultes con dermatología."
  },
  {
    q: "¿Cuánto tarda en verse un cambio y cuántas sesiones necesito?",
    a: "Depende de la causa, del tipo de caída y de la opción que se indique. Cuando hay respuesta, los cambios visibles suelen tomar meses. En la valoración podrás preguntar cuándo tendría sentido revisar la evolución y cuántas sesiones podría requerir tu caso."
  },
  {
    q: "¿Puede volver a crecer pelo en una zona que lleva tiempo sin cabello?",
    a: "Depende de la causa y de si los folículos aún pueden producir pelo. Dos zonas que se ven parecidas pueden responder de forma distinta. Si la zona lleva tiempo sin cabello, una evaluación dermatológica puede ayudar a aclarar qué opciones existen y qué resultados serían realistas."
  },
  {
    q: "¿Duele la valoración o el procedimiento?",
    a: "La valoración empieza con una conversación y una revisión del cuero cabelludo. Si después se considera un procedimiento, la sensación depende de la técnica. Si se plantea una microinyección, pide que te expliquen qué podrías sentir, los riesgos y qué cuidados necesitarías."
  },
  {
    q: "¿Cuándo conviene consultar primero con dermatología?",
    a: "Si la caída apareció de repente, en zonas redondas sin pelo o junto con dolor, ardor o picazón intensa en el cuero cabelludo, prioriza una consulta dermatológica. Esos cambios ayudan a orientar qué se debe investigar."
  },
  {
    q: "¿La valoración incluye la promoción de Pérdida de cabello?",
    a: "La valoración sirve para revisar tu caso y orientar el siguiente paso. Si llegaste por la oferta «Pérdida de cabello», confirma con la sede qué incluye, cuántas sesiones contempla, el precio y hasta cuándo aplica."
  }
];
