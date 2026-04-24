import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

import hero from '@/assets/hero-hotel.jpg';
import banquet from '@/assets/banquet.jpg';
import restaurant from '@/assets/restaurant.jpg';
import lobby from '@/assets/lobby.jpg';
import lounge from '@/assets/lounge.jpg';
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomTwin from '@/assets/room-twin.jpg';
import roomSuite from '@/assets/room-suite.jpg';

const fallbackImages = [
  { src: hero, alt: 'The Ambassador Hotel exterior' },
  { src: banquet, alt: 'Grand banquet hall' },
  { src: roomDeluxe, alt: 'Deluxe couple room' },
  { src: restaurant, alt: 'Multi-cuisine restaurant' },
  { src: lobby, alt: 'Reception lobby' },
  { src: roomSuite, alt: 'Executive suite' },
  { src: lounge, alt: 'Lounge area' },
  { src: roomTwin, alt: 'Premium twin room' },
];

const GallerySection = () => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const [images, setImages] = useState<{ src: string; alt: string }[]>(fallbackImages);

  useEffect(() => {
    const fetchGallery = async () => {
      const { data } = await supabase.from('gallery_images').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      if (data && data.length > 0) {
        setImages(data.map(img => ({
          src: img.image_url,
          alt: t(img.title_en || '', img.title_bn || '') || 'Gallery Image',
        })));
      }
    };
    fetchGallery();
  }, []);

  return (
    <section id="gallery" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            {t('Visual Tour', 'ভিজ্যুয়াল ট্যুর')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('Photo Gallery', 'ফটো গ্যালারি')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <p className="text-muted-foreground text-lg">
            {t('Explore The Ambassador Hotel in pictures', 'ছবিতে দি অ্যাম্বাসেডর হোটেল দেখুন')}
          </p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {images.map((img, i) => (
            <motion.div key={i} variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
              className="break-inside-avoid cursor-pointer group" onClick={() => setSelected(i)}>
              <div className="overflow-hidden rounded-xl">
                <img src={img.src} alt={img.alt} className="w-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" decoding="async" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
            <button className="absolute top-6 right-6 text-white/80 hover:text-white" onClick={() => setSelected(null)} aria-label="Close">
              <X size={32} />
            </button>
            <motion.img initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              src={images[selected].src} alt={images[selected].alt} className="max-w-full max-h-[85vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
