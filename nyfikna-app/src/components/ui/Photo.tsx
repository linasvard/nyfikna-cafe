import Icon from './Icon';
import { useState } from 'react';

function Photo({
  image,
  alt,
  className,
  eager = false,
}: {
  image: string;
  alt: string;
  className: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-honey ${className}`}>
      {failed ? (
        <div
          className="absolute inset-0 grid place-content-center justify-items-center gap-3 p-5 text-center text-sm"
          role="img"
          aria-label={alt}>
          <Icon name="cup" size={32} />
          <span>Bilden kunde inte visas</span>
        </div>
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}images/${image}.webp`}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default Photo;
