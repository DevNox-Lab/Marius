import { useState } from 'react';
import { businessData } from '../data/businessData';

const LOGO_SRC = '/marius-logo.png';

export default function Logo({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
}) {
  const [errored, setErrored] = useState(false);
  const isLight = variant === 'light';

  const dims =
    size === 'lg'
      ? 'h-12 w-12 sm:h-14 sm:w-14'
      : size === 'sm'
      ? 'h-9 w-9'
      : 'h-11 w-11';

  return (
    <a href="#top" className="group inline-flex items-center gap-2.5">
      <span
        className={`relative grid ${dims} flex-shrink-0 place-items-center overflow-hidden rounded-xl bg-marius-red shadow-soft transition-transform duration-300 group-hover:scale-105`}
      >
        {!errored ? (
          <img
            src={LOGO_SRC}
            alt={`${businessData.name} ${businessData.tagline}`}
            className="h-full w-full object-cover"
            onError={() => setErrored(true)}
          />
        ) : (
          <span className="font-serif text-xl font-bold text-marius-white">M</span>
        )}
      </span>

      {showWordmark && (
        <span className="leading-tight">
          <span
            className={`block font-serif text-xl font-bold ${
              isLight ? 'text-marius-white' : 'text-marius-charcoal'
            }`}
          >
            {businessData.name}
          </span>
          <span
            className={`block text-[11px] uppercase tracking-[0.22em] ${
              isLight ? 'text-marius-white/70' : 'text-marius-gray'
            }`}
          >
            {businessData.tagline}
          </span>
        </span>
      )}
    </a>
  );
}
