import { motion } from 'framer-motion';
import { ArrowRight, Megaphone, Sparkles, Tag } from 'lucide-react';
import { businessData } from '../data/businessData';
import SmartImage from './SmartImage';

const tagStyles = {
  Daily: 'bg-marius-red text-marius-white',
  Delivery: 'bg-marius-charcoal text-marius-white',
  Family: 'bg-amber-100 text-amber-800',
  Sweet: 'bg-rose-100 text-rose-800',
  Brunch: 'bg-marius-cream-warm text-marius-charcoal',
  Seasonal: 'bg-emerald-100 text-emerald-800',
};

function OfferCard({ offer, index }) {
  const isFeature = index === 0;

  if (isFeature) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4 }}
        className="relative flex min-h-[440px] flex-col overflow-hidden rounded-3xl border border-marius-red/20 bg-marius-red text-marius-white shadow-glow sm:min-h-[480px] lg:row-span-2 lg:min-h-0"
      >
        <div className="absolute inset-0">
          <SmartImage
            src={offer.image}
            alt={offer.title}
            className="h-full w-full"
            fallbackClassName="bg-marius-red"
          />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-marius-red-deep/85 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-marius-red-deep/95 via-marius-red/70 to-transparent" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-marius-white/10 blur-2xl" />

        <div className="relative z-10 flex h-full flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className={`chip ${tagStyles[offer.tag] || 'bg-marius-cream text-marius-charcoal'}`}>
              {offer.tag}
            </span>
            <Sparkles size={16} className="text-marius-white/80" />
          </div>

          <div className="mt-auto">
            <h3 className="font-serif text-3xl leading-tight drop-shadow sm:text-4xl">
              {offer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-marius-white/90 drop-shadow">
              {offer.description}
            </p>

            <div className="pt-5">
              <a
                href="#delivery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-marius-white hover:text-marius-cream"
              >
                {offer.cta} <ArrowRight size={14} />
              </a>
            </div>

            <div className="mt-5 rounded-2xl border border-marius-white/15 bg-marius-charcoal/40 p-4 text-xs text-marius-white/90 backdrop-blur">
              Send campaign traffic here instead of only to social media.
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="card flex h-full flex-col overflow-hidden text-marius-charcoal"
    >
      <SmartImage
        src={offer.image}
        alt={offer.title}
        className="h-36 w-full"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-marius-charcoal/40 to-transparent" />
        <span className={`chip absolute left-3 top-3 ${tagStyles[offer.tag] || 'bg-marius-cream text-marius-charcoal'}`}>
          {offer.tag}
        </span>
      </SmartImage>

      <div className="flex h-full flex-col p-5">
        <h3 className="font-serif text-xl leading-tight">{offer.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-marius-gray">
          {offer.description}
        </p>
        <div className="mt-auto pt-5">
          <a
            href="#delivery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-marius-red hover:text-marius-red-deep"
          >
            {offer.cta} <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function OffersPromoSection() {
  return (
    <section id="offers" className="section gradient-cream">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="eyebrow">
              <Megaphone size={12} /> Campaign landing
            </span>
            <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
              A promo page worthy of your ad spend.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-marius-gray sm:text-lg">
              Marius already runs promo videos and seasonal creatives. Point
              every paid click to this page so visitors land on a clear offer,
              add to order, or reserve in seconds — instead of bouncing on a
              social profile.
            </p>
          </div>
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <a href="#offers" className="btn-primary">
              <Tag size={16} /> View Offers
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businessData.offers.map((o, i) => (
            <OfferCard key={o.id} offer={o} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
