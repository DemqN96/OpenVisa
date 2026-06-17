const COUNTRIES = [
  { flag: '🇨🇦', name: 'Канада' },
  { flag: '🇺🇸', name: 'США' },
  { flag: '🇬🇧', name: 'Велика Британія' },
  { flag: '🇵🇱', name: 'Польща' },
  { flag: '🇯🇵', name: 'Японія' },
  { flag: '🇨🇳', name: 'Китай' },
  { flag: '🇸🇬', name: 'Сінгапур' },
  { flag: '🇩🇪', name: 'Німеччина' },
  { flag: '🇫🇷', name: 'Франція' },
  { flag: '🇮🇹', name: 'Італія' },
  { flag: '🇦🇺', name: 'Австралія' },
  { flag: '🇦🇪', name: 'ОАЕ' },
];

export default function Countries() {
  return (
    <section id="countries" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-[#c9a84c] font-semibold text-sm uppercase tracking-widest">Географія</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1628] mt-2 mb-4">
            Країни, з якими ми працюємо
          </h2>
          <p className="text-[#8892a4] max-w-xl mx-auto">
            Понад 12 напрямків — від туристичних до робочих і студентських віз.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {COUNTRIES.map((c) => (
            <div
              key={c.name}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-100 hover:border-[#c9a84c] hover:shadow-sm transition-all group"
            >
              <span className="text-4xl">{c.flag}</span>
              <span className="text-xs font-medium text-[#0a1628] group-hover:text-[#c9a84c] transition-colors text-center">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
