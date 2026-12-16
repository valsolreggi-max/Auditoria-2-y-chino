import type { Language } from '../../i18n/types';
import type { BlogPost } from './types';
import photoInquilinaBalcon from '../../assets/images/inquilina_balcon_notificacion.webp';
import photoCasaInteriorCocina from '../../assets/images/casa_interior_cocina_1786745865467.webp';
import photoParejaJoven from '../../assets/images/pareja_joven_primera_vivienda.webp';
import photoParejaEuropea from '../../assets/images/pareja_europea_compra_espana.webp';
import photoBlog5 from '../../assets/images/casa_ladera_impuesto_no_residentes.webp';

import { es as post5Es } from './posts/impuesto-no-residentes-casa-espana/es';
import { en as post5En } from './posts/impuesto-no-residentes-casa-espana/en';
import { de as post5De } from './posts/impuesto-no-residentes-casa-espana/de';
import { fr as post5Fr } from './posts/impuesto-no-residentes-casa-espana/fr';
import { zh as post5Zh } from './posts/impuesto-no-residentes-casa-espana/zh';

import { es as post4Es } from './posts/comprar-casa-espana-europeo/es';
import { en as post4En } from './posts/comprar-casa-espana-europeo/en';
import { de as post4De } from './posts/comprar-casa-espana-europeo/de';
import { fr as post4Fr } from './posts/comprar-casa-espana-europeo/fr';
import { zh as post4Zh } from './posts/comprar-casa-espana-europeo/zh';

import { es as post3Es } from './posts/comprar-primera-vivienda-joven/es';
import { en as post3En } from './posts/comprar-primera-vivienda-joven/en';
import { de as post3De } from './posts/comprar-primera-vivienda-joven/de';
import { fr as post3Fr } from './posts/comprar-primera-vivienda-joven/fr';
import { zh as post3Zh } from './posts/comprar-primera-vivienda-joven/zh';

import { es as post2Es } from './posts/propietario-no-quiere-renovar-alquiler/es';
import { en as post2En } from './posts/propietario-no-quiere-renovar-alquiler/en';
import { de as post2De } from './posts/propietario-no-quiere-renovar-alquiler/de';
import { fr as post2Fr } from './posts/propietario-no-quiere-renovar-alquiler/fr';
import { zh as post2Zh } from './posts/propietario-no-quiere-renovar-alquiler/zh';

import { es as post1Es } from './posts/que-revisar-antes-de-comprar/es';
import { en as post1En } from './posts/que-revisar-antes-de-comprar/en';
import { de as post1De } from './posts/que-revisar-antes-de-comprar/de';
import { fr as post1Fr } from './posts/que-revisar-antes-de-comprar/fr';
import { zh as post1Zh } from './posts/que-revisar-antes-de-comprar/zh';

export type { BlogPost, BlogPostContent, BlogBlock, BlogSource } from './types';

