import { assetPath } from "@/lib/assets";
import {
  Banner,
  Category,
  FabricOrColor,
  Order,
  Product,
  Review,
  SiteSettings,
} from "@/types/store";

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: "cat-teepees",
    slug: "teepees-infantiles",
    name: "Teepees Infantiles",
    subtitle: "Refugios mágicos de juego",
    description:
      "Carpas teepee confeccionadas a mano con telas suaves y detalles personalizables para crear un rincón único de lectura y juego.",
    imageUrl: assetPath("/images/categories/teepees.jpg"),
    accentColor: "turquoise",
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "cat-babyswing",
    slug: "babyswing-columpios-infantiles",
    name: "BabySwing",
    subtitle: "Columpios infantiles de tela",
    description:
      "Columpios infantiles artesanales con opción de bordado personalizado, pensados para acompañar momentos de juego bajo supervisión adulta.",
    imageUrl: assetPath("/images/categories/babyswing.jpg"),
    accentColor: "pink",
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "cat-sensorial",
    slug: "sensorialkids-columpios-sensoriales",
    name: "SensorialKids",
    subtitle: "Columpios sensoriales",
    description:
      "Columpios tipo capullo confeccionados con telas elásticas suaves para brindar contención y juego sensorial supervisado.",
    imageUrl: assetPath("/images/categories/sensorial.jpg"),
    accentColor: "lilac",
    displayOrder: 3,
    isActive: true,
  },
  {
    id: "cat-babynest",
    slug: "babynest-y-accesorios",
    name: "Babynest y Accesorios",
    subtitle: "Nidos y detalles para bebés",
    description:
      "Nidos contenedores, almohaditas y mantas confeccionadas a mano con telas delicadas. Uso exclusivamente bajo supervisión de un adulto.",
    imageUrl: assetPath("/images/categories/babynest.jpg"),
    accentColor: "fuchsia",
    displayOrder: 4,
    isActive: true,
  },
];

