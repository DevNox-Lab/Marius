import { useState } from 'react';

/**
 * Image with a graceful gradient fallback if the URL fails (or none was provided).
 * Renders inside a relatively-positioned wrapper so it can layer with overlays.
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  fallbackClassName = 'gradient-food',
  loading = 'lazy',
  children,
}) {
  const [errored, setErrored] = useState(false);
  const showImage = src && !errored;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setErrored(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className={`absolute inset-0 ${fallbackClassName}`} />
      )}
      {children}
    </div>
  );
}
