
-- Clear existing rooms and insert new ones for Elite Cox's Resort
DELETE FROM public.rooms;

INSERT INTO public.rooms (name_en, name_bn, description_en, description_bn, price, price_max, type_en, type_bn, capacity, beds, features, features_bn, sort_order, is_active, rating, review_count) VALUES
('Couple Room', 'কাপল রুম', 'Cozy room perfect for couples with modern amenities and comfortable bedding near Laboni Beach.', 'লাবণী বিচের কাছে আধুনিক সুবিধা ও আরামদায়ক বিছানাসহ কাপলদের জন্য আদর্শ রুম।', 3000, 3500, 'Standard', 'স্ট্যান্ডার্ড', 2, 1, ARRAY['Free WiFi', 'TV', 'Fan', 'Locker', 'Telephone'], ARRAY['ফ্রি ওয়াই-ফাই', 'টিভি', 'ফ্যান', 'লকার', 'টেলিফোন'], 1, true, 3.7, 109),
('Couple VIP Room', 'কাপল ভিআইপি রুম', 'Premium VIP room for couples with enhanced amenities, spacious interiors and special services.', 'উন্নত সুবিধা, প্রশস্ত অভ্যন্তর এবং বিশেষ সেবাসহ কাপলদের জন্য প্রিমিয়াম ভিআইপি রুম।', 3500, 4000, 'VIP', 'ভিআইপি', 2, 1, ARRAY['Free WiFi', 'TV', 'AC', 'Locker', 'Telephone', 'Room Service'], ARRAY['ফ্রি ওয়াই-ফাই', 'টিভি', 'এসি', 'লকার', 'টেলিফোন', 'রুম সার্ভিস'], 2, true, 3.7, 109),
('Double Room', 'ডাবল রুম', 'Spacious double room with king bed and comfortable furnishings, ideal for families or groups.', 'কিং বেড এবং আরামদায়ক আসবাবপত্রসহ প্রশস্ত ডাবল রুম, পরিবার বা গ্রুপের জন্য আদর্শ।', 3500, 4000, 'Double', 'ডাবল', 4, 2, ARRAY['Free WiFi', 'TV', 'Fan', 'Locker', 'Telephone', 'Attached Bath'], ARRAY['ফ্রি ওয়াই-ফাই', 'টিভি', 'ফ্যান', 'লকার', 'টেলিফোন', 'সংযুক্ত বাথ'], 3, true, 3.7, 109),
('Connecting Room', 'কানেক্টিং রুম', 'Large connecting rooms perfect for families or groups needing extra space and privacy.', 'পরিবার বা গ্রুপের জন্য অতিরিক্ত জায়গা ও গোপনীয়তাসহ বড় কানেক্টিং রুম।', 5500, 6000, 'Family', 'ফ্যামিলি', 6, 3, ARRAY['Free WiFi', 'TV', 'Fan', 'Locker', 'Telephone', 'Attached Bath', 'Extra Space'], ARRAY['ফ্রি ওয়াই-ফাই', 'টিভি', 'ফ্যান', 'লকার', 'টেলিফোন', 'সংযুক্ত বাথ', 'অতিরিক্ত জায়গা'], 4, true, 3.7, 109);

-- Update site_content hero_banner key if exists
UPDATE public.site_content SET value_en = 'Elite Cox''s Resort', value_bn = 'এলিট কক্স রিসোর্ট' WHERE key = 'hero_banner';