export const INITIAL_FABRICS_AND_COLORS: FabricOrColor[] = [
  {
    id: "col-rosa",
    kind: "color",
    name: "Rosa Pastel",
    hexColor: "#F4B6D2",
    isActive: true,
  },
  {
    id: "col-turquesa",
    kind: "color",
    name: "Turquesa Sugar",
    hexColor: "#59C5C6",
    isActive: true,
  },
  {
    id: "col-lila",
    kind: "color",
    name: "Lila Suave",
    hexColor: "#C5A0D8",
    isActive: true,
  },
  {
    id: "col-fucsia",
    kind: "color",
    name: "Fucsia Dulce",
    hexColor: "#E94B91",
    isActive: true,
  },
  {
    id: "col-crema",
    kind: "color",
    name: "Blanco Crema",
    hexColor: "#FFF3E6",
    isActive: true,
  },
  {
    id: "col-negro-rojo",
    kind: "color",
    name: "Negro & Rojo Clásico",
    hexColor: "#2B2629",
    isActive: true,
  },
  {
    id: "pat-floral-dulce",
    kind: "estampado",
    name: "Estampado Floral Dulce",
    patternCss:
      "radial-gradient(circle at 25% 25%, #E94B91 12%, transparent 13%), radial-gradient(circle at 75% 70%, #59C5C6 11%, transparent 12%), radial-gradient(circle at 50% 50%, #F4B6D2 14%, transparent 15%), #FFF9F4",
    isActive: true,
  },
  {
    id: "pat-estrellitas",
    kind: "estampado",
    name: "Estrellitas y Destellos",
    patternCss:
      "radial-gradient(circle at 20% 30%, #C5A0D8 10%, transparent 11%), radial-gradient(circle at 70% 25%, #F4B6D2 10%, transparent 11%), radial-gradient(circle at 45% 75%, #59C5C6 10%, transparent 11%), #FFF9F4",
    isActive: true,
  },
  {
    id: "pat-bosque-alegre",
    kind: "estampado",
    name: "Aventura Infantil",
    patternCss:
      "linear-gradient(135deg, #FCE8F2 25%, #E3F6F6 25%, #E3F6F6 50%, #FCE8F2 50%, #FCE8F2 75%, #F2EAF7 75%)",
    isActive: true,
  },
  {
    id: "pat-liso-algodon",
    kind: "estampado",
    name: "Liso Algodón Suave",
    patternCss: "linear-gradient(180deg, #FFF9F4 0%, #F8ECE4 100%)",
    isActive: true,
  },
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: "ban-navidad-2026",
    title: "Esta Navidad, regala magia, diversión y momentos inolvidables",
    subtitle:
      "Teepees infantiles, BabySwing, columpios sensoriales y Babynest confeccionados a mano y personalizados con amor en Chile.",
    badgeText: "Campaña Navideña SugarKids",
    ctaLabel: "Ver productos",
    ctaHref: "/productos",
    imageUrl: assetPath("/images/banners/navidad-2026.jpg"),
    theme: "navidad",
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "ban-personalizados",
    title: "Diseños únicos hechos a mano para tu peque",
    subtitle:
      "Elige colores, estampados de telas y personaliza con su nombre cada creación de SugarKids – Dulce Infancia.",
    badgeText: "Personaliza a tu gusto",
    ctaLabel: "Personalizar ahora",
    ctaHref: "/personalizados",
    imageUrl: assetPath("/images/banners/personalizados-collage.jpg"),
    theme: "general",
    displayOrder: 2,
    isActive: true,
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-teepee-dulce",
    slug: "teepee-infantil-dulce-aventura",
    name: "Teepee Infantil Dulce Aventura (Demo)",
    categoryId: "cat-teepees",
    categorySlug: "teepees-infantiles",
    categoryName: "Teepees Infantiles",
    shortDescription:
      "Carpa teepee confeccionada a mano con base acolchada y detalles personalizables.",
    description:
      "Producto de demostración editable desde /admin. Carpa teepee infantil hecha a mano para crear un espacio cálido de juego y lectura en la habitación. Puedes configurar su precio, dimensiones reales, telas disponibles y tiempo de confección desde el panel de administración.",
    priceClp: 69990,
    salePriceClp: 59990,
    hidePrice: false,
    images: [assetPath("/images/categories/teepees.jpg"), assetPath("/images/banners/navidad-2026.jpg")],
    features: [
      "Confección artesanal chilena",
      "Ventana lateral y lazos de sujeción",
      "Personalizable en colores y estampados",
    ],
    materials: ["Telas de algodón (configurar detalle exacto en Admin)", "Varillas de madera"],
    dimensions: "Configurar medidas exactas en /admin",
    availability: "a_pedido",
    craftingTime: "Configurar tiempo de confección en /admin",
    careInstructions:
      "Lavar la funda textil en ciclo delicado con agua fría. No usar cloro. Secar a la sombra.",
    safetyWarning:
      "Armar sobre superficie plana y verificar que las varillas queden firmemente aseguradas. Utilizar bajo supervisión de un adulto.",
    isFeatured: true,
    isNew: true,
    isCustomizable: true,
    isActive: true,
    isDemoData: true,
    colorIds: ["col-turquesa", "col-rosa", "col-lila", "col-crema"],
    patternIds: ["pat-bosque-alegre", "pat-estrellitas", "pat-floral-dulce"],
    customizationConfig: {
      allowColors: true,
      allowPatterns: true,
      allowChildName: true,
      childNameLabel: "Nombre para banderín o placa",
      allowAdditionalNotes: true,
      variants: ["Modelo Clásico 4 varillas", "Modelo Amplio (configurar en Admin)"],
      accessories: [
        { id: "acc-cojin-estrella", name: "Cojín estrella decorativo", priceClp: 8990 },
        { id: "acc-guirnalda", name: "Guirnalda de tela personalizada", priceClp: 9990 },
      ],
    },
  },
  {
    id: "prod-babyswing-clasico",
    slug: "babyswing-columpio-infantil-personalizado",
    name: "BabySwing – Columpio Infantil Personalizado (Demo)",
    categoryId: "cat-babyswing",
    categorySlug: "babyswing-columpios-infantiles",
    categoryName: "BabySwing",
    shortDescription:
      "Columpio infantil de tela con barra de madera y nombre bordado a elección.",
    description:
      "Producto de demostración editable desde /admin. Columpio infantil confeccionado a mano con asiento acolchado, cuerdas resistentes y opción de bordar el nombre del niño o niña en el respaldo.",
    priceClp: 45990,
    salePriceClp: null,
    hidePrice: false,
    images: [assetPath("/images/categories/babyswing.jpg")],
    features: [
      "Asiento acolchado y suave al tacto",
      "Bordado personalizado con el nombre",
      "Diseño artesanal SugarKids",
    ],
    materials: ["Tela resistente y suave", "Barras de madera pulida", "Cuerdas trenzadas"],
    dimensions: "Configurar medidas exactas y rango recomendado en /admin",
    availability: "a_pedido",
    craftingTime: "Configurar tiempo de confección en /admin",
    careInstructions:
      "Desarmar siguiendo las indicaciones de cuidado. Lavar la parte textil a mano o en ciclo suave con agua fría.",
    safetyWarning:
      "IMPORTANTE: Instalar únicamente en un punto de anclaje estructural verificado (viga o soporte resistente). Verificar nudos y sujeciones antes de cada uso. Utilizar siempre bajo supervisión directa de un adulto.",
    isFeatured: true,
    isNew: true,
    isCustomizable: true,
    isActive: true,
    isDemoData: true,
    colorIds: ["col-negro-rojo", "col-rosa", "col-turquesa", "col-lila"],
    patternIds: ["pat-liso-algodon", "pat-estrellitas"],
    customizationConfig: {
      allowColors: true,
      allowPatterns: true,
      allowChildName: true,
      childNameLabel: "Nombre bordado en el respaldo",
      allowAdditionalNotes: true,
      variants: ["Respaldo Orejitas", "Respaldo Clásico"],
      accessories: [
        { id: "acc-mosqueton", name: "Kit de sujeción (consultar compatibilidad)", priceClp: null },
      ],
    },
  },
  {
    id: "prod-sensorial-capullo",
    slug: "columpio-sensorial-capullo-lila",
    name: "SensorialKids – Columpio Sensorial Capullo (Demo)",
    categoryId: "cat-sensorial",
    categorySlug: "sensorialkids-columpios-sensoriales",
    categoryName: "SensorialKids",
    shortDescription:
      "Columpio sensorial envolvente en tela suave para juego y regulación.",
    description:
      "Producto de demostración editable desde /admin. Columpio tipo capullo pensado para momentos de juego sensorial y calma en casa. Configura el precio, medidas y especificaciones verificadas desde el panel de administración.",
    priceClp: 54990,
    salePriceClp: 48990,
    hidePrice: false,
    images: [assetPath("/images/categories/sensorial.jpg")],
    features: [
      "Tela envolvente de tacto suave",
      "Colores personalizables",
      "Confección chilena a pedido",
    ],
    materials: ["Tela elástica suave (configurar composición exacta en Admin)"],
    dimensions: "Configurar dimensiones exactas en /admin",
    availability: "a_pedido",
    craftingTime: "Configurar tiempo de confección en /admin",
    careInstructions:
      "Lavar a mano o en lavadora en bolsa protectora con agua fría. No usar secadora.",
    safetyWarning:
      "IMPORTANTE: Requiere instalación en techo o viga estructural capaz de soportar carga dinámica, utilizando herrajes adecuados. Uso exclusivo bajo supervisión adulta continua. No exceder la capacidad indicada por el fabricante tras configurar especificaciones.",
    isFeatured: true,
    isNew: false,
    isCustomizable: true,
    isActive: true,
    isDemoData: true,
    colorIds: ["col-lila", "col-turquesa", "col-fucsia", "col-rosa"],
    patternIds: ["pat-liso-algodon"],
    customizationConfig: {
      allowColors: true,
      allowPatterns: false,
      allowChildName: false,
      allowAdditionalNotes: true,
      variants: ["Tamaño Estándar (configurar en Admin)"],
      accessories: [],
    },
  },
  {
    id: "prod-babynest-floral",
    slug: "babynest-floral-con-almohada-y-manta",
    name: "Babynest Floral & Accesorios (Demo)",
    categoryId: "cat-babynest",
    categorySlug: "babynest-y-accesorios",
    categoryName: "Babynest y Accesorios",
    shortDescription:
      "Nido contenedor confeccionado a mano con telas suaves. Uso supervisado.",
    description:
      "Producto de demostración editable desde /admin. Babynest artesanal diseñado como espacio acogedor para momentos de descanso y juego despierto junto a mamá o papá. Configurable en telas, colores y accesorios a juego.",
    priceClp: null,
    salePriceClp: null,
    hidePrice: true,
    images: [assetPath("/images/categories/babynest.jpg")],
    features: [
      "Bordes acolchados y lazo ajustable",
      "Telas suaves seleccionables",
      "Opción de set con manta y cojín",
    ],
    materials: ["Algodón suave y relleno hipoalergénico (configurar detalle en Admin)"],
    dimensions: "Configurar medidas exactas en /admin",
    availability: "a_pedido",
    craftingTime: "Configurar tiempo de confección en /admin",
    careInstructions:
      "Lavar en ciclo delicado con detergente suave para bebé. Secar horizontalmente a la sombra.",
    safetyWarning:
      "ADVERTENCIA DE USO SEGURO: Este Babynest NO es una superficie segura para dormir sin supervisión ni un producto seguro para colecho. Utilizar únicamente con el bebé despierto o bajo supervisión visual directa y constante de un adulto, sobre superficies planas y firmes.",
    isFeatured: true,
    isNew: true,
    isCustomizable: true,
    isActive: true,
    isDemoData: true,
    colorIds: ["col-fucsia", "col-rosa", "col-crema", "col-turquesa"],
    patternIds: ["pat-floral-dulce", "pat-estrellitas", "pat-liso-algodon"],
    customizationConfig: {
      allowColors: true,
      allowPatterns: true,
      allowChildName: true,
      childNameLabel: "Nombre del bebé (opcional en manta o etiqueta)",
      allowAdditionalNotes: true,
      variants: ["Solo Babynest", "Set Babynest + Manta con lazo"],
      accessories: [
        { id: "acc-manta-lazo", name: "Manta con cinta a juego", priceClp: null },
        { id: "acc-cojin-floral", name: "Cojín decorativo a juego", priceClp: null },
      ],
    },
  },
  {
    id: "prod-mantitas-chiporro",
    slug: "mantitas-con-chiporro-personalizadas",
    name: "Mantitas con Chiporro (Demo)",
    categoryId: "cat-babynest",
    categorySlug: "babynest-y-accesorios",
    categoryName: "Babynest y Accesorios",
    shortDescription:
      "Mantitas infantiles suaves y abrigadoras con reverso de chiporro y estampados divertidos.",
    description:
      "Producto editable desde /admin. Mantitas confeccionadas a mano con telas estampadas llenas de color y reverso de chiporro suave para abrigar en paseos, coche o momentos de descanso supervisado.",
    priceClp: null,
    salePriceClp: null,
    hidePrice: true,
    images: [assetPath("/images/products/mantitas-chiporro.jpg")],
    features: [
      "Reverso de chiporro extra suave",
      "Variedad de estampados infantiles",
      "Confección artesanal chilena con etiqueta SugarKids",
    ],
    materials: ["Tela estampada suave y reverso de chiporro (configurar detalle en Admin)"],
    dimensions: "Configurar medidas exactas en /admin",
    availability: "a_pedido",
    craftingTime: "Configurar tiempo de confección en /admin",
    careInstructions:
      "Lavar en agua fría con programa delicado. No usar cloro ni planchar el chiporro. Secar a la sombra.",
    safetyWarning:
      "Para bebés pequeños, utilizar siempre bajo supervisión de un adulto y siguiendo las recomendaciones de sueño seguro.",
    isFeatured: true,
    isNew: true,
    isCustomizable: true,
    isActive: true,
    isDemoData: true,
    colorIds: ["col-rosa", "col-turquesa", "col-lila", "col-fucsia"],
    patternIds: ["pat-estrellitas", "pat-floral-dulce", "pat-bosque-alegre"],
    customizationConfig: {
      allowColors: true,
      allowPatterns: true,
      allowChildName: true,
      childNameLabel: "Nombre personalizado (opcional)",
      allowAdditionalNotes: true,
      variants: ["Tamaño Bebé / Coche", "Tamaño Infantil (configurar en Admin)"],
      accessories: [],
    },
  },
];

