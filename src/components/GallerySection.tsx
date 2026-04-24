import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import hero from '@/assets/hero-hotel.jpg';
import deluxe from '@/assets/room-deluxe.jpg';
import twin from '@/assets/room-twin.jpg';
import suite from '@/assets/room-suite.jpg';
import banquet from '@/assets/banquet.jpg';
import restaurant from '@/assets/restaurant.jpg';
import lobby from '@/assets/lobby.jpg';
import lounge from '@/assets/lounge.jpg';
import g1 from '@/assets/gallery1.jpg';
import g2 from '@/assets/gallery2.jpg';
import g3 from '@/assets/gallery3.jpg';

const images = [
  { src: hero, category: 'exterior', en: 'Hotel Exterior', bn: 'হোটেল বাহিরের দৃশ্য' },
  { src: lobby, category: 'interior', en: 'Reception & Lobby', bn: 'রিসেপশন ও লবি' },
  { src: deluxe, category: 'rooms', en: 'Deluxe Room Interior', bn: 'ডিলাক্স রুম ইন্টেরিয়র' },
  { src: suite, category: 'rooms', en: 'Executive Suite', bn: 'এক্সিকিউটিভ স্যুট' },
  { src: twin, category: 'rooms', en: 'Twin Bed Room', bn: 'টুইন বেড রুম' },
  { src: banquet, category: 'facilities', en: 'Dhanmondi Convention Hall', bn: 'ধানমন্ডি কনভেনশন হল' },
  { src: restaurant, category: 'dining', en: 'In-House Restaurant', bn: 'ইন-হাউস রেস্তোরাঁ' },
  { src: lounge, category: 'interior', en: 'Guest Lounge Area', bn: 'গেস্ট লাউঞ্জ এরিয়া' },
  { src: g1, category: 'interior', en: 'Interior Detail', bn: 'ইন্টেরিয়র ডিটেইল' },
  { src: g2, category: 'facilities', en: 'Event Setup', bn: 'ইভেন্ট সেটআপ' },
  { src: g3, category: 'rooms', en: 'Room View', bn: 'রুম ভিউ' },
];

const categories = [
  { id: 'all', en: 'All', bn: 'সব' },
  { id: 'rooms', en: 'Rooms', bn: 'রুম' },
  { id: 'interior', en: 'Interior', bn: 'ইন্টেরিয়র' },
  { id: 'facilities', en: 'Facilities', bn: 'সুবিধা' },
  { id: 'dining', en: 'Dining', bn: 'ডাইনিং' },
];

const GallerySection = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            <ImageIcon size={14} /> {t('Visual Journey', 'ভিজ্যুয়াল জার্নি')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('Hotel Gallery', 'হোটেল গ্যালারি')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-6" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setFilter(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat.id ? 'bg-accent text-accent-foreground shadow-lg' : 'bg-secondary text-secondary-foreground hover:bg-accent/20'
              }`}>
              {t(cat.en, cat.bn)}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          <AnimatePresence>
            {filteredImages.map((img, i) => (
              <motion.div key={img.src} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all"
                onClick={() => setSelectedImage(img.src)}>
                <img src={img.src} alt={t(img.en, img.bn)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <div className="text-center p-4">
                    <Maximize2 className="text-white mx-auto mb-2" size={24} />
                    <p className="text-white text-xs font-medium uppercase tracking-wider">{t(img.en, img.bn)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 lg:p-10"
            onClick={() => setSelectedImage(null)}>
            <button className="absolute top-6 right-6 text-white hover:text-accent transition-colors" onClick={() => setSelectedImage(null)}>
              <X size={32} />
            </button>
            <motion.img initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage} className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
