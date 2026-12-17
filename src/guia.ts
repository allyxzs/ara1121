// guia.ts — core of ARA 1121 Anxiety Guide (Guia de Ansiedade).
//
// A plain-language educational library about anxiety: 8 topics, a simple
// glossary, keyword/category search with ranking, and reading statistics
// (words, short sentences, reading time). It does NOT diagnose, does NOT
// score or test anyone, and does NOT replace a mental-health professional.
// In a crisis, seek professional help, a trusted person and local emergency
// services immediately (in Brazil, CVV 188, free, 24h).

export type Lang = "en" | "pt" | "es";
export const LANGS: Lang[] = ["en", "pt", "es"];

export class ErroGuia extends Error {}

export interface TextoLocal {
  title: string;
  summary: string;
  body: string[];
  points: string[];
  keywords: string[];
}

export interface Topico {
  id: string;
  category: string;
  /** Compass direction in degrees (0 = north), drives the UI needle. */
  angle: number;
  direction: string;
  text: Record<Lang, TextoLocal>;
}

export interface Termo {
  id: string;
  term: Record<Lang, string>;
  definition: Record<Lang, string>;
}

export const CATEGORIAS = [
  "understanding", "body", "mind", "daily-life", "support",
] as const;

export const AVISO: Record<Lang, string> = {
  en: "Educational content in plain language. This guide does not diagnose and does not replace a mental-health professional. If you are in crisis or might hurt yourself or others, seek professional help, a trusted person and your local emergency service immediately (in Brazil, CVV 188, free, 24h).",
  pt: "Conteúdo educativo em linguagem simples. Este guia não diagnostica e não substitui um profissional de saúde mental. Em crise ou com risco de se machucar ou machucar outros, procure ajuda profissional, uma pessoa de confiança e o serviço de emergência local imediatamente (no Brasil, CVV 188, gratuito, 24h).",
  es: "Contenido educativo en lenguaje sencillo. Esta guía no diagnostica y no sustituye a un profesional de salud mental. En crisis o con riesgo de lastimarte o lastimar a otros, busca ayuda profesional, una persona de confianza y el servicio de emergencia local de inmediato (en Brasil, CVV 188, gratuito, 24h).",
};

function t(
  en: TextoLocal, pt: TextoLocal, es: TextoLocal,
): Record<Lang, TextoLocal> {
  return { en, pt, es };
}

