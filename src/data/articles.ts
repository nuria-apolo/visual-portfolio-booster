import coverDesignTokens from "@/assets/design-tokens-tinta-v1.png";
import coverArtesanal from "@/assets/inteligencia-artesanal-social.png";
import coverQueEsInteligenciaArtificial from "@/assets/article-cover-que-es-inteligencia-artificial-v2.png";
import coverBrandSystemDesignSystem from "@/assets/article-cover-brand-system-design-system-v5.png";
import coverUnaInterfazBranding from "@/assets/article-cover-una-interfaz-branding-v2.png";
import coverMarcaDigitalReglas from "@/assets/article-cover-marca-digital-reglas-v2.png";
import coverPosicionamientoMarca from "@/assets/article-cover-posicionamiento-marca-v2.png";
import coverBrandingProducto from "@/assets/article-cover-branding-producto-v2.png";
import coverDisenarSistemas from "@/assets/article-cover-disenar-sistemas-v2.png";
import coverIaDiseno from "@/assets/article-cover-ia-diseno-v2.png";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  comparison?: ArticleComparisonItem[];
}

export interface ArticleComparisonItem {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  breadcrumbTitle?: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  /** Solo se informa tras una revisión editorial sustancial. */
  updatedAt?: string;
  readingTime: string;
  keywords: string[];
  coverImage: string;
  coverAlt: string;
  sections: ArticleSection[];
  faq: ArticleFaq[];
  relatedSlugs: string[];
}

