import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, PhoneCall } from 'lucide-react';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled
        ? 'bg-white/90 backdrop-blur-xl py-4 border-gray-200/50 shadow-sm'
        : 'bg-gradient-to-b from-brand-dark/80 to-transparent py-6 border-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <img src="/logo.jpeg" alt="Swarna Bhoomi Logo" className="w-full h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500 rounded-lg" />
          </div>
          <div className="flex flex-col">
            <span className={`font-serif text-2xl font-bold tracking-wider leading-none ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
              SWARNA BHOOMI
            </span>
            <span className={`text-[0.65rem] tracking-[0.3em] font-medium leading-none mt-1 ${isScrolled ? 'text-brand-gold-dark' : 'text-brand-gold'}`}>
              REALTY
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-brand-gold ${isScrolled ? 'text-gray-700' : 'text-gray-100'
                }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            className="group flex items-center gap-2 px-7 py-3 bg-brand-dark hover:bg-brand-gold text-white text-sm font-medium rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(217,163,0,0.3)]"
          >
            <PhoneCall className="w-4 h-4 group-hover:animate-pulse" />
            Book Site Visit
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 rounded-full hover:bg-black/5 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-brand-dark' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-brand-dark' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100 overflow-hidden lg:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg text-brand-dark font-medium border-b border-gray-50 pb-4 hover:text-brand-gold transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-4 bg-brand-gold text-white rounded-full font-medium mt-4 shadow-lg shadow-brand-gold/20"
              >
                <PhoneCall className="w-5 h-5" />
                Book Site Visit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
