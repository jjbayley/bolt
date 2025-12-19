import { Building2, Home, Zap } from 'lucide-react';

const testimonials = [
  {
    quote: "Our website went from static to alive.",
    icon: Building2,
    category: "Boutique Hotel Chain",
    description: "After integrating Nentropy AI, booking enquiries increased by 52% in the first month. Guests received instant answers to FAQs, and staff saved hours of admin time weekly.",
    metric: "52% increase in enquiries"
  },
  {
    quote: "Leads we never knew we were missing.",
    icon: Home,
    category: "Independent Estate Agency",
    description: "By handling out-of-hours chats, Nentropy AI captured 34% more qualified leads overnight. Prospects now get property details instantly — no missed opportunities.",
    metric: "34% more qualified leads"
  },
  {
    quote: "A silent team member that never sleeps.",
    icon: Zap,
    category: "SaaS Platform",
    description: "24/7 presence and context-aware responses cut response time by 68% while maintaining human-like tone and relevance.",
    metric: "68% faster response time"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-[#0f0f1a] via-[#0a0a0f] to-[#0b0d12]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/5 via-transparent to-transparent" />

      <div className="absolute top-20 right-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
            Proven to engage. Trusted to convert.
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto">
            Real results from early adopters using Nentropy AI.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((testimonial, index) => {
            const IconComponent = testimonial.icon;
            return (
              <div
                key={index}
                className="group relative animate-fade-in-up"
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

                <div className="relative h-full bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 transition-all duration-300 group-hover:border-cyan-500/30 group-hover:shadow-lg group-hover:shadow-cyan-500/20 group-hover:-translate-y-1">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <p className="text-lg md:text-xl text-white font-light leading-relaxed italic mb-6">
                        "{testimonial.quote}"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg">
                      <IconComponent className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-medium">{testimonial.category}</p>
                    </div>
                  </div>

                  <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-6 font-light">
                    {testimonial.description}
                  </p>

                  <div className="pt-6 border-t border-white/5">
                    <p className="text-sm font-semibold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      {testimonial.metric}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