export const articles: Article[] = [
  {
  "slug": "design-tokens-que-son",
  "title": "Design tokens: qué son y cómo conectan una marca con su producto",
  "breadcrumbTitle": "Qué son los design tokens",
  "seoTitle": "Design tokens: qué son y cómo usarlos | Srta Serifa",
  "description": "Qué son los design tokens, cómo se relacionan con un sistema de marca y cómo empezar a utilizarlos con ejemplos sencillos.",
  "excerpt": "Un color puede aparecer cientos de veces en un producto. Lo interesante no es solo poder cambiarlo de una vez, sino saber qué significa y cuándo debe utilizarse.",
  "category": "Sistemas de marca y producto",
  "publishedAt": "2026-12-30",
  "readingTime": "7 min",
  "keywords": [
    "design tokens",
    "qué son los design tokens",
    "sistema de diseño",
    "sistema de marca",
    "tokens de diseño"
  ],
  "coverImage": coverDesignTokens,
  "coverAlt": "Un libro de muestras transforma sus formas en una interfaz digital",
  "sections": [
    {
      "heading": "¿Qué son los design tokens?",
      "paragraphs": [
        "Los design tokens son decisiones de diseño guardadas como datos con un nombre que el equipo puede compartir y utilizar. Pueden representar colores, tamaños, espacios, tipografías u otras propiedades de una interfaz. Su nombre ayuda a entender qué valor se está usando y, según cómo se organice el sistema, para qué sirve.",
        "Imagina que una marca utiliza un azul para destacar acciones. Ese azul puede estar en un botón, un enlace y una etiqueta. Si cada equipo lo elige por separado, con el tiempo pueden aparecer tres azules parecidos. Un token permite guardar el valor y referirse a él desde distintos lugares.",
        "Pero guardar un color con un nombre no resuelve por sí solo cuándo conviene utilizarlo. Ahí es donde el sistema empieza a necesitar criterio."
      ]
    },
    {
      "heading": "Del valor a la intención: un ejemplo sencillo",
      "paragraphs": [
        "Pensemos en una interfaz imaginaria. El equipo define un azul concreto y lo llama «azul-600». Ese nombre describe el valor dentro de una escala. Después crea «acción-principal» y lo vincula a ese azul: ahora el nombre cuenta algo sobre la función que cumple.",
        "Un botón principal puede utilizar «acción-principal» como fondo. Si más adelante cambia el color elegido para las acciones principales, el equipo puede actualizar esa referencia y revisar los lugares donde se usa. En un modo oscuro, la misma función podría necesitar otro valor.",
        "Los nombres son solo un ejemplo: no hay una única manera correcta de organizar los tokens. Lo importante es que quienes diseñan y desarrollan entiendan la relación entre el valor, la intención y el contexto."
      ]
    },
    {
      "heading": "Tipos de tokens: de lo general a lo concreto",
      "paragraphs": [
        "Una organización habitual distingue entre valores base, tokens semánticos y tokens de componente. Los primeros guardan decisiones como una escala de azules o de espacios. Los semánticos expresan una función, como «texto-principal» o «superficie-aviso». Los de componente pueden concretar esa función para un elemento, por ejemplo «botón-primario-fondo».",
        "No todos los proyectos necesitan las tres capas desde el principio. En una web pequeña, una lista clara de valores y usos puede ser suficiente. Cuando hay varios productos, temas o equipos, separar el valor de su función puede ayudar a mantener los cambios bajo control.",
        "La pregunta que me haría antes de añadir otra capa es sencilla: ¿qué decisión nos ayuda a entender o a cambiar mejor? Si nadie sabe responderla, quizá todavía no la necesitamos."
      ]
    },
    {
      "heading": "Qué relación tienen con el sistema de marca y el design system",
      "paragraphs": [
        "Una marca puede querer transmitir claridad, cercanía o rigor. Para que esas ideas lleguen a una interfaz hacen falta decisiones más concretas: cómo se jerarquiza la información, qué contraste tiene un aviso o cuánto espacio se deja entre elementos. Algunas de esas decisiones pueden expresarse mediante tokens.",
        "Los tokens no son toda la marca ni todo el sistema de diseño. No sustituyen la voz, los principios, los componentes o las conversaciones sobre cuándo usar cada patrón. Son una pieza que ayuda a trasladar parte de esas decisiones a herramientas y código. En [brand system y design system](/publicaciones/del-brand-system-al-design-system) explico cómo se relacionan esos dos niveles.",
        "Me interesa especialmente ese punto de encuentro: cuando una decisión deja de vivir solo en una presentación y empieza a ayudar a alguien que está construyendo una pantalla."
      ]
    },
    {
      "heading": "Cómo empezar sin construir un sistema enorme",
      "paragraphs": [
        "Empieza por observar lo que se repite. Revisa unas cuantas pantallas o páginas y anota dónde aparecen los mismos colores, tamaños y espacios. Las diferencias pueden ser un accidente o responder a una necesidad real; conviene averiguarlo antes de unificarlas.",
        "Después elige un conjunto pequeño y dale nombres comprensibles para las personas que van a usarlo. Documenta el valor, su propósito y algún ejemplo de aplicación. Si hay una excepción importante, también merece quedar escrita.",
        "Prueba ese primer conjunto en un componente real, junto con diseño y desarrollo. Comprueba qué sucede al cambiar un valor y acuerda dónde se mantienen las decisiones, quién puede modificarlas y cómo se comunica un cambio. Un sistema útil necesita mantenimiento además de una primera versión."
      ]
    },
    {
      "heading": "Tokens y accesibilidad: una ayuda, no una garantía",
      "paragraphs": [
        "Un token puede ayudar a repetir una combinación de colores revisada, pero no garantiza que toda la interfaz sea accesible. El contraste depende de la combinación concreta de texto y fondo, del tamaño y del contexto de uso. Hay que comprobar el resultado allí donde aparece.",
        "También hay decisiones que no se resuelven con un valor de color o de espacio: el orden del foco, las etiquetas, los mensajes de error y el comportamiento con teclado necesitan su propia revisión. El sistema puede dejar constancia de esas reglas y ayudar a que no se pierdan."
      ]
    },
    {
      "heading": "Una decisión compartida vale más que una lista perfecta",
      "paragraphs": [
        "Es fácil convertir los tokens en un ejercicio de nomenclatura interminable. A mí me parece más útil empezar con una decisión que el equipo necesite compartir y ver si ese nombre le ayuda a trabajar.",
        "Con el tiempo, el sistema puede crecer, cambiar de herramienta o intercambiar información entre plataformas. Existen formatos comunes para facilitar ese intercambio, aunque utilizarlos no es un requisito para empezar.",
        "Lo importante es que alguien pueda llegar después, entender por qué existe esa decisión y saber qué revisar antes de cambiarla. Si tu equipo necesita ordenar esa relación entre marca, producto y forma de trabajo, puedes conocer mi [consultoría de diseño](/consultoria-de-diseno)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un design token?",
      "answer": "Es una decisión de diseño representada como dato con un nombre, por ejemplo un color, un espacio o un tamaño tipográfico. Puede compartirse entre herramientas y código para usarla de forma coherente."
    },
    {
      "question": "¿Los design tokens son lo mismo que las variables CSS?",
      "answer": "No exactamente. Una variable CSS puede ser una forma de implementar un token en la web. Un token describe una decisión que también puede utilizarse o representarse en otras herramientas y plataformas."
    },
    {
      "question": "¿Se necesitan design tokens para crear un design system?",
      "answer": "No son un requisito para todos los proyectos. Son especialmente útiles cuando hay decisiones que se repiten y que varias personas o productos necesitan compartir y mantener."
    }
  ],
  "relatedSlugs": [
    "del-brand-system-al-design-system",
    "disenar-sistemas-no-pantallas",
    "una-interfaz-tambien-es-branding"
  ]
},
  {
    slug: "inteligencia-artesanal",
    title: "Inteligencia artesanal: el valor del criterio en la era de la IA",
    breadcrumbTitle: "Inteligencia artesanal",
    seoTitle: "Inteligencia artesanal: qué es y cómo aplicarla | Srta Serifa",
    description: "Qué es la inteligencia artesanal, cómo se aprende a mirar y qué papel juega el criterio creativo cuando diseñamos con inteligencia artificial.",
    excerpt: "Hace tiempo que pienso que hemos dedicado demasiadas conversaciones a lo que la inteligencia artificial es capaz de hacer y muy pocas a lo que significa saber hacer algo.",
    category: "Diseño e inteligencia artificial",
    publishedAt: "2026-12-23",
    readingTime: "7 min",
    keywords: ["inteligencia artesanal", "artesanía digital", "criterio creativo", "diseño y tecnología", "diseño con IA"],
    coverImage: coverArtesanal,
    coverAlt: "Una mano convierte la última de varias líneas rectas en un trazo libre",
    sections: [
      {
        heading: "¿Qué es la inteligencia artesanal?",
        paragraphs: [
          "A veces, después de un buen rato trabajando en una palabra, lo único que ha cambiado es el espacio entre dos letras. Si enseñas las dos versiones por separado, cuesta explicar qué has hecho durante todo ese tiempo. Si las colocas una encima de otra, de pronto se ve. Había un pequeño agujero en mitad de la palabra. Ahora se lee de corrido.",
          "Me interesa mucho lo que ocurre un instante antes de mover esa letra. ¿Cómo has sabido dónde mirar?",
          "Llamo inteligencia artesanal a la capacidad de leer una situación con el conocimiento que te da el oficio, intervenir en ella y aprender de lo que ocurre al hacerlo. En mi trabajo se mezclan la cultura visual, la experiencia de diseñar para otras personas y lo que voy descubriendo al probar una idea con las herramientas que tengo a mano.",
          "Utilizo la palabra artesanal porque hay una conversación muy particular entre quien hace algo y el material con el que trabaja. Tú llegas con una intención. El material te devuelve información. Y si le prestas atención, a veces acabas cambiando de idea.",
          "Eso me parece una forma de inteligencia. Una que se va construyendo mientras haces."
        ]
      },
      {
        heading: "La inteligencia que se construye haciendo",
        paragraphs: [
          "Volvamos al hueco entre las letras. Imagina una A mayúscula junto a una V. Sus diagonales dejan entre ellas un espacio que el ojo percibe de forma distinta al que queda entre dos letras de lados rectos. Puedes medir la distancia con absoluta precisión y seguir viendo la palabra desequilibrada.",
          "Para ajustar ese espacio ayuda conocer algo de tipografía. También ayuda haber mirado muchas palabras, haber apretado demasiado las letras de unas cuantas y haber visto qué pasa al imprimir en pequeño algo que en la pantalla ocupaba medio metro.",
          "Parte de ese aprendizaje se vuelve difícil de explicar con el tiempo. Dices «aquí hay algo raro» y señalas un punto muy concreto de la composición. A eso solemos llamarlo intuición. Me gusta pensar en todas las horas de observación que hay detrás de un gesto tan rápido.",
          "También me interesa desconfiar un poco de él. Después de años haciendo algo de una determinada manera, es fácil confundir lo que te resulta familiar con lo que funciona. Por eso, cuando algo me chirría, intento averiguar si he detectado un problema o si llevo demasiado tiempo mirando las mismas referencias."
        ]
      },
      {
        heading: "De las manos a los algoritmos",
        paragraphs: [
          "Hay algo precioso en la posibilidad de guardar una decisión dentro de una herramienta. Alguien ha estudiado cómo encajan determinados pares de letras y ha incorporado esos ajustes al archivo de una tipografía. Cada vez que escribimos con ella nos beneficiamos de ese trabajo, aunque jamás hayamos oído hablar del kerning.",
          "En diseño digital hacemos algo parecido cuando construimos un sistema. Decidimos cómo se comporta un botón al recibir el foco del teclado, qué espacio necesita un mensaje de error o qué ocurre cuando un título ocupa tres líneas. Si lo resolvemos bien, otra persona puede aprovechar ese conocimiento la próxima vez que diseñe una pantalla. En [Diseñar sistemas, no pantallas](/publicaciones/disenar-sistemas-no-pantallas) profundizo en esa forma de trabajar.",
          "Me gusta pensar que una parte del oficio consiste en decidir qué merece la pena dejar resuelto para los demás. Y aquí aparece una pregunta bastante más difícil. ¿Cómo sabrá la siguiente persona en qué circunstancias conviene saltarse la regla?"
        ]
      },
      {
        heading: "Inteligencia artificial e inteligencia artesanal",
        paragraphs: [
          "Con la IA generativa, esa pregunta ha entrado de lleno en mi mesa de trabajo. Puedo pedirle a un modelo que proponga nombres para una marca, que reescriba un texto o que monte un prototipo. También puedo pedirle que compare sus propuestas y elija una. Es perfectamente capaz de devolverme una favorita con una explicación muy convincente.",
          "La inteligencia artificial y la inteligencia artesanal pueden participar en la misma tarea. Cuando hablo de la primera me refiero a la tecnología que utilizo. Cuando hablo de la segunda me refiero a cómo ejerzo mi oficio, también cuando decido delegar una parte del trabajo en esa tecnología.",
          "Pongamos que estoy buscando un nombre para una marca. La IA me propone treinta. Los leo y hay uno que me encanta. Es corto, tiene ritmo y ya me lo estoy imaginando escrito en una fachada. Tengo un peligro considerable en ese momento porque, en cuanto empiezo a imaginarme la tipografía, soy capaz de perdonarle casi cualquier cosa a un nombre.",
          "Así que pruebo a decirlo por teléfono. La otra persona me pide que se lo deletree. Lo repito y me pregunta si va todo junto.",
          "Si la mayor parte de los encargos de esa empresa llega por recomendación oral, quiero saber cuánto se pierde del nombre cuando pasa de una boca a otra. Ese dato pesa bastante más en mi decisión que lo bien que me había quedado la fachada."
        ]
      },
      {
        heading: "El criterio como materia prima",
        paragraphs: [
          "A menudo hablamos de tener criterio como si fuera una cualidad personal, algo parecido a tener buen gusto. A mí me resulta más útil verlo como la capacidad de explicar qué pesa más en una decisión concreta y qué estás dispuesta a sacrificar a cambio.",
          "Quizá conserve el nombre. A lo mejor esa pequeña dificultad al pronunciarlo da pie a contar una historia que merece la pena y hace que la gente lo recuerde. Tendría que probarlo. Lo interesante es que ahora sé qué necesito averiguar para defender la propuesta o descartarla.",
          "Una de las cosas que más valoro cuando trabajo con otras personas es que alguien sea capaz de decir «yo cambiaría de opinión si ocurriera esto». De repente tenemos una manera de avanzar. Podemos salir de la reunión, hacer una prueba y volver con algo que ninguno de los dos sabía al entrar."
        ]
      },
      {
        heading: "¿Qué significa ser artesana digital?",
        paragraphs: [
          "Mis materiales tienen comportamientos un poco peculiares. Un texto puede duplicar su longitud al cambiar de idioma. Una imagen puede acabar dentro de un círculo de treinta píxeles. Una interfaz que he organizado de izquierda a derecha puede llegarle a alguien como una sucesión de palabras leídas en voz alta.",
          "Hay una parte muy manual en recorrer una página entera con el teclado. Pulsas el tabulador, ves dónde estás y vuelves a pulsar. En algún momento se abre un menú, lo cierras y pierdes de vista el foco. Hasta que hiciste ese recorrido, la página parecía terminada.",
          "Para mí, la artesanía digital tiene mucho que ver con conocer esas condiciones de uso. Con saber dónde conviene acercarse muchísimo al detalle y cuándo hay que alejarse de la pantalla para entender qué está intentando hacer la persona que tienes delante.",
          "También tiene que ver con el mantenimiento. Me parece un gesto de cuidado dejar una pieza preparada para que la pueda modificar alguien que llegue al proyecto dentro de dos años. Seguramente tenga otra herramienta, otras necesidades y muy poco interés en descifrar por qué llamé «final_bueno_ahora_sí» a un archivo."
        ]
      },
      {
        heading: "Cómo cultivar la inteligencia artesanal",
        paragraphs: [
          "Hay un ejercicio que me gusta especialmente para entrenar la mirada. Elegir dos soluciones que funcionan para un mismo problema e intentar explicar en qué circunstancias elegiría cada una. Cuesta bastante más que escoger la que más me gusta.",
          "Sirve con las señales de dos estaciones, con las cartas de dos restaurantes o con los índices de dos libros. En una carta, por ejemplo, ¿qué encuentras primero cuando tienes prisa? ¿Qué te apetece leer cuando tienes toda la tarde? ¿Qué tendría que cambiar para que pudieran actualizar el precio de un plato mañana mismo?",
          "Otra práctica que merece la pena es guardar una versión descartada junto con el motivo por el que se quedó fuera. Al cabo de unos meses, volver a esa carpeta puede enseñarte bastante sobre tu manera de decidir. Quizá descubras que siempre descartas lo que te cuesta explicar. O que llevas tres proyectos resolviendo por costumbre un problema que solo existía en el primero.",
          "Y, de vez en cuando, haría a mano una parte del proceso que suelo automatizar. Aunque sea una sola vez. Es una buena manera de recordar qué decisiones toma la herramienta por mí y comprobar si sigo de acuerdo con ellas."
        ]
      },
      {
        heading: "¿Qué parte del oficio queremos conservar?",
        paragraphs: [
          "Hay una pregunta que me preocupa especialmente cuando pienso en la gente que está empezando a diseñar. Si delegamos desde el primer día todas las tareas con las que nosotros aprendimos a mirar, ¿dónde va a aprender a mirar quien venga detrás?",
          "Me encantaría ahorrarle a alguien unas cuantas tardes de trabajo repetitivo. También quiero que tenga la oportunidad de equivocarse con el espacio entre dos letras, de imprimir la palabra, de verla a distancia y de reconocer por sí misma ese pequeño agujero en mitad de la línea.",
          "Quizá una de las responsabilidades más bonitas de quienes llevamos tiempo en esto sea encontrar nuevas ocasiones para que suceda ese descubrimiento. Compartir los descartes, dejar que se vea el proceso y explicar, hasta donde sepamos, cómo supimos dónde mirar.",
          "Por eso digo que trabajo con inteligencia artesanal.",
          "La tecnología para explorar, el criterio para decidir."
        ]
      }
    ],
    faq: [
      {
        question: "¿Qué significa inteligencia artesanal en diseño?",
        answer: "Es el nombre que doy a la capacidad de aplicar el conocimiento del oficio a una situación concreta, observar qué pasa al intervenir y ajustar la decisión a partir de lo aprendido."
      },
      {
        question: "¿Hace falta usar inteligencia artificial para desarrollar esta capacidad?",
        answer: "Puedes cultivarla ajustando una composición en papel, escribiendo o construyendo un prototipo con IA. En todos los casos importa que puedas reconocer qué ha cambiado y valorar si ese cambio ayuda."
      },
      {
        question: "¿Qué diferencia hay entre artesanía digital e inteligencia artesanal?",
        answer: "Utilizo artesanía digital para hablar de la práctica de trabajar con materiales digitales. La inteligencia artesanal es la manera de observar, aprender y decidir que orienta esa práctica y que también encontramos en otros oficios."
      }
    ],
    relatedSlugs: ["que-cambia-la-ia-en-el-trabajo-de-diseno", "que-es-inteligencia-artificial"],
  },
  {
    slug: "posicionamiento-de-marca",
    title:
      "Posicionamiento de marca: cómo definir una propuesta de valor única para destacar en el mercado",
    breadcrumbTitle: "Posicionamiento de marca",
    seoTitle: "Posicionamiento de marca y propuesta de valor | Srta Serifa",
    description:
      "Qué es el posicionamiento de marca, cómo encontrar una propuesta de valor relevante y cómo llevarla a la experiencia que ofreces.",
    excerpt:
      "Antes de decidir cómo debe verse una marca, conviene entender qué lugar quiere ocupar y por qué alguien debería elegirla. El posicionamiento convierte esa intención en una dirección compartida.",
    category: "Estrategia de marca",
    publishedAt: "2026-08-15",
    updatedAt: "2026-08-24",
    readingTime: "9 min",
    keywords: [
      "posicionamiento de marca",
      "propuesta de valor",
      "estrategia de marca",
      "diferenciación",
      "branding estratégico",
    ],
    coverImage: coverPosicionamientoMarca,
    coverAlt:
      "Ilustración editorial de una bandera azul sobre un pedestal blanco en una cuadrícula clara, como metáfora de elegir una posición de marca",
    sections: [
      {
        heading: "Qué es realmente el posicionamiento de marca",
        paragraphs: [
          "El posicionamiento es el lugar que una marca quiere ocupar en la mente de las personas y la razón por la que debería ser considerada frente a otras opciones. No es una frase bonita ni una promesa aislada: es una decisión sobre el problema que resuelves, para quién lo resuelves y qué perspectiva hace reconocible tu propuesta.",
          "Una marca puede ofrecer muchas cosas y, aun así, resultar difícil de elegir. Cuando todo parece importante, nada termina siendo memorable. Posicionar significa ordenar prioridades para que el equipo pueda explicar con claridad qué hace, qué no hace y por qué su forma de hacerlo importa. Ese trabajo puede continuar en [branding estratégico](/branding-estrategico).",
        ],
      },
      {
        heading: "Posicionamiento, branding e identidad no son lo mismo",
        paragraphs: [
          "Los tres conceptos están conectados, pero responden a preguntas distintas. El posicionamiento elige el lugar que la marca quiere ocupar. El branding estratégico construye el marco de decisiones que permite sostenerlo. La identidad o imagen corporativa lo convierte en una expresión visual reconocible.",
          "Si necesitas decidir la propuesta, la diferencia y los principios de la marca, el trabajo corresponde al [branding estratégico](/branding-estrategico). Si esa dirección ya está clara y falta convertirla en un sistema visual, el siguiente paso es el [diseño de imagen corporativa](/diseno-imagen-corporativa).",
        ],
        comparison: [
          {
            eyebrow: "Posicionamiento",
            title: "Elige un lugar",
            description:
              "Define para quién existe la marca, qué promete y por qué debería ser considerada.",
            points: [
              "Audiencia prioritaria",
              "Problema y beneficio",
              "Diferencia relevante",
              "Razones para creer",
            ],
          },
          {
            eyebrow: "Branding estratégico",
            title: "Ordena las decisiones",
            description:
              "Conecta el posicionamiento con la arquitectura, el relato y los principios de marca.",
            points: [
              "Propuesta de valor",
              "Arquitectura de marca",
              "Mensajes y principios",
              "Criterios de activación",
            ],
          },
          {
            eyebrow: "Imagen corporativa",
            title: "Lo hace visible",
            description:
              "Traduce la dirección en un lenguaje visual coherente y preparado para aplicarse.",
            points: [
              "Logotipo y tipografía",
              "Color y composición",
              "Sistema gráfico",
              "Guías y aplicaciones",
            ],
          },
        ],
      },
      {
        heading: "Una metodología para encontrar tu ventaja competitiva",
        paragraphs: [
          "El punto de partida no es mirar únicamente a los competidores. Conviene observar tres planos a la vez: qué necesita la audiencia, qué alternativas ya existen y qué puede hacer la organización con credibilidad. La oportunidad aparece en la intersección entre una necesidad relevante, una diferencia reconocible y una capacidad real de sostenerla.",
          "A partir de ahí se pueden contrastar hipótesis: qué problema se está priorizando, qué beneficio se promete, qué pruebas lo respaldan y qué lenguaje entiende la persona a la que quieres atraer. La estrategia se vuelve útil cuando ayuda a tomar decisiones concretas, no cuando se queda en una descripción general del mercado.",
        ],
      },
      {
        heading: "Errores comunes al definir el posicionamiento de una startup",
        paragraphs: [
          "Un error habitual es intentar hablarle a todo el mundo desde el primer día. Otro es confundir una categoría con una diferencia: decir que eres una plataforma, una agencia o una aplicación explica qué haces, pero no por qué alguien debería preferirte.",
          "También es frecuente prometer más de lo que la experiencia puede entregar. Un posicionamiento sólido no depende solo del mensaje; necesita pruebas en el producto, el servicio, la atención y la forma de trabajar. Si la promesa y la experiencia se contradicen, la marca pierde credibilidad aunque la campaña sea llamativa.",
        ],
      },
      {
        heading: "Cómo alinear la propuesta de valor con la experiencia de usuario",
        paragraphs: [
          "La propuesta de valor debe poder reconocerse en el recorrido completo. Si prometes claridad, la navegación, los textos y los precios tienen que ayudar a entender. Si prometes acompañamiento, el producto debe ofrecer orientación en los momentos de duda. Si prometes rapidez, el flujo no puede esconder pasos innecesarios.",
          "Esta traducción conecta estrategia, contenido, diseño y desarrollo. Cada decisión de interfaz, cada respuesta del equipo y cada detalle del servicio puede confirmar o debilitar el lugar que quieres ocupar. Por eso el posicionamiento no debería quedarse en una presentación que solo consulta el departamento de marketing.",
        ],
      },
      {
        heading: "El papel del diseño estratégico en la percepción de marca",
        paragraphs: [
          "El diseño estratégico ayuda a convertir una dirección abstracta en un sistema que las personas pueden experimentar. Define jerarquías, códigos visuales, tono, comportamientos y criterios para que la marca sea reconocible sin repetirse de forma mecánica.",
          "La identidad visual importa, pero no trabaja sola. El verdadero posicionamiento aparece cuando lo que dices, lo que haces y la forma en que alguien se relaciona contigo cuentan la misma historia. Diseñar esa coherencia permite que una marca gane claridad, confianza y capacidad de crecer sin perder su sentido.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué diferencia hay entre posicionamiento e identidad de marca?",
        answer:
          "El posicionamiento define el lugar que una marca quiere ocupar y la razón para elegirla. La identidad reúne los recursos visuales, verbales y de comportamiento que ayudan a expresar y hacer reconocible esa dirección.",
      },
      {
        question: "¿Es lo mismo posicionamiento que branding estratégico?",
        answer:
          "No exactamente. El posicionamiento define el lugar que la marca quiere ocupar y la razón para elegirla. El branding estratégico amplía esa decisión con propuesta de valor, arquitectura, relato y principios para llevarla a la práctica.",
      },
      {
        question: "¿Cómo se construye una propuesta de valor?",
        answer:
          "Se construye conectando una necesidad relevante de la audiencia con un beneficio concreto y una diferencia que la organización pueda demostrar y mantener en el tiempo.",
      },
      {
        question: "¿Puede cambiar el posicionamiento de una marca?",
        answer:
          "Sí. Puede evolucionar cuando cambia el mercado, la audiencia, la oferta o la capacidad de la organización. Lo importante es que el cambio sea una decisión consciente y se traduzca en la experiencia completa.",
      },
    ],
    relatedSlugs: [
      "una-marca-digital-necesita-reglas-no-aplicaciones",
      "una-interfaz-tambien-es-branding",
    ],
  },
  {
    slug: "que-es-inteligencia-artificial",
    title: "Qué es la inteligencia artificial y para qué puede servir",
    seoTitle: "Qué es la IA y para qué sirve | Srta Serifa",
    description:
      "Qué es la inteligencia artificial, cómo funciona a grandes rasgos y en qué casos puede ayudar a una empresa a investigar, decidir, diseñar y construir mejor.",
    excerpt:
      "La inteligencia artificial no es una respuesta automática a cualquier problema. Es una tecnología que puede ampliar la capacidad de un equipo cuando se usa con contexto, criterio y objetivos claros.",
    category: "Inteligencia artificial",
    publishedAt: "2026-08-12",
    readingTime: "8 min",
    keywords: [
      "qué es la inteligencia artificial",
      "inteligencia artificial generativa",
      "aplicaciones de la inteligencia artificial",
      "IA para empresas",
    ],
    coverImage: coverQueEsInteligenciaArtificial,
    coverAlt:
      "Ilustración editorial de una mano que introduce una chispa en una máquina geométrica sobre fondo azul, como metáfora de la inteligencia artificial",
    sections: [
      {
        heading: "Una forma de reconocer patrones y generar posibilidades",
        paragraphs: [
          "La inteligencia artificial agrupa tecnologías capaces de encontrar patrones en grandes cantidades de información y de producir resultados a partir de ellos. Puede clasificar, predecir, resumir, recomendar o generar texto, imágenes, código y estructuras. No piensa como una persona ni entiende el mundo del mismo modo: calcula relaciones probables según los datos y las instrucciones que recibe.",
          "Por eso la pregunta útil no es si la IA es inteligente en términos humanos. Es qué tipo de tarea puede mejorar y qué supervisión necesita. En algunos contextos aporta velocidad; en otros, ayuda a explorar alternativas o a detectar señales que un equipo no tendría tiempo de revisar por separado. Si quieres llevar esa reflexión a un caso real, puedes ver la [consultoría de inteligencia artificial](/consultoria-inteligencia-artificial).",
        ],
      },
      {
        heading: "Qué cambia con la IA generativa",
        paragraphs: [
          "La IA generativa es la parte que ha hecho visible esta tecnología para muchas personas. A partir de una petición puede redactar un borrador, proponer una imagen, estructurar una presentación, escribir código o crear variaciones de una idea. Su valor no está en sustituir el criterio, sino en reducir el coste de empezar y comparar opciones.",
          "Esa rapidez también exige más claridad. Una instrucción vaga suele producir una respuesta vaga. Un equipo que sabe para quién trabaja, qué necesita resolver y qué límites no puede cruzar obtiene resultados más útiles y más fáciles de revisar.",
        ],
      },
      {
        heading: "Aplicaciones reales en una empresa",
        paragraphs: [
          "La IA puede apoyar tareas como sintetizar entrevistas, ordenar documentación, buscar patrones en feedback, preparar primeras versiones de contenido, traducir información, crear prototipos o automatizar operaciones repetitivas. En producto y diseño puede acelerar la investigación, la exploración y la construcción de pruebas para aprender antes.",
          "No hace falta empezar por una transformación completa. Muchas veces el mejor punto de partida es un proceso pequeño, repetitivo y medible: una tarea que consume tiempo, tiene fuentes claras y permite revisar el resultado antes de tomar una decisión importante.",
        ],
      },
      {
        heading: "Qué conviene evaluar antes de usarla",
        paragraphs: [
          "Antes de incorporar una herramienta conviene definir el problema, las fuentes de información y el nivel de riesgo. Hay tareas donde un error es fácil de detectar y corregir; otras afectan a personas, datos sensibles o decisiones de alto impacto y requieren controles mucho más estrictos. La calidad de una respuesta no sustituye su verificación.",
          "También importa decidir quién revisa, dónde se guardan los datos y cómo se documenta el proceso. Usar IA con responsabilidad significa mantener a una persona a cargo de la decisión, no solo de pulsar el botón de generar.",
        ],
      },
      {
        heading: "Qué no resuelve la IA en un producto",
        paragraphs: [
          "Una herramienta puede generar respuestas o resumir información, pero no decide por el equipo qué problema merece resolverse, qué resultado es aceptable ni quién responde cuando algo falla. Esas decisiones necesitan investigación, contexto y una persona responsable.",
          "Imagina un asistente que resume las consultas de clientes para ayudar a priorizar mejoras. Antes de incorporarlo al producto, conviene comprobar si puede usar esos datos, comparar sus resúmenes con una muestra original y definir quién revisa las conclusiones. Si omite una queja importante o interpreta mal una necesidad, el equipo debe poder corregirlo y volver a la fuente.",
          "Una prueba pequeña puede ayudar a decidir si merece la pena continuar: definir la tarea y los límites, elegir ejemplos representativos, revisar aciertos y errores y decidir qué hacer cuando el resultado no sea fiable. Si no hay datos adecuados, una forma de verificar o una intervención humana proporcionada al riesgo, puede ser mejor no automatizar esa decisión. En la [consultoría de inteligencia artificial](/consultoria-inteligencia-artificial) trabajo ese encaje entre caso de uso, producto y criterio.",
        ],
      },
      {
        heading: "La ventaja sigue siendo saber decidir",
        paragraphs: [
          "La IA hace más barato producir opciones. Eso aumenta el valor de formular buenas preguntas, elegir una dirección y reconocer qué solución encaja con un contexto real. El trabajo no desaparece: cambia de producir cada pieza a diseñar un sistema de trabajo que combine herramientas, fuentes, revisión y criterio.",
          "Una adopción útil no empieza por la herramienta de moda. Empieza por entender qué necesita el equipo para trabajar mejor y qué parte de ese proceso puede hacerse más clara, más rápida o más accesible sin perder responsabilidad.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué es la inteligencia artificial en palabras sencillas?",
        answer:
          "Es un conjunto de tecnologías que identifica patrones en datos para clasificar, predecir, recomendar o generar resultados. Puede ayudar con tareas concretas, pero necesita contexto y revisión humana.",
      },
      {
        question: "¿Para qué puede servir la inteligencia artificial en una empresa?",
        answer:
          "Puede apoyar la investigación, el análisis de información, la atención al cliente, la creación de borradores, la automatización de tareas repetitivas y la exploración de productos o servicios. El uso adecuado depende del problema, los datos y el nivel de riesgo.",
      },
      {
        question: "¿La IA generativa sustituye a las personas?",
        answer:
          "No. Puede acelerar tareas y proponer alternativas, pero no asume la responsabilidad de entender el contexto, definir prioridades ni valorar las consecuencias de una decisión.",
      },
      {
        question: "¿Cómo empezar a utilizar IA de forma responsable?",
        answer:
          "Empieza por un caso de uso pequeño y medible, define qué datos pueden utilizarse, revisa los resultados y deja clara la responsabilidad humana sobre la decisión final.",
      },
    ],
    relatedSlugs: ["que-cambia-la-ia-en-el-trabajo-de-diseno", "disenar-sistemas-no-pantallas"],
  },
  {
    slug: "una-interfaz-tambien-es-branding",
    title: "Una interfaz también es branding",
    seoTitle: "Una interfaz también es branding | Srta Serifa",
    description:
      "Una interfaz no solo organiza funciones: también construye percepción de marca. Qué decisiones de producto convierten una identidad en experiencia digital.",
    excerpt:
      "La marca no termina en el logotipo. Cada pantalla, estado, palabra y transición le dice algo al usuario sobre quién eres.",
    category: "Branding digital",
    publishedAt: "2026-08-09",
    readingTime: "6 min",
    keywords: [
      "branding digital",
      "diseño de interfaces",
      "identidad de marca",
      "producto digital",
    ],
    coverImage: coverUnaInterfazBranding,
    coverAlt:
      "Ilustración editorial de una mano que abre una puerta roja dentro de una ventana de navegador, como metáfora del branding digital",
    sections: [
      {
        heading: "La marca aparece cuando alguien usa el producto",
        paragraphs: [
          "Cuando hablamos de branding solemos pensar en un nombre, un símbolo, unos colores y una tipografía. Todo eso importa, pero es solo la parte más visible del sistema. La experiencia de uso también es una expresión de marca: el momento en que una persona entiende algo, se equivoca, espera una respuesta o recibe ayuda.",
          "Una interfaz puede comunicar precisión o improvisación, cercanía o distancia, calma o urgencia. Lo hace incluso cuando no contiene ningún logotipo. La velocidad percibida, la jerarquía, el tono de los mensajes y la forma de resolver un error construyen una opinión tan real como una campaña.",
        ],
      },
      {
        heading: "Qué decisiones de interfaz construyen marca",
        paragraphs: [
          "La personalidad de una marca digital aparece en decisiones pequeñas y repetidas. Cómo se nombra una acción. Cuánto espacio se deja entre dos ideas. Qué ocurre cuando una tarea no puede completarse. Si el sistema explica lo que está pasando o deja a la persona sola frente a una pantalla vacía.",
          "Por eso una interfaz coherente no significa que todo tenga que verse igual. Significa que las decisiones responden a una misma lógica. La identidad visual aporta reconocimiento; el producto aporta comportamiento. Juntos hacen que la marca sea algo que se puede experimentar, no solo contemplar.",
        ],
      },
      {
        heading: "De la identidad visual a la experiencia",
        paragraphs: [
          "Llevar una marca a un producto digital no consiste en aplicar colores corporativos sobre componentes prefabricados. Consiste en traducir sus principios a reglas de interacción: qué se prioriza, cómo se guía, qué nivel de control se ofrece y qué tipo de lenguaje se utiliza.",
          "Ese trabajo conecta branding, UX, contenido y tecnología. El resultado es una interfaz reconocible por su criterio, incluso en una pantalla que el equipo de marca todavía no había imaginado. Cuando el sistema necesita una dirección más amplia, el trabajo puede continuar en [consultoría de diseño](/consultoria-de-diseno).",
        ],
      },
      {
        heading: "La pregunta útil",
        paragraphs: [
          "En lugar de preguntar si una pantalla respeta la identidad, conviene preguntar qué experiencia de marca está produciendo. ¿Hace que la persona confíe? ¿Le ayuda a avanzar? ¿Explica con honestidad lo que ocurre? ¿Se comporta como la organización dice que quiere comportarse?",
          "Cuando esas respuestas están alineadas, la interfaz deja de ser una capa decorativa y se convierte en uno de los principales activos de la marca.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué relación hay entre branding y diseño de interfaces?",
        answer:
          "El branding define el significado y la personalidad de una marca; el diseño de interfaces convierte esos principios en decisiones visibles y utilizables dentro de un producto digital.",
      },
      {
        question: "¿Una interfaz puede reforzar una marca sin mostrar el logotipo?",
        answer:
          "Sí. La jerarquía, el tono, los estados, los tiempos de respuesta y la forma de acompañar al usuario comunican marca aunque el logotipo no aparezca.",
      },
    ],
    relatedSlugs: ["del-brand-system-al-design-system", "branding-y-producto-deberian-hablar-mas"],
  },
  {
    slug: "del-brand-system-al-design-system",
    title: "Brand system y design system: diferencias y cómo conectarlos",
    seoTitle: "Brand system y design system: cómo conectarlos | Srta Serifa",
    description:
      "Descubre qué diferencia un brand system de un design system y cómo convertir una identidad de marca en una experiencia digital coherente y escalable.",
    excerpt:
      "Una identidad no llega a un producto digital por simple aplicación. Necesita una traducción: principios, decisiones y componentes que puedan repetirse sin perder intención.",
    category: "Sistemas de diseño",
    publishedAt: "2026-08-09",
    updatedAt: "2026-08-24",
    readingTime: "8 min",
    keywords: [
      "brand system",
      "design system",
      "brand system vs design system",
      "sistema de diseño",
      "identidad digital",
    ],
    coverImage: coverBrandSystemDesignSystem,
    coverAlt:
      "Collage editorial de una mano que lleva formas de identidad hacia una cuadrícula modular de interfaz, como metáfora de la relación entre brand system y design system",
    sections: [
      {
        heading: "Dos sistemas, una misma intención",
        paragraphs: [
          "Un brand system organiza la expresión de una marca: su voz, sus códigos visuales, sus principios y la forma en que quiere ser reconocida. Un design system organiza la construcción de una experiencia digital: componentes, patrones, tokens, estados y reglas de uso. Puedes llevar esta relación a un proyecto de [sistemas de marca](/diseno-imagen-corporativa).",
          "No son el mismo documento ni cumplen la misma función. Pero cuando trabajan separados, el producto puede terminar hablando otro idioma. El brand system aporta intención; el design system la convierte en decisiones que un equipo puede producir y mantener.",
        ],
      },
      {
        heading: "Brand system y design system no son lo mismo",
        paragraphs: [
          "La diferencia se entiende mejor si cada sistema responde a una pregunta distinta. El brand system define qué debe expresar la marca; el design system establece cómo hacer que esa intención funcione de forma consistente en una interfaz.",
          "Confundirlos produce dos problemas: una identidad que no sabe llegar al producto o una biblioteca de componentes que funciona, pero podría pertenecer a cualquier marca. Conectarlos permite conservar significado y, al mismo tiempo, construir con precisión.",
        ],
        comparison: [
          {
            eyebrow: "Brand system",
            title: "Define la intención",
            description:
              "Organiza el significado y la expresión que deben hacer reconocible a la marca.",
            points: [
              "Principios y personalidad",
              "Voz y tono",
              "Códigos visuales",
              "Criterios de reconocimiento",
            ],
          },
          {
            eyebrow: "Design system",
            title: "La convierte en producto",
            description:
              "Documenta las decisiones necesarias para construir y mantener una experiencia digital.",
            points: [
              "Tokens y variables",
              "Componentes y patrones",
              "Estados y accesibilidad",
              "Reglas de uso y evolución",
            ],
          },
        ],
      },
      {
        heading: "La traducción ocurre en los principios",
        paragraphs: [
          "El puente entre ambos sistemas no es una biblioteca de botones. Son los principios. Si una marca quiere ser clara, el producto debe tener una jerarquía legible y mensajes que no oculten información. Si quiere ser cuidadosa, sus flujos deben anticipar dudas y tratar los errores con respeto.",
          "A partir de ahí aparecen decisiones concretas: escalas tipográficas, densidad de información, contraste, ritmo, movimiento, nomenclatura y comportamiento responsive. El componente es la consecuencia; el principio es el origen.",
        ],
      },
      {
        heading: "Una matriz para repartir decisiones",
        paragraphs: [
          "Esta matriz sirve para empezar una conversación entre equipos. Las responsabilidades son orientativas: en cada organización conviene acordar quién decide, quién implementa y quién mantiene la documentación.",
        ],
        comparison: [
          {
            eyebrow: "Color",
            title: "De la personalidad al estado",
            description:
              "Marca define la paleta y su intención. Producto decide cómo se aplica a superficies, acciones y estados, con contraste suficiente.",
            points: [
              "Lidera: marca y diseño de producto",
              "Mantiene: equipo de sistema y desarrollo",
            ],
          },
          {
            eyebrow: "Tipografía",
            title: "De la voz a la jerarquía",
            description:
              "Marca establece el carácter tipográfico. Producto lo traduce a escalas, lectura y jerarquías para distintos dispositivos.",
            points: [
              "Lidera: marca y diseño de producto",
              "Mantiene: equipo de sistema y desarrollo",
            ],
          },
          {
            eyebrow: "Tono",
            title: "De la personalidad al mensaje",
            description:
              "Marca define cómo habla la organización. Contenido y producto adaptan esa voz a instrucciones, errores y momentos de ayuda.",
            points: ["Lidera: marca y contenido", "Mantiene: contenido y equipos de producto"],
          },
          {
            eyebrow: "Interacción",
            title: "De los principios al comportamiento",
            description:
              "Marca aporta principios como claridad o cercanía. Producto y desarrollo los convierten en patrones, estados y comportamientos accesibles.",
            points: [
              "Lidera: diseño de producto y desarrollo",
              "Mantiene: equipo de sistema con marca",
            ],
          },
        ],
      },
      {
        heading: "Un ejemplo aplicado: de la identidad a la interfaz",
        paragraphs: [
          "En [Karma Financiero](/proyectos/karma-financiero), la identidad se planteó para alejar el producto de algunos códigos habituales de las fintech: interfaces oscuras, azules corporativos y una comunicación excesivamente técnica. El brand system debía sostener claridad, cercanía y calma sin perder la sensación de estar utilizando una herramienta financiera.",
          "La traducción al producto apareció en decisiones concretas: una base neutra y cálida, pequeños códigos de color para organizar la información, tipografía editorial en los momentos expresivos y una sans serif en las zonas funcionales. Esas decisiones pueden convertirse en tokens, componentes y reglas para que el producto crezca sin perder su carácter.",
          "Ese es el puente entre ambos sistemas: la identidad explica por qué una experiencia debe sentirse de una determinada manera; el design system hace que esa intención pueda repetirse, comprobarse y evolucionar.",
        ],
      },
      {
        heading: "Tres errores al pasar de marca a producto",
        paragraphs: [
          "Entregar solo el logotipo y la paleta deja sin respuesta cómo debe comportarse la marca cuando una persona necesita ayuda o comete un error. Para evitarlo, conviene acompañar cada principio con ejemplos de uso y situaciones en las que puede entrar en tensión con otra necesidad.",
          "Copiar los colores de marca sin comprobar contraste ni estados puede hacer que una interfaz sea difícil de leer o utilizar. La alternativa es acordar variantes para cada contexto y probarlas en componentes reales antes de incorporarlas al sistema.",
          "Dar por terminado el trabajo cuando se entrega la guía también genera incoherencias: el producto cambia y las decisiones quedan repartidas entre archivos. Es más útil acordar quién revisa las propuestas, dónde se documentan y cómo se comunica una modificación a los equipos que la usan. Si todavía falta definir la dirección, empieza por el [branding estratégico](/branding-estrategico); si el reto es conectar esa dirección con equipos y producto, puede ayudarte la [consultoría de diseño](/consultoria-de-diseno).",
        ],
      },
      {
        heading: "Qué debe compartir un equipo",
        paragraphs: [
          "Para que la relación funcione, diseño, marca, contenido y desarrollo necesitan compartir un vocabulario. No basta con entregar una guía visual a un equipo de producto ni una librería de componentes a un equipo de comunicación.",
          "Un sistema útil explica por qué existe cada regla, cuándo puede cambiarse y qué problema resuelve. También señala sus límites. La consistencia no consiste en bloquear la evolución, sino en hacer que evolucionar sea una decisión consciente.",
        ],
      },
      {
        heading: "El resultado es más que eficiencia",
        paragraphs: [
          "Un buen design system acelera el trabajo, reduce decisiones repetidas y mejora la accesibilidad. Pero su valor más importante es otro: permite que la marca mantenga una voz reconocible mientras el producto crece, incorpora nuevas funcionalidades y cambia de escala.",
          "El objetivo no es que cada pantalla parezca diseñada por la misma persona. Es que todas parezcan pertenecer al mismo mundo. Si quieres llevar esta relación a tu marca o a tu producto, puedes ver mis [servicios](/servicios) o [contarme tu caso](/contacto).",
        ],
      },
    ],
    faq: [
      {
        question: "¿Es lo mismo un brand system que un design system?",
        answer:
          "No. El brand system define la expresión y los principios de una marca; el design system define las reglas y piezas para construir experiencias digitales coherentes.",
      },
      {
        question: "¿Cuándo necesita una empresa un design system?",
        answer:
          "Cuando varias personas o equipos diseñan y desarrollan un producto, cuando la experiencia empieza a fragmentarse o cuando repetir decisiones ralentiza el crecimiento.",
      },
      {
        question: "¿Cómo se conectan un brand system y un design system?",
        answer:
          "Se conectan traduciendo los principios de marca a decisiones verificables de producto: jerarquía, tono, tipografía, color, movimiento, accesibilidad, componentes, estados y reglas de uso.",
      },
    ],
    relatedSlugs: ["design-tokens-que-son", "una-interfaz-tambien-es-branding", "disenar-sistemas-no-pantallas"],
  },
  {
    slug: "una-marca-digital-necesita-reglas-no-aplicaciones",
    title: "Por qué una marca digital necesita reglas, no aplicaciones",
    seoTitle: "Marca digital: reglas, no aplicaciones | Srta Serifa",
    description:
      "Una identidad digital no se resuelve con plantillas, filtros o aplicaciones aisladas. Necesita reglas que permitan tomar buenas decisiones en contextos nuevos.",
    excerpt:
      "Las herramientas producen piezas. Las reglas ayudan a decidir qué merece existir y cómo debe comportarse cuando el contexto cambia.",
    category: "Estrategia de marca",
    publishedAt: "2026-08-09",
    readingTime: "6 min",
    keywords: [
      "marca digital",
      "estrategia de marca",
      "identidad visual",
      "sistema de diseño",
      "design system",
    ],
    coverImage: coverMarcaDigitalReglas,
    coverAlt:
      "Ilustración editorial de una regla negra y un cubo blanco alineados sobre una cuadrícula amarilla, como metáfora de las reglas de una marca digital",
    sections: [
      {
        heading: "Una colección de piezas no es un sistema",
        paragraphs: [
          "Una marca puede tener un logotipo, una paleta, una presentación, varias plantillas y una carpeta llena de recursos. Aun así, puede ser difícil trabajar con ella. El problema aparece cuando nadie sabe qué hacer en una situación que no estaba prevista.",
          "Las aplicaciones resuelven casos conocidos. Una regla bien formulada ayuda a resolver también los casos nuevos. Esa diferencia es especialmente importante en digital, donde aparecen formatos, canales, estados y necesidades que cambian continuamente.",
        ],
      },
      {
        heading: "Qué hace una regla de diseño",
        paragraphs: [
          "Una regla de diseño no tiene por qué ser rígida ni hablar como un manual legal. Puede ser una frase que oriente una decisión: priorizar la claridad sobre el efecto, dejar espacio para que el contenido respire o mostrar el estado del sistema antes de pedir una acción.",
          "Las mejores reglas son memorables porque explican una intención. Después pueden convertirse en criterios para diseño, contenido, producto y desarrollo. Así, diferentes personas pueden tomar decisiones compatibles sin necesitar aprobación para cada detalle.",
        ],
      },
      {
        heading: "Cinco reglas para una marca digital que crece",
        paragraphs: [
          "1. Jerarquía: decide qué debe entenderse primero. Define cómo se distinguen títulos, información de apoyo y acciones. Sin ese criterio, cada pantalla compite por llamar la atención y las personas tienen que reconstruir la importancia de cada elemento.",
          "2. Tono: escribe para ayudar a avanzar. Explica qué ocurre, qué puede hacer la persona y qué necesita saber en cada momento. Sin una voz compartida, una marca cercana en su portada puede resultar fría o confusa cuando aparece un error.",
          "3. Color: asigna una función a cada uso. La paleta de marca necesita reglas para textos, fondos, acciones y estados, con contraste comprobado. Sin ellas, el mismo color puede significar cosas distintas o dificultar la lectura.",
          "4. Estados: diseña también la espera, el vacío y el error. Una experiencia no termina en la pantalla ideal: necesita explicar qué pasa cuando no hay datos, algo tarda o una acción falla. Sin esos estados, la promesa de claridad desaparece justo cuando más se necesita.",
          "5. Excepciones: establece cuándo se puede adaptar una regla y quién la revisa. Documentar el motivo de un cambio permite que el sistema evolucione. Sin ese acuerdo, las excepciones se acumulan hasta que nadie sabe qué criterio sigue vigente.",
          "Estas reglas conectan la intención con decisiones concretas. El [diseño de imagen corporativa](/diseno-imagen-corporativa) define los códigos visuales; el artículo sobre [brand system y design system](/publicaciones/del-brand-system-al-design-system) explica cómo llevarlos a componentes y comportamientos digitales.",
        ],
      },
      {
        heading: "La marca como infraestructura",
        paragraphs: [
          "Pensar la marca como infraestructura cambia la pregunta. Ya no se trata solo de cómo se ve una pieza, sino de qué capacidad le da a la organización. ¿Permite lanzar una nueva funcionalidad sin empezar de cero? ¿Ayuda a incorporar a alguien nuevo? ¿Hace más fácil detectar una decisión que se aleja de la personalidad buscada?",
          "Una marca digital madura no depende de que una persona concreta esté en todas las reuniones. Sus principios están suficientemente claros como para viajar por el equipo.",
        ],
      },
      {
        heading: "Reglas para moverse, no para quedarse quietos",
        paragraphs: [
          "El valor de un sistema de diseño no está en impedir que algo cambie. Está en permitir que cambie sin perder el sentido. Las reglas deben tener un núcleo estable y una zona de interpretación: lo que siempre debe mantenerse y lo que puede adaptarse al contexto.",
          "Cuando una marca consigue ese equilibrio, deja de depender de aplicaciones cerradas y gana una forma más flexible de crecer. Si necesitas ordenar ese sistema desde el principio, consulta el servicio de [branding estratégico](/branding-estrategico).",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué es un sistema de diseño?",
        answer:
          "Es un conjunto de principios, componentes y reglas que ayuda a diseñar y construir experiencias digitales coherentes. Puede traducir la identidad de una marca a webs, productos, contenidos y otros contextos digitales.",
      },
      {
        question: "¿Por qué las plantillas no son suficientes para una marca?",
        answer:
          "Porque una plantilla resuelve un formato concreto, mientras que una regla ayuda a tomar decisiones cuando aparece un nuevo formato o una situación no prevista.",
      },
    ],
    relatedSlugs: ["del-brand-system-al-design-system", "disenar-sistemas-no-pantallas"],
  },
  {
    slug: "branding-y-producto-deberian-hablar-mas",
    title: "Branding y producto deberían hablar más",
    seoTitle: "Branding y producto deberían hablar más | Srta Serifa",
    description:
      "Cuando branding y producto trabajan separados, la marca promete una cosa y la experiencia entrega otra. Cómo construir una conversación más útil entre ambos equipos.",
    excerpt:
      "La marca atrae una expectativa y el producto la confirma, la matiza o la rompe. Por eso no deberían encontrarse solo al final del proceso.",
    category: "Branding y producto",
    publishedAt: "2026-08-09",
    readingTime: "6 min",
    keywords: [
      "branding y producto",
      "diseño de producto",
      "estrategia de marca",
      "experiencia digital",
    ],
    coverImage: coverBrandingProducto,
    coverAlt:
      "Ilustración editorial de dos manos que unen una pieza roja y otra verde, como metáfora de la colaboración entre branding y producto",
    sections: [
      {
        heading: "La promesa y la experiencia",
        paragraphs: [
          "Branding y producto trabajan sobre momentos distintos de una misma relación. La marca formula una promesa y crea una expectativa. El producto aparece después para demostrar si esa promesa tenía fundamento. Esa conexión es uno de los puntos de partida de la [dirección de producto digital](/desarrollo-web-empresas).",
          "Si una empresa se presenta como sencilla y su onboarding es confuso, el problema no pertenece únicamente a UX. Si habla de cuidado y sus mensajes de error culpan al usuario, la incoherencia es también un problema de marca.",
        ],
      },
      {
        heading: "Dónde se pierde la conversación",
        paragraphs: [
          "A menudo branding participa al principio, producto toma el relevo y ambos vuelven a encontrarse cuando hay que preparar una campaña o un lanzamiento. En ese intervalo, las decisiones importantes se toman sin compartir contexto.",
          "El resultado suele ser una identidad bien presentada y una experiencia que la utiliza como decoración. La solución no es sumar reuniones de aprobación, sino compartir preguntas desde el principio: qué queremos que la persona entienda, sienta y pueda hacer.",
        ],
      },
      {
        heading: "Una colaboración más concreta",
        paragraphs: [
          "Branding puede aportar principios de personalidad, tono y diferenciación. Producto puede aportar necesidades, restricciones, comportamientos y evidencia de uso. Diseño funciona como espacio de traducción entre ambas perspectivas.",
          "Cuando se trabaja así, una decisión de interfaz deja de ser solo estética y una decisión de marca deja de ser abstracta. Ambas se pueden evaluar por la calidad de la experiencia que producen.",
        ],
      },
      {
        heading: "La marca se prueba en los detalles",
        paragraphs: [
          "La conversación se vuelve especialmente valiosa en los bordes: el primer uso, el pago, una espera, una cancelación, una notificación o un error. Son lugares donde la persona necesita saber si puede confiar.",
          "Ahí es donde branding y producto deberían hablar más: no para que todo tenga el mismo aspecto, sino para que la experiencia tenga el mismo criterio.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Por qué deben colaborar branding y producto?",
        answer:
          "Porque la marca genera expectativas y el producto las confirma mediante una experiencia concreta. Si ambos equipos trabajan separados, puede aparecer una distancia entre lo que se promete y lo que se vive.",
      },
      {
        question: "¿Quién debe liderar la conexión entre marca y producto?",
        answer:
          "No tiene que depender de un único rol. Necesita principios compartidos y una colaboración continua entre marca, producto, diseño, contenido y tecnología.",
      },
    ],
    relatedSlugs: [
      "una-interfaz-tambien-es-branding",
      "una-marca-digital-necesita-reglas-no-aplicaciones",
    ],
  },
  {
    slug: "disenar-sistemas-no-pantallas",
    title: "Diseñar sistemas, no pantallas",
    seoTitle: "Diseñar sistemas, no pantallas | Srta Serifa",
    description:
      "Diseñar sistemas permite crear productos digitales coherentes, escalables y más fáciles de mantener. La pantalla es una salida; el sistema es la lógica que la hace posible.",
    excerpt:
      "Una pantalla resuelve un instante. Un sistema permite resolver una familia entera de situaciones con coherencia.",
    category: "Diseño de producto",
    publishedAt: "2026-08-09",
    readingTime: "7 min",
    keywords: [
      "diseño de sistemas",
      "diseño de producto digital",
      "design system",
      "diseño escalable",
    ],
    coverImage: coverDisenarSistemas,
    coverAlt:
      "Ilustración editorial de una escalera modular que conduce a un círculo turquesa, como metáfora de diseñar sistemas y no solo pantallas",
    sections: [
      {
        heading: "La pantalla es la evidencia, no el proyecto completo",
        paragraphs: [
          "Una pantalla es una fotografía de un sistema en un momento concreto. Muestra una combinación de contenido, componentes, reglas y decisiones. Cuando diseñamos solo la pantalla, corremos el riesgo de optimizar la imagen y olvidar todo lo que tendrá que ocurrir alrededor.",
          "Un producto real contiene estados vacíos, errores, permisos, diferentes tamaños, contenidos inesperados y personas que llegan con objetivos distintos. Diseñar para ese conjunto es diseñar un sistema.",
        ],
      },
      {
        heading: "Qué significa pensar en sistemas",
        paragraphs: [
          "Significa buscar patrones antes de dibujar excepciones. Entender qué decisiones se repiten, qué variables pueden cambiar y qué relaciones deben mantenerse estables. También significa diseñar la lógica de una experiencia, no únicamente su composición visual.",
          "El trabajo puede incluir arquitectura de información, flujos, componentes, tokens, contenido, estados y criterios de accesibilidad. No todo tiene que convertirse en una biblioteca enorme. El sistema debe tener el tamaño del problema que ayuda a resolver.",
        ],
      },
      {
        heading: "Más consistencia y menos trabajo perdido",
        paragraphs: [
          "Cuando cada pantalla se resuelve como una pieza independiente, las inconsistencias aparecen rápido: botones que hacen cosas distintas, mensajes con tonos incompatibles o patrones que se repiten con pequeñas variaciones.",
          "Un sistema bien pensado reduce ese trabajo perdido. Permite reutilizar lo que ya funciona, detectar contradicciones y reservar la energía de diseño para las decisiones que sí son nuevas.",
        ],
      },
      {
        heading: "Mini auditoría: ¿necesita tu equipo un sistema?",
        paragraphs: [
          "Puedes copiar estas preguntas y responderlas con quienes diseñan, escriben y desarrollan el producto. Busca ejemplos concretos en las últimas funcionalidades o proyectos, no solo una impresión general.",
        ],
        comparison: [
          {
            eyebrow: "Decisiones y experiencia",
            title: "Mira lo que se repite",
            description:
              "Revisa varias pantallas o recorridos que resuelvan necesidades parecidas.",
            points: [
              "¿Se vuelven a decidir los mismos colores, textos o componentes en cada proyecto?",
              "¿Hay botones o formularios parecidos que se comportan de forma diferente?",
              "¿Están definidos los estados vacíos, de carga y de error?",
            ],
          },
          {
            eyebrow: "Trabajo en equipo",
            title: "Mira cómo se mantiene",
            description: "Comprueba cómo se comparten y actualizan las decisiones.",
            points: [
              "¿Sabe el equipo dónde consultar las reglas y cuándo hacer una excepción?",
              "¿Están claros los responsables de revisar y actualizar los componentes?",
              "¿Se comprueban accesibilidad y funcionamiento con desarrollo antes de reutilizarlos?",
            ],
          },
        ],
      },
      {
        heading: "Cómo interpretar las respuestas",
        paragraphs: [
          "Si encuentras decisiones repetidas, diferencias difíciles de justificar o reglas que nadie mantiene, elige primero un recorrido y reúne sus problemas. No necesitas una biblioteca completa para empezar: documenta los patrones que más se repiten, acuerda quién los cuida y comprueba si ayudan en la siguiente funcionalidad.",
          "Si las respuestas muestran una forma de trabajo clara, revisa si sigue funcionando cuando cambian el equipo o el producto. Puedes apoyarte en la [consultoría de diseño](/consultoria-de-diseno) para ordenar criterios y, cuando toque construirlos, en el [desarrollo web para empresas](/desarrollo-web-empresas).",
        ],
      },
      {
        heading: "Diseñar para lo que todavía no existe",
        paragraphs: [
          "La prueba de un sistema no es cuánto se parece la primera pantalla al prototipo. Es qué ocurre cuando llega la siguiente funcionalidad. Si el equipo puede ampliarlo sin romperlo, el diseño está haciendo su trabajo.",
          "Diseñar sistemas es aceptar que el producto seguirá cambiando. El objetivo no es anticiparlo todo, sino crear una base que pueda aprender, adaptarse y seguir siendo reconocible.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué diferencia hay entre diseñar una pantalla y diseñar un sistema?",
        answer:
          "Diseñar una pantalla resuelve una situación concreta; diseñar un sistema define patrones y reglas capaces de resolver muchas situaciones relacionadas con coherencia.",
      },
      {
        question: "¿Un sistema de diseño sirve solo para grandes empresas?",
        answer:
          "No. Un sistema pequeño y bien dimensionado también ayuda a equipos pequeños a reducir decisiones repetidas y mantener una experiencia coherente mientras el producto crece.",
      },
    ],
    relatedSlugs: [
      "del-brand-system-al-design-system",
      "una-marca-digital-necesita-reglas-no-aplicaciones",
    ],
  },
  {
    slug: "que-cambia-la-ia-en-el-trabajo-de-diseno",
    title: "Qué cambia la IA en el trabajo de diseño",
    seoTitle: "Qué cambia la IA en el trabajo de diseño | Srta Serifa",
    description:
      "La inteligencia artificial está cambiando cómo investigamos, exploramos y producimos diseño. Qué tareas acelera y por qué el criterio sigue siendo el trabajo principal.",
    excerpt:
      "La IA reduce el coste de producir opciones. Por eso aumenta el valor de saber formular problemas, elegir direcciones y reconocer cuándo una solución tiene sentido.",
    category: "Diseño e inteligencia artificial",
    publishedAt: "2026-08-09",
    readingTime: "7 min",
    keywords: [
      "IA y diseño",
      "inteligencia artificial diseño",
      "futuro del diseño",
      "diseño generativo",
    ],
    coverImage: coverIaDiseno,
    coverAlt:
      "Ilustración editorial de unas tijeras que cortan una línea y la convierten en una idea, como metáfora de la inteligencia artificial en diseño",
    sections: [
      {
        heading: "La IA cambia el coste de explorar",
        paragraphs: [
          "La inteligencia artificial permite generar referencias, variaciones, textos, estructuras y prototipos con una velocidad que hace unos años no era razonable. Eso cambia una parte importante del trabajo: explorar deja de ser tan caro.",
          "Pero producir más opciones no equivale a encontrar una mejor dirección. Cuando las alternativas se multiplican, también aumenta la necesidad de tener un criterio capaz de ordenar, descartar y explicar.",
        ],
      },
      {
        heading: "Qué tareas puede acelerar",
        paragraphs: [
          "La IA puede ayudar a sintetizar entrevistas, agrupar señales, proponer preguntas, comparar referencias, generar primeras arquitecturas de contenido o convertir una hipótesis en un prototipo que permita aprender antes.",
          "También puede reducir el tiempo de algunas tareas mecánicas y abrir posibilidades para equipos pequeños. La clave está en utilizarla dentro de un proceso con objetivos claros, fuentes revisables y momentos de decisión humana.",
        ],
      },
      {
        heading: "Lo que no debería delegarse sin más",
        paragraphs: [
          "Definir el problema, entender a las personas, interpretar el contexto, decidir qué no hacer y asumir las consecuencias de una solución siguen necesitando responsabilidad. Una IA puede producir una respuesta convincente y estar equivocada, ser superficial o no tener en cuenta una restricción importante.",
          "En diseño, el criterio no es un filtro final que se aplica a una imagen terminada. Es la capacidad de elegir qué merece atención desde el principio.",
        ],
      },
      {
        heading: "El nuevo trabajo es diseñar el sistema de trabajo",
        paragraphs: [
          "La pregunta más productiva no es si la IA sustituirá a los diseñadores, sino qué partes del proceso queremos hacer más rápidas, más accesibles o más rigurosas. Eso exige diseñar un sistema de trabajo: herramientas, prompts, fuentes, revisiones, límites y criterios de calidad.",
          "La IA puede ampliar la capacidad de un equipo. La dirección sigue dependiendo de su capacidad para comprender, elegir y hacerse cargo del resultado. Para aterrizar esa oportunidad en una experiencia concreta, puedes conocer la [consultoría de inteligencia artificial](/consultoria-inteligencia-artificial).",
        ],
      },
    ],
    faq: [
      {
        question: "¿Cómo está cambiando la IA el trabajo de diseño?",
        answer:
          "Está acelerando la exploración, la síntesis y la producción de primeras opciones. Al mismo tiempo, aumenta la importancia del criterio, la investigación, la edición y la responsabilidad sobre las decisiones.",
      },
      {
        question: "¿Puede la IA sustituir el criterio de un diseñador?",
        answer:
          "No. Puede proponer alternativas y automatizar tareas, pero no comprende por sí sola el contexto completo, las prioridades del negocio ni las consecuencias humanas de una decisión.",
      },
    ],
    relatedSlugs: ["inteligencia-artesanal", "disenar-sistemas-no-pantallas"],
  },
];

export const articleBySlug = new Map(articles.map((article) => [article.slug, article]));
