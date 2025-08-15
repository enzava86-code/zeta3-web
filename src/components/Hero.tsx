'use client';

import { ArrowRight, Clock, Star } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center bg-gradient-to-br from-[var(--cream)] to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-20 h-20 border border-[var(--accent-blue)] rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 border border-[var(--accent-purple)] rounded-full"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 border border-[var(--accent-blue)] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-6 leading-tight">
            Automatizar lo que ya sabes es lo que hace{' '}
            <span className="gradient-text">todo el mundo</span>
          </h1>

          {/* Subheadline */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[var(--text-secondary)] mb-8 leading-tight">
            Yo te muestro las oportunidades que ni siquiera conoces que existen
          </h2>

          {/* Supporting text */}
          <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-12 leading-relaxed max-w-3xl mx-auto">
            Mientras tu competencia pierde tiempo en tareas repetitivas, tú podrías tener sistemas que trabajan 24/7. 
            No solo optimizo lo obvio - descubro el potencial oculto que transformará tu negocio.
          </p>

          {/* CTA Button */}
          <div className="mb-8">
            <button
              onClick={() => scrollToSection('contacto')}
              className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2 hover:scale-105 transition-transform duration-300"
            >
              <span>Descubre tu Potencial Oculto</span>
              <ArrowRight className="w-5 h-5" />
              <span>Auditoría Gratuita</span>
            </button>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center space-x-4 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
            <div className="flex items-center space-x-2 text-[var(--text-secondary)]">
              <Clock className="w-4 h-4 text-[var(--accent-blue)]" />
              <span className="text-sm font-medium">Solo 3 empresas nuevas al mes</span>
            </div>
            <div className="w-1 h-1 bg-[var(--text-secondary)] rounded-full"></div>
            <div className="flex items-center space-x-2 text-[var(--text-secondary)]">
              <Star className="w-4 h-4 text-[var(--accent-purple)]" />
              <span className="text-sm font-medium">30 minutos que pueden cambiarlo todo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[var(--text-secondary)] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[var(--text-secondary)] rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}