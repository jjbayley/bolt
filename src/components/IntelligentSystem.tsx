import FeaturesAccordion from './FeaturesAccordion';

export default function IntelligentSystem() {
  return (
    <section id="how-it-works" className="relative py-32 overflow-hidden bg-gradient-to-b from-[#0a0a0f] via-[#0b0d12] to-[#0f0f1a]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/5 via-transparent to-transparent" />

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-24">
          <div className="space-y-6 animate-fade-in-up">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
              Intelligent{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                chatbots
              </span>
              . Real{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                conversations
              </span>
              .
            </h2>
          </div>

          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light animate-fade-in-up mt-8" style={{ animationDelay: '0.2s' }}>
            Nentropy AI blends automation with empathy — transforming your website into a{' '}
            <span className="text-white font-normal">living, talking experience</span> that engages, learns, and converts in real time.
          </p>
        </div>

        <FeaturesAccordion />
      </div>
    </section>
  );
}
