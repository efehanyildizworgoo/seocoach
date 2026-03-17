import {
  Search,
  BarChart3,
  Globe,
  FileText,
  Link2,
  MapPin,
  ShoppingCart,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Anahtar Kelime Araştırma",
    desc: "Sektörünüze özel, dönüşüm odaklı anahtar kelime stratejisi oluşturuyoruz.",
  },
  {
    icon: BarChart3,
    title: "SEO Denetimi & Analiz",
    desc: "Sitenizin teknik ve içerik analizini yaparak iyileştirme planı sunuyoruz.",
  },
  {
    icon: Globe,
    title: "Site İçi SEO Optimizasyonu",
    desc: "Meta etiketler, başlık yapısı, URL düzeni ve sayfa hızı optimizasyonu.",
  },
  {
    icon: Link2,
    title: "Backlink Stratejisi",
    desc: "Kaliteli ve doğal backlink profili oluşturarak alan otoritenizi artırıyoruz.",
  },
  {
    icon: FileText,
    title: "İçerik Pazarlama",
    desc: "SEO uyumlu, değer yaratan içeriklerle organik trafiğinizi katlıyoruz.",
  },
  {
    icon: MapPin,
    title: "Yerel SEO",
    desc: "Google Haritalar ve yerel aramalarda üst sıralarda yer almanızı sağlıyoruz.",
  },
  {
    icon: ShoppingCart,
    title: "E-Ticaret SEO",
    desc: "Ürün sayfaları, kategori optimizasyonu ve e-ticaret odaklı SEO stratejileri.",
  },
  {
    icon: Zap,
    title: "Sayfa Hızı Optimizasyonu",
    desc: "Core Web Vitals ve performans iyileştirmeleri ile hem sıralama hem kullanıcı deneyimi.",
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-brand/10 text-brand rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Hizmetler
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a1a] uppercase tracking-tight mb-4">
            SEO <span className="text-brand">Hizmetlerimiz</span>
          </h2>
          <p className="text-gray-500 text-lg">
            İşletmenizi Google&apos;da zirveye taşıyacak kapsamlı SEO çözümleri.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand group-hover:scale-110 transition-all">
                <s.icon
                  size={22}
                  className="text-brand group-hover:text-white transition-colors"
                />
              </div>
              <h3 className="text-base font-bold text-[#1a1a1a] mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
