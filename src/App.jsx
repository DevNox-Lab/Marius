import AccessibilityConvenienceSection from './components/AccessibilityConvenienceSection';
import DirectDeliverySection from './components/DirectDeliverySection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import LocationSection from './components/LocationSection';
import MenuSection from './components/MenuSection';
import MobileCtaBar from './components/MobileCtaBar';
import OffersPromoSection from './components/OffersPromoSection';
import PaidAdsConversionSection from './components/PaidAdsConversionSection';
import ReservationSection from './components/ReservationSection';
import ReviewsSection from './components/ReviewsSection';
import RooftopDiningSection from './components/RooftopDiningSection';
import SocialProofSection from './components/SocialProofSection';
import TrustStats from './components/TrustStats';

export default function App() {
  return (
    <div className="min-h-screen bg-marius-white text-marius-charcoal">
      <Header />

      <main className="pb-[calc(env(safe-area-inset-bottom)+5rem)] lg:pb-0">
        <Hero />
        <TrustStats />
        <PaidAdsConversionSection />
        <DirectDeliverySection />
        <MenuSection />
        <ReservationSection />
        <OffersPromoSection />
        <RooftopDiningSection />
        <SocialProofSection />
        <ReviewsSection />
        <AccessibilityConvenienceSection />
        <LocationSection />
        <FinalCTA />
      </main>

      <Footer />
      <MobileCtaBar />
    </div>
  );
}
