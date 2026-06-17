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
        <Services onConsult={openModal} />
        <Countries />
        <Process />
        <Testimonials />
        <About />

        {/* Inline CTA section */}
        <section className="py-20 bg-[#c9a84c]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1628] mb-4">
              Готові відкрити свою візу?
            </h2>
            <p className="text-[#0a1628]/70 mb-8 text-lg">
              Залиште заявку — перша консультація безкоштовна.
            </p>
            <button
              onClick={openModal}
              className="bg-[#0a1628] hover:bg-[#112240] text-white font-bold px-10 py-4 rounded-full text-base transition-colors shadow-lg"
            >
              Отримати консультацію
            </button>
          </div>
        </section>
      </main>
      <Footer />
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
