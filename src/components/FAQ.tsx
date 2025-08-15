'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "¿Cuánto tiempo tarda en verse el ROI?",
      answer: "La mayoría de mis clientes ven mejoras tangibles en 30-60 días. Los quick wins se implementan en las primeras 2 semanas. El ROI completo típicamente se alcanza en 3-4 meses."
    },
    {
      question: "¿Necesito conocimientos técnicos?",
      answer: "En absoluto. Mi trabajo es hacer la tecnología invisible para ti. Formo a tu equipo y documento todo para que cualquiera pueda usarlo."
    },
    {
      question: "¿Qué pasa si ya tenemos sistemas implementados?",
      answer: "Perfecto. No reinvento la rueda. Integro y optimizo lo que ya tienes, añadiendo solo lo que realmente necesitas."
    },
    {
      question: "¿Por qué solo 3 clientes nuevos al mes?",
      answer: "Calidad sobre cantidad. Cada proyecto recibe mi atención completa. Prefiero transformar 3 empresas profundamente que hacer 20 trabajos superficiales."
    },
    {
      question: "¿Cuánto cuesta trabajar contigo?",
      answer: "Depende del alcance, pero mis proyectos típicos van de 3.000€ a 15.000€. La auditoría gratuita te dará un presupuesto exacto sin compromiso."
    },
    {
      question: "¿Y si no funciona?",
      answer: "Si en 90 días no ves resultados medibles, trabajo gratis hasta que los veas. Así de seguro estoy de mi proceso."
    },
    {
      question: "¿Qué diferencia hay con otras consultoras?",
      answer: "Experiencia real dirigiendo empresas, no solo asesorándolas. Enfoque en procesos antes que tecnología. Y sobre todo: encuentro oportunidades que otros ni siquiera buscan."
    },
    {
      question: "¿Trabajas con empresas fuera de Valencia?",
      answer: "Por supuesto. El 70% de mi trabajo es remoto. La transformación digital no entiende de fronteras."
    }
  ];

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
            Respuestas directas a tus dudas
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors duration-200 flex items-center justify-between"
              >
                <h3 className="text-lg font-semibold text-[var(--text-primary)] pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openItems.includes(index) ? (
                    <Minus className="w-5 h-5 text-[var(--accent-blue)]" />
                  ) : (
                    <Plus className="w-5 h-5 text-[var(--accent-blue)]" />
                  )}
                </div>
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${
                openItems.includes(index) 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              } overflow-hidden`}>
                <div className="px-6 pb-4 bg-gray-50">
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <p className="text-[var(--text-secondary)] italic">
            ¿No encuentras la respuesta a tu pregunta? 
            <span className="text-[var(--accent-blue)] font-medium cursor-pointer hover:underline ml-1"
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}>
              Contáctame directamente
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}