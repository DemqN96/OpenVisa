'use client';

import { useState } from 'react';

const REVIEWS = [
  {
    name: 'karinaveyka076',
    time: '11 міс.',
    text: 'Хочу висловити величезну подяку менеджеру Дарії Величній! Дякуємо за терпіння, докладні відповіді на всі наші питання та безцінну пораду у важких ситуаціях. Збір документів був ретельним і зайняв лише більше довіри та серйозного ставлення до справи. Ви справжній професіонал! Рекомендую всім, хто шукає хорошого фахівця. Дякую за роботу. Успіхів.',
    rating: 5,
    country: '🇺🇸 США',
  },
  {
    name: 'softika_m',
    time: '12 міс.',
    text: "Дякую менеджеру Дарії за щиру допомогу при отриманні візи — проконсультувала чудово давала відповіді на всі запитання і з цього була завжди, дуже рада що звернулась до фірми та чудовій спеціалістці.",
    rating: 5,
    country: '🇨🇦 Канада',
  },
  {
    name: 'user_ukraine',
    time: '8 міс.',
    text: 'Отримала студентську візу до Лондона. Процес зайняв менше часу, ніж я очікувала. Команда дуже уважна та відповідальна. Рекомендую!',
    rating: 5,
    country: '🇬🇧 Велика Британія',
  },
  {
    name: 'travel_ua_2024',
    time: '5 міс.',
    text: 'Відмінний сервіс! Після відмови у США — звернулась до Open Visa і отримала позитивне рішення. Дякую за індивідуальний підхід.',
    rating: 5,
    country: '🇺🇸 США',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a3057] mb-3">
          Відгуки клієнтів
        </h2>
        <p className="text-gray-500 mb-12">
          Реальні відгуки наших клієнтів з Instagram
        </p>

        {/* Review cards — Instagram style */}
        <div className="grid sm:grid-cols-2 gap-5">
          {REVIEWS.map((r, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c9870a] to-[#1a3057] flex items-center justify-center text-white text-sm font-bold">
                  {r.name[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-[#1a3057] font-semibold text-sm">@{r.name}</p>
                  <p className="text-gray-400 text-xs">{r.time} тому · {r.country}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <span key={j} className="text-[#c9870a] text-sm">★</span>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">{r.text}</p>
              <button
                onClick={() => setActive(i)}
                className="text-[#c9870a] text-xs mt-3 hover:underline"
              >
                Показати переклад
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
