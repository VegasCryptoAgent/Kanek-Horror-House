import {
  Stage,
  House,
  HeadsetFeature,
  Room,
  DigitalTwinPoint,
  ContentMetric,
  EngagementPoint,
  AskStep,
  VisionBoard,
} from './types';

export const navLinks = [
  { href: '#film', label: 'Film' },
  { href: '#opportunity', label: 'Opportunity' },
  { href: '#stages', label: 'Stages' },
  { href: '#exorcist', label: 'The Exorcist' },
  { href: '#platform', label: 'Platform' },
  { href: '#partnership', label: 'Partnership' },
  { href: '#ask', label: 'The Ask' },
];

export const stages: Stage[] = [
  {
    id: '01',
    token: 'stage-1',
    window: '0–3 months',
    title: 'Mobile-First',
    kicker: 'Scan. Discover. Engage.',
    image: '/stills/phone.jpg',
    body: 'The device is already in their pocket. Stage 1 deploys a camera-native layer across The Exorcist house — no app download, no new hardware, zero disruption to the floor. Guests scan props and environments, unlock hidden story, collect The Caretaker, and leave with a persistent identity Kanek can recognize on the next visit.',
    points: [
      'Scan props & environments',
      'Unlock hidden stories',
      'Collectibles & rewards',
      'Audio & video content',
      'Missions & achievements',
      'Real-time analytics',
    ],
    hardwareLevel: 'Zero added hardware (Guest smartphone camera)',
    intelligenceType: 'Vision QR & Web-native SLAM recognition',
    immersionScore: 40,
    syncLevel: 'Individual guest session & persistent web identity',
    milestones: [
      {
        month: 'Month 1',
        headline: 'Floor Mapping & Prop Tagging',
        detail: 'Laser scan and spatial coordinate tagging of The Exorcist: Believer house sets.',
      },
      {
        month: 'Month 2',
        headline: 'Camera Vision Web Layer',
        detail: 'Instant WebXR/Wasm computer vision runtime deployed with zero app store install.',
      },
      {
        month: 'Month 3',
        headline: 'Lighthouse Floor Launch',
        detail: '6 initial props, Caretaker digital collectible, and live ops telemetry dashboard.',
      },
    ],
  },
  {
    id: '02',
    token: 'stage-2',
    window: '3–6 months',
    title: 'Spatial Intelligence',
    kicker: 'Automatic. Contextual. Personalized.',
    image: '/stills/alley.jpg',
    body: 'The house begins to know where you are. Location, room detection, and proximity turn the floor into a branching film. Content unlocks from action — not from a menu. Paths personalize. The scare becomes a system.',
    points: [
      'Knows where you are — real-time location & room detection',
      'Adaptive journeys — personalized paths & branching stories',
      'Dynamic triggers — content from actions & proximity',
    ],
    hardwareLevel: 'Low-energy BLE / UWB mesh nodes across rooms',
    intelligenceType: 'Proximity graph & context-driven event bus',
    immersionScore: 65,
    syncLevel: 'Party proximity tracking & branching narrative trees',
    milestones: [
      {
        month: 'Month 4',
        headline: 'Sub-Meter BLE / UWB Network',
        detail: 'Installation of high-frequency wireless micro-beacons along queue and attraction corridors.',
      },
      {
        month: 'Month 5',
        headline: 'Dynamic Decision Engine',
        detail: 'Content branches automatically based on party dwell time, route choices, and scare sensitivity.',
      },
      {
        month: 'Month 6',
        headline: 'Multi-House Expansion',
        detail: 'Replicate spatial intelligence to Texas Chainsaw Massacre and Universal Monsters.',
      },
    ],
  },
  {
    id: '03',
    token: 'stage-3',
    window: '6–12 months',
    title: 'Wearables',
    kicker: 'Hands-free. Immersive. Shared.',
    image: '/stills/glasses.jpg',
    body: 'Smart glasses put the HUD on the world. Entity range. Objectives. Team status. Live actor cues. Spatial audio. The guest’s hands stay free for the scare — and the whole party sees the same digital layer, in their own view, in real time.',
    points: [
      'AR overlays',
      'Spatial audio',
      'Shared experiences',
      'Live actor cues',
    ],
    hardwareLevel: 'Lightweight AR smart glasses + directional spatial audio',
    intelligenceType: 'Real-time 6DoF tracking & low-latency actor sync',
    immersionScore: 85,
    syncLevel: 'Synchronous squad HUD & shared entity perception',
    milestones: [
      {
        month: 'Month 7',
        headline: 'Glasses Fleet Pilot',
        detail: 'Testing ruggedized guest headset turnaround, charging docks, and sanitization cycles.',
      },
      {
        month: 'Month 9',
        headline: 'Live Actor Cue Network',
        detail: 'Actors receive haptic & HUD notifications of approaching high-value or scared guests.',
      },
      {
        month: 'Month 12',
        headline: 'Shared Multi-Guest AR',
        detail: 'Parties of 4-6 experience shared volumetric phantoms and coordinated spatial audio frights.',
      },
    ],
  },
  {
    id: '04',
    token: 'stage-4',
    window: '12–24+ months',
    title: 'Full Spatial Computing',
    kicker: 'Adaptive. Intelligent. Alive.',
    image: '/stills/door.jpg',
    body: 'The destination thinks. An AI narrative engine drives the story in real time. The environment reacts to players and crowd. Multi-sensory immersion — sight, sound, haptics, lighting, SFX — and persistent memory, so every choice writes the next visit.',
    points: [
      'AI Game Master — narrative in real time',
      'Adaptive environment — world reacts to players & crowd',
      'Multi-sensory immersion',
      'Persistent memories',
    ],
    hardwareLevel: 'Connected sensory grid: DMX lighting, fog, haptics & smart spatial compute',
    intelligenceType: 'Autonomous AI Game Master & generative scare coordinator',
    immersionScore: 100,
    syncLevel: 'Full destination ecosystem memory & lifelong guest chronicles',
    milestones: [
      {
        month: 'Month 15',
        headline: 'AI Game Master Core',
        detail: 'LLM-driven atmospheric storytelling that dynamically shapes ambient audio, lighting, and pacing.',
      },
      {
        month: 'Month 18',
        headline: 'Physical Environment Interconnect',
        detail: 'Direct bidirectional control of physical animatronics, door locks, pneumatic scares, and scents.',
      },
      {
        month: 'Month 24+',
        headline: 'Living Destination Memory',
        detail: 'Guest actions permanently alter their universal profile, unlocking secret rooms on subsequent visits.',
      },
    ],
  },
];

