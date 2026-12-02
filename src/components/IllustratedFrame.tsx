import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface IllustratedFrameProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export const IllustratedFrame: React.FC<IllustratedFrameProps> = ({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [errored, setErrored] = useState(false);

  return (
    <figure className={`overflow-hidden rounded-3xl border-2 border-[#0F172A]/15 bg-white shadow-sm ${className}`}>
      <div className={`relative w-full overflow-hidden bg-[#D1FAE5]/40 ${aspectClass}`}>
        {!errored ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setErrored(true)}
            className="h-full w-full object-cover transition-transform duration-300"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#D1FAE5] via-[#FEF3C7] to-[#DBEAFE] p-6 text-center"
          >
            <Compass className="h-10 w-10 text-[#047857]" aria-hidden="true" />
            <p className="max-w-xs font-display text-base font-bold text-[#0F172A]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-[#0F172A]/10 bg-white px-4 py-3 text-xs font-semibold text-[#334155]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
