# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1121 Anxiety Guide (Guia de Ansiedade), family
  11xx Pessoas, Cuidado & Bem-Estar.
- Plain-language educational library: 8 compass topics (what anxiety
  is, body, worried thoughts, sleep, work and study, intense feelings,
  myths and facts, when to seek help), 8-term simple glossary, ranked
  keyword/category search (accent-insensitive) and reading statistics
  (words, short sentences, minutes). Educational only: no diagnosis, no
  test, no promise of cure, does not replace a mental-health
  professional; crisis guidance with CVV 188 (Brazil) in EN/PT/ES.
- CLI: `demo`, `guide <consulta.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es`.
- Local API on 127.0.0.1:11210 (`/api/health`, `/api/demo`,
  `POST /api/guide`) and a trilingual calm-compass page (EN default,
  PT, ES) whose needle turns to the chosen topic's direction, with a
  saved language preference.
- Deterministic demo (fixed library, 2026-12-17) and chart.