export const houses: House[] = [
  {
    name: 'Blumhouse’s The Exorcist: Believer',
    role: 'Lighthouse',
    note: 'Highest-recognition contemporary IP. Clear seven-beat spatial narrative. First house on Kanek.',
  },
  {
    name: 'The Texas Chainsaw Massacre',
    role: 'Clone pattern',
    note: 'Linear 1974 film path. Collectibles and family lore layer cleanly onto Stage 1–2.',
  },
  {
    name: 'Universal Monsters',
    role: 'Clone pattern',
    note: 'Classic IP with deep catalog — perfect for a persistent collection economy.',
  },
  {
    name: 'Scarecrow: The Reaping',
    role: 'Clone pattern',
    note: 'HHN favorite. Outdoor-feeling land + house is a spatial-audio showcase for Stage 3.',
  },
];

export const headsetFeatures: HeadsetFeature[] = [
  {
    title: 'Spatial Awareness',
    body: 'Real-time 3D mapping and environmental understanding keep experiences anchored, accurate, and adaptive.',
  },
  {
    title: 'Contextual Content',
    body: 'Dynamic content is triggered by location, proximity, time, or behavior — never by a tap on a dead menu.',
  },
  {
    title: 'Hands-Free Interaction',
    body: 'Natural gestures, voice, and gaze enable seamless interaction without breaking immersion.',
  },
  {
    title: 'Shared Experiences',
    body: 'Multiple guests see and interact with the same digital layer, in their own view, in real time.',
  },
  {
    title: 'Secure & Reliable',
    body: 'Enterprise-grade security, low latency, and offline resilience keep a live attraction running when it cannot fail.',
  },
];

export const rooms: Room[] = [
  {
    title: 'The MacNeil House',
    image: '/stills/house.jpg',
    copy: 'Step into the home. Explore the exterior grounds and approach the residence through spatial storytelling and atmospheric environmental anchors.',
    videoStartTime: 0.0,
    videoEndTime: 11.0,
  },
  {
    title: 'The Attic',
    image: '/stills/attic.jpg',
    copy: 'Something is up here. Interactive clues and a presence in the rafters — spatial audio and directional cues that only fire when a guest looks up.',
    videoStartTime: 20.0,
    videoEndTime: 30.5,
  },
  {
    title: 'The Hospital',
    image: '/stills/hospital.jpg',
    copy: 'Visit the clinical examination room. Medical monitors pulse and reveal the anomaly through contextual triggers tied to guest vitals and proximity.',
    videoStartTime: 37.0,
    videoEndTime: 47.5,
  },
  {
    title: 'The Bedroom',
    image: '/stills/bedroom.jpg',
    copy: 'Disturbance detected at 2.1m. Objects levitate, walls shake, and demonic anomalies materialize as a full spatial encounter rather than a standard jump scare.',
    videoStartTime: 30.5,
    videoEndTime: 37.0,
  },
  {
    title: 'The Underground Tunnel',
    image: '/stills/tunnel.jpg',
    copy: 'Navigate the subterranean passageways beneath the house. Directional acoustic beacons guide guests through branching dark corridors.',
    videoStartTime: 47.5,
    videoEndTime: 57.5,
  },
  {
    title: 'The Exorcism',
    image: '/stills/exorcism.jpg',
    copy: 'Witness the ritual battle. Live actor HUD cues synchronize with spatial VFX and dynamic crowd reactions in real time.',
    videoStartTime: 57.5,
    videoEndTime: 67.5,
  },
  {
    title: 'The Aftermath',
    image: '/stills/aftermath.jpg',
    copy: 'The house falls silent as memory state is saved. Guests uncover what remains, claiming digital collectibles and persistent records for their next visit.',
    videoStartTime: 67.5,
    videoEndTime: 78.4,
  },
];

