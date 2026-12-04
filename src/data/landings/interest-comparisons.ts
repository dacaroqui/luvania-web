const comparisons = [
  { sheet: "rostro", rows: ["lineas-de-expresion", null, null, null] },
  { sheet: "perfil", rows: ["perfilamiento-mandibular", null, "arrugas-y-flacidez-en-el-cuello", null] },
  { sheet: "piel", rows: ["escote", "manos", null, null] },
  { sheet: "cuerpo", rows: [null, null, null, "hiperhidrosis"] },
  { sheet: "consulta", rows: [null, "rejuvenecimiento-intimo", "detoxificacion"] },
  { sheet: "contorno-perfil", rows: ["papada", "proyeccion-de-menton"] },
  { sheet: "detalle-rostro", rows: ["ojeras", "definicion-de-labios", "flacidez-facial"] },
  { sheet: "contorno-torso", rows: ["flacidez-y-reduccion-de-grasa-en-brazos", "grasa-abdominal", "grasa-en-espalda"] },
  { sheet: "contorno-piernas", rows: ["flacidez-y-levantamiento-de-gluteos", "flacidez-y-reduccion-de-grasa-en-piernas"] },
  { sheet: "bruxismo", rows: ["bruxismo"], tileWidth: 768, tileHeight: 512 },
];

export const interestComparisons = Object.fromEntries(
  comparisons.flatMap(({ sheet, rows, tileWidth = 384, tileHeight = 256 }) =>
    rows.flatMap((slug, row) => slug ? [[slug, { sheet, row, tileWidth, tileHeight, height: tileHeight * rows.length }] as const] : []),
  ),
);
