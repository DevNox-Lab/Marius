import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { businessData } from '../data/businessData';

function StarRow({ rating = 5, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5 text-marius-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          fill={i < rating ? 'currentColor' : 'none'}
          className={i < rating ? 'text-amber-500' : 'text-marius-gray-soft'}
        />
      ))}
    </div>
  );
}

function DistributionBar({ stars, count, total }) {
  const pct = Math.round((count / total) * 100);
  return (
    <div className="flex items-center gap-3">
      <span className="flex w-10 items-center gap-1 text-xs font-semibold text-marius-charcoal">
        {stars}
        <Star size={11} fill="currentColor" className="text-amber-500" />
      </span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-marius-cream">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full bg-marius-red"
        />
      </div>
      <span className="w-12 text-right text-xs text-marius-gray">{count}</span>
    </div>
  );
}

export default function ReviewsSection() {
  const r = businessData.reviews;
  return (
    <section id="reviews" className="section bg-marius-white">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <Star size={12} fill="currentColor" /> Reviews
            </span>
            <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
              Loved across Mohammédia.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-marius-gray sm:text-lg">
              {r.total.toLocaleString()} guests have rated Marius — with{' '}
              {r.fiveStar} five-star reviews on Google. The reviews below are
              illustrative placeholders for this demo.
            </p>

            <div className="mt-6 flex items-end gap-4">
              <p className="font-serif text-6xl leading-none text-marius-charcoal">
                {r.rating}
              </p>
              <div>
                <StarRow rating={Math.round(r.rating)} size={18} />
                <p className="mt-1 text-sm text-marius-gray">
                  {r.total.toLocaleString()} reviews
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              {[5, 4, 3, 2, 1].map((s) => (
                <DistributionBar
                  key={s}
                  stars={s}
                  count={r.distribution[s]}
                  total={r.total}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {r.placeholders.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`card flex h-full flex-col p-5 ${
                    i === 0 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <Quote size={18} className="text-marius-red" />
                  <p
                    className={`mt-2 font-serif text-marius-charcoal ${
                      i === 0 ? 'text-xl sm:text-2xl' : 'text-lg'
                    } leading-snug`}
                  >
                    “{p.body}”
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-marius-red/10 font-serif text-sm font-bold text-marius-red">
                        {p.name.charAt(0)}
                      </span>
                      <div className="leading-tight">
                        <p className="text-sm font-semibold text-marius-charcoal">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-marius-gray">{p.title}</p>
                      </div>
                    </div>
                    <StarRow rating={p.rating} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
