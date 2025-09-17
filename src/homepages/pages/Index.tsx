import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import TrustLogos from '../components/TrustLogos';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import InteractiveMap from '../components/InteractiveMap';
import Testimonials from '../components/Testimonials';
import SocialProof from '../components/SocialProof';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <SocialProof />
        <Services />
        <TrustLogos />
        <InteractiveMap />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
