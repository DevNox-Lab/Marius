import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import { businessData, formatMad, waLink } from '../data/businessData';
import SmartImage from './SmartImage';

const labelStyles = {
  Popular: 'bg-marius-red text-marius-white',
  Signature: 'bg-marius-charcoal text-marius-white',
  Delivery: 'bg-marius-gold/20 text-marius-charcoal border border-marius-gold/40',
  Brunch: 'bg-marius-cream-warm text-marius-charcoal',
  Vegan: 'bg-emerald-100 text-emerald-800',
  Vegetarian: 'bg-lime-100 text-lime-800',
  Cocktail: 'bg-rose-100 text-rose-800',
  Kids: 'bg-sky-100 text-sky-800',
  Family: 'bg-amber-100 text-amber-800',
  Lunch: 'bg-marius-cream-warm text-marius-charcoal',
  Dinner: 'bg-marius-charcoal/10 text-marius-charcoal',
};

function ItemImage({ name, src }) {
  return (
    <SmartImage src={src} alt={name} className="h-36 w-full rounded-xl sm:h-40">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-marius-charcoal/75 via-marius-charcoal/10 to-transparent" />
      <div className="absolute inset-0 flex items-end p-3">
        <span className="font-serif text-base text-marius-white drop-shadow">
          {name}
        </span>
      </div>
    </SmartImage>
  );
}

function MenuCard({ item, onAdd }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.25 }}
      className="card flex h-full flex-col overflow-hidden p-4"
    >
      <ItemImage name={item.name} src={item.image} />

      <div className="mt-4 flex flex-wrap gap-1.5">
        {item.labels.map((l) => (
          <span
            key={l}
            className={`chip ${labelStyles[l] || 'bg-marius-cream text-marius-charcoal'}`}
          >
            {l}
          </span>
        ))}
      </div>

      <h3 className="mt-3 font-serif text-lg leading-tight text-marius-charcoal">
        {item.name}
      </h3>
      <p className="mt-1 line-clamp-2 text-sm text-marius-gray">
        {item.description}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <span className="font-serif text-lg font-semibold text-marius-red">
          {formatMad(item.price)}
        </span>
        <button
          onClick={() => onAdd(item)}
          className="btn-primary px-3 py-2 text-xs"
        >
          <Plus size={14} /> Add to Order
        </button>
      </div>
    </motion.div>
  );
}

