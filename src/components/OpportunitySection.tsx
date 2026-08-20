import React from 'react';
import { SectionContainer, SectionLabel } from './Common';

export function HeroIntro() {
  return (
    <SectionContainer>
      <SectionLabel index="00">Confidential strategic proposal</SectionLabel>
      <h2 className="mt-4 max-w-4xl font-display text-4xl text-fg sm:text-6xl">
        The scare is the product.
        <span className="block text-muted">Memory is the business.</span>
      </h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          Universal Horror Unleashed is already the most ambitious year-round
          horror destination in the world. Four houses. Four lands. Food, drink,
          live, merch. The physical product is finished. The compounding layer
          is not.
        </p>
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          Kanek is the operating system for that layer — a camera-native,
          device-agnostic platform that gives every object, room, and guest a
          persistent digital identity. The house knows you. The crowd becomes a
          network. Every visit is a new cut of the same film.
        </p>
      </div>
    </SectionContainer>
  );
}

export function OpportunitySection() {
  const stats = [
    { k: 'Opened', v: 'Aug 2025', d: 'AREA15 Zone 2, Las Vegas' },
    {
      k: 'Houses',
      v: 'Four IPs',
      d: 'Exorcist · Chainsaw · Monsters · Scarecrow',
    },
    { k: 'Format', v: 'Year-round', d: 'Unlike seasonal HHN' },
    {
      k: 'Gap',
      v: 'No twin',
      d: 'No persistent guest identity on the floor',
    },
  ];

  return (
    <SectionContainer id="opportunity" className="bg-bg-elev">
      <SectionLabel index="01">The opportunity</SectionLabel>
      <h2 className="mt-4 max-w-3xl font-display text-3xl text-fg sm:text-5xl">
        A year-round haunt with a seasonal memory.
      </h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.k}
            className="border border-line bg-surface p-6"
          >
            <p className="text-xs tracking-widest text-gold uppercase">
              {stat.k}
            </p>
            <p className="mt-3 font-display text-2xl text-fg">{stat.v}</p>
            <p className="mt-2 text-sm text-muted">{stat.d}</p>
          </article>
        ))}
      </div>
      <p className="mt-10 max-w-3xl text-base leading-relaxed text-muted">
        Guests already carry the sensor. Six and a half billion smartphone
        cameras. Stage 1 needs no new hardware and no app download — Kanek’s
        native strength. Stages 2 through 4 grow that same identity onto
        glasses, wearables, and a living digital twin of the destination. Vegas
        is home field. AREA15 is the room.
      </p>
    </SectionContainer>
  );
}
