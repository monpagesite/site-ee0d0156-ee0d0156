import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const { footer, contact, hero } = siteContent;

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <span className="text-primary font-bold text-xl font-urdu-nastaliq">شفا</span>
              </div>
              <div>
                <div className="text-xl font-bold font-urdu-nastaliq">شفا کلینک</div>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed font-urdu-naskh">{footer.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-urdu-nastaliq">{footer.quickLinks.title}</h3>
            <ul className="space-y-2">
              {footer.quickLinks.links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors font-urdu-naskh"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-urdu-nastaliq">{footer.services.title}</h3>
            <ul className="space-y-2">
              {footer.services.items.map((item, index) => (
                <li key={index} className="text-white/80 font-urdu-naskh">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-urdu-nastaliq">رابطہ کریں</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <a
                  href={`tel:${contact.phone}`}
                  className="text-white/80 hover:text-white transition-colors ltr-number"
                  dir="ltr"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-white/80 hover:text-white transition-colors ltr-number"
                  dir="ltr"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-white/80 font-urdu-naskh">{contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-white/80 font-urdu-naskh">{hero.badge}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <p className="text-center text-white/80 text-sm font-urdu-naskh">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
