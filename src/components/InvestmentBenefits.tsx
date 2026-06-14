import { motion } from 'motion/react';
import { BarChart3, PieChart, Activity, CheckCircle2 } from 'lucide-react';

export default function InvestmentBenefits() {
  return (
    <section className="py-32 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-brand-gold"></span>
              <h2 className="text-brand-gold font-bold tracking-[0.2em] uppercase text-sm">Financial Intelligence</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-dark font-bold mb-6 leading-tight">
              Why Smart Capital <br />Flows to Land
            </h3>
            <p className="text-gray-600 mb-10 leading-relaxed text-lg font-light">
              Unlike the volatility of stocks or the depreciation of constructed models, strategic land investments offer an impenetrable hedge against inflation and a guaranteed canvas for generational wealth.
            </p>

            <div className="space-y-8">
              {[
                { title: 'Exponential Capital Appreciation', desc: 'Secure land in pre-development corridors to capture the vertical growth phase of the real estate cycle.', icon: BarChart3, color: 'text-brand-green' },
                { title: 'Tangible Portfolio Anchor', desc: 'Diversify risk with a finite, physical asset that inherently increases in scarcity and value over time.', icon: PieChart, color: 'text-brand-gold' },
                { title: 'Zero Depreciation Asset', desc: 'Land requires zero maintenance costs, eliminating the wear-and-tear financial drain of standard real estate.', icon: Activity, color: 'text-brand-dark' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="mt-1">
                    <div className="w-12 h-12 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center">
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xl text-brand-dark mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, lg: { x: 50 }, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Dark glass chart widget */}
            <div className="bg-[#0f172a] rounded-3xl p-8 lg:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/10 blur-[100px]" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/10 blur-[100px]" />

              <div className="relative z-10">
                <div className="mb-8 flex justify-between items-start">
                  <div>
                    <h4 className="text-white font-serif text-xl border-b border-white/10 pb-2 mb-2">Projected Growth Index</h4>
                    <p className="text-brand-gold text-sm font-medium tracking-wide font-sans">+215% Cumulative Over 10 Yrs</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-white border border-white/10">
                    Live Data Model
                  </div>
                </div>

                {/* Advanced visual chart representation */}
                <div className="flex items-end h-64 gap-3 border-b border-slate-700/50 pb-2 relative">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between border-l border-slate-700/50">
                    <div className="border-t border-slate-800/50 w-full h-[1px]"></div>
                    <div className="border-t border-slate-800/50 w-full h-[1px]"></div>
                    <div className="border-t border-slate-800/50 w-full h-[1px]"></div>
                    <div className="border-t border-slate-800/50 w-full h-[1px]"></div>
                    <div></div>
                  </div>

                  {[15, 25, 38, 55, 75, 100].map((height, i) => (
                    <div key={i} className="relative z-10 flex-1 flex flex-col justify-end h-full group">
                      <div
                        className="w-full rounded-t flex flex-col justify-end overflow-hidden transition-all duration-500 group-hover:brightness-125"
                        style={{ height: `${height}%` }}
                      >
                        <div className="w-full bg-gradient-to-t from-brand-gold-dark/40 to-brand-gold/90 h-full border-t border-white/20"></div>
                      </div>
                      <div className="absolute -bottom-8 w-full text-center text-xs text-slate-500 font-mono">
                        {2020 + i}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <p className="text-xs text-slate-400 mb-1">Standard Market Real Estate</p>
                    <p className="text-xl text-white font-bold font-sans">6-8% <span className="text-xs font-normal">/yr</span></p>
                  </div>
                  <div className="bg-brand-gold/10 rounded-xl p-4 border border-brand-gold/20">
                    <p className="text-xs text-brand-gold mb-1">Swarna Bhoomi Premium NA</p>
                    <p className="text-xl text-white font-bold font-sans flex items-center gap-2">
                      18-25% <span className="text-xs font-normal text-brand-gold/70">/yr</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decor element */}
            <div className="absolute -bottom-6 -right-6 lg:-right-10 glassmorphism p-5 rounded-xl text-brand-dark shadow-2xl flex items-center gap-4">
              <div className="bg-green-100 p-2 rounded-full">
                <CheckCircle2 className="w-8 h-8 text-brand-green" />
              </div>
              <div>
                <p className="text-sm font-bold">RERA Approved</p>
                <p className="text-xs text-gray-500 font-medium">100% Compliant</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