export const TOPICOS: Topico[] = [
  {
    id: "what-is-anxiety", category: "understanding", angle: 0, direction: "N",
    text: t(
      { title: "What anxiety is", summary: "Anxiety is a natural alarm of the body and mind. It can protect us, and it can also get too loud.",
        body: ["Anxiety is a feeling of worry or tension about something that may happen. In small doses it helps us prepare, like before an exam or a trip. The body gets ready to act, and the mind scans for problems.",
               "It becomes a problem when the alarm rings often, very strongly, or without a clear reason, and starts to block daily life. Only a health professional can say whether anxiety is part of a health condition. This guide only explains ideas in simple words."],
        points: ["Anxiety is common and human.", "A little can help us prepare.", "Too much, too often, deserves care and support."],
        keywords: ["anxiety", "worry", "alarm", "fear", "what is"] },
      { title: "O que é ansiedade", summary: "Ansiedade é um alarme natural do corpo e da mente. Ela pode proteger, e também pode ficar alta demais.",
        body: ["Ansiedade é uma sensação de preocupação ou tensão com algo que pode acontecer. Em doses pequenas, ela ajuda a preparar, como antes de uma prova ou de uma viagem. O corpo se prepara para agir e a mente procura problemas.",
               "Ela vira problema quando o alarme toca muitas vezes, muito forte ou sem motivo claro, e começa a travar a vida diária. Só um profissional de saúde pode dizer se a ansiedade faz parte de uma condição de saúde. Este guia só explica ideias em palavras simples."],
        points: ["Ansiedade é comum e humana.", "Um pouco pode ajudar a preparar.", "Muita, muitas vezes, merece cuidado e apoio."],
        keywords: ["ansiedade", "preocupação", "alarme", "medo", "o que é"] },
      { title: "Qué es la ansiedad", summary: "La ansiedad es una alarma natural del cuerpo y la mente. Puede protegernos, y también puede sonar demasiado fuerte.",
        body: ["La ansiedad es una sensación de preocupación o tensión por algo que puede pasar. En dosis pequeñas ayuda a prepararnos, como antes de un examen o un viaje. El cuerpo se prepara para actuar y la mente busca problemas.",
               "Se vuelve un problema cuando la alarma suena muchas veces, muy fuerte o sin un motivo claro, y empieza a bloquear la vida diaria. Solo un profesional de salud puede decir si la ansiedad forma parte de una condición de salud. Esta guía solo explica ideas con palabras sencillas."],
        points: ["La ansiedad es común y humana.", "Un poco puede ayudar a prepararse.", "Mucha, muchas veces, merece cuidado y apoyo."],
        keywords: ["ansiedad", "preocupación", "alarma", "miedo", "qué es"] },
    ),
  },
  {
    id: "anxiety-in-the-body", category: "body", angle: 45, direction: "NE",
    text: t(
      { title: "Anxiety in the body", summary: "A fast heart, tight muscles and shallow breathing are common body signs of the alarm.",
        body: ["When the alarm rings, the body prepares to act. The heart may beat faster. Muscles may get tight, especially in the neck and shoulders. Breathing may get short and fast. The stomach may feel strange.",
               "These signs alone do not prove any condition. Many body signs have many possible causes. New, strong or worrying body signs deserve a health check with a professional."],
        points: ["Fast heart and tight muscles are common signs.", "Breathing can get short and fast.", "New or strong body signs deserve a health check."],
        keywords: ["body", "heart", "breathing", "muscles", "stomach", "tension"] },
      { title: "Ansiedade no corpo", summary: "Coração acelerado, músculos tensos e respiração curta são sinais comuns do alarme no corpo.",
        body: ["Quando o alarme toca, o corpo se prepara para agir. O coração pode bater mais rápido. Os músculos podem ficar tensos, sobretudo no pescoço e nos ombros. A respiração pode ficar curta e rápida. O estômago pode ficar estranho.",
               "Esses sinais sozinhos não provam nenhuma condição. Muitos sinais do corpo têm muitas causas possíveis. Sinais novos, fortes ou preocupantes merecem uma avaliação de saúde com um profissional."],
        points: ["Coração acelerado e músculos tensos são sinais comuns.", "A respiração pode ficar curta e rápida.", "Sinais novos ou fortes merecem avaliação de saúde."],
        keywords: ["corpo", "coração", "respiração", "músculos", "estômago", "tensão"] },
      { title: "La ansiedad en el cuerpo", summary: "Corazón acelerado, músculos tensos y respiración corta son señales comunes de la alarma en el cuerpo.",
        body: ["Cuando suena la alarma, el cuerpo se prepara para actuar. El corazón puede latir más rápido. Los músculos pueden tensarse, sobre todo en el cuello y los hombros. La respiración puede volverse corta y rápida. El estómago puede sentirse raro.",
               "Estas señales por sí solas no prueban ninguna condición. Muchas señales del cuerpo tienen muchas causas posibles. Las señales nuevas, fuertes o preocupantes merecen una revisión de salud con un profesional."],
        points: ["Corazón acelerado y músculos tensos son señales comunes.", "La respiración puede volverse corta y rápida.", "Señales nuevas o fuertes merecen revisión de salud."],
        keywords: ["cuerpo", "corazón", "respiración", "músculos", "estómago", "tensión"] },
    ),
  },
  {
    id: "worried-thoughts", category: "mind", angle: 90, direction: "E",
    text: t(
      { title: "Worried thoughts", summary: "The mind may repeat 'what if' questions and imagine the worst case again and again.",
        body: ["With anxiety, thoughts often run ahead. The mind asks 'what if it goes wrong?' many times. It may replay a talk or a mistake for hours. This loop is tiring and can steal focus.",
               "A simple first step is to notice the loop and name it: 'this is a worried thought, not a fact'. Writing the worry on paper can also help some people see it more clearly. These are general ideas, not a treatment."],
        points: ["'What if' loops are common.", "A worried thought is not a fact.", "Writing the worry down can make it clearer."],
        keywords: ["thoughts", "what if", "worry", "mind", "focus", "loop"] },
      { title: "Pensamentos preocupados", summary: "A mente pode repetir perguntas de 'e se' e imaginar o pior caso várias vezes.",
        body: ["Com ansiedade, os pensamentos costumam correr na frente. A mente pergunta 'e se der errado?' muitas vezes. Ela pode repetir uma conversa ou um erro por horas. Esse ciclo cansa e pode roubar o foco.",
               "Um primeiro passo simples é perceber o ciclo e dar nome a ele: 'isto é um pensamento preocupado, não um fato'. Escrever a preocupação no papel também pode ajudar algumas pessoas a enxergar melhor. São ideias gerais, não um tratamento."],
        points: ["Ciclos de 'e se' são comuns.", "Pensamento preocupado não é fato.", "Escrever a preocupação pode deixar tudo mais claro."],
        keywords: ["pensamentos", "e se", "preocupação", "mente", "foco", "ciclo"] },
      { title: "Pensamientos preocupados", summary: "La mente puede repetir preguntas de '¿y si...?' e imaginar el peor caso una y otra vez.",
        body: ["Con ansiedad, los pensamientos suelen correr por delante. La mente pregunta '¿y si sale mal?' muchas veces. Puede repetir una conversación o un error durante horas. Ese ciclo cansa y puede robar la concentración.",
               "Un primer paso sencillo es notar el ciclo y ponerle nombre: 'esto es un pensamiento preocupado, no un hecho'. Escribir la preocupación en papel también puede ayudar a algunas personas a verla con más claridad. Son ideas generales, no un tratamiento."],
        points: ["Los ciclos de '¿y si...?' son comunes.", "Un pensamiento preocupado no es un hecho.", "Escribir la preocupación puede hacerla más clara."],
        keywords: ["pensamientos", "y si", "preocupación", "mente", "concentración", "ciclo"] },
    ),
  },
  {
    id: "anxiety-and-sleep", category: "daily-life", angle: 135, direction: "SE",
    text: t(
      { title: "Anxiety and sleep", summary: "Worry can make it hard to fall asleep, and poor sleep can make worry stronger the next day.",
        body: ["At night, with fewer distractions, worried thoughts can feel louder. Some people take long to fall asleep. Others wake up early with the mind already racing. Tiredness the next day can make the alarm more sensitive.",
               "General habits that help many people: a regular sleep time, less screen light before bed, and a calm routine in the last hour. If sleep problems last for weeks, talk to a health professional."],
        points: ["Worry often feels louder at night.", "Poor sleep can raise next-day worry.", "A calm last hour helps many people."],
        keywords: ["sleep", "night", "insomnia", "tired", "bed", "rest"] },
      { title: "Ansiedade e sono", summary: "A preocupação pode dificultar pegar no sono, e dormir mal pode deixar a preocupação mais forte no dia seguinte.",
        body: ["À noite, com menos distrações, os pensamentos preocupados podem parecer mais altos. Algumas pessoas demoram para pegar no sono. Outras acordam cedo com a mente já acelerada. O cansaço no dia seguinte pode deixar o alarme mais sensível.",
               "Hábitos gerais que ajudam muita gente: horário regular de sono, menos luz de tela antes de deitar e uma rotina calma na última hora. Se os problemas de sono durarem semanas, fale com um profissional de saúde."],
        points: ["A preocupação costuma parecer mais alta à noite.", "Dormir mal pode aumentar a preocupação do dia seguinte.", "Uma última hora calma ajuda muita gente."],
        keywords: ["sono", "noite", "insônia", "cansaço", "cama", "descanso"] },
      { title: "Ansiedad y sueño", summary: "La preocupación puede dificultar dormirse, y dormir mal puede hacer la preocupación más fuerte al día siguiente.",
        body: ["De noche, con menos distracciones, los pensamientos preocupados pueden sentirse más fuertes. Algunas personas tardan en dormirse. Otras se despiertan temprano con la mente ya acelerada. El cansancio al día siguiente puede volver la alarma más sensible.",
               "Hábitos generales que ayudan a mucha gente: un horario regular de sueño, menos luz de pantalla antes de acostarse y una rutina tranquila en la última hora. Si los problemas de sueño duran semanas, habla con un profesional de salud."],
        points: ["La preocupación suele sentirse más fuerte de noche.", "Dormir mal puede aumentar la preocupación del día siguiente.", "Una última hora tranquila ayuda a mucha gente."],
        keywords: ["sueño", "noche", "insomnio", "cansancio", "cama", "descanso"] },
    ),
  },
  {
    id: "work-and-study", category: "daily-life", angle: 180, direction: "S",
    text: t(
      { title: "Work and study", summary: "Deadlines, tests and meetings can raise the alarm. Small steps can make tasks feel possible again.",
        body: ["Work and study bring deadlines, tests and other people's eyes. For some people the alarm rises before a meeting, a presentation or a hard task. Avoiding the task may bring relief for a moment, but the worry often grows later.",
               "General ideas that help some people: split a big task into small steps, start with the easiest step, and take short breaks. If anxiety often blocks work or study, support from a professional can help."],
        points: ["Deadlines and tests can raise the alarm.", "Avoiding can grow the worry later.", "Small steps make tasks feel possible."],
        keywords: ["work", "study", "deadline", "exam", "meeting", "task"] },
      { title: "Trabalho e estudo", summary: "Prazos, provas e reuniões podem subir o alarme. Passos pequenos podem deixar as tarefas possíveis de novo.",
        body: ["Trabalho e estudo trazem prazos, provas e o olhar dos outros. Para algumas pessoas, o alarme sobe antes de uma reunião, de uma apresentação ou de uma tarefa difícil. Evitar a tarefa pode aliviar por um momento, mas a preocupação costuma crescer depois.",
               "Ideias gerais que ajudam algumas pessoas: dividir uma tarefa grande em passos pequenos, começar pelo passo mais fácil e fazer pausas curtas. Se a ansiedade trava muitas vezes o trabalho ou o estudo, o apoio de um profissional pode ajudar."],
        points: ["Prazos e provas podem subir o alarme.", "Evitar pode aumentar a preocupação depois.", "Passos pequenos deixam as tarefas possíveis."],
        keywords: ["trabalho", "estudo", "prazo", "prova", "reunião", "tarefa"] },
      { title: "Trabajo y estudio", summary: "Plazos, exámenes y reuniones pueden subir la alarma. Los pasos pequeños pueden hacer las tareas posibles otra vez.",
        body: ["El trabajo y el estudio traen plazos, exámenes y la mirada de otros. Para algunas personas, la alarma sube antes de una reunión, una presentación o una tarea difícil. Evitar la tarea puede aliviar por un momento, pero la preocupación suele crecer después.",
               "Ideas generales que ayudan a algunas personas: dividir una tarea grande en pasos pequeños, empezar por el paso más fácil y hacer pausas cortas. Si la ansiedad bloquea muchas veces el trabajo o el estudio, el apoyo de un profesional puede ayudar."],
        points: ["Plazos y exámenes pueden subir la alarma.", "Evitar puede aumentar la preocupación después.", "Los pasos pequeños hacen las tareas posibles."],
        keywords: ["trabajo", "estudio", "plazo", "examen", "reunión", "tarea"] },
    ),
  },
  {
    id: "intense-feelings", category: "body", angle: 225, direction: "SW",
    text: t(
      { title: "Intense feelings", summary: "Sometimes the alarm spikes: strong fear, racing heart and a sense of losing control. It feels awful, and it passes.",
        body: ["At times the alarm can spike all at once. The heart races, breathing gets hard, hands may shake, and there may be a strong sense of fear. These waves are frightening, and they usually rise and fall over minutes.",
               "General ideas some people use while a wave passes: sit down somewhere safe, breathe out slowly, and name things you can see and hear around you. Strong or repeated waves deserve care from a health professional, who can also check other causes."],
        points: ["Intense waves rise and fall over minutes.", "Sitting somewhere safe can help while it passes.", "Repeated waves deserve professional care."],
        keywords: ["intense", "panic", "wave", "fear", "racing heart", "crisis"] },
      { title: "Sensações intensas", summary: "Às vezes o alarme dispara: medo forte, coração acelerado e sensação de perder o controle. É muito ruim, e passa.",
        body: ["Às vezes o alarme pode disparar de uma vez. O coração acelera, respirar fica difícil, as mãos podem tremer e pode vir uma sensação forte de medo. Essas ondas assustam, e costumam subir e descer ao longo de minutos.",
               "Ideias gerais que algumas pessoas usam enquanto a onda passa: sentar em um lugar seguro, soltar o ar devagar e nomear coisas que dá para ver e ouvir ao redor. Ondas fortes ou repetidas merecem cuidado de um profissional de saúde, que também pode verificar outras causas."],
        points: ["Ondas intensas sobem e descem ao longo de minutos.", "Sentar em lugar seguro pode ajudar enquanto passa.", "Ondas repetidas merecem cuidado profissional."],
        keywords: ["intensas", "pânico", "onda", "medo", "coração acelerado", "crise"] },
      { title: "Sensaciones intensas", summary: "A veces la alarma se dispara: miedo fuerte, corazón acelerado y sensación de perder el control. Se siente muy mal, y pasa.",
        body: ["A veces la alarma puede dispararse de golpe. El corazón se acelera, respirar cuesta, las manos pueden temblar y puede venir una sensación fuerte de miedo. Estas olas asustan, y suelen subir y bajar a lo largo de minutos.",
               "Ideas generales que algunas personas usan mientras pasa la ola: sentarse en un lugar seguro, soltar el aire despacio y nombrar cosas que se pueden ver y oír alrededor. Las olas fuertes o repetidas merecen el cuidado de un profesional de salud, que también puede revisar otras causas."],
        points: ["Las olas intensas suben y bajan a lo largo de minutos.", "Sentarse en un lugar seguro puede ayudar mientras pasa.", "Las olas repetidas merecen cuidado profesional."],
        keywords: ["intensas", "pánico", "ola", "miedo", "corazón acelerado", "crisis"] },
    ),
  },
  {
    id: "myths-and-facts", category: "understanding", angle: 270, direction: "W",
    text: t(
      { title: "Myths and facts", summary: "Anxiety is not weakness, laziness or 'just relax'. Clear facts reduce shame and open doors to support.",
        body: ["Myth: 'anxious people are weak'. Fact: anxiety can affect anyone, at any age, and it is not a character flaw. Myth: 'just relax and it goes away'. Fact: telling someone to relax rarely helps; support and, when needed, professional care help more.",
               "Myth: 'asking for help means failure'. Fact: asking for help is a strong and common step. Many people learn ways to live better with anxiety. No guide can promise a cure, and this one does not."],
        points: ["Anxiety is not weakness.", "'Just relax' rarely helps.", "Asking for help is a strong step."],
        keywords: ["myths", "facts", "weakness", "shame", "relax", "help"] },
      { title: "Mitos e fatos", summary: "Ansiedade não é fraqueza, preguiça nem 'é só relaxar'. Fatos claros reduzem a vergonha e abrem portas para apoio.",
        body: ["Mito: 'pessoa ansiosa é fraca'. Fato: a ansiedade pode afetar qualquer pessoa, em qualquer idade, e não é defeito de caráter. Mito: 'é só relaxar que passa'. Fato: mandar relaxar raramente ajuda; apoio e, quando preciso, cuidado profissional ajudam mais.",
               "Mito: 'pedir ajuda é fracasso'. Fato: pedir ajuda é um passo forte e comum. Muita gente aprende formas de viver melhor com a ansiedade. Nenhum guia pode prometer cura, e este não promete."],
        points: ["Ansiedade não é fraqueza.", "'É só relaxar' raramente ajuda.", "Pedir ajuda é um passo forte."],
        keywords: ["mitos", "fatos", "fraqueza", "vergonha", "relaxar", "ajuda"] },
      { title: "Mitos y hechos", summary: "La ansiedad no es debilidad, pereza ni 'solo relájate'. Los hechos claros reducen la vergüenza y abren puertas al apoyo.",
        body: ["Mito: 'las personas ansiosas son débiles'. Hecho: la ansiedad puede afectar a cualquiera, a cualquier edad, y no es un defecto de carácter. Mito: 'solo relájate y se pasa'. Hecho: decirle a alguien que se relaje rara vez ayuda; el apoyo y, cuando hace falta, el cuidado profesional ayudan más.",
               "Mito: 'pedir ayuda es fracasar'. Hecho: pedir ayuda es un paso fuerte y común. Mucha gente aprende formas de vivir mejor con la ansiedad. Ninguna guía puede prometer una cura, y esta no lo hace."],
        points: ["La ansiedad no es debilidad.", "'Solo relájate' rara vez ayuda.", "Pedir ayuda es un paso fuerte."],
        keywords: ["mitos", "hechos", "debilidad", "vergüenza", "relajarse", "ayuda"] },
    ),
  },
  {
    id: "when-to-seek-help", category: "support", angle: 315, direction: "NW",
    text: t(
      { title: "When to seek help", summary: "If anxiety often blocks sleep, work, study or relationships, professional support is a good next step.",
        body: ["Consider seeking help when anxiety is strong, lasts for weeks, or often blocks sleep, work, study or time with people you love. A primary-care doctor or a mental-health professional is a good first door. You do not need to wait until it feels unbearable.",
               "In a crisis, or if there is a risk of hurting yourself or others, seek professional help, a trusted person and your local emergency service immediately. In Brazil, CVV 188 is free and works 24 hours. Asking early is care, not weakness."],
        points: ["Weeks of strong anxiety deserve support.", "A doctor or mental-health professional is a good first door.", "In crisis: emergency help now (Brazil: CVV 188)."],
        keywords: ["help", "professional", "doctor", "crisis", "emergency", "support", "cvv"] },
      { title: "Quando buscar ajuda", summary: "Se a ansiedade trava muitas vezes o sono, o trabalho, o estudo ou as relações, apoio profissional é um bom próximo passo.",
        body: ["Considere buscar ajuda quando a ansiedade é forte, dura semanas ou trava muitas vezes o sono, o trabalho, o estudo ou o tempo com quem você ama. Um médico de atenção primária ou um profissional de saúde mental é uma boa primeira porta. Não é preciso esperar ficar insuportável.",
               "Em crise, ou com risco de se machucar ou machucar outros, procure ajuda profissional, uma pessoa de confiança e o serviço de emergência local imediatamente. No Brasil, o CVV 188 é gratuito e funciona 24 horas. Pedir cedo é cuidado, não fraqueza."],
        points: ["Semanas de ansiedade forte merecem apoio.", "Médico ou profissional de saúde mental é boa primeira porta.", "Em crise: ajuda de emergência agora (Brasil: CVV 188)."],
        keywords: ["ajuda", "profissional", "médico", "crise", "emergência", "apoio", "cvv"] },
      { title: "Cuándo buscar ayuda", summary: "Si la ansiedad bloquea muchas veces el sueño, el trabajo, el estudio o las relaciones, el apoyo profesional es un buen paso siguiente.",
        body: ["Considera buscar ayuda cuando la ansiedad es fuerte, dura semanas o bloquea muchas veces el sueño, el trabajo, el estudio o el tiempo con las personas que quieres. Un médico de atención primaria o un profesional de salud mental es una buena primera puerta. No hace falta esperar a que sea insoportable.",
               "En crisis, o con riesgo de lastimarte o lastimar a otros, busca ayuda profesional, una persona de confianza y el servicio de emergencia local de inmediato. En Brasil, el CVV 188 es gratuito y funciona las 24 horas. Pedir ayuda temprano es cuidado, no debilidad."],
        points: ["Semanas de ansiedad fuerte merecen apoyo.", "Un médico o profesional de salud mental es buena primera puerta.", "En crisis: ayuda de emergencia ahora (Brasil: CVV 188)."],
        keywords: ["ayuda", "profesional", "médico", "crisis", "emergencia", "apoyo", "cvv"] },
    ),
  },
];

