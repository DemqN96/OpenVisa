'use client';

import { useState } from 'react';

const REVIEWS = [
  {
    name: 'Оксана М.',
    country: '🇨🇦 Канада',
    text: 'Отримала туристичну візу до Канади з першого разу. Дякую команді за чітку підготовку документів та підтримку на кожному кроці!',
    rating: 5,
  },
  {
    name: 'Андрій К.',
    country: '🇺🇸 США',
    text: 'Хотів отримати B1/B2 після попередньої відмови. Open Visa допомогли побудувати правильну стратегію — схвалено!',
    rating: 5,
  },
  {
    name: 'Марія Д.',
    country: '🇬🇧 Велика Британія',
    text: 'Студентська віза до Лондона. Процес зайняв менше часу, ніж я очікувала. Рекомендую!',
    rating: 5,
  },
  {
    name: 'Василь Т.',
    country: '🇯🇵 Японія',
    text: 'Думав, що японська віза — це дуже складно. З командою все виявилось просто і зрозуміло.',
    rating: 5,
  },
  {
    name: 'Наталія П.',
    country: '🇸🇬 Сінгапур',
    text: 'Бізнес-поїздка до Сінгапуру. Всі документи зібрали швидко, результат — позитивний!',
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-[#c9a84c] font-semibold text-sm uppercase tracking-widest">Відгуки</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1628] mt-2 mb-4">
            Що кажуть наші клієнти
          </h2>
          <p className="text-[#8892a4] max-w-xl mx-auto">
            Більше 4 800 задоволених клієнтів — ось їхній досвід.
          </p>
        </div>

        {/* Featured review */}
        <div className="max-w-2xl mx-auto bg-[#f4f6fb] rounded-3xl p-8 mb-8">
          <div className="flex gap-1 mb-4">
            {Array.from({ length: REVIEWS[active].rating }).map((_, i) => (
              <span key={i} className="text-[#c9a84c] text-xl">★</span>
            ))}
          </div>
          <p className="text-[#0a1628] text-lg leading-relaxed mb-6 italic">
            "{REVIEWS[active].text}"
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#c9a84c] rounded-full flex items-center justify-center text-[#0a1628] font-bold">
              {REVIEWS[active].name[0]}
            </div>
            <div>
              <p className="font-semibold text-[#0a1628]">{REVIEWS[active].name}</p>
              <p className="text-[#8892a4] text-sm">{REVIEWS[active].country}</p>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mb-8">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === active ? 'bg-[#c9a84c] w-6' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Grid of mini reviews */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {REVIEWS.map((r, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              className={`bg-[#f4f6fb] rounded-2xl p-5 cursor-pointer border-2 transition-all ${
                i === active ? 'border-[#c9a84c]' : 'border-transparent hover:border-gray-200'
              }`}
            >
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <span key={j} className="text-[#c9a84c] text-sm">★</span>
                ))}
              </div>
              <p className="text-[#0a1628] text-sm line-clamp-2 mb-3">{r.text}</p>
              <p className="text-[#8892a4] text-xs font-medium">{r.name} · {r.country}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
