// main.ts — CLI of ARA 1121 Anxiety Guide (Guia de Ansiedade).
//
//   bin/ara1121 demo [--json] [--lang en|pt|es]
//   bin/ara1121 guide exemplo/consulta.json [--json] [--lang en|pt|es]
//   bin/ara1121 grafico [file.svg]
//   bin/ara1121 serve [--porta 11210]
//   bin/ara1121 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { buscarGuia, ErroGuia, validarLang } from "./guia.ts";
import { executarDemo, relatorioBusca, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1121 · Anxiety Guide ${VERSAO}
A calm compass: anxiety explained in plain language — local and private.

A small educational library (8 topics, simple glossary) with keyword and
category search, ranking and reading statistics. It does NOT diagnose,
does NOT test or score anyone, and does NOT replace a mental-health
professional. In a crisis or if you might hurt yourself or others, seek
professional help, a trusted person and your local emergency service
immediately (in Brazil, CVV 188, free, 24h).

Usage:
  ./bin/ara1121 demo                            offline demo (fixed library)
  ./bin/ara1121 demo --json --lang pt           the same demo as JSON, in PT
  ./bin/ara1121 guide exemplo/consulta.json     search from a JSON file
  ./bin/ara1121 guide file.json --json          full result as JSON
  ./bin/ara1121 grafico                         print assets/grafico.svg
  ./bin/ara1121 grafico out.svg                 write the chart to out.svg
  ./bin/ara1121 serve                           compass at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1121 --version                       version
  ./bin/ara1121 help                            this help

Input JSON: {"query":"sleep worry","category":"daily-life","lang":"en"}
  query     optional keywords (accent-insensitive, ranked)
  category  optional: understanding | body | mind | daily-life | support
  lang      optional: en (default) | pt | es
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1121 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo(validarLang(opcao(rest, "--lang")));
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "guide" || cmd === "guia") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroGuia("usage: ara1121 guide <consulta.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroGuia(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const langOpt = opcao(rest, "--lang");
      if (langOpt && parsed && typeof parsed === "object" && !Array.isArray(parsed))
        (parsed as Record<string, unknown>).lang = langOpt;
      const resultado = buscarGuia(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(resultado, null, 2)
        : relatorioBusca(resultado, `guide search from ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroGuia("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
