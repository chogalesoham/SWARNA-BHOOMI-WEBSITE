import { motion } from 'motion/react';
import { Target, Eye, Quote } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-gray-50 relative overflow-hidden">
      {/* Structural background lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Luxury Plot Development"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 p-8 flex flex-col justify-end">
                <Quote className="text-brand-gold w-10 h-10 mb-4 opacity-50" />
                <p className="text-white font-serif text-xl italic leading-relaxed">
                  "Land is not just earth; it is the most robust foundation for multi-generational wealth."
                </p>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-brand-gold font-bold uppercase tracking-widest text-sm">R.K. Sharma</p>
                  <p className="text-white/70 text-xs mt-1">Founder & Managing Director</p>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-6 -right-6 md:top-12 md:-right-12 glassmorphism bg-white p-6 rounded-2xl shadow-xl w-48 text-center border-b-4 border-b-brand-gold">
              <span className="text-4xl font-serif text-brand-dark font-bold block mb-1">20+</span>
              <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">Years of Building<br />Trust & Wealth</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-brand-gold"></span>
              <h2 className="text-brand-gold font-bold tracking-[0.2em] uppercase text-sm">About The Brand</h2>
            </div>

            <h3 className="text-4xl md:text-5xl font-serif text-brand-dark font-bold mb-8 leading-tight">
              Rooted in Trust.<br />
              <span className="text-gray-400 font-light">Growing with Purpose.</span>
            </h3>

            <p className="text-gray-600 mb-6 leading-relaxed text-lg font-light">
              Swarna Bhoomi Realty stands at the pinnacle of luxury agricultural and NA plot investments. We believe that securing premium land in high-growth corridors is the ultimate strategy for wealth creation and portfolio diversification.
            </p>
            <p className="text-gray-600 mb-10 leading-relaxed font-light">
              Our meticulous approach ensures every property is 100% legally vetted, positioned in prime zones with massive infrastructure upcoming, and primed for exceptional long-term appreciation.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <Target className="w-10 h-10 text-brand-green mb-4 bg-brand-green/10 p-2 rounded-lg group-hover:bg-brand-green group-hover:text-white transition-colors" />
                <h4 className="font-serif font-bold text-xl text-brand-dark mb-3">Our Mission</h4>
                <p className="text-sm text-gray-600 leading-relaxed">To curate transparent, high-value land assets that empower investors to build secure, tangible wealth with complete peace of mind.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <Eye className="w-10 h-10 text-brand-gold mb-4 bg-brand-gold/10 p-2 rounded-lg group-hover:bg-brand-gold group-hover:text-white transition-colors" />
                <h4 className="font-serif font-bold text-xl text-brand-dark mb-3">Our Vision</h4>
                <p className="text-sm text-gray-600 leading-relaxed">To be defining standard of excellence in the nation's real estate division, crafting sustainable communities and unparalleled investment security.</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
