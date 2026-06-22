import React from 'react';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;

  const contactMethods = [
    {
      icon: Phone,
      label: 'فون کال',
      value: contact.phone,
      href: `tel:${contact.phone}`,
      description: 'فوری مشاورت',
    },
    {
      icon: MessageCircle,
      label: 'واٹس ایپ',
      value: contact.whatsapp,
      href: `https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`,
      description: 'چیٹ کریں',
    },
    {
      icon: Mail,
      label: 'ای میل',
      value: contact.email,
      href: `mailto:${contact.email}`,
      description: 'پیغام بھیجیں',
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-secondary uppercase tracking-wide text-sm font-semibold mb-3 font-urdu-naskh">
            {contact.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 font-urdu-nastaliq">
            {contact.heading}
          </h2>
          <p className="text-lg text-text-muted font-urdu-naskh">{contact.subtext}</p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <a
                key={index}
                href={method.href}
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 border border-border group text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-text mb-2 font-urdu-nastaliq">{method.label}</h3>
                <p className="text-sm text-text-muted mb-3 font-urdu-naskh">{method.description}</p>
                <p className="text-lg font-semibold text-primary ltr-number" dir="ltr">
                  {method.value}
                </p>
              </a>
            );
          })}
        </div>

        {/* CTA Card */}
        <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-8 md:p-12 text-center shadow-card-hover">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 font-urdu-nastaliq">
            آج ہی اپنی صحت کا خیال شروع کریں
          </h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto font-urdu-naskh">
            ہمارے تجربہ کار ڈاکٹرز آپ کی خدمت کے لیے تیار ہیں۔ ابھی فون کریں یا واٹس ایپ پر پیغام بھیجیں۔
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${contact.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 font-urdu-naskh"
            >
              <Phone className="w-5 h-5" />
              {contact.cta}
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 font-urdu-naskh"
            >
              <MessageCircle className="w-5 h-5" />
              {contact.whatsappCta}
            </a>
          </div>
        </div>

        {/* Address */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-full shadow-md border border-border">
            <MapPin className="w-5 h-5 text-primary" />
            <p className="text-base text-text font-urdu-naskh">{contact.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
