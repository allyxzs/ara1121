// demo.ts — deterministic offline demo: fixed library, fixed date,
// fixed example searches. No personal data, no diagnosis, no scoring.
import { buscarGuia } from "./guia.ts";
import type { Lang, ResultadoGuia } from "./guia.ts";

export const DATA_REFERENCIA = "2026-12-17";

export interface Demo {
  referenceDate: string;
  lang: Lang;
  overview: ResultadoGuia;
  exampleSearch: ResultadoGuia;
}

const BUSCA_EXEMPLO: Record<Lang, string> = {
  en: "sleep worry", pt: "sono preocupação", es: "sueño preocupación",
};

export function executarDemo(lang: Lang = "en"): Demo {
  return {
    referenceDate: DATA_REFERENCIA,
    lang,
    overview: buscarGuia({ lang }),
    exampleSearch: buscarGuia({ query: BUSCA_EXEMPLO[lang], lang }),
  };
}

const ROTULOS: Record<Lang, Record<string, string>> = {
  en: { title: "Anxiety Guide — demo (plain-language library)", topics: "Topics",
    categories: "Categories", glossary: "Glossary terms", words: "words",
    minutes: "min of reading", short: "short sentences", compass: "Compass directions",
    search: "Example search", score: "score", note: "Note" },
  pt: { title: "Guia de Ansiedade — demo (biblioteca em linguagem simples)", topics: "Temas",
    categories: "Categorias", glossary: "Termos do glossário", words: "palavras",
    minutes: "min de leitura", short: "frases curtas", compass: "Direções da bússola",
    search: "Busca de exemplo", score: "pontos", note: "Nota" },
  es: { title: "Guía de Ansiedad — demo (biblioteca en lenguaje sencillo)", topics: "Temas",
    categories: "Categorías", glossary: "Términos del glosario", words: "palabras",
    minutes: "min de lectura", short: "frases cortas", compass: "Direcciones de la brújula",
    search: "Búsqueda de ejemplo", score: "puntos", note: "Nota" },
};

export function relatorioDemo(demo: Demo = executarDemo()): string {
  const r = ROTULOS[demo.lang];
  const o = demo.overview;
  const lines = [
    `ARA 1121 ${r.title} (${demo.referenceDate})`,
    `${r.topics}: ${o.library.topics} · ${r.categories}: ${o.library.categories} · ` +
      `${r.glossary}: ${o.library.glossaryTerms}`,
    `${o.library.totalWords} ${r.words} · ${o.library.totalReadingMinutes} ${r.minutes} · ` +
      `${o.library.shortSentencePct}% ${r.short}`,
    "",
    `${r.compass}:`,
    ...o.results.map((x) =>
      `  ${x.direction.padEnd(3)} ${String(x.angle).padStart(3)}°  ${x.title} ` +
      `(${x.reading.words} ${r.words}, ${x.reading.readingMinutes} min)`),
    "",
    `${r.search}: "${demo.exampleSearch.query}"`,
    ...demo.exampleSearch.results.map((x) =>
      `  [${r.score} ${x.score}] ${x.direction} ${x.title} — ${x.summary}`),
    "",
    `${r.note}: ${o.safetyNotice}`,
  ];
  return lines.join("\n") + "\n";
}

export function relatorioBusca(resultado: ResultadoGuia, titulo: string): string {
  const r = ROTULOS[resultado.lang];
  const lines = [
    `ARA 1121 — ${titulo} (${DATA_REFERENCIA})`,
    `${r.topics}: ${resultado.results.length}/${resultado.totalTopics}` +
      (resultado.query ? ` · query "${resultado.query}"` : "") +
      (resultado.category ? ` · category ${resultado.category}` : ""),
    "",
    ...resultado.results.flatMap((x) => [
      `  ${x.direction.padEnd(3)} ${x.title} [${r.score} ${x.score}]`,
      `      ${x.summary}`,
      `      ${x.reading.words} ${r.words} · ${x.reading.readingMinutes} min · ` +
        `${x.reading.shortSentencePct}% ${r.short}`,
    ]),
    "",
    `${r.glossary}: ${resultado.glossary.map((g) => g.term).join(", ") || "—"}`,
    "",
    `${r.note}: ${resultado.safetyNotice}`,
  ];
  return lines.join("\n") + "\n";
}
