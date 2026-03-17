"use client";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 bg-[#1a1a1a] overflow-hidden">
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top badge */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand/10 border border-brand/20 text-brand rounded-full text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 bg-brand rounded-full animate-pulse" />
            Yeni Ücretsiz Eğitim Serisi
          </span>
        </div>

        {/* Main headline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.05] mb-6 uppercase tracking-tight">
            &ldquo;SEO ile Satışlarınızı{" "}
            <span className="text-brand">%300</span> Artırmanın
            <br className="hidden sm:block" /> Yolunu Keşfedin&rdquo;
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Reklama tek kuruş harcamadan, organik trafikle işletmenizi
            büyütmenin kanıtlanmış stratejilerini öğrenin.
          </p>
        </div>

        {/* Coach image placeholder */}
        <div className="flex justify-center mb-10">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border-4 border-white/10 bg-gradient-to-b from-gray-700 to-gray-800">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Play size={32} className="text-white/60 ml-1" />
                </div>
                <p className="text-white/50 text-sm font-medium">Koç Fotoğrafı</p>
              </div>
            </div>
            {/* Name tag */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-white font-bold text-sm">SEO Koçu</p>
              <p className="text-brand text-xs font-medium">Dijital Pazarlama Uzmanı</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <a
            href="#egitimler"
            className="group inline-flex items-center justify-center gap-2 px-10 py-4 bg-brand text-white font-black rounded-lg hover:bg-brand-dark transition-all hover:shadow-xl hover:shadow-brand/30 text-base uppercase tracking-wide"
          >
            Evet, İşletmemi Büyütmek İstiyorum!
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>

        {/* Countdown / urgency strip */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-500">
          <p>
            Eğitim Başlangıcı:{" "}
            <span className="text-white font-bold">Yakında</span>
          </p>
          <span className="hidden sm:block text-gray-700">|</span>
          <p>
            Kontenjan:{" "}
            <span className="text-brand font-bold">Sınırlı</span>
          </p>
        </div>
      </div>
    </section>
  );
}
