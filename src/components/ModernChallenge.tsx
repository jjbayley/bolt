import { MessageCircle, CheckCircle } from 'lucide-react';

export default function ModernChallenge() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#0b0d12]">
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8 flex justify-center animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="relative">
            <div className="absolute inset-0 bg-[#00e0ff]/30 blur-3xl rounded-full scale-150" />
            <MessageCircle className="w-12 h-12 text-[#00e0ff] relative animate-float" strokeWidth={1.5} />
          </div>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Real Intelligence, Real Bots
        </h2>

        <p className="text-xl md:text-2xl font-bold text-white mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Chatbots designed to <span className="text-[#00e0ff]">convert</span>, not just respond.
        </p>

        <div className="max-w-2xl mx-auto space-y-6 mb-12">
          <div className="flex items-start gap-4 text-left animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <CheckCircle className="w-6 h-6 text-[#00e0ff] flex-shrink-0 mt-1" strokeWidth={2} />
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Engage in conversations that feel human — not rehearsed.
            </p>
          </div>

          <div className="flex items-start gap-4 text-left animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <CheckCircle className="w-6 h-6 text-[#00e0ff] flex-shrink-0 mt-1" strokeWidth={2} />
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Capture and qualify leads automatically, 24/7.
            </p>
          </div>

          <div className="flex items-start gap-4 text-left animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <CheckCircle className="w-6 h-6 text-[#00e0ff] flex-shrink-0 mt-1" strokeWidth={2} />
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Integrate seamlessly with your existing systems.
            </p>
          </div>
        </div>

        <p className="text-sm md:text-base text-white/70 mb-8 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          Trusted by early adopters to manage thousands of real conversations.
        </p>

        <button className="group relative px-8 py-4 bg-white/10 backdrop-blur-[8px] border border-white/20 rounded-full text-white font-semibold text-lg hover:bg-[#00e0ff]/20 hover:border-[#00e0ff]/50 hover:backdrop-blur-[12px] transition-all duration-300 shadow-lg hover:shadow-[#00e0ff]/20 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <span className="relative z-10 flex items-center gap-2">
            Let's talk bots
            <MessageCircle className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </section>
  );
}
