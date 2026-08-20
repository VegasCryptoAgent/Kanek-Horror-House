import React, { useState } from 'react';
import { SectionContainer, SectionLabel } from './Common';
import { visionBoards } from '../data';

export function VisionBoardsSection() {
  const [activeBoard, setActiveBoard] = useState<string | null>(null);

  return (
    <>
      <SectionContainer className="bg-bg-elev">
        <SectionLabel index="11">Vision boards</SectionLabel>
        <h2 className="mt-4 font-display text-3xl text-fg sm:text-5xl">
          Source maps
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted">
          The original Kanek boards this proposal is built from — four-stage
          roadmap and headset experience for The Exorcist house.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {visionBoards.map((board) => (
            <button
              key={board.src}
              type="button"
              onClick={() => setActiveBoard(board.src)}
              className="overflow-hidden border border-line text-left transition-opacity hover:opacity-90 active:scale-[0.99] cursor-pointer"
            >
              <img
                src={board.src}
                alt={board.alt}
                referrerPolicy="no-referrer"
                className="w-full"
              />
            </button>
          ))}
        </div>
      </SectionContainer>

      {activeBoard && (
        <button
          type="button"
          className="no-print lightbox-scrim fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 cursor-pointer"
          onClick={() => setActiveBoard(null)}
          aria-label="Close board"
        >
          <img
            src={activeBoard}
            alt=""
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full object-contain"
          />
        </button>
      )}
    </>
  );
}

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
