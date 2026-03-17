import { Check } from "lucide-react";

const items = [
  "Google'da ilk sayfaya çıkmanın adım adım stratejisi",
  "Rakiplerinizi geride bırakacak anahtar kelime araştırma teknikleri",
  "Reklam harcamadan organik trafik ile satış artırma yöntemleri",
  "Site içi SEO optimizasyonu: teknik hatalar ve çözümleri",
  "Backlink stratejileri ile alan otoritenizi nasıl yükseltirsiniz",
  "Yerel SEO ile bölgenizdeki müşterilere nasıl ulaşırsınız",
  "İçerik pazarlama ile sürdürülebilir büyüme sağlama",
  "E-ticaret siteleri için özel SEO taktikleri",
];

export default function WhatYouLearn() {
  return (
    <section id="egitimler" className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1a1a] uppercase tracking-tight mb-4">
            Bu Eğitimde Neler{" "}
            <span className="text-brand">Öğreneceksiniz?</span>
          </h2>
        </div>

        <div className="space-y-5 mb-12">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="w-7 h-7 bg-brand rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check size={16} className="text-white" strokeWidth={3} />
              </div>
              <p className="text-gray-700 font-medium leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#iletisim"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-brand text-white font-black rounded-lg hover:bg-brand-dark transition-all hover:shadow-xl hover:shadow-brand/30 text-base uppercase tracking-wide"
          >
            ✓ Evet, Yerim Ayırtmak İstiyorum!
          </a>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm text-gray-400">
            <p>
              Eğitim Başlangıcı:{" "}
              <span className="text-[#1a1a1a] font-bold">Yakında</span>
            </p>
            <span className="text-gray-300">|</span>
            <p>
              Kontenjan:{" "}
              <span className="text-brand font-bold">Sınırlı</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
