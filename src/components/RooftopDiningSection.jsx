import { motion } from 'framer-motion';
import {
  CalendarCheck,
  Coffee,
  Cookie,
  GlassWater,
  Heart,
  Mountain,
  Sparkles,
  Sun,
  Users,
  Utensils,
} from 'lucide-react';
import { businessData } from '../data/businessData';
import SmartImage from './SmartImage';

const tagIcons = {
  'Rooftop seating': Mountain,
  'Outdoor seating': Sun,
  'Romantic atmosphere': Heart,
  'Trendy atmosphere': Sparkles,
  Coffee: Coffee,
  Cocktails: GlassWater,
  'Great dessert': Cookie,
  'Breakfast · Brunch · Lunch · Dinner': Utensils,
  'Tourists welcome': Users,
  'Groups welcome': Users,
};

export default function RooftopDiningSection() {
  return (
    <section className="section bg-marius-white">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="relative lg:col-span-5"
          >
            <SmartImage
              src={businessData.rooftop.image}
              alt={businessData.rooftop.imageAlt}
              fallbackClassName="gradient-rooftop"
              className="relative aspect-[4/5] w-full rounded-3xl shadow-glow"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-marius-charcoal/85 via-marius-charcoal/30 to-marius-charcoal/30" />
              <div className="absolute inset-0 bg-marius-grain [background-size:14px_14px] opacity-25" />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                <span className="rounded-full bg-marius-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-marius-white backdrop-blur">
                  Rooftop · Mohammédia
                </span>
                <span className="rounded-full bg-marius-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-marius-red shadow-soft">
                  Trendy
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-marius-white">
                <p className="font-serif text-3xl leading-tight sm:text-4xl">
                  Rooftop nights, sunny brunches.
                </p>
                <p className="mt-2 max-w-md text-sm text-marius-white/85">
                  A warm Mohammédia spot for coffee, cocktails, dessert, and
                  long meals — solo, with a partner, or with the whole family.
                </p>
              </div>
            </SmartImage>
          </motion.div>

          <div className="lg:col-span-7">
            <span className="eyebrow">
              <Mountain size={12} /> Rooftop & dining experience
            </span>
            <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
              {businessData.rooftop.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-marius-gray sm:text-lg">
              {businessData.rooftop.body}
            </p>

            <div className="mt-7 grid gap-2 sm:grid-cols-2">
              {businessData.rooftop.tags.map((t) => {
                const Icon = tagIcons[t] || Sparkles;
                return (
                  <div
                    key={t}
                    className="flex items-center gap-3 rounded-xl border border-marius-cream-warm bg-marius-cream/40 px-3 py-2.5"
                  >
                    <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg bg-marius-red/10 text-marius-red">
                      <Icon size={14} />
                    </span>
                    <span className="text-sm font-medium text-marius-charcoal">
                      {t}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <a href="#reservations" className="btn-primary">
                <CalendarCheck size={16} /> Plan a Visit
              </a>
              <a href="#menu" className="btn-secondary">
                <Utensils size={16} /> See the Menu
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