export const GLOSSARIO: Termo[] = [
  { id: "anxiety", term: { en: "Anxiety", pt: "Ansiedade", es: "Ansiedad" },
    definition: { en: "A feeling of worry or tension about what may happen.", pt: "Sensação de preocupação ou tensão com o que pode acontecer.", es: "Sensación de preocupación o tensión por lo que puede pasar." } },
  { id: "stress", term: { en: "Stress", pt: "Estresse", es: "Estrés" },
    definition: { en: "The body's response to pressure or demand.", pt: "Resposta do corpo a pressão ou exigência.", es: "Respuesta del cuerpo a la presión o la exigencia." } },
  { id: "trigger", term: { en: "Trigger", pt: "Gatilho", es: "Detonante" },
    definition: { en: "Something that tends to start or raise the alarm.", pt: "Algo que costuma iniciar ou subir o alarme.", es: "Algo que suele iniciar o subir la alarma." } },
  { id: "worry-loop", term: { en: "Worry loop", pt: "Ciclo de preocupação", es: "Ciclo de preocupación" },
    definition: { en: "The same worried thought repeating many times.", pt: "O mesmo pensamento preocupado se repetindo muitas vezes.", es: "El mismo pensamiento preocupado repitiéndose muchas veces." } },
  { id: "grounding", term: { en: "Grounding", pt: "Aterramento", es: "Anclaje" },
    definition: { en: "Noticing what you can see, hear and feel right now.", pt: "Perceber o que dá para ver, ouvir e sentir agora.", es: "Notar lo que puedes ver, oír y sentir ahora." } },
  { id: "professional", term: { en: "Mental-health professional", pt: "Profissional de saúde mental", es: "Profesional de salud mental" },
    definition: { en: "A trained person, such as a psychologist or psychiatrist, who can assess and support you.", pt: "Pessoa formada, como psicólogo ou psiquiatra, que pode avaliar e apoiar você.", es: "Persona formada, como un psicólogo o psiquiatra, que puede evaluarte y apoyarte." } },
  { id: "crisis", term: { en: "Crisis", pt: "Crise", es: "Crisis" },
    definition: { en: "A moment of intense distress where urgent support is needed.", pt: "Momento de sofrimento intenso em que apoio urgente é necessário.", es: "Momento de malestar intenso en el que se necesita apoyo urgente." } },
  { id: "emergency", term: { en: "Emergency service", pt: "Serviço de emergência", es: "Servicio de emergencia" },
    definition: { en: "Local urgent help; in Brazil, CVV 188 (free, 24h) for emotional support.", pt: "Ajuda urgente local; no Brasil, CVV 188 (gratuito, 24h) para apoio emocional.", es: "Ayuda urgente local; en Brasil, CVV 188 (gratuito, 24h) para apoyo emocional." } },
];

