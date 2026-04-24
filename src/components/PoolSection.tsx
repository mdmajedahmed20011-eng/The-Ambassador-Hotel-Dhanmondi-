import { motion } from 'framer-motion';
import { Utensils, GlassWater, Coffee, Users, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import banquetImg from '@/assets/banquet.jpg';
import restaurantImg from '@/assets/restaurant.jpg';

const PoolSection = () => {
  const { t } = useLanguage();

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="dining" className="py-20 lg:py-28 overflow-hidden bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img src={banquetImg} alt="Dhanmondi Convention Hall" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-accent text-accent-foreground p-6 rounded-2xl shadow-xl max-w-[240px]">
              <Users className="mb-3" size={32} />
              <h4 className="font-display text-xl font-bold mb-1">{t('Large Capacity', 'বিশাল ধারণক্ষমতা')}</h4>
              <p className="text-xs opacity-90 leading-relaxed">{t('Host your weddings, corporate events and celebrations in our grand hall.', 'আমাদের গ্র্যান্ড হলে আপনার বিয়ে, কর্পোরেট ইভেন্ট এবং উৎসবের আয়োজন করুন।')}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
              {t('Events & Celebrations', 'ইভেন্ট ও উৎসব')}
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-6">
              {t('Dhanmondi Convention Hall', 'ধানমন্ডি কনভেনশন হল')}
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {t(
                'One of the premier event venues in Dhanmondi. Our state-of-the-art convention hall is perfect for weddings, engagements, seminars, and corporate meetings with professional catering and modern facilities.',
                'ধানমন্ডির অন্যতম প্রধান ইভেন্ট ভেন্যু। আমাদের অত্যাধুনিক কনভেনশন হল বিয়ে, বাগদান, সেমিনার এবং কর্পোরেট মিটিংয়ের জন্য উপযুক্ত, সাথে রয়েছে পেশাদার ক্যাটারিং এবং আধুনিক সুযোগ-সুবিধা।'
              )}
            </p>
            <ul className="grid sm:grid-cols-2 gap-4 mb-10">
              {[
                { en: 'Elegant Decoration', bn: 'মার্জিত সাজসজ্জা' },
                { en: 'Central Air Conditioning', bn: 'সেন্ট্রাল এয়ার কন্ডিশনিং' },
                { en: 'Professional Sound System', bn: 'পেশাদার সাউন্ড সিস্টেম' },
                { en: 'Customized Menu', bn: 'কাস্টমাইজড মেনু' },
                { en: 'Ample Car Parking', bn: 'পর্যাপ্ত কার পার্কিং' },
                { en: 'Security & Backup Power', bn: 'নিরাপত্তা ও ব্যাকআপ পাওয়ার' },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-foreground font-medium">
                  <CheckCircle2 className="text-accent" size={18} />
                  {t(item.en, item.bn)}
                </li>
              ))}
            </ul>
            <Button onClick={scrollToBooking} className="bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground font-semibold px-8 py-6 rounded-xl transition-all">
              {t('Book Your Event', 'ইভেন্ট বুক করুন')}
            </Button>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
              {t('Fine Dining', 'ফাইন ডাইনিং')}
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-6">
              {t('In-House Restaurant', 'ইন-হাউস রেস্তোরাঁ')}
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {t(
                'Savor the flavors of authentic Bangladeshi cuisine and international dishes prepared by our master chefs. Enjoy a complimentary breakfast, welcome drink, and premium mineral water as part of your stay.',
                'আমাদের মাস্টার শেফদের প্রস্তুতকৃত খাঁটি বাংলাদেশি এবং আন্তর্জাতিক খাবারের স্বাদ নিন। আপনার থাকার অংশ হিসেবে কমপ্লিমেন্টারি ব্রেকফাস্ট, ওয়েলকাম ড্রিংক এবং প্রিমিয়াম মিনারেল ওয়াটার উপভোগ করুন।'
              )}
            </p>
            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Coffee className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{t('Breakfast', 'ব্রেকফাস্ট')}</h4>
                  <p className="text-xs text-muted-foreground">{t('Daily 7:30 AM - 10:30 AM', 'প্রতিদিন সকাল ৭:৩০ - ১০:৩০')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Utensils className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{t('Multi-Cuisine', 'মাল্টি-কুইজিন')}</h4>
                  <p className="text-xs text-muted-foreground">{t('Lunch & Dinner Menu', 'দুপুরের খাবার ও ডিনার মেনু')}</p>
                </div>
              </div>
            </div>
            <Button variant="outline" onClick={scrollToBooking} className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold px-8 py-6 rounded-xl transition-all">
              {t('Explore Menu', 'মেনু দেখুন')}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-1 lg:order-2"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img src={restaurantImg} alt="Hotel Restaurant" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -top-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl">
              <Sparkles className="mb-3 text-accent" size={32} />
              <h4 className="font-display text-xl font-bold mb-1">{t('Premium Taste', 'প্রিমিয়াম স্বাদ')}</h4>
              <p className="text-xs opacity-80 leading-relaxed">{t('Authentic flavors and elegant ambiance.', 'খাঁটি স্বাদ এবং মার্জিত পরিবেশ।')}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PoolSection;
