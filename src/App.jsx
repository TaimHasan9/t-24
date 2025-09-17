import { useEffect } from 'react';
import AOS from 'aos';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SpecialEdition from './components/SpecialEdition';
import Categories from './components/Categories';
import PromotionalOffer from './components/PromotionalOffer';
import SuperSale from './components/SuperSale';
import BestSelling from './components/BestSelling';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <div className="bg-gray-50">
      <Navbar />
      <Hero />
      <SpecialEdition />
      <Categories />
      <PromotionalOffer />
      <SuperSale />
      <BestSelling />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;