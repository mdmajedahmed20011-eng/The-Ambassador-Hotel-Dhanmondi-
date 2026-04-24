import { motion } from 'framer-motion';
import { Tag, Heart, Users, Sparkles, Check, Building2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const offers = [
  {
    icon: Heart,
    badgeEn: 'Most Popular', badgeBn: 'জনপ্রিয়',
    titleEn: 'Honeymoon Package', titleBn: 'হানিমুন প্যাকেজ',
    priceEn: '৳15,500 / 2 nights', priceBn: '৳১৫,৫০০ / ২ রাত',
    perksEn: ['Deluxe couple room', 'Romantic bed setup', 'Complimentary breakfast', 'Candlelight dinner', '15% off restaurant'],
    perksBn: ['ডিলাক্স কাপল রুম', 'রোমান্টিক বেড সেটআপ', 'বিনামূল্যে ব্রেকফাস্ট', 'ক্যান্ডেল-লাইট ডিনার', 'রেস্তোরাঁয় ১৫% ছাড়'],
    accent: 'accent',
  },
  {
    icon: Users,
    badgeEn: 'Best Value', badgeBn: 'সেরা ভ্যালু',
    titleEn: 'Family Stay', titleBn: 'ফ্যামিলি স্টে',
    priceEn: '৳18,500 / 2 nights', priceBn: '৳১৮,৫০০ / ২ রাত',
    perksEn: ['Spacious twin room', 'Breakfast for 4', 'Free airport pickup', 'Late checkout', 'City tour assistance'],
    perksBn: ['প্রশস্ত টুইন রুম', '৪ জনের ব্রেকফাস্ট', 'ফ্রি এয়ারপোর্ট পিকআপ', 'লেট চেকআউট', 'সিটি ট্যুর সহায়তা'],
    accent: 'primary',
  },
  {
    icon: Building2,
    badgeEn: 'Corporate', badgeBn: 'কর্পোরেট',
    titleEn: 'Business Traveler', titleBn: 'বিজনেস ট্রাভেলার',
    priceEn: '15% OFF · 3+ nights', priceBn: '১৫% ছাড় · ৩+ রাত',
    perksEn: ['Executive suite option', 'Daily breakfast', 'Free Wi-Fi & parking', 'Business center access', 'Priority laundry'],
    perksBn: ['এক্সিকিউটিভ স্যুট অপশন', 'দৈনিক ব্রেকফাস্ট', 'ফ্রি ওয়াই-ফাই ও পার্কিং', 'বিজনেস সেন্টার অ্যাক্সেস', 'অগ্রাধিকার লন্ড্রি'],
    accent: 'gold',
  },
];

const OffersSection = () => {
  const { t } = useLanguage();
  const scrollToBooking = () => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="offers" className="py-20 lg:py-28 bg-secondary/40">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            <Tag size={14} /> {t('Special Deals', 'বিশেষ অফার')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('Packages & Offers', 'প্যাকেজ ও অফার')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('Save more when you book direct — exclusive deals you won\'t find elsewhere',
               'সরাসরি বুক করলে আরও বেশি সাশ্রয় — অন্য কোথাও পাবেন না এমন এক্সক্লুসিভ অফার')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {offers.map((offer, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.12 }} whileHover={{ y: -6 }}
              className={`relative bg-card rounded-3xl p-7 shadow-md hover:shadow-elegant transition-all duration-500 border-2 ${i === 0 ? 'border-accent/50' : 'border-border/50'}`}>
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4 ${
                offer.accent === 'accent' ? 'bg-accent text-accent-foreground' :
                offer.accent === 'gold' ? 'bg-gold text-gold-foreground' : 'bg-primary text-primary-foreground'
              }`}>
                <offer.icon size={12} />
                {t(offer.badgeEn, offer.badgeBn)}
              </div>

              <h3 className="font-display text-3xl font-semibold text-foreground mb-1">{t(offer.titleEn, offer.titleBn)}</h3>
              <p className={`text-2xl font-bold mb-5 ${offer.accent === 'accent' ? 'text-accent' : offer.accent === 'gold' ? 'text-gold' : 'text-primary'}`}>
                {t(offer.priceEn, offer.priceBn)}
              </p>

              <ul className="space-y-2.5 mb-6">
                {offer.perksEn.map((_, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check size={16} className="text-accent flex-shrink-0 mt-0.5" />
                    <span>{t(offer.perksEn[j], offer.perksBn[j])}</span>
                  </li>
                ))}
              </ul>

              <Button onClick={scrollToBooking} className="w-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground font-semibold transition-colors">
                {t('Book This Offer', 'এই অফার বুক করুন')}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
