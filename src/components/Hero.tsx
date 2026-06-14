import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Calendar, ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image Parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0 w-full h-[120%]"
      >

        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/50 to-brand-dark/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-brand-green/20 mix-blend-overlay" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 text-center mt-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-brand-gold"></span>
            <span className="text-brand-gold font-medium tracking-[0.2em] text-xs md:text-sm uppercase bg-brand-dark/50 px-4 py-1.5 rounded-full backdrop-blur-md border border-brand-gold/30">
              Premium Estate Portfolios
            </span>
            <span className="h-px w-8 bg-brand-gold"></span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-[1.1] tracking-tight text-shadow-xl drop-shadow-2xl">
            Invest in Land.<br />
            <span className="text-gradient font-style-italic relative inline-block">
              Invest in Your Future.
              <svg className="absolute w-full h-4 -bottom-1 left-0 text-brand-gold opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="transparent" />
              </svg>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 font-light leading-relaxed drop-shadow-md">
            Unlock exponential wealth with premium NA Plots, farm lands,
            and high-growth real estate investment opportunities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-dark text-white font-medium rounded-full transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_10px_40px_-10px_rgba(217,163,0,0.6)] hover:-translate-y-1"
            >
              View Featured Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#booking"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-medium rounded-full transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1"
            >
              <Calendar className="w-5 h-5 text-brand-gold" />
              Schedule a Visit
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/70"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold mb-3">Discover Quality</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
