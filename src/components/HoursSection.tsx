import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HoursSection: React.FC = () => {
  const { hours } = siteContent;

  return (
    <section id="hours" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Hours */}
          <div>
            <p className="text-secondary uppercase tracking-wide text-sm font-semibold mb-3 font-urdu-naskh">
              {hours.overline}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-8 font-urdu-nastaliq">
              {hours.heading}
            </h2>

            <div className="space-y-4">
              {hours.schedule.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-white rounded-xl border border-border hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-text font-urdu-naskh">{item.day}</span>
                  </div>
                  <span className="text-text-muted font-urdu-naskh">{item.hours}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/20">
              <p className="text-base text-text leading-relaxed font-urdu-naskh">
                <strong className="text-primary">نوٹ:</strong> ایمرجنسی کیسز کے لیے براہ کرم پہلے فون کر لیں۔ ہم آپ کی صحت کا ہر وقت خیال رکھتے ہیں۔
              </p>
            </div>
          </div>

          {/* Location */}
          <div>
            <p className="text-secondary uppercase tracking-wide text-sm font-semibold mb-3 font-urdu-naskh">
              ہمارا مقام
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-8 font-urdu-nastaliq">
              {hours.location.heading}
            </h2>

            {/* Map Placeholder */}
            <div className="aspect-[4/3] bg-surface rounded-2xl border-2 border-border overflow-hidden mb-6 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-text-muted font-urdu-naskh">نقشہ یہاں دکھایا جائے گا</p>
                </div>
              </div>
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 right-10 w-20 h-20 bg-primary rounded-full"></div>
                <div className="absolute bottom-10 left-10 w-16 h-16 bg-secondary rounded-full"></div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white p-6 rounded-xl border border-border shadow-card">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg font-semibold text-text mb-2 font-urdu-naskh">
                    {hours.location.address}
                  </p>
                  <p className="text-sm text-text-muted font-urdu-naskh">{hours.location.mapNote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
