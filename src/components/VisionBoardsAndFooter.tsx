import React from 'react';

export function Footer() {
  const platforms = [
    'Phones',
    'Tablets',
    'Smart glasses',
    'Wearables',
    'AR / VR',
  ];

  return (
    <footer className="border-t border-line px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-xl tracking-widest text-fg">KANEK</p>
          <p className="mt-2 text-sm text-muted">
            Experience Platform · From physical world to phygital reality.
          </p>
          <p className="mt-1 text-xs tracking-widest text-gold uppercase">
            Confidential · August 2026
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs tracking-widest text-muted uppercase">
          {platforms.map((platform) => (
            <span key={platform}>{platform}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
