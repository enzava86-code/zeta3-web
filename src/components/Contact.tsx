'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MapPin, Clock, Star, Send, CheckCircle, AlertCircle } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Por favor, introduce tu nombre completo'),
  email: z.string().email('El email no parece válido'),
  company: z.string().min(2, '¿Cuál es el nombre de tu empresa?'),
  phone: z.string().optional(),
  message: z.string().min(20, 'Cuéntame un poco más sobre tu reto (mínimo 20 caracteres)').max(500, 'Máximo 500 caracteres')
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Here you would integrate with Resend or your email service
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate success (you'll replace this with actual API call)
      console.log('Form data:', data);
      
      setSubmitStatus('success');
      reset();
      
      // Track analytics event
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'form_submit', {
          event_category: 'engagement',
          event_label: 'contact_form'
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    "Qué procesos están frenando tu crecimiento",
    "Cuánto tiempo y dinero estás perdiendo",
    "Qué quick wins puedes implementar ya",
    "Si somos el fit perfecto para trabajar juntos"
  ];

  return (
    <section id="contacto" className="section-padding bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
            ¿Listo para descubrir lo que no sabías que era posible?
          </h2>
          <h3 className="text-xl md:text-2xl text-[var(--text-secondary)] mb-8">
            30 minutos que pueden cambiar los próximos 30 años de tu negocio
          </h3>
          <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto">
            No te voy a prometer que duplicarás tus ventas mañana. Pero sí que descubrirás 
            oportunidades que están ahí, esperándote, y que ni siquiera sabías que existían.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left side - Benefits and contact info */}
          <div>
            {/* Benefits */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-[var(--text-primary)] mb-6">
                En 30 minutos sabrás exactamente:
              </h4>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--text-secondary)]">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Urgency badges */}
            <div className="space-y-4 mb-8">
              <div className="bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] text-white px-4 py-2 rounded-lg inline-flex items-center space-x-2">
                <Star className="w-4 h-4" />
                <span className="font-medium">Solo 2 espacios disponibles este mes</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] italic">
                Selecciono cuidadosamente con quién trabajo
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-[var(--text-primary)]">
                Contacto alternativo:
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[var(--accent-blue)]" />
                  <span className="text-[var(--text-secondary)]">contacto@zeta3.es</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-[var(--accent-blue)]" />
                  <span className="text-[var(--text-secondary)]">Valencia, España</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-[var(--accent-blue)]" />
                  <span className="text-[var(--text-secondary)]">Trabajo remoto disponible</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div>
            <div className="card">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <input
                    {...register('name')}
                    type="text"
                    placeholder="Tu nombre"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[var(--accent-blue)] focus:border-transparent transition-colors ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.name.message}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="tu@empresa.com"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[var(--accent-blue)] focus:border-transparent transition-colors ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.email.message}</span>
                    </p>
                  )}
                </div>

                {/* Company */}
                <div>
                  <input
                    {...register('company')}
                    type="text"
                    placeholder="Nombre de tu empresa"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[var(--accent-blue)] focus:border-transparent transition-colors ${
                      errors.company ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.company && (
                    <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.company.message}</span>
                    </p>
                  )}
                </div>

                {/* Phone (optional) */}
                <div>
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="+34 600 000 000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--accent-blue)] focus:border-transparent transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder="Cuéntame brevemente qué te gustaría mejorar..."
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[var(--accent-blue)] focus:border-transparent transition-colors resize-none ${
                      errors.message ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.message.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Quiero mi Auditoría Gratuita</span>
                    </>
                  )}
                </button>

                {/* Status messages */}
                {submitStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-green-700">¡Perfecto! Te contactaré en menos de 24h</span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <span className="text-red-700">
                      Algo salió mal. Por favor, envía un email a contacto@zeta3.es
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}