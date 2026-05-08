import { useEffect, useState } from 'react';
import { businessData } from '../data/businessData';
import { images } from '../data/images';

/**
 * Fetches the Instagram feed for the configured business.
 *
 * Instagram does NOT allow anonymous client-side fetching of a public profile's feed.
 * The browser-only path is one of:
 *
 *   1. Behold.so (recommended for demos): the business connects their IG account at
 *      behold.so once and gets a feed ID. Set VITE_BEHOLD_FEED_ID in .env.local
 *      and this hook will fetch https://feeds.behold.so/{id} (CORS-enabled, no token).
 *
 *   2. Instagram Graph API access token: long-lived token from the IG Business
 *      account's Facebook Page. Set VITE_INSTAGRAM_TOKEN in .env.local.
 *
 * If neither is set (or the request fails), the hook returns a curated set of
 * Instagram-style placeholder posts so the section still looks polished.
 *
 * @param {number} limit max number of posts to return
 * @returns {{ posts: Array<{id, image, caption, permalink, timestamp}>, source: string, loading: boolean, error: Error | null }}
 */
export function useInstagramFeed(limit = 9) {
  const [state, setState] = useState({
    posts: images.instagramFallback.slice(0, limit).map((p) => ({
      ...p,
      permalink: businessData.social.instagram.url,
      timestamp: null,
    })),
    source: 'fallback',
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const beholdId = import.meta.env.VITE_BEHOLD_FEED_ID;
      const token = import.meta.env.VITE_INSTAGRAM_TOKEN;

      try {
        if (beholdId) {
          const res = await fetch(`https://feeds.behold.so/${beholdId}`);
          if (!res.ok) throw new Error(`Behold feed responded ${res.status}`);
          const data = await res.json();
          const items = Array.isArray(data) ? data : data.posts || [];
          const posts = items.slice(0, limit).map((item) => ({
            id: item.id || item.code || item.permalink,
            image: item.sizes?.medium?.mediaUrl || item.mediaUrl || item.thumbnailUrl,
            caption: (item.caption || item.prunedCaption || '').slice(0, 120),
            permalink: item.permalink || businessData.social.instagram.url,
            timestamp: item.timestamp || null,
          })).filter((p) => p.image);

          if (!cancelled && posts.length) {
            setState({ posts, source: 'behold', loading: false, error: null });
            return;
          }
        }

        if (token) {
          const url = `https://graph.instagram.com/me/media?fields=id,media_type,media_url,thumbnail_url,permalink,caption,timestamp&access_token=${encodeURIComponent(token)}&limit=${limit}`;
          const res = await fetch(url);
          if (!res.ok) throw new Error(`IG Graph API responded ${res.status}`);
          const data = await res.json();
          const posts = (data.data || [])
            .map((m) => ({
              id: m.id,
              image: m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url,
              caption: (m.caption || '').slice(0, 120),
              permalink: m.permalink,
              timestamp: m.timestamp,
            }))
            .filter((p) => p.image)
            .slice(0, limit);

          if (!cancelled && posts.length) {
            setState({ posts, source: 'graph', loading: false, error: null });
            return;
          }
        }

        if (!cancelled) {
          setState((s) => ({ ...s, loading: false }));
        }
      } catch (err) {
        if (!cancelled) {
          setState((s) => ({ ...s, loading: false, error: err }));
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return state;
}
