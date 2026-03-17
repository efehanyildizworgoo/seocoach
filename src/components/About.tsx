import Image from "next/image";
import { Award, TrendingUp, Users, Briefcase } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Eğitim Alan Kişi" },
  { icon: TrendingUp, value: "%300+", label: "Ortalama Trafik Artışı" },
  { icon: Award, value: "10+", label: "Yıl Deneyim" },
  { icon: Briefcase, value: "200+", label: "Proje Tamamlandı" },
];

export default function About() {
  return (
    <section id="hakkimizda" className="py-20 lg:py-28 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — photo */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-white/10">
              <Image
                src="/images/emrullah-beyazyildiz.png"
                alt="SEO Koçu"
                fill
                className="object-cover object-top"
              />
              {/* Name overlay */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
                <p className="text-brand text-xs font-bold uppercase tracking-widest mb-1">
                  Kurucu & SEO Koçu
                </p>
                <p className="text-white text-2xl font-black">SEO Koçu</p>
                <p className="text-gray-400 text-sm mt-1">
                  Dijital Pazarlama Uzmanı & Eğitmen
                </p>
              </div>
            </div>
          </div>

          {/* Right — content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-brand/10 border border-brand/20 text-brand rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Hakkımızda
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-6 leading-tight">
              <span className="text-brand">10+ Yıllık</span> SEO
              Deneyimi ile Tanışın
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              Dijital pazarlama alanında 10 yılı aşkın deneyime sahip bir SEO
              uzmanı olarak, yüzlerce işletmenin Google&apos;da görünürlüğünü
              artırdım ve organik trafik ile satış hedeflerine ulaşmalarını
              sağladım.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Amacım, SEO&apos;nun gizemli bir kara kutu olmadığını göstermek ve
              her işletme sahibine uygulanabilir, ölçülebilir stratejiler
              sunmaktır.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
                >
                  <stat.icon
                    size={22}
                    className="text-brand mx-auto mb-2"
                  />
                  <p className="text-2xl font-black text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
