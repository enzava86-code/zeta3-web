'use client';

import { CheckCircle, ArrowRight, Building2, Calculator, Database, BarChart4, Users, Award } from 'lucide-react';

export default function About() {
  const credentials = [
    {
      icon: Building2,
      title: "4 años",
      subtitle: "Director de Organización & IT en empresa de 40M€"
    },
    {
      icon: Calculator,
      title: "Controller Financiero",
      subtitle: "Experiencia real en gestión y análisis financiero"
    },
    {
      icon: Database,
      title: "ERP completo implementado",
      subtitle: "Finanzas, producción, estudios, contabilidad, RRHH"
    },
    {
      icon: BarChart4,
      title: "Dashboards Power BI",
      subtitle: "Estado de la empresa en 5 minutos: pagos, producción, ventas"
    },
    {
      icon: BarChart4,
      title: "Modelos predictivos",
      subtitle: "Previsión de costes vs realidad para decisiones estratégicas"
    },
    {
      icon: Award,
      title: "Experto certificado",
      subtitle: "GoHighLevel, metodologías ágiles y gestión del cambio"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sobre-mi" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div>
            {/* Header */}
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
                No soy otro consultor que vende humo
              </h2>
              <h3 className="text-xl md:text-2xl text-[var(--text-secondary)] font-semibold mb-6">
                Soy Enric, y durante 4 años he dirigido la transformación digital antes de ayudar a transformar empresas
              </h3>
            </div>

            {/* Main text */}
            <div className="mb-8">
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
                He estado en tu lugar. Como Director de Organización & IT en una empresa de 40M€ de facturación, 
                y antes como Controller Financiero, he vivido la transformación desde dentro. Tomé decisiones estratégicas, 
                implementé ERPs completos, y vi de primera mano cómo la tecnología bien aplicada puede transformar una empresa.
              </p>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                No te vendo teoría - te comparto lo que funcionó cuando el presupuesto era mi responsabilidad 
                y los resultados llevaban mi nombre.
              </p>
            </div>

            {/* Philosophy quote */}
            <div className="bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] p-6 rounded-xl text-white mb-8">
              <blockquote className="text-lg italic">
                "Mi obsesión: encontrar esas oportunidades que están ahí pero que nadie ve. 
                Porque la verdadera ventaja competitiva no está en hacer lo mismo que todos, más rápido. 
                Está en hacer lo que nadie más está haciendo."
              </blockquote>
            </div>

            {/* CTA */}
            <button
              onClick={() => scrollToSection('contacto')}
              className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
            >
              <span>¿Quieres saber qué oportunidades estás perdiendo?</span>
              <ArrowRight className="w-5 h-5" />
              <span>Descúbrelas en 30 minutos</span>
            </button>
          </div>

          {/* Right side - Credentials and photo */}
          <div>
            {/* Photo placeholder */}
            <div className="mb-8">
              <div className="w-64 h-64 mx-auto bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] rounded-2xl flex items-center justify-center shadow-2xl">
                <div className="text-white text-center">
                  <Users className="w-16 h-16 mx-auto mb-4" />
                  <p className="text-lg font-semibold">Foto de Enric</p>
                  <p className="text-sm opacity-80">(Próximamente)</p>
                </div>
              </div>
            </div>

            {/* Credentials grid */}
            <div className="grid grid-cols-1 gap-4">
              {credentials.map((credential, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                  <div className="flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)] mb-1">
                      {credential.title}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {credential.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}