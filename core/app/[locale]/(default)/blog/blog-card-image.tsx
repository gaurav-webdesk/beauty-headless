'use client';

import Link from 'next/link';
import { useState } from 'react';

const Placeholder = () => (
  <div className="beauty-blog-card__img-placeholder" aria-hidden>
    <svg
      viewBox="0 0 160 100"
      xmlns="http://www.w3.org/2000/svg"
      className="beauty-blog-card__img-placeholder-icon"
    >
      <rect width="160" height="100" fill="none" />
      <circle cx="60" cy="40" r="12" fill="currentColor" opacity="0.18" />
      <path d="M10 80 L50 45 L80 68 L110 38 L150 80Z" fill="currentColor" opacity="0.12" />
    </svg>
  </div>
);

interface Props {
  href: string;
  src: string | null;
  alt: string;
}

export function BlogCardImage({ href, src, alt }: Props) {
  const [errored, setErrored] = useState(false);

  return (
    <Link href={href} className="beauty-blog-card__img-wrap" tabIndex={-1}>
      {src && !errored ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="beauty-blog-card__img"
          onError={() => setErrored(true)}
        />
      ) : (
        <Placeholder />
      )}
    </Link>
  );
}
