import React from 'react';
import { Phone, CheckCircle2 } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(212, 165, 116, 0.15), transparent 60%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual Element - Left side on desktop */}
          <div className="order-2 lg:order-1 animate-fade-up animation-delay-400">
            <div className="relative aspect-[4/3] bg-primary/5 rounded-2xl overflow-hidden border-4 border-border/50 shadow-card">
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 right-10 w-32 h-32 bg-primary rounded-full"></div>
                <div className="absolute bottom-10 left-10 w-24 h-24 bg-secondary rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-accent rounded-full"></div>
              </div>
              {/* Placeholder for clinic photo */}
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=80"
                alt="شفا کلینک"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content - Right side on desktop */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* Badge */}
            <div className="animate-fade-up animation-delay-200">
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium font-urdu-naskh">
                {hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-text leading-tight text-balance animate-fade-up animation-delay-400 font-urdu-nastaliq">
              {hero.headline}
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl animate-fade-up animation-delay-600 font-urdu-naskh">
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-800">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 font-urdu-naskh"
              >
                {hero.cta.primary}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-surface text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-surface/80 transition-all border-2 border-primary/20 hover:border-primary/40 font-urdu-naskh"
              >
                <Phone className="w-5 h-5" />
                {hero.cta.secondary}
              </a>
            </div>

            {/* Trust Strip */}
            <div className="flex flex-wrap gap-6 pt-8 animate-fade-up animation-delay-800">
              {hero.trustStrip.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-text-muted font-medium font-urdu-naskh">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
