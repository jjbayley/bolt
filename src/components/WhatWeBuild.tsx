import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function WhatWeBuild() {
  const services = [
    {
      title: 'AI Chatbots',
      description: 'Turn your website into a 24/7 sales and support channel.',
      features: [
        'Qualify leads in real time',
        'Answer FAQs instantly and accurately',
        'Route conversations to the right team',
        'Book meetings directly into your calendar',
      ],
      footer: 'Seamlessly integrated into your existing stack.',
    },
    {
      title: 'AI Callers',
      description: 'Automated phone conversations that scale without adding headcount.',
      features: [
        'Handle inbound and outbound calls',
        'Follow up leads automatically',
        'Book appointments and confirmations',
        'Capture summaries and structured data',
      ],
      footer: 'Designed to sound natural, reliable, and on-brand.',
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-[#0f0f1a] via-[#0a0a0f] to-[#0b0d12]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/5 via-transparent to-transparent" />

      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-20 animate-fade-in-up">
          <h2 className="text-base md:text-lg tracking-[0.3em] uppercase font-light text-cyan-400 mb-4">
            What we build
          </h2>
          <p className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Conversational AI systems designed to bring order to your operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative border border-gray-800/50 rounded-2xl bg-gradient-to-br from-white/5 via-white/3 to-white/1 backdrop-blur-xl p-8 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-500/0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

              <div className="relative">
                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-200">{feature}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-gray-400 border-t border-gray-800/50 pt-6">
                  {service.footer}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-6 py-3 text-gray-300 hover:text-white transition-colors group"
          >
            <span className="tracking-wide font-light">See how it works</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
