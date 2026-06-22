import React, { useEffect, useRef } from 'react';
import { GraduationCap, Briefcase } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const DoctorsSection: React.FC = () => {
  const { doctors } = siteContent;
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
              }, index * 150);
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
    <section id="doctors" className="py-16 md:py-24 bg-surface" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-secondary uppercase tracking-wide text-sm font-semibold mb-3 font-urdu-naskh">
            {doctors.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 font-urdu-nastaliq">
            {doctors.heading}
          </h2>
          <p className="text-lg text-text-muted font-urdu-naskh">{doctors.subtext}</p>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {doctors.team.map((doctor) => (
            <div
              key={doctor.id}
              data-reveal
              className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border"
            >
              {/* Photo placeholder */}
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                <img
                  src={doctor.id === 'dr-ahmad' 
                    ? 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80'
                    : 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
                {/* Overlay badge */}
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
                  <p className="text-sm font-semibold text-primary font-urdu-naskh">{doctor.experience}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-3xl font-bold text-text mb-2 font-urdu-nastaliq">{doctor.name}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-5 h-5 text-secondary" />
                  <p className="text-base text-secondary font-semibold font-urdu-naskh">
                    {doctor.title}
                  </p>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Briefcase className="w-5 h-5 text-primary" />
                  <p className="text-base text-primary font-medium font-urdu-naskh">
                    {doctor.specialization}
                  </p>
                </div>

                <p className="text-base text-text-muted leading-relaxed font-urdu-naskh">
                  {doctor.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
