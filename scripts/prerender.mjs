import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');

const DOMAIN = 'https://www.goldencoastpropertyadvisory.com';
const OG_IMAGE = `${DOMAIN}/og-image.jpg`;

const LANGUAGES = ['es', 'en', 'de', 'fr', 'zh'];

const LANG_CONFIG = {
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    hreflang: 'es',
    titles: {
      '/': 'Asesoría Inmobiliaria Personalizada en Costa Dorada y Costa del Garraf | Golden Coast',
      '/servicios': 'Servicios Inmobiliarios en Costa Dorada y Costa del Garraf | Golden Coast',
      '/zonas': 'Zonas Costa Dorada & Garraf | Sitges, Vilanova, Cubelles, Cunit y Calafell',
      '/sobre-mi': 'Sobre Mí — Valeria Reggi | Agente de la Propiedad Inmobiliaria (API)',
      '/testimonios': 'Testimonios & Casos de Éxito | Golden Coast Property Advisory',
      '/faq': 'Preguntas Frecuentes Inmobiliarias | Golden Coast Property Advisory',
      '/contacto': 'Contacto Directo — Valeria Reggi | Golden Coast Property Advisory',
      '/404': '404 — Página no encontrada | Golden Coast Property Advisory',
    },
    descriptions: {
      '/': 'Asesoría inmobiliaria boutique en Costa Dorada y Garraf por Valeria Reggi, API diplomada y Perito Judicial Inmobiliario. Acompañamiento honesto e integral en compraventa, inversión y relocation.',
      '/servicios': 'Alquiler turístico, temporal y de larga duración, venta de viviendas, personal shopper inmobiliario, reubicación e informes periciales inmobiliarios en la Costa Dorada y la Costa del Garraf, con una API diplomada.',
      '/zonas': 'Guía inmobiliaria de la Costa Dorada y el Garraf: Sitges, Vilanova i la Geltrú, Cubelles, Cunit, Segur de Calafell y Calafell. Estilo de vida, conectividad y asesoramiento local.',
      '/sobre-mi': 'Conozca la trayectoria de Valeria Reggi: perito judicial inmobiliario, API diplomada y especialista en LAU con más de 6 años acompañando a familias e inversores en la Costa Dorada y Garraf.',
      '/testimonios': 'Experiencias reales de compradores, vendedores e inversores nacionales e internacionales acompañados por Valeria Reggi en la Costa Dorada y Garraf.',
      '/faq': 'Respuestas claras a dudas frecuentes sobre honorarios, proceso de compraventa, documentación, LAU y acompañamiento en Costa Dorada y Garraf.',
      '/contacto': 'Póngase en contacto con Valeria Reggi para una consulta confidencial sobre compra, venta o alquiler en Costa Dorada y Garraf. Teléfono, WhatsApp y formulario.',
      '/404': 'La página que busca no existe o ha sido trasladada. Regrese al inicio o explore la asesoría inmobiliaria en Costa Dorada y Garraf.',
    },
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    hreflang: 'en',
    titles: {
      '/': 'Personalised Real Estate Advisory on the Costa Dorada & Costa del Garraf | Golden Coast',
      '/servicios': 'Real Estate Services on the Costa Dorada & Costa del Garraf | Golden Coast',
      '/zonas': 'Costa Dorada & Garraf Areas | Sitges, Vilanova, Cubelles, Cunit & Calafell',
      '/sobre-mi': 'About Valeria Reggi | Qualified Estate Agent (API) & Property Valuation Expert',
      '/testimonios': 'Client Stories & Success Cases | Golden Coast Property Advisory',
      '/faq': 'Real Estate FAQs in Spain | Purchase Process, LAU Rental Laws & Buyer Advisory',
      '/contacto': 'Contact Valeria Reggi | Confidential Real Estate Consultation in Spain',
      '/404': '404 — Page Not Found | Golden Coast Property Advisory',
    },
    descriptions: {
      '/': 'Boutique real estate advisory in Costa Dorada and Garraf by Valeria Reggi, qualified estate agent (API) and property valuation expert (Perito Judicial Inmobiliario). Tailored guidance for property purchase, sales and relocation.',
      '/servicios': 'Holiday, seasonal and long-term rental management, home sales, buyer’s agent services, relocation and property valuation reports on the Costa Dorada and the Costa del Garraf, by a qualified estate agent (API).',
      '/zonas': 'Coastal guide to Garraf & Costa Dorada: Sitges, Vilanova i la Geltrú, Cubelles, Cunit and Calafell. Mediterranean lifestyle and prime residential opportunities.',
      '/sobre-mi': 'Meet Valeria Reggi: qualified Spanish real estate agent (API), property valuation expert (Perito Judicial Inmobiliario) and rental law specialist serving international clients for over 6 years.',
      '/testimonios': 'Real testimonials from international buyers, sellers, and expatriate families who trusted Valeria Reggi for their real estate journey in Spain.',
      '/faq': 'Clear answers to common questions about buying property in Spain, advisory fees, Golden Coast services, and Catalonia rental regulations.',
      '/contacto': 'Get in touch with Valeria Reggi for a direct, confidential real estate consultation in Costa Dorada and Garraf. Phone, WhatsApp, and form.',
      '/404': 'The page you are looking for does not exist. Return home to explore the real estate advisory services.',
    },
  },
  de: {
    htmlLang: 'de',
    ogLocale: 'de_DE',
    hreflang: 'de',
    titles: {
      '/': 'Persönliche Immobilienberatung an der Costa Dorada & Costa del Garraf | Golden Coast',
      '/servicios': 'Immobilienleistungen an der Costa Dorada & Costa del Garraf | Golden Coast',
      '/zonas': 'Regionen Costa Dorada & Garraf | Sitges, Vilanova, Cubelles, Cunit & Calafell',
      '/sobre-mi': 'Über Valeria Reggi | Diplomierte Maklerin (API) & Expertin für Immobilienbewertung',
      '/testimonios': 'Kundenerfahrungen & Erfolgsgeschichten | Golden Coast Property Advisory',
      '/faq': 'Immobilien-FAQ Spanien | Kaufprozess, Mietrecht LAU & Suchmandat',
      '/contacto': 'Direkter Kontakt zu Valeria Reggi | Diskrete Immobilienberatung Spanien',
      '/404': '404 — Seite nicht gefunden | Golden Coast Property Advisory',
    },
    descriptions: {
      '/': 'Boutique-Immobilienberatung an der Costa Dorada und im Garraf durch Valeria Reggi, diplomierte Maklerin (API) und Expertin für Immobilienbewertung (Perito Judicial Inmobiliario).',
      '/servicios': 'Betreuung von Ferien-, Saison- und Langzeitvermietung, Immobilienverkauf, Personal Shopper für Käufer, Relocation und Wertgutachten an der Costa Dorada und der Costa del Garraf – durch eine diplomierte Immobilienmaklerin (API).',
      '/zonas': 'Entdecken Sie die Küstenorte zwischen Garraf und Costa Dorada: Sitges, Vilanova, Cubelles, Cunit und Calafell. Mediterranes Lebensgefühl und Wohnwerte.',
      '/sobre-mi': 'Lernen Sie Valeria Reggi kennen: Immobilienexpertin, API-Maklerin und Expertin für Immobilienbewertung (Perito Judicial Inmobiliario), mit über 6 Jahren Erfahrung.',
      '/testimonios': 'Authentische Erfahrungsberichte internationaler Käufer, Eigentümer und Investoren, die Valeria Reggi an der Costa Dorada vertraut haben.',
      '/faq': 'Präzise Antworten auf Fragen zu Kaufabwicklung in Spanien, Honoraren, spanischem Mietrecht (LAU) und Rundumbetreuung.',
      '/contacto': 'Kontaktieren Sie Valeria Reggi für ein vertrauliches Beratungsgespräch rund um Kauf, Verkauf oder Vermietung an der Costa Dorada.',
      '/404': 'Die gewünschte Seite existiert nicht. Kehren Sie zur Startseite zurück oder erkunden Sie unsere Immobilienberatung.',
    },
  },
  fr: {
    htmlLang: 'fr',
    ogLocale: 'fr_FR',
    hreflang: 'fr',
    titles: {
      '/': 'Conseil Immobilier Personnalisé sur la Costa Dorada & Costa del Garraf | Golden Coast',
      '/servicios': 'Services Immobiliers sur la Costa Dorada & Costa del Garraf | Golden Coast',
      '/zonas': 'Régions Costa Dorada & Garraf | Sitges, Vilanova, Cubelles, Cunit & Calafell',
      '/sobre-mi': 'À Propos de Valeria Reggi | Agente immobilière diplômée (API) & experte en évaluation immobilière',
      '/testimonios': 'Témoignages & Retours d’Expérience | Golden Coast Property Advisory',
      '/faq': 'Foire Aux Questions Immobilières | Achat en Espagne, Droit Locatif LAU & Chasseur',
      '/contacto': 'Contact Direct — Valeria Reggi | Consultation Immobilière en Espagne',
      '/404': '404 — Page Non Trouvée | Golden Coast Property Advisory',
    },
    descriptions: {
      '/': 'Conseil immobilier boutique sur la Costa Dorada et le Garraf par Valeria Reggi, agente immobilière diplômée (API) et experte en évaluation immobilière (Perito Judicial Inmobiliario).',
      '/servicios': 'Gestion de location saisonnière, temporaire et longue durée, vente de logements, chasseur immobilier, relocation et rapports d’expertise immobilière sur la Costa Dorada et la Costa del Garraf, par une agente immobilière diplômée (API).',
      '/zonas': 'Guide de la côte entre le Garraf et la Costa Dorada : Sitges, Vilanova i la Geltrú, Cubelles, Cunit et Calafell. Douceur de vivre méditerranéenne.',
      '/sobre-mi': 'Découvrez le parcours de Valeria Reggi : spécialiste du droit locatif, agente API et experte en évaluation immobilière (Perito Judicial Inmobiliario), depuis plus de 6 ans.',
      '/testimonios': 'Témoignages réels de propriétaires et d’acheteurs internationaux accompagnés en toute sérénité par Valeria Reggi en Catalogne.',
      '/faq': 'Réponses claires aux questions sur l’achat immobilier en Espagne, les honoraires, la législation locative et les démarches d’installation.',
      '/contacto': 'Prenez contact avec Valeria Reggi pour un entretien confidentiel sur l’achat, la vente ou la location sur la Costa Dorada et le Garraf.',
      '/404': 'La page recherchée n’existe pas. Revenez à l’accueil pour découvrir nos conseils immobiliers.',
    },
  },
  zh: {
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    hreflang: 'zh-Hans',
    titles: {
      '/': '黄金海岸与加拉夫海岸个性化房地产咨询 | Golden Coast',
      '/servicios': '黄金海岸与加拉夫海岸房地产服务 | Golden Coast',
      '/zonas': '加拉夫与黄金海岸区域指南 | 锡切斯、维拉诺瓦、库尼特与卡拉费尔',
      '/sobre-mi': '关于创始人 Valeria Reggi | 房地产经纪人 (API) 与房地产估值专家',
      '/testimonios': '客户真实口碑与案例 | Golden Coast Property Advisory',
      '/faq': '西班牙购房与租赁常见问题 | 税费、流程与买手指南',
      '/contacto': '联系咨询 · 一对一私密沟通 | Golden Coast Property Advisory',
      '/404': '404 页面未找到 | Golden Coast Property Advisory',
    },
    descriptions: {
      '/': '加拉夫海滨与黄金海岸精品房地产咨询，由具备西班牙房地产经纪人（API）资格的房地产估值专家（Perito Judicial Inmobiliario） Valeria Reggi 主理，为您提供客观、独立且高度私密的海外置业与资产伴护。',
      '/servicios': '在西班牙黄金海岸与加拉夫海岸提供度假出租、短期出租与长期出租管理、房产出售、专属购房买手、移居西班牙及房地产估价报告服务，由具备西班牙房地产经纪人（API）资格的顾问亲自负责。',
      '/zonas': '深度解析加拉夫与黄金海岸精选宜居小镇：锡切斯（Sitges）、维拉诺瓦、库贝列斯、库尼特与卡拉费尔，涵盖国际学校、交通通勤与地中海生活方式。',
      '/sobre-mi': '了解 Valeria Reggi 的专业历程：在西班牙房地产行业积累逾6年经验，专精城市租赁法（LAU），始终以严谨态度对待每一位客户的房产。',
      '/testimonios': '聆听海内外客户的真实评价：从跨国购房到多年持续的房产托管，见证经得起时间检验的信任。',
      '/faq': '清晰解答在西班牙买房、卖房与租房的常见问题：服务费用、办理流程与所需文件。',
      '/contacto': '直接预约与 Valeria Reggi 进行一对一专属保密沟通。支持微信、WhatsApp、电话及高清视讯会议。',
      '/404': '您访问的页面不存在或已被移除。欢迎返回首页探索我们的西班牙置业服务。',
    },
  },
};

