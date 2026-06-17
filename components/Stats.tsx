const STATS = [
  { value: '4800', label: 'відкритих віз' },
  { value: '95%', label: 'схвалено' },
  { value: '8 років', label: 'на ринку' },
  { value: '12', label: 'країн' },
];

export default function Stats() {
  return (
    <section className="border-y border-gray-100 py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center py-2">
            <p className="text-3xl sm:text-4xl font-bold text-[#1a3057]">{s.value}</p>
            <p className="text-gray-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
