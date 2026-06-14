/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Statistics from './components/Statistics';
import About from './components/About';
import FeaturedProjects from './components/FeaturedProjects';
import WhyChooseUs from './components/WhyChooseUs';
import InvestmentBenefits from './components/InvestmentBenefits';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import FAQ from './components/FAQ';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import { MessageCircle, Phone, X } from 'lucide-react';

export default function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#F9F9F9] font-sans selection:bg-brand-gold selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Statistics />
        <About />
        <FeaturedProjects />
        <WhyChooseUs />
        <InvestmentBenefits />
        <Gallery />
        <Testimonials />
        <FAQ />
        <BookingForm />
        <MapSection />
      </main>
      <Footer />

      {isOpen ? (
        <aside className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 rounded-[28px] border border-white/30 bg-white/10 p-3 shadow-[0_18px_45px_rgba(15,23,42,0.28)] backdrop-blur-2xl md:bottom-6 md:right-6 md:p-4">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close contact widget"
            className="group  flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-brand-dark/85 text-white shadow-[0_10px_25px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold hover:text-brand-dark"
          >
            <X className="h-4 w-4 transition duration-300 group-hover:rotate-90" />
          </button>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            aria-label="Contact via WhatsApp"
            className="group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-brand-green/30 bg-[linear-gradient(135deg,#2E7D32_0%,#0B3D2E_100%)] text-white shadow-[0_14px_32px_rgba(46,125,50,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(46,125,50,0.45)]"
          >
            <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 transition duration-300 group-hover:opacity-100" />
            <MessageCircle className="relative h-5 w-5 transition duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.35)]" />
          </a>

          <a
            href="tel:+9118001234567"
            aria-label="Call us"
            className="group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-brand-gold/30 bg-[linear-gradient(135deg,#D9A300_0%,#B8860B_100%)] text-brand-dark shadow-[0_14px_32px_rgba(217,163,0,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(217,163,0,0.45)]"
          >
            <span className="absolute inset-0 rounded-full bg-white/15 opacity-0 transition duration-300 group-hover:opacity-100" />
            <Phone className="relative h-5 w-5 transition duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.35)]" />
          </a>
        </aside>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open contact widget"
          className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-[0_18px_35px_rgba(15,23,42,0.25)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:bg-white/25 md:bottom-6 md:right-6"
        >
          <Phone className="h-5 w-5 text-brand-gold transition duration-300 hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(217,163,0,0.35)]" />
        </button>
      )}
    </div>
  );
}
