import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Facebook, Mail, Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ContactSection = () => {
  const { t } = useLanguage();

  const cards = [
    {
      icon: Phone,
      titleEn: 'Reception', titleBn: 'রিসেপশন',
      infoEn: '+880 1718-624234', infoBn: '+৮৮০ ১৭১৮-৬২৪২৩৪',
      subEn: '+880 1617-448558', subBn: '+৮৮০ ১৬১৭-৪৪৮৫৫৮',
      href: 'tel:+8801718624234',
    },
    {
      icon: MessageCircle,
      titleEn: 'WhatsApp', titleBn: 'হোয়াটসঅ্যাপ',
      infoEn: '+880 1718-624234', infoBn: '+৮৮০ ১৭১৮-৬২৪২৩৪',
      subEn: 'Chat with us now', subBn: 'এখনই চ্যাট করুন',
      href: 'https://wa.me/8801718624234',
    },
    {
      icon: MapPin,
      titleEn: 'Address', titleBn: 'ঠিকানা',
      infoEn: '44 (New), 744 (Old) Satmasjid Road',
      infoBn: '৪৪ (নতুন), ৭৪৪ (পুরাতন) সাতমসজিদ রোড',
      subEn: 'Dhanmondi, Dhaka 1209', subBn: 'ধানমন্ডি, ঢাকা ১২০৯',
      href: 'https://maps.app.goo.gl/cAMVzm8QaG2raMqb6',
    },
    {
      icon: Clock,
      titleEn: 'Hours', titleBn: 'সময়সূচী',
      infoEn: 'Check-in: 2:00 PM', infoBn: 'চেক-ইন: দুপুর ২:০০',
      subEn: 'Check-out: 12:00 PM | 24h Reception', subBn: 'চেক-আউট: দুপুর ১২:০০ | ২৪ঘণ্টা রিসেপশন',
      href: '#contact',
    },
    {
      icon: Facebook,
      titleEn: 'Facebook', titleBn: 'ফেসবুক',
      infoEn: 'The Ambassador Hotel Dhanmondi', infoBn: 'দি অ্যাম্বাসেডর হোটেল ধানমন্ডি',
      subEn: '19K+ Followers', subBn: '১৯ হাজার+ ফলোয়ার',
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 max-w-6xl mx-auto">
          {cards.map((card, i) => (
            <motion.a key={i} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }}
              className="bg-card rounded-2xl p-6 text-center shadow-md border border-border/50 hover:border-accent/40 hover:shadow-elegant transition-all">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <card.icon className="text-accent" size={24} />
              </div>
              <h3 className="font-semibold text-foreground mb-1 text-sm">{t(card.titleEn, card.titleBn)}</h3>
              <p className="text-muted-foreground text-xs break-words font-medium">{t(card.infoEn, card.infoBn)}</p>
              {card.subEn && (
                <p className="text-muted-foreground/70 text-xs mt-1 break-words">{t(card.subEn, card.subBn)}</p>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
