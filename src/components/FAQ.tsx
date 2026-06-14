import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Why invest in NA Plots over residential built properties?',
    a: 'NA (Non-Agricultural) plots require virtually zero maintenance, suffer no structural depreciation, and offer complete architectural freedom. More importantly, historically they appreciate at a significantly higher rate than constructed properties in expanding urban corridors.',
  },
  {
    q: 'Are these projects RERA approved and legally secure?',
    a: 'Absolutely. Every Swarna Bhoomi project undergoes a 5-tier legal audit by leading property lawyers, holds clear Title Certificates, and is fully RERA registered where applicable, ensuring your investment is 100% secure.',
  },
  {
    q: 'Do you assist with post-purchase estate management?',
    a: 'Yes, we provide premium lifetime estate management. This includes 24/7 security, boundary maintenance, horticulture services, and integrated infrastructure upkeep so your asset grows effortlessly.',
  },
  {
    q: 'What is the minimum investment required?',
    a: 'Our premium portfolios begin at approximately ₹45 Lakhs, varying by location and specific development phase. We also offer structured milestone-based payment plans for qualified investors.',
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-8 bg-brand-gold"></span>
            <h2 className="text-brand-gold font-bold tracking-[0.2em] uppercase text-sm">Clarity</h2>
            <span className="h-px w-8 bg-brand-gold"></span>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif text-brand-dark font-bold">Investment Insights</h3>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-2xl transition-all duration-300 ${openIndex === index ? 'bg-gray-50 shadow-lg border border-brand-gold/20' : 'bg-white border border-gray-100 hover:border-gray-200'}`}
            >
              <button
                className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`font-serif text-lg font-bold transition-colors pr-8 ${openIndex === index ? 'text-brand-gold-dark' : 'text-brand-dark'}`}>
                  {faq.q}
                </span>
                <span className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? 'bg-brand-gold/10' : 'bg-gray-50'}`}>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${openIndex === index ? 'rotate-180 text-brand-gold' : 'text-gray-400'}`} />
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 pt-2 text-gray-500 text-base leading-relaxed font-light">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
