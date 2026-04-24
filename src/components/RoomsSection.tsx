import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Wifi, Coffee, Snowflake, Tv, Bath, Car } from 'lucide-react';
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
    name_en: 'Standard Room',
    name_bn: 'স্ট্যান্ডার্ড রুম',
    description_en: 'Comfortable AC room with all essential amenities including complimentary breakfast, welcome drink and mineral water — ideal for solo travelers and couples',
    description_bn: 'বিনামূল্যে ব্রেকফাস্ট, ওয়েলকাম ড্রিংক ও মিনারেল ওয়াটারসহ সমস্ত প্রয়োজনীয় সুবিধাযুক্ত আরামদায়ক এসি রুম',
    price: 3485,
    image_url: null,
    features: ['AC', 'Smart TV', 'Wi-Fi', 'Hot Water', 'Breakfast Incl.'],
  },
  {
    id: '2',
    name_en: 'Deluxe Room',
    name_bn: 'ডিলাক্স রুম',
    description_en: 'Spacious deluxe room with premium furnishings, city view, and full complimentary amenities — perfect for business travelers and families',
    description_bn: 'প্রিমিয়াম আসবাব, শহরের দৃশ্য ও সম্পূর্ণ বিনামূল্যে সুবিধাসহ প্রশস্ত ডিলাক্স রুম — ব্যবসায়িক ভ্রমণকারী ও পরিবারের জন্য আদর্শ',
    price: 4034,
    image_url: null,
    features: ['AC', 'King Bed', 'Smart TV', 'Wi-Fi', 'City View', 'Breakfast'],
  },
  {
    id: '3',
    name_en: 'Executive Suite',
    name_bn: 'এক্সিকিউটিভ স্যুট',
    description_en: 'Top-tier suite with separate lounge, large windows, premium furnishings and exclusive amenities — the ultimate luxury experience',
    description_bn: 'আলাদা লাউঞ্জ, বড় জানালা, প্রিমিয়াম আসবাব ও এক্সক্লুসিভ সুবিধাসহ শীর্ষস্থানীয় স্যুট — চূড়ান্ত বিলাসবহুল অভিজ্ঞতা',
    price: 6500,
    image_url: null,
    features: ['Lounge', 'King Bed', 'City View', 'Premium Bath', 'Mini Bar', 'Breakfast'],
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

  const amenityIcons: Record<string, React.ElementType> = {
    'AC': Snowflake, 'Wi-Fi': Wifi, 'Smart TV': Tv, 'Breakfast': Coffee,
    'Breakfast Incl.': Coffee, 'Hot Water': Bath, 'City View': Car,
  };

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
            {t('Tastefully designed rooms with modern amenities, complimentary breakfast & warm hospitality',
               'আধুনিক সুবিধা, বিনামূল্যে ব্রেকফাস্ট ও আন্তরিক আতিথেয়তাসহ মার্জিতভাবে সাজানো রুম')}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
            <Coffee size={14} />
            {t('All rooms include: Free Breakfast · Welcome Drink · Mineral Water · Wi-Fi',
               'সব রুমে আছে: ফ্রি ব্রেকফাস্ট · ওয়েলকাম ড্রিংক · মিনারেল ওয়াটার · ওয়াই-ফাই')}
          </div>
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
                <div className="absolute top-4 left-4 bg-primary/80 text-white px-2 py-1 rounded text-xs font-semibold backdrop-blur-sm">
                  {t('Breakfast Incl.', 'ব্রেকফাস্ট সহ')}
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
