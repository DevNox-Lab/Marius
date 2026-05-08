import {
  Clock,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  businessData,
  directionsLink,
  mapsLink,
  telLink,
  waLink,
} from '../data/businessData';

const ThreadsIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16.04 11.27c-.07-.04-.15-.07-.22-.1-.13-2.42-1.46-3.81-3.66-3.82h-.03c-1.32 0-2.41.56-3.09 1.59l1.21.83c.5-.76 1.29-.92 1.88-.92h.02c.74 0 1.31.22 1.66.65.26.31.43.74.51 1.27-.6-.1-1.25-.13-1.94-.09-1.95.11-3.21 1.25-3.13 2.83.04.8.44 1.49 1.12 1.94.58.38 1.32.57 2.1.53 1.03-.06 1.84-.45 2.4-1.16.43-.54.7-1.24.83-2.13.5.3.87.7 1.07 1.18.34.79.36 2.1-.71 3.16-.94.93-2.06 1.34-3.76 1.35-1.88-.01-3.31-.62-4.24-1.8-.87-1.11-1.32-2.71-1.34-4.76.02-2.05.47-3.65 1.34-4.76.93-1.18 2.36-1.78 4.24-1.8 1.89.01 3.34.62 4.32 1.81.48.59.84 1.32 1.07 2.18l1.4-.37c-.28-1.06-.74-1.99-1.36-2.76-1.25-1.53-3.08-2.31-5.42-2.32h-.01c-2.34.02-4.14.8-5.36 2.33C5.65 7.88 5.07 9.83 5.05 12.16v.05c.02 2.34.6 4.29 1.74 5.79 1.21 1.53 3.02 2.31 5.36 2.33h.01c2.08-.01 3.55-.56 4.76-1.78 1.59-1.59 1.54-3.59 1.02-4.81-.38-.89-1.1-1.61-2.06-2.07z" />
  </svg>
);

export default function LocationSection() {
  const { lat, lng } = businessData.location.coordinates;
  const embedSrc = `https://www.google.com/maps?q=${lat},${lng}&hl=en&z=16&output=embed`;

  return (
    <section id="location" className="section bg-marius-white">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <MapPin size={12} /> Location & contact
            </span>
            <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
              Find Marius in Mohammédia.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-marius-gray sm:text-lg">
              {businessData.location.address}. Open daily{' '}
              {businessData.hours.range}. Free street parking and a free
              parking lot are available.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={telLink()}
                className="flex items-center gap-3 rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-4 transition-colors hover:bg-marius-cream"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-marius-red/10 text-marius-red">
                  <Phone size={16} />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold uppercase tracking-wider text-marius-gray">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-marius-charcoal">
                    {businessData.contact.phone}
                  </p>
                </div>
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-4 transition-colors hover:bg-marius-cream"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                  <MessageCircle size={16} />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold uppercase tracking-wider text-marius-gray">
                    WhatsApp
                  </p>
                  <p className="text-sm font-semibold text-marius-charcoal">
                    {businessData.contact.whatsapp}
                  </p>
                </div>
              </a>
              <a
                href={telLink(businessData.contact.mobileDigits)}
                className="flex items-center gap-3 rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-4 transition-colors hover:bg-marius-cream"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-marius-charcoal/10 text-marius-charcoal">
                  <Phone size={16} />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold uppercase tracking-wider text-marius-gray">
                    Mobile
                  </p>
                  <p className="text-sm font-semibold text-marius-charcoal">
                    {businessData.contact.mobile}
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-marius-red/10 text-marius-red">
                  <Clock size={16} />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold uppercase tracking-wider text-marius-gray">
                    Hours
                  </p>
                  <p className="text-sm font-semibold text-marius-charcoal">
                    Open daily {businessData.hours.range} · Peak{' '}
                    {businessData.hours.peak}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={businessData.social.instagram.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-xl bg-marius-cream text-marius-charcoal hover:bg-marius-red hover:text-marius-white"
              >
                <Instagram size={18} />
              </a>
              <a
                href={businessData.social.facebook.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-11 w-11 place-items-center rounded-xl bg-marius-cream text-marius-charcoal hover:bg-marius-red hover:text-marius-white"
              >
                <Facebook size={18} />
              </a>
              <a
                href={businessData.social.threads.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Threads"
                className="grid h-11 w-11 place-items-center rounded-xl bg-marius-cream text-marius-charcoal hover:bg-marius-red hover:text-marius-white"
              >
                <ThreadsIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-marius-cream-warm bg-marius-white shadow-soft">
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
                <iframe
                  title={`${businessData.name} on Google Maps`}
                  src={embedSrc}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-col gap-3 border-t border-marius-cream-warm p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-marius-charcoal">
                    {businessData.name} · {businessData.tagline}
                  </p>
                  <p className="text-xs text-marius-gray">
                    {lat.toFixed(6)}, {lng.toFixed(6)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={directionsLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <Navigation size={14} /> Open Directions
                  </a>
                  <a
                    href={mapsLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <MapPin size={14} /> View on Google
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp w-full">
                <MessageCircle size={14} /> WhatsApp
              </a>
              <a href={telLink()} className="btn-call w-full">
                <Phone size={14} /> Call Now
              </a>
              <a href="#reservations" className="btn-secondary w-full">
                Reserve a Table
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
