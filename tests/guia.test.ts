import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AVISO, buscarGuia, estatisticasLeitura, ErroGuia, GLOSSARIO, TOPICOS,
} from "../src/guia.ts";
import { executarDemo } from "../src/demo.ts";

test("library has 8 compass topics, complete in en/pt/es", () => {
  assert.equal(TOPICOS.length, 8);
  assert.deepEqual(TOPICOS.map((x) => x.angle), [0, 45, 90, 135, 180, 225, 270, 315]);
  for (const tp of TOPICOS) {
    for (const lang of ["en", "pt", "es"] as const) {
      const x = tp.text[lang];
      assert.ok(x.title && x.summary && x.body.length === 2 && x.points.length === 3);
      assert.ok(x.keywords.length >= 4);
    }
  }
  assert.equal(GLOSSARIO.length, 8);
});

test("empty query returns all topics in compass order with library stats", () => {
  const r = buscarGuia({});
  assert.equal(r.lang, "en");
  assert.equal(r.results.length, 8);
  assert.equal(r.results[0].direction, "N");
  assert.equal(r.library.topics, 8);
  assert.equal(r.library.categories, 5);
  assert.ok(r.library.totalWords > 500);
  assert.ok(r.library.shortSentencePct > 50, "plain language: mostly short sentences");
});

test("keyword search ranks title/keyword matches first", () => {
  const r = buscarGuia({ query: "sleep worry" });
  assert.equal(r.results[0].id, "anxiety-and-sleep");
  assert.ok(r.results[0].score > r.results[1].score);
  assert.ok(r.results[0].matchedIn.includes("title"));
});

test("search is accent-insensitive in pt and es", () => {
  assert.equal(buscarGuia({ query: "insonia", lang: "pt" }).results[0].id, "anxiety-and-sleep");
  assert.equal(buscarGuia({ query: "corazon", lang: "es" }).results[0].id, "anxiety-in-the-body");
  assert.equal(buscarGuia({ query: "ajuda", lang: "pt" }).results[0].id, "when-to-seek-help");
});

test("category filter combines with query", () => {
  const r = buscarGuia({ query: "sleep worry", category: "daily-life" });
  assert.ok(r.results.every((x) => x.category === "daily-life"));
  assert.equal(r.results[0].id, "anxiety-and-sleep");
  assert.equal(buscarGuia({ category: "body" }).results.length, 2);
  assert.equal(buscarGuia({ category: "all" }).results.length, 8);
});

test("glossary is filtered by the query and localized", () => {
  const r = buscarGuia({ query: "crise", lang: "pt" });
  assert.ok(r.glossary.some((g) => g.id === "crisis" && g.term === "Crise"));
  assert.equal(buscarGuia({ lang: "es" }).glossary.length, 8);
});

test("reading statistics: words, short sentences, minutes", () => {
  const s = estatisticasLeitura("One short line. " +
    "This is a much longer sentence with quite a few more words inside it today yes indeed.");
  assert.equal(s.sentences, 2);
  assert.equal(s.shortSentences, 1);
  assert.equal(s.shortSentencePct, 50);
  assert.ok(s.words > 15 && s.readingMinutes >= 0);
  assert.deepEqual(estatisticasLeitura(""), {
    words: 0, sentences: 0, avgSentenceWords: 0,
    shortSentences: 0, shortSentencePct: 0, readingMinutes: 0,
  });
});

test("invalid input is rejected with a clear error", () => {
  assert.throws(() => buscarGuia(null), ErroGuia);
  assert.throws(() => buscarGuia([]), ErroGuia);
  assert.throws(() => buscarGuia({ lang: "fr" }), /lang must be en, pt or es/);
  assert.throws(() => buscarGuia({ category: "nope" }), /category must be one of/);
  assert.throws(() => buscarGuia({ query: "x".repeat(201) }), /too long/);
});

test("safety notice is strong and explicit in all 3 languages", () => {
  assert.match(AVISO.en, /does not diagnose/);
  assert.match(AVISO.en, /does not replace a mental-health professional/);
  assert.match(AVISO.en, /CVV 188/);
  assert.match(AVISO.pt, /não diagnostica/);
  assert.match(AVISO.pt, /não substitui um profissional de saúde mental/);
  assert.match(AVISO.pt, /CVV 188, gratuito, 24h/);
  assert.match(AVISO.es, /no diagnostica/);
  assert.match(AVISO.es, /no sustituye a un profesional de salud mental/);
  assert.match(AVISO.es, /CVV 188/);
  for (const lang of ["en", "pt", "es"] as const)
    assert.equal(buscarGuia({ lang }).safetyNotice, AVISO[lang]);
});

test("demo is deterministic with a fixed reference date", () => {
  const a = executarDemo("en");
  const b = executarDemo("en");
  assert.deepEqual(a, b);
  assert.equal(a.referenceDate, "2026-12-17");
  assert.equal(a.exampleSearch.results[0].id, "anxiety-and-sleep");
  assert.equal(executarDemo("pt").exampleSearch.results[0].id, "anxiety-and-sleep");
  assert.equal(executarDemo("es").exampleSearch.results[0].id, "anxiety-and-sleep");
});