function MiniCart({ cart, onAdd, onRemove, onClear, onClose, open }) {
  const total = cart.reduce((acc, l) => acc + l.item.price * l.qty, 0);
  const count = cart.reduce((a, l) => a + l.qty, 0);

  if (!cart.length || !open) return null;

  const message =
    `Hello Marius, I'd like to order:\n` +
    cart
      .map((l) => `• ${l.qty}× ${l.item.name} — ${formatMad(l.item.price * l.qty)}`)
      .join('\n') +
    `\nTotal: ${formatMad(total)}`;

  return (
    <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5rem)] z-40 px-3 lg:bottom-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        className="mx-auto max-w-2xl rounded-2xl border border-marius-cream-warm bg-marius-white shadow-glow"
      >
        <div className="flex items-center justify-between gap-3 border-b border-marius-cream-warm px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-marius-red text-marius-white">
              <ShoppingBag size={14} />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-marius-charcoal">
                Your order ({count} item{count > 1 ? 's' : ''})
              </p>
              <p className="text-[11px] text-marius-gray">
                Estimated delivery {businessData.delivery.eta} · By Marius bikes
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Hide cart"
            className="grid h-8 w-8 place-items-center rounded-lg text-marius-gray hover:bg-marius-cream"
          >
            <X size={16} />
          </button>
        </div>

        <ul className="max-h-48 overflow-y-auto px-4 py-2 scrollbar-thin">
          {cart.map((line) => (
            <li
              key={line.item.id}
              className="flex items-center justify-between gap-3 py-1.5 text-sm"
            >
              <span className="truncate font-medium text-marius-charcoal">
                {line.item.name}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onRemove(line.item)}
                  className="grid h-7 w-7 place-items-center rounded-md border border-marius-cream-warm text-marius-charcoal hover:bg-marius-cream"
                  aria-label="Remove one"
                >
                  <Minus size={12} />
                </button>
                <span className="w-6 text-center text-sm font-semibold">
                  {line.qty}
                </span>
                <button
                  onClick={() => onAdd(line.item)}
                  className="grid h-7 w-7 place-items-center rounded-md border border-marius-cream-warm text-marius-charcoal hover:bg-marius-cream"
                  aria-label="Add one"
                >
                  <Plus size={12} />
                </button>
                <span className="ml-2 w-16 text-right text-sm font-semibold text-marius-red">
                  {formatMad(line.item.price * line.qty)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 border-t border-marius-cream-warm px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-marius-gray">Subtotal</span>
            <span className="font-serif text-lg font-semibold text-marius-charcoal">
              {formatMad(total)}
            </span>
            <button
              onClick={onClear}
              className="ml-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-marius-gray hover:text-marius-red"
            >
              <Trash2 size={12} /> Clear
            </button>
          </div>
          <a
            href={waLink(message)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <ShoppingBag size={14} /> Send order on WhatsApp
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function MenuSection() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(true);

  const items = useMemo(() => {
    return businessData.menu.items.filter((it) => {
      const inCategory = active === 'All' || it.category === active;
      const q = query.trim().toLowerCase();
      const inQuery =
        !q ||
        it.name.toLowerCase().includes(q) ||
        it.description.toLowerCase().includes(q) ||
        it.labels.some((l) => l.toLowerCase().includes(q));
      return inCategory && inQuery;
    });
  }, [active, query]);

  const addItem = (item) => {
    setCart((prev) => {
      const found = prev.find((l) => l.item.id === item.id);
      if (found) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { item, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeItem = (item) => {
    setCart((prev) => {
      const found = prev.find((l) => l.item.id === item.id);
      if (!found) return prev;
      if (found.qty <= 1) return prev.filter((l) => l.item.id !== item.id);
      return prev.map((l) =>
        l.item.id === item.id ? { ...l, qty: l.qty - 1 } : l
      );
    });
  };

  const cartCount = cart.reduce((a, l) => a + l.qty, 0);

  return (
    <section id="menu" className="section gradient-cream">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Utensils size={12} /> Digital menu
            </span>
            <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
              Browse, build your order, and send it in seconds.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-marius-gray sm:text-lg">
              Breakfast, brunch, lunch, dinner, burgers, Moroccan plates,
              cocktails, coffee, desserts, and family-friendly options — all
              priced in MAD and ready for direct delivery.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 lg:w-auto lg:items-end">
            <label className="relative w-full lg:max-w-sm">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-marius-gray"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search menu (burger, vegan, brunch, …)"
                className="input pl-9"
              />
            </label>
            <div className="flex items-center gap-2 text-xs text-marius-gray">
              <Clock size={12} /> ETA {businessData.delivery.eta} · By Marius bikes
            </div>
          </div>
        </div>

        <div className="-mx-1 mt-8 flex gap-2 overflow-x-auto px-1 pb-2 no-scrollbar">
          {businessData.menu.categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`flex-shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                active === c
                  ? 'bg-marius-red text-marius-white shadow-soft'
                  : 'border border-marius-cream-warm bg-marius-white text-marius-charcoal hover:border-marius-red/40 hover:text-marius-red'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((it) => (
              <MenuCard key={it.id} item={it} onAdd={addItem} />
            ))}
          </AnimatePresence>
        </div>

        {!items.length && (
          <p className="mt-10 text-center text-sm text-marius-gray">
            No items match your search. Try another category or keyword.
          </p>
        )}

        {cartCount > 0 && !cartOpen && (
          <button
            onClick={() => setCartOpen(true)}
            className="fixed bottom-[calc(env(safe-area-inset-bottom)+5.25rem)] right-4 z-40 inline-flex items-center gap-2 rounded-full bg-marius-red px-4 py-3 text-marius-white shadow-glow lg:bottom-6"
          >
            <ShoppingBag size={16} /> Show order ({cartCount})
          </button>
        )}

        <MiniCart
          cart={cart}
          open={cartOpen}
          onAdd={addItem}
          onRemove={removeItem}
          onClear={() => setCart([])}
          onClose={() => setCartOpen(false)}
        />
      </div>
    </section>
  );
}
