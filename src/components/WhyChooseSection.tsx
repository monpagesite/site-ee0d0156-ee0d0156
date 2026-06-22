import React, { useEffect, useRef } from 'react';
import { Award, UserCheck, DollarSign, Clock, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Award,
  UserCheck,
  DollarSign,
  Clock,
};

export const WhyChooseSection: React.FC = () => {
  const { whyChoose } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('[data-reveal]');
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add('revealed');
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
    <section id="why-choose" className="py-16 md:py-24 bg-surface" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-secondary uppercase tracking-wide text-sm font-semibold mb-3 font-urdu-naskh">
            {whyChoose.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 font-urdu-nastaliq">
            {whyChoose.heading}
          </h2>
          <p className="text-lg text-text-muted font-urdu-naskh">{whyChoose.subtext}</p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {whyChoose.reasons.map((reason) => {
            const Icon = iconMap[reason.icon];
            return (
              <div
                key={reason.id}
                data-reveal
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border group"
              >
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-text mb-3 font-urdu-nastaliq">
                      {reason.title}
                    </h3>
                    <p className="text-base text-text-muted leading-relaxed font-urdu-naskh">
                      {reason.description}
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
};
