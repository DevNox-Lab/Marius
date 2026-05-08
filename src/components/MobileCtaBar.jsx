import { CalendarCheck, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { telLink, waLink } from '../data/businessData';

export default function MobileCtaBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-marius-cream-warm bg-marius-white/95 shadow-[0_-8px_24px_-12px_rgba(28,24,22,0.18)] backdrop-blur lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-md items-stretch gap-1.5 px-2 py-2 sm:gap-2 sm:px-3">
        <a
          href="#delivery"
          aria-label="Order delivery"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl bg-marius-red px-1 py-1.5 text-marius-white"
        >
          <ShoppingBag size={18} />
          <span className="text-[10px] font-semibold sm:text-[11px]">Order</span>
        </a>
        <a
          href={waLink('Hello Marius, I would like to place an order.')}
          target="_blank"
          rel="noreferrer"
          aria-label="Order on WhatsApp"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl bg-[#25D366] px-1 py-1.5 text-white"
        >
          <MessageCircle size={18} />
          <span className="text-[10px] font-semibold sm:text-[11px]">WhatsApp</span>
        </a>
        <a
          href="#reservations"
          aria-label="Reserve a table"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl border border-marius-red px-1 py-1.5 text-marius-red"
        >
          <CalendarCheck size={18} />
          <span className="text-[10px] font-semibold sm:text-[11px]">Reserve</span>
        </a>
        <a
          href={telLink()}
          aria-label="Call Marius"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl bg-marius-charcoal px-1 py-1.5 text-marius-white"
        >
          <Phone size={18} />
          <span className="text-[10px] font-semibold sm:text-[11px]">Call</span>
        </a>
      </div>
    </div>
  );
}
