'use client';

import { Star, ArrowRight, Users } from 'lucide-react';

export default function Testimonials() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Estructura preparada para futuros testimonials
  const futureTestimonials = [
    {
      id: 1,
      placeholder: true
    },
    {
      id: 2,
      placeholder: true
    },
    {
      id: 3,
      placeholder: true
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
            Resultados que hablan por sí solos
          </h2>
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-4xl mx-auto">
            Esto es lo que dicen las empresas que ya descubrieron sus oportunidades ocultas
          </p>
        </div>

        {/* Current placeholder content */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="card bg-gradient-to-br from-white to-gray-50 border-2 border-dashed border-gray-300">
            <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] rounded-full mx-auto mb-6">
              <Users className="w-10 h-10 text-white" />
            </div>
            
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
              Próximamente: casos de éxito de nuestros primeros clientes
            </h3>
            
            <p className="text-lg text-[var(--text-secondary)] mb-6">
              Estamos documentando los resultados de nuestros proyectos actuales para mostrarte 
              el impacto real que generamos en empresas como la tuya.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 text-[var(--text-secondary)]">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="font-medium">Resultados medibles</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="font-medium">ROI demostrable</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="font-medium">Transformación real</span>
              </div>
            </div>
            
            <div className="mt-8">
              <button
                onClick={() => scrollToSection('contacto')}
                className="btn-secondary inline-flex items-center space-x-2"
              >
                <span>Sé de los primeros en aparecer aquí</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Structure prepared for future testimonials */}
        <div className="hidden">
          <div className="grid md:grid-cols-3 gap-8">
            {futureTestimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="card bg-white">
                {/* Rating stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                
                {/* Quote placeholder */}
                <blockquote className="text-[var(--text-secondary)] mb-6 italic">
                  "Testimonial content will go here..."
                </blockquote>
                
                {/* Author info placeholder */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">Nombre</div>
                    <div className="text-sm text-[var(--text-secondary)]">Cargo, Empresa</div>
                  </div>
                </div>
                
                {/* Metric placeholder */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--accent-blue)]">+XX%</div>
                    <div className="text-sm text-[var(--text-secondary)]">Mejora obtenida</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social proof elements for when we have testimonials */}
        <div className="hidden mt-16 text-center">
          <p className="text-[var(--text-secondary)] mb-8">
            Únete a las empresas que ya están transformando su futuro
          </p>
          
          {/* Placeholder for company logos */}
          <div className="flex justify-center items-center space-x-8 opacity-60">
            {[1, 2, 3, 4, 5].map((logo) => (
              <div key={logo} className="w-24 h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}