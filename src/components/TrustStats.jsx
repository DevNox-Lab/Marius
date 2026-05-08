import {
  Bike,
  CalendarCheck,
  Clock,
  HeartHandshake,
  Star,
  Tag,
  Users,
} from 'lucide-react';
import { businessData } from '../data/businessData';

const stats = [
  {
    icon: Star,
    value: '4.5',
    label: 'Google rating',
    sub: 'Across 1,002 reviews',
  },
  {
    icon: Star,
    value: '1,002',
    label: 'Total reviews',
    sub: 'Mohammédia favorite',
  },
  {
    icon: Star,
    value: '750',
    label: 'Five-star reviews',
    sub: 'Loved by guests',
  },
  {
    icon: Clock,
    value: '9 AM – 11:30 PM',
    label: 'Open daily',
    sub: 'Breakfast to late',
  },
  {
    icon: Tag,
    value: '39 – 125 MAD',
    label: 'Price range',
    sub: 'Approachable & premium',
  },
  {
    icon: Bike,
    value: 'Own bikes',
    label: 'Direct delivery',
    sub: 'No third-party fees',
  },
  {
    icon: CalendarCheck,
    value: 'Reservations',
    label: 'Accepts bookings',
    sub: 'Lunch, dinner & rooftop',
  },
  {
    icon: Users,
    value: 'Family friendly',
    label: 'Kids welcome',
    sub: 'High chairs · Kids menu',
  },
];

export default function TrustStats() {
  return (
    <section className="relative -mt-10 sm:-mt-14 lg:-mt-16">
      <div className="container-page">
        <div className="rounded-3xl border border-marius-cream-warm bg-marius-white p-5 shadow-soft sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="eyebrow">
                <HeartHandshake size={12} /> Trusted in Mohammédia
              </span>
            </div>
            <p className="hidden text-xs text-marius-gray sm:block">
              Real numbers from {businessData.name}.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-4 transition-colors hover:bg-marius-cream"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-marius-red/10 text-marius-red">
                    <Icon size={16} />
                  </span>
                  <p className="mt-3 font-serif text-lg font-semibold text-marius-charcoal sm:text-xl">
                    {s.value}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-marius-charcoal/80">
                    {s.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-marius-gray">{s.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
