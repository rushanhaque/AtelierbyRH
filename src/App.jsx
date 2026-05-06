import React, { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Team from './components/Team';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Lazy-load below-the-fold sections to reduce initial bundle
const About = lazy(() => import('./components/About'));

function App() {
  return (
    <div className="app-container">
      <Navbar />
      
      <main>
        {/* Hero is the LCP element — must NOT be lazy */}
        <Hero />

        <Suspense fallback={<div style={{ minHeight: '100vh', background: '#FAF9F6' }} />}>
          <About />
        </Suspense>

        <Services />
        <Portfolio />
        <Team />
        <Testimonials />
        <Process />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
