# ARA 1121 · Guia de Ansiedade

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1121 Guia de Ansiedade](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1121" width="96" align="left">

**Uma bússola calma para entender a ansiedade — palavras simples e
gentis, oito direções, zero julgamento, tudo na sua própria máquina.**

O ARA 1121 explica a ansiedade em linguagem simples: o que é, como
aparece no corpo e nos pensamentos, sono, trabalho e estudo, sensações
intensas, mitos e fatos, e quando buscar ajuda. Busque por palavra-chave
ou categoria com ranking, leia um glossário simples e veja estatísticas
de leitura (palavras, frases curtas, minutos) de cada tema. O herói da
página é uma bússola circular cuja agulha gira para a direção do tema
escolhido. Tudo roda localmente: sem conta, sem telemetria, sem rede
externa, zero dependências (só a biblioteca padrão do Node 22+).

<br clear="left">

> **Leia primeiro — limites de saúde mental.** Isto é conteúdo educativo
> em linguagem simples. Ele **não diagnostica**, não testa nem pontua
> ninguém, não promete cura e **não substitui um profissional de saúde
> mental**. Em crise ou com risco de se machucar ou machucar outros,
> procure ajuda profissional, uma pessoa de confiança e o serviço de
> emergência local **imediatamente** (no Brasil, **CVV 188**, gratuito,
> 24h).

![Página da bússola calma com cartões de temas](assets/print.png)

## O que faz

- **8 temas em linguagem simples** numa bússola — N o que é ansiedade,
  NE o corpo, E pensamentos preocupados, SE sono, S trabalho e estudo,
  SW sensações intensas, W mitos e fatos, NW quando buscar ajuda — cada
  um com resumo curto, dois parágrafos calmos e lista "em resumo".
- **Busca com ranking** por palavra-chave e categoria (entendendo, corpo,
  mente, vida diária, apoio), sem diferenciar acentos: título 5,
  palavras-chave 4, categoria 3, resumo 2, texto 1.
- **Glossário simples** — 8 termos (ansiedade, estresse, gatilho, ciclo
  de preocupação, aterramento, profissional, crise, serviço de
  emergência) definidos em uma frase simples cada.
- **Estatísticas de leitura** por tema e da biblioteca inteira: palavras,
  frases, proporção de frases curtas (≤15 palavras) e minutos de leitura
  a 180 palavras por minuto — para ver que é linguagem simples de verdade.
- **Página trilíngue da bússola calma** — interface completa em inglês
  (padrão), português e espanhol, seletor EN/PT/ES visível, preferência
  salva em `localStorage`. Clicar num tema gira a agulha para a direção
  dele.

![Tempo de leitura por tema, gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1121 demo --lang pt
ARA 1121 Guia de Ansiedade — demo (biblioteca em linguagem simples) (2026-12-17)
Temas: 8 · Categorias: 5 · Termos do glossário: 8
948 palavras · 5.3 min de leitura · 80.7% frases curtas

Direções da bússola:
  N     0°  O que é ansiedade (124 palavras, 0.7 min)
  NE   45°  Ansiedade no corpo (104 palavras, 0.6 min)
  E    90°  Pensamentos preocupados (110 palavras, 0.6 min)
  SE  135°  Ansiedade e sono (118 palavras, 0.7 min)
  S   180°  Trabalho e estudo (119 palavras, 0.7 min)
  SW  225°  Sensações intensas (128 palavras, 0.7 min)
  W   270°  Mitos e fatos (107 palavras, 0.6 min)
  NW  315°  Quando buscar ajuda (138 palavras, 0.8 min)

Busca de exemplo: "sono preocupação"
  [pontos 15] SE Ansiedade e sono — A preocupação pode dificultar pegar no sono, …
  [pontos 5] N O que é ansiedade — Ansiedade é um alarme natural do corpo e da mente. …
```

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem instalação.

```console
./bin/ara1121 demo                          # demo offline (biblioteca fixa)
./bin/ara1121 demo --lang pt                # demo em português (ou es)
./bin/ara1121 guide exemplo/consulta.json   # busca a partir de um JSON
./bin/ara1121 guide exemplo/consulta.json --json
./bin/ara1121 grafico                       # imprime assets/grafico.svg
./bin/ara1121 serve                         # página em http://127.0.0.1:11210/
./bin/ara1121 --version
make test                                   # node --test tests/*.test.ts
make check                                  # testes + diff do gráfico + demo + exemplo
```

JSON de entrada do `guide`: `{"query":"sono preocupação","category":"daily-life","lang":"pt"}`
— `query` palavras-chave opcionais, `category` opcional (`understanding`,
`body`, `mind`, `daily-life`, `support`), `lang` opcional (`en` padrão,
`pt`, `es`). O `--lang en|pt|es` na linha de comando sobrescreve o arquivo.

## API (só local, 127.0.0.1:11210)

- `GET /api/health` → `{"ok":true,"agente":"ara1121","porta":11210}`
- `GET /api/demo` (opcional `?lang=pt|es`) → JSON da demo determinística
- `POST /api/guide` com `{"query","category","lang"}` → temas com ranking,
  glossário filtrado, estatísticas da biblioteca e o aviso de segurança

## Testes

`make test` roda a suíte do Node: biblioteca completa nos 3 idiomas,
ranking de busca, busca sem acentos, filtro de categoria, glossário,
estatísticas de leitura, validação de entrada, aviso de segurança em
EN/PT/ES, endpoints do servidor e checagens trilíngues (dicionários com
o mesmo conjunto de chaves, inglês padrão, seletor, `localStorage`, os 3
READMEs linkados e com a linha de crise). `make check` também faz diff de
`assets/grafico.svg` com o comando `grafico`.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:11210`,
não há requisições externas, CDN, telemetria nem contas. As buscas nunca
saem da sua máquina. A única preferência salva é o idioma da interface no
`localStorage` do navegador.

## Limites honestos

- **Só educativo.** Explicações em linguagem simples, não conselho médico.
  Não diagnostica, não testa nem pontua ninguém e não substitui um
  profissional de saúde mental. Sem promessa de cura.
- **Crise:** com risco de se machucar ou machucar outros, procure ajuda
  profissional, uma pessoa de confiança e o serviço de emergência local
  imediatamente (no Brasil, CVV 188, gratuito, 24h).
- A biblioteca é pequena e fixa (8 temas, 8 termos) — um ponto de partida
  calmo, não uma enciclopédia. As ideias gerais dos temas ajudam algumas
  pessoas e não são um plano de tratamento.
- Estatísticas de leitura são estimativas simples (180 ppm, curta = ≤15
  palavras).

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).

Parte da família ARA (11xx Pessoas, Cuidado & Bem-Estar): *"ARA 1121 ·
Guia de Ansiedade — orienta com linguagem simples sobre ansiedade
(família ARA 11xx)"*.
