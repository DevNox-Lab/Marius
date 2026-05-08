import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Megaphone,
  ShoppingBag,
} from 'lucide-react';
import { businessData } from '../data/businessData';

const ThreadsIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16.04 11.27c-.07-.04-.15-.07-.22-.1-.13-2.42-1.46-3.81-3.66-3.82h-.03c-1.32 0-2.41.56-3.09 1.59l1.21.83c.5-.76 1.29-.92 1.88-.92h.02c.74 0 1.31.22 1.66.65.26.31.43.74.51 1.27-.6-.1-1.25-.13-1.94-.09-1.95.11-3.21 1.25-3.13 2.83.04.8.44 1.49 1.12 1.94.58.38 1.32.57 2.1.53 1.03-.06 1.84-.45 2.4-1.16.43-.54.7-1.24.83-2.13.5.3.87.7 1.07 1.18.34.79.36 2.1-.71 3.16-.94.93-2.06 1.34-3.76 1.35-1.88-.01-3.31-.62-4.24-1.8-.87-1.11-1.32-2.71-1.34-4.76.02-2.05.47-3.65 1.34-4.76.93-1.18 2.36-1.78 4.24-1.8 1.89.01 3.34.62 4.32 1.81.48.59.84 1.32 1.07 2.18l1.4-.37c-.28-1.06-.74-1.99-1.36-2.76-1.25-1.53-3.08-2.31-5.42-2.32h-.01c-2.34.02-4.14.8-5.36 2.33C5.65 7.88 5.07 9.83 5.05 12.16v.05c.02 2.34.6 4.29 1.74 5.79 1.21 1.53 3.02 2.31 5.36 2.33h.01c2.08-.01 3.55-.56 4.76-1.78 1.59-1.59 1.54-3.59 1.02-4.81-.38-.89-1.1-1.61-2.06-2.07z" />
  </svg>
);

const sourceIcons = {
  'Paid promo traffic': Megaphone,
  'Instagram audience': Instagram,
  'Facebook audience': Facebook,
  'Threads audience': ThreadsIcon,
};

const funnelIcons = {
  'Direct delivery orders': ShoppingBag,
  'WhatsApp order funnel': MessageCircle,
  'Reservation funnel': CalendarCheck,
  'Google Maps / directions': MapPin,
};

function Card({ icon: Icon, title, detail, tone = 'light' }) {
  const isDark = tone === 'dark';
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
      className={`group flex items-start gap-3 rounded-2xl border p-4 transition-all hover:-translate-y-0.5 ${
        isDark
          ? 'border-marius-red/20 bg-marius-red text-marius-white shadow-glow hover:bg-marius-red-deep'
          : 'border-marius-cream-warm bg-marius-white text-marius-charcoal shadow-soft hover:border-marius-red/30'
      }`}
    >
      <span
        className={`grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl ${
          isDark ? 'bg-marius-white/15 text-marius-white' : 'bg-marius-red/10 text-marius-red'
        }`}
      >
        <Icon size={18} className={isDark ? 'text-marius-white' : 'text-marius-red'} />
      </span>
      <div>
        <p className={`text-sm font-semibold ${isDark ? 'text-marius-white' : 'text-marius-charcoal'}`}>
          {title}
        </p>
        <p className={`text-xs ${isDark ? 'text-marius-white/75' : 'text-marius-gray'}`}>
          {detail}
        </p>
      </div>
    </motion.div>
  );
}

export default function PaidAdsConversionSection() {
  return (
    <section className="section gradient-cream">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">
            <Megaphone size={12} /> Ads · Social · Conversion
          </span>
          <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
            Turn ad clicks into direct orders, not lost taps.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-marius-gray sm:text-lg">
            {businessData.ads.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-marius-red">
              Where traffic comes from
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {businessData.ads.sources.map((s) => (
                <Card
                  key={s.title}
                  icon={sourceIcons[s.title] || Megaphone}
                  title={s.title}
                  detail={s.detail}
                />
              ))}
            </div>
          </div>

          <div className="hidden items-center justify-center lg:col-span-2 lg:flex">
            <div className="flex flex-col items-center gap-2 text-marius-red">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                Marius site
              </span>
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-marius-red text-marius-white shadow-glow">
                <ArrowRight size={22} />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                Converts
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-marius-red">
              Where clicks become revenue
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {businessData.ads.funnels.map((f) => (
                <Card
                  key={f.title}
                  icon={funnelIcons[f.title] || ShoppingBag}
                  title={f.title}
                  detail={f.detail}
                  tone="dark"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#delivery" className="btn-primary">
            <ShoppingBag size={16} /> Open the delivery funnel
          </a>
          <a href="#reservations" className="btn-secondary">
            <CalendarCheck size={16} /> Open the reservation funnel
          </a>
        </div>
      </div>
    </section>
  );
}
