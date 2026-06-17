'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Countries from '@/components/Countries';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import About from '@/components/About';
import ContactModal from '@/components/ContactModal';
import Footer from '@/components/Footer';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);

  return (
    <>
      <Header onConsult={openModal} />
      <main>
        <Hero onConsult={openModal} />
        <Stats />
        <Countries onConsult={openModal} />
        <About />
        <Testimonials />
        <Services onConsult={openModal} />
        <Process />

        {/* Bottom CTA */}
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a3057] mb-4">
              Готові відкрити свою візу?
            </h2>
            <p className="text-gray-500 mb-8">
              Залиште заявку — перша консультація безкоштовна.
            </p>
            <button
              onClick={openModal}
              className="bg-[#c9870a] hover:bg-[#e09f1a] text-white font-bold px-10 py-4 rounded-md text-base transition-colors"
            >
              Отримати безкоштовну консультацію
            </button>
          </div>
        </section>
      </main>
      <Footer />
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
