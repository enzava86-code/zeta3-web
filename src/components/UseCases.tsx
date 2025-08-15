'use client';

import { ShoppingCart, Video, Users, Store, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function UseCases() {
  const [activeTab, setActiveTab] = useState(0);

  const useCases = [
    {
      icon: ShoppingCart,
      title: "Para Ecommerce",
      tagline: "Convierte abandonos en ventas",
      solutions: [
        "Recuperación automática de carritos abandonados",
        "Segmentación inteligente de clientes",
        "Upsells y cross-sells automatizados",
        "Gestión de inventario predictiva"
      ],
      result: "+23% en recuperación de ventas",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Video,
      title: "Para Creadores de Contenido",
      tagline: "Más tiempo creando, menos gestionando",
      solutions: [
        "Nurturing automático de leads",
        "Gestión de colaboraciones sin emails infinitos",
        "Monetización automatizada de contenido",
        "Analytics que importan en un dashboard"
      ],
      result: "10h/semana liberadas para crear",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Users,
      title: "Para Empresas de Servicios",
      tagline: "De consulta a cliente sin fricción",
      solutions: [
        "Booking automático con confirmaciones",
        "Onboarding de clientes sin intervención",
        "Facturación y seguimiento automatizado",
        "Gestión de proyectos integrada"
      ],
      result: "60% menos tiempo en admin",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Store,
      title: "Para Retail/Tiendas Físicas",
      tagline: "Online y offline perfectamente sincronizados",
      solutions: [
        "Inventario unificado en tiempo real",
        "Atención al cliente 24/7 con IA",
        "Programas de fidelización automatizados",
        "Análisis predictivo de demanda"
      ],
      result: "30% mejora en rotación de inventario",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="casos-uso" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
            Soluciones reales para negocios como el tuyo
          </h2>
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            No importa tu sector. Las oportunidades están esperando.
          </p>
        </div>

        {/* Tabs - Desktop */}
        <div className="hidden md:block mb-8">
          <div className="flex justify-center space-x-4">
            {useCases.map((useCase, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === index
                    ? `bg-gradient-to-r ${useCase.color} text-white shadow-lg`
                    : 'bg-gray-100 text-[var(--text-secondary)] hover:bg-gray-200'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <useCase.icon className="w-5 h-5" />
                  <span>{useCase.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Tab Content - Desktop */}
        <div className="hidden md:block mb-16">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className={`transition-all duration-500 ${
                activeTab === index ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4 absolute'
              }`}
              style={{ display: activeTab === index ? 'block' : 'none' }}
            >
              <div className="card max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${useCase.color} text-white mb-4`}>
                    <useCase.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                    {useCase.title}
                  </h3>
                  <p className="text-lg text-[var(--text-secondary)] italic">
                    "{useCase.tagline}"
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
                      Soluciones:
                    </h4>
                    <ul className="space-y-3">
                      {useCase.solutions.map((solution, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-[var(--text-secondary)]">{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-center">
                    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-8">
                      <h4 className="text-sm font-semibold text-[var(--text-secondary)] mb-2">
                        Resultado típico:
                      </h4>
                      <div className={`text-3xl font-bold bg-gradient-to-r ${useCase.color} bg-clip-text text-transparent`}>
                        {useCase.result}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All Cases - Mobile */}
        <div className="md:hidden space-y-8 mb-16">
          {useCases.map((useCase, index) => (
            <div key={index} className="card">
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${useCase.color} text-white mb-3`}>
                  <useCase.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">
                  {useCase.title}
                </h3>
                <p className="text-[var(--text-secondary)] italic">
                  "{useCase.tagline}"
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-[var(--text-primary)] mb-3">
                  Soluciones:
                </h4>
                <ul className="space-y-2">
                  {useCase.solutions.map((solution, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-[var(--text-secondary)] text-sm">{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4">
                  <div className="text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Resultado típico:
                  </div>
                  <div className={`text-xl font-bold bg-gradient-to-r ${useCase.color} bg-clip-text text-transparent`}>
                    {useCase.result}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => scrollToSection('contacto')}
            className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
          >
            <span>¿No ves tu sector? Tengo soluciones para ti</span>
            <ArrowRight className="w-5 h-5" />
            <span>Hablemos</span>
          </button>
        </div>

        {/* Space for future client logos */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-xl p-8">
            <h4 className="text-lg font-semibold text-[var(--text-secondary)] mb-4">
              Empresas que ya confían en nosotros
            </h4>
            <p className="text-[var(--text-secondary)] italic">
              Próximamente: logos de nuestros primeros clientes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}