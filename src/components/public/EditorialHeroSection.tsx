import React from 'react';
import { BRAND_IMAGES } from '../../data/images';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../i18n';

interface EditorialHeroSectionProps {
  onOpenConsultation: (type: 'owner' | 'buyer') => void;
}

export const EditorialHeroSection: React.FC<EditorialHeroSectionProps> = ({
  onOpenConsultation,
}) => {
  const { messages, currentLanguage } = useLanguage();
  const photoText = {
    es: { alt: 'Arquitectura y estilo de vida en la Costa Dorada y el Garraf', left: 'Arquitectura & Estilo de Vida', right: 'Costa Dorada & Garraf' },
    en: { alt: 'Architecture and lifestyle on the Costa Dorada and Garraf', left: 'Architecture & Lifestyle', right: 'Costa Dorada & Garraf' },
    de: { alt: 'Architektur und Lebensart an der Costa Dorada und im Garraf', left: 'Architektur & Lebensart', right: 'Costa Dorada & Garraf' },
    fr: { alt: 'Architecture et art de vivre sur la Costa Dorada et le Garraf', left: 'Architecture & Art de vivre', right: 'Costa Dorada & Garraf' },
    zh: { alt: '黄金海岸与加拉夫的建筑与生活方式', left: '建筑与生活方式', right: '黄金海岸与加拉夫' },
  }[currentLanguage];
  const { hero } = messages;

  return (
    <section id="inicio" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#F5F2EA] border-b border-[#E8E2D5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        
        {/* Eyebrow (solo si el idioma aún no tiene headline: entonces el H1 lleva servicio y zona) */}
        {!hero.headline && (
          <div className="mb-6">
            <span className="text-[#D4AF37] text-xs font-sans font-semibold tracking-[0.22em] uppercase">
              {hero.eyebrow}
            </span>
          </div>
        )}

        {/* 2-Column Symmetrical Grid Layout with bottom-aligned CTA matching photo baseline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          
          {/* Left Column: Typography, Narrative & Credentials, with CTAs pinned to the bottom */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-8">
            <div className="space-y-6">
              {hero.headline ? (
                <h1 className="font-serif text-[#24211D] tracking-tight">
                  <span className="block text-3xl sm:text-4xl lg:text-5xl leading-[1.15]">
                    {hero.headline}
                  </span>
                  <span className="block mt-4 text-xl sm:text-2xl lg:text-3xl italic [&:lang(zh)]:not-italic text-[#5C574E] leading-snug">
                    {hero.title}
                  </span>
                </h1>
              ) : (
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#24211D] leading-[1.12] tracking-tight">
                  {hero.title}
                </h1>
              )}

              <p className="text-base sm:text-lg text-[#4A463F] leading-relaxed font-sans font-normal">
                {hero.narrative}
              </p>

              {/* Official Credentials Box */}
              <div className="p-5 bg-[#FBF9F3] border border-[#E8E2D5] rounded-none">
                <div className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#D4AF37] font-semibold mb-3">
                  {hero.credentialsTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans text-[#24211D]">
                  <div className="border-l-2 border-[#D4AF37] pl-3">
                    <div className="font-semibold text-sm">{hero.credApi}</div>
                    <div className="text-[11px] text-[#5C574E] mt-0.5 leading-snug">
                      {hero.credApiSub}
                    </div>
                  </div>
                  <div className="border-l-2 border-[#D4AF37] pl-3">
                    <div className="font-semibold text-sm">{hero.credPerito}</div>
                    <div className="text-[11px] text-[#5C574E] mt-0.5 leading-snug">
                      {hero.credPeritoSub}
                    </div>
                  </div>
                  <div className="border-l-2 border-[#D4AF37] pl-3">
                    <div className="font-semibold text-sm">{hero.credLau}</div>
                    <div className="text-[11px] text-[#5C574E] mt-0.5 leading-snug">
                      {hero.credLauSub}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 lg:pt-0 mt-auto flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onOpenConsultation('owner')}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#8FA777] border border-[#8FA777] text-[#FBF9F3] text-xs font-semibold tracking-wider uppercase hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#24211D] active:bg-[#D4AF37] active:border-[#D4AF37] active:text-[#24211D] transition-all duration-200 cursor-pointer group shadow-xs"
              >
                <span>{hero.ctaOwner}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onOpenConsultation('buyer')}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#8FA777] border border-[#8FA777] text-[#FBF9F3] text-xs font-semibold tracking-wider uppercase hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#24211D] active:bg-[#D4AF37] active:border-[#D4AF37] active:text-[#24211D] transition-all duration-200 cursor-pointer group shadow-xs"
              >
                <span>{hero.ctaBuyer}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Architectural Photography Plate */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative border border-[#E8E2D5] p-2.5 sm:p-3.5 bg-[#FBF9F3] shadow-xs flex-1 flex flex-col">
              <img
                src={BRAND_IMAGES.arquitecturaCasa}
                alt={photoText.alt}
                className="w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] object-cover object-center"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              <div className="mt-2.5 text-[11px] font-sans text-[#5C574E] tracking-wider uppercase flex justify-between">
                <span>{photoText.left}</span>
                <span>{photoText.right}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
