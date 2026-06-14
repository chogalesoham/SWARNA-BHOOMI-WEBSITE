import { motion } from 'motion/react';
import { Building2, Users, Map, TrendingUp } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const STATS = [
  { label: 'Premium Estates Delivered', value: 50, suffix: '+', icon: Building2 },
  { label: 'High-Net-Worth Investors', value: 5000, suffix: '+', icon: Users },
  { label: 'Acres of Prime Land Developed', value: 1200, suffix: '+', icon: Map },
  { label: 'Annual Appreciation/Yield', value: 25, suffix: '%', icon: TrendingUp },
];

function Counter({ end, suffix }: { end: number, suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Statistics() {
  return (
    <section className="py-16 relative z-20 -mt-20 mx-6 md:mx-12 lg:mx-auto max-w-7xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {STATS.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-dark rounded-2xl p-8 flex flex-col items-center text-center group hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(217,163,0,0.3)] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-brand-gold/20 blur-[50px] rounded-full pointer-events-none group-hover:bg-brand-gold/30 transition-colors" />
              <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-brand-green/20 blur-[50px] rounded-full pointer-events-none group-hover:bg-brand-green/30 transition-colors" />
              
              <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-gold/20 transition-all duration-300 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]">
                <Icon className="w-6 h-6 text-brand-gold drop-shadow-[0_0_8px_rgba(217,163,0,0.8)]" />
              </div>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-3 tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                <Counter end={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-sm font-['Inter'] font-semibold tracking-[0.1em] md:tracking-[0.15em] text-gray-300 uppercase relative z-10 leading-snug">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
