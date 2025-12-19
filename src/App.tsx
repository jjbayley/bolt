import { useEffect } from 'react';
import { Mail, Linkedin, Twitter } from 'lucide-react';
import Header from './components/Header';
import IntelligentSystem from './components/IntelligentSystem';
import WhatWeBuild from './components/WhatWeBuild';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'spline-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        url: string;
      };
    }
  }
}

function App() {
  useEffect(() => {
    const interval = setInterval(() => {
      const viewer = document.querySelector('spline-viewer');
      if (viewer && viewer.shadowRoot) {
        const logo = viewer.shadowRoot.querySelector('#logo');
        if (logo) {
          logo.remove();
          console.log("Logo removed!");
          clearInterval(interval);
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0f0f1a] to-[#1a1a2e]">
      <Header />
      <div className="relative h-screen w-full overflow-hidden">
        <spline-viewer
          url="https://prod.spline.design/9O-PKEWFM9XXH39Q/scene.splinecode"
          className="w-full h-full"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f]/80 px-4">
          <p className="text-base md:text-lg lg:text-xl text-gray-300 tracking-[0.3em] uppercase font-light text-center">
            where chaos becomes clarity
          </p>
        </div>
      </div>

      <WhatWeBuild />

      <IntelligentSystem />

      <TestimonialsSection />

      <CTASection />

      <footer className="border-t border-gray-800/50 bg-black/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center">
              <img src="/chatgpt_image_dec_16,_2025,_09_04_44_pm.png" alt="Nentropy AI" className="h-10 w-auto" />
            </div>

            <div className="flex gap-8 text-sm text-gray-400">
              <a href="#about" className="hover:text-cyan-400 transition-colors tracking-wide">
                About
              </a>
              <a href="#solutions" className="hover:text-cyan-400 transition-colors tracking-wide">
                Solutions
              </a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors tracking-wide">
                Contact
              </a>
            </div>

            <div className="flex gap-5">
              <a
                href="#email"
                className="w-9 h-9 rounded-full bg-gray-800/50 border border-gray-700 flex items-center justify-center hover:border-cyan-500 hover:bg-gray-800 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 text-gray-400" />
              </a>
              <a
                href="#linkedin"
                className="w-9 h-9 rounded-full bg-gray-800/50 border border-gray-700 flex items-center justify-center hover:border-cyan-500 hover:bg-gray-800 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-gray-400" />
              </a>
              <a
                href="#twitter"
                className="w-9 h-9 rounded-full bg-gray-800/50 border border-gray-700 flex items-center justify-center hover:border-cyan-500 hover:bg-gray-800 transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 text-gray-400" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800/50 text-center text-gray-500 text-xs tracking-wider">
            © 2025 Nentropy AI. Where chaos becomes clarity.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
