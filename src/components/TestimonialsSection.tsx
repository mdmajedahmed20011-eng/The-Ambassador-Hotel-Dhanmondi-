import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

interface Review {
  name: string; rating: number;
  text_en: string; text_bn: string;
  location_en: string | null; location_bn: string | null;
}

const fallbackReviews: Review[] = [
  {
    name: 'Rahim Ahmed', rating: 5,
    text_en: 'Excellent location in the heart of Banani. Rooms are spacious, well-maintained, and the staff is highly professional. The breakfast spread was top quality. Highly recommended for business travelers.',
    text_bn: 'বনানীর প্রাণকেন্দ্রে চমৎকার লোকেশন। রুম প্রশস্ত, সুসংরক্ষিত এবং স্টাফ অত্যন্ত পেশাদার। ব্রেকফাস্ট ছিল উচ্চমানের। বিজনেস ট্রাভেলারদের জন্য সুপারিশ করি।',
    location_en: 'Dhaka', location_bn: 'ঢাকা',
  },
  {
    name: 'Nusrat Jahan', rating: 4,
    text_en: 'We held our reception at the banquet hall — beautiful venue with attentive service. The decoration was elegant and the food was delicious. Guests were very impressed.',
    text_bn: 'আমরা ব্যাঙ্কোয়েট হলে রিসেপশন আয়োজন করেছিলাম — চমৎকার ভেন্যু ও মনোযোগী সার্ভিস। সাজসজ্জা ছিল মার্জিত এবং খাবার ছিল সুস্বাদু। অতিথিরা অনেক মুগ্ধ হয়েছেন।',
    location_en: 'Chattogram', location_bn: 'চট্টগ্রাম',
  },
  {
    name: 'Karim Hossain', rating: 4,
    text_en: 'Comfortable stay in a great Dhaka neighborhood. Easy access to embassies, restaurants and shopping. The free Wi-Fi was fast and the room had everything I needed.',
    text_bn: 'ঢাকার দারুণ এলাকায় আরামদায়ক থাকা। দূতাবাস, রেস্তোরাঁ ও শপিং-এ সহজ যাতায়াত। ফ্রি ওয়াই-ফাই দ্রুত ছিল এবং রুমে আমার যা প্রয়োজন ছিল সব ছিল।',
    location_en: 'Sylhet', location_bn: 'সিলেট',
  },
];

const TestimonialsSection = () => {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>(fallbackReviews);

  useEffect(() => {
    const fetchReviews = async () => {
      const { data } = await supabase.from('testimonials').select('*').eq('is_active', true).order('created_at', { ascending: false });
      if (data && data.length > 0) setReviews(data);
    };
    fetchReviews();
  }, []);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-secondary/40">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            {t('Guest Stories', 'অতিথিদের গল্প')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('What Our Guests Say', 'অতিথিরা যা বলেন')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className={i < 4 ? 'fill-gold text-gold' : 'fill-gold/30 text-gold/50'} />
              ))}
            </div>
            <span className="text-foreground font-bold text-lg">3.9</span>
            <span className="text-muted-foreground">— {t('Google Reviews', 'গুগল রিভিউ')}</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.slice(0, 3).map((review, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-2xl p-6 shadow-md border border-border/50 hover:border-accent/40 hover:shadow-elegant transition-all relative">
              <Quote className="text-accent/20 absolute top-4 right-4" size={32} />
              <div className="flex gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed italic">"{t(review.text_en, review.text_bn)}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{review.name}</p>
                  <p className="text-muted-foreground text-xs">{t(review.location_en || '', review.location_bn || '')}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
