'use client';

import { Search, Cpu, GitBranch, BarChart3, Check, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Search,
      title: "Auditoría de Oportunidades Invisibles",
      description: "No me limito a preguntarte qué quieres automatizar. Analizo tu operación completa para encontrar esos procesos que ni siquiera sabías que podían optimizarse.",
      includes: [
        "Mapeo completo de procesos actuales",
        "Identificación de quick wins (mejoras rápidas)",
        "Hoja de ruta de automatización prioritizada",
        "Cálculo de ROI por cada mejora propuesta"
      ],
      useCases: [
        "Ecommerce: Automatiza el seguimiento de carritos abandonados y recupera el 23% de ventas perdidas",
        "Servicios: Convierte consultas en citas confirmadas sin intervención humana",
        "Creadores: Gestiona leads y nurturing mientras creas contenido"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Cpu,
      title: "Tu Sistema Todo-en-Uno que Escala Contigo",
      description: "GoHighLevel no es solo un CRM. Es el cerebro digital de tu empresa que conecta ventas, marketing y operaciones en un solo lugar.",
      includes: [
        "Configuración completa del ecosistema GHL",
        "Automatizaciones de marketing y ventas",
        "Chatbots inteligentes 24/7",
        "Dashboards en tiempo real",
        "Formación completa a tu equipo"
      ],
      useCases: [
        "Pipeline de ventas que cualifica leads automáticamente",
        "Chatbot que agenda citas y responde FAQs",
        "Campañas de email que se adaptan al comportamiento del cliente"
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: GitBranch,
      title: "Rediseña tu Operación para el Crecimiento",
      description: "Antes de automatizar, hay que optimizar. Elimino cuellos de botella, simplifico flujos y preparo tu empresa para escalar sin fricciones.",
      includes: [
        "Análisis de procesos actuales con metodología lean",
        "Rediseño de flujos de trabajo",
        "Documentación y procedimientos claros",
        "Plan de gestión del cambio",
        "Métricas de mejora continua"
      ],
      useCases: [
        "Reduce el tiempo de onboarding de clientes en un 60%",
        "Elimina duplicidades que cuestan horas semanales",
        "Crea procesos que cualquier empleado puede seguir"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      icon: BarChart3,
      title: "Conoce el Estado de tu Empresa en 5 Minutos",
      description: "Dashboards que te muestran exactamente dónde está tu negocio, hacia dónde va y qué necesita atención inmediata. Sin Excel, sin reportes manuales.",
      includes: [
        "Diseño de KPIs relevantes para tu negocio",
        "Dashboards automatizados y en tiempo real",
        "Alertas proactivas de desviaciones",
        "Cultura de datos en tu equipo",
        "Informes ejecutivos automatizados"
      ],
      useCases: [
        "Dashboard que muestra ventas, costes y margen al instante",
        "Alertas cuando un KPI se desvía del objetivo",
        "Reportes semanales que se generan solos"
      ],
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
    <section id="servicios" className="section-padding bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
            No vendo herramientas. Revelo oportunidades.
          </h2>
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Cada empresa es única. Por eso mis soluciones también lo son.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="card group hover:scale-[1.02] transition-all duration-500">
              {/* Icon and Title */}
              <div className="flex items-start space-x-4 mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${service.color} text-white shadow-lg`}>
                  <service.icon className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* What's included */}
              <div className="mb-6">
                <h4 className="font-semibold text-[var(--text-primary)] mb-3">Lo que incluye:</h4>
                <ul className="space-y-2">
                  {service.includes.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--text-secondary)] text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Use cases */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-[var(--text-primary)] mb-3">Casos de uso específicos:</h4>
                <div className="space-y-2">
                  {service.useCases.map((useCase, idx) => (
                    <div key={idx} className="text-sm text-[var(--text-secondary)] border-l-2 border-gray-300 pl-3">
                      "{useCase}"
                    </div>
                  ))}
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
            <span>¿Cuál es tu mayor reto?</span>
            <ArrowRight className="w-5 h-5" />
            <span>Hablemos 30 minutos</span>
          </button>
        </div>
      </div>
    </section>
  );
}