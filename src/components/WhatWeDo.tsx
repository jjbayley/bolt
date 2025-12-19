import { MessageCircle, Zap, TrendingUp } from 'lucide-react';

export default function WhatWeDo() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-[#0f0f1a] via-[#12121f] to-[#0a0a0f]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-20 text-center tracking-tight">
          What We Do
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-xl md:text-2xl text-white leading-relaxed font-light">
                Nentropy AI builds <span className="font-semibold text-cyan-400">advanced chatbots</span> and{' '}
                <span className="font-semibold text-cyan-400">lead generation systems</span> that engage,
                qualify, and convert users automatically.
              </p>

              <p className="text-lg text-gray-400 leading-relaxed">
                Our conversational AI doesn't just respond—it understands context, learns from interactions,
                and guides users toward meaningful outcomes. From answering complex queries to identifying
                high-value prospects, we automate the conversations that matter most to your business.
              </p>
            </div>

            <div className="grid gap-4 pt-4">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Intelligent Conversations</h3>
                  <p className="text-gray-400 text-sm">AI that understands, engages, and converts</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Automated Qualification</h3>
                  <p className="text-gray-400 text-sm">Identify and prioritize high-value prospects</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Lead Generation</h3>
                  <p className="text-gray-400 text-sm">Turn conversations into conversions</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[500px] lg:h-[600px] flex items-center justify-center">
            <div className="absolute inset-0">
              <svg className="w-full h-full" viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="150" r="8" className="fill-cyan-400/60 animate-pulse-slow" />
                <circle cx="300" cy="200" r="6" className="fill-blue-400/50 animate-pulse-slow" style={{ animationDelay: '0.5s' }} />
                <circle cx="200" cy="300" r="10" className="fill-cyan-500/70 animate-pulse-slow" style={{ animationDelay: '1s' }} />
                <circle cx="150" cy="450" r="7" className="fill-blue-500/60 animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
                <circle cx="320" cy="400" r="9" className="fill-cyan-400/50 animate-pulse-slow" style={{ animationDelay: '0.8s' }} />

                <line x1="100" y1="150" x2="200" y2="300" className="stroke-cyan-400/30" strokeWidth="1.5" strokeDasharray="4 4">
                  <animate attributeName="stroke-dashoffset" from="0" to="8" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="300" y1="200" x2="200" y2="300" className="stroke-blue-400/30" strokeWidth="1.5" strokeDasharray="4 4">
                  <animate attributeName="stroke-dashoffset" from="0" to="8" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="200" y1="300" x2="150" y2="450" className="stroke-cyan-400/30" strokeWidth="1.5" strokeDasharray="4 4">
                  <animate attributeName="stroke-dashoffset" from="0" to="8" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="200" y1="300" x2="320" y2="400" className="stroke-blue-400/30" strokeWidth="1.5" strokeDasharray="4 4">
                  <animate attributeName="stroke-dashoffset" from="0" to="8" dur="1s" repeatCount="indefinite" />
                </line>

                <g transform="translate(80, 120)">
                  <rect width="140" height="50" rx="25" className="fill-gray-800/80 stroke-cyan-400/50" strokeWidth="1" />
                  <text x="70" y="30" textAnchor="middle" className="fill-gray-300 text-xs" fontFamily="Inter">Query received</text>
                </g>

                <g transform="translate(250, 170)">
                  <rect width="120" height="50" rx="25" className="fill-gray-800/80 stroke-blue-400/50" strokeWidth="1" />
                  <text x="60" y="30" textAnchor="middle" className="fill-gray-300 text-xs" fontFamily="Inter">Processing...</text>
                </g>

                <g transform="translate(160, 270)">
                  <rect width="150" height="50" rx="25" className="fill-gray-800/80 stroke-cyan-500/60" strokeWidth="1.5" />
                  <text x="75" y="30" textAnchor="middle" className="fill-white text-xs font-semibold" fontFamily="Inter">AI Analysis</text>
                </g>

                <g transform="translate(110, 420)">
                  <rect width="130" height="50" rx="25" className="fill-gray-800/80 stroke-blue-500/50" strokeWidth="1" />
                  <text x="65" y="30" textAnchor="middle" className="fill-gray-300 text-xs" fontFamily="Inter">Lead qualified</text>
                </g>

                <g transform="translate(280, 370)">
                  <rect width="130" height="50" rx="25" className="fill-gray-800/80 stroke-cyan-400/50" strokeWidth="1" />
                  <text x="65" y="30" textAnchor="middle" className="fill-gray-300 text-xs" fontFamily="Inter">Response sent</text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="text-2xl md:text-3xl font-light text-white tracking-wide">
            Turning <span className="font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">conversation</span> into{' '}
            <span className="font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">conversion</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