export function normalizar(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export interface EstatisticasLeitura {
  words: number;
  sentences: number;
  avgSentenceWords: number;
  shortSentences: number;
  shortSentencePct: number;
  readingMinutes: number;
}

/** Reading statistics for a text (180 words per minute, short = <=15 words). */
export function estatisticasLeitura(texto: string): EstatisticasLeitura {
  const frases = texto.split(/[.!?…]+/).map((f) => f.trim()).filter(Boolean);
  const palavrasPorFrase = frases.map((f) => f.split(/\s+/).filter(Boolean).length);
  const words = palavrasPorFrase.reduce((a, b) => a + b, 0);
  const sentences = frases.length;
  const shortSentences = palavrasPorFrase.filter((n) => n <= 15).length;
  return {
    words,
    sentences,
    avgSentenceWords: sentences ? Math.round((words / sentences) * 10) / 10 : 0,
    shortSentences,
    shortSentencePct: sentences ? Math.round((shortSentences / sentences) * 1000) / 10 : 0,
    readingMinutes: Math.round((words / 180) * 10) / 10,
  };
}

export function textoCompleto(topico: Topico, lang: Lang): string {
  const x = topico.text[lang];
  return [x.summary, ...x.body, ...x.points].join(" ");
}

export interface ResultadoTopico {
  id: string;
  category: string;
  angle: number;
  direction: string;
  title: string;
  summary: string;
  body: string[];
  points: string[];
  keywords: string[];
  score: number;
  matchedIn: string[];
  reading: EstatisticasLeitura;
}

export interface Consulta {
  query?: string;
  category?: string;
  lang?: string;
}

export interface ResultadoGuia {
  lang: Lang;
  query: string;
  category: string | null;
  totalTopics: number;
  results: ResultadoTopico[];
  glossary: { id: string; term: string; definition: string }[];
  library: {
    topics: number;
    categories: number;
    glossaryTerms: number;
    totalWords: number;
    totalReadingMinutes: number;
    shortSentencePct: number;
  };
  safetyNotice: string;
}

export function validarLang(lang: unknown): Lang {
  if (lang === undefined || lang === null || lang === "") return "en";
  if (lang === "en" || lang === "pt" || lang === "es") return lang;
  throw new ErroGuia(`lang must be en, pt or es (got ${JSON.stringify(lang)})`);
}

/**
 * Search the library. Ranking: title 5, keywords 4, category 3,
 * summary 2, body/points 1 per matched term (accent-insensitive).
 * Empty query returns every topic in compass order.
 */
export function buscarGuia(entrada: unknown): ResultadoGuia {
  if (entrada === null || typeof entrada !== "object" || Array.isArray(entrada))
    throw new ErroGuia("input must be a JSON object {query?, category?, lang?}");
  const c = entrada as Consulta;
  const lang = validarLang(c.lang);
  const query = typeof c.query === "string" ? c.query : "";
  if (c.query !== undefined && typeof c.query !== "string")
    throw new ErroGuia("query must be a string");
  if (query.length > 200) throw new ErroGuia("query is too long (max 200 characters)");
  let category: string | null = null;
  if (c.category !== undefined && c.category !== null && c.category !== "" && c.category !== "all") {
    if (typeof c.category !== "string" || !(CATEGORIAS as readonly string[]).includes(c.category))
      throw new ErroGuia(`category must be one of: ${CATEGORIAS.join(", ")}`);
    category = c.category;
  }
  const termos = normalizar(query).split(/\s+/).filter(Boolean);

  const results: ResultadoTopico[] = [];
  for (const topico of TOPICOS) {
    if (category && topico.category !== category) continue;
    const x = topico.text[lang];
    let score = 0;
    const matchedIn = new Set<string>();
    for (const termo of termos) {
      if (normalizar(x.title).includes(termo)) { score += 5; matchedIn.add("title"); }
      if (x.keywords.some((k) => normalizar(k).includes(termo))) { score += 4; matchedIn.add("keywords"); }
      if (normalizar(topico.category).includes(termo)) { score += 3; matchedIn.add("category"); }
      if (normalizar(x.summary).includes(termo)) { score += 2; matchedIn.add("summary"); }
      if (normalizar([...x.body, ...x.points].join(" ")).includes(termo)) { score += 1; matchedIn.add("body"); }
    }
    if (termos.length > 0 && score === 0) continue;
    results.push({
      id: topico.id, category: topico.category, angle: topico.angle,
      direction: topico.direction, title: x.title, summary: x.summary,
      body: x.body, points: x.points, keywords: x.keywords,
      score, matchedIn: [...matchedIn].sort(),
      reading: estatisticasLeitura(textoCompleto(topico, lang)),
    });
  }
  results.sort((a, b) => b.score - a.score || a.angle - b.angle);

  const glossary = GLOSSARIO
    .filter((g) => termos.length === 0 ||
      termos.some((termo) => normalizar(g.term[lang]).includes(termo) ||
        normalizar(g.definition[lang]).includes(termo)))
    .map((g) => ({ id: g.id, term: g.term[lang], definition: g.definition[lang] }));

  const todaBiblioteca = TOPICOS.map((tp) => textoCompleto(tp, lang)).join(" ");
  const stats = estatisticasLeitura(todaBiblioteca);
  return {
    lang, query, category,
    totalTopics: TOPICOS.length,
    results, glossary,
    library: {
      topics: TOPICOS.length,
      categories: CATEGORIAS.length,
      glossaryTerms: GLOSSARIO.length,
      totalWords: stats.words,
      totalReadingMinutes: stats.readingMinutes,
      shortSentencePct: stats.shortSentencePct,
    },
    safetyNotice: AVISO[lang],
  };
}
