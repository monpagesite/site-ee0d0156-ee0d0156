import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'خدمات', href: '#services' },
    { label: 'کیوں ہم', href: '#why-choose' },
    { label: 'ڈاکٹرز', href: '#doctors' },
    { label: 'اوقات', href: '#hours' },
    { label: 'رابطہ', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center group-hover:bg-primary/90 transition-colors">
              <span className="text-white font-bold text-xl font-urdu-nastaliq">شفا</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-xl font-bold text-primary font-urdu-nastaliq">شفا کلینک</div>
              <div className="text-xs text-text-muted font-urdu-naskh">قابل اعتماد فیملی کلینک</div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text hover:text-primary font-medium transition-colors font-urdu-naskh"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${siteContent.contact.phone}`}
              className="flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent/90 transition-all shadow-md hover:shadow-lg font-urdu-naskh"
            >
              <Phone className="w-4 h-4" />
              <span>فون کریں</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-border shadow-lg">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-text hover:text-primary font-medium py-2 transition-colors font-urdu-naskh"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${siteContent.contact.phone}`}
              className="flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent/90 transition-all mt-2 font-urdu-naskh"
            >
              <Phone className="w-4 h-4" />
              <span>فون کریں ابھی</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
