import React from 'react';
import { motion } from 'motion/react';
import { SectionContainer, SectionLabel } from './Common';
import { stages } from '../data';
import { StagesTimeline } from './StagesTimeline';

export function ThesisSection() {
  return (
    <SectionContainer>
      <div>
        <SectionLabel index="02">The thesis</SectionLabel>
        <h2 className="mt-4 max-w-4xl font-display text-3xl text-fg sm:text-5xl">
          From physical world to phygital reality.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Not an app. Not a tool. An operating system for the floor. One platform.
          Any device. Infinite fear — and a reason to come back.
        </p>
      </div>
      <div className="mt-12 overflow-hidden border border-line">
        <img
          src="/stills/twin.jpg"
          alt="Holographic digital twin of the haunted house"
          referrerPolicy="no-referrer"
          className="aspect-video w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>
    </SectionContainer>
  );
}

const stageBadgeStyles: Record<string, string> = {
  'stage-1': 'text-stage-1 border-stage-1',
  'stage-2': 'text-stage-2 border-stage-2',
  'stage-3': 'text-stage-3 border-stage-3',
  'stage-4': 'text-stage-4 border-stage-4',
};

export function StagesSection() {
  return (
    <SectionContainer id="stages" className="bg-bg-elev">
      <div>
        <SectionLabel index="03">Four-stage rollout</SectionLabel>
        <h2 className="mt-4 max-w-3xl font-display text-3xl text-fg sm:text-5xl">
          Start in the pocket. End with a house that thinks.
        </h2>
      </div>

      {/* Interactive Visual Timeline Component */}
      <div>
        <StagesTimeline />
      </div>

      {/* Grid of Stage Detail Cards */}
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {stages.map((stage, idx) => (
          <article
            key={stage.id}
            className="group overflow-hidden border border-line bg-surface transition-all duration-300 hover:border-fg/30 hover:-translate-y-1"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={stage.image}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
              <span
                className={`absolute top-4 left-4 border bg-bg/70 px-3 py-1 text-xs tracking-widest uppercase backdrop-blur-sm ${
                  stageBadgeStyles[stage.token] || ''
                }`}
              >
                Stage {stage.id} · {stage.window}
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl text-fg">{stage.title}</h3>
                <span className="font-display text-sm text-muted">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-1 text-xs tracking-widest text-gold uppercase">
                {stage.kicker}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {stage.body}
              </p>
              <ul className="mt-5 space-y-2">
                {stage.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-fg">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-hud" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
