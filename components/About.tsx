const ADVANTAGES = [
  {
    icon: '🔍',
    title: 'Глибокий аналіз',
    desc: 'Ретельно вивчаємо кожну ситуацію перед початком роботи.',
  },
  {
    icon: '✅',
    title: 'Чесна оцінка',
    desc: 'Говоримо правду про шанси, без порожніх обіцянок.',
  },
  {
    icon: '🎯',
    title: 'Індивідуальна стратегія',
    desc: 'Підхід та документи — під конкретний профіль клієнта.',
  },
  {
    icon: '📋',
    title: 'Доказова база',
    desc: 'Кожна заявка підкріплена максимально переконливими документами.',
  },
  {
    icon: '🤝',
    title: 'Безперервна підтримка',
    desc: "На зв'язку від початку до отримання позитивного рішення.",
  },
  {
    icon: '📊',
    title: 'Реалістична оцінка',
    desc: 'Ніяких маніпуляцій — тільки прозорий прогноз результату.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#f4f6fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-[#c9a84c] font-semibold text-sm uppercase tracking-widest">Про нас</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1628] mt-2 mb-6">
            Ми — команда, яка відкриває двері
          </h2>
          <p className="text-[#8892a4] leading-relaxed mb-6">
            Open Visa — це команда сертифікованих візових спеціалістів з
            8-річним досвідом. Ми супроводжуємо клієнтів від першого запитання
            до отримання візи, беручи на себе всі складнощі процесу.
          </p>
          <p className="text-[#8892a4] leading-relaxed">
            За роки роботи ми допомогли понад 4 800 клієнтам реалізувати їхні
            плани — навчання, подорожі, бізнес та переїзд. Рівень схвалення
            наших заявок — 95%.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ADVANTAGES.map((a) => (
            <div
              key={a.title}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="text-2xl mb-3">{a.icon}</div>
              <h3 className="font-bold text-[#0a1628] mb-1">{a.title}</h3>
              <p className="text-[#8892a4] text-sm leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
