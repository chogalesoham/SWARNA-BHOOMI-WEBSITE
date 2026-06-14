import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Vikram & Sneha Singhal',
    role: 'Corporate Executives',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    content: "We were extremely cautious about land investment, but Swarna Bhoomi's transparent legal framework and professional consulting completely changed our minds. The ROI on our Emerald plot has been phenomenal.",
  },
  {
    name: 'Anjali Desai',
    role: 'NRI Tech Investor',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    content: "Conducting real estate transactions from Dubai usually involves anxiety. The team handled everything perfectly via digital channels. It felt like a premium wealth management service rather than just buying property.",
  },
  {
    name: 'Rajesh Khanna',
    role: 'Retiree & Wealth Builder',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    content: "I wanted to secure a tangible asset for my grandchildren. The infrastructure quality and the clear title process gave me immense peace of mind. Swarna Bhoomi operates with unmatched corporate standards.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-[#F9F9F9] relative border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 flex flex-col items-center">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-8 bg-brand-gold"></span>
            <h2 className="text-brand-gold font-bold tracking-[0.2em] uppercase text-sm">Investor Voices</h2>
            <span className="h-px w-8 bg-brand-gold"></span>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif text-brand-dark font-bold max-w-2xl">Trust Built on Transparency</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((col, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="absolute -top-5 right-8 w-12 h-12 bg-brand-gold text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Quote className="w-5 h-5 fill-current" />
              </div>

              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <p className="text-gray-600 mb-10 italic text-base leading-relaxed font-serif">&quot;{col.content}&quot;</p>

              <div className="flex items-center gap-4 mt-auto border-t border-gray-100 pt-6">
                <img src={col.image} alt={col.name} className="w-12 h-12 rounded-full object-cover border border-gray-200" />
                <div>
                  <h4 className="font-bold text-brand-dark font-sans">{col.name}</h4>
                  <p className="text-xs text-brand-gold font-bold tracking-wide uppercase">{col.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
