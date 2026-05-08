import {
  Accessibility,
  Baby,
  Banknote,
  CarFront,
  CreditCard,
  HandHeart,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { businessData } from '../data/businessData';

const groups = [
  {
    title: 'Accessibility',
    icon: Accessibility,
    items: businessData.features.accessibility,
  },
  {
    title: 'Payments',
    icon: CreditCard,
    items: businessData.features.payments,
  },
  {
    title: 'Parking',
    icon: CarFront,
    items: businessData.features.parking,
  },
  {
    title: 'Family & kids',
    icon: Baby,
    items: businessData.features.family,
  },
];

const paymentIcons = {
  'Credit cards': CreditCard,
  'Debit cards': Banknote,
  'NFC mobile payments': Smartphone,
};

export default function AccessibilityConvenienceSection() {
  return (
    <section className="section gradient-cream">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">
            <HandHeart size={12} /> Accessibility & convenience
          </span>
          <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
            Welcoming, accessible, and easy to pay.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-marius-gray sm:text-lg">
            Marius is built for everyone — from solo diners to families and
            tourists, with full accessibility, modern payments, and easy
            parking.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => {
            const GroupIcon = g.icon;
            return (
              <div key={g.title} className="card flex h-full flex-col p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-marius-red/10 text-marius-red">
                    <GroupIcon size={18} />
                  </span>
                  <h3 className="font-serif text-lg text-marius-charcoal">
                    {g.title}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-marius-charcoal">
                  {g.items.map((it) => {
                    const ItemIcon = paymentIcons[it] || Sparkles;
                    return (
                      <li key={it} className="flex items-start gap-2">
                        <ItemIcon
                          size={14}
                          className="mt-0.5 flex-shrink-0 text-marius-red"
                        />
                        <span className="text-marius-charcoal/90">{it}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {[
            ...businessData.features.welcome,
            ...businessData.features.atmosphere.map((a) => `${a} atmosphere`),
            ...businessData.features.food,
          ].map((t) => (
            <span
              key={t}
              className="chip border border-marius-cream-warm bg-marius-white text-marius-charcoal"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
