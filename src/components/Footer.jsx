import { Facebook, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { businessData, directionsLink, telLink, waLink } from '../data/businessData';
import Logo from './Logo';

const ThreadsIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16.04 11.27c-.07-.04-.15-.07-.22-.1-.13-2.42-1.46-3.81-3.66-3.82h-.03c-1.32 0-2.41.56-3.09 1.59l1.21.83c.5-.76 1.29-.92 1.88-.92h.02c.74 0 1.31.22 1.66.65.26.31.43.74.51 1.27-.6-.1-1.25-.13-1.94-.09-1.95.11-3.21 1.25-3.13 2.83.04.8.44 1.49 1.12 1.94.58.38 1.32.57 2.1.53 1.03-.06 1.84-.45 2.4-1.16.43-.54.7-1.24.83-2.13.5.3.87.7 1.07 1.18.34.79.36 2.1-.71 3.16-.94.93-2.06 1.34-3.76 1.35-1.88-.01-3.31-.62-4.24-1.8-.87-1.11-1.32-2.71-1.34-4.76.02-2.05.47-3.65 1.34-4.76.93-1.18 2.36-1.78 4.24-1.8 1.89.01 3.34.62 4.32 1.81.48.59.84 1.32 1.07 2.18l1.4-.37c-.28-1.06-.74-1.99-1.36-2.76-1.25-1.53-3.08-2.31-5.42-2.32h-.01c-2.34.02-4.14.8-5.36 2.33C5.65 7.88 5.07 9.83 5.05 12.16v.05c.02 2.34.6 4.29 1.74 5.79 1.21 1.53 3.02 2.31 5.36 2.33h.01c2.08-.01 3.55-.56 4.76-1.78 1.59-1.59 1.54-3.59 1.02-4.81-.38-.89-1.1-1.61-2.06-2.07zm-3.79 3.13c-.86.05-1.76-.34-1.81-1.18-.03-.62.45-1.31 1.86-1.39.17-.01.32-.01.48-.01.51 0 .98.05 1.41.15-.16 2-1.1 2.39-1.94 2.43z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-marius-charcoal text-marius-white">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm text-marius-white/70">
              {businessData.positioning}
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-widest text-marius-white/60">
              Visit
            </h4>
            <p className="text-sm leading-relaxed text-marius-white/85">
              {businessData.location.address}
              <br />
              {businessData.hours.label} {businessData.hours.range}
            </p>
            <a
              href={directionsLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-marius-white hover:text-marius-cream"
            >
              <MapPin size={14} /> Open Directions
            </a>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-widest text-marius-white/60">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={telLink()}
                  className="inline-flex items-center gap-1.5 text-marius-white/85 hover:text-marius-white"
                >
                  <Phone size={14} /> {businessData.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-marius-white/85 hover:text-marius-white"
                >
                  <MessageCircle size={14} /> {businessData.contact.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={telLink(businessData.contact.mobileDigits)}
                  className="inline-flex items-center gap-1.5 text-marius-white/85 hover:text-marius-white"
                >
                  <Phone size={14} /> {businessData.contact.mobile}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-widest text-marius-white/60">
              Follow
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={businessData.social.instagram.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-xl bg-marius-white/10 text-marius-white hover:bg-marius-red"
              >
                <Instagram size={18} />
              </a>
              <a
                href={businessData.social.facebook.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-xl bg-marius-white/10 text-marius-white hover:bg-marius-red"
              >
                <Facebook size={18} />
              </a>
              <a
                href={businessData.social.threads.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Threads"
                className="grid h-10 w-10 place-items-center rounded-xl bg-marius-white/10 text-marius-white hover:bg-marius-red"
              >
                <ThreadsIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
            <p className="mt-3 text-xs text-marius-white/50">
              IG {businessData.social.instagram.followers} · FB {businessData.social.facebook.followers} ·
              Threads {businessData.social.threads.followers}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-marius-white/10 pt-6 text-xs text-marius-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {businessData.name} {businessData.tagline}. All rights reserved.
          </p>
          <p className="text-marius-white/40">
            Demo concept site — built to convert paid ads & social traffic into orders.
          </p>
        </div>
      </div>
    </footer>
  );
}
