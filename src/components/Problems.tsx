'use client';

import { Clock, TrendingUp, Puzzle } from 'lucide-react';

export default function Problems() {
  const problems = [
    {
      icon: Clock,
      title: "Sabes que algo no fluye, pero no sabes qué",
      description: "Sientes que tu equipo trabaja duro pero los resultados no escalan. Hay cuellos de botella invisibles que frenan tu crecimiento.",
      metric: "15h/semana perdidas",
      color: "text-[var(--accent-blue)]"
    },
    {
      icon: TrendingUp,
      title: "Tu competencia automatiza mientras tú sigues en Excel",
      description: "Ves cómo otros responden en segundos, escalan sin contratar más gente y tienen tiempo para estrategia mientras tú apagas fuegos.",
      metric: "3x más rápidos",
      color: "text-[var(--accent-purple)]"
    },
    {
      icon: Puzzle,
      title: "Quieres aplicar IA pero no tienes procesos definidos",
      description: "Todo el mundo habla de IA, pero sin procesos claros es como poner un motor Ferrari en un coche sin ruedas.",
      metric: "0% aprovechamiento",
      color: "text-orange-500"
    }
  ];

  return (
    <section id="problemas" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
            ¿Te suena familiar?
          </h2>
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-4xl mx-auto">
            El 87% de las PYMEs pierden hasta 15 horas semanales en tareas que podrían automatizarse
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <div key={index} className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 ${problem.color} mb-4`}>
                  <problem.icon className="w-8 h-8" />
                </div>
                <div className={`text-2xl font-bold ${problem.color} mb-2`}>
                  {problem.metric}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4 min-h-[3rem] flex items-center justify-center">
                {problem.title}
              </h3>
              
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Transition text */}
        <div className="text-center">
          <p className="text-xl md:text-2xl text-[var(--text-primary)] font-medium bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] bg-clip-text text-transparent">
            La buena noticia: estos problemas tienen solución. Y no es la que esperas.
          </p>
        </div>
      </div>
    </section>
  );
}