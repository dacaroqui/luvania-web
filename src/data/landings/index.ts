import { forNeed, needPages } from "@/lib/hubs";
import caida from "./caida-del-cabello";
import promociones from "./promociones";
import { interestLandings } from "./intereses";
import { extraQuestions } from "./extra-needs";
import type { ExtraNeed, Landing } from "./types";

// Published interests in the order of the Intereses tab in the Luvania campaign catalog.
export const valuationInterests = [
  { slug: caida.slug, label: "Caída del cabello", image: "/tratamientos/hair-loss.webp" },
  ...interestLandings.map(({ slug, interest, image }) => ({ slug, label: interest, image })),
];

const interestPages: Landing[] = interestLandings.map((interest) => ({
  slug: interest.slug,
  needId: interest.slug,
  interest,
  treatmentSlug: interest.treatmentSlug,
  title: `${interest.interest} | Valoración en Luvania`,
  description: interest.review,
  heroKicker: "Valoración en Bogotá",
  heroTitle: interest.heroTitle,
  heroIntro: interest.intro,
  promoFilter: "related",
  simulation: false,
  showResults: false,
  showDoctor: false,
  questions: [
    {
      id: "zona",
      prompt: "¿Qué áreas te gustaría revisar?",
      choices: interest.areas.map((label, index) => ({ id: `area-${index + 1}`, label })),
    },
    {
      id: "desde-cuando",
      prompt: "¿Hace cuánto lo notas?",
      choices: [
        { id: "semanas", label: "Hace unas semanas" },
        { id: "meses", label: "Hace unos meses" },
        { id: "ano", label: "Más de un año" },
        { id: "no-se", label: "No lo sé" },
      ],
    },
    ...caida.questions.filter(({ id }) => id === "cuando"),
  ],
}));

const landings = [caida, promociones, ...interestPages];

export function allLandings(): Landing[] {
  return landings;
}

export function getLanding(slug: string) {
  return landings.find((item) => item.slug === slug);
}

export function extraNeedsFor(needId: string): ExtraNeed[] {
  return needPages.flatMap((need) => {
    if (need.slug === needId) return [];
    const questions = extraQuestions[need.slug];
    const treatments = forNeed(need.slug);
    if (treatments.length === 0) return [];
    if (!questions && need.slug !== "caida-cabello") return [];
    return [
      {
        id: need.slug,
        name: need.name,
        text: need.text,
        treatments: treatments.slice(0, 3).map((item) => item.name),
        questions: questions ?? [],
      },
    ];
  });
}
