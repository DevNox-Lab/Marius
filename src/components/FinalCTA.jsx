import { motion } from 'framer-motion';
import { CalendarCheck, MessageCircle, ShoppingBag } from 'lucide-react';
import { waLink } from '../data/businessData';

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-marius-red text-marius-white">
      <div className="pointer-events-none absolute inset-0 bg-marius-grain [background-size:14px_14px] opacity-25" />
      <div className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-marius-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-marius-red-soft/40 blur-3xl" />

      <div className="container-page relative py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-marius-white/30 bg-marius-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-marius-white/90 backdrop-blur">
            Ready when you are
          </span>
          <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl lg:text-6xl">
            Order delivery or reserve your table at Marius today.
          </h2>
          <p className="mt-4 text-base text-marius-white/85 sm:text-lg">
            Turn every promo view into an order, reservation, or visit.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#delivery"
              className="btn bg-marius-white text-marius-red shadow-glow hover:bg-marius-cream hover:-translate-y-0.5"
            >
              <ShoppingBag size={16} /> Order Delivery
            </a>
            <a
              href="#reservations"
              className="btn border border-marius-white/60 bg-transparent text-marius-white hover:bg-marius-white hover:text-marius-red"
            >
              <CalendarCheck size={16} /> Reserve a Table
            </a>
            <a
              href={waLink('Hello Marius, I would like to order or reserve a table.')}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
