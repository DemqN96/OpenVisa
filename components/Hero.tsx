'use client';

interface HeroProps {
  onConsult: () => void;
}

export default function Hero({ onConsult }: HeroProps) {
  return (
    <section className="bg-white pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1a3057] leading-tight mb-6">
            4800+ віз відкрито.<br />
            Наступна — ваша
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-4 max-w-2xl">
            Ви просто збираєте документи — ми робимо все інше. Від першої
            консультації до отримання штампу у паспорт.
          </p>
          <p className="text-[#1a3057] font-medium mb-8">
            Працюємо з <strong>туристичними</strong>, <strong>гостьовими</strong>,{' '}
            <strong>бізнес</strong>, <strong>робочими</strong> та{' '}
            <strong>студентськими</strong> візами.
          </p>
          <button
            onClick={onConsult}
            className="bg-[#c9870a] hover:bg-[#e09f1a] text-white font-bold px-8 py-4 rounded-md text-base transition-colors shadow-sm"
          >
            Отримати безкоштовну консультацію
          </button>
        </div>
      </div>
    </section>
  );
}
