import { motion } from 'framer-motion';
import { Wifi, Coffee, UtensilsCrossed, Car, ConciergeBell, ShieldCheck, Bath, Tv, Snowflake, Building2, Briefcase, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const features = [
  { icon: Coffee, en: 'Complimentary Breakfast', bn: 'বিনামূল্যে ব্রেকফাস্ট', descEn: 'Free breakfast, welcome drink & mineral water', descBn: 'ফ্রি ব্রেকফাস্ট, ওয়েলকাম ড্রিংক ও মিনারেল ওয়াটার' },
  { icon: Building2, en: 'Dhanmondi Convention Hall', bn: 'ধানমন্ডি কনভেনশন হল', descEn: 'Weddings, conferences & celebrations', descBn: 'বিয়ে, কনফারেন্স ও উৎসব' },
  { icon: UtensilsCrossed, en: 'In-House Restaurant', bn: 'ইন-হাউস রেস্তোরাঁ', descEn: 'Bangladeshi & multi-cuisine dining', descBn: 'বাঙালি ও মাল্টি-কুইজিন ডাইনিং' },
  { icon: Wifi, en: 'High-Speed Wi-Fi', bn: 'হাই-স্পিড ওয়াই-ফাই', descEn: 'Free internet throughout', descBn: 'পুরো হোটেলে ফ্রি ইন্টারনেট' },
  { icon: Car, en: 'Free Parking', bn: 'ফ্রি পার্কিং', descEn: 'Secure on-site parking', descBn: 'নিরাপদ অন-সাইট পার্কিং' },
  { icon: ConciergeBell, en: '24/7 Room Service', bn: '২৪/৭ রুম সার্ভিস', descEn: 'Round-the-clock service', descBn: 'সার্বক্ষণিক রুম সার্ভিস' },
  { icon: Snowflake, en: 'Central AC Rooms', bn: 'সেন্ট্রাল এসি রুম', descEn: 'Climate-controlled comfort', descBn: 'তাপমাত্রা নিয়ন্ত্রিত আরাম' },
  { icon: Tv, en: 'Smart TV', bn: 'স্মার্ট টিভি', descEn: 'Cable + streaming in every room', descBn: 'প্রতি রুমে কেবল ও স্ট্রিমিং' },
  { icon: Bath, en: 'Premium Bathroom', bn: 'প্রিমিয়াম বাথরুম', descEn: 'Hot water & toiletries provided', descBn: 'গরম পানি ও টয়লেট্রিজ সরবরাহ' },
  { icon: Briefcase, en: 'Business Center', bn: 'বিজনেস সেন্টার', descEn: 'Meeting room & workspace', descBn: 'মিটিং রুম ও ওয়ার্কস্পেস' },
  { icon: ShieldCheck, en: '24/7 Security & CCTV', bn: '২৪/৭ নিরাপত্তা ও সিসিটিভি', descEn: 'Safe and secure stay always', descBn: 'সর্বদা নিরাপদ থাকার ব্যবস্থা' },
  { icon: Sparkles, en: 'Daily Housekeeping', bn: 'দৈনিক হাউসকিপিং', descEn: 'Spotless rooms every day', descBn: 'প্রতিদিন পরিষ্কার রুম' },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const FeaturesSection = () => {
  const { t } = useLanguage();
  return (
    <section id="features" className="py-20 lg:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            {t('What We Offer', 'আমরা যা দিই')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('Hotel Amenities', 'হোটেল সুবিধাসমূহ')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('Every detail crafted for your comfort — complimentary breakfast, Wi-Fi & parking in the heart of Dhaka',
               'ঢাকার প্রাণকেন্দ্রে বিনামূল্যে ব্রেকফাস্ট, ওয়াই-ফাই ও পার্কিংসহ আরামের জন্য প্রতিটি বিষয় যত্নে সাজানো')}
          </p>
        </motion.div>
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <motion.div key={i} variants={item} whileHover={{ y: -6 }}
              className="group bg-card rounded-xl p-6 text-center shadow-sm hover:shadow-elegant transition-all duration-300 border border-border/50 hover:border-accent/40">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all">
                <f.icon className="text-accent group-hover:text-accent-foreground transition-colors" size={26} />
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-sm lg:text-base">{t(f.en, f.bn)}</h3>
              <p className="text-muted-foreground text-xs lg:text-sm leading-relaxed">{t(f.descEn, f.descBn)}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
