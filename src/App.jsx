import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Features from './components/Features'
import BuiltFor from './components/BuiltFor'
import Platform from './components/Platform'
import Stats from './components/Stats'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Pages
import AboutUs from './components/AboutUs'
import AISandbox from './components/AISandbox'

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    // Trigger load animations after mount
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#about') {
        setCurrentView('about');
        window.scrollTo(0, 0);
      } else if (hash === '#ai-sandbox') {
        setCurrentView('ai-sandbox');
        window.scrollTo(0, 0);
      } else {
        setCurrentView('home');
        if (hash === '#home' || !hash) {
          window.scrollTo(0, 0);
        } else {
          // If we transitioned from another view, wait for home sections to render
          setTimeout(() => {
            const el = document.querySelector(hash);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // initial page check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className={`app ${isLoaded ? 'app-loaded' : ''}`} id="home">
      {/* Floating particles background effect */}
      <div className="particles-container" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 20}s`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              opacity: 0.15 + Math.random() * 0.15,
            }}
          />
        ))}
      </div>

      <Navbar />
      <main>
        {currentView === 'home' && (
          <>
            <Hero />
            <TrustedBy />
            <Features />
            <BuiltFor />
            <Platform />
            <Stats />
            <Pricing />
            <FAQ />
            <CTA />
            <Contact />
          </>
        )}

        {currentView === 'about' && <AboutUs />}

        {currentView === 'ai-sandbox' && <AISandbox />}
      </main>
      <Footer />

      {/* Back to top button */}
      <BackToTop />
    </div>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className={`back-to-top ${visible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      id="back-to-top"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
  );
}

export default App
