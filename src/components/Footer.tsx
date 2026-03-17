import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-gray-400">
      {/* CTA banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-3">
            İşletmenizi{" "}
            <span className="text-brand">Büyütmeye</span> Hazır mısınız?
          </h3>
          <p className="text-gray-500 mb-6 max-w-lg mx-auto">
            Ücretsiz SEO eğitimimize katılın, organik trafik ile satışlarınızı katlayın.
          </p>
          <a
            href="#egitimler"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand text-white font-bold rounded-lg hover:bg-brand-dark transition-all hover:shadow-lg hover:shadow-brand/25"
          >
            Ücretsiz Eğitime Katıl
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid sm:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
                  <span className="text-white font-black text-xs">SEO</span>
                </div>
                <span className="text-white font-bold text-base">
                  SEO<span className="text-brand">Koçu</span>
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                SEO eğitimi ve danışmanlık ile işletmenizi organik olarak büyütüyoruz.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-sm text-white mb-4">Hızlı Erişim</h4>
              <div className="space-y-2">
                {[
                  { label: "Hakkımızda", href: "#hakkimizda" },
                  { label: "Hizmetler", href: "#hizmetler" },
                  { label: "Eğitimler", href: "#egitimler" },
                  { label: "İletişim", href: "#iletisim" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-sm text-white mb-4">İletişim</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <p>info@seokocu.com</p>
                <p>0555 123 45 67</p>
                <p>Online — Türkiye Geneli</p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/5 mt-8 pt-6 text-center">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} SEOKoçu. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
