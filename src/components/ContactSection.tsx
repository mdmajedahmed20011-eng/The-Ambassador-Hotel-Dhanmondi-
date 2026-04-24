import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Facebook } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ContactSection = () => {
  const { t } = useLanguage();

  const cards = [
    {
      icon: Phone,
      titleEn: 'Reception', titleBn: 'রিসেপশন',
      infoEn: '+880 1631-317777', infoBn: '+৮৮০ ১৬৩১-৩১৭৭৭৭',
      href: 'tel:+8801631317777',
    },
    {
      icon: MessageCircle,
      titleEn: 'WhatsApp', titleBn: 'হোয়াটসঅ্যাপ',
      infoEn: '+880 1721-118989', infoBn: '+৮৮০ ১৭২১-১১৮৯৮৯',
      href: 'https://wa.me/8801721118989',
    },
    {
      icon: MapPin,
      titleEn: 'Address', titleBn: 'ঠিকানা',
      infoEn: '44 (New), 744 (Old) Satmasjid Road, Dhanmondi, Dhaka 1209',
      infoBn: '৪৪ (নতুন), ৭৪৪ (পুরাতন) সাতমসজিদ রোড, ধানমন্ডি, ঢাকা ১২০৯',
      href: 'https://maps.app.goo.gl/JfLrwAhoYCkEr4NCA',
    },
    {
      icon: Facebook,
      titleEn: 'Facebook', titleBn: 'ফেসবুক',
      infoEn: '/theambassadorhoteldhanmondi', infoBn: '/theambassadorhoteldhanmondi',
      href: 'https://www.facebook.com/theambassadorhoteldhanmondi/',
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            {t('Get in Touch', 'যোগাযোগ')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('Contact Us', 'যোগাযোগ করুন')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <p className="text-muted-foreground text-lg">
            {t('Reach out to book or ask any question — we\'re here 24/7',
               'বুকিং বা যেকোনো জিজ্ঞাসায় যোগাযোগ করুন — আমরা ২৪/৭ আছি')}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {cards.map((card, i) => (
            <motion.a key={i} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }}
              className="bg-card rounded-2xl p-6 text-center shadow-md border border-border/50 hover:border-accent/40 hover:shadow-elegant transition-all">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <card.icon className="text-accent" size={24} />
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-sm">{t(card.titleEn, card.titleBn)}</h3>
              <p className="text-muted-foreground text-xs break-words">{t(card.infoEn, card.infoBn)}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
