import React, { useEffect, useRef } from 'react';
import { Stethoscope, Baby, Activity, CheckCircle2, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  Baby,
  Activity,
};

export const ServicesSection: React.FC = () => {
  const { services } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-reveal]');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('revealed');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-16 md:py-24 bg-background" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-secondary uppercase tracking-wide text-sm font-semibold mb-3 font-urdu-naskh">
            {services.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 font-urdu-nastaliq">
            {services.heading}
          </h2>
          <p className="text-lg text-text-muted font-urdu-naskh">{services.subtext}</p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.cards.map((card) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={card.id}
                data-reveal
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 border border-border"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-text mb-3 font-urdu-nastaliq">{card.title}</h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed mb-4 font-urdu-naskh">
                  {card.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {card.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-text font-urdu-naskh">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <p className="text-sm text-secondary font-semibold font-urdu-naskh">{card.price}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
