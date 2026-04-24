import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, CalendarIcon, Users, MapPin, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import heroBg from '@/assets/hero-hotel.jpg';

const HeroSection = () => {
  const { t } = useLanguage();
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState('2');

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="The Ambassador Hotel exterior, Dhanmondi Dhaka"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-hero" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center pt-20 pb-52 sm:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass-dark"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < 4 ? 'fill-gold text-gold' : 'fill-gold/30 text-gold/50'} />
                ))}
              </div>
              <span className="text-white text-xs sm:text-sm font-medium">3.8 — 143 Google Reviews</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass-dark text-white text-xs sm:text-sm"
            >
              <MapPin size={14} className="text-accent" />
              {t('Dhanmondi, Dhaka', 'ধানমন্ডি, ঢাকা')}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass-dark text-white text-xs sm:text-sm"
            >
              <Sparkles size={14} className="text-accent" />
              {t('Luxury & Comfort', 'বিলাসিতা ও আরাম')}
            </motion.div>
          </div>

          <p className="text-accent text-xs sm:text-sm font-semibold tracking-[0.4em] uppercase mb-3">
            {t('Enjoy Your Luxurious Life', 'বিলাসবহুল জীবন উপভোগ করুন')}
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-semibold text-white mb-3 sm:mb-4 leading-[1.0] drop-shadow-2xl">
            {t('The Ambassador Hotel', 'দি অ্যাম্বাসেডর হোটেল')}
          </h1>
          <p className="text-base sm:text-xl md:text-2xl text-white/95 mb-3 sm:mb-4 font-body italic">
            {t(
              'Elegant rooms, fine dining, and warm hospitality in Dhanmondi',
              'ধানমন্ডিতে মার্জিত রুম, ফাইন ডাইনিং এবং আন্তরিক আতিথেয়তা'
            )}
          </p>
          <p className="text-xs sm:text-base text-white/75 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
            {t(
              'A modern day luxury business hotel located on Satmasjid Road. Experience premium comfort, modern amenities, fine dining at Dhanmondi Convention Hall, and warm Bangladeshi hospitality.',
              'সাতমসজিদ রোডে অবস্থিত একটি আধুনিক বিলাসবহুল বিজনেস হোটেল। প্রিমিয়াম আরাম, আধুনিক সুযোগ-সুবিধা, ধানমন্ডি কনভেনশন হলে ফাইন ডাইনিং এবং আন্তরিক বাঙালি আতিথেয়তার অভিজ্ঞতা নিন।'
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => scrollTo('booking')}
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-base sm:text-lg px-8 py-6 shadow-glow font-semibold"
            >
              {t('Book Your Stay', 'এখনই বুক করুন')}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo('rooms')}
              className="border-2 border-accent text-white bg-white/10 backdrop-blur-sm hover:bg-accent hover:text-accent-foreground text-base sm:text-lg px-8 py-6 font-semibold shadow-lg"
            >
              {t('Explore Rooms', 'রুম দেখুন')}
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute bottom-0 left-0 right-0 z-20"
      >
        <div className="container mx-auto px-3 sm:px-4 pb-3 sm:pb-6">
          <div className="max-w-4xl mx-auto glass-dark rounded-xl sm:rounded-2xl p-2.5 sm:p-4 lg:p-5 border-accent/30">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2 sm:gap-3 lg:gap-4">
              <div className="flex gap-2 sm:contents">
                <div className="flex-1 sm:flex-initial sm:w-auto">
                  <label className="text-white/70 text-[10px] sm:text-xs font-medium mb-1 block">{t('Check-in', 'চেক-ইন')}</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-full justify-start text-left bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white text-xs sm:text-sm h-8 sm:h-10", !checkIn && "text-white/50")}>
                        <CalendarIcon className="mr-1 h-3 w-3 sm:mr-2 sm:h-4 sm:w-4 shrink-0" />
                        <span className="truncate">{checkIn ? format(checkIn, 'MM/dd/yy') : 'mm/dd/yyyy'}</span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} disabled={(date) => date < new Date()} initialFocus className={cn("p-3 pointer-events-auto")} />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="flex-1 sm:flex-initial sm:w-auto">
                  <label className="text-white/70 text-[10px] sm:text-xs font-medium mb-1 block">{t('Check-out', 'চেক-আউট')}</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-full justify-start text-left bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white text-xs sm:text-sm h-8 sm:h-10", !checkOut && "text-white/50")}>
                        <CalendarIcon className="mr-1 h-3 w-3 sm:mr-2 sm:h-4 sm:w-4 shrink-0" />
                        <span className="truncate">{checkOut ? format(checkOut, 'MM/dd/yy') : 'mm/dd/yyyy'}</span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} disabled={(date) => date < (checkIn || new Date())} initialFocus className={cn("p-3 pointer-events-auto")} />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div className="flex gap-2 sm:contents">
                <div className="flex-1 sm:flex-initial sm:w-auto">
                  <label className="text-white/70 text-[10px] sm:text-xs font-medium mb-1 hidden sm:block">{t('Guests', 'অতিথি')}</label>
                  <Select value={guests} onValueChange={setGuests}>
                    <SelectTrigger className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20 [&>svg]:text-white text-xs sm:text-sm h-8 sm:h-10">
                      <Users className="mr-1 h-3 w-3 sm:mr-2 sm:h-4 sm:w-4 shrink-0" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1,2,3,4,5,6].map(n => (
                        <SelectItem key={n} value={String(n)}>{n} {t('Guests', 'অতিথি')}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={() => scrollTo('booking')}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-3 sm:px-6 h-8 sm:h-10 shadow-lg whitespace-nowrap text-xs sm:text-sm self-end"
                >
                  {t('Check Availability', 'চেক করুন')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
