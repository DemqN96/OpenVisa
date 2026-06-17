interface CountriesProps {
  onConsult: () => void;
}

const COUNTRIES = [
  { flag: '🇺🇸', name: 'США' },
  { flag: '🇬🇧', name: 'Велика Британія' },
  { flag: '🇨🇦', name: 'Канада' },
  { flag: '🇵🇱', name: 'Польща' },
  { flag: '🇯🇵', name: 'Японія' },
  { flag: '🇨🇳', name: 'Китай' },
  { flag: '🇰🇷', name: 'Південна Корея' },
  { flag: '🇲🇦', name: 'Марокко' },
  { flag: '🇦🇺', name: 'Австралія' },
  { flag: '🇮🇳', name: 'Індія' },
  { flag: '🇵🇭', name: 'Філіппіни' },
  { flag: '🇿🇦', name: 'ПАР' },
];

export default function Countries({ onConsult }: CountriesProps) {
  return (
    <section id="countries" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a3057] mb-3">
          Країни, з якими ми працюємо
        </h2>
        <p className="text-gray-500 mb-10 max-w-2xl">
          Допомагаємо з оформленням віз у популярні напрямки для подорожей, бізнесу, навчання та роботи.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {COUNTRIES.map((c) => (
            <div
              key={c.name}
              className="flex items-center gap-2 bg-[#1a3057] text-white px-4 py-2.5 rounded-md text-sm font-medium"
            >
              <span className="text-lg leading-none">{c.flag}</span>
              <span>{c.name}</span>
            </div>
          ))}
          {/* Special Schengen badge */}
          <div className="flex items-center gap-2 bg-[#1a3057] text-white px-4 py-2.5 rounded-md text-sm font-medium">
            <span className="text-lg leading-none">🇪🇺</span>
            <span className="flex flex-col leading-tight">
              <span>Шенген для іноземців</span>
              <span className="text-xs text-white/60">(з посвідкою на проживання в Україні)</span>
            </span>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-6">
          Не бачите свою країну? Напишіть нам — можливо ми вже працювали з цим напрямком
        </p>

        <button
          onClick={onConsult}
          className="bg-[#c9870a] hover:bg-[#e09f1a] text-white font-semibold px-7 py-3 rounded-md transition-colors"
        >
          Отримати консультацію
        </button>
      </div>
    </section>
  );
}
