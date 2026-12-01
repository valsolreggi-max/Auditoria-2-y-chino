import { Language } from '../i18n';

export interface ServiceStep {
  step: string;
  title: string;
  desc: string;
}

export interface OwnerServiceItem {
  id: string;
  number: string;
  title: string;
  headline: string;
  intro: string;
  steps: ServiceStep[];
  closing: string;
  ctaText: string;
  consultationType: 'owner';
}

export interface BuyerServiceItem {
  id: string;
  number: string;
  title: string;
  headline: string;
  intro: string;
  steps: ServiceStep[];
  ctaText: string;
  consultationType: 'buyer' | 'general';
}

export interface ServicesPageContent {
  headerEyebrow: string;
  headerTitle: string;
  ownerSectionEyebrow: string;
  buyerSectionEyebrow: string;
  howCanIHelp: string;
  bottomEyebrow: string;
  bottomTitle: string;
  bottomSubtitle: string;
  bottomBtnConsult: string;
  bottomBtnContact: string;
  ownerServices: OwnerServiceItem[];
  buyerServices: BuyerServiceItem[];
  /** Si es true, el nombre del servicio es el H2 y el headline va debajo como frase corta. */
  titlesAsHeadings?: boolean;
  /** Bloque de informes periciales (opcional por idioma). */
  expertSectionEyebrow?: string;
  expertServices?: BuyerServiceItem[];
  /** Título y descripción para buscadores (opcional por idioma). */
  seoTitle?: string;
  seoDescription?: string;
}