/**
 * Lista de artículos del blog, del más reciente al más antiguo.
 * Para publicar un artículo nuevo: crear su carpeta en ./posts con un archivo
 * por idioma y añadirlo al principio de esta lista.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'impuesto-no-residentes-casa-espana',
    datePublished: '2026-12-16',
    dateModified: '2026-12-16',
    image: photoBlog5,
    imageAlt: {
      es: 'Casa de montaña con persianas verdes, muro de piedra y pinos, en una zona residencial de la costa de Tarragona, con el mar al fondo',
      en: 'Hillside house with green shutters, a stone wall and pine trees in a residential area on the Costa Daurada, with the sea in the distance',
      de: 'Haus am Hang mit grünen Fensterläden, Natursteinmauer und Pinien in einem Wohngebiet an der Costa Daurada, im Hintergrund das Meer',
      fr: 'Maison sur la colline avec volets verts, mur en pierre et pins parasols dans un quartier résidentiel de la Costa Daurada, la mer au loin',
      zh: '金海岸住宅区山坡上的一栋房子，绿色百叶窗、石墙和松树，远处是大海',
    },
    content: { es: post5Es, en: post5En, de: post5De, fr: post5Fr, zh: post5Zh },
  },
  {
    id: 'comprar-casa-espana-europeo',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    image: photoParejaEuropea,
    imageAlt: {
      es: 'Pareja revisando en casa la información de una vivienda, con un portátil y documentos sobre la mesa',
      en: 'Couple at home going through information about a property, with a laptop and documents on the table',
      de: 'Paar prüft zu Hause Unterlagen zu einer Immobilie, mit Laptop und Dokumenten auf dem Tisch',
      fr: 'Couple qui étudie chez lui les informations sur un logement, avec un ordinateur portable et des documents sur la table',
      zh: '一对夫妇在家中查看房产资料，桌上放着笔记本电脑和文件',
    },
    content: { es: post4Es, en: post4En, de: post4De, fr: post4Fr, zh: post4Zh },
  },
  {
    id: 'comprar-primera-vivienda-joven',
    datePublished: '2026-11-30',
    dateModified: '2026-11-30',
    image: photoParejaJoven,
    imageAlt: {
      es: 'Pareja joven mirando con dudas un portátil y papeles en la mesa de casa',
      en: 'Young couple looking thoughtfully at a laptop and paperwork at their kitchen table',
      de: 'Junges Paar blickt nachdenklich auf Laptop und Unterlagen am Küchentisch',
      fr: 'Jeune couple pensif devant un ordinateur portable et des documents à la table de la cuisine',
      zh: '一对年轻情侣在餐桌前对着笔记本电脑和文件认真思考',
    },
    content: { es: post3Es, en: post3En, de: post3De, fr: post3Fr, zh: post3Zh },
  },
  {
    id: 'propietario-no-quiere-renovar-alquiler',
    datePublished: '2026-11-27',
    dateModified: '2026-11-28',
    image: photoInquilinaBalcon,
    imageAlt: {
      es: 'Inquilina pensativa en el balcón con una notificación sobre la mesa',
      en: 'Tenant deep in thought on a balcony with a notice on the table',
      de: 'Nachdenkliche Mieterin auf dem Balkon mit einem Schreiben auf dem Tisch',
      fr: 'Locataire pensive sur son balcon, un courrier posé sur la table',
      zh: '一位租客坐在阳台上沉思，桌上放着一份通知',
    },
    content: { es: post2Es, en: post2En, de: post2De, fr: post2Fr, zh: post2Zh },
  },
  {
    id: 'que-revisar-antes-de-comprar',
    datePublished: '2026-11-23',
    dateModified: '2026-11-30',
    image: photoCasaInteriorCocina,
    imageAlt: {
      es: 'Interior de una casa reformada con cocina abierta en la Costa Dorada',
      en: 'Renovated house interior with an open-plan kitchen on the Costa Dorada',
      de: 'Renoviertes Hausinneres mit offener Küche an der Costa Dorada',
      fr: 'Intérieur de maison rénovée avec cuisine ouverte sur la Costa Dorada',
      zh: '黄金海岸一栋翻新住宅的开放式厨房内景',
    },
    content: { es: post1Es, en: post1En, de: post1De, fr: post1Fr, zh: post1Zh },
  },
];

/** Ruta del listado del blog en un idioma. */
export const getBlogIndexPath = (lang: Language): string => (lang === 'es' ? '/blog' : `/${lang}/blog`);

/** Ruta de un artículo en un idioma (cada idioma tiene su propio slug). */
export const getBlogPostPath = (post: BlogPost, lang: Language): string =>
  `${getBlogIndexPath(lang)}/${post.content[lang].slug}`;

/** Busca un artículo por su slug en cualquier idioma. */
export const findPostBySlug = (slug: string | undefined): BlogPost | undefined =>
  slug ? BLOG_POSTS.find((p) => Object.values(p.content).some((c) => c.slug === slug)) : undefined;

const LOCALES: Record<Language, string> = {
  es: 'es-ES',
  en: 'en-GB',
  de: 'de-DE',
  fr: 'fr-FR',
  zh: 'zh-CN',
};

