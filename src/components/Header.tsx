import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
      isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
    }`}>
      <div className="mx-4 mt-4 rounded-2xl bg-black/20 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/20">
        <nav className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <a href="/" className="text-xl md:text-2xl text-white tracking-[0.3em] uppercase font-light opacity-100 hover:opacity-70 transition-opacity duration-100 ease-in-out no-underline">
                NENTROPY AI
              </a>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a
                href="#about"
                className="text-sm text-gray-300 hover:text-white hover:text-shadow-glow transition-all tracking-wide"
              >
                About
              </a>
              <a
                href="#solutions"
                className="text-sm text-gray-300 hover:text-white hover:text-shadow-glow transition-all tracking-wide"
              >
                Solutions
              </a>
              <a
                href="#features"
                className="text-sm text-gray-300 hover:text-white hover:text-shadow-glow transition-all tracking-wide"
              >
                Features
              </a>
              <a
                href="#contact"
                className="text-sm text-gray-300 hover:text-white hover:text-shadow-glow transition-all tracking-wide"
              >
                Contact
              </a>
              <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105">
                Get Started
              </button>
            </div>

            <button
              className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-white/10 animate-slide-down">
              <div className="flex flex-col gap-4">
                <a
                  href="#about"
                  className="text-sm text-gray-300 hover:text-white transition-colors tracking-wide py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </a>
                <a
                  href="#solutions"
                  className="text-sm text-gray-300 hover:text-white transition-colors tracking-wide py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Solutions
                </a>
                <a
                  href="#features"
                  className="text-sm text-gray-300 hover:text-white transition-colors tracking-wide py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Features
                </a>
                <a
                  href="#contact"
                  className="text-sm text-gray-300 hover:text-white transition-colors tracking-wide py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </a>
                <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all mt-2">
                  Get Started
                </button>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
