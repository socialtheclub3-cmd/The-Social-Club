import React from 'react';
import ClubDoorHero from '../components/ClubDoorHero';
import TrustIntro from '../components/sections/TrustIntro';
import ClientLogos from '../components/sections/ClientLogos';
import Services from '../components/sections/Services';
import TheSystem from '../components/sections/TheSystem';
import OurWork from '../components/sections/OurWork';
import Process from '../components/sections/Process';
import FoundingClients from '../components/sections/FoundingClients';
import About from '../components/sections/About';
import FreeAudit from '../components/sections/FreeAudit';
import Pricing from '../components/sections/Pricing';
import FAQ from '../components/sections/FAQ';
import FinalCTA from '../components/sections/FinalCTA';
import Contact from '../components/sections/Contact';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  return (
    <main>
      <SEO url="/" />
      <ClubDoorHero />
      <ClientLogos />
      <TrustIntro />
      <Services />
      <TheSystem />
      <OurWork />
      <Process />
      <FoundingClients />
      <About />
      <FreeAudit />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Contact />
    </main>
  );
};

export default Home;
