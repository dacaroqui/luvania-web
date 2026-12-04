export type CommercialEvent = {
  slug: string;
  name: string;
  start: string;
  end?: string;
  hours?: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  participation: string[];
  question: { title: string; answer: string };
};

export const commercialEvents: CommercialEvent[] = [
  {
    slug: "madrugon-navideno",
    name: "Madrugón navideño",
    start: "2026-12-07",
    end: "2026-12-08",
    hours: "De 10:00 a. m. a 7:30 p. m.",
    summary: "Una jornada para conocer el Glow Navideño, visitar Luvania por primera vez o invitar a alguien nuevo.",
    description: "El 7 y 8 de diciembre, Luvania recibe a quienes nos visitan por primera vez con una sesión de rejuvenecimiento facial de bienvenida sin costo, previa valoración. Si ya eres paciente, puedes invitar a alguien que nunca haya visitado una sede y participar con esa persona en la dinámica de referidos.",
    image: "/images/eventos/madrugon-navideno.webp",
    imageAlt: "Café y un obsequio con cinta coral en la luz de la mañana",
    participation: [
      "Contacta a tu sede y menciona el Madrugón. Indica si será tu primera visita o si vas a referir a alguien.",
      "Antes de ir, consulta con la sede cómo agendar y qué condiciones aplican si vas con un referido.",
      "Acude el 7 u 8 de diciembre, entre las 10:00 a. m. y las 7:30 p. m. Solicita en recepción el código QR para validar tu participación.",
    ],
    question: {
      title: "¿Puedo participar si ya soy paciente de Luvania?",
      answer: "La jornada contempla una dinámica de referidos para pacientes que inviten a alguien nuevo. Confirma con tu sede cómo registrar la visita y qué beneficio corresponde a cada persona.",
    },
  },
  {
    slug: "fuerzas-militares",
    name: "Jornada Fuerzas Militares",
    start: "2026-12-12",
    summary: "Una jornada dirigida a integrantes de las Fuerzas Militares para conocer opciones de valoración facial y de cuello.",
    description: "La jornada del 12 de diciembre es un espacio para consultar por la valoración estética de rostro y cuello. Si haces parte de las Fuerzas Militares, puedes conversar con Luvania sobre lo que te gustaría revisar y conocer las opciones de atención de la jornada.",
    image: "/images/eventos/fuerzas-militares.webp",
    imageAlt: "Invitación color marfil con cinta verde oliva sobre una mesa de madera",
    participation: [
      "Contacta a Luvania y menciona la Jornada Fuerzas Militares del 12 de diciembre.",
      "Pregunta por el lugar, el horario, la disponibilidad y los requisitos de acceso antes de desplazarte.",
      "Si te interesa una valoración, indica qué zona quieres revisar. El equipo te explicará cómo continuar.",
    ],
    question: {
      title: "¿La jornada incluye un procedimiento?",
      answer: "Consulta con Luvania qué actividades y beneficios corresponden a la jornada. La valoración permite revisar tu caso antes de decidir sobre un procedimiento.",
    },
  },
  {
    slug: "novenas-y-primaton",
    name: "Novenas y Primatón",
    start: "2026-12-14",
    end: "2026-12-25",
    summary: "Una campaña de Navidad para conocer beneficios de temporada y planear cómo aprovechar tu prima.",
    description: "Novenas y Primatón reúne contenidos navideños de Luvania con una campaña para quienes quieren destinar parte de su prima a un tratamiento. Entre el 14 y el 25 de diciembre puedes consultar qué alternativas hay para el tratamiento que te interesa y cómo acceder a ellas.",
    image: "/images/eventos/novenas-y-primaton.webp",
    imageAlt: "Velas encendidas y un regalo de Navidad entre ramas verdes",
    participation: [
      "Elige el tratamiento que quieres consultar y contacta a tu sede mencionando Primatón.",
      "Pide la fecha exacta del beneficio, el precio y las condiciones para el tratamiento que te interesa.",
      "Solicita una valoración para que el equipo te oriente y puedas decidir con la información completa.",
    ],
    question: {
      title: "¿Los beneficios aplican todos los días del 14 al 25?",
      answer: "El 14 al 25 de diciembre es el periodo de la campaña. Consulta en tu sede los días, tratamientos y condiciones de cada beneficio antes de reservar.",
    },
  },
];

export function commercialEventPath(slug: string) {
  return `/eventos/${slug}`;
}
