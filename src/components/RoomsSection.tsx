import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomTwin from '@/assets/room-twin.jpg';
import roomSuite from '@/assets/room-suite.jpg';

interface Room {
  id: string;
  name_en: string;
  name_bn: string;
  description_en: string | null;
  description_bn: string | null;
  price: number;
  image_url: string | null;
  features: string[] | null;
}

const fallbackImages = [roomDeluxe, roomTwin, roomSuite];

const fallbackRooms: Room[] = [
  {
    id: '1',
    name_en: 'Deluxe Couple Room',
    name_bn: 'ডিলাক্স কাপল রুম',
    description_en: 'Elegant AC room with king-size bed, ensuite bath and modern amenities — perfect for couples',
    description_bn: 'কিং সাইজ বেড, এনস্যুট বাথ ও আধুনিক সুবিধাসহ মার্জিত এসি রুম — কাপলদের জন্য উপযুক্ত',
    price: 4500,
    image_url: null,
    features: ['AC', 'King Bed', 'Smart TV', 'Wi-Fi', 'Hot Water'],
  },
  {
    id: '2',
    name_en: 'Premium Twin Room',
    name_bn: 'প্রিমিয়াম টুইন রুম',
    description_en: 'Spacious twin-bed room with city view — ideal for friends, colleagues or families',
    description_bn: 'শহরের দৃশ্যসহ প্রশস্ত টুইন-বেড রুম — বন্ধু, সহকর্মী বা পরিবারের জন্য আদর্শ',
    price: 5500,
    image_url: null,
    features: ['AC', 'Twin Beds', 'Smart TV', 'Wi-Fi', 'Sofa Lounge'],
  },
  {
    id: '3',
    name_en: 'Executive Suite',
    name_bn: 'এক্সিকিউটিভ স্যুট',
    description_en: 'Top-tier suite with separate lounge area, large windows and premium furnishings',
    description_bn: 'আলাদা লাউঞ্জ এরিয়া, বড় জানালা ও প্রিমিয়াম আসবাবসহ শীর্ষস্থানীয় স্যুট',
    price: 8500,
    image_url: null,
    features: ['Lounge', 'King Bed', 'City View', 'Premium Bath', 'Mini Bar'],
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };
const item = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const RoomsSection = () => {
  const { t } = useLanguage();
  const [rooms, setRooms] = useState<Room[]>(fallbackRooms);

  useEffect(() => {
    const fetchRooms = async () => {
      const { data } = await supabase.from('rooms').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      if (data && data.length > 0) setRooms(data);
    };
    fetchRooms();
  }, []);

  const scrollToBooking = () => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  const formatPrice = (price: number) => `৳${price.toLocaleString()}`;

  return (
    <section id="rooms" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            {t('Stay With Us', 'আমাদের সাথে থাকুন')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('Rooms & Suites', 'রুম ও স্যুট')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('Tastefully designed rooms with modern amenities and premium comfort',
               'আধুনিক সুবিধা ও প্রিমিয়াম আরামসহ মার্জিতভাবে সাজানো রুম')}
          </p>
        </motion.div>

        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {rooms.map((room, i) => (
            <motion.div key={room.id} variants={item}
              className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-elegant transition-all duration-500 border border-border/50 hover:border-accent/40">
              <div className="relative h-56 lg:h-64 overflow-hidden">
                <img src={room.image_url || fallbackImages[i % fallbackImages.length]}
                  alt={t(room.name_en, room.name_bn)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy" decoding="async" />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
                  {formatPrice(room.price)} / {t('night', 'রাত')}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-display text-2xl font-semibold text-foreground">{t(room.name_en, room.name_bn)}</h3>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={12} className="fill-gold text-gold" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground text-xs mb-3 leading-relaxed">
                  {t(room.description_en || '', room.description_bn || '')}
                </p>
                {room.features && room.features.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {room.features.map((feature, j) => (
                      <span key={j} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">{feature}</span>
                    ))}
                  </div>
                )}
                <Button onClick={scrollToBooking} className="w-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                  {t('Book Now', 'বুক করুন')}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default RoomsSection;
