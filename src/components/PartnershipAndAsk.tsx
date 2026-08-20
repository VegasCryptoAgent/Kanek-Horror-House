import React from 'react';
import { ScanLine, Cpu, MapPin } from 'lucide-react';
import { SectionContainer, SectionLabel } from './Common';
import { askSteps } from '../data';

export function PartnershipSection() {
  const pillars = [
    {
      icon: ScanLine,
      t: 'Not an app',
      d: 'An operating system for reality. Stage 1 uses the camera already in the guest’s pocket — zero download, zero disruption to the floor.',
    },
    {
      icon: Cpu,
      t: 'The crowd is a network',
      d: 'Identity, rules, AI, content, analytics, and rewards in one cloud. Ticketing, POS, CRM, lighting, SFX, and actor devices plug in.',
    },
    {
      icon: MapPin,
      t: 'This city',
      d: 'Strategic partnership with Black Fire Innovation at UNLV. We are already in Las Vegas. AREA15 is not a fly-in.',
    },
  ];

  return (
    <SectionContainer id="partnership" className="bg-bg-elev">
      <SectionLabel index="09">Why Kanek</SectionLabel>
      <h2 className="mt-4 max-w-3xl font-display text-3xl text-fg sm:text-5xl">
        Camera-native. Vegas-based. Built for live ops.
      </h2>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => {
          const IconComp = pillar.icon;
          return (
            <article
              key={pillar.t}
              className="border border-line bg-surface p-6"
            >
              <IconComp className="size-5 text-hud" />
              <h3 className="mt-4 font-display text-xl text-fg">{pillar.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {pillar.d}
              </p>
            </article>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="flex items-end gap-6">
          <img
            src="/stills/caretaker.jpg"
            alt="The Caretaker collectible"
            referrerPolicy="no-referrer"
            className="w-40 object-cover sm:w-56"
          />
          <div>
            <p className="text-xs tracking-widest text-gold uppercase">
              Original layer
            </p>
            <h3 className="mt-2 font-display text-2xl text-fg">
              The Caretaker
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              A Kanek-authored entity that lives on top of the house —
              collectible, objective, and a reason to hunt the floor more than
              once. IP that belongs to the destination, not the ticket stub.
            </p>
          </div>
        </div>
        <p className="self-center text-base leading-relaxed text-muted">
          Value accrues in dwell, secondary spend, return visitation,
          annual-pass attachment, actor deployment, and a new spatial media
          inventory. We do not put a fake number on a slide. We put a 90-day
          lighthouse on the floor and read the data together.
        </p>
      </div>
    </SectionContainer>
  );
}

export function AskSection() {
  return (
    <SectionContainer id="ask">
      <SectionLabel index="10">The ask</SectionLabel>
      <h2 className="mt-4 max-w-3xl font-display text-3xl text-fg sm:text-5xl">
        A 90-day lighthouse. Then the destination.
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {askSteps.map((step) => (
          <article
            key={step.n}
            className="border border-line bg-surface p-6"
          >
            <p className="font-display text-3xl text-hud">{step.n}</p>
            <h3 className="mt-3 font-display text-xl text-fg">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {step.body}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12 border border-crimson/40 bg-surface p-8 sm:p-12">
        <p className="text-xs tracking-widest text-crimson uppercase">
          Prepared for
        </p>
        <p className="mt-2 font-display text-2xl text-fg sm:text-3xl">
          Universal Destinations &amp; Experiences · New Ventures
        </p>
        <p className="mt-2 text-muted">
          Universal Horror Unleashed · AREA15 · Las Vegas
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          We are asking for a seat on the floor with ops, creative, and New
          Ventures — and an LOI to begin Stage 1 on The Exorcist: Believer. The
          film is the thesis. The outline is the plan. The next step is a
          walk-through.
        </p>
        <a
          href="https://www.kanektech.com/"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 border border-hud bg-hud-dim px-5 py-3 text-xs tracking-widest text-hud uppercase transition-colors hover:bg-hud hover:text-bg active:scale-[0.96]"
        >
          kanektech.com
        </a>
      </div>
    </SectionContainer>
  );
}
