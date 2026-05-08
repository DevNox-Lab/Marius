import { motion } from 'framer-motion';
import {
  ArrowRight,
  Facebook,
  Heart,
  Instagram,
  MessageSquare,
} from 'lucide-react';
import { businessData } from '../data/businessData';
import { images } from '../data/images';
import { useInstagramFeed } from '../hooks/useInstagramFeed';
import SmartImage from './SmartImage';

const ThreadsIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16.04 11.27c-.07-.04-.15-.07-.22-.1-.13-2.42-1.46-3.81-3.66-3.82h-.03c-1.32 0-2.41.56-3.09 1.59l1.21.83c.5-.76 1.29-.92 1.88-.92h.02c.74 0 1.31.22 1.66.65.26.31.43.74.51 1.27-.6-.1-1.25-.13-1.94-.09-1.95.11-3.21 1.25-3.13 2.83.04.8.44 1.49 1.12 1.94.58.38 1.32.57 2.1.53 1.03-.06 1.84-.45 2.4-1.16.43-.54.7-1.24.83-2.13.5.3.87.7 1.07 1.18.34.79.36 2.1-.71 3.16-.94.93-2.06 1.34-3.76 1.35-1.88-.01-3.31-.62-4.24-1.8-.87-1.11-1.32-2.71-1.34-4.76.02-2.05.47-3.65 1.34-4.76.93-1.18 2.36-1.78 4.24-1.8 1.89.01 3.34.62 4.32 1.81.48.59.84 1.32 1.07 2.18l1.4-.37c-.28-1.06-.74-1.99-1.36-2.76-1.25-1.53-3.08-2.31-5.42-2.32h-.01c-2.34.02-4.14.8-5.36 2.33C5.65 7.88 5.07 9.83 5.05 12.16v.05c.02 2.34.6 4.29 1.74 5.79 1.21 1.53 3.02 2.31 5.36 2.33h.01c2.08-.01 3.55-.56 4.76-1.78 1.59-1.59 1.54-3.59 1.02-4.81-.38-.89-1.1-1.61-2.06-2.07z" />
  </svg>
);