const BASE_ROUTES = [
  '/',
  '/servicios',
  '/zonas',
  '/sobre-mi',
  '/testimonios',
  '/faq',
  '/contacto',
];

// Escape text placed inside HTML attributes (titles and descriptions may contain quotes)
function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

// Helper to construct hreflang alternate tags
function generateHreflangTags(baseRoute) {
  const cleanRoute = baseRoute === '/' ? '' : baseRoute;
  const tags = [];

  // Default / canonical Spanish root
  tags.push(`<link rel="alternate" hreflang="x-default" href="${DOMAIN}${cleanRoute || '/'}" />`);
  tags.push(`<link rel="alternate" hreflang="es" href="${DOMAIN}${cleanRoute || '/'}" />`);
  tags.push(`<link rel="alternate" hreflang="en" href="${DOMAIN}/en${cleanRoute}" />`);
  tags.push(`<link rel="alternate" hreflang="de" href="${DOMAIN}/de${cleanRoute}" />`);
  tags.push(`<link rel="alternate" hreflang="fr" href="${DOMAIN}/fr${cleanRoute}" />`);
  tags.push(`<link rel="alternate" hreflang="zh-Hans" href="${DOMAIN}/zh${cleanRoute}" />`);

  return tags.join('\n    ');
}

async function runPrerender() {
  console.log('[prerender] Starting static HTML generation across all languages...');

  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run client build first.');
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  const ssrModulePath = path.resolve(rootDir, 'dist-ssr', 'prerender-entry.js');

  if (!fs.existsSync(ssrModulePath)) {
    throw new Error('dist-ssr/prerender-entry.js not found. Run vite build --ssr first.');
  }

  const { render, getBlogPrerenderPages } = await import(pathToFileURL(ssrModulePath).href);

  const allRenderTasks = [];

  // 0. Blog pages (listing + articles in every language), with their own SEO metadata
  for (const page of getBlogPrerenderPages()) {
    const folder = page.url.replace(/^\//, '');
    allRenderTasks.push({
      url: page.url,
      baseRoute: page.url,
      lang: page.lang,
      outputPath: `${folder}/index.html`,
      outputHtmlPath: `${folder}.html`,
      meta: page,
    });
  }

  // 1. Root default routes (Spanish canonical)
  for (const baseRoute of BASE_ROUTES) {
    allRenderTasks.push({
      url: baseRoute,
      baseRoute,
      lang: 'es',
      isRoot: true,
      outputPath: baseRoute === '/' ? 'index.html' : `${baseRoute.replace(/^\//, '')}/index.html`,
      outputHtmlPath: baseRoute === '/' ? null : `${baseRoute.replace(/^\//, '')}.html`,
    });
  }

  // 2. Language-prefixed routes for all 5 languages
  for (const lang of LANGUAGES) {
    for (const baseRoute of BASE_ROUTES) {
      const localizedUrl = baseRoute === '/' ? `/${lang}` : `/${lang}${baseRoute}`;
      const routeFolder = baseRoute === '/' ? lang : `${lang}${baseRoute}`;

      allRenderTasks.push({
        url: localizedUrl,
        baseRoute,
        lang,
        isRoot: false,
        outputPath: `${routeFolder}/index.html`,
        outputHtmlPath: `${routeFolder}.html`,
      });
    }
  }

  // 3. 404 Error page
  allRenderTasks.push({
    url: '/404',
    baseRoute: '/404',
    lang: 'es',
    is404: true,
    outputPath: '404.html',
    outputHtmlPath: '404/index.html',
  });

  console.log(`[prerender] Total pages to prerender: ${allRenderTasks.length}`);

  for (const task of allRenderTasks) {
    console.log(`[prerender] Rendering [${task.lang}] route: ${task.url}`);
    const appHtml = render(task.url);

    let html = template;
    const config = LANG_CONFIG[task.lang] || LANG_CONFIG.es;

    const meta = task.meta;
    const title = escapeAttr(meta ? meta.title : config.titles[task.baseRoute] || config.titles['/']);
    const description = escapeAttr(
      meta ? meta.description : config.descriptions[task.baseRoute] || config.descriptions['/']
    );
    const isSpanish = task.lang === 'es';
    const canonicalRoute = meta ? meta.canonicalPath : isSpanish ? task.baseRoute : task.url;
    const canonicalUrl = `${DOMAIN}${canonicalRoute === '/' ? '/' : canonicalRoute}`;

    // 1. Inject rendered HTML inside root
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    // 2. Replace <html lang="...">
    html = html.replace(/<html\s+lang=".*?"/i, `<html lang="${config.htmlLang}"`);

    // 3. Replace Title
    html = html.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);

    // 4. Replace Meta Description
    html = html.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
      `<meta name="description" content="${description}" />`
    );

    // 5. Replace Canonical URL
    html = html.replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );

    // 6. Replace OpenGraph Title, Description, Locale, and URL
    html = html.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:title" content="${title}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:description" content="${description}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta\s+property="og:locale"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:locale" content="${config.ogLocale}" />`
    );

    // 7. Replace Twitter Title and Description
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:title" content="${title}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:description" content="${description}" />`
    );

    // 8. Inject hreflang alternate tags (except 404)
    if (meta) {
      const tags = Object.entries(meta.alternates).map(
        ([hreflang, route]) => `<link rel="alternate" hreflang="${hreflang}" href="${DOMAIN}${route}" />`
      );
      html = html.replace(
        /<meta\s+property="og:type"\s+content=".*?"\s*\/?>/i,
        `<meta property="og:type" content="${meta.ogType}" />`
      );
      if (meta.ogImage) {
        html = html.replace(
          /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/i,
          `<meta property="og:image" content="${meta.ogImage}" />`
        );
        html = html.replace(
          /<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/i,
          `<meta name="twitter:image" content="${meta.ogImage}" />`
        );
      }
      if (meta.jsonLd) {
        const json = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
        tags.push(`<script type="application/ld+json" data-page-jsonld="true">${json}</script>`);
      }
      html = html.replace('</head>', `  ${tags.join('\n    ')}\n  </head>`);
    } else if (!task.is404) {
      const hreflangTags = generateHreflangTags(task.baseRoute);
      // Inject right before </head>
      html = html.replace('</head>', `  ${hreflangTags}\n  </head>`);
    } else {
      html = html.replace(
        /<meta\s+name="robots"\s+content=".*?"\s*\/?>/i,
        '<meta name="robots" content="noindex, nofollow" />'
      );
    }

    // 9. Write outputs
    const fullOutputPath = path.resolve(distDir, task.outputPath);
    fs.mkdirSync(path.dirname(fullOutputPath), { recursive: true });
    fs.writeFileSync(fullOutputPath, html, 'utf8');

    if (task.outputHtmlPath) {
      const secondaryPath = path.resolve(distDir, task.outputHtmlPath);
      fs.mkdirSync(path.dirname(secondaryPath), { recursive: true });
      fs.writeFileSync(secondaryPath, html, 'utf8');
    }
  }

  // Remove temporary dist-ssr directory
  fs.rmSync(path.resolve(rootDir, 'dist-ssr'), { recursive: true, force: true });

  console.log('[prerender] Static prerender successfully generated all multilingual routes!');
}

runPrerender().catch((err) => {
  console.error('[prerender] Error during prerendering:', err);
  process.exit(1);
});
