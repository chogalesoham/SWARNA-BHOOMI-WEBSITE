import { motion } from 'motion/react';
import { Phone, Mail, MapPinned, MessageSquare } from 'lucide-react';

export default function BookingForm() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-[linear-gradient(135deg,#0B3D2E_0%,#17263A_55%,#0F172A_100%)] relative z-10">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center bg-fixed"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-20">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-white/20">

          {/* Contact Info (Dark Panel) */}
          <div className="lg:w-2/5 p-12 bg-gradient-to-br from-[#0B3D2E] via-[#17263A] to-[#0F172A] text-white relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/10 rounded-full blur-[80px]" />

            <div className="relative z-10">
              <h3 className="text-3xl font-serif font-bold mb-4 text-white">Private Consultation</h3>
              <p className="text-gray-400 mb-12 text-sm font-light leading-relaxed">Experience a guided site tour with our senior investment advisors, tailored exclusively to your portfolio requirements.</p>

              <div className="space-y-8">
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group">
                  <div className="bg-brand-gold/20 p-3 rounded-lg group-hover:bg-brand-gold transition-colors">
                    <Phone className="w-5 h-5 text-brand-gold group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-sm text-gray-200">Direct Line</h4>
                    <p className="text-lg font-bold text-white">+91 1800 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group">
                  <div className="bg-brand-green/20 p-3 rounded-lg group-hover:bg-brand-green transition-colors">
                    <MessageSquare className="w-5 h-5 text-brand-green group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-sm text-gray-200">WhatsApp Priority</h4>
                    <p className="text-lg font-bold text-white">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group">
                  <div className="bg-brand-dark/50 p-3 rounded-lg group-hover:bg-white/20 transition-colors">
                    <MapPinned className="w-5 h-5 text-gray-400 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-sm text-gray-200">Corporate HQ</h4>
                    <p className="text-sm font-light text-gray-400">Level 4, The Apex Tower,<br />Financial District, Delhi - 110001</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form (Light Panel) */}
          <div id="booking" className="lg:w-3/5 p-12 bg-white flex flex-col justify-center">
            <h3 className="text-3xl font-serif font-bold text-brand-dark mb-2">Schedule a Site Visit</h3>
            <p className="text-gray-500 text-sm mb-8">Enter your details below and our concierge team will contact you shortly.</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name *</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all font-medium" placeholder="E.g. Vikram Sharma" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Phone Number *</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all font-medium" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all font-medium" placeholder="ceo@company.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Investment Interest</label>
                <select className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all font-medium appearance-none">
                  <option value="">Select an option</option>
                  <option>Premium NA Plots</option>
                  <option>Managed Farmland</option>
                  <option>Commercial Land</option>
                  <option>General Investment Inquiry</option>
                </select>
              </div>
              <button className="w-full py-4 bg-brand-dark hover:bg-brand-gold text-white font-bold rounded-lg transition-colors text-lg tracking-wide shadow-xl flex items-center justify-center gap-2 group mt-4">
                Submit Request
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >→</motion.span>
              </button>

              <p className="text-center text-xs text-gray-400 mt-4">By submitting, you agree to our Privacy Policy and Terms of Service.</p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
