import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Products from './components/Products';
import HowItsMade from './components/HowItsMade';
import Ingredients from './components/Ingredients';
import Testimonials from './components/Testimonials';
import MacroCalculator from './components/MacroCalculator';
import DeliveryAreas from './components/DeliveryAreas';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import Cart from './components/Cart';
import WhatsAppButton from './components/WhatsAppButton';
import MobileNav from './components/MobileNav';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <>
      {/* Custom cursor (desktop only) */}
      <div id="custom-cursor" />
      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
        <TrustBar />
        <Products />
        <HowItsMade />
        <Ingredients />
        <Testimonials />
        <MacroCalculator />
        <DeliveryAreas />
        <InstagramFeed />
      </main>

      <Footer />

      {/* Overlays & floating */}
      <Cart />
      <WhatsAppButton />
      <MobileNav />
    </>
  );
}
