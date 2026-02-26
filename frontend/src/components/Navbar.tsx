import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      {/* Rainbow top bar */}
      <div className="h-1.5 gradient-rainbow w-full" />

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-coral shadow-brand">
              <img
                src="/assets/generated/early-birds-logo.dim_300x300.png"
                alt="Early Birds Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-display text-2xl text-brand-dark tracking-wide group-hover:text-brand-coral transition-colors leading-none">
                Early Birds
              </span>
              <span className="font-body text-xs text-brand-coral font-bold leading-none">
                Kids Fashion · Ages 3–14
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 rounded-full font-body text-brand-dark hover:bg-brand-yellow hover:text-brand-dark transition-all duration-200 text-sm font-bold"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('#collections')}
              className="hidden sm:flex items-center gap-2 bg-brand-coral text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-brand-orange transition-colors shadow-brand"
            >
              <ShoppingBag size={16} />
              Shop Kids
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-full bg-brand-yellow text-brand-dark hover:bg-brand-orange hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-brand-yellow/30">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-4 py-3 rounded-xl font-bold text-brand-dark hover:bg-brand-yellow transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('#collections')}
                className="mt-2 flex items-center justify-center gap-2 bg-brand-coral text-white px-4 py-3 rounded-xl font-bold hover:bg-brand-orange transition-colors"
              >
                <ShoppingBag size={16} />
                Shop Kids
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
