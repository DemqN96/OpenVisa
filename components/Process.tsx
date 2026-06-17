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
    desc: 'Супроводжуємо на кожному кроці до отримання позитивного рішення.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-[#f5f7fa]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a3057] mb-3">
          Як ми працюємо
        </h2>
        <p className="text-gray-500 mb-12 max-w-xl">
          Прозорий процес без прихованих кроків — ви завжди знаєте що відбувається.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
            >
              <span className="text-4xl font-bold text-[#c9870a]/30">{step.num}</span>
              <h3 className="text-[#1a3057] font-bold text-lg mt-2 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
