import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0f1523] text-white pt-24 pb-8 border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 mb-20">
          
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-8 h-8 flex items-center justify-center">
                 <div className="absolute inset-0 bg-brand-gold rotate-45 rounded-sm"></div>
                 <div className="absolute inset-0 bg-brand-green rotate-[20deg] rounded-sm mix-blend-multiply opacity-80"></div>
                 <span className="relative z-10 font-serif text-white font-bold text-sm">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider leading-none text-white">SWARNA BHOOMI</span>
                <span className="text-[0.55rem] tracking-[0.3em] font-medium leading-none mt-1 text-brand-gold">REALTY</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed pr-4 font-light mb-8">
              The nation's most trusted name in premium real estate, specializing in high-value NA plots and managed farmland designed to build generational wealth.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:border-brand-gold hover:text-brand-gold transition-colors">in</a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:border-brand-gold hover:text-brand-gold transition-colors">fb</a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:border-brand-gold hover:text-brand-gold transition-colors">ig</a>
            </div>
          </div>

          <div className="col-span-6 md:col-span-3 lg:col-span-2">
            <h4 className="font-bold text-sm uppercase tracking-widest text-white mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">Home</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">Featured Portfolios</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">Corporate Profile</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">Estate Gallery</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">Contact Us</a></li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-3 lg:col-span-2">
            <h4 className="font-bold text-sm uppercase tracking-widest text-white mb-6">Investments</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">NA Plots</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">Managed Farmland</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">Commercial Land</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">NRI Investors</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-gold text-sm transition-colors font-light">ROI Calculator</a></li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-white mb-6">Insider Access</h4>
            <p className="text-gray-400 text-sm mb-4 font-light">Subscribe to receive exclusive access to unlisted properties and market intelligence reports.</p>
            <div className="flex flex-col sm:flex-row gap-2 mt-2">
              <input type="email" placeholder="Corporate Email Address" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold w-full flex-grow" />
              <button className="bg-brand-gold hover:bg-brand-gold-dark px-6 py-3 rounded-lg text-sm font-bold transition-colors whitespace-nowrap text-white">
                Subscribe
              </button>
            </div>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs font-light">
            &copy; {new Date().getFullYear()} Swarna Bhoomi Realty Pvt Ltd. All rights reserved. RERA Compliant.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Terms & Conditions</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
