import React from 'react';
import { Box, MapPin, Hand, Share2, Lock, Eye } from 'lucide-react';
import { SectionContainer, SectionLabel } from './Common';
import { houses, headsetFeatures } from '../data';

export function ExorcistSection() {
  return (
    <SectionContainer id="exorcist">
      <SectionLabel index="04">Lighthouse</SectionLabel>
      <h2 className="mt-4 max-w-3xl font-display text-3xl text-fg sm:text-5xl">
        The Exorcist is the lighthouse. Then every house.
      </h2>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        Highest-recognition contemporary IP in the four-house set. A seven-beat
        spatial narrative that already wants to be a system. We prove the
        platform here, then clone the pattern.
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {houses.map((house) => (
          <article
            key={house.name}
            className="border border-line bg-surface p-6"
          >
            <p
              className={`text-xs tracking-widest uppercase ${
                house.role === 'Lighthouse' ? 'text-hud' : 'text-muted'
              }`}
            >
              {house.role}
            </p>
            <h3 className="mt-2 font-display text-xl text-fg">{house.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {house.note}
            </p>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}

const headsetIcons = [Box, MapPin, Hand, Share2, Lock];

export function HeadsetSection() {
  return (
    <SectionContainer className="bg-bg-elev">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionLabel index="05">Headset experience</SectionLabel>
          <h2 className="mt-4 font-display text-3xl text-fg sm:text-5xl">
            See more. Know more. Experience more.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Real-time spatial awareness, contextual content, and hands-free
            interaction deliver the right information at the right place —
            creating moments that are more engaging, more personal, and more
            unforgettable.
          </p>
          <ul className="mt-8 space-y-6">
            {headsetFeatures.map((feature, idx) => {
              const IconComp = headsetIcons[idx] || Eye;
              return (
                <li key={feature.title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center border border-line text-hud">
                    <IconComp className="size-4" />
                  </span>
                  <div>
                    <p className="font-medium text-fg">{feature.title}</p>
                    <p className="mt-1 text-sm text-muted">{feature.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative">
          <img
            src="/stills/glasses.jpg"
            alt="Guest wearing spatial glasses in the house"
            referrerPolicy="no-referrer"
            className="aspect-square w-full object-cover"
          />
          <div className="absolute right-4 bottom-4 left-4 border border-hud/40 bg-bg/80 p-4 backdrop-blur-sm">
            <p className="text-xs tracking-widest text-hud uppercase">
              Entity detected
            </p>
            <p className="mt-1 font-display text-lg text-fg">
              The Caretaker · 12m
            </p>
            <p className="text-xs text-muted">
              Objective — find the Caretaker · Team 3/4
            </p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
