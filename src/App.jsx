import { useEffect, useState } from 'react';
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
import Privacy from './components/Privacy';
import TermsConditions from './components/TermsConditions';

function App() {
  const [page, setPage] = useState(() => {
    if (typeof window === 'undefined') return 'home';
    return window.location.hash.replace('#', '').trim() || 'home';
  });

  useEffect(() => {
    const syncPage = () => {
      const hash = window.location.hash.replace('#', '').trim();
      setPage(hash === 'privacy' || hash === 'terms' ? hash : 'home');
    };

    syncPage();
    window.addEventListener('hashchange', syncPage);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [page]);

  if (page === 'privacy') {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="pt-24">
          <Privacy />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    );
  }

  if (page === 'terms') {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="pt-24">
          <TermsConditions />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    );
  }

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
