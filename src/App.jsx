import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TrustStrip } from '@/components/TrustStrip';
import { Features } from '@/components/Features';
import { Workflow } from '@/components/Workflow';
import { Modules } from '@/components/Modules';
import { MobileApp } from '@/components/MobileApp';
import { Integrations } from '@/components/Integrations';
import { Pricing } from '@/components/Pricing';
import { Benefits } from '@/components/Benefits';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingActions } from '@/components/FloatingActions';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Features />
        <Workflow />
        <Modules />
        <MobileApp />
        <Integrations />
        <Pricing />
        <Benefits />
        <CTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
