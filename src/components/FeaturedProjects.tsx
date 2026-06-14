import { motion } from 'motion/react';
import { MapPin, Maximize, TrendingUp, ArrowRight, ShieldCheck } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: 'The Sovereign Estate',
    location: 'North Zone Tech Corridor',
    price: '₹1.2 Cr*',
    size: '10,000 sq.ft.',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    tag: 'Ultra Luxury Plots',
    roi: '22% Est. YoY',
  },
  {
    id: 2,
    title: 'Emerald Green Farms',
    location: 'Highway 44 Junction',
    price: '₹65 Lakhs*',
    size: '1 Acre Farms',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    tag: 'Managed Farmland',
    roi: '18% Est. YoY',
  },
  {
    id: 3,
    title: 'Aura Hills Ridge',
    location: 'Eco-Tourism Belt',
    price: '₹85 Lakhs*',
    size: 'Gated NA Plots',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    tag: 'High Appreciation',
    roi: '25% Est. YoY',
  }
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-brand-gold"></span>
              <h2 className="text-brand-gold font-bold tracking-[0.2em] uppercase text-sm">Our Portfolio</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-dark font-bold mb-4">Signature Collections</h3>
            <p className="text-gray-500 font-light text-lg">Curated premium land parcels engineered for magnificent residences and robust financial yields.</p>
          </div>
          <button className="flex items-center gap-2 text-brand-dark border-b border-brand-dark pb-1 font-medium hover:text-brand-gold hover:border-brand-gold transition-colors whitespace-nowrap group">
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.2)] transition-shadow group flex flex-col h-full border border-gray-100"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent opacity-80" />

                <div className="absolute top-4 left-4 bg-brand-gold text-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded-sm shadow-md">
                  {project.tag}
                </div>

                <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
                  <h4 className="font-serif text-2xl font-bold text-white drop-shadow-md leading-tight">{project.title}</h4>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center text-gray-500 mb-6 text-sm font-medium">
                  <MapPin className="w-5 h-5 mr-2 text-brand-green" />
                  {project.location}
                </div>

                <div className="grid grid-cols-2 gap-4 pb-6 mb-6 border-b border-gray-100/50 mt-auto">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Starting Size</p>
                    <p className="font-bold text-brand-dark text-lg flex items-center gap-2">
                      <Maximize className="w-4 h-4 text-brand-gold/70" />
                      {project.size}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Investment</p>
                    <p className="font-bold text-brand-dark text-lg flex items-center gap-2">
                      ₹ {project.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="bg-brand-green/10 text-brand-green px-3 py-1.5 rounded text-sm font-bold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    {project.roi}
                  </div>
                  <button className="text-brand-dark hover:text-brand-gold p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
