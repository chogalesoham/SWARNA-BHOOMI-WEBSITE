import { motion } from 'motion/react';
import { MapPin, Navigation, Compass, Star } from 'lucide-react';

export default function MapSection() {
  return (
    <section className="h-[600px] md:h-[700px] w-full relative bg-[linear-gradient(135deg,#0B3D2E_0%,#17263A_55%,#0F172A_100%)] overflow-hidden">
      <div className="absolute inset-x-0 inset-y-0 opacity-60 mix-blend-luminosity grayscale contrast-125">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112001.38547464619!2d77.12646274431945!3d28.643684629471583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1714571746206!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Swarna Bhoomi HQ Location"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark via-brand-dark/80 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-green/20 to-transparent pointer-events-none mix-blend-overlay" />

      <div className="absolute inset-y-0 left-0 w-full md:w-auto md:max-w-[500px] flex items-center justify-center p-6 md:pl-16 z-10 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-dark border border-white/20 p-8 md:p-10 rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-3xl pointer-events-auto relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-50" />
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center border border-brand-gold/20 shadow-[inset_0_0_15px_rgba(217,163,0,0.1)]">
              <Compass className="w-6 h-6 text-brand-gold" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-3xl text-white tracking-wide">Project Location</h4>
              <p className="font-['Inter'] text-sm text-brand-gold tracking-[0.2em] uppercase mt-1">Swarna Bhoomi</p>
            </div>
          </div>

          <p className="font-['Inter'] text-gray-300 text-sm md:text-base mb-8 leading-relaxed">
            Experience unparalleled connectivity. Strategically situated to offer the perfect balance of exclusivity and accessibility to major city hubs.
          </p>

          <div className="space-y-6 mb-10">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-brand-green mt-0.5 opacity-90 drop-shadow-[0_0_8px_rgba(46,125,50,0.5)]" />
              <div>
                <strong className="block text-white font-['Inter'] font-semibold tracking-wide">Corporate Headquarters</strong>
                <span className="text-gray-400 text-sm leading-relaxed block mt-1">123 Luxury Ave, Tech Park, New Delhi, India 110001</span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Navigation className="w-6 h-6 text-brand-gold mt-0.5 opacity-90 drop-shadow-[0_0_8px_rgba(217,163,0,0.5)]" />
              <div>
                <strong className="block text-white font-['Inter'] font-semibold tracking-wide">Unmatched Connectivity</strong>
                <span className="text-gray-400 text-sm leading-relaxed block mt-1">15 mins from International Airport &bull; 5 mins from Expressway</span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Star className="w-6 h-6 text-yellow-500 mt-0.5 opacity-90 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
              <div>
                <strong className="block text-white font-['Inter'] font-semibold tracking-wide">Nearby Landmarks</strong>
                <span className="text-gray-400 text-sm leading-relaxed block mt-1">Premium Golf Course, 5-Star Hospitality, Top IT Parks</span>
              </div>
            </div>
          </div>

          <a 
            href="#contact" 
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand-gold px-6 py-4 text-sm font-bold uppercase tracking-widest text-brand-dark transition-all duration-300 hover:shadow-[0_0_20px_rgba(217,163,0,0.4)]"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10 flex items-center gap-2">Get Directions <Navigation className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" /></span>
          </a>
        </motion.div>
      </div>
      
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-gray-50 to-transparent pointer-events-none" />
    </section>
  );
}