function InstagramCard() {
  const ig = businessData.social.instagram;
  const { posts, source, loading } = useInstagramFeed(9);

  const sourceBadge =
    source === 'graph'
      ? 'Live · Instagram Graph API'
      : source === 'behold'
      ? 'Live · Behold.so feed'
      : 'Preview · Connect feed for live posts';

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-marius-cream-warm px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-tr from-[#feda75] via-[#fa7e1e] to-[#d62976] text-white">
            <Instagram size={16} />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-marius-charcoal">
              {ig.handle}
            </p>
            <p className="text-[11px] text-marius-gray">
              {ig.followers} followers · Mohammédia
            </p>
          </div>
        </div>
        <a
          href={ig.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-marius-red px-3 py-1.5 text-[11px] font-semibold text-marius-white"
        >
          Follow
        </a>
      </div>

      <div className="grid grid-cols-3 gap-1 p-1">
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.permalink || ig.url}
            target="_blank"
            rel="noreferrer"
            title={post.caption || 'Instagram post'}
            className="group relative block"
          >
            <SmartImage
              src={post.image}
              alt={post.caption || 'Instagram post by Marius'}
              className="aspect-square w-full overflow-hidden rounded-md"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-marius-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              {post.caption && (
                <span className="pointer-events-none absolute inset-x-1 bottom-1 line-clamp-2 rounded bg-marius-charcoal/60 px-1.5 py-0.5 text-[9px] font-medium text-marius-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  {post.caption}
                </span>
              )}
            </SmartImage>
          </a>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-marius-cream-warm px-4 py-2.5 text-[11px] text-marius-gray">
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              source === 'fallback' ? 'bg-marius-gray-soft' : 'animate-pulse bg-emerald-500'
            }`}
          />
          {loading ? 'Loading Instagram…' : sourceBadge}
        </span>
        <a
          href={ig.url}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-marius-red hover:text-marius-red-deep"
        >
          View profile
        </a>
      </div>
    </div>
  );
}

function FacebookCard() {
  const fb = businessData.social.facebook;
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-marius-cream-warm px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1877F2] text-white">
            <Facebook size={16} />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-marius-charcoal">
              {businessData.name} {businessData.tagline}
            </p>
            <p className="text-[11px] text-marius-gray">
              {fb.followers} followers
            </p>
          </div>
        </div>
        <a
          href={fb.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[#1877F2] px-3 py-1.5 text-[11px] font-semibold text-white"
        >
          Like Page
        </a>
      </div>
      <div className="p-4">
        <SmartImage
          src={images.social.facebookPromo}
          alt="Family Sharing Meal at Marius"
          className="aspect-[16/10] w-full rounded-xl"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-marius-charcoal/75 via-marius-charcoal/15 to-transparent" />
          <span className="absolute left-3 top-3 rounded-full bg-marius-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-marius-red">
            Promo
          </span>
          <p className="absolute bottom-3 left-3 right-3 font-serif text-lg text-marius-white drop-shadow">
            Family Sharing Meal — order direct, delivered by Marius bikes.
          </p>
        </SmartImage>
        <p className="mt-3 text-sm text-marius-charcoal">
          Order direct from Marius for the weekend — full family meal, dessert,
          and coffee included.
        </p>
        <div className="mt-3 flex items-center gap-4 text-[11px] text-marius-gray">
          <span>248 likes</span>
          <span>32 comments</span>
          <span>14 shares</span>
        </div>
      </div>
    </div>
  );
}

function ThreadsCard() {
  const th = businessData.social.threads;
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-marius-cream-warm px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-marius-charcoal text-white">
            <ThreadsIcon className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-marius-charcoal">
              {th.handle}
            </p>
            <p className="text-[11px] text-marius-gray">
              {th.followers} followers
            </p>
          </div>
        </div>
        <a
          href={th.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-marius-charcoal px-3 py-1.5 text-[11px] font-semibold text-white"
        >
          Follow
        </a>
      </div>
      <div className="space-y-3 p-4">
        <div className="rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-3">
          <p className="text-sm text-marius-charcoal">
            Brunch on the rooftop today — coffee, fresh juices, and the new
            board. See you upstairs.
          </p>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-marius-gray">
            <MessageSquare size={12} /> 38 replies · 124 likes
          </div>
        </div>
        <div className="rounded-2xl border border-marius-cream-warm bg-marius-cream/40 p-3">
          <p className="text-sm text-marius-charcoal">
            Late night? Marius is open until 11:30 PM and our bikes deliver
            anywhere in Mohammédia.
          </p>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-marius-gray">
            <MessageSquare size={12} /> 21 replies · 89 likes
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SocialProofSection() {
  return (
    <section className="section gradient-cream">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="eyebrow">
              <Heart size={12} /> Social proof
            </span>
            <h2 className="mt-4 font-serif text-3xl text-marius-charcoal sm:text-4xl lg:text-5xl">
              Turn followers into direct customers.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-marius-gray sm:text-lg">
              Marius already has thousands of followers across Instagram,
              Facebook, and Threads. A dedicated site captures that attention
              and converts it into orders and reservations — not just likes.
            </p>
          </div>
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <a
              href={businessData.social.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <Instagram size={16} /> Follow Marius
            </a>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-10 grid gap-5 lg:grid-cols-3"
        >
          {[InstagramCard, FacebookCard, ThreadsCard].map((C, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              <C />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-marius-gray">
          <a
            href={businessData.social.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-marius-charcoal hover:text-marius-red"
          >
            Instagram <ArrowRight size={14} />
          </a>
          <span className="text-marius-gray-soft">·</span>
          <a
            href={businessData.social.facebook.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-marius-charcoal hover:text-marius-red"
          >
            Facebook <ArrowRight size={14} />
          </a>
          <span className="text-marius-gray-soft">·</span>
          <a
            href={businessData.social.threads.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-marius-charcoal hover:text-marius-red"
          >
            Threads <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
