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
    name: 'Md. Rafiqul Islam', rating: 5,
    text_en: 'Excellent hotel in the heart of Dhanmondi. The room was clean, well-maintained and comfortable. Complimentary breakfast was very good. Staff is friendly and professional. Highly recommended.',
    text_bn: 'ধানমন্ডির প্রাণকেন্দ্রে চমৎকার হোটেল। রুম পরিষ্কার, সুসংরক্ষিত ও আরামদায়ক ছিল। কমপ্লিমেন্টারি ব্রেকফাস্ট ছিল খুবই ভালো। স্টাফ বন্ধুত্বপূর্ণ ও পেশাদার। অবশ্যই সুপারিশ করি।',
    location_en: 'Chittagong', location_bn: 'চট্টগ্রাম',
  },
  {
    name: 'Nusrat Jahan', rating: 4,
    text_en: 'We arranged our reception at the Dhanmondi Convention Hall — beautiful venue with superb decoration and attentive service. The food was delicious and guests were very impressed.',
    text_bn: 'আমরা ধানমন্ডি কনভেনশন হলে রিসেপশন আয়োজন করেছিলাম — চমৎকার ভেন্যু, সুন্দর সাজসজ্জা ও মনোযোগী সার্ভিস। খাবার ছিল সুস্বাদু এবং অতিথিরা অনেক মুগ্ধ হয়েছেন।',
    location_en: 'Sylhet', location_bn: 'সিলেট',
  },
  {
    name: 'Karim Hossain', rating: 4,
    text_en: 'Great location on Satmasjid Road with easy access to everything. The welcome drink and mineral water were a nice touch. Free parking was very convenient. Will stay again.',
    text_bn: 'সাতমসজিদ রোডে দারুণ লোকেশন, সব কিছুতে সহজ যাতায়াত। ওয়েলকাম ড্রিংক ও মিনারেল ওয়াটার ছিল চমৎকার সুবিধা। ফ্রি পার্কিং খুবই সুবিধাজনক ছিল। আবার আসব।',
    location_en: 'Rajshahi', location_bn: 'রাজশাহী',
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
            <span className="text-foreground font-bold text-lg">3.8</span>
            <span className="text-muted-foreground">— {t('143 Google Reviews', '১৪৩টি গুগল রিভিউ')}</span>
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
