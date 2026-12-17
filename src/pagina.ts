// pagina.ts — trilingual calm-compass page (EN default, PT, ES).
// Hero: a circular compass whose needle turns to the chosen topic's
// direction. Indigo/cyan premium dark dashboard, glass cards, pills,
// big numbers. No external resources, no CDN, no telemetry.
import { AVISO, CATEGORIAS, GLOSSARIO, TOPICOS } from "./guia.ts";

export const DICIONARIOS = {
  en: {
    title: "ARA 1121 · Anxiety Guide",
    subtitle: "A calm compass: anxiety explained in plain, gentle words — pick a direction, read at your pace.",
    safetyTitle: "Please read first",
    safety: AVISO.en,
    searchLabel: "Search the guide",
    searchPlaceholder: "Try: sleep, heart, work, help…",
    searchBtn: "Search",
    all: "All directions",
    cat_understanding: "Understanding",
    cat_body: "Body",
    cat_mind: "Mind",
    cat_daily: "Daily life",
    cat_support: "Support",
    topics: "Topics",
    categories: "Categories",
    glossaryTerms: "Glossary terms",
    readingMin: "Minutes of reading",
    shortSentences: "Short sentences",
    words: "words",
    minutes: "min",
    direction: "Direction",
    keyPoints: "In short",
    glossary: "Simple glossary",
    results: "Directions found",
    noResults: "No topic matches that search yet. Try another word, like sleep or help.",
    score: "match",
    compassHint: "Tap a topic and the needle turns to its direction.",
    footer: "Local and private · 127.0.0.1:11210 · Educational only — not a diagnosis, not a test, no promise of cure.",
    langLabel: "Language",
  },
  pt: {
    title: "ARA 1121 · Guia de Ansiedade",
    subtitle: "Uma bússola calma: ansiedade explicada em palavras simples e gentis — escolha uma direção e leia no seu ritmo.",
    safetyTitle: "Leia primeiro, por favor",
    safety: AVISO.pt,
    searchLabel: "Buscar no guia",
    searchPlaceholder: "Tente: sono, coração, trabalho, ajuda…",
    searchBtn: "Buscar",
    all: "Todas as direções",
    cat_understanding: "Entendendo",
    cat_body: "Corpo",
    cat_mind: "Mente",
    cat_daily: "Vida diária",
    cat_support: "Apoio",
    topics: "Temas",
    categories: "Categorias",
    glossaryTerms: "Termos do glossário",
    readingMin: "Minutos de leitura",
    shortSentences: "Frases curtas",
    words: "palavras",
    minutes: "min",
    direction: "Direção",
    keyPoints: "Em resumo",
    glossary: "Glossário simples",
    results: "Direções encontradas",
    noResults: "Nenhum tema combina com essa busca ainda. Tente outra palavra, como sono ou ajuda.",
    score: "relevância",
    compassHint: "Toque em um tema e a agulha gira para a direção dele.",
    footer: "Local e privado · 127.0.0.1:11210 · Só educativo — não é diagnóstico, não é teste, sem promessa de cura.",
    langLabel: "Idioma",
  },
  es: {
    title: "ARA 1121 · Guía de Ansiedad",
    subtitle: "Una brújula tranquila: la ansiedad explicada con palabras sencillas y amables — elige una dirección y lee a tu ritmo.",
    safetyTitle: "Lee esto primero, por favor",
    safety: AVISO.es,
    searchLabel: "Buscar en la guía",
    searchPlaceholder: "Prueba: sueño, corazón, trabajo, ayuda…",
    searchBtn: "Buscar",
    all: "Todas las direcciones",
    cat_understanding: "Comprender",
    cat_body: "Cuerpo",
    cat_mind: "Mente",
    cat_daily: "Vida diaria",
    cat_support: "Apoyo",
    topics: "Temas",
    categories: "Categorías",
    glossaryTerms: "Términos del glosario",
    readingMin: "Minutos de lectura",
    shortSentences: "Frases cortas",
    words: "palabras",
    minutes: "min",
    direction: "Dirección",
    keyPoints: "En resumen",
    glossary: "Glosario sencillo",
    results: "Direcciones encontradas",
    noResults: "Ningún tema coincide con esa búsqueda todavía. Prueba otra palabra, como sueño o ayuda.",
    score: "relevancia",
    compassHint: "Toca un tema y la aguja gira hacia su dirección.",
    footer: "Local y privado · 127.0.0.1:11210 · Solo educativo — no es un diagnóstico, no es una prueba, sin promesa de cura.",
    langLabel: "Idioma",
  },
} as const;

