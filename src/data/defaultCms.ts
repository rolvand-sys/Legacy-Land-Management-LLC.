import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'llm-v1',
  updatedAt: '2026-12-22T15:00:00.000Z',
  theme: {
    primaryColor: '#D4551B',
    primaryDarkColor: '#B84410',
    accentColor: '#E2B484',
    lightGreenColor: '#22A65B',
    darkSurfaceColor: '#211716',
    darkCardColor: '#32231F',
  },
  business: {
    businessName: 'Legacy Land Management, LLC',
    shortName: 'Legacy Land Management',
    brandMonogram: 'LLM',
    ownerName: 'Chris',
    assistantName: 'Jesie',
    primaryKeyword: {
      en: 'Forestry Mulching & Land Clearing',
      es: 'Triturado Forestal y Limpieza de Terrenos',
    },
    cityState: 'Glen Saint Mary, FL',
    serviceArea:
      'Jacksonville, Glen Saint Mary, Macclenny, Orange Park, Middleburg, Fleming Island, St. Johns, Callahan, Yulee, Baldwin — Duval, Baker, Clay, St. Johns & Nassau Counties, FL + SE Georgia',
    serviceCities: [
      'Jacksonville, FL',
      'Glen Saint Mary, FL',
      'Macclenny, FL',
      'Orange Park, FL',
      'Middleburg, FL',
      'St. Johns, FL',
    ],
    phone: '(904) 254-3741',
    phoneHref: 'tel:+19042543741',
    email: 'legacylm20@gmail.com',
    operatingHours: {
      en: 'Flexible · By Appointment (Weekend Availability)',
      es: 'Horario Flexible · Con Cita (Fines de Semana Disponibles)',
    },
    googleRating: 4.8,
    googleReviewCount: 3,
    googleRatingLabel: {
      en: '4.8 ★ · 5+ Years in Business · Verified Google Reviews',
      es: '4.8 ★ · 5+ Años de Experiencia · Reseñas Verificadas en Google',
    },
    logoUrl: '/assets/llm/logo.webp',
    heroImageUrl: '/assets/llm/work-01.jpg',
    assistantAvatarUrl: '/assets/llm/jesie-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, lawn edge or pad prep',
        subtitleEs: 'Lote residencial, borde de patio o plataforma',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre brush clearing & selective mulching',
        subtitleEs: 'Limpieza de maleza y triturado selectivo (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre forestry mulching or lot clearing',
        subtitleEs: 'Triturado forestal o desmonte completo de 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homestead, trail, right-of-way or fence line',
        subtitleEs: 'Finca, sendero, derecho de vía o cerca',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Acreage & commercial tracts',
        subtitleEs: 'Descuento multi-acre · Fincas y terrenos extensos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Tall Weeds',
        labelEs: 'Maleza Ligera y Hierba Alta',
        descriptionEn: 'Overgrown grass, briars, small saplings & fence-line regrowth',
        descriptionEs: 'Pasto crecido, zarzas, brotes pequeños y cercas cubiertas',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Palmetto & Underbrush',
        labelEs: 'Palmetto y Maleza Media',
        descriptionEn: 'Saw palmetto, dense scrub, vines & saplings up to 4"–5" trunk',
        descriptionEs: 'Palmetto, matorral espeso, enredaderas y árboles hasta 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber & Storm Debris',
        labelEs: 'Arboleda Densa y Tormenta',
        descriptionEn: 'Thick pine & oak understory, windfall, dense trees & heavy cleanup',
        descriptionEs: 'Pinos y robles densos, ramas caídas y limpieza pesada',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'grading',
        icon: 'shovel',
        price: 650,
        labelEn: 'Site Prep, Grading & Land Reclaiming',
        labelEs: 'Preparación de Sitio y Nivelación',
        descriptionEn: 'Building pads, drainage grading, dirt work & reclaimed field shaping',
        descriptionEs: 'Plataformas, drenaje, movimiento de tierra y recuperación de lotes',
      },
      {
        id: 'trails',
        icon: 'truck',
        price: 550,
        labelEn: 'Trail Creation & Wildlife Food Plots',
        labelEs: 'Creación de Senderos y Áreas de Caza',
        descriptionEn: 'Cut clean access lanes, riding trails, hunting paths & food plots',
        descriptionEs: 'Apertura de caminos de acceso, senderos y parcelas para fauna',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 450,
        labelEn: 'Stump Grinding & Storm Cleanup',
        labelEs: 'Rebaje de Tocones y Limpieza de Tormenta',
        descriptionEn: 'Clear downed timber, storm debris & unwanted stumps cleanly',
        descriptionEs: 'Retiro de árboles caídos, restos de tormenta y tocones',
      },
      {
        id: 'fence',
        icon: 'wrench',
        price: 400,
        labelEn: 'Survey, Right-of-Way & Fence Lines',
        labelEs: 'Linderos, Derechos de Vía y Cercas',
        descriptionEn: 'Open clean boundary corridors along acreage lines & property fencing',
        descriptionEs: 'Franja limpia junto a linderos y cercas de propiedades rurales',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Forestry Mulching & Land Clearing · Jacksonville & NE Florida',
        es: 'Triturado Forestal y Limpieza de Terrenos · Jacksonville y NE Florida',
      },
      licensedLabel: {
        en: '5+ Years in Business',
        es: '5+ Años de Experiencia',
      },
      spanishBadge: {
        en: 'Kubota SVL95-2s · Commercial Grading',
        es: 'Kubota SVL95-2s · Nivelación Comercial',
      },
      subheadline: {
        en: 'Professional forestry mulching, brush & underbrush clearing, site preparation, grading, trails, and storm cleanup across Jacksonville, Glen Saint Mary, Northeast Florida, and Southeast Georgia. Owner-operated by Chris with our Kubota SVL95-2s drum mulcher and heavy grading equipment.',
        es: 'Triturado forestal profesional, limpieza de maleza, preparación de sitio, nivelación, senderos y limpieza de tormenta en Jacksonville, Glen Saint Mary, Noreste de Florida y Sureste de Georgia. Operado directamente por Chris con Kubota SVL95-2s y equipo pesado de nivelación.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call',
        es: 'Llamar',
      },
      serviceAreaPrefix: {
        en: 'Serving Jacksonville, NE FL & SE Georgia',
        es: 'Sirviendo Jacksonville, NE FL y SE Georgia',
      },
      formTitle: {
        en: 'Request Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      formSubtitle: {
        en: 'Tell Chris about your Jacksonville, Baker County, or NE Florida property and request a walk-through quote.',
        es: 'Cuéntale a Chris sobre tu propiedad en Jacksonville, Baker County o el Noreste de Florida y coordina tu cotización.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Budgeting · Free Estimates',
        es: 'Presupuesto Transparente · Estimados Gratis',
      },
      title: {
        en: 'Legacy Land Management Lot Estimator',
        es: 'Calculadora de Limpieza de Terrenos',
      },
      subtitle: {
        en: 'Get a preliminary ballpark estimate for forestry mulching, underbrush clearing, site prep, trails, or fence-line work.',
        es: 'Obtén un rango preliminar para triturado forestal, limpieza de maleza, preparación de sitio, senderos o cercas.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed by Chris after evaluating your Northeast Florida or Southeast Georgia property.',
        es: 'Valores preliminares de referencia. El precio final lo confirma Chris tras evaluar tu terreno en el Noreste de Florida o Sureste de Georgia.',
      },
      lockFormTitle: {
        en: 'Save Your Estimate',
        es: 'Guarda Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Send this preliminary range directly to Chris to schedule your property walkthrough.',
        es: 'Envía este estimado preliminar a Chris para coordinar la visita a tu propiedad.',
      },
    },
    calendar: {
      kicker: {
        en: 'Property Walkthroughs',
        es: 'Visitas al Terreno',
      },
      title: {
        en: 'Schedule a Free On-Site Evaluation',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick a preferred window below to review your lot scope, access points, mulching, or grading needs across NE Florida & SE Georgia.',
        es: 'Elige un horario preferido para revisar el alcance, accesos y necesidades de triturado o nivelación en NE Florida y SE Georgia.',
      },
    },
    services: {
      kicker: {
        en: 'NE Florida & SE Georgia · Residential & Commercial',
        es: 'NE Florida y SE Georgia · Residencial y Comercial',
      },
      title: {
        en: 'Forestry Mulching, Clearing & Site Prep',
        es: 'Triturado Forestal, Desmonte y Preparación',
      },
      subtitle: {
        en: 'From selective underbrush mulching around mature live oaks to full field clearing, grading, and trail creation—built to reclaim your land cleanly.',
        es: 'Desde triturado selectivo protegiendo robles maduros hasta desmonte completo, nivelación y creación de senderos para recuperar tu terreno.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real NE Florida Field Work · 9 Photos',
        es: 'Trabajos Reales en NE Florida · 9 Fotos',
      },
      title: {
        en: 'Legacy Land Management in Action',
        es: 'Legacy Land Management en Acción',
      },
      subtitle: {
        en: 'Real forestry mulching, selective clearing, residential yard before-and-after results, owner Chris with our Kubota SVL95-2s, and heavy grading equipment.',
        es: 'Fotos reales de triturado forestal, limpieza selectiva, antes y después residencial, Chris junto a nuestra Kubota SVL95-2s y equipo pesado de nivelación.',
      },
    },
    reviews: {
      kicker: {
        en: '4.8 ★ on Google · 5+ Years in Business',
        es: '4.8 ★ en Google · 5+ Años de Experiencia',
      },
      title: {
        en: 'What Local Clients Say',
        es: 'Lo Que Dicen Nuestros Clientes',
      },
      subtitle: {
        en: 'Verified 5-star Google reviews from property owners across Northeast Florida praising Chris for fast response, fair quotes, weekend effort, and clean results.',
        es: 'Reseñas verificadas de 5 estrellas en Google de propietarios del Noreste de Florida que destacan la puntualidad, precios justos y compromiso de Chris.',
      },
      leaveReviewNote: {
        en: 'Proudly serving Jacksonville, Glen Saint Mary, Baker County, NE Florida & SE Georgia · Call (904) 254-3741.',
        es: 'Sirviendo con orgullo Jacksonville, Glen Saint Mary, Baker County, NE Florida y SE Georgia · Llama al (904) 254-3741.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Forestry Mulching & Land Clearing FAQ',
        es: 'Preguntas Frecuentes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Answers about our equipment, service coverage around Jacksonville and Glen Saint Mary, FL, flexible scheduling, and how to get a quote from Chris.',
        es: 'Respuestas sobre nuestro equipo, cobertura en Jacksonville y Glen Saint Mary, FL, agenda flexible y cómo cotizar con Chris.',
      },
    },
    footer: {
      tagline: {
        en: 'Legacy Land Management, LLC — Forestry mulching, brush clearing, site preparation, grading, trails & storm cleanup serving Jacksonville, NE Florida & SE Georgia.',
        es: 'Legacy Land Management, LLC — Triturado forestal, limpieza de maleza, preparación de sitio, nivelación, senderos y limpieza de tormenta en Jacksonville, NE Florida y SE Georgia.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Jesie with Legacy Land Management, LLC serving Jacksonville & Northeast Florida. Ask me about forestry mulching, brush clearing, site prep, or schedule a free walkthrough with Chris!",
      welcomeEs:
        '¡Hola! Soy Jesie de Legacy Land Management, LLC en Jacksonville y el Noreste de Florida. Pregúntame por triturado forestal, limpieza de maleza, nivelación o agenda una visita gratis con Chris.',
      extraInstructions:
        'You are Jesie, the friendly bilingual virtual assistant for Legacy Land Management, LLC — based in Glen Saint Mary, FL 32040 (Baker County), serving Greater Jacksonville, Northeast Florida, and Southeast Georgia. Owner/Operator: Chris. Primary Phone: (904) 254-3741. Secondary Phone: (904) 654-5463. Email: legacylm20@gmail.com. Website: https://landclearingjacksonvillefl.net/. Google Rating: 4.8 stars, 5+ years in business (clients praise Chris for being professional, friendly, on time, fair quotes, and even coming out on a Sunday on short notice). Google Profile: https://maps.app.goo.gl/jwpc962zmnXZjYcTA. Facebook: https://www.facebook.com/LegacyLM. Instagram: https://www.instagram.com/legacylm20/. Equipment: Kubota SVL95-2s compact track loader with heavy-duty drum forestry mulcher plus commercial grading/bulldozer equipment. Services: Forestry Mulching, Brush & Underbrush Land Clearing (Field & Lot Clearance), Site Preparation / Grading / Dirt Work & Land Reclaiming, Selective Tree Clearing / Right-of-Way / Survey & Fence-Line Clearing, Trail Creation & Wildlife Food Plots, Storm Damage Cleanup / Stump Grinding & Invasive Species Removal. Service Area: Jacksonville, Glen Saint Mary, Macclenny, Orange Park, Middleburg, Fleming Island, St. Johns, Callahan, Yulee, Baldwin (Duval, Baker, Clay, St. Johns & Nassau Counties, FL) plus Southeast Georgia. Note: Scheduling is flexible and by appointment (including weekend availability)—direct visitors to call Chris at (904) 254-3741 or (904) 654-5463, email legacylm20@gmail.com, or book a walkthrough on the page. Preliminary estimator ballpark figures: Minimum mobilization is $1,100; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching',
      titleEs: 'Triturado Forestal',
      summaryEn:
        'Single-step mulching with our Kubota SVL95-2s and heavy-duty drum forestry mulcher turns dense palmetto, brush, and saplings into protective organic mulch.',
      summaryEs:
        'Triturado en un solo paso con nuestra Kubota SVL95-2s y cabezal forestal de tambor que convierte palmetto, maleza y brotes en mantillo orgánico.',
      highlightsEn: [
        'Preserves topsoil & prevents erosion',
        'No burn piles or expensive hauling fees',
        'Selectively clears around mature oaks & pines',
      ],
      highlightsEs: [
        'Preserva el suelo y evita erosión',
        'Sin quemas ni costos de acarreo',
        'Protege robles y pinos maduros',
      ],
    },
    {
      id: 'brush-clearing',
      number: '02',
      icon: 'layers',
      titleEn: 'Brush & Lot Clearing',
      titleEs: 'Limpieza de Maleza y Lotes',
      summaryEn:
        'Complete field, residential lot, and underbrush clearing across Jacksonville, Baker County, and NE Florida to open overgrown acreage for practical use.',
      summaryEs:
        'Limpieza integral de campos, lotes residenciales y maleza espesa en Jacksonville, Baker County y NE Florida para recuperar terrenos.',
      highlightsEn: [
        'Residential yards & multi-acre fields',
        'Removes thick scrub, briars & palmettos',
        'Fast turnaround with clean finish',
      ],
      highlightsEs: [
        'Patios residenciales y campos extensos',
        'Elimina matorral denso, zarzas y palmetto',
        'Respuesta rápida y acabado limpio',
      ],
    },
    {
      id: 'site-prep-grading',
      number: '03',
      icon: 'shovel',
      titleEn: 'Site Prep, Grading & Dirt Work',
      titleEs: 'Preparación de Sitio y Nivelación',
      summaryEn:
        'Prepare building pads, reclaim low or uneven acreage, shape proper drainage slopes, and handle rough grading for residential and commercial projects.',
      summaryEs:
        'Preparamos plataformas de construcción, recuperamos terrenos irregulares, conformamos pendientes de drenaje y nivelación residencial y comercial.',
      highlightsEn: [
        'Homesite, barn & commercial prep',
        'Drainage shaping & land reclaiming',
        'Bulldozer & track-loader capability',
      ],
      highlightsEs: [
        'Plataformas para casas, galpones y obra',
        'Drenaje y recuperación de terreno',
        'Capacidad con bulldozer y orugas',
      ],
    },
    {
      id: 'selective-clearing',
      number: '04',
      icon: 'wrench',
      titleEn: 'Selective Clearing & Fence Lines',
      titleEs: 'Despeje Selectivo y Cercas',
      summaryEn:
        'Targeted clearing for right-of-way corridors, survey access paths, property boundaries, and fence lines without disturbing the trees you want to keep.',
      summaryEs:
        'Despeje preciso para derechos de vía, líneas de topografía, linderos y cercas sin dañar los árboles que deseas conservar.',
      highlightsEn: [
        'Survey & boundary line corridors',
        'Right-of-way & utility access',
        'Clean fence-line maintenance',
      ],
      highlightsEs: [
        'Corredores para topografía y linderos',
        'Derechos de vía y accesos de servicio',
        'Mantenimiento limpio de cercas',
      ],
    },
    {
      id: 'trails-food-plots',
      number: '05',
      icon: 'trees',
      titleEn: 'Trails & Wildlife Food Plots',
      titleEs: 'Senderos y Parcelas de Fauna',
      summaryEn:
        'Carve scenic walking or ATV trails, hunting access paths, and wildlife food plots through thick Northeast Florida and Southeast Georgia timberland.',
      summaryEs:
        'Abrimos senderos peatonales o para cuatrimotos, caminos de caza y parcelas para fauna en bosques del Noreste de Florida y Sureste de Georgia.',
      highlightsEn: [
        'Custom trail widths & smooth beds',
        'Hunting lanes & food plot prep',
        'Maintains natural woodland privacy',
      ],
      highlightsEs: [
        'Ancho a medida y superficie pareja',
        'Caminos de caza y parcelas de siembra',
        'Conserva la privacidad del bosque',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Cleanup, Stumps & Invasives',
      titleEs: 'Tormenta, Tocones y Especies Invasoras',
      summaryEn:
        'Respond quickly to downed timber and hurricane debris, grind unwanted stumps, and eliminate invasive vegetation overtaking your property.',
      summaryEs:
        'Respuesta ágil ante árboles caídos y escombros de tormenta, rebaje de tocones y eliminación de vegetación invasora en tu propiedad.',
      highlightsEn: [
        'Downed tree & storm debris cleanup',
        'Stump grinding & root clearing',
        'Invasive species control & mulching',
      ],
      highlightsEs: [
        'Limpieza de árboles y ramas de tormenta',
        'Rebaje de tocones y raíces',
        'Control de especies invasoras',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'llm-work-01',
      url: '/assets/llm/work-01.jpg',
      titleEn: 'Kubota SVL95-2s Forestry Mulcher in Action',
      titleEs: 'Kubota SVL95-2s con Trituradora Forestal',
      locationEn: 'Jacksonville / NE Florida',
      locationEs: 'Jacksonville / Noreste de Florida',
      captionEn:
        'Our orange Kubota SVL95-2s paired with a heavy-duty red drum forestry mulcher cutting through dense Florida pines and saw palmetto.',
      captionEs:
        'Nuestra Kubota SVL95-2s equipada con trituradora forestal de tambor abriendo paso entre pinos y palmetto denso de Florida.',
    },
    {
      id: 'llm-work-02',
      url: '/assets/llm/work-02.jpg',
      titleEn: 'Before: Overgrown Brush & Saplings',
      titleEs: 'Antes: Maleza Densa y Brotes Altos',
      locationEn: 'Northeast Florida · Before',
      locationEs: 'Noreste de Florida · Antes',
      captionEn:
        'Thick brush and uncontrolled scrub overgrowth before Legacy Land Management mobilized for full clearing and mulching.',
      captionEs:
        'Matorral espeso y maleza descontrolada antes de la intervención de Legacy Land Management para despeje y triturado.',
    },
    {
      id: 'llm-work-03',
      url: '/assets/llm/work-03.jpg',
      titleEn: 'Before: Heavy Saw Palmetto Understory',
      titleEs: 'Antes: Sotobosque Denso de Palmetto',
      locationEn: 'Baker County / NE FL · Before',
      locationEs: 'Baker County / NE FL · Antes',
      captionEn:
        'Dense palmetto and pine undergrowth limiting visibility and access across a wooded Northeast Florida acreage tract.',
      captionEs:
        'Palmetto espeso y vegetación baja bajo pinos que bloqueaban la visibilidad y el acceso en un terreno rural de Florida.',
    },
    {
      id: 'llm-work-04',
      url: '/assets/llm/work-04.jpg',
      titleEn: 'After: Open Cleared Lot & Pine Border',
      titleEs: 'Después: Lote Despejado con Borde de Pinos',
      locationEn: 'Jacksonville Area, FL · After',
      locationEs: 'Área de Jacksonville, FL · Después',
      captionEn:
        'Wide-open cleared residential acreage bordered by tall pines—ready for homesite prep, fencing, or clean lawn maintenance.',
      captionEs:
        'Lote residencial completamente despejado rodeado de pinos altos, listo para construcción, cercado o mantenimiento.',
    },
    {
      id: 'llm-work-05',
      url: '/assets/llm/work-05.jpg',
      titleEn: 'Selective Underbrush Mulching Under Pines',
      titleEs: 'Triturado Selectivo Bajo Pinos Maduros',
      locationEn: 'Glen Saint Mary, FL · After',
      locationEs: 'Glen Saint Mary, FL · Después',
      captionEn:
        'Canopy pines preserved cleanly with an even, erosion-fighting layer of fresh organic mulch across the cleared forest floor.',
      captionEs:
        'Pinos altos preservados con una capa uniforme de mantillo orgánico que protege el suelo contra la erosión.',
    },
    {
      id: 'llm-work-06',
      url: '/assets/llm/work-06.jpg',
      titleEn: 'Before: Overgrown Residential Oak Treeline',
      titleEs: 'Antes: Borde Residencial Invadido Bajo Robles',
      locationEn: 'Northeast Florida · Before',
      locationEs: 'Noreste de Florida · Antes',
      captionEn:
        'Backyard perimeter choked with tangled brush, vines, and overgrown greenery creeping right onto the manicured lawn edge.',
      captionEs:
        'Límite del patio invadido por maleza enredada y vegetación espesa avanzando sobre el borde del césped residencial.',
    },
    {
      id: 'llm-work-07',
      url: '/assets/llm/work-07.jpg',
      titleEn: 'After: Clean Mulched Live-Oak Edge',
      titleEs: 'Después: Borde de Robles Limpio y Triturado',
      locationEn: 'Northeast Florida · After',
      locationEs: 'Noreste de Florida · Después',
      captionEn:
        'The same residential oak treeline reclaimed and cleanly mulched—preserving mature live oaks while opening usable yard space.',
      captionEs:
        'El mismo borde residencial recuperado y triturado limpiamente, conservando los robles maduros y ampliando el patio.',
    },
    {
      id: 'llm-work-08',
      url: '/assets/llm/work-08.jpg',
      titleEn: 'Meet Chris & Our Kubota SVL95-2s',
      titleEs: 'Chris y Nuestra Kubota SVL95-2s',
      locationEn: 'Owner-Operated · Legacy Land Management',
      locationEs: 'Operado por su Dueño · Legacy Land Management',
      captionEn:
        'Owner Chris on the job site in front of our Kubota SVL95-2s forestry mulcher—hands-on service on every residential and commercial project.',
      captionEs:
        'Chris en obra frente a nuestra Kubota SVL95-2s: atención directa y personal en cada proyecto residencial y comercial.',
    },
    {
      id: 'llm-work-09',
      url: '/assets/llm/work-09.jpg',
      titleEn: 'Heavy Grading & Commercial Site Prep',
      titleEs: 'Nivelación Pesada y Preparación Comercial',
      locationEn: 'NE Florida & SE Georgia',
      locationEs: 'NE Florida y SE Georgia',
      captionEn:
        'Commercial bulldozer grading power ready for larger land reclaiming, dirt work, building pads, and acreage preparation.',
      captionEs:
        'Potencia comercial de nivelación con bulldozers para recuperación de terrenos, movimiento de tierra y grandes superficies.',
    },
  ],
  reviews: [
    {
      id: 'rev-everette-sweet',
      author: 'Everette Sweet',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: 'Google Review',
      dateEs: 'Reseña de Google',
      textEn: 'Chris done an awesome job. Glad to have run across him. Thank you so much sir.',
      textEs: 'Chris hizo un trabajo increíble. Qué suerte haberlo encontrado. Muchas gracias.',
    },
    {
      id: 'rev-john-souder',
      author: 'John Souder',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: 'Google Review',
      dateEs: 'Reseña de Google',
      textEn:
        'Chris was professional and friendly. Gave me a quote and finished the work as he described. All work was done well and completed on time. I would recommend Legacy to everyone.',
      textEs:
        'Chris fue profesional y muy amable. Me dio una cotización y terminó el trabajo tal como lo describió. Todo quedó bien hecho y a tiempo. Recomiendo Legacy a todos.',
    },
    {
      id: 'rev-christopher-babcock',
      author: 'Christopher Babcock',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: 'Google Review',
      dateEs: 'Reseña de Google',
      textEn:
        'Chris came out on a Sunday on short notice and did an excellent job. He really went out of his way to go above and beyond expectation and I will definitely be calling him back for future work!',
      textEs:
        'Chris vino un domingo con poco aviso e hizo un trabajo excelente. Realmente superó las expectativas y sin duda volveré a llamarlo para futuros proyectos.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does Legacy Land Management, LLC serve?',
      questionEs: '¿Qué zonas atiende Legacy Land Management, LLC?',
      answerEn:
        'We are based in Glen Saint Mary, FL 32040 (Baker County) and serve Greater Jacksonville, Northeast Florida, and Southeast Georgia—including Macclenny, Orange Park, Middleburg, Fleming Island, St. Johns, Callahan, Yulee, Baldwin, and Duval, Baker, Clay, St. Johns & Nassau Counties.',
      answerEs:
        'Nuestra base está en Glen Saint Mary, FL 32040 (Baker County) y atendemos todo Jacksonville, el Noreste de Florida y el Sureste de Georgia, incluyendo Macclenny, Orange Park, Middleburg, Fleming Island, St. Johns, Callahan, Yulee y Baldwin.',
    },
    {
      id: 'faq-services',
      questionEn: 'What land clearing services do you offer?',
      questionEs: '¿Qué servicios de limpieza de terrenos ofrecen?',
      answerEn:
        'We handle forestry mulching, brush and underbrush clearing, field and lot clearance, site prep, grading, land reclaiming, selective tree clearing, right-of-way and fence-line clearing, trail creation, wildlife food plots, storm cleanup, stump grinding, and invasive species removal.',
      answerEs:
        'Realizamos triturado forestal, limpieza de maleza y lotes, preparación de sitio, nivelación, recuperación de terrenos, despeje selectivo, derechos de vía y cercas, senderos, parcelas para fauna, limpieza de tormentas, rebaje de tocones y control de especies invasoras.',
    },
    {
      id: 'faq-equipment',
      questionEn: 'What equipment does Chris run?',
      questionEs: '¿Qué equipo utiliza Chris?',
      answerEn:
        'We run a Kubota SVL95-2s compact track loader paired with a heavy-duty drum forestry mulcher for fast, low-impact clearing, plus heavy grading equipment for larger site prep and dirt work projects.',
      answerEs:
        'Operamos una cargadora sobre orugas Kubota SVL95-2s con trituradora forestal de tambor de alto rendimiento y equipo pesado de nivelación para proyectos de preparación de sitio y movimiento de tierra.',
    },
    {
      id: 'faq-weekend',
      questionEn: 'Do you offer flexible or weekend scheduling?',
      questionEs: '¿Ofrecen horarios flexibles o fines de semana?',
      answerEn:
        'Yes! We work by appointment with flexible scheduling to fit your timeline, including weekend availability when needed—just ask Chris when you call or book a walkthrough.',
      answerEs:
        '¡Sí! Trabajamos con cita previa y horarios flexibles adaptados a tu proyecto, incluyendo disponibilidad los fines de semana cuando se requiera.',
    },
    {
      id: 'faq-contact',
      questionEn: 'How can I request a free quote from Chris?',
      questionEs: '¿Cómo puedo pedir una cotización gratis con Chris?',
      answerEn:
        'Call or text (904) 254-3741 or (904) 654-5463, email legacylm20@gmail.com, use the estimator or walkthrough calendar on this page, or message us on Facebook (@LegacyLM) and Instagram (@legacylm20).',
      answerEs:
        'Llama al (904) 254-3741 o (904) 654-5463, escribe a legacylm20@gmail.com, usa la calculadora o agenda en esta página, o contáctanos por Facebook (@LegacyLM) e Instagram (@legacylm20).',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
