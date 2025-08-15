'use client';

import { Microscope, FileSearch, Lightbulb, Rocket, TrendingUp, ArrowRight } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: "01",
      icon: Microscope,
      duration: "30 min - GRATIS",
      tagline: "¿Somos el fit perfecto?",
      title: "Diagnóstico Integral",
      description: "Evaluamos tu madurez tecnológica actual y verificamos si podemos ayudarte realmente.",
      includes: [
        "Evaluación de madurez tecnológica",
        "Identificación de quick wins inmediatos",
        "Verificación de fit mutuo",
        "Sin compromiso, sin ventas agresivas"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      number: "02",
      icon: FileSearch,
      duration: "1-2 semanas",
      tagline: "Radiografía completa de tu operación",
      title: "Auditoría de Procesos",
      description: "Mapeo exhaustivo para descubrir oportunidades ocultas que ni imaginas.",
      includes: [
        "Mapeo de flujos actuales",
        "Identificación de oportunidades ocultas",
        "Priorización por impacto/esfuerzo",
        "Informe con hoja de ruta clara"
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      number: "03",
      icon: Lightbulb,
      duration: "1 semana",
      tagline: "Tu plan personalizado de transformación",
      title: "Diseño de Solución",
      description: "Soluciones específicas con ROI claro y timeline realista.",
      includes: [
        "Soluciones a medida para tu negocio",
        "Tecnologías con ROI demostrable",
        "Timeline de implementación",
        "Presupuesto transparente"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      number: "04",
      icon: Rocket,
      duration: "2-8 semanas",
      tagline: "Cambio sin caos",
      title: "Implementación Controlada",
      description: "Despliegue por fases con formación completa y soporte continuo.",
      includes: [
        "Despliegue con pruebas piloto",
        "Formación completa al equipo",
        "Documentación detallada",
        "Soporte durante transición"
      ],
      color: "from-orange-500 to-orange-600"
    },
    {
      number: "05",
      icon: TrendingUp,
      duration: "Continuo",
      tagline: "Mejora continua, resultados crecientes",
      title: "Seguimiento y Escalado",
      description: "Medición de impacto y búsqueda de nuevas oportunidades.",
      includes: [
        "Medición de impacto real",
        "Optimizaciones basadas en datos",
        "Nuevas oportunidades",
        "Empresa preparada para el futuro"
      ],
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="proceso" className="section-padding bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
            Un proceso probado que garantiza resultados
          </h2>
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            De la confusión a la claridad en 5 pasos estratégicos
          </p>
        </div>

        {/* Process Steps - Desktop Timeline */}
        <div className="hidden lg:block mb-16">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-green-500 via-orange-500 to-indigo-500 rounded-full transform -translate-y-1/2"></div>
            
            {/* Steps */}
            <div className="flex justify-between items-center relative">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center w-1/5">
                  {/* Number circle */}
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} text-white flex items-center justify-center text-xl font-bold mb-4 shadow-lg relative z-10`}>
                    {step.number}
                  </div>
                  
                  {/* Content card */}
                  <div className="card w-full h-full min-h-[400px] flex flex-col">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${step.color} text-white inline-flex items-center justify-center w-fit mx-auto mb-4`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    
                    <div className="text-center mb-4">
                      <div className="text-sm font-semibold text-[var(--accent-blue)] mb-1">{step.duration}</div>
                      <div className="text-xs text-[var(--text-secondary)] italic mb-2">"{step.tagline}"</div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">{step.title}</h3>
                    </div>
                    
                    <p className="text-sm text-[var(--text-secondary)] mb-4 flex-grow">
                      {step.description}
                    </p>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-2">Qué incluye:</h4>
                      <ul className="text-xs text-[var(--text-secondary)] space-y-1">
                        {step.includes.map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-green-500 mr-1">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Process Steps - Mobile Vertical */}
        <div className="lg:hidden mb-16">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                {/* Number and line */}
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${step.color} text-white flex items-center justify-center text-lg font-bold shadow-lg`}>
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-1 h-16 bg-gradient-to-b from-gray-300 to-gray-100 mt-4"></div>
                  )}
                </div>
                
                {/* Content */}
                <div className="flex-1 card">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${step.color} text-white inline-flex items-center justify-center w-fit mb-3`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  
                  <div className="mb-3">
                    <div className="text-sm font-semibold text-[var(--accent-blue)] mb-1">{step.duration}</div>
                    <div className="text-xs text-[var(--text-secondary)] italic mb-2">"{step.tagline}"</div>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">{step.title}</h3>
                  </div>
                  
                  <p className="text-sm text-[var(--text-secondary)] mb-4">
                    {step.description}
                  </p>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-2">Qué incluye:</h4>
                    <ul className="text-xs text-[var(--text-secondary)] space-y-1">
                      {step.includes.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-green-500 mr-1">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => scrollToSection('contacto')}
            className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
          >
            <span>Empieza con el Paso 1</span>
            <ArrowRight className="w-5 h-5" />
            <span>Agenda tu Diagnóstico Gratuito</span>
          </button>
        </div>
      </div>
    </section>
  );
}