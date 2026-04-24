import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Home, User, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { supabase } from '@/integrations/supabase/client';

const roomTypes = [
  { value: 'deluxe-couple', en: 'Deluxe Couple Room', bn: 'ডিলাক্স কাপল রুম' },
  { value: 'premium-twin', en: 'Premium Twin Room', bn: 'প্রিমিয়াম টুইন রুম' },
  { value: 'executive-suite', en: 'Executive Suite', bn: 'এক্সিকিউটিভ স্যুট' },
  { value: 'banquet-event', en: 'Banquet / Event Booking', bn: 'ব্যাঙ্কোয়েট / ইভেন্ট বুকিং' },
];

const steps = [
  { icon: CalendarDays, en: 'Dates', bn: 'তারিখ' },
  { icon: Home, en: 'Room', bn: 'রুম' },
  { icon: User, en: 'Info', bn: 'তথ্য' },
  { icon: CheckCircle, en: 'Confirm', bn: 'নিশ্চিত' },
];

const BookingSection = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState(0);
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [roomType, setRoomType] = useState('deluxe-couple');
  const [guests, setGuests] = useState('2');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const nextStep = () => {
    if (step === 0 && (!checkIn || !checkOut)) {
      alert(t('Please select both check-in and check-out dates', 'অনুগ্রহ করে চেক-ইন ও চেক-আউট তারিখ নির্বাচন করুন'));
      return;
    }
    if (step === 2 && (!name || !phone)) {
      alert(t('Please fill name and phone number', 'অনুগ্রহ করে নাম ও ফোন নম্বর দিন'));
      return;
    }
    setStep(s => Math.min(s + 1, 3));
  };

  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  const handleSubmit = async () => {
    if (!checkIn || !checkOut || !name || !phone) {
      alert(t('Please fill all required fields', 'অনুগ্রহ করে সব প্রয়োজনীয় তথ্য পূরণ করুন'));
      return;
    }
    const room = roomTypes.find(r => r.value === roomType);

    const { error } = await supabase.from('bookings').insert({
      guest_name: name, phone,
      check_in: checkIn.toISOString().split('T')[0],
      check_out: checkOut.toISOString().split('T')[0],
      room_type: room?.en || roomType,
      guests: parseInt(guests) || 1,
      notes: notes || null,
    });

    if (error) {
      console.error('Booking save error:', error);
      alert(t('Booking failed. Please try again.', 'বুকিং ব্যর্থ হয়েছে। আবার চেষ্টা করুন।'));
      return;
    }

    const msg = `🏨 *The Ambassador Hotel Dhanmondi - Booking*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n📅 Check-in: ${checkIn?.toLocaleDateString()}\n📅 Check-out: ${checkOut?.toLocaleDateString()}\n🏠 Room: ${room?.en}\n👥 Guests: ${guests}\n📝 Notes: ${notes || 'N/A'}`;
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/8801721118989?text=${encoded}`, '_blank');
  };

  return (
    <section id="booking" className="py-20 lg:py-28 bg-primary/5">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
            {t('Book Your Stay', 'আপনার থাকার ব্যবস্থা করুন')}
          </h2>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-5" />
          <p className="text-muted-foreground text-lg">
            {t('Reserve your room in just a few steps', 'কয়েকটি ধাপে আপনার রুম বুক করুন')}
          </p>
        </motion.div>

        <div className="flex items-center justify-center gap-2 mb-10 max-w-md mx-auto">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                i <= step ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                <s.icon size={14} />
                <span className="hidden sm:inline">{t(s.en, s.bn)}</span>
              </div>
              {i < 3 && <div className={`w-6 h-0.5 ${i < step ? 'bg-accent' : 'bg-border'}`} />}
            </div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="max-w-2xl mx-auto bg-card rounded-2xl shadow-xl p-6 lg:p-8 border border-border/50">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="dates" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="font-display text-2xl font-semibold mb-6 text-foreground">{t('Select Your Dates', 'আপনার তারিখ নির্বাচন করুন')}</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">{t('Check-in (2:00 PM)', 'চেক-ইন (দুপুর ২:০০)')}</label>
                    <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} disabled={(date) => date < new Date()} className="rounded-xl border border-border" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">{t('Check-out (12:00 PM)', 'চেক-আউট (দুপুর ১২:০০)')}</label>
                    <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} disabled={(date) => date < (checkIn || new Date())} className="rounded-xl border border-border" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="room" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="font-display text-2xl font-semibold mb-6 text-foreground">{t('Select Room', 'রুম নির্বাচন করুন')}</h3>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {roomTypes.map(r => (
                    <button key={r.value} onClick={() => setRoomType(r.value)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        roomType === r.value ? 'border-accent bg-accent/10 text-foreground' : 'border-border hover:border-accent/50 text-muted-foreground'
                      }`}>
                      <span className="text-sm font-medium">{t(r.en, r.bn)}</span>
                    </button>
                  ))}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">{t('Number of Guests', 'অতিথি সংখ্যা')}</label>
                  <Input type="number" min="1" max="20" value={guests} onChange={e => setGuests(e.target.value)} />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="info" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="font-display text-2xl font-semibold mb-6 text-foreground">{t('Your Information', 'আপনার তথ্য')}</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">{t('Full Name', 'পুরো নাম')}</label>
                    <Input value={name} onChange={e => setName(e.target.value)} placeholder={t('Enter your name', 'আপনার নাম লিখুন')} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">{t('Phone Number', 'ফোন নম্বর')}</label>
                    <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+880..." />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">{t('Special Requests', 'বিশেষ অনুরোধ')}</label>
                    <textarea value={notes} onChange={e => setNotes(e.target.value)}
                      className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[80px]"
                      placeholder={t('Any special requests...', 'কোনো বিশেষ অনুরোধ...')} />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="font-display text-2xl font-semibold mb-6 text-foreground">{t('Booking Summary', 'বুকিং সারসংক্ষেপ')}</h3>
                <div className="bg-secondary/50 rounded-xl p-5 space-y-3 mb-6">
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t('Check-in', 'চেক-ইন')}</span><span className="font-medium text-foreground">{checkIn?.toLocaleDateString() || '—'}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t('Check-out', 'চেক-আউট')}</span><span className="font-medium text-foreground">{checkOut?.toLocaleDateString() || '—'}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t('Room', 'রুম')}</span><span className="font-medium text-foreground">{roomTypes.find(r => r.value === roomType)?.[t('en', 'bn') as 'en' | 'bn']}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t('Guests', 'অতিথি')}</span><span className="font-medium text-foreground">{guests}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t('Name', 'নাম')}</span><span className="font-medium text-foreground">{name || '—'}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t('Phone', 'ফোন')}</span><span className="font-medium text-foreground">{phone || '—'}</span></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={prevStep} disabled={step === 0} className="gap-1">
              <ChevronLeft size={16} /> {t('Back', 'পেছনে')}
            </Button>
            {step < 3 ? (
              <Button onClick={nextStep} className="bg-accent text-accent-foreground hover:bg-accent/90 gap-1">
                {t('Next', 'পরবর্তী')} <ChevronRight size={16} />
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                💬 {t('Confirm via WhatsApp', 'WhatsApp-এ নিশ্চিত করুন')}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