export const formatBlogDate = (isoDate: string, lang: Language): string =>
  new Date(`${isoDate}T12:00:00Z`).toLocaleDateString(LOCALES[lang], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

/** Textos fijos de las páginas del blog en cada idioma. */
export const BLOG_UI: Record<
  Language,
  {
    eyebrow: string;
    indexTitle: string;
    indexSubtitle: string;
    seoTitle: string;
    seoDescription: string;
    readMore: string;
    backToBlog: string;
    by: string;
    published: string;
  }
> = {
  es: {
    eyebrow: 'Blog',
    indexTitle: 'Comprar, vender y alquilar con criterio',
    indexSubtitle:
      'Guías prácticas de una perito judicial inmobiliaria sobre la Costa Dorada y el Garraf, siempre basadas en fuentes oficiales.',
    seoTitle: 'Blog Inmobiliario Costa Dorada & Garraf | Golden Coast Property Advisory',
    seoDescription:
      'Guías prácticas sobre compra, venta y alquiler de viviendas en la Costa Dorada y el Garraf, escritas por una perito judicial inmobiliaria y basadas en fuentes oficiales.',
    readMore: 'Leer el artículo',
    backToBlog: 'Volver al blog',
    by: 'Por',
    published: 'Publicado el',
  },
  en: {
    eyebrow: 'Blog',
    indexTitle: 'Buying, selling and renting with insight',
    indexSubtitle:
      'Practical guides on the Costa Dorada and Garraf from a qualified estate agent and property valuation expert (Perito Judicial Inmobiliario), always based on official sources.',
    seoTitle: 'Spain Property Blog: Costa Dorada & Garraf | Golden Coast Property Advisory',
    seoDescription:
      'Practical guides to buying, selling and renting property on the Costa Dorada and Garraf, written by a qualified estate agent and property valuation expert (Perito Judicial Inmobiliario) and based on official sources.',
    readMore: 'Read the article',
    backToBlog: 'Back to the blog',
    by: 'By',
    published: 'Published on',
  },
  de: {
    eyebrow: 'Blog',
    indexTitle: 'Kaufen, verkaufen und vermieten mit Sachverstand',
    indexSubtitle:
      'Praxisnahe Ratgeber von einer Maklerin und Expertin für Immobilienbewertung (Perito Judicial Inmobiliario) zur Costa Dorada und zum Garraf – stets auf Basis offizieller Quellen.',
    seoTitle: 'Immobilien-Blog Costa Dorada & Garraf | Golden Coast Property Advisory',
    seoDescription:
      'Praxisnahe Ratgeber zu Kauf, Verkauf und Vermietung von Immobilien an der Costa Dorada und im Garraf – von einer Maklerin und Expertin für Immobilienbewertung (Perito Judicial Inmobiliario), auf Basis offizieller Quellen.',
    readMore: 'Artikel lesen',
    backToBlog: 'Zurück zum Blog',
    by: 'Von',
    published: 'Veröffentlicht am',
  },
  fr: {
    eyebrow: 'Blog',
    indexTitle: 'Acheter, vendre et louer en connaissance de cause',
    indexSubtitle:
      'Des guides pratiques sur la Costa Dorada et le Garraf, rédigés par une experte en évaluation immobilière (Perito Judicial Inmobiliario) et fondés sur des sources officielles.',
    seoTitle: 'Blog Immobilier Costa Dorada & Garraf | Golden Coast Property Advisory',
    seoDescription:
      'Guides pratiques sur l’achat, la vente et la location immobilière sur la Costa Dorada et le Garraf, rédigés par une experte en évaluation immobilière (Perito Judicial Inmobiliario) et fondés sur des sources officielles.',
    readMore: 'Lire l’article',
    backToBlog: 'Retour au blog',
    by: 'Par',
    published: 'Publié le',
  },
  zh: {
    eyebrow: '博客',
    indexTitle: '买房、卖房与出租，心中有数',
    indexSubtitle: '由持有西班牙房产鉴定资格的经纪人撰写的黄金海岸与加拉夫实用指南，所有信息均以官方来源为依据。',
    seoTitle: '西班牙房产博客：黄金海岸与加拉夫 | Golden Coast Property Advisory',
    seoDescription:
      '西班牙黄金海岸与加拉夫地区买房、卖房和出租的实用指南，由持有西班牙房产鉴定资格的经纪人撰写，所有信息均以官方来源为依据。',
    readMore: '阅读全文',
    backToBlog: '返回博客',
    by: '作者',
    published: '发布于',
  },
};
