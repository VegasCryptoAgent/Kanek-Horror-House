import React from 'react';
import { FilmSection } from './components/FilmSection';
import { HeroIntro, OpportunitySection } from './components/OpportunitySection';
import { ThesisSection, StagesSection } from './components/ThesisAndStages';
import { ExorcistSection, HeadsetSection } from './components/ExorcistAndHeadset';
import { RoomsSection, DigitalTwinSection } from './components/RoomsAndDigitalTwin';
import { IntelligenceSection } from './components/IntelligenceSection';
import { PartnershipSection, AskSection } from './components/PartnershipAndAsk';
import { Footer } from './components/VisionBoardsAndFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="grain" aria-hidden="true" />
      <main>
        <FilmSection />
        <HeroIntro />
        <OpportunitySection />
        <ThesisSection />
        <StagesSection />
        <ExorcistSection />
        <HeadsetSection />
        <RoomsSection />
        <DigitalTwinSection />
        <IntelligenceSection />
        <PartnershipSection />
        <AskSection />
      </main>
      <Footer />
    </div>
  );
}
