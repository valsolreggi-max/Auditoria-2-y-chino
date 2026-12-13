import React from 'react';
import { EditorialHeroSection } from '../components/public/EditorialHeroSection';
import { HomeServicesSummary } from '../components/public/HomeServicesSummary';
import { HomeTerritorySummary } from '../components/public/HomeTerritorySummary';
import { HomeAboutSummary } from '../components/public/HomeAboutSummary';
import { HomeTestimonialFeatured } from '../components/public/HomeTestimonialFeatured';
import { HomeContactCta } from '../components/public/HomeContactCta';
import { useConsultation } from '../components/ConsultationContext';
import { useLanguage, getCanonicalPath } from '../i18n';
import { SEOHead } from '../components/SEOHead';

export const HomePage: React.FC = () => {
  const { openConsultation } = useConsultation();
  const { language } = useLanguage();

  const titles: Record<string, string> = {
    es: 'Asesoría Inmobiliaria Personalizada en Costa Dorada y Costa del Garraf | Golden Coast',
    en: 'Personalised Real Estate Advisory on the Costa Dorada & Costa del Garraf | Golden Coast',
    de: 'Persönliche Immobilienberatung an der Costa Dorada & Costa del Garraf | Golden Coast',
    fr: 'Conseil Immobilier Personnalisé sur la Costa Dorada & Costa del Garraf | Golden Coast',
    zh: '黄金海岸与加拉夫海岸个性化房地产咨询 | Golden Coast',
  };

  const descriptions: Record<string, string> = {
    es: 'Asesoría inmobiliaria boutique en Costa Dorada y Garraf por Valeria Reggi, API diplomada y Perito Judicial Inmobiliario. Acompañamiento honesto e integral en compraventa, inversión y relocation.',
    en: 'Boutique real estate advisory in Costa Dorada and Garraf by Valeria Reggi, qualified estate agent (API) and property valuation expert (Perito Judicial Inmobiliario). Tailored guidance for property purchase, sales and relocation.',
    de: 'Boutique-Immobilienberatung an der Costa Dorada und im Garraf durch Valeria Reggi, diplomierte Maklerin (API) und Expertin für Immobilienbewertung (Perito Judicial Inmobiliario).',
    fr: 'Conseil immobilier boutique sur la Costa Dorada et le Garraf par Valeria Reggi, agente immobilière diplômée (API) et experte en évaluation immobilière (Perito Judicial Inmobiliario).',
    zh: '加拉夫海滨与黄金海岸精品房地产咨询，由具备西班牙房地产经纪人（API）资格的房地产估值专家（Perito Judicial Inmobiliario） Valeria Reggi 主理，为您提供客观、独立且高度私密的海外置业与资产伴护。',
  };

  return (
    <>
      <SEOHead
        title={titles[language] || titles.es}
        description={descriptions[language] || descriptions.es}
        canonicalPath={getCanonicalPath('/', language)}
      />

      {/* 1. Presentación (Hero) */}
      <EditorialHeroSection onOpenConsultation={(type) => openConsultation(type)} />

      {/* 2. Resumen de Servicios (con referencia breve a Relocation y enlace a /servicios) */}
      <HomeServicesSummary />

      {/* 3. Resumen de Zonas (Costa Dorada & Garraf con enlace a /zonas) */}
      <HomeTerritorySummary />

      {/* 4. Resumen de Sobre mí (Valeria, trayectoria y acreditaciones con enlace a /sobre-mi) */}
      <HomeAboutSummary />

      {/* 5. Un testimonio destacado (Diana, Nick & familia con enlace a /testimonios) */}
      <HomeTestimonialFeatured />

      {/* 6. CTA de contacto (enlace a /contacto y consulta directa) */}
      <HomeContactCta />
    </>
  );
};
