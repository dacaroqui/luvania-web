const comparisons = [
  { sheet: "rostro", rows: ["lineas-de-expresion", "ojeras", "flacidez-facial", "definicion-de-labios"] },
  { sheet: "perfil", rows: ["perfilamiento-mandibular", "papada", "arrugas-y-flacidez-en-el-cuello", "proyeccion-de-menton"] },
  { sheet: "piel", rows: ["escote", "manos", "flacidez-y-reduccion-de-grasa-en-brazos", "grasa-abdominal"] },
  { sheet: "cuerpo", rows: ["grasa-en-espalda", "flacidez-y-levantamiento-de-gluteos", "flacidez-y-reduccion-de-grasa-en-piernas", "hiperhidrosis"] },
  { sheet: "consulta", rows: [null, "rejuvenecimiento-intimo", "detoxificacion"] },
  { sheet: "bruxismo", rows: ["bruxismo"], tileWidth: 768, tileHeight: 512 },
];

export const interestComparisons = Object.fromEntries(
  comparisons.flatMap(({ sheet, rows, tileWidth = 384, tileHeight = 256 }) =>
    rows.flatMap((slug, row) => slug ? [[slug, { sheet, row, tileWidth, tileHeight, height: tileHeight * rows.length }] as const] : []),
  ),
);
