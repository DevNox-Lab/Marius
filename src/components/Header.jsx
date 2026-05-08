import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { businessData, telLink, waLink } from '../data/businessData';
import Logo from './Logo';

const navLinks = [
  { href: '#menu', label: 'Menu' },
  { href: '#delivery', label: 'Delivery' },
  { href: '#reservations', label: 'Reservations' },
  { href: '#offers', label: 'Offers' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#location', label: 'Location' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      id="top"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-marius-white/90 backdrop-blur-md shadow-soft'
          : 'bg-marius-white/70 backdrop-blur'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-marius-charcoal transition-colors hover:bg-marius-cream hover:text-marius-red"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            className="btn-whatsapp"
            href={waLink('Hello Marius, I would like to order on WhatsApp.')}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a className="btn-call" href={telLink()}>
            <Phone size={16} /> Call Now
          </a>
        </div>

        <button
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-marius-cream-warm text-marius-charcoal lg:hidden"
        >
          <Menu size={20} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-marius-charcoal/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div
            className="absolute right-0 top-0 flex h-screen w-full max-w-sm flex-col bg-marius-white shadow-glow"
            style={{ height: '100dvh' }}
          >
            <div className="flex items-center justify-between border-b border-marius-cream-warm px-5 py-4">
              <Logo />
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-xl border border-marius-cream-warm text-marius-charcoal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-base font-semibold text-marius-charcoal hover:bg-marius-cream hover:text-marius-red"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="mt-6 grid gap-2">
                <a
                  className="btn-primary w-full"
                  href="#delivery"
                  onClick={() => setOpen(false)}
                >
                  Order Delivery
                </a>
                <a
                  className="btn-secondary w-full"
                  href="#reservations"
                  onClick={() => setOpen(false)}
                >
                  Reserve a Table
                </a>
                <a
                  className="btn-whatsapp w-full"
                  href={waLink()}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp Order
                </a>
                <a className="btn-call w-full" href={telLink()}>
                  <Phone size={16} /> {businessData.contact.phone}
                </a>
              </div>

              <p className="mt-6 text-center text-[11px] uppercase tracking-[0.2em] text-marius-gray">
                Open daily {businessData.hours.range}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
