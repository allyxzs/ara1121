# ARA 1121 · Guía de Ansiedad

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1121 Guía de Ansiedad](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1121" width="96" align="left">

**Una brújula tranquila para entender la ansiedad — palabras sencillas
y amables, ocho direcciones, cero juicios, todo en tu propia máquina.**

ARA 1121 explica la ansiedad en lenguaje sencillo: qué es, cómo aparece
en el cuerpo y en los pensamientos, sueño, trabajo y estudio,
sensaciones intensas, mitos y hechos, y cuándo buscar ayuda. Busca por
palabra clave o categoría con ranking, lee un glosario sencillo y mira
estadísticas de lectura (palabras, frases cortas, minutos) de cada tema.
El héroe de la página es una brújula circular cuya aguja gira hacia la
dirección del tema elegido. Todo funciona localmente: sin cuenta, sin
telemetría, sin red externa, cero dependencias (solo la biblioteca
estándar de Node 22+).

<br clear="left">

> **Lee esto primero — límites de salud mental.** Esto es contenido
> educativo en lenguaje sencillo. **No diagnostica**, no hace pruebas ni
> puntúa a nadie, no promete una cura y **no sustituye a un profesional
> de salud mental**. En crisis o con riesgo de lastimarte o lastimar a
> otros, busca ayuda profesional, una persona de confianza y el servicio
> de emergencia local **de inmediato** (en Brasil, **CVV 188**, gratuito,
> 24h).

![Página de la brújula tranquila con tarjetas de temas](assets/print.png)

## Qué hace

- **8 temas en lenguaje sencillo** en una brújula — N qué es la ansiedad,
  NE el cuerpo, E pensamientos preocupados, SE sueño, S trabajo y
  estudio, SW sensaciones intensas, W mitos y hechos, NW cuándo buscar
  ayuda — cada uno con resumen corto, dos párrafos tranquilos y lista
  "en resumen".
- **Búsqueda con ranking** por palabra clave y categoría (comprender,
  cuerpo, mente, vida diaria, apoyo), sin distinguir acentos: título 5,
  palabras clave 4, categoría 3, resumen 2, texto 1.
- **Glosario sencillo** — 8 términos (ansiedad, estrés, detonante, ciclo
  de preocupación, anclaje, profesional, crisis, servicio de emergencia)
  definidos en una frase sencilla cada uno.
- **Estadísticas de lectura** por tema y de toda la biblioteca: palabras,
  frases, proporción de frases cortas (≤15 palabras) y minutos de lectura
  a 180 palabras por minuto — para ver que es lenguaje sencillo de verdad.
- **Página trilingüe de la brújula tranquila** — interfaz completa en
  inglés (predeterminado), portugués y español, selector EN/PT/ES
  visible, preferencia guardada en `localStorage`. Al hacer clic en un
  tema, la aguja gira hacia su dirección.

![Tiempo de lectura por tema, generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1121 demo --lang es
ARA 1121 Guía de Ansiedad — demo (biblioteca en lenguaje sencillo) (2026-12-17)
Temas: 8 · Categorías: 5 · Términos del glosario: 8
996 palabras · 5.5 min de lectura · 77.8% frases cortas

Direcciones de la brújula:
  N     0°  Qué es la ansiedad (126 palabras, 0.7 min)
  NE   45°  La ansiedad en el cuerpo (110 palabras, 0.6 min)
  E    90°  Pensamientos preocupados (116 palabras, 0.6 min)
  SE  135°  Ansiedad y sueño (119 palabras, 0.7 min)
  S   180°  Trabajo y estudio (123 palabras, 0.7 min)
  SW  225°  Sensaciones intensas (135 palabras, 0.8 min)
  W   270°  Mitos y hechos (121 palabras, 0.7 min)
  NW  315°  Cuándo buscar ayuda (146 palabras, 0.8 min)

Búsqueda de ejemplo: "sueño preocupación"
  [puntos 13] SE Ansiedad y sueño — La preocupación puede dificultar dormirse, …
  [puntos 5] N Qué es la ansiedad — La ansiedad es una alarma natural del cuerpo y la mente. …
```

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin instalación.

```console
./bin/ara1121 demo                          # demo sin conexión (biblioteca fija)
./bin/ara1121 demo --lang es                # demo en español (o pt)
./bin/ara1121 guide exemplo/consulta.json   # búsqueda desde un JSON
./bin/ara1121 guide exemplo/consulta.json --json
./bin/ara1121 grafico                       # imprime assets/grafico.svg
./bin/ara1121 serve                         # página en http://127.0.0.1:11210/
./bin/ara1121 --version
make test                                   # node --test tests/*.test.ts
make check                                  # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada de `guide`: `{"query":"sueño preocupación","category":"daily-life","lang":"es"}`
— `query` palabras clave opcionales, `category` opcional (`understanding`,
`body`, `mind`, `daily-life`, `support`), `lang` opcional (`en`
predeterminado, `pt`, `es`). El `--lang en|pt|es` en la línea de comandos
sobrescribe el archivo.

## API (solo local, 127.0.0.1:11210)

- `GET /api/health` → `{"ok":true,"agente":"ara1121","porta":11210}`
- `GET /api/demo` (opcional `?lang=pt|es`) → JSON de la demo determinista
- `POST /api/guide` con `{"query","category","lang"}` → temas con ranking,
  glosario filtrado, estadísticas de la biblioteca y el aviso de seguridad

## Pruebas

`make test` ejecuta la suite de Node: biblioteca completa en los 3
idiomas, ranking de búsqueda, búsqueda sin acentos, filtro de categoría,
glosario, estadísticas de lectura, validación de entrada, aviso de
seguridad en EN/PT/ES, endpoints del servidor y comprobaciones
trilingües (diccionarios con el mismo conjunto de claves, inglés
predeterminado, selector, `localStorage`, los 3 README enlazados y con la
línea de crisis). `make check` también hace diff de `assets/grafico.svg`
con el comando `grafico`.

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:11210`, no hay peticiones externas, CDN, telemetría ni
cuentas. Las búsquedas nunca salen de tu máquina. La única preferencia
guardada es el idioma de la interfaz en el `localStorage` del navegador.

## Límites honestos

- **Solo educativo.** Explicaciones en lenguaje sencillo, no consejo
  médico. No diagnostica, no hace pruebas ni puntúa a nadie y no
  sustituye a un profesional de salud mental. Sin promesa de cura.
- **Crisis:** con riesgo de lastimarte o lastimar a otros, busca ayuda
  profesional, una persona de confianza y el servicio de emergencia
  local de inmediato (en Brasil, CVV 188, gratuito, 24h).
- La biblioteca es pequeña y fija (8 temas, 8 términos) — un punto de
  partida tranquilo, no una enciclopedia. Las ideas generales de los
  temas ayudan a algunas personas y no son un plan de tratamiento.
- Las estadísticas de lectura son estimaciones sencillas (180 ppm, corta
  = ≤15 palabras).

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).

Parte de la familia ARA (11xx Pessoas, Cuidado & Bem-Estar): *"ARA 1121 ·
Guia de Ansiedade — orienta com linguagem simples sobre ansiedade
(família ARA 11xx)"*.