const DADOS = {
  categories: [...CATEGORIAS],
  topics: TOPICOS,
  glossary: GLOSSARIO,
};

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  const dados = JSON.stringify(DADOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1121 · Anxiety Guide</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    background: radial-gradient(900px 500px at 85% -10%, #2e2a72 0%, transparent 60%),
      radial-gradient(800px 520px at -10% 110%, #083344 0%, transparent 55%), #0b0f24;
    color:#eef2ff; min-height:100vh; }
  .wrap { max-width:1180px; margin:0 auto; padding:28px 20px 44px; }
  header { display:flex; flex-wrap:wrap; gap:16px; align-items:flex-start; justify-content:space-between; }
  h1 { margin:0; font-size:clamp(28px,4.5vw,44px); letter-spacing:-.02em; }
  h1 .grad { background:linear-gradient(90deg,#a5b4fc,#22d3ee); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .sub { color:#a5b0dd; max-width:640px; margin:8px 0 0; line-height:1.55; }
  .lang { display:flex; gap:6px; padding:6px; border-radius:999px; background:rgba(255,255,255,.06);
    border:1px solid rgba(165,180,252,.35); backdrop-filter: blur(10px); }
  .lang button { border:0; cursor:pointer; padding:8px 16px; border-radius:999px; font-weight:700;
    background:transparent; color:#a5b0dd; font-size:14px; }
  .lang button.on { background:linear-gradient(90deg,#6366f1,#06b6d4); color:#fff; box-shadow:0 0 18px rgba(34,211,238,.45); }
  .safety { margin-top:22px; border-radius:20px; padding:18px 20px; line-height:1.6;
    background:linear-gradient(135deg, rgba(99,102,241,.22), rgba(6,182,212,.14));
    border:1px solid rgba(103,232,249,.45); backdrop-filter: blur(12px); }
  .safety b { color:#67e8f9; display:block; margin-bottom:4px; font-size:15px; letter-spacing:.04em; text-transform:uppercase; }
  .grid { display:grid; grid-template-columns: minmax(300px,420px) 1fr; gap:20px; margin-top:22px; align-items:start; }
  @media (max-width:860px){ .grid{ grid-template-columns:1fr; } }
  .card { background:rgba(255,255,255,.055); border:1px solid rgba(165,180,252,.28);
    border-radius:24px; padding:22px; backdrop-filter: blur(14px);
    box-shadow:0 18px 44px rgba(0,0,0,.38); }
  .compassBox { text-align:center; }
  .compassBox svg { width:min(330px,80vw); height:auto; }
  #needle { transform-origin:150px 150px; transition:transform 1.1s cubic-bezier(.22,1.4,.36,1); }
  .hint { color:#93a5d8; font-size:14px; margin:10px 0 0; }
  .nowDir { font-size:44px; font-weight:800; line-height:1; margin-top:12px;
    background:linear-gradient(90deg,#a5b4fc,#22d3ee); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(128px,1fr)); gap:14px; margin-top:20px; }
  .stat { background:rgba(255,255,255,.055); border:1px solid rgba(165,180,252,.25); border-radius:20px; padding:16px; backdrop-filter:blur(12px); }
  .stat .n { font-size:36px; font-weight:800; color:#c7d2fe; }
  .stat .n span { color:#22d3ee; }
  .stat .l { color:#93a5d8; font-size:13px; margin-top:2px; }
  .searchRow { display:flex; flex-wrap:wrap; gap:10px; margin-top:6px; }
  .searchRow input { flex:1 1 220px; min-width:0; padding:14px 18px; border-radius:999px; font-size:16px;
    border:1px solid rgba(165,180,252,.4); background:rgba(11,15,36,.65); color:#eef2ff; outline:none; }
  .searchRow input:focus { border-color:#22d3ee; box-shadow:0 0 0 3px rgba(34,211,238,.25); }
  .searchRow button { border:0; cursor:pointer; padding:14px 26px; border-radius:999px; font-weight:800; font-size:15px;
    background:linear-gradient(90deg,#6366f1,#06b6d4); color:#fff; box-shadow:0 8px 24px rgba(99,102,241,.45); }
  .pills { display:flex; flex-wrap:wrap; gap:8px; margin:16px 0 4px; }
  .pills button { border:1px solid rgba(165,180,252,.4); cursor:pointer; padding:8px 16px; border-radius:999px;
    background:rgba(255,255,255,.05); color:#c7d2fe; font-weight:600; font-size:14px; }
  .pills button.on { background:linear-gradient(90deg,#4f46e5,#0891b2); color:#fff; border-color:transparent; }
  .topics { display:grid; grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:14px; margin-top:16px; }
  .topic { text-align:left; cursor:pointer; border-radius:20px; padding:18px; color:#eef2ff;
    background:rgba(255,255,255,.05); border:1px solid rgba(165,180,252,.25); backdrop-filter:blur(10px); }
  .topic:hover { border-color:rgba(103,232,249,.7); }
  .topic.on { border-color:#22d3ee; box-shadow:0 0 0 2px rgba(34,211,238,.35), 0 14px 34px rgba(0,0,0,.4); }
  .topic .dir { display:inline-block; padding:3px 12px; border-radius:999px; font-size:12px; font-weight:800;
    background:linear-gradient(90deg,rgba(99,102,241,.55),rgba(6,182,212,.55)); color:#fff; }
  .topic h3 { margin:10px 0 6px; font-size:18px; }
  .topic p { margin:0; color:#a5b0dd; font-size:14px; line-height:1.55; }
  .topic .meta { margin-top:12px; color:#67e8f9; font-size:13px; font-weight:600; }
  .detail h2 { margin:0 0 8px; font-size:28px; }
  .detail .sum { color:#c7d2fe; line-height:1.6; font-size:16px; }
  .detail p.body { color:#dbe4ff; line-height:1.75; }
  .detail ul { line-height:1.7; color:#dbe4ff; padding-left:22px; }
  .detail h4 { color:#67e8f9; text-transform:uppercase; letter-spacing:.06em; font-size:13px; margin:20px 0 6px; }
  .gloss { display:grid; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:14px; margin-top:14px; }
  .term { border-radius:18px; padding:16px; background:rgba(255,255,255,.045); border:1px solid rgba(165,180,252,.22); }
  .term b { color:#a5b4fc; }
  .term p { margin:6px 0 0; color:#a5b0dd; font-size:14px; line-height:1.55; }
  h2.sec { margin:30px 0 4px; font-size:24px; }
  .empty { color:#93a5d8; padding:18px 4px; line-height:1.6; }
  footer { color:#7282b8; font-size:13px; margin-top:34px; line-height:1.6; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1 id="title"></h1>
      <p class="sub" id="subtitle"></p>
    </div>
    <nav class="lang" id="langBox" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <section class="safety"><b id="safetyTitle"></b><span id="safety"></span></section>

  <div class="stats" id="stats"></div>

  <div class="grid">
    <section class="card compassBox">
      <svg viewBox="0 0 300 300" role="img" aria-label="Calm compass">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#818cf8"/><stop offset="1" stop-color="#22d3ee"/>
          </linearGradient>
        </defs>
        <circle cx="150" cy="150" r="142" fill="rgba(255,255,255,0.04)" stroke="url(#ring)" stroke-width="3"/>
        <circle cx="150" cy="150" r="112" fill="none" stroke="rgba(165,180,252,0.35)" stroke-width="1"/>
        <g id="ticks"></g>
        <g id="dirLabels" font-family="system-ui,sans-serif" font-size="17" font-weight="bold" fill="#c7d2fe" text-anchor="middle"></g>
        <g id="needle">
          <polygon points="150,42 163,150 137,150" fill="#22d3ee"/>
          <polygon points="150,258 163,150 137,150" fill="#6366f1" opacity="0.85"/>
        </g>
        <circle cx="150" cy="150" r="13" fill="#0b0f24" stroke="#67e8f9" stroke-width="3"/>
      </svg>
      <div class="nowDir" id="nowDir">N · 0°</div>
      <p class="hint" id="compassHint"></p>
    </section>

    <section class="card">
      <label for="q" id="searchLabel" style="font-weight:700"></label>
      <div class="searchRow">
        <input id="q" type="search" autocomplete="off">
        <button type="button" id="searchBtn"></button>
      </div>
      <div class="pills" id="pills"></div>
      <p class="hint" id="resultsLine"></p>
      <div class="topics" id="topics"></div>
      <p class="empty" id="empty" hidden></p>
    </section>
  </div>

  <section class="card detail" id="detail" style="margin-top:20px"></section>

  <h2 class="sec" id="glossaryTitle"></h2>
  <div class="gloss" id="glossary"></div>

  <footer id="footer"></footer>
</div>

<script id="i18n-data" type="application/json">${i18n}</script>
<script id="guide-data" type="application/json">${dados}</script>
<script>
"use strict";
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var DATA = JSON.parse(document.getElementById("guide-data").textContent);
var lang = localStorage.getItem("ara1121-lang") || "en";
if (!I18N[lang]) lang = "en";
var category = "all";
var query = "";
var selectedId = DATA.topics[0].id;

function t(key) { return I18N[lang][key]; }
function norm(s) {
  return s.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
}
function catLabel(c) {
  return t(c === "daily-life" ? "cat_daily" : "cat_" + c);
}
function wordsOf(text) { return text.split(/\\s+/).filter(Boolean).length; }
function reading(topic) {
  var x = topic.text[lang];
  var full = [x.summary].concat(x.body, x.points).join(" ");
  var words = wordsOf(full);
  return { words: words, minutes: Math.round(words / 180 * 10) / 10 };
}
function score(topic) {
  var terms = norm(query).split(/\\s+/).filter(Boolean);
  if (!terms.length) return 0;
  var x = topic.text[lang], s = 0;
  terms.forEach(function (term) {
    if (norm(x.title).indexOf(term) >= 0) s += 5;
    if (x.keywords.some(function (k) { return norm(k).indexOf(term) >= 0; })) s += 4;
    if (norm(topic.category).indexOf(term) >= 0) s += 3;
    if (norm(x.summary).indexOf(term) >= 0) s += 2;
    if (norm(x.body.concat(x.points).join(" ")).indexOf(term) >= 0) s += 1;
  });
  return s;
}
function visibleTopics() {
  return DATA.topics
    .filter(function (tp) { return category === "all" || tp.category === category; })
    .map(function (tp) { return { topic: tp, score: score(tp) }; })
    .filter(function (r) { return !query.trim() || r.score > 0; })
    .sort(function (a, b) { return b.score - a.score || a.topic.angle - b.topic.angle; });
}
function el(id) { return document.getElementById(id); }
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function drawCompass() {
  var ticks = "", labels = "";
  var dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  for (var i = 0; i < 72; i++) {
    var a = i * 5 * Math.PI / 180, big = i % 9 === 0;
    var r1 = big ? 122 : 132;
    ticks += '<line x1="' + (150 + r1 * Math.sin(a)) + '" y1="' + (150 - r1 * Math.cos(a)) +
      '" x2="' + (150 + 140 * Math.sin(a)) + '" y2="' + (150 - 140 * Math.cos(a)) +
      '" stroke="' + (big ? "#67e8f9" : "rgba(165,180,252,0.4)") + '" stroke-width="' + (big ? 3 : 1) + '"/>';
  }
  dirs.forEach(function (d, i) {
    var a = i * 45 * Math.PI / 180;
    labels += '<text x="' + (150 + 98 * Math.sin(a)) + '" y="' + (156 - 98 * Math.cos(a)) + '">' + d + "</text>";
  });
  el("ticks").innerHTML = ticks;
  el("dirLabels").innerHTML = labels;
}

function render() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = t("title");
  var parts = t("title").split("·");
  el("title").innerHTML = esc(parts[0].trim()) + ' · <span class="grad">' + esc((parts[1] || "").trim()) + "</span>";
  el("subtitle").textContent = t("subtitle");
  el("safetyTitle").textContent = t("safetyTitle");
  el("safety").textContent = t("safety");
  el("searchLabel").textContent = t("searchLabel");
  el("q").placeholder = t("searchPlaceholder");
  el("searchBtn").textContent = t("searchBtn");
  el("compassHint").textContent = t("compassHint");
  el("glossaryTitle").textContent = t("glossary");
  el("footer").textContent = t("footer");
  el("langBox").setAttribute("aria-label", t("langLabel"));
  document.querySelectorAll("#langBox button").forEach(function (b) {
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });

  var totalWords = 0, shortCount = 0, sentCount = 0;
  DATA.topics.forEach(function (tp) {
    var x = tp.text[lang];
    var full = [x.summary].concat(x.body, x.points).join(" ");
    totalWords += wordsOf(full);
    full.split(/[.!?…]+/).forEach(function (f) {
      var n = wordsOf(f.trim());
      if (n > 0) { sentCount++; if (n <= 15) shortCount++; }
    });
  });
  var stats = [
    [String(DATA.topics.length), t("topics")],
    [String(DATA.categories.length), t("categories")],
    [String(DATA.glossary.length), t("glossaryTerms")],
    [(Math.round(totalWords / 180 * 10) / 10) + "<span> " + t("minutes") + "</span>", t("readingMin")],
    [Math.round(shortCount / sentCount * 100) + "<span>%</span>", t("shortSentences")]
  ];
  el("stats").innerHTML = stats.map(function (s) {
    return '<div class="stat"><div class="n">' + s[0] + '</div><div class="l">' + esc(s[1]) + "</div></div>";
  }).join("");

  var pills = ["all"].concat(DATA.categories);
  el("pills").innerHTML = pills.map(function (c) {
    var label = c === "all" ? t("all") : catLabel(c);
    return '<button type="button" data-cat="' + c + '"' + (c === category ? ' class="on"' : "") + ">" + esc(label) + "</button>";
  }).join("");
  document.querySelectorAll("#pills button").forEach(function (b) {
    b.addEventListener("click", function () { category = b.getAttribute("data-cat"); render(); });
  });

  var rows = visibleTopics();
  el("resultsLine").textContent = t("results") + ": " + rows.length + " / " + DATA.topics.length;
  el("empty").hidden = rows.length > 0;
  el("empty").textContent = t("noResults");
  el("topics").innerHTML = rows.map(function (r) {
    var x = r.topic.text[lang], rd = reading(r.topic);
    return '<button type="button" class="topic' + (r.topic.id === selectedId ? " on" : "") +
      '" data-id="' + r.topic.id + '"><span class="dir">' + r.topic.direction + " · " + r.topic.angle + "°</span>" +
      "<h3>" + esc(x.title) + "</h3><p>" + esc(x.summary) + "</p>" +
      '<div class="meta">' + esc(catLabel(r.topic.category)) + " · " + rd.words + " " + t("words") +
      " · " + rd.minutes + " " + t("minutes") +
      (query.trim() ? " · " + t("score") + " " + r.score : "") + "</div></button>";
  }).join("");
  document.querySelectorAll(".topic").forEach(function (b) {
    b.addEventListener("click", function () { selectedId = b.getAttribute("data-id"); render(); });
  });

  var sel = DATA.topics.filter(function (tp) { return tp.id === selectedId; })[0] || DATA.topics[0];
  var sx = sel.text[lang], srd = reading(sel);
  el("needle").style.transform = "rotate(" + sel.angle + "deg)";
  el("nowDir").textContent = sel.direction + " · " + sel.angle + "°";
  el("detail").innerHTML =
    '<span class="dir" style="display:inline-block;padding:3px 12px;border-radius:999px;font-size:12px;font-weight:800;background:linear-gradient(90deg,rgba(99,102,241,.55),rgba(6,182,212,.55))">' +
    t("direction") + " " + sel.direction + " · " + sel.angle + "° · " + esc(catLabel(sel.category)) + " · " +
    srd.words + " " + t("words") + " · " + srd.minutes + " " + t("minutes") + "</span>" +
    "<h2>" + esc(sx.title) + '</h2><p class="sum">' + esc(sx.summary) + "</p>" +
    sx.body.map(function (p) { return '<p class="body">' + esc(p) + "</p>"; }).join("") +
    "<h4>" + esc(t("keyPoints")) + "</h4><ul>" +
    sx.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";

  var terms = norm(query).split(/\\s+/).filter(Boolean);
  var gloss = DATA.glossary.filter(function (g) {
    return !terms.length || terms.some(function (term) {
      return norm(g.term[lang]).indexOf(term) >= 0 || norm(g.definition[lang]).indexOf(term) >= 0;
    });
  });
  el("glossary").innerHTML = gloss.map(function (g) {
    return '<div class="term"><b>' + esc(g.term[lang]) + "</b><p>" + esc(g.definition[lang]) + "</p></div>";
  }).join("");
}

document.querySelectorAll("#langBox button").forEach(function (b) {
  b.addEventListener("click", function () {
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1121-lang", lang);
    render();
  });
});
function doSearch() { query = el("q").value; render(); }
el("searchBtn").addEventListener("click", doSearch);
el("q").addEventListener("input", doSearch);
el("q").addEventListener("keydown", function (e) { if (e.key === "Enter") doSearch(); });
drawCompass();
render();
</script>
</body>
</html>
`;
}
