'use client';

import { Mail, MapPin, Linkedin } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Inicio', id: 'hero' },
    { name: 'Servicios', id: 'servicios' },
    { name: 'Sobre mí', id: 'sobre-mi' },
    { name: 'Proceso', id: 'proceso' },
    { name: 'Blog', id: 'blog' }, // Preparado para futuro
    { name: 'Contacto', id: 'contacto' }
  ];

  const services = [
    'Consultoría IA',
    'GoHighLevel',
    'Optimización de Procesos',
    'Sistemas KPI'
  ];

  return (
    <footer className="bg-[var(--text-dark)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 - About Zeta3 */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-4">Zeta3</h3>
              <p className="text-gray-300 leading-relaxed">
                Consultoría boutique especializada en revelar y aprovechar las oportunidades 
                ocultas de automatización e IA en tu negocio.
              </p>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-gray-300">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300">contacto@zeta3.es</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300">Valencia, España</span>
              </div>
              <div className="flex items-center space-x-3">
                <Linkedin className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300">LinkedIn (próximamente)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="text-center text-gray-400">
            <p>
              © 2024 Zeta3 Consultoría. Transformando empresas, una automatización invisible a la vez.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}