interface ServicesProps {
  onConsult: () => void;
}

const SERVICES = [
  {
    flag: '🇨🇦',
    country: 'Канада',
    types: ['Туристична', 'Робоча', 'Студентська'],
  },
  {
    flag: '🇺🇸',
    country: 'США',
    types: ['B1/B2 (Турист/Бізнес)', 'Підготовка до інтерв\'ю', 'Після відмови'],
  },
  {
    flag: '🇬🇧',
    country: 'Велика Британія',
    types: ['Туристична', 'Студентська', 'Бізнес'],
  },
  {
    flag: '🇵🇱',
    country: 'Польща',
    types: ['Шенгенська', 'Національна', 'Робоча'],
  },
  {
    flag: '🇯🇵',
    country: 'Японія',
    types: ['Туристична', 'Бізнес'],
  },
  {
    flag: '🇨🇳',
    country: 'Китай',
    types: ['Туристична (L)', 'Бізнес (M)', 'Транзитна'],
  },
  {
    flag: '🇸🇬',
    country: 'Сінгапур',
    types: ['Туристична', 'Бізнес'],
  },
];

export default function Services({ onConsult }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-[#f4f6fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-[#c9a84c] font-semibold text-sm uppercase tracking-widest">Послуги</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1628] mt-2 mb-4">
            Візові послуги для популярних країн
          </h2>
          <p className="text-[#8892a4] max-w-xl mx-auto">
            Допомагаємо з оформленням документів, підготовкою до інтерв'ю та
            підтримкою на кожному етапі.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.country}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all group"
            >
              <div className="text-4xl mb-3">{s.flag}</div>
              <h3 className="text-lg font-bold text-[#0a1628] mb-3 group-hover:text-[#c9a84c] transition-colors">
                {s.country}
              </h3>
              <ul className="space-y-1.5">
                {s.types.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-[#8892a4] text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] flex-shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA card */}
          <div
            className="bg-[#0a1628] rounded-2xl p-6 flex flex-col justify-between cursor-pointer hover:bg-[#112240] transition-colors"
            onClick={onConsult}
          >
            <div>
              <div className="text-4xl mb-3">🌍</div>
              <h3 className="text-lg font-bold text-white mb-2">Інша країна?</h3>
              <p className="text-white/60 text-sm">
                Зв'яжіться з нами — допоможемо з будь-якою країною.
              </p>
            </div>
            <button className="mt-6 bg-[#c9a84c] text-[#0a1628] font-semibold text-sm px-4 py-2.5 rounded-full hover:bg-[#e2c47e] transition-colors">
              Запитати →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
