import { numberFormat } from "./format";
import type { DigitalCopy, LoremUnitKey } from "./types";

const UNITS_ES: Record<LoremUnitKey, string> = { paragraphs: "párrafos", sentences: "oraciones", words: "palabras" };

export const es: DigitalCopy = {
  common: {
    eyebrow: "Herramientas digitales",
    results: "Resultados",
    copyResults: "Copiar resultados",
    copied: "Copiado",
    clear: "Limpiar",
    words: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "palabra" : "palabras"}`,
    sentences: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "oración" : "oraciones"}`,
    paragraphs: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "párrafo" : "párrafos"}`,
    characters: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "carácter" : "caracteres"}`,
    duration: (seconds) => {
      const s = Math.max(0, Math.round(seconds));
      if (s < 60) return `${s} s`;
      const m = Math.floor(s / 60);
      const rest = s % 60;
      if (m < 60) return rest ? `${m} min ${rest} s` : `${m} min`;
      const h = Math.floor(m / 60);
      const restMin = m % 60;
      return restMin ? `${h} h ${restMin} min` : `${h} h`;
    },
    crack: ({ value, unit }) => {
      switch (unit) {
        case "instant":
          return "al instante";
        case "universe":
          return "más que la edad del universo";
        case "thousandYears":
          return `${value} mil años`;
        case "millionYears":
          return `${value} millones de años`;
        default:
          return `${value} ${{ seconds: "segundos", minutes: "minutos", hours: "horas", days: "días", years: "años" }[unit]}`;
      }
    },
    strength: { weak: "Débil", fair: "Aceptable", good: "Buena", strong: "Fuerte" },
  },
  wordCounter: {
    points: [
      "Contador de palabras y caracteres en tiempo real",
      "Tiempo estimado de lectura y de locución",
      "Oraciones, párrafos, líneas y palabra más larga",
      "Funciona en tu navegador sin enviar datos",
    ],
    inputLabel: "Pega o escribe tu texto",
    placeholder: "Escribe o pega aquí tu ensayo, artículo, entrada de blog o discurso…",
    hint: "Todo se calcula en tu dispositivo: el texto nunca se envía a ningún servidor.",
    badge: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "palabra" : "palabras"}`,
    heroLabel: "Palabras",
    tiles: {
      characters: "Caracteres (con espacios)",
      noSpaces: "Caracteres sin espacios",
      sentences: "Oraciones",
      paragraphs: "Párrafos",
      lines: "Líneas",
      avgWordLength: "Longitud media de palabra",
      readingTime: "Tiempo de lectura",
      speakingTime: "Tiempo hablando",
    },
    longestWordLabel: "Palabra más larga",
    summary: {
      words: "Palabras",
      characters: "Caracteres",
      readingTime: "Tiempo de lectura",
      speakingTime: "Tiempo hablando",
    },
    notes: {
      title: "Cómo funciona este contador de palabras online",
      paragraphs: [
        "Tanto si necesitas respetar la extensión de un trabajo académico, redactar un artículo SEO o medir la duración de una charla, este contador de palabras online actualiza todas las métricas al instante conforme escribes o pegas tu texto.",
      ],
      sections: [
        {
          heading: "Extensión recomendada según el tipo de texto",
          paragraphs: [
            "El tiempo de lectura toma una media de 225 palabras por minuto y el tiempo hablando calcula un ritmo claro de presentación de 130 palabras por minuto.",
          ],
          bullets: [
            "Artículos breves o noticias: entre 500 y 800 palabras (2 a 4 minutos de lectura).",
            "Guías SEO y reportajes completos: entre 1.200 y 2.500 palabras.",
            "Ponencia o vídeo de 5 minutos: alrededor de 650 palabras habladas.",
          ],
        },
        {
          heading: "Contador de palabras frente a contador de caracteres",
          paragraphs: [
            "Las palabras y párrafos son la referencia principal en redacción editorial, mientras que las redes sociales, mensajes SMS y etiquetas SEO exigen controlar exactamente los caracteres con y sin espacios.",
          ],
        },
      ],
    },
  },
  characterCounter: {
    points: [
      "Caracteres con espacios y sin espacios al instante",
      "Desglose de letras, dígitos y signos de puntuación",
      "Límites en vivo para X (Twitter), SMS y SEO",
      "100 % privado — se ejecuta en tu navegador",
    ],
    inputLabel: "Tu texto",
    placeholder: "Escribe o pega el texto que quieres medir…",
    hint: "Todo el conteo ocurre en tu dispositivo; tu texto nunca sale del navegador.",
    badge: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "carácter" : "caracteres"}`,
    heroLabel: "Caracteres",
    tiles: {
      noSpaces: "Caracteres sin espacios",
      letters: "Letras",
      digits: "Dígitos",
      punctuation: "Puntuación y símbolos",
      words: "Palabras",
      sentences: "Oraciones",
      paragraphs: "Párrafos",
    },
    limitsTitle: "Límites de caracteres más usados",
    limits: {
      xPost: "Publicación en X / Twitter",
      xPremium: "X / Twitter (Premium)",
      sms: "Mensaje SMS",
      seoTitle: "Título SEO (Title tag)",
      seoDesc: "Meta descripción SEO",
      instagram: "Pie de foto en Instagram",
      linkedin: "Publicación en LinkedIn",
    },
    remaining: (n) => `quedan ${n}`,
    over: (n) => `sobran ${n}`,
    summary: {
      characters: "Caracteres",
      noSpaces: "Sin espacios",
      words: "Palabras",
      sentences: "Oraciones",
    },
    notes: {
      title: "Diferencia entre caracteres con y sin espacios",
      paragraphs: [
        "El recuento con espacios incluye letras, números, símbolos, saltos de línea y espacios en blanco; el recuento sin espacios omite todo espacio o salto de línea, algo habitual en formularios universitarios y requisitos de traducción.",
      ],
      sections: [
        {
          heading: "Longitudes óptimas para SEO y redes sociales",
          paragraphs: [
            "Evita que Google o las redes sociales corten tu mensaje verificando los límites antes de publicar:",
          ],
          bullets: [
            "Título SEO: hasta 60 caracteres para mostrarse completo en resultados de búsqueda.",
            "Meta descripción: entre 145 y 160 caracteres con llamada a la acción clara.",
            "X (Twitter): 280 caracteres por publicación estándar; SMS clásico: 160 caracteres.",
          ],
        },
      ],
    },
  },
  caseConverter: {
    points: [
      "MAYÚSCULAS, minúsculas, Tipo Título y Tipo oración",
      "camelCase, snake_case y kebab-case para código",
      "El texto original se mantiene intacto",
      "Copia el resultado en un clic",
    ],
    inputLabel: "Tu texto",
    placeholder: "Escribe o pega el texto que quieres transformar…",
    hint: "El texto convertido aparece aparte para no sobrescribir nunca tu texto original.",
    badge: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "palabra" : "palabras"}`,
    modes: {
      upper: "MAYÚSCULAS",
      lower: "minúsculas",
      title: "Tipo Título",
      sentence: "Tipo oración",
      camel: "camelCase",
      snake: "snake_case",
      kebab: "kebab-case",
    },
    outputLabel: (modeLabel) => `Convertido a ${modeLabel}`,
    heroLabel: "Caracteres de salida",
    tiles: {
      words: "Palabras",
      noSpaces: "Caracteres sin espacios",
      lines: "Líneas",
    },
    summaryPrefix: (modeLabel) => `Texto convertido (${modeLabel}):`,
    notes: {
      title: "¿Qué formato de mayúsculas y minúsculas conviene usar?",
      paragraphs: [
        "Un convertidor de mayúsculas y minúsculas ahorra tener que volver a escribir párrafos redactados con el bloqueo de mayúsculas activado y adapta al instante titulares, URLs y nombres de variables.",
      ],
      sections: [
        {
          heading: "Formatos editoriales y convenciones de programación",
          paragraphs: [
            "Usa Tipo Título para encabezados, títulos de libros y fichas de producto, y Tipo oración para párrafos normales de lectura.",
          ],
          bullets: [
            "camelCase: estándar para variables y métodos en JavaScript, TypeScript y Java.",
            "snake_case: habitual en funciones de Python y nombres de columnas SQL.",
            "kebab-case: ideal para slugs de URL amigables para SEO y clases CSS.",
          ],
        },
      ],
    },
  },
  duplicateRemover: {
    points: [
      "Elimina líneas duplicadas al instante",
      "Conserva la primera aparición en su orden original",
      "Elimina líneas vacías y espacios sobrantes",
      "Procesa listas de miles de filas en tu navegador",
    ],
    inputLabel: "Tu lista",
    placeholder: "Pega un elemento por línea…\nej.\nMadrid\nBarcelona\nMadrid",
    hint: "Las líneas se comparan tras limpiar espacios al inicio, al final y repetidos. Se distinguen mayúsculas y minúsculas («apple» y «Apple» se conservan ambas).",
    badge: (unique) => `${unique} únicas`,
    ignoreCase: "Ignorar mayúsculas",
    sortLines: "Ordenar A–Z",
    outputLabel: "Líneas únicas",
    heroLabel: "Duplicados eliminados",
    tiles: {
      uniqueKept: "Líneas únicas conservadas",
      linesIn: "Líneas en la lista",
      wordsOut: "Palabras en el resultado",
    },
    summary: {
      linesIn: "Líneas de entrada",
      uniqueLines: "Líneas únicas",
      duplicatesRemoved: "Duplicados eliminados",
    },
    notes: {
      title: "Cuándo usar un eliminador de líneas duplicadas",
      paragraphs: [
        "Sirve para depurar listados de correos exportados de hojas de cálculo, unificar listas de palabras clave SEO, limpiar códigos de factura o preparar columnas CSV antes de importarlas.",
      ],
      sections: [
        {
          heading: "Cómo se conserva el orden original",
          paragraphs: [
            "En lugar de ordenar alfabéticamente y alterar la secuencia, la herramienta conserva la primera aparición de cada línea en su posición original y elimina las repeticiones y las filas en blanco.",
          ],
        },
      ],
    },
  },
  sentence: {
    points: [
      "Cuenta las oraciones al escribir",
      "Muestra la longitud de cada oración",
      "Señala las oraciones de 25 palabras o más",
      "El texto no sale de tu navegador",
    ],
    inputLabel: "Pega o escribe tu texto",
    placeholder: "Escribe o pega aquí tu párrafo, trabajo o artículo…",
    hint: "Una oración termina en punto, signo de interrogación o de exclamación. Las abreviaturas como «Dr.» y las iniciales no la dividen.",
    badge: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "oración" : "oraciones"}`,
    heroLabel: "Oraciones",
    tiles: {
      words: "Palabras",
      average: "Media de palabras por oración",
      longest: "Oración más larga",
      shortest: "Oración más corta",
      characters: "Caracteres",
      readingTime: "Tiempo de lectura",
    },
    breakdownTitle: "Distribución por longitud",
    buckets: ["1–10 palabras", "11–20 palabras", "21–30 palabras", "31 palabras o más"],
    longLabel: "25 palabras o más (difíciles de leer)",
    summary: {
      sentences: "Oraciones",
      words: "Palabras",
      average: "Media de palabras por oración",
      longest: "Oración más larga",
    },
    notes: {
      title: "¿Cuánto debe medir una oración?",
      paragraphs: [
        "Las fórmulas de legibilidad —Flesch, Gunning Fog, las guías de lenguaje claro de las administraciones— consideran la longitud media de la oración la señal más potente de dificultad. El objetivo está entre 15 y 20 palabras. A partir de unas 25, el lector pierde el hilo antes de llegar al punto, y por eso esta herramienta las cuenta aparte.",
        "Una media alta suele ser un problema de estructura, no de vocabulario: dos ideas unidas por «y» o una subordinada sobre otra. Separarlas no cuesta nada. Las oraciones muy cortas no son un problema por sí mismas, pero encadenadas suenan entrecortadas, así que conviene alternar longitudes a propósito.",
        "El contador sigue la puntuación, de modo que un titular o una línea de lista sin punto final cuentan como una oración, y un decimal o una abreviatura como «etc.» no abren otra. El texto se procesa en tu navegador y no se sube a ningún servidor.",
      ],
    },
  },
  password: {
    points: [
      "Aleatoria y criptográfica, en tu dispositivo",
      "De 8 a 64 caracteres, con o sin símbolos",
      "Entropía y tiempo de descifrado en vivo",
      "No se envía ni se guarda nada",
    ],
    hint: "Se genera con el generador criptográfico del navegador, así que nunca se repite la misma contraseña.",
    lengthLabel: "Longitud de la contraseña",
    lengthBadge: (n) => `${numberFormat("es").format(n)} ${n === 1 ? "carácter" : "caracteres"}`,
    lengthHint: (pool) =>
      `Cada carácter adicional multiplica las combinaciones posibles por el tamaño del alfabeto (${pool} aquí).`,
    noLookAlikes: "Sin caracteres ambiguos",
    generate: "Generar otra contraseña",
    outputLabel: "Tu contraseña",
    heroLabel: "Seguridad",
    tiles: {
      entropy: "Entropía",
      pool: "Caracteres disponibles",
      crack: "Tiempo en descifrarla",
      length: "Longitud",
    },
    notes: {
      title: "¿Qué hace fuerte a una contraseña?",
      paragraphs: [
        "La fuerza viene de la imprevisibilidad, no de cambiar letras por símbolos en una palabra. Una contraseña elegida al azar entre 94 caracteres aporta unos 6,6 bits de entropía por carácter: 16 caracteres son unos 105 bits, fuera del alcance de cualquier ataque por fuerza bruta, incluso con hardware dedicado. Una frase memorable con dos sustituciones suele quedarse en menos de la mitad.",
        "La longitud es la mejora más barata: añadir cuatro caracteres a una contraseña de 12 multiplica el espacio de búsqueda por unas 620.000 veces. Usa al menos 12 caracteres en cuentas cotidianas y 16 o más en correo, banca y la contraseña maestra del gestor, porque ahí un fallo abre todo lo demás.",
        "Activa «Sin caracteres ambiguos» si vas a dictar la contraseña o teclearla en un teléfono: elimina O/0, l/1/I y parejas similares. Los símbolos amplían el alfabeto, pero algunos sitios aún los rechazan; en esos casos basta desactivarlos y alargar la contraseña. Cada clave se crea en tu navegador y nunca se transmite, pero guárdala en un gestor en lugar de reutilizarla.",
      ],
    },
  },
  lorem: {
    points: [
      "Párrafos, oraciones o un número exacto de palabras",
      "Empieza con el texto clásico Lorem ipsum",
      "Copia todo el bloque con un clic",
      "Texto plano, sin registro",
    ],
    amountLabel: "¿Cuánto texto?",
    units: UNITS_ES,
    badge: (n, unit) => `${numberFormat("es").format(n)} ${UNITS_ES[unit]}`,
    startChip: "Empezar con «Lorem ipsum…»",
    hint: "Cada párrafo tiene de tres a cinco oraciones; el resto se rellena con el vocabulario estándar de lorem ipsum.",
    outputLabel: "Texto generado",
    heroLabel: "Palabras generadas",
    tiles: {
      characters: "Caracteres",
      paragraphs: "Párrafos",
      sentences: "Oraciones",
      noSpaces: "Caracteres sin espacios",
    },
    notes: {
      title: "Por qué se usa el lorem ipsum",
      paragraphs: [
        "El texto de relleno parece prosa sin poder leerse, así que quien revisa juzga la maquetación —longitud de línea, interlineado, contraste— y no el contenido. Eso es justo lo que se busca: en cuanto aparecen palabras reales, alguien empieza a corregirlas.",
        "Los párrafos son la unidad útil para llenar una página o una plantilla de artículo. Las oraciones sirven para una tarjeta, una cita destacada o un testimonio, y el número exacto de palabras es lo que necesitas cuando el diseño admite una cantidad fija de texto. Mantén el bloque corto para que el relleno no oculte que aún falta el contenido: un párrafo por hueco suele bastar.",
      ],
    },
  },
};
