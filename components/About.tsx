const BADGES = [
  { text: '8+ років досвіду' },
  { text: '600+ віз щороку', highlight: true },
  { text: 'Працюємо зі складними кейсами' },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a3057] mb-10">Про нас</h2>

        {/* Team photo placeholder */}
        <div className="w-full rounded-2xl overflow-hidden mb-10 bg-[#f5f7fa] aspect-[16/7] flex items-center justify-center border border-gray-100">
          <div className="text-center text-gray-300">
            <div className="text-6xl mb-3">📷</div>
            <p className="text-sm">Фото команди</p>
          </div>
        </div>

        <div className="max-w-3xl space-y-4 text-gray-600 leading-relaxed mb-10">
          <p>
            <strong className="text-[#1a3057]">OPEN VISA</strong> — команда візових спеціалістів, яка допомагає отримувати візи <strong>без стресу, хаосу та зайвих ризиків.</strong>
          </p>
          <p>
            Ми не просто заповнюємо анкети — ми <strong>детально аналізуємо вашу ситуацію</strong>, оцінюємо шанси, будуємо правильну стратегію подачі та супроводжуємо вас на кожному етапі.
          </p>
          <p>
            Працюємо з туристичними, гостьовими, бізнес, студентськими та робочими <strong>візами у США, Канаду, Велику Британію та інші країни.</strong>
          </p>
          <p>
            За роки роботи ми супроводили <strong>сотні різних кейсів</strong> — від стандартних подач до складних ситуацій після відмов.
          </p>
          <p>
            Наша задача — чесно оцінити ваші шанси, підготувати сильну подачу та зробити все, щоб ви почували себе впевнено на кожному етапі оформлення візи.
          </p>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-3">
          {BADGES.map((b) => (
            <div
              key={b.text}
              className={`px-5 py-2.5 rounded-md text-sm font-semibold ${
                b.highlight
                  ? 'bg-[#1a3057] text-white'
                  : 'border border-gray-200 text-[#1a3057]'
              }`}
            >
              {b.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
