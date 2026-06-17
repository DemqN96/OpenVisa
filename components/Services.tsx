interface ServicesProps {
  onConsult: () => void;
}

const SERVICES = [
  {
    flag: '🇺🇸',
    country: 'США',
    types: ['B1/B2 (Турист/Бізнес)', "Підготовка до інтерв'ю", 'Після відмови'],
  },
  {
    flag: '🇨🇦',
    country: 'Канада',
    types: ['Туристична', 'Робоча', 'Студентська'],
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
    flag: '🇰🇷',
    country: 'Південна Корея',
    types: ['Туристична', 'Бізнес'],
  },
  {
    flag: '🇦🇺',
    country: 'Австралія',
    types: ['Туристична', 'Студентська'],
  },
];

export default function Services({ onConsult }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-[#f5f7fa]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a3057] mb-3">
          Наші послуги
        </h2>
        <p className="text-gray-500 mb-12 max-w-2xl">
          Допомагаємо з оформленням документів, підготовкою до співбесіди та підтримкою на кожному етапі.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SERVICES.map((s) => (
            <div
              key={s.country}
              className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="text-3xl mb-3">{s.flag}</div>
              <h3 className="font-bold text-[#1a3057] mb-3">{s.country}</h3>
              <ul className="space-y-1.5">
                {s.types.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-gray-500 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9870a] flex-shrink-0 mt-1.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div
            className="bg-[#1a3057] rounded-xl p-5 flex flex-col justify-between cursor-pointer hover:bg-[#223d6e] transition-colors"
            onClick={onConsult}
          >
            <div>
              <div className="text-3xl mb-3">🌍</div>
              <h3 className="font-bold text-white mb-2">Інша країна?</h3>
              <p className="text-white/60 text-sm">Напишіть нам — можливо ми вже працювали з цим напрямком.</p>
            </div>
            <button className="mt-6 bg-[#c9870a] text-white font-semibold text-sm px-4 py-2.5 rounded-md hover:bg-[#e09f1a] transition-colors">
              Запитати →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
