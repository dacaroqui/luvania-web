const comparisons = [
  { sheet: "rostro", rows: ["lineas-de-expresion", "ojeras", "flacidez-facial", "definicion-de-labios"] },
  { sheet: "perfil", rows: ["perfilamiento-mandibular", "papada", "arrugas-y-flacidez-en-el-cuello", "proyeccion-de-menton"] },
  { sheet: "piel", rows: ["escote", "manos", "flacidez-y-reduccion-de-grasa-en-brazos", "grasa-abdominal"] },
  { sheet: "cuerpo", rows: ["grasa-en-espalda", "flacidez-y-levantamiento-de-gluteos", "flacidez-y-reduccion-de-grasa-en-piernas", "hiperhidrosis"] },
  { sheet: "consulta", rows: ["bruxismo", "rejuvenecimiento-intimo", "detoxificacion"] },
];

export const interestComparisons = Object.fromEntries(
  comparisons.flatMap(({ sheet, rows }) => rows.map((slug, row) => [
    slug, { sheet, row, height: 256 * rows.length },
  ])),
);
