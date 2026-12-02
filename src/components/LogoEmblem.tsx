import React from 'react';

export const LogoEmblem: React.FC<{ className?: string }> = ({ className = 'h-9 w-9' }) => (
  <img
    src="/assets/aistudio/Icona_0ff15107.JPG"
    alt="Icona ufficiale SOCIALIADI 2056"
    className={`rounded-xl object-cover shadow-sm ${className}`}
  />
);
