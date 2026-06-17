const STEPS = [
  {
    num: '01',
    title: 'Консультація',
    desc: 'Безкоштовна первинна консультація: аналізуємо вашу ситуацію та цілі.',
  },
  {
    num: '02',
    title: 'Оцінка шансів',
    desc: 'Чесна оцінка ймовірності схвалення на основі вашого профілю.',
  },
  {
    num: '03',
    title: 'Стратегія',
    desc: 'Розробляємо індивідуальну стратегію для максимального результату.',
  },
  {
    num: '04',
    title: 'Документи',
    desc: 'Допомагаємо зібрати та підготувати повний пакет документів.',
  },
  {
    num: '05',
    title: 'Запис на прийом',
    desc: 'Записуємо на співбесіду або прийом до посольства.',
  },
  {
    num: '06',
    title: 'Підтримка до результату',
    desc: 'Супроводжуємо на кожному етапі до отримання позитивного рішення.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-[#c9a84c] font-semibold text-sm uppercase tracking-widest">Процес</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
            Як ми працюємо
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Прозорий процес без прихованих кроків — ви завжди знаєте що відбувається.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className="bg-[#112240] rounded-2xl p-6 border border-white/10 hover:border-[#c9a84c]/40 transition-colors"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl font-bold text-[#c9a84c]/30">{step.num}</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
