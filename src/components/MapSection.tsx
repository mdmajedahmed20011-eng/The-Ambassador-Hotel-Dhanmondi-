import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, ExternalLink, Car } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const MapSection = () => {
  const { t } = useLanguage();

  return (
    <section id="map" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-block text-accent text-sm font-bold tracking-[0.3em] uppercase mb-3">
            {t('Location', 'অবস্থান')}
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('Find Us', 'আমাদের খুঁজুন')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <p className="text-muted-foreground text-lg">
            {t('Satmasjid Road, Dhanmondi — The vibrant heart of Dhaka',
               'সাতমসজিদ রোড, ধানমন্ডি — ঢাকার প্রাণকেন্দ্র')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="lg:col-span-2 rounded-2xl overflow-hidden shadow-lg h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3651.9024443159043!2d90.37084537602058!3d23.75085818876118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8aeecb43ca1%3A0x40d588102370ae3b!2sThe%20Ambassador%20Hotel%20Dhanmondi!5e0!3m2!1sen!2sbd!4v1714030000000!5m2!1sen!2sbd"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="The Ambassador Hotel Dhanmondi Location"
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="bg-card rounded-2xl p-6 lg:p-8 shadow-md border border-border/50 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{t('Address', 'ঠিকানা')}</h4>
                  <p className="text-muted-foreground text-sm">
                    {t('44 (New), 744 (Old) Satmasjid Road, Dhanmondi, Dhaka 1209, Bangladesh',
                       '৪৪ (নতুন), ৭৪৪ (পুরাতন) সাতমসজিদ রোড, ধানমন্ডি, ঢাকা ১২০৯, বাংলাদেশ')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{t('Phone', 'ফোন')}</h4>
                  <a href="tel:+8801718624234" className="block text-accent hover:underline text-sm">+880 1718-624234</a>
                  <a href="tel:+8801617448558" className="block text-accent hover:underline text-sm">+880 1617-448558</a>
                  <a href="https://wa.me/8801718624234" target="_blank" rel="noopener noreferrer" className="block text-accent hover:underline text-sm">WhatsApp: 01718-624234</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{t('Hours', 'সময়সূচী')}</h4>
                  <p className="text-muted-foreground text-sm">
                    {t('Check-in: 2:00 PM', 'চেক-ইন: দুপুর ২:০০')}<br />
                    {t('Check-out: 12:00 PM', 'চেক-আউট: দুপুর ১২:০০')}<br />
                    {t('Reception: 24 hours', 'রিসেপশন: ২৪ ঘণ্টা')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Car className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{t('Getting Here', 'যেভাবে আসবেন')}</h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {t('Located on Satmasjid Road in Dhanmondi · Easy access to shopping malls, restaurants & embassies · Free parking on-site · Airport shuttle available.',
                       'ধানমন্ডির সাতমসজিদ রোডে অবস্থিত · শপিং মল, রেস্তোরাঁ ও দূতাবাসে সহজে যাতায়াত · ফ্রি পার্কিং · এয়ারপোর্ট শাটল সুবিধা।')}
                  </p>
                </div>
              </div>
            </div>

            <Button asChild className="mt-8 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground gap-2 transition-colors">
              <a href="https://maps.app.goo.gl/cAMVzm8QaG2raMqb6" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} />
                {t('Open in Google Maps', 'Google Maps-এ দেখুন')}
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
