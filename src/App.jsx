import React from 'react';
import Navbar from './components/Navbar';
import WhatsAppFloat from './components/WhatsAppFloat';
import Hero from './sections/Hero';
import HowItWorks from './sections/HowItWorks';
import Diferenciais from './sections/Diferenciais';
import Sobre from './sections/Sobre';
import Broker from './sections/Broker';
import Depoimentos from './sections/Depoimentos';
import CtaFinal from './sections/CtaFinal';
import Faq from './sections/Faq';
import Footer from './sections/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Diferenciais />
        <Sobre />
        <Broker />
        <Depoimentos />
        <CtaFinal />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
