import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.jpg';

const navItems = [
  { id: 'hero', en: 'Home', bn: 'হোম' },
  { id: 'features', en: 'Amenities', bn: 'সুবিধা' },
  { id: 'rooms', en: 'Rooms', bn: 'রুম' },
  { id: 'dining', en: 'Dining & Banquet', bn: 'ডাইনিং ও ব্যাঙ্কোয়েট' },
  { id: 'offers', en: 'Offers', bn: 'অফার' },
  { id: 'gallery', en: 'Gallery', bn: 'গ্যালারি' },
  { id: 'booking', en: 'Booking', bn: 'বুকিং' },
  { id: 'contact', en: 'Contact', bn: 'যোগাযোগ' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-primary/95 backdrop-blur-xl shadow-2xl' : 'bg-gradient-to-b from-black/50 to-transparent'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollTo('hero')}>
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-primary p-0.5 shadow-lg ring-2 ring-accent overflow-hidden">
              <img src={logo} alt="The Ambassador Hotel" className="w-full h-full object-cover rounded-full" />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-base lg:text-xl font-bold text-white tracking-wide">
                {t('The Ambassador Hotel', 'দি অ্যাম্বাসেডর হোটেল')}
              </span>
              <span className="block text-[10px] lg:text-xs text-accent font-semibold tracking-[0.3em] uppercase">
                {t('Dhanmondi · Dhaka', 'ধানমন্ডি · ঢাকা')}
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-3 py-2 text-sm text-white/85 hover:text-accent transition-colors rounded-md"
              >
                {language === 'en' ? item.en : item.bn}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="tel:+8801718624234"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm text-white/85 hover:text-accent"
              aria-label="Call"
            >
              <Phone size={14} />
              <span>01718-624234</span>
            </a>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-white/85 hover:text-accent transition-colors rounded-full border border-white/20 hover:border-accent"
            >
              <Globe size={14} />
              {language === 'en' ? 'বাং' : 'EN'}
            </button>
            <Button
              onClick={() => scrollTo('booking')}
              className="hidden sm:flex bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg font-semibold"
            >
              {t('Book Now', 'বুক করুন')}
            </Button>
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary/98 backdrop-blur-xl border-t border-accent/20"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="text-left px-4 py-3 text-white/85 hover:text-accent hover:bg-white/5 rounded-lg transition-colors"
                >
                  {language === 'en' ? item.en : item.bn}
                </button>
              ))}
              <a href="tel:+8801718624234" className="px-4 py-3 text-white/85 hover:text-accent flex items-center gap-2">
                <Phone size={14} /> 01718-624234
              </a>
              <Button
                onClick={() => scrollTo('booking')}
                className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {t('Book Now', 'বুক করুন')}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
