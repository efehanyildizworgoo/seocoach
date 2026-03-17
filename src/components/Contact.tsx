"use client";
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="iletisim" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-brand/10 text-brand rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            İletişim
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a1a] uppercase tracking-tight mb-4">
            Hemen <span className="text-brand">İletişime</span> Geçin
          </h2>
          <p className="text-gray-500 text-lg">
            SEO danışmanlığı veya eğitimlerimiz hakkında bilgi almak için bize
            ulaşın. En kısa sürede dönüş yapacağız.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact cards */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href="https://wa.me/905551234567?text=Merhaba%2C%20SEO%20e%C4%9Fitimi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-green-500 text-white rounded-2xl hover:bg-green-600 transition-all hover:shadow-lg hover:shadow-green-500/25 group"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageCircle size={24} />
              </div>
              <div>
                <p className="font-bold text-base">WhatsApp ile Ulaşın</p>
                <p className="text-green-100 text-sm">Hemen mesaj gönderin</p>
              </div>
            </a>

            <a
              href="tel:+905551234567"
              className="flex items-center gap-4 p-5 bg-gray-50 border border-gray-200 rounded-2xl hover:border-brand hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center group-hover:bg-brand/20 transition-colors">
                <Phone size={20} className="text-brand" />
              </div>
              <div>
                <p className="font-bold text-sm text-[#1a1a1a]">Telefon</p>
                <p className="text-gray-500 text-sm">0555 123 45 67</p>
              </div>
            </a>

            <a
              href="mailto:info@seokocu.com"
              className="flex items-center gap-4 p-5 bg-gray-50 border border-gray-200 rounded-2xl hover:border-brand hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center group-hover:bg-brand/20 transition-colors">
                <Mail size={20} className="text-brand" />
              </div>
              <div>
                <p className="font-bold text-sm text-[#1a1a1a]">E-posta</p>
                <p className="text-gray-500 text-sm">info@seokocu.com</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 bg-gray-50 border border-gray-200 rounded-2xl">
              <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center">
                <MapPin size={20} className="text-brand" />
              </div>
              <div>
                <p className="font-bold text-sm text-[#1a1a1a]">Konum</p>
                <p className="text-gray-500 text-sm">
                  Online — Türkiye geneli hizmet
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                    Mesajınız Alındı!
                  </h3>
                  <p className="text-gray-500">
                    En kısa sürede size dönüş yapacağız.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-[#1a1a1a] mb-1.5">
                        Ad Soyad *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                        placeholder="Adınız Soyadınız"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#1a1a1a] mb-1.5">
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                        placeholder="05XX XXX XX XX"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1a1a1a] mb-1.5">
                      E-posta
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
                      placeholder="ornek@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1a1a1a] mb-1.5">
                      Mesajınız
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all resize-none"
                      placeholder="Mesajınızı yazın..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-brand text-white font-bold rounded-xl hover:bg-brand-dark transition-all hover:shadow-lg hover:shadow-brand/25 text-base"
                  >
                    <Send size={18} />
                    Mesaj Gönder
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
