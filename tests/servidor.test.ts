import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";

let server: Server;
let base = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("health reports agente and porta", async () => {
  assert.equal(PORTA_PADRAO, 11210);
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, agente: "ara1121", porta: 11210 });
});

test("demo endpoint returns the fixed library and example search", async () => {
  const body = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(body.referenceDate, "2026-12-17");
  assert.equal(body.overview.results.length, 8);
  assert.equal(body.exampleSearch.results[0].id, "anxiety-and-sleep");
  const pt = await (await fetch(`${base}/api/demo?lang=pt`)).json();
  assert.equal(pt.lang, "pt");
  assert.match(pt.overview.safetyNotice, /CVV 188/);
});

test("POST /api/guide searches with ranking and category", async () => {
  const res = await fetch(`${base}/api/guide`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query: "sono", category: "daily-life", lang: "pt" }),
  });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.results[0].id, "anxiety-and-sleep");
  assert.equal(body.results[0].title, "Ansiedade e sono");
});

test("bad input and unknown routes get clear errors", async () => {
  const bad = await fetch(`${base}/api/guide`, {
    method: "POST", headers: { "content-type": "application/json" }, body: "{nope",
  });
  assert.equal(bad.status, 400);
  const badLang = await fetch(`${base}/api/guide`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ lang: "fr" }),
  });
  assert.equal(badLang.status, 400);
  assert.equal((await fetch(`${base}/api/nope`)).status, 404);
});

test("home page is the calm-compass dashboard with safety notice", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("Anxiety Guide"));
  assert.ok(html.includes('id="needle"'), "compass needle hero");
  assert.ok(html.includes("CVV 188"));
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(html), "no external resources/CDN");
});
