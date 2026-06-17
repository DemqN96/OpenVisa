const STATS = [
  { value: '4 800+', label: 'відкритих віз' },
  { value: '95%', label: 'успішних рішень' },
  { value: '8 років', label: 'на ринку' },
  { value: '12+', label: 'країн' },
];

export default function Stats() {
  return (
    <section className="bg-[#c9a84c] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl sm:text-4xl font-bold text-[#0a1628]">{s.value}</p>
            <p className="text-[#0a1628]/70 text-sm mt-1 font-medium">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
