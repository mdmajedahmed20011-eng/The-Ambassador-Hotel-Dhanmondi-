

# Elite Cox's Resort — প্রিমিয়াম ওয়েবসাইট

## রিসোর্টের তথ্য (Google Maps ও Facebook থেকে সংগৃহীত)
- **নাম:** Elite Cox's Resort (এলিট কক্স রিসোর্ট)
- **রেটিং:** ⭐ 3.7 (109 reviews, 3-star Resort Hotel)
- **ঠিকানা:** CXHG+XQ3, Laboni Beach Rd, Cox's Bazar, Bangladesh 4700
- **ফোন:** +880 1819-334070
- **চেক-ইন/আউট:** 12:00 PM / 11:00 AM
- **Facebook:** facebook.com/ResortOfElites
- **সুবিধাসমূহ:** Free Wi-Fi, Free Breakfast, Parking, Restaurant, Airport Shuttle, Child Friendly, Couple Friendly
- **রুম টাইপ:** Couple Room, Couple VIP Room, Double Room, Connecting Room

---

## ডিজাইন থিম
- **প্রাইমারি কালার:** Deep Ocean Blue
- **অ্যাক্সেন্ট কালার:** Golden Sand / Warm Amber
- **স্টাইল:** Glassmorphism navbar, premium shadows, smooth Framer Motion animations
- **রেসপন্সিভ:** Mobile-first design

## ভাষা সাপোর্ট
- বাংলা/ইংরেজি টগল (LanguageContext দিয়ে) — সব টেক্সট দ্বিভাষিক

---

## পেজ সেকশনসমূহ (Single Page Website)

### 1. Glassmorphism Navbar
- রিসোর্ট নাম
- সেকশন নেভিগেশন লিংক (স্মুথ স্ক্রল)
- বাংলা/ইংরেজি ভাষা টগল বাটন
- "Book Now" CTA বাটন
- মোবাইলে হ্যামবার্গার মেনু

### 2. Hero Section
- ফুল-স্ক্রিন ব্যাকগ্রাউন্ড ইমেজ (বিচ/রিসোর্ট)
- Google ⭐ 3.7 রেটিং ব্যাজ
- "Book Now" ও "Explore" CTA বাটন

### 3. Features/Amenities Section
- Free WiFi, Free Breakfast, Parking, Restaurant, Airport Shuttle, Child Friendly, Couple Friendly, Room Service

### 4. Rooms Section
- Couple Room, Couple VIP Room, Double Room, Connecting Room
- ডাটাবেস থেকে ডাইনামিক ডাটা

### 5. Gallery Section
- ডাটাবেস থেকে ডাইনামিক ছবি + ফলব্যাক

### 6. Testimonials/Reviews Section
- Google রেটিং 3.7 ⭐

### 7. Booking Section
- 4-স্টেপ বুকিং ফর্ম → WhatsApp (+880 1819-334070)

### 8. Contact Section
- ফোন, ইমেইল (N/A), ম্যাপ লোকেশন

### 9. Map Section
- Google Maps এম্বেড (Elite Cox's Resort)
- চেক-ইন ১২:০০ PM, চেক-আউট ১১:০০ AM

### 10. Footer
- রিসোর্ট নাম
- কুইক লিংক
- Facebook: facebook.com/ResortOfElites
- যোগাযোগ তথ্য

### 11. WhatsApp Floating Button
- +880 1819-334070

---

## ব্যাকএন্ড (Lovable Cloud)

### Database: `bookings` টেবিল
- guest_name, phone, check_in, check_out, room_type, guests, status, notes, created_at

### Admin Panel
- `/admin/login` — অ্যাডমিন লগইন
- `/admin/dashboard` — বুকিং, রুম, গ্যালারি, রিভিউ ম্যানেজমেন্ট
