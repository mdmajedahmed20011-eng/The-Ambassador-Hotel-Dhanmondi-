import { Facebook, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import logo from '@/assets/logo.jpg';

const navItems = [
  { id: 'hero', en: 'Home', bn: 'হোম' },
  { id: 'features', en: 'Amenities', bn: 'সুবিধাসমূহ' },
  { id: 'rooms', en: 'Rooms', bn: 'রুম' },
  { id: 'dining', en: 'Dining & Banquet', bn: 'ডাইনিং ও ব্যাঙ্কোয়েট' },
  { id: 'offers', en: 'Offers', bn: 'অফার' },
  { id: 'gallery', en: 'Gallery', bn: 'গ্যালারি' },
  { id: 'booking', en: 'Booking', bn: 'বুকিং' },
];

const Footer = () => {
  const { t, language } = useLanguage();

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary p-0.5 ring-2 ring-accent">
                <img src={logo} alt="The Ambassador Hotel Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <div>
                <span className="block font-display text-xl font-semibold">{t('The Ambassador Hotel', 'দি অ্যাম্বাসেডর হোটেল')}</span>
                <span className="block text-xs text-accent font-semibold tracking-[0.3em] uppercase">{t('Dhanmondi · Dhaka', 'ধানমন্ডি · ঢাকা')}</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed italic mb-2">
              {t('"Enjoy Your Luxurious Life"', '"বিলাসবহুল জীবন উপভোগ করুন"')}
            </p>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              {t('A modern luxury business budget hotel in Dhanmondi with elegant rooms, fine dining and warm hospitality in the heart of Dhaka.',
                 'ধানমন্ডিতে একটি আধুনিক বিলাসবহুল বিজনেস বাজেট হোটেল — মার্জিত রুম, ফাইন ডাইনিং ও আন্তরিক আতিথেয়তাসহ ঢাকার প্রাণকেন্দ্রে।')}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-accent">{t('Quick Links', 'কুইক লিংক')}</h4>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map(item => (
                <button key={item.id} onClick={() => scrollTo(item.id)}
                  className="text-left text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                  {language === 'en' ? item.en : item.bn}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-accent">{t('Contact', 'যোগাযোগ')}</h4>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <a href="tel:+8801631317777" className="hover:text-accent transition-colors">+880 1631-317777</a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle size={14} />
                <a href="https://wa.me/8801721118989" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">+880 1721-118989</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                <span>{t('44 (New), 744 (Old) Satmasjid Road, Dhanmondi, Dhaka 1209', '৪৪ (নতুন), ৭৪৪ (পুরাতন) সাতমসজিদ রোড, ধানমন্ডি, ঢাকা ১২০৯')}</span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a href="https://www.facebook.com/theambassadorhoteldhanmondi/" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="Facebook">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-accent/20 mt-10 pt-6 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} The Ambassador Hotel Dhanmondi, Dhaka. {t('All rights reserved.', 'সর্বস্বত্ব সংরক্ষিত।')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
