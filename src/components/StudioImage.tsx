import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  containerClassName?: string;
}

export function StudioImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`${containerClassName} bg-[#ECEAE4] border border-[#DEDAD0] flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-7 h-7 text-[#71717A] mb-2" strokeWidth={1.5} />
        <span className="text-sm font-medium text-[#27272A]">
          {title ?? alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`${containerClassName} relative overflow-hidden bg-[#ECEAE4]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
