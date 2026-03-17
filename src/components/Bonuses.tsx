import { Gift, FileText, Video, Headphones } from "lucide-react";

const bonuses = [
  {
    icon: FileText,
    title: "SEO Kontrol Listesi",
    desc: "50+ maddelik kapsamlı SEO kontrol listesi PDF olarak hediye.",
  },
  {
    icon: Video,
    title: "Video Eğitim Arşivi",
    desc: "Tüm eğitim kayıtlarına sınırsız erişim hakkı.",
  },
  {
    icon: Headphones,
    title: "1-1 Danışmanlık",
    desc: "30 dakikalık birebir SEO danışmanlık görüşmesi hediye.",
  },
  {
    icon: Gift,
    title: "Strateji Şablonları",
    desc: "Hazır SEO strateji şablonları ve çalışma dosyaları.",
  },
];

export default function Bonuses() {
  return (
    <section className="py-20 lg:py-28 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand/10 border border-brand/20 text-brand rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <Gift size={14} />
            Sınırlı Süre Bonusları
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Katıldığınızda{" "}
            <span className="text-brand">Ücretsiz</span> Alacağınız
            Bonuslar
          </h2>
          <p className="text-gray-400 text-lg">
            Eğitime katıldığınızda aşağıdaki materyallerin tamamını ücretsiz olarak alacaksınız.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {bonuses.map((b, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors"
            >
              <div className="w-14 h-14 bg-brand/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <b.icon size={26} className="text-brand" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {b.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#iletisim"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-brand text-white font-black rounded-lg hover:bg-brand-dark transition-all hover:shadow-xl hover:shadow-brand/30 text-base uppercase tracking-wide"
          >
            Evet, İşletmemi Büyütmek İstiyorum!
          </a>
        </div>
      </div>
    </section>
  );
}
