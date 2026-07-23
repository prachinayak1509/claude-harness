import { useState } from "react";

const FALLBACK_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23e8dcc8'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%233d2b1f' font-family='sans-serif' font-size='18'%3EPhoto coming soon%3C/text%3E%3C/svg%3E";

type Props = {
  src: string | null | undefined;
  alt: string;
  className?: string;
};

export default function CafeImage({ src, alt, className }: Props) {
  const [errored, setErrored] = useState(false);
  const resolved = !src || errored ? FALLBACK_SRC : src;

  return (
    <img
      src={resolved}
      alt={alt}
      loading="lazy"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
