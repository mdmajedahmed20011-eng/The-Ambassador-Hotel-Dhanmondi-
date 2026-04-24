import { lazy, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import WhatsAppButton from '@/components/WhatsAppButton';

const FeaturesSection = lazy(() => import('@/components/FeaturesSection'));
const RoomsSection = lazy(() => import('@/components/RoomsSection'));
const PoolSection = lazy(() => import('@/components/PoolSection'));
const OffersSection = lazy(() => import('@/components/OffersSection'));
const GallerySection = lazy(() => import('@/components/GallerySection'));
const TestimonialsSection = lazy(() => import('@/components/TestimonialsSection'));
const BookingSection = lazy(() => import('@/components/BookingSection'));
const ContactSection = lazy(() => import('@/components/ContactSection'));
const MapSection = lazy(() => import('@/components/MapSection'));
const Footer = lazy(() => import('@/components/Footer'));

const SectionFallback = () => (
  <div className="py-20 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <Suspense fallback={<SectionFallback />}>
        <FeaturesSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <RoomsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <PoolSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <OffersSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <GallerySection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <TestimonialsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <BookingSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ContactSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <MapSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
      <WhatsAppButton />
    </div>
  );
};

export default Index;