// Opiniones reales de clientes: vacías por defecto para permanecer ocultas mientras no existan
export const INITIAL_REVIEWS: Review[] = [];

export const INITIAL_ORDERS: Order[] = [];

export const INITIAL_SETTINGS: SiteSettings = {
  brandName: "SugarKids",
  brandTagline: "Dulce Infancia",
  topBarMessages: [
    "Despachos a todo Chile",
    "Productos hechos a mano",
    "Personaliza a tu gusto",
  ],
  whatsappNumber: "56900000000",
  whatsappGreeting:
    "¡Hola SugarKids! Me gustaría realizar el siguiente pedido:",
  instagramHandle: "@sugarkids_",
  instagramUrl: "https://www.instagram.com/sugarkids_/",
  contactEmail: "hola@sugarkids.cl",
  contactLocation: "Chile · Confección artesanal a pedido y envíos a todo el país",
  aboutTitle: "Sobre SugarKids – Dulce Infancia",
  aboutDescription:
    "Somos un emprendimiento chileno dedicado a crear productos infantiles confeccionados a mano con dedicación, cariño y materiales seleccionados.",
  aboutStory:
    "Cada teepee, BabySwing, columpio sensorial y Babynest nace en nuestro taller buscando acompañar momentos reales de juego, alegría y dulzura en familia. Nos encanta que cada familia pueda elegir colores, estampados y detalles personalizados para hacer cada pieza única.",
  nexoCreditText: "Diseñado y desarrollado por NEXO Studio",
  nexoCreditHandle: "@nexo.studio.cl",
  nexoCreditUrl: "https://www.instagram.com/nexo.studio.cl/",
  faqs: [
    {
      id: "faq-1",
      question: "¿Cómo realizo un pedido personalizado?",
      answer:
        "Elige el producto que te guste, selecciona colores, estampado de tela, escribe el nombre si deseas personalizarlo y agrégalo al carrito. Al finalizar, completa tus datos de envío y presiona «Enviar pedido por WhatsApp» para coordinar directamente con nosotras.",
    },
    {
      id: "faq-2",
      question: "¿Hacen envíos a todo Chile?",
      answer:
        "Sí, realizamos despachos a todas las regiones de Chile por pagar o según coordinación directa al confirmar tu pedido por WhatsApp.",
    },
    {
      id: "faq-3",
      question: "¿Cuál es el tiempo estimado de confección?",
      answer:
        "Como nuestros productos son hechos a mano y personalizados, cada ficha indica su tiempo estimado de confección o puedes consultarnos directamente según la fecha en que lo necesites.",
    },
    {
      id: "faq-4",
      question: "¿Qué precauciones debo considerar con el Babynest y los columpios?",
      answer:
        "El Babynest debe utilizarse siempre bajo supervisión directa de un adulto y nunca como superficie para dormir sin supervisión ni para colecho. Los columpios BabySwing y SensorialKids requieren instalación en un soporte estructural seguro y supervisión adulta en todo momento.",
    },
  ],
  legalPages: {
    privacidad: {
      slug: "privacidad",
      title: "Políticas de Privacidad",
      updatedAt: "2026",
      sections: [
        {
          heading: "Uso de datos personales",
          body: "En SugarKids – Dulce Infancia recopilamos únicamente los datos que ingresas voluntariamente al cotizar o coordinar un pedido (nombre, teléfono, correo electrónico, región, comuna y dirección de despacho) con el fin exclusivo de gestionar tu compra y envío.",
        },
        {
          heading: "Cookies y analítica",
          body: "Utilizamos almacenamiento local del navegador para conservar tu carrito de compras y favoritos. Las herramientas de analítica (como Google Analytics o Meta Pixel, cuando estén habilitadas) solo se activan si otorgas tu consentimiento en el aviso de cookies.",
        },
      ],
    },
    terminos: {
      slug: "terminos",
      title: "Términos y Condiciones",
      updatedAt: "2026",
      sections: [
        {
          heading: "Productos hechos a mano y personalizados",
          body: "Cada producto de SugarKids es confeccionado artesanalmente. Las tonalidades de telas y estampados pueden presentar ligeras variaciones propias del trabajo manual y la iluminación de pantalla.",
        },
        {
          heading: "Confirmación de pedidos",
          body: "Los pedidos enviados por WhatsApp quedan sujetos a confirmación de disponibilidad de telas, plazos de confección y coordinación de pago y despacho.",
        },
      ],
    },
    despacho: {
      slug: "despacho",
      title: "Políticas de Despacho",
      updatedAt: "2026",
      sections: [
        {
          heading: "Cobertura en Chile",
          body: "Despachamos a todo Chile continental e insular mediante empresas de transporte convenidas, informando el número de seguimiento una vez enviado tu pedido.",
        },
        {
          heading: "Plazos de confección y envío",
          body: "Los productos disponibles se despachan según coordinación; los productos a pedido comienzan su confección una vez confirmado el pedido.",
        },
      ],
    },
    cambios: {
      slug: "cambios-y-devoluciones",
      title: "Cambios y Devoluciones",
      updatedAt: "2026",
      sections: [
        {
          heading: "Productos personalizados",
          body: "Los productos confeccionados con nombre bordado o personalizaciones específicas se realizan exclusivamente para cada cliente, por lo que revisamos cada detalle contigo antes de confeccionar.",
        },
        {
          heading: "Fallas de confección o transporte",
          body: "Si tu pedido presenta algún inconveniente de confección o daño durante el traslado, contáctanos dentro de los primeros días tras recibirlo para evaluarlo y darte una solución.",
        },
      ],
    },
    cuidados: {
      slug: "cuidados-y-seguridad",
      title: "Cuidados y Recomendaciones de Uso Seguro",
      updatedAt: "2026",
      sections: [
        {
          heading: "Seguridad en Babynest",
          body: "El Babynest NO es una superficie segura para dormir sin supervisión ni un producto seguro para colecho. Debe usarse exclusivamente sobre superficies planas y firmes, con el bebé bajo supervisión directa y continua de un adulto.",
        },
        {
          heading: "Instalación y uso de columpios (BabySwing y SensorialKids)",
          body: "Los columpios deben instalarse únicamente en vigas o soportes estructurales resistentes y verificados. Revisa siempre cuerdas, costuras y mosquetones antes de cada uso y utilízalos bajo supervisión constante de un adulto.",
        },
        {
          heading: "Lavado y mantención textil",
          body: "Lavar en agua fría con detergente suave y programa delicado. Evitar cloro y secadora para preservar los colores, estampados y fibras.",
        },
      ],
    },
  },
};
