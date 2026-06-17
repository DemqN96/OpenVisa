'use client';

interface HeroProps {
  onConsult: () => void;
}

export default function Hero({ onConsult }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center bg-[#0a1628] overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#c9a84c] blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#1a3a6e] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-[#c9a84c]/20 text-[#c9a84c] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            Відкриваємо світ разом
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            4800+ віз відкрито.{' '}
            <span className="text-[#c9a84c]">Наступна — ваша.</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
            Команда візових спеціалістів, яка допомагає клієнтам отримати візу
            без стресу, хаосу та зайвих ризиків. Індивідуальний підхід для
            кожного.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={onConsult}
              className="bg-[#c9a84c] hover:bg-[#e2c47e] text-[#0a1628] font-bold px-8 py-4 rounded-full text-base transition-colors shadow-lg"
            >
              Безкоштовна консультація
            </button>
            <a
              href="#services"
              className="border border-white/30 hover:border-[#c9a84c] text-white hover:text-[#c9a84c] font-semibold px-8 py-4 rounded-full text-base transition-colors"
            >
              Наші послуги
            </a>
          </div>
        </div>

        {/* Right visual */}
        <div className="hidden md:flex flex-col gap-4">
          <div className="bg-[#112240] rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-[#c9a84c]/20 rounded-xl flex items-center justify-center text-2xl">
                ✈️
              </div>
              <div>
                <p className="text-white font-semibold">Швидко та надійно</p>
                <p className="text-white/50 text-sm">Середній термін — 14 днів</p>
              </div>
            </div>
            <div className="h-1 bg-white/10 rounded-full">
              <div className="h-1 bg-[#c9a84c] rounded-full w-[85%]" />
            </div>
            <p className="text-[#c9a84c] text-sm mt-2">95% успішних рішень</p>
          </div>

          <div className="bg-[#112240] rounded-2xl p-6 border border-white/10">
            <p className="text-white/50 text-sm mb-3">Нещодавно оформили:</p>
            {[
              { flag: '🇨🇦', country: 'Канада', type: 'Туристична віза' },
              { flag: '🇺🇸', country: 'США', type: 'Віза B1/B2' },
              { flag: '🇬🇧', country: 'Велика Британія', type: 'Студентська' },
            ].map((v) => (
              <div key={v.country} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                <span className="text-xl">{v.flag}</span>
                <div>
                  <p className="text-white text-sm font-medium">{v.country}</p>
                  <p className="text-white/40 text-xs">{v.type}</p>
                </div>
                <span className="ml-auto text-green-400 text-xs font-semibold">✓ Схвалено</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs">Прокрутити вниз</span>
        <div className="w-5 h-8 border border-white/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-[#c9a84c] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
