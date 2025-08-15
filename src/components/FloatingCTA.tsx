'use client';

import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      setIsVisible(scrollPercentage > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`md:hidden fixed bottom-4 left-4 right-4 z-50 transition-all duration-500 ${
      isVisible ? 'transform translate-y-0 opacity-100' : 'transform translate-y-full opacity-0'
    }`}>
      <button
        onClick={() => scrollToSection('contacto')}
        className="w-full bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-2xl flex items-center justify-center space-x-2 hover:scale-105 transition-transform duration-300"
      >
        <span>Auditoría Gratuita</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}