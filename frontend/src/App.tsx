import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturedCollections from './components/FeaturedCollections';
import ProductGrid from './components/ProductGrid';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedCollections />
        <ProductGrid />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  );
}
