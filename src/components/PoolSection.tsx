import { motion } from 'framer-motion';
import { UtensilsCrossed, Building2, Coffee, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import restaurant from '@/assets/restaurant.jpg';
import banquet from '@/assets/banquet.jpg';
import lounge from '@/assets/lounge.jpg';

const PoolSection = () => {
  const { t } = useLanguage();

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="dining" className="py-20 lg:py-28 bg-gradient-luxury text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(42_88%_55%_/_0.18),transparent_60%)]" />
      <div className="container mx-auto px-4 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12 lg:mb-16">
          <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            {t('Signature Experiences', 'বিশেষ অভিজ্ঞতা')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold mb-4">
            {t('Dining & Banquet', 'ডাইনিং ও ব্যাঙ্কোয়েট')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            {t('Indulge in fine cuisine, host memorable celebrations and unwind in our refined lounge spaces',
               'উন্নতমানের খাবার উপভোগ করুন, স্মরণীয় উৎসব আয়োজন করুন এবং আমাদের পরিশীলিত লাউঞ্জে আরাম করুন')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden h-[320px] sm:h-[420px] lg:h-auto lg:min-h-[560px] group shadow-elegant">
            <img src={banquet} alt="The Ambassador Hotel banquet hall in Dhanmondi Dhaka" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <div className="flex items-center gap-2 text-accent mb-2">
                <Building2 size={20} />
                <span className="text-sm font-semibold tracking-[0.2em] uppercase">{t('Banquet Hall', 'ব্যাঙ্কোয়েট হল')}</span>
              </div>
              <h3 className="font-display text-3xl lg:text-4xl font-semibold mb-2 text-white">
                {t('Weddings & Celebrations', 'বিয়ে ও উৎসব')}
              </h3>
              <p className="text-white/85 text-sm lg:text-base leading-relaxed">
                {t('Our grand banquet hall hosts weddings, receptions, corporate conferences and private parties with elegant décor and full catering.',
                   'আমাদের গ্র্যান্ড ব্যাঙ্কোয়েট হলে মার্জিত সাজসজ্জা ও পূর্ণ ক্যাটারিংসহ বিয়ে, রিসেপশন, কর্পোরেট কনফারেন্স ও প্রাইভেট পার্টি আয়োজিত হয়।')}
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 sm:gap-6">
            <div className="relative rounded-3xl overflow-hidden h-[240px] sm:h-full lg:min-h-[270px] group shadow-elegant">
              <img src={restaurant} alt="Multi-cuisine restaurant at The Ambassador Hotel" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                <div className="flex items-center gap-2 text-accent mb-1">
                  <UtensilsCrossed size={18} />
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase">{t('Restaurant', 'রেস্তোরাঁ')}</span>
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-semibold text-white">
                  {t('Multi-Cuisine Dining', 'মাল্টি-কুইজিন ডাইনিং')}
                </h3>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden h-[240px] sm:h-full lg:min-h-[270px] group shadow-elegant">
              <img src={lounge} alt="Elegant lounge area at The Ambassador Hotel" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                <div className="flex items-center gap-2 text-accent mb-1">
                  <Sparkles size={18} />
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase">{t('Lounge', 'লাউঞ্জ')}</span>
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-semibold text-white">
                  {t('Relax & Unwind', 'বিশ্রাম ও আরাম')}
                </h3>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mt-12">
          <Button size="lg" onClick={() => scrollTo('booking')}
            className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow font-semibold px-8 py-6 text-base">
            <Coffee className="mr-2" size={18} />
            {t('Reserve Your Stay', 'এখনই বুক করুন')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default PoolSection;