export const digitalTwinPoints: DigitalTwinPoint[] = [
  {
    title: '3D Position & Orientation',
    body: 'Every object, room, and prop has a persistent digital identity in space.',
  },
  {
    title: 'Metadata & Permissions',
    body: 'Who can trigger what, when, and on which device class.',
  },
  {
    title: 'Trigger Zones',
    body: 'Proximity, gaze, dwell, and story-state fire content without guest input.',
  },
  {
    title: 'Content Library',
    body: 'Audio, video, AR, haptics, actor cues — addressed to the twin, not the ticket.',
  },
  {
    title: 'Analytics & Insights',
    body: 'Dwell, completion, conversion, and return — measured against the living map.',
  },
];

export const platformArchitecture = {
  devices: ['Mobile (Web)', 'Smart Glasses', 'Other Wearables'],
  cloud: [
    'Identity Engine',
    'Rules Engine',
    'AI Layer',
    'Content System',
    'Analytics Engine',
    'Rewards & Loyalty',
  ],
  integrations: [
    'Ticketing / POS',
    'CRM / Loyalty',
    'Merch / Ecom',
    'Lighting / SFX',
    'Actor Devices',
    'Third-Party APIs',
  ],
  dataFlow: [
    'Location Engine',
    'Vision (SLAM / VPS)',
    'Sensors (BLE / UWB / IMU)',
    'Event Engine',
    'Secure API Layer',
  ],
};

export const topContentMetrics: ContentMetric[] = [
  { name: 'The Caretaker File', pct: 89 },
  { name: 'Hidden Ritual', pct: 76 },
  { name: 'Secret Passage', pct: 63 },
  { name: 'Butcher’s Note', pct: 51 },
];

export const engagementChartData: EngagementPoint[] = [
  { t: '0', v: 42 },
  { t: '3', v: 55 },
  { t: '6', v: 48 },
  { t: '9', v: 61 },
  { t: '12', v: 70 },
  { t: '15', v: 66 },
  { t: '18', v: 78 },
  { t: '21', v: 88 },
  { t: '24', v: 94 },
];

export const heatmapData: number[] = [
  0.2, 0.3, 0.45, 0.7, 0.9, 0.6, 0.4, 0.25, 0.25, 0.4, 0.55, 0.8, 1, 0.75,
  0.5, 0.3, 0.15, 0.28, 0.5, 0.65, 0.85, 0.7, 0.55, 0.35, 0.1, 0.2, 0.35,
  0.55, 0.7, 0.6, 0.4, 0.2, 0.08, 0.15, 0.25, 0.4, 0.5, 0.35, 0.22, 0.12,
];

export const askSteps: AskStep[] = [
  {
    n: '01',
    title: 'Floor walk & workshop',
    body: 'One week on the UHU floor with ops, creative, and New Ventures. We map The Exorcist house into the digital twin and lock Stage 1 scope.',
  },
  {
    n: '02',
    title: '90-day lighthouse',
    body: 'Stage 1 live in The Exorcist: Believer. Guest web layer, six collectibles, three story threads, ops dashboard, light POS/CRM hookup.',
  },
  {
    n: '03',
    title: 'Decision gate',
    body: 'Proceed to Stage 2 spatial intelligence in-house, then clone the pattern across Texas Chainsaw, Universal Monsters, and Scarecrow: The Reaping.',
  },
];

export const visionBoards: VisionBoard[] = [
  {
    src: '/boards/uhu-roadmap.svg',
    alt: 'Four-stage phygital roadmap board',
  },
  {
    src: '/boards/uhu-headset.svg',
    alt: 'Headset experience overview board',
  },
];
