import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductShowcase from './components/ProductShowcase';
import Benefits from './components/Benefits';
import Usage from './components/Usage';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

const App = () => {
  // Smooth scroll implementation fix for anchors
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
  }, []);

  return (
    <div className="font-body text-earthy-brown bg-cream min-h-screen selection:bg-saffron selection:text-earthy-brown">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProductShowcase />
        <Benefits />
        <Usage />
        <WhyChoose />
        <Testimonials />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default App;