export const SERVICES_I18N: Record<Language, ServicesPageContent> = {
  es: {
    headerEyebrow: 'SERVICIOS',
    headerTitle: 'Servicios inmobiliarios en la Costa Dorada y la Costa del Garraf',
    seoTitle: 'Servicios Inmobiliarios en Costa Dorada y Costa del Garraf | Golden Coast',
    seoDescription:
      'Alquiler turístico, temporal y de larga duración, venta de viviendas, personal shopper inmobiliario, reubicación e informes periciales inmobiliarios en la Costa Dorada y la Costa del Garraf, con una API diplomada.',
    titlesAsHeadings: true,
    ownerSectionEyebrow: '¿TIENES UNA PROPIEDAD?',
    buyerSectionEyebrow: '¿BUSCAS UNA PROPIEDAD?',
    expertSectionEyebrow: '¿NECESITAS SABER CUÁNTO VALE UNA VIVIENDA?',
    howCanIHelp: '¿Cómo puedo ayudarte?',
    bottomEyebrow: 'CUÉNTAME TU CASO',
    bottomTitle: '¿No sabes qué servicio necesitas?',
    bottomSubtitle: 'Escucho tu situación y tus objetivos, y te propongo el servicio que mejor se adapta a ti.',
    bottomBtnConsult: 'Consultar sobre mi propiedad',
    bottomBtnContact: 'Ir a formulario de contacto',
    ownerServices: [
      {
        id: 'alquiler-vacacional',
        number: '1',
        title: 'Gestión de alquiler turístico',
        headline: 'Me ocupo de tu vivienda turística, desde la puesta a punto hasta la atención a los huéspedes.',
        intro:
          'Cada propietario tiene necesidades diferentes. Por eso adapto el servicio a cada vivienda, ofreciendo desde gestiones puntuales hasta una gestión integral del alquiler vacacional en Sitges, Vilanova i la Geltrú, Cubelles, Cunit, Segur de Calafell y Calafell.',
        steps: [
          {
            step: '01',
            title: 'Analizo tu propiedad',
            desc: 'Valoro la vivienda y defino contigo el nivel de gestión que mejor se adapta a tus necesidades.',
          },
          {
            step: '02',
            title: 'Preparo tu vivienda',
            desc: 'Te asesoro en todo lo necesario para la puesta a punto de tu propiedad, de forma que esté preparada para ofrecer una excelente experiencia a los huéspedes desde el primer día.',
          },
          {
            step: '03',
            title: 'Gestiono el servicio',
            desc: 'Coordino los check-in y check-out, la elaboración de contratos, los inventarios, la coordinación de limpieza y lavandería, el control de suministros y contadores y la atención de incidencias 24/7.',
          },
          {
            step: '04',
            title: 'Me adapto a ti',
            desc: 'Puedes contratar servicios concretos o confiarme la gestión integral de tu vivienda. Siempre encontrarás una propuesta adaptada a tus necesidades.',
          },
        ],
        closing: 'Cada propiedad es diferente. Cuéntame qué necesitas y prepararé una propuesta personalizada.',
        ctaText: 'Solicitar información',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-temporal',
        number: '2',
        title: 'Alquiler temporal',
        headline: 'Un contrato de temporada bien redactado y un alquiler gestionado desde el primer día.',
        intro:
          'Cada alquiler temporal responde a una necesidad diferente. Por eso estudio cada caso de forma individual para ofrecer un asesoramiento adaptado tanto al propietario como a la vivienda.',
        steps: [
          {
            step: '01',
            title: 'Analizo tu caso',
            desc: 'Valoro las características del alquiler y defino contigo la modalidad que mejor se adapta a tus necesidades.',
          },
          {
            step: '02',
            title: 'Preparo la documentación',
            desc: 'Redacto el contrato de alquiler temporal y la documentación necesaria conforme a la normativa vigente.',
          },
          {
            step: '03',
            title: 'Gestiono el proceso',
            desc: 'Si lo deseas, coordino la incorporación del inquilino, la entrega de la vivienda, los inventarios y el seguimiento del alquiler.',
          },
          {
            step: '04',
            title: 'Te acompaño durante todo el proceso',
            desc: 'Como API y Perito Judicial Inmobiliario, te ofrezco un asesoramiento personalizado para que puedas alquilar con tranquilidad y seguridad.',
          },
        ],
        closing: 'Cada alquiler es diferente. Cuéntame tu caso y prepararé la solución que mejor se adapte a tu vivienda.',
        ctaText: 'Solicitar información',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-larga-duracion',
        number: '3',
        title: 'Alquiler de larga duración',
        headline: 'Selección del inquilino, contrato y acompañamiento hasta la entrega de llaves.',
        intro:
          'Un alquiler de larga duración es una decisión importante. Elegir al inquilino adecuado, estudiar cada candidatura y preparar correctamente toda la documentación es la mejor forma de proteger tu vivienda desde el primer día.',
        steps: [
          {
            step: '01',
            title: 'Analizo tu vivienda',
            desc: 'Valoro la propiedad, el precio del alquiler conforme a la normativa vigente y defino contigo la estrategia más adecuada para encontrar al inquilino que mejor encaje con tu vivienda.',
          },
          {
            step: '02',
            title: 'Selecciono al inquilino',
            desc: 'Realizo un filtro exhaustivo de cada candidato, estudio su solvencia y, si lo deseas, gestiono el seguro de impago.',
          },
          {
            step: '03',
            title: 'Preparo toda la documentación',
            desc: 'Redacto el contrato conforme a la legislación vigente y la normativa de zonas tensionadas.',
          },
          {
            step: '04',
            title: 'Te acompaño hasta la firma',
            desc: 'Te asesoro en cada paso del proceso, desde la comercialización de la vivienda hasta la entrega de llaves.',
          },
        ],
        closing: 'Cada vivienda y cada propietario son diferentes. Cuéntame tu caso y prepararé una propuesta adaptada a tus necesidades.',
        ctaText: 'Solicitar información',
        consultationType: 'owner',
      },
      {
        id: 'venta-de-propiedades',
        number: '4',
        title: 'Venta de viviendas',
        headline: 'Una valoración técnica y una estrategia de venta pensada para tu vivienda.',
        intro:
          'Cada vivienda es diferente. Por eso, antes de salir al mercado, realizo una valoración técnica y diseño una estrategia personalizada para conseguir la mejor venta posible.',
        steps: [
          {
            step: '01',
            title: 'Valoro tu propiedad',
            desc: 'Como API y Perito Judicial Inmobiliario, realizo una valoración técnica que permite fijar el mejor posicionamiento.',
          },
          {
            step: '02',
            title: 'Preparo la vivienda',
            desc: 'Planifico la presentación con fotografía profesional y acciones de home staging cuando aporta valor.',
          },
          {
            step: '03',
            title: 'Gestiono la comercialización',
            desc: 'Publico la propiedad, filtro a los compradores interesados y te mantengo informado puntualmente.',
          },
          {
            step: '04',
            title: 'Te acompaño hasta la firma',
            desc: 'Te asesoro durante la negociación, la firma en notaría y la entrega de llaves para tu total serenidad.',
          },
        ],
        closing: 'Cada propiedad es única. Cuéntame tu proyecto y prepararé una estrategia adaptada a tu vivienda.',
        ctaText: 'Solicitar información',
        consultationType: 'owner',
      },
    ],
    buyerServices: [
      {
        id: 'compra-de-vivienda',
        number: '5',
        title: 'Personal shopper inmobiliario: compra de vivienda',
        headline: 'Busco, analizo y negocio la vivienda por ti, desde la primera conversación hasta la notaría.',
        intro:
          'Cada compra es diferente. Empiezo escuchando qué necesitas y cuál es tu objetivo. A partir de ahí realizo una búsqueda personalizada, analizo cada oportunidad y te acompaño durante todo el proceso en la Costa Dorada y el Garraf.',
        steps: [
          {
            step: '01',
            title: 'Analizo tu proyecto',
            desc: 'Conozco tus necesidades, tu presupuesto y el objetivo de la compra para definir la estrategia idónea.',
          },
          {
            step: '02',
            title: 'Selecciono las mejores oportunidades',
            desc: 'Busco, analizo y organizo visitas a las propiedades que realmente encajan contigo.',
          },
          {
            step: '03',
            title: 'Valoro y negocio por ti',
            desc: 'Reviso la documentación, audito la situación registral y negocio las mejores condiciones en tu nombre.',
          },
          {
            step: '04',
            title: 'Te acompaño hasta la firma',
            desc: 'Te asesoro durante todo el proceso, desde el contrato de arras hasta la notaría.',
          },
        ],
        ctaText: 'Solicitar asesoramiento',
        consultationType: 'buyer',
      },
      {
        id: 'reubicacion-espana',
        number: '6',
        title: 'Reubicación en España (relocation)',
        headline: 'Vivienda, trámites y primeros pasos para instalarte en la Costa Dorada y la Costa del Garraf.',
        intro:
          'Mudarse a otro país implica mucho más que encontrar una vivienda. Te acompaño antes, durante y después de tu llegada a España para que todo el proceso sea sencillo y sin sorpresas.',
        steps: [
          {
            step: '01',
            title: 'Analizo tu proyecto',
            desc: 'Comprendo tu situación familiar, profesional y personal para orientarte hacia la zona ideal.',
          },
          {
            step: '02',
            title: 'Organizo la búsqueda de vivienda',
            desc: 'Te ayudo a encontrar la mejor opción de compra, alquiler temporal o larga duración según tus tiempos.',
          },
          {
            step: '03',
            title: 'Coordino todo el proceso',
            desc: 'Te acompaño con los trámites legales, NIE, apertura bancaria, visitas y gestiones notariales.',
          },
          {
            step: '04',
            title: 'Te acompaño también después',
            desc: 'Te asisto con colegios, proveedores de confianza y suministros para una instalación serena.',
          },
        ],
        ctaText: 'Solicitar asesoramiento',
        consultationType: 'general',
      },
    ],
    expertServices: [
      {
        id: 'informes-periciales',
        number: '7',
        title: 'Informes periciales inmobiliarios',
        headline: 'Valoraciones de viviendas para herencias, divorcios, repartos entre propietarios y procedimientos judiciales.',
        intro:
          'Cuando hay que saber cuánto vale una vivienda y dejarlo por escrito, un informe claro y bien fundamentado marca la diferencia. Como Perito Judicial Inmobiliario diplomada, elaboro informes de valoración para particulares y para sus abogados, también como perito de parte en un procedimiento judicial.',
        steps: [
          {
            step: '01',
            title: 'Estudio el encargo',
            desc: 'Escucho tu caso o el de tu abogado, reviso la documentación de la vivienda (escritura, nota simple, catastro) y te explico qué incluirá el informe.',
          },
          {
            step: '02',
            title: 'Visito la vivienda',
            desc: 'Inspecciono el inmueble, compruebo su estado y su situación urbanística y tomo las medidas y fotografías necesarias.',
          },
          {
            step: '03',
            title: 'Elaboro el informe',
            desc: 'Valoro la vivienda con métodos reconocidos y redacto un informe ordenado y razonado, con sus conclusiones.',
          },
          {
            step: '04',
            title: 'Ratifico el informe en el juicio',
            desc: 'Si el procedimiento lo requiere, comparezco ante el juzgado como perito de parte para fundamentar la valoración y responder a cualquier pregunta sobre ella.',
          },
        ],
        ctaText: 'Solicitar presupuesto',
        consultationType: 'general',
      },
    ],
  },
  en: {
    headerEyebrow: 'SERVICES',
    headerTitle: 'Real estate services on the Costa Dorada and the Costa del Garraf',
    seoTitle: 'Real Estate Services on the Costa Dorada & Costa del Garraf | Golden Coast',
    seoDescription:
      'Holiday, seasonal and long-term rental management, home sales, buyer’s agent services, relocation and property valuation reports on the Costa Dorada and the Costa del Garraf, by a qualified estate agent (API).',
    titlesAsHeadings: true,
    expertSectionEyebrow: 'DO YOU NEED TO KNOW WHAT A PROPERTY IS WORTH?',
    ownerSectionEyebrow: 'DO YOU OWN A PROPERTY?',
    buyerSectionEyebrow: 'LOOKING TO ACQUIRE A PROPERTY?',
    howCanIHelp: 'How can I assist you?',
    bottomEyebrow: 'TELL ME ABOUT YOUR CASE',
    bottomTitle: 'Not sure which service you need?',
    bottomSubtitle: 'I listen to your situation and your goals, and suggest the service that suits you best.',
    bottomBtnConsult: 'Inquire about my property',
    bottomBtnContact: 'Go to contact form',
    ownerServices: [
      {
        id: 'alquiler-vacacional',
        number: '1',
        title: 'Holiday rental management',
        headline: 'I look after your holiday let, from getting it ready to caring for your guests.',
        intro:
          'Every owner has distinct needs. I tailor services to each home, providing everything from punctual coordination to full turnkey holiday rental management across Sitges, Vilanova i la Geltrú, Cubelles, Cunit, Segur, and Calafell.',
        steps: [
          {
            step: '01',
            title: 'Property Analysis',
            desc: 'I assess your home and establish the optimal management tier aligned with your lifestyle and return objectives.',
          },
          {
            step: '02',
            title: 'Preparation & Styling',
            desc: 'I provide guidance on staging, equipment, and compliance so your home delivers a five-star guest experience from day one.',
          },
          {
            step: '03',
            title: 'Operations & Care',
            desc: 'I coordinate check-ins and check-outs, contract drafting, inventories, coordination of cleaning and laundry, monitoring of utilities and meters, and 24/7 incident handling.',
          },
          {
            step: '04',
            title: 'Flexible Cooperation',
            desc: 'Choose selected operational modules or complete full-service stewardship. You always receive an adaptable proposal.',
          },
        ],
        closing: 'Every home is unique. Share your vision and I will craft a personalized management plan.',
        ctaText: 'Request information',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-temporal',
        number: '2',
        title: 'Seasonal rentals',
        headline: 'A well-drafted seasonal lease and a rental managed from day one.',
        intro:
          'Seasonal tenancies serve specific needs. I analyze each case individually to deliver guidance harmonized with both owner expectations and strict statutory frameworks.',
        steps: [
          {
            step: '01',
            title: 'Case Analysis',
            desc: 'I examine the rationale of the temporary tenancy and define the compliant statutory framework.',
          },
          {
            step: '02',
            title: 'Legal Documentation',
            desc: 'I draft seasonal contracts that state the reason for the stay and comply with regional regulations.',
          },
          {
            step: '03',
            title: 'Process Management',
            desc: 'I oversee tenant induction, photographic condition inventories, deposit escrows, and lease monitoring.',
          },
          {
            step: '04',
            title: 'End-to-End Advisory',
            desc: 'As a qualified estate agent (API) and holder of the Spanish “Perito Judicial Inmobiliario” qualification (real estate expert), I offer expert oversight so you lease with serenity.',
          },
        ],
        closing: 'Every seasonal lease is different. Let us discuss your property and find the approach that suits it best.',
        ctaText: 'Request information',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-larga-duracion',
        number: '3',
        title: 'Long-term rentals',
        headline: 'Tenant selection, the contract and support until the keys are handed over.',
        intro:
          'Long-term leasing is a consequential commitment. Vetting prospective tenants diligently and executing airtight documentation is the foremost defense of your asset.',
        steps: [
          {
            step: '01',
            title: 'Valuation & Strategy',
            desc: 'I appraise your property, calibrate statutory rent ceilings, and formulate the optimal marketing plan.',
          },
          {
            step: '02',
            title: 'Rigorous Vetting',
            desc: 'I conduct exhaustive credit, solvency, and background screenings, arranging rent-default guarantees where required.',
          },
          {
            step: '03',
            title: 'Careful Contract Drafting',
            desc: 'I draft contracts compliant with Spanish Urban Tenancy Law (LAU) and Catalan capped-rent zone mandates.',
          },
          {
            step: '04',
            title: 'Support Until Key Handover',
            desc: 'I personally assist at every stage, through notary deposit registration to final handover.',
          },
        ],
        closing: 'Every property and landlord have specific priorities. Let us discuss your home and formulate a secure plan.',
        ctaText: 'Request information',
        consultationType: 'owner',
      },
      {
        id: 'venta-de-propiedades',
        number: '4',
        title: 'Home sales',
        headline: 'A technical valuation and a sales strategy designed for your home.',
        intro:
          'Every property has distinctive merits. Prior to market launch, I carry out a technical valuation and design a bespoke roadmap to achieve the highest transaction value.',
        steps: [
          {
            step: '01',
            title: 'Technical Valuation',
            desc: 'As a qualified estate agent (API) and holder of the Spanish “Perito Judicial Inmobiliario” qualification (real estate expert), I establish an authoritative market assessment and positioning.',
          },
          {
            step: '02',
            title: 'Presentation & Staging',
            desc: 'I orchestrate professional editorial photography and strategic staging to elevate emotional appeal.',
          },
          {
            step: '03',
            title: 'Marketing & Buyer Vetting',
            desc: 'I publish across qualified international networks, screen genuine prospects, and keep you continuously apprised.',
          },
          {
            step: '04',
            title: 'Notary Completion',
            desc: 'I guide price negotiations, earnest money agreements (arras), and accompany you at the notary closing.',
          },
        ],
        closing: 'Every home is unique. Share your goals and I will establish a tailored sales strategy.',
        ctaText: 'Request information',
        consultationType: 'owner',
      },
    ],
    buyerServices: [
      {
        id: 'compra-de-vivienda',
        number: '5',
        title: 'Buyer’s agent: buying a home',
        headline: 'I search, assess and negotiate your new home for you, from our first conversation to the notary.',
        intro:
          'Every purchase is personal. I begin by listening closely to your lifestyle priorities and investment goals. From there, I conduct bespoke searches, conduct technical audits, and represent your interests across Costa Dorada and Garraf.',
        steps: [
          {
            step: '01',
            title: 'Brief & Criteria Definition',
            desc: 'I identify your lifestyle needs, aesthetic preferences, budget, and timeline to build a focused acquisition strategy.',
          },
          {
            step: '02',
            title: 'Curated Scouting & Screenings',
            desc: 'I evaluate, inspect, and organize private viewings solely for properties that genuinely match your exacting standards.',
          },
          {
            step: '03',
            title: 'Document Review & Negotiation',
            desc: 'I audit land registry certificates, urban charges, and structural permits, negotiating terms on your exclusive behalf.',
          },
          {
            step: '04',
            title: 'Completion at Notary',
            desc: 'I oversee deposit contracts, notary deed preparations, and translation support through closing.',
          },
        ],
        ctaText: 'Request advisory',
        consultationType: 'buyer',
      },
      {
        id: 'reubicacion-espana',
        number: '6',
        title: 'Relocation to Spain',
        headline: 'Housing, paperwork and first steps to settle on the Costa Dorada and the Costa del Garraf.',
        intro:
          'Moving across borders involves far more than securing four walls. I accompany you before, during, and after your arrival in Spain so your transition is seamless and stress-free.',
        steps: [
          {
            step: '01',
            title: 'Lifestyle Assessment',
            desc: 'I examine your family requirements, schooling, and commuting needs to recommend ideal neighborhoods.',
          },
          {
            step: '02',
            title: 'Housing Acquisition',
            desc: 'I secure your ideal purchase, long-term lease, or interim home tailored to your relocation schedule.',
          },
          {
            step: '03',
            title: 'Administrative Navigation',
            desc: 'I guide NIE paperwork, Spanish bank account opening, and coordinate vetted legal advisors.',
          },
          {
            step: '04',
            title: 'Post-Arrival Settlement',
            desc: 'Support with international school enrollments, trusted contractor introductions, and essential utility setups.',
          },
        ],
        ctaText: 'Request advisory',
        consultationType: 'general',
      },
    ],
    expertServices: [
      {
        id: 'informes-periciales',
        number: '7',
        title: 'Property valuation reports',
        headline: 'Home valuations for inheritances, divorces, co-owner disputes and court proceedings.',
        intro:
          'When you need to know what a home is worth and have it in writing, a clear, well-reasoned report makes all the difference. As the holder of the Spanish “Perito Judicial Inmobiliario” qualification (real estate expert), I prepare valuation reports for individuals and their lawyers, including as the valuer instructed by one of the parties in court proceedings.',
        steps: [
          {
            step: '01',
            title: 'Reviewing the case',
            desc: 'I listen to your case or your lawyer’s, review the property documents (title deed, land registry extract, cadastre) and explain what the report will include.',
          },
          {
            step: '02',
            title: 'Visiting the property',
            desc: 'I inspect the property, check its condition and planning status, and take the necessary measurements and photographs.',
          },
          {
            step: '03',
            title: 'Writing the report',
            desc: 'I value the property using recognised methods and write a clear, reasoned report with its conclusions.',
          },
          {
            step: '04',
            title: 'Confirming the report in court',
            desc: 'If the proceedings require it, I appear in court as the valuer instructed by one of the parties to substantiate the valuation and answer any questions about it.',
          },
        ],
        ctaText: 'Request a quote',
        consultationType: 'general',
      },
    ],
  },
  de: {
    headerEyebrow: 'DIENSTLEISTUNGEN',
    headerTitle: 'Immobilienleistungen an der Costa Dorada und der Costa del Garraf',
    seoTitle: 'Immobilienleistungen an der Costa Dorada & Costa del Garraf | Golden Coast',
    seoDescription:
      'Betreuung von Ferien-, Saison- und Langzeitvermietung, Immobilienverkauf, Personal Shopper für Käufer, Relocation und Wertgutachten an der Costa Dorada und der Costa del Garraf – durch eine diplomierte Immobilienmaklerin (API).',
    titlesAsHeadings: true,
    expertSectionEyebrow: 'MÜSSEN SIE WISSEN, WAS EINE IMMOBILIE WERT IST?',
    ownerSectionEyebrow: 'BESITZEN SIE EINE IMMOBILIE?',
    buyerSectionEyebrow: 'SUCHEN SIE EINE IMMOBILIE?',
    howCanIHelp: 'Wie kann ich Ihnen helfen?',
    bottomEyebrow: 'ERZÄHLEN SIE MIR VON IHREM FALL',
    bottomTitle: 'Sie wissen nicht, welche Leistung Sie brauchen?',
    bottomSubtitle: 'Ich höre mir Ihre Situation und Ihre Ziele an und schlage Ihnen die passende Leistung vor.',
    bottomBtnConsult: 'Beratung für meine Immobilie',
    bottomBtnContact: 'Zum Kontaktformular',
    ownerServices: [
      {
        id: 'alquiler-vacacional',
        number: '1',
        title: 'Betreuung Ihrer Ferienvermietung',
        headline: 'Ich kümmere mich um Ihre Ferienimmobilie – von der Vorbereitung bis zur Betreuung der Gäste.',
        intro:
          'Jeder Eigentümer hat individuelle Ansprüche. Daher passe ich meine Betreuung exakt an Ihre Immobilie an – von gezielten Einzelleistungen bis zum ganzheitlichen Rundum-Service in Sitges, Vilanova, Cubelles, Cunit, Segur und Calafell.',
        steps: [
          {
            step: '01',
            title: 'Objektanalyse',
            desc: 'Ich bewerte Ihre Immobilie und definiere das Betreuungsniveau, das optimal zu Ihren Vorstellungen passt.',
          },
          {
            step: '02',
            title: 'Vorbereitung & Ausstattung',
            desc: 'Ich berate Sie bei der perfekten Vorbereitung, damit Ihre Gäste vom ersten Tag an begeistert sind.',
          },
          {
            step: '03',
            title: 'Operativer Service',
            desc: 'Ich koordiniere Check-in und Check-out, die Erstellung der Verträge, die Inventarlisten, die Koordination von Reinigung und Wäsche, die Kontrolle von Versorgung und Zählerständen sowie die 24/7-Störungsbetreuung.',
          },
          {
            step: '04',
            title: 'Höchste Flexibilität',
            desc: 'Wählen Sie modulare Einzelleistungen oder eine vollständige Rundumbetreuung – ganz nach Ihrem Bedarf.',
          },
        ],
        closing: 'Jede Immobilie ist einzigartig. Schildern Sie mir Ihre Wünsche für ein individuelles Konzept.',
        ctaText: 'Informationen anfordern',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-temporal',
        number: '2',
        title: 'Saisonale Vermietung',
        headline: 'Ein sorgfältig aufgesetzter befristeter Mietvertrag und eine Vermietung, die vom ersten Tag an betreut wird.',
        intro:
          'Zeitmietverträge erfordern präzise Begründungen. Ich prüfe jeden Einzelfall individuell, um sowohl den Eigentümer als auch die Immobilie optimal zu schützen.',
        steps: [
          {
            step: '01',
            title: 'Fallanalyse',
            desc: 'Ich analysiere den Zweck der Vermietung und wähle die passende Vertragsart.',
          },
          {
            step: '02',
            title: 'Dokumentenerstellung',
            desc: 'Ausarbeitung des spanischen Zeitmietvertrags nach den aktuellen Vorgaben der Rechtsprechung.',
          },
          {
            step: '03',
            title: 'Prozesskoordination',
            desc: 'Übergabe der Immobilie, detailliertes Übergabeprotokoll mit Fotodokumentation und Kautionsverwaltung.',
          },
          {
            step: '04',
            title: 'Begleitung als API & Gutachterin',
            desc: 'Fundierte fachliche und juristische Betreuung für ein Vermieten mit maximaler Ruhe und Gelassenheit.',
          },
        ],
        closing: 'Jedes Mietverhältnis ist individuell. Lassen Sie uns über Ihre Immobilie sprechen.',
        ctaText: 'Informationen anfordern',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-larga-duracion',
        number: '3',
        title: 'Langzeitvermietung',
        headline: 'Mieterauswahl, Mietvertrag und Begleitung bis zur Schlüsselübergabe.',
        intro:
          'Eine langfristige Vermietung ist eine weitreichende Entscheidung. Eine gewissenhafte Bonitätsprüfung und wasserdichte Verträge sind der beste Schutz für Ihr Eigentum.',
        steps: [
          {
            step: '01',
            title: 'Immobilienbewertung',
            desc: 'Objektanalyse, Ermittlung des Mietpreises nach den Vorgaben der katalanischen Mietpreisbremse und Vermarktungsstrategie.',
          },
          {
            step: '02',
            title: 'Mieterprüfung',
            desc: 'Eingehende Prüfung der Bonität, Schufa- und Einkommensnachweise sowie Vermittlung einer Mietausfallversicherung.',
          },
          {
            step: '03',
            title: 'Vertragswerk nach LAU',
            desc: 'Rechtssichere Vertragsgestaltung unter Einhaltung aller aktuellen spanischen Mietrechtsreformen.',
          },
          {
            step: '04',
            title: 'Begleitung bis zur Schlüsselübergabe',
            desc: 'Persönliche Präsenz von der Vermarktung über die Kautionshinterlegung bis zur finalen Übergabe.',
          },
        ],
        closing: 'Jede Wohnung und jeder Eigentümer ist anders. Schildern Sie mir Ihren Fall, und ich erstelle ein Angebot, das zu Ihren Bedürfnissen passt.',
        ctaText: 'Informationen anfordern',
        consultationType: 'owner',
      },
      {
        id: 'venta-de-propiedades',
        number: '4',
        title: 'Immobilienverkauf',
        headline: 'Eine fachkundige Wertermittlung und eine Verkaufsstrategie, die zu Ihrer Immobilie passt.',
        intro:
          'Vor dem Markteintritt erstelle ich eine fundierte technische Bewertung und ein maßgeschneidertes Vertriebskonzept für den erfolgreichen Verkauf.',
        steps: [
          {
            step: '01',
            title: 'Gutachterliche Wertermittlung',
            desc: 'Als API mit der spanischen Qualifikation „Perito Judicial Inmobiliario“ erstelle ich eine fundierte Wertermittlung für die optimale Positionierung.',
          },
          {
            step: '02',
            title: 'Präsentation & Home Staging',
            desc: 'Professionelle Fotografie und gezieltes Home Staging zur emotionalen Aufwertung Ihres Objekts.',
          },
          {
            step: '03',
            title: 'Internationale Vermarktung',
            desc: 'Platzierung in qualifizierten Netzwerken, Vorab-Qualifizierung von Interessenten und regelmäßige Berichte.',
          },
          {
            step: '04',
            title: 'Notarieller Abschluss',
            desc: 'Verhandlungsführung, Vorbereitung des Arras-Vertrags und persönliche Begleitung zur notariellen Beurkundung.',
          },
        ],
        closing: 'Jede Immobilie ist einzigartig. Lassen Sie uns eine maßgeschneiderte Verkaufsstrategie planen.',
        ctaText: 'Informationen anfordern',
        consultationType: 'owner',
      },
    ],
    buyerServices: [
      {
        id: 'compra-de-vivienda',
        number: '5',
        title: 'Personal Shopper: Immobilienkauf',
        headline: 'Ich suche, prüfe und verhandle Ihre neue Immobilie für Sie – vom ersten Gespräch bis zum Notar.',
        intro:
          'Jeder Kauf ist persönlich. Ich höre Ihnen aufmerksam zu, führe eine individuelle Suche durch, prüfe alle rechtlichen Aspekte und begleite Sie entlang der Costa Dorada und Garraf.',
        steps: [
          {
            step: '01',
            title: 'Bedarfsanalyse',
            desc: 'Ich erfasse Ihre Wünsche, Lebensgewohnheiten und Ihr Budget für eine zielgerichtete Suchstrategie.',
          },
          {
            step: '02',
            title: 'Gezielte Vorauswahl',
            desc: 'Ich selektiere, besichtige vorab und präsentiere nur Immobilien, die wirklich Ihren Ansprüchen entsprechen.',
          },
          {
            step: '03',
            title: 'Rechtsprüfung & Verhandlung',
            desc: 'Prüfung von Grundbuch, Lastenfreiheit und Baurecht sowie Verhandlung der besten Konditionen in Ihrem Namen.',
          },
          {
            step: '04',
            title: 'Begleitung bis zum Notar',
            desc: 'Umfassende Betreuung von der Reservierung über den Optionsvertrag bis zur notariellen Unterzeichnung.',
          },
        ],
        ctaText: 'Erstberatung anfragen',
        consultationType: 'buyer',
      },
      {
        id: 'reubicacion-espana',
        number: '6',
        title: 'Relocation nach Spanien',
        headline: 'Wohnung, Formalitäten und erste Schritte, um sich an der Costa Dorada und der Costa del Garraf einzuleben.',
        intro:
          'Ein Umzug ins Ausland bedeutet viel mehr als vier Wände zu finden. Ich stehe Ihnen vor, während und nach Ihrer Ankunft in Spanien verlässlich zur Seite.',
        steps: [
          {
            step: '01',
            title: 'Lebensraum-Beratung',
            desc: 'Analyse Ihrer familiären und beruflichen Situation, um die Region auszuwählen, die perfekt zu Ihnen passt.',
          },
          {
            step: '02',
            title: 'Wohnraumvermittlung',
            desc: 'Unterstützung beim Kauf, Langzeitmietvertrag oder einer Übergangslösung nach Ihren Zeitplänen.',
          },
          {
            step: '03',
            title: 'Behörden & Administration',
            desc: 'Hilfestellung bei NIE-Nummer, Eröffnung spanischer Bankkonten und Koordination mit Fachanwälten.',
          },
          {
            step: '04',
            title: 'Ankommen & Einleben',
            desc: 'Unterstützung bei Schulwahl, verlässlichen Handwerkern und Versorgungsverträgen für einen sanften Start.',
          },
        ],
        ctaText: 'Erstberatung anfragen',
        consultationType: 'general',
      },
    ],
    expertServices: [
      {
        id: 'informes-periciales',
        number: '7',
        title: 'Wertgutachten für Immobilien',
        headline: 'Immobilienbewertungen für Erbschaften, Scheidungen, Aufteilungen unter Miteigentümern und Gerichtsverfahren.',
        intro:
          'Wenn der Wert einer Immobilie feststehen und schriftlich festgehalten werden muss, macht ein klares, gut begründetes Gutachten den Unterschied. Mit der spanischen Qualifikation „Perito Judicial Inmobiliario“ erstelle ich Wertgutachten für Privatpersonen und ihre Anwälte, auch als Parteigutachterin in einem Gerichtsverfahren.',
        steps: [
          {
            step: '01',
            title: 'Prüfung des Auftrags',
            desc: 'Ich höre mir Ihren Fall oder den Ihres Anwalts an, prüfe die Unterlagen der Immobilie (Kaufurkunde, Grundbuchauszug, Kataster) und erkläre Ihnen, was das Gutachten enthalten wird.',
          },
          {
            step: '02',
            title: 'Besichtigung',
            desc: 'Ich besichtige die Immobilie, prüfe ihren Zustand und ihre baurechtliche Situation und nehme die nötigen Maße und Fotos auf.',
          },
          {
            step: '03',
            title: 'Erstellung des Gutachtens',
            desc: 'Ich bewerte die Immobilie mit anerkannten Methoden und verfasse ein klares, begründetes Gutachten mit seinen Schlussfolgerungen.',
          },
          {
            step: '04',
            title: 'Bestätigung des Gutachtens vor Gericht',
            desc: 'Wenn es das Verfahren erfordert, erscheine ich als Parteigutachterin vor Gericht, um die Bewertung zu begründen und alle Fragen dazu zu beantworten.',
          },
        ],
        ctaText: 'Angebot anfordern',
        consultationType: 'general',
      },
    ],
  },
  fr: {
    headerEyebrow: 'SERVICES',
    headerTitle: 'Services immobiliers sur la Costa Dorada et la Costa del Garraf',
    seoTitle: 'Services Immobiliers sur la Costa Dorada & Costa del Garraf | Golden Coast',
    seoDescription:
      'Gestion de location saisonnière, temporaire et longue durée, vente de logements, chasseur immobilier, relocation et rapports d’expertise immobilière sur la Costa Dorada et la Costa del Garraf, par une agente immobilière diplômée (API).',
    titlesAsHeadings: true,
    expertSectionEyebrow: 'BESOIN DE CONNAÎTRE LA VALEUR D’UN LOGEMENT ?',
    ownerSectionEyebrow: 'VOUS POSSÉDEZ UN BIEN IMMOBILIER ?',
    buyerSectionEyebrow: 'VOUS RECHERCHEZ UN BIEN ?',
    howCanIHelp: 'Comment puis-je vous accompagner ?',
    bottomEyebrow: 'PARLEZ-MOI DE VOTRE SITUATION',
    bottomTitle: 'Vous ne savez pas quel service choisir ?',
    bottomSubtitle: 'J’écoute votre situation et vos objectifs, et je vous propose le service le plus adapté.',
    bottomBtnConsult: 'Consulter pour mon bien',
    bottomBtnContact: 'Aller au formulaire de contact',
    ownerServices: [
      {
        id: 'alquiler-vacacional',
        number: '1',
        title: 'Gestion de location saisonnière',
        headline: 'Je m’occupe de votre location saisonnière, de sa préparation à l’accueil des voyageurs.',
        intro:
          'Chaque propriétaire a des attentes précises. J’adapte mes services à chaque propriété, de missions ciblées à la gérance intégrale à Sitges, Vilanova, Cubelles, Cunit, Segur et Calafell.',
        steps: [
          {
            step: '01',
            title: 'Analyse de votre bien',
            desc: 'J’évalue le logement et je définis avec vous la formule de gestion qui répond le mieux à vos attentes.',
          },
          {
            step: '02',
            title: 'Mise en valeur',
            desc: 'Conseils pour la mise en place d’équipements et de décoration afin d’offrir une expérience remarquable aux hôtes.',
          },
          {
            step: '03',
            title: 'Gestion opérationnelle',
            desc: 'Je coordonne les arrivées et les départs (check-in/check-out), la rédaction des contrats, les états des lieux, la coordination du ménage et de la blanchisserie, le contrôle des compteurs et des consommations, et la gestion des incidents 24 h/24 et 7 j/7.',
          },
          {
            step: '04',
            title: 'Formule modulable',
            desc: 'Choisissez des prestations précises ou confiez-moi la gérance globale de votre bien en toute quiétude.',
          },
        ],
        closing: 'Chaque bien est unique. Présentez-moi votre projet et je concevrai une offre adaptée.',
        ctaText: 'Demander des renseignements',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-temporal',
        number: '2',
        title: 'Location temporaire',
        headline: 'Un bail temporaire bien rédigé et une location suivie dès le premier jour.',
        intro:
          'La location temporaire obéit à des règles strictes. J’étudie chaque situation individuellement pour apporter un conseil personnalisé au propriétaire comme au locataire.',
        steps: [
          {
            step: '01',
            title: 'Étude du besoin',
            desc: 'Analyse du motif de séjour temporaire et validation du cadre juridique adapté.',
          },
          {
            step: '02',
            title: 'Rédaction du bail',
            desc: 'Rédaction du contrat de bail temporaire conforme à la loi espagnole sur les baux urbains (LAU).',
          },
          {
            step: '03',
            title: 'Suivi du bail',
            desc: 'Coordination de l’état des lieux d’entrée et de sortie, inventaire photographique et dépôt de garantie.',
          },
          {
            step: '04',
            title: 'Conseil expert API',
            desc: 'En tant qu’agente immobilière diplômée (API) et titulaire de la qualification « Perito Judicial Inmobiliario », je veille à ce que le contrat respecte la réglementation en vigueur du début à la fin.',
          },
        ],
        closing: 'Chaque location a ses spécificités. Parlons de votre bien pour définir la meilleure approche.',
        ctaText: 'Demander des renseignements',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-larga-duracion',
        number: '3',
        title: 'Location longue durée',
        headline: 'Sélection du locataire, bail et accompagnement jusqu’à la remise des clés.',
        intro:
          'Une location résidentielle est un engagement important. Sélectionner rigoureusement chaque candidat et verrouiller la documentation protège votre patrimoine durablement.',
        steps: [
          {
            step: '01',
            title: 'Évaluation du loyer',
            desc: 'Estimation conforme à l’indice de référence des loyers en Catalogne et élaboration de la stratégie.',
          },
          {
            step: '02',
            title: 'Filtrage minutieux',
            desc: 'Analyse approfondie de la solvabilité des candidats et mise en place d’une assurance loyers impayés.',
          },
          {
            step: '03',
            title: 'Contrat sur mesure',
            desc: 'Rédaction du contrat de bail conforme à la législation en vigueur et aux normes de zones tendues.',
          },
          {
            step: '04',
            title: 'Présence jusqu’aux clés',
            desc: 'Accompagnement continu, de la diffusion de l’annonce jusqu’à la remise solennelle des clés.',
          },
        ],
        closing: 'Chaque logement et chaque propriétaire ont des priorités distinctes. Échangeons ensemble.',
        ctaText: 'Demander des renseignements',
        consultationType: 'owner',
      },
      {
        id: 'venta-de-propiedades',
        number: '4',
        title: 'Vente de logements',
        headline: 'Une estimation technique et une stratégie de vente pensée pour votre logement.',
        intro:
          'Avant toute mise sur le marché, je réalise une estimation technique pointue et élabore une stratégie sur mesure pour obtenir la meilleure valorisation.',
        steps: [
          {
            step: '01',
            title: 'Estimation technique',
            desc: 'Évaluation technique rigoureuse permettant de définir le meilleur positionnement prix sur le marché.',
          },
          {
            step: '02',
            title: 'Mise en scène & Photographie',
            desc: 'Reportage photographique professionnel et interventions de home staging valorisantes.',
          },
          {
            step: '03',
            title: 'Commercialisation ciblée',
            desc: 'Diffusion sur des portails nationaux et internationaux, qualification des acquéreurs et bilans réguliers.',
          },
          {
            step: '04',
            title: 'Signature notariée',
            desc: 'Négociation, rédaction du compromis de vente (arras) et présence à vos côtés chez le notaire.',
          },
        ],
        closing: 'Chaque bien a sa propre histoire. Définissons ensemble la meilleure stratégie de vente.',
        ctaText: 'Demander des renseignements',
        consultationType: 'owner',
      },
    ],
    buyerServices: [
      {
        id: 'compra-de-vivienda',
        number: '5',
        title: 'Chasseur immobilier : achat de logement',
        headline: 'Je recherche, j’analyse et je négocie votre futur logement pour vous, du premier échange jusqu’au notaire.',
        intro:
          'Chaque acquisition est une aventure singulière. J’écoute vos priorités, recherche les biens pertinents, audite chaque situation juridique et vous accompagne sur toute la Costa Dorada et le Garraf.',
        steps: [
          {
            step: '01',
            title: 'Cahier des charges',
            desc: 'Définition précise de vos critères, de votre budget et de votre calendrier pour cibler les meilleures options.',
          },
          {
            step: '02',
            title: 'Sélection & Visites privées',
            desc: 'Recherche active, pré-visites et organisation de visites uniquement pour les biens en adéquation réelle.',
          },
          {
            step: '03',
            title: 'Audit légal & Négociation',
            desc: 'Vérification du registre de la propriété, absence de charges urbanistiques et négociation des conditions.',
          },
          {
            step: '04',
            title: 'Accompagnement notarié',
            desc: 'Assistance complète lors de la signature de l’acte authentique et formalités de transfert.',
          },
        ],
        ctaText: 'Demander un accompagnement',
        consultationType: 'buyer',
      },
      {
        id: 'reubicacion-espana',
        number: '6',
        title: 'Relocation en Espagne',
        headline: 'Logement, démarches et premiers pas pour vous installer sur la Costa Dorada et la Costa del Garraf.',
        intro:
          'S’installer dans un nouveau pays dépasse largement la simple recherche de murs. Je vous guide avant, pendant et après votre arrivée pour une transition douce et sans embûches.',
        steps: [
          {
            step: '01',
            title: 'Orientation de vie',
            desc: 'Étude de vos besoins familiaux et professionnels pour déterminer la commune et le quartier les plus adaptés.',
          },
          {
            step: '02',
            title: 'Recherche de logement',
            desc: 'Accompagnement pour l’achat, une location temporaire ou un bail résidentiel selon votre planning.',
          },
          {
            step: '03',
            title: 'Démarches & Formalités',
            desc: 'Orientation pour l’obtention du NIE, ouverture de comptes bancaires espagnols et coordination juridique.',
          },
          {
            step: '04',
            title: 'Intégration sereine',
            desc: 'Aide à la scolarité, recommandation d’artisans de confiance et mise en service des abonnements essentiels.',
          },
        ],
        ctaText: 'Demander un accompagnement',
        consultationType: 'general',
      },
    ],
    expertServices: [
      {
        id: 'informes-periciales',
        number: '7',
        title: 'Rapports d’expertise immobilière',
        headline: 'Évaluations de logements pour successions, divorces, partages entre copropriétaires et procédures judiciaires.',
        intro:
          'Lorsqu’il faut connaître la valeur d’un logement et la consigner par écrit, un rapport clair et bien argumenté fait la différence. Titulaire de la qualification espagnole « Perito Judicial Inmobiliario », je réalise des rapports d’évaluation pour les particuliers et leurs avocats, y compris en tant qu’experte de partie dans une procédure judiciaire.',
        steps: [
          {
            step: '01',
            title: 'Étude de la mission',
            desc: 'J’écoute votre situation ou celle de votre avocat, j’examine les documents du bien (acte de propriété, extrait du registre foncier, cadastre) et je vous explique ce que contiendra le rapport.',
          },
          {
            step: '02',
            title: 'Visite du bien',
            desc: 'J’inspecte le bien, je vérifie son état et sa situation urbanistique, et je prends les mesures et photos nécessaires.',
          },
          {
            step: '03',
            title: 'Rédaction du rapport',
            desc: 'J’évalue le bien selon des méthodes reconnues et je rédige un rapport clair et argumenté, avec ses conclusions.',
          },
          {
            step: '04',
            title: 'Confirmation du rapport à l’audience',
            desc: 'Si la procédure l’exige, je comparais devant le tribunal en tant qu’experte de partie pour étayer l’évaluation et répondre à toute question à son sujet.',
          },
        ],
        ctaText: 'Demander un devis',
        consultationType: 'general',
      },
    ],
  },
  zh: {
    headerEyebrow: '服务',
    headerTitle: '黄金海岸与加拉夫海岸的房地产服务',
    seoTitle: '黄金海岸与加拉夫海岸房地产服务 | Golden Coast',
    seoDescription:
      '在西班牙黄金海岸与加拉夫海岸提供度假出租、短期出租与长期出租管理、房产出售、专属购房买手、移居西班牙及房地产估价报告服务，由具备西班牙房地产经纪人（API）资格的顾问亲自负责。',
    titlesAsHeadings: true,
    expertSectionEyebrow: '需要了解一套房子值多少钱吗？',
    ownerSectionEyebrow: '您有房产吗？',
    buyerSectionEyebrow: '您在找房吗？',
    howCanIHelp: '我能为您做些什么？',
    bottomEyebrow: '告诉我您的情况',
    bottomTitle: '不确定需要哪项服务？',
    bottomSubtitle: '我会了解您的情况和目标，为您推荐最合适的服务。',
    bottomBtnConsult: '咨询我的房产',
    bottomBtnContact: '前往联系表单',
    ownerServices: [
      {
        id: 'alquiler-vacacional',
        number: '1',
        title: '度假出租管理',
        headline: '从房屋准备到接待房客，由我为您打理度假出租。',
        intro:
          '每位业主的需求都不同。因此，我会根据每套房子调整服务，在锡切斯（Sitges）、维拉诺瓦（Vilanova i la Geltrú）、库贝列斯（Cubelles）、库尼特（Cunit）、塞古尔（Segur de Calafell）和卡拉费尔（Calafell），提供从单项服务到度假出租全面管理的各种选择。',
        steps: [
          {
            step: '01',
            title: '分析您的房产',
            desc: '我会评估您的房子，并和您一起确定最适合您需求的管理程度。',
          },
          {
            step: '02',
            title: '准备您的房子',
            desc: '我会就房子出租前需要准备的一切为您提供建议，让它从第一天起就能为房客带来出色的入住体验。',
          },
          {
            step: '03',
            title: '管理日常服务',
            desc: '我负责协调入住和退房、起草合同、物品清单、协调清洁与洗衣、水电气及计量表的核查，以及 24/7 故障处理。',
          },
          {
            step: '04',
            title: '按您的需要调整',
            desc: '您可以只选择具体的单项服务，也可以把房子的全面管理交给我。您总能得到符合自己需求的方案。',
          },
        ],
        closing: '每套房产都不一样。告诉我您需要什么，我会为您准备个性化的方案。',
        ctaText: '索取信息',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-temporal',
        number: '2',
        title: '短期出租',
        headline: '一份严谨的短期租约，从第一天起就管理得当。',
        intro:
          '每一次短期出租都对应着不同的需求。因此，我会逐一研究每个情况，为业主和房子提供量身定制的建议。',
        steps: [
          {
            step: '01',
            title: '分析您的情况',
            desc: '我会评估这次出租的特点，并和您一起确定最适合您需求的方式。',
          },
          {
            step: '02',
            title: '准备文件',
            desc: '我会依照现行法规起草短期租赁合同及所需的各项文件。',
          },
          {
            step: '03',
            title: '管理整个流程',
            desc: '如果您愿意，我会协调租客入住、房屋交接、物品清单以及租期内的跟进。',
          },
          {
            step: '04',
            title: '全程陪伴您',
            desc: '作为持有西班牙“Perito Judicial Inmobiliario”房地产鉴定资格的房地产经纪人（API），我为您提供个性化的咨询，让您安心、有保障地出租。',
          },
        ],
        closing: '每一次出租都不一样。告诉我您的情况，我会准备最适合您房子的解决方案。',
        ctaText: '索取信息',
        consultationType: 'owner',
      },
      {
        id: 'alquiler-larga-duracion',
        number: '3',
        title: '长期出租',
        headline: '筛选租客、签订合同，并陪伴您直到交钥匙。',
        intro:
          '长期出租是一个重要的决定。选对租客、认真审查每一位申请人、把所有文件准备妥当，是从第一天起保护您房子的最好方式。',
        steps: [
          {
            step: '01',
            title: '分析您的房子',
            desc: '我会评估房产，依照现行法规确定租金，并和您一起制定最合适的策略，找到与您的房子最匹配的租客。',
          },
          {
            step: '02',
            title: '筛选租客',
            desc: '我会对每位申请人进行全面筛选，审查其支付能力；如果您愿意，还可以为您办理租金拖欠保险。',
          },
          {
            step: '03',
            title: '准备全部文件',
            desc: '我会依照现行法律和住房市场紧张区的相关规定起草合同。',
          },
          {
            step: '04',
            title: '陪伴您直到签约',
            desc: '从房屋推广到交钥匙，每一步我都会为您提供建议。',
          },
        ],
        closing: '每套房子、每位业主都不一样。告诉我您的情况，我会准备符合您需求的方案。',
        ctaText: '索取信息',
        consultationType: 'owner',
      },
      {
        id: 'venta-de-propiedades',
        number: '4',
        title: '房产出售',
        headline: '专业估价，加上为您的房子量身制定的出售策略。',
        intro:
          '每套房子都不一样。因此，在挂牌之前，我会先进行技术估价，并设计个性化的策略，争取最好的出售结果。',
        steps: [
          {
            step: '01',
            title: '为您的房产估价',
            desc: '作为持有西班牙“Perito Judicial Inmobiliario”房地产鉴定资格的房地产经纪人（API），我会进行技术估价，帮您确定最佳的市场定位。',
          },
          {
            step: '02',
            title: '准备您的房子',
            desc: '我会规划房屋的展示，安排专业摄影，并在有助于提升房屋价值时进行家居软装（home staging）。',
          },
          {
            step: '03',
            title: '负责推广销售',
            desc: '我会发布房源、筛选有意向的买家，并及时向您通报进展。',
          },
          {
            step: '04',
            title: '陪伴您直到签约',
            desc: '在谈判、公证处签约和交钥匙的过程中，我都会为您提供建议，让您完全安心。',
          },
        ],
        closing: '每套房产都是独一无二的。告诉我您的计划，我会制定适合您房子的策略。',
        ctaText: '索取信息',
        consultationType: 'owner',
      },
    ],
    buyerServices: [
      {
        id: 'compra-de-vivienda',
        number: '5',
        title: '专属购房买手（Personal Shopper）',
        headline: '从第一次沟通到公证签约，我为您寻找、分析并谈判合适的房子。',
        intro:
          '每一次购房都不一样。我会先倾听您需要什么、目标是什么。在此基础上进行个性化搜寻，分析每一个机会，并在黄金海岸（Costa Dorada）和加拉夫（Garraf）全程陪伴您。',
        steps: [
          {
            step: '01',
            title: '分析您的计划',
            desc: '我会了解您的需求、预算和购房目的，从而确定最合适的策略。',
          },
          {
            step: '02',
            title: '挑选最好的机会',
            desc: '我会搜寻、分析并安排参观真正适合您的房子。',
          },
          {
            step: '03',
            title: '为您估价并谈判',
            desc: '我会审查文件，核查不动产登记状况，并代表您争取最好的条件。',
          },
          {
            step: '04',
            title: '陪伴您直到签约',
            desc: '从定金合同（contrato de arras）到公证处，我全程为您提供建议。',
          },
        ],
        ctaText: '申请咨询',
        consultationType: 'buyer',
      },
      {
        id: 'reubicacion-espana',
        number: '6',
        title: '移居西班牙（Relocation）',
        headline: '住房、手续与安顿，助您在黄金海岸与加拉夫海岸开始新生活。',
        intro:
          '搬到另一个国家，远不只是找到一套房子。在您来到西班牙之前、期间和之后，我都会陪伴您，让整个过程简单顺利、没有意外。',
        steps: [
          {
            step: '01',
            title: '分析您的计划',
            desc: '我会了解您的家庭、工作和个人情况，帮您找到最理想的区域。',
          },
          {
            step: '02',
            title: '安排找房',
            desc: '根据您的时间安排，帮您找到最合适的购房、短期出租或长期出租选择。',
          },
          {
            step: '03',
            title: '协调整个流程',
            desc: '我会陪您办理各项行政手续、外国人身份号码（NIE）、银行开户、看房以及公证事务。',
          },
          {
            step: '04',
            title: '之后也继续陪伴',
            desc: '我会协助您联系学校、可靠的服务提供者以及开通水电气，让您安心安顿下来。',
          },
        ],
        ctaText: '申请咨询',
        consultationType: 'general',
      },
    ],
    expertServices: [
      {
        id: 'informes-periciales',
        number: '7',
        title: '房地产估价报告',
        headline: '为继承、离婚、共有人分割及诉讼程序提供房产估价。',
        intro:
          '当需要明确一套房子的价值并以书面形式呈现时，一份清晰、论证充分的报告至关重要。我具备西班牙“Perito Judicial Inmobiliario”房地产鉴定资格，为个人及其律师出具房产估价报告，也可在诉讼中作为一方当事人委托的估价人。',
        steps: [
          {
            step: '01',
            title: '了解委托',
            desc: '我会听取您或您律师介绍的情况，审阅房产文件（产权契约、产权登记摘要、地籍资料），并说明报告将包含哪些内容。',
          },
          {
            step: '02',
            title: '实地查看',
            desc: '我会实地查看房产，核实其状况和城市规划情况，并进行必要的测量和拍照。',
          },
          {
            step: '03',
            title: '撰写报告',
            desc: '我采用公认的估价方法评估房产，撰写条理清晰、论证充分的报告，并给出结论。',
          },
          {
            step: '04',
            title: '出庭确认报告',
            desc: '如诉讼程序需要，我将作为一方当事人委托的估价人出庭，说明估价依据，并回答有关估价的任何问题。',
          },
        ],
        ctaText: '索取报价',
        consultationType: 'general',
      },
    ],
  },
};
