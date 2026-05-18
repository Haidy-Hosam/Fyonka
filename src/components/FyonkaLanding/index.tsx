import React from 'react';
import Navbar from '../Navbar';
import Hero from '../Hero';
import AboutSection from '../AboutSection';
import ProductsSection from '../ProductsSection';
import WhyChooseUs from '../WhyChooseUs';
import Testimonials from '../Testimonials';
import InstagramSection from '../InstagramSection';
import ContactSection from '../ContactSection';
import Footer from '../Footer';
function FyonkaLanding() {
  return (
    <div className="w-full bg-background text-foreground">
      <Navbar />
      <Hero />
      <AboutSection />
      <ProductsSection />
      <WhyChooseUs />
      <Testimonials />
      <InstagramSection />
      <ContactSection />
      <Footer />
    </div>);

}
export default FyonkaLanding;