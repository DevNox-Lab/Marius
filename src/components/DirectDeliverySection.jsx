import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bike,
  Check,
  ChefHat,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { businessData, telLink, waLink } from '../data/businessData';

const channelIcons = {
  order: ShoppingBag,
  whatsapp: MessageCircle,
  call: Phone,
};

const stepIcons = {
  received: Check,
  preparing: ChefHat,
  rider: Bike,
  enroute: Truck,
  delivered: Package,
};

function ChannelCard({ channel }) {
  const Icon = channelIcons[channel.kind];
  const href =
    channel.kind === 'whatsapp'
      ? waLink('Hello Marius, I would like to order delivery.')
      : channel.kind === 'call'
      ? telLink()
      : '#menu';
  const ctaClass =
    channel.kind === 'whatsapp'
      ? 'btn-whatsapp w-full'
      : channel.kind === 'call'
      ? 'btn-call w-full'
      : 'btn-primary w-full';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
      className="card flex h-full flex-col gap-3 p-5"
    >
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-marius-red/10 text-marius-red">
        <Icon size={20} />
      </span>
      <h3 className="font-serif text-xl text-marius-charcoal">{channel.title}</h3>
      <p className="text-sm leading-relaxed text-marius-gray">{channel.description}</p>
      <div className="mt-auto pt-2">
        <a
          href={href}
          target={channel.kind === 'whatsapp' ? '_blank' : undefined}
          rel={channel.kind === 'whatsapp' ? 'noreferrer' : undefined}
          className={ctaClass}
        >
          {channel.action}
        </a>
      </div>
    </motion.div>
  );
}

function Tracker() {
  const steps = businessData.delivery.trackerSteps;
  const [active, setActive] = useState(2);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % (steps.length + 1));
    }, 2000);
    return () => clearInterval(id);
  }, [steps.length]);

  const progressPct = Math.min(100, (active / (steps.length - 1)) * 100);

  return (
    <div className="rounded-3xl border border-marius-cream-warm bg-marius-white p-5 shadow-soft sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-marius-red">
            Live order tracking
          </p>
          <h3 className="font-serif text-xl text-marius-charcoal sm:text-2xl">
            Order #M-2057 · ETA {businessData.delivery.eta}
          </h3>
        </div>
        <span className="hidden rounded-full bg-marius-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-marius-red sm:inline-flex">
          By Marius bikes
        </span>
      </div>

      <div className="relative">
        <div className="absolute left-5 right-5 top-5 hidden h-[3px] rounded-full bg-marius-cream sm:block">
          <div
            className="h-full rounded-full bg-marius-red transition-all duration-700"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <ol className="relative grid gap-3 sm:grid-cols-5 sm:gap-1">
          {steps.map((step, i) => {
            const Icon = stepIcons[step.id];
            const done = i < active;
            const current = i === active;
            return (
              <li
                key={step.id}
                className="flex items-center gap-3 sm:flex-col sm:items-center sm:text-center"
              >
                <span
                  className={`relative z-10 grid h-10 w-10 place-items-center rounded-full border-2 transition-colors ${
                    done || current
                      ? 'border-marius-red bg-marius-red text-marius-white'
                      : 'border-marius-cream-warm bg-marius-white text-marius-gray'
                  } ${current ? 'animate-pulse-slow' : ''}`}
                >
                  <Icon size={16} />
                </span>
                <div className="leading-tight">
                  <p
                    className={`text-xs font-semibold sm:mt-1 ${
                      done || current ? 'text-marius-charcoal' : 'text-marius-gray'
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-[11px] text-marius-gray">{step.time}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-marius-cream-warm pt-5">
        {businessData.delivery.features.map((f) => (
          <span
            key={f}
            className="chip border border-marius-cream-warm bg-marius-cream text-marius-charcoal"
          >
            <ShieldCheck size={12} className="text-marius-red" /> {f}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function DirectDeliverySection() {
  return (
    <section id="delivery" className="section bg-marius-white">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow">
              <Bike size={12} /> Direct delivery · Marius bikes
            </span>
            <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
              Skip the apps. Order directly from Marius.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-marius-gray sm:text-lg">
              Marius runs its own delivery on bikes — which means lower fees,
              better food temperature, and a faster ride from kitchen to door.
              Order direct on the site, on WhatsApp, or by phone.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Bike, label: 'By bike' },
                { icon: ShieldCheck, label: 'No-contact' },
                { icon: MapPin, label: 'Pickup too' },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.label}
                    className="flex flex-col items-center gap-1 rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-3 text-center"
                  >
                    <Icon size={18} className="text-marius-red" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-marius-charcoal">
                      {b.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {businessData.delivery.channels.map((c) => (
            <ChannelCard key={c.title} channel={c} />
          ))}
        </div>

        <div className="mt-10">
          <Tracker />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#menu" className="btn-primary">
            <ShoppingBag size={16} /> Order Direct
          </a>
          <a
            href={waLink('Hello Marius, I would like to place a delivery order.')}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp"
          >
            <MessageCircle size={16} /> WhatsApp Order
          </a>
          <a href={telLink()} className="btn-call">
            <Phone size={16} /> {businessData.contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
