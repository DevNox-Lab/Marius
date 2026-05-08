import { motion } from 'framer-motion';
import {
  Bike,
  Clock,
  Instagram,
  Phone,
  ShoppingBag,
  Star,
  Utensils,
} from 'lucide-react';
import { businessData } from '../data/businessData';
import SmartImage from './SmartImage';

const badges = [
  { icon: Star, label: '4.5 rating', sub: 'Google reviews' },
  { icon: Star, label: '1,002 reviews', sub: 'And growing' },
  { icon: Star, label: '750 five-star', sub: 'Loved by guests' },
  { icon: Bike, label: 'Own bike delivery', sub: 'Direct from Marius' },
  { icon: Instagram, label: '9k Instagram', sub: '@mariusmohammedia' },
  { icon: Clock, label: 'Open daily 9 AM – 11:30 PM', sub: 'Breakfast to late' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-marius-red text-marius-white">
      <div className="pointer-events-none absolute inset-0 bg-marius-grain [background-size:12px_12px] opacity-30" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-marius-red-soft/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-marius-gold/20 blur-3xl" />

      <div className="container-page relative grid gap-10 py-12 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-marius-white/30 bg-marius-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-marius-white/90 backdrop-blur"
          >
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-marius-white" />
            Restaurant · Mohammédia
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 font-serif text-[2rem] leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            {businessData.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-marius-white/85 sm:text-lg"
          >
            {businessData.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
          >
            <a
              href="#delivery"
              className="btn w-full bg-marius-white text-marius-red hover:bg-marius-cream hover:-translate-y-0.5 shadow-glow sm:w-auto"
            >
              <ShoppingBag size={16} /> {businessData.hero.primaryCta}
            </a>
            <a
              href="#reservations"
              className="btn w-full border border-marius-white/60 bg-transparent text-marius-white hover:bg-marius-white hover:text-marius-red sm:w-auto"
            >
              {businessData.hero.secondaryCta}
            </a>
            <a
              href="#menu"
              className="btn w-full text-marius-white/90 hover:text-marius-white sm:w-auto"
            >
              <Utensils size={16} /> {businessData.hero.thirdCta}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3"
          >
            {badges.map((b, i) => {
              const Icon = b.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-marius-white/15 bg-marius-white/10 px-3 py-2.5 backdrop-blur"
                >
                  <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-marius-white/15 text-marius-white">
                    <Icon size={16} />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-xs font-semibold text-marius-white">
                      {b.label}
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-marius-white/60">
                      {b.sub}
                    </span>
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative mx-auto max-w-md"
          >
            <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-marius-white/20 to-transparent blur-2xl" />

            <div className="relative overflow-hidden rounded-[28px] border border-marius-white/15 bg-marius-white/5 p-1 shadow-glow backdrop-blur">
              <SmartImage
                src={businessData.hero.image}
                alt={businessData.hero.imageAlt}
                loading="eager"
                className="relative aspect-[16/11] w-full rounded-[24px] sm:aspect-[4/5]"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-marius-charcoal/80 via-marius-charcoal/20 to-transparent" />
                <div className="absolute inset-0 bg-marius-grain [background-size:14px_14px] opacity-30" />
                <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-marius-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-marius-red shadow-soft">
                  <Star size={12} fill="currentColor" /> 4.5 · 1,002 reviews
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-marius-white">
                  <div>
                    <p className="font-serif text-2xl leading-tight">
                      Marius Signature
                    </p>
                    <p className="text-xs text-marius-white/80">
                      Burgers · Tagines · Brunch · Cocktails
                    </p>
                  </div>
                  <span className="rounded-full bg-marius-white px-3 py-1 text-[11px] font-bold text-marius-red shadow">
                    From 39 MAD
                  </span>
                </div>
              </SmartImage>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-marius-white/15 bg-marius-charcoal/90 p-3 text-marius-white shadow-glow backdrop-blur sm:flex sm:items-center sm:gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-marius-red text-marius-white">
                <Bike size={18} />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold">Marius bikes</p>
                <p className="text-[11px] text-marius-white/70">ETA 25 – 35 min</p>
              </div>
            </div>

            <div className="absolute -right-4 -top-4 hidden rounded-2xl border border-marius-white/15 bg-marius-white/95 p-3 text-marius-charcoal shadow-glow sm:flex sm:items-center sm:gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-marius-red/10 text-marius-red">
                <Phone size={18} />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold">Call now</p>
                <p className="text-[11px] text-marius-gray">{businessData.contact.phone}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
