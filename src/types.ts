export interface StageMilestone {
  month: string;
  headline: string;
  detail: string;
}

export interface Stage {
  id: string;
  token: string;
  window: string;
  title: string;
  kicker: string;
  image: string;
  body: string;
  points: string[];
  hardwareLevel: string;
  intelligenceType: string;
  immersionScore: number;
  syncLevel: string;
  milestones: StageMilestone[];
}

export interface House {
  name: string;
  role: string;
  note: string;
}

export interface HeadsetFeature {
  title: string;
  body: string;
}

export interface Room {
  title: string;
  image: string;
  copy: string;
  videoStartTime?: number;
  videoEndTime?: number;
}

export interface DigitalTwinPoint {
  title: string;
  body: string;
}

export interface ContentMetric {
  name: string;
  pct: number;
}

export interface EngagementPoint {
  t: string;
  v: number;
}

export interface AskStep {
  n: string;
  title: string;
  body: string;
}

export interface VisionBoard {
  src: string;
  alt: string;
}
