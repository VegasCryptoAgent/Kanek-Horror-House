import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Cpu,
  CheckCircle2,
  Sparkles,
  Smartphone,
  Radio,
  Glasses,
  Zap,
} from 'lucide-react';
import { stages } from '../data';
import { Stage } from '../types';

const stageColorMap: Record<
  string,
  {
    text: string;
    border: string;
    bg: string;
    glow: string;
    badge: string;
    hex: string;
  }
> = {
  'stage-1': {
    text: 'text-stage-1',
    border: 'border-stage-1',
    bg: 'bg-stage-1/10',
    glow: 'shadow-[0_0_20px_rgba(192,132,252,0.25)]',
    badge: 'border-stage-1 text-stage-1 bg-stage-1/10',
    hex: '#c084fc',
  },
  'stage-2': {
    text: 'text-stage-2',
    border: 'border-stage-2',
    bg: 'bg-stage-2/10',
    glow: 'shadow-[0_0_20px_rgba(103,232,249,0.25)]',
    badge: 'border-stage-2 text-stage-2 bg-stage-2/10',
    hex: '#67e8f9',
  },
  'stage-3': {
    text: 'text-stage-3',
    border: 'border-stage-3',
    bg: 'bg-stage-3/10',
    glow: 'shadow-[0_0_20px_rgba(134,239,172,0.25)]',
    badge: 'border-stage-3 text-stage-3 bg-stage-3/10',
    hex: '#86efac',
  },
  'stage-4': {
    text: 'text-stage-4',
    border: 'border-stage-4',
    bg: 'bg-stage-4/10',
    glow: 'shadow-[0_0_20px_rgba(253,186,116,0.25)]',
    badge: 'border-stage-4 text-stage-4 bg-stage-4/10',
    hex: '#fdba74',
  },
};

const stageIcons = [Smartphone, Radio, Glasses, Zap];

export function StagesTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewMode, setViewMode] = useState<'timeline' | 'matrix'>('timeline');

  const activeStage: Stage = stages[activeIndex];
  const activeColors =
    stageColorMap[activeStage.token] || stageColorMap['stage-1'];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev === 0 ? stages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % stages.length);
  };

  return (
    <div className="mt-14 border border-line bg-surface p-6 sm:p-8">
      {/* Header controls & View toggle */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-line pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-hud animate-pulse" />
            <p className="text-xs tracking-widest text-gold uppercase font-medium">
              Interactive Phygital Roadmap
            </p>
          </div>
          <h3 className="mt-1 font-display text-2xl text-fg">
            Transition Timeline (0 to 24+ Months)
          </h3>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex border border-line bg-bg p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              className={`px-3 py-1.5 text-xs tracking-widest uppercase transition-colors cursor-pointer ${
                viewMode === 'timeline'
                  ? 'bg-surface text-fg font-medium'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Timeline
            </button>
            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={`px-3 py-1.5 text-xs tracking-widest uppercase transition-colors cursor-pointer ${
                viewMode === 'matrix'
                  ? 'bg-surface text-fg font-medium'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Matrix
            </button>
          </div>

          {/* Autoplay & step controls */}
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs tracking-widest uppercase transition-colors cursor-pointer ${
              isPlaying
                ? 'border-hud bg-hud text-bg'
                : 'border-line bg-bg text-muted hover:text-fg'
            }`}
            aria-label={isPlaying ? 'Pause timeline tour' : 'Play timeline tour'}
          >
            {isPlaying ? (
              <>
                <Pause className="size-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="size-3.5 fill-current" />
                <span>Auto-Tour</span>
              </>
            )}
          </button>
        </div>
      </div>

      {viewMode === 'timeline' ? (
        <div className="mt-8">
          {/* Stepper Timeline Nav */}
          <div className="relative">
            {/* Background connecting bar */}
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-line" />
            {/* Progress filled bar */}
            <motion.div
              className="absolute top-6 left-0 h-0.5"
              animate={{
                width: `${(activeIndex / (stages.length - 1)) * 100}%`,
                backgroundColor: activeColors.hex,
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />

            {/* Stage Step Nodes */}
            <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stages.map((stage, idx) => {
                const isCurrent = idx === activeIndex;
                const isPast = idx < activeIndex;
                const IconComp = stageIcons[idx];
                const stageTheme = stageColorMap[stage.token];

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveIndex(idx);
                    }}
                    className="flex flex-col items-center text-center group cursor-pointer"
                  >
                    {/* Node circle */}
                    <div
                      className={`relative z-10 grid size-12 place-items-center rounded-full border transition-all duration-300 ${
                        isCurrent
                          ? `${stageTheme.border} ${stageTheme.bg} ${stageTheme.glow} scale-110`
                          : isPast
                          ? 'border-line bg-surface text-fg'
                          : 'border-line bg-bg text-muted group-hover:border-fg/40'
                      }`}
                    >
                      <IconComp
                        className={`size-5 transition-colors ${
                          isCurrent
                            ? stageTheme.text
                            : isPast
                            ? 'text-fg'
                            : 'text-muted'
                        }`}
                      />
                      {isCurrent && (
                        <span
                          className="absolute -inset-1 rounded-full animate-ping opacity-30"
                          style={{ backgroundColor: stageTheme.hex }}
                        />
                      )}
                    </div>

                    {/* Stage Label & Time Window */}
                    <span
                      className={`mt-3 text-xs tracking-widest uppercase font-semibold transition-colors ${
                        isCurrent ? stageTheme.text : 'text-fg'
                      }`}
                    >
                      Stage {stage.id}
                    </span>
                    <span className="text-[11px] text-muted tracking-wide mt-0.5">
                      {stage.window}
                    </span>
                    <span className="text-xs font-display text-fg mt-1 hidden sm:block">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Milestone Detailed Showcase */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12 items-stretch">
            {/* Visual Panel & HUD Overlay */}
            <div className="lg:col-span-5 relative overflow-hidden border border-line bg-black flex flex-col">
              <div className="relative flex-1 min-h-64 sm:min-h-80 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStage.id}
                    src={activeStage.image}
                    alt={activeStage.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />

                {/* Stage Tag Overlay */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span
                    className={`border px-2.5 py-1 text-xs tracking-widest uppercase backdrop-blur-md font-medium ${activeColors.badge}`}
                  >
                    Stage {activeStage.id} · {activeStage.window}
                  </span>
                </div>

                {/* Live Floor Status Mock Widget */}
                <div className="absolute right-4 bottom-4 left-4 border border-line bg-bg/85 p-3.5 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted tracking-widest uppercase">
                      Immersion Level
                    </span>
                    <span
                      className="font-bold tabular-nums"
                      style={{ color: activeColors.hex }}
                    >
                      {activeStage.immersionScore}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-line overflow-hidden">
                    <motion.div
                      className="h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${activeStage.immersionScore}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      style={{
                        backgroundColor: activeColors.hex,
                      }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-muted line-clamp-1">
                    {activeStage.kicker}
                  </p>
                </div>
              </div>
            </div>

            {/* Content & Milestones Breakdown */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs tracking-widest text-gold uppercase">
                        {activeStage.kicker}
                      </p>
                      <h4 className="mt-1 font-display text-3xl text-fg">
                        {activeStage.title}
                      </h4>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="grid size-9 place-items-center border border-line bg-bg text-muted hover:text-fg hover:border-fg/40 transition-colors cursor-pointer"
                        aria-label="Previous stage milestone"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <span className="px-2 text-xs tabular-nums text-muted">
                        0{activeIndex + 1} / 0{stages.length}
                      </span>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="grid size-9 place-items-center border border-line bg-bg text-muted hover:text-fg hover:border-fg/40 transition-colors cursor-pointer"
                        aria-label="Next stage milestone"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {activeStage.body}
                  </p>

                  {/* Phygital Transition Specifications Grid */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="border border-line bg-bg p-3.5">
                      <div className="flex items-center gap-2 text-xs text-muted uppercase tracking-wider">
                        <Cpu className="size-3.5 text-hud" />
                        <span>Hardware Footprint</span>
                      </div>
                      <p className="mt-1.5 text-xs text-fg font-medium">
                        {activeStage.hardwareLevel}
                      </p>
                    </div>

                    <div className="border border-line bg-bg p-3.5">
                      <div className="flex items-center gap-2 text-xs text-muted uppercase tracking-wider">
                        <Sparkles className="size-3.5 text-hud" />
                        <span>Spatial Intelligence</span>
                      </div>
                      <p className="mt-1.5 text-xs text-fg font-medium">
                        {activeStage.intelligenceType}
                      </p>
                    </div>
                  </div>

                  {/* Phased Milestones Checklist */}
                  <div className="mt-6">
                    <p className="text-xs tracking-widest text-gold uppercase font-medium">
                      Key Phased Deliverables
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {activeStage.milestones.map((milestone) => (
                        <div
                          key={milestone.headline}
                          className="flex items-start gap-3 border border-line bg-bg p-3 transition-colors hover:border-line/80"
                        >
                          <span
                            className="mt-0.5 shrink-0 border px-1.5 py-0.5 text-[10px] tracking-widest uppercase font-semibold tabular-nums"
                            style={{
                              borderColor: activeColors.hex,
                              color: activeColors.hex,
                            }}
                          >
                            {milestone.month}
                          </span>
                          <div className="flex-1">
                            <p className="text-xs font-medium text-fg">
                              {milestone.headline}
                            </p>
                            <p className="mt-0.5 text-xs text-muted">
                              {milestone.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Core Feature Tags */}
              <div className="border-t border-line pt-4">
                <p className="text-[11px] tracking-widest text-muted uppercase mb-2">
                  Enabled Features
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeStage.points.map((pt) => (
                    <span
                      key={pt}
                      className="inline-flex items-center gap-1.5 border border-line bg-bg px-2.5 py-1 text-xs text-fg"
                    >
                      <CheckCircle2
                        className="size-3 shrink-0"
                        style={{ color: activeColors.hex }}
                      />
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Matrix View: Side-by-Side Comparison of all 4 Stages */
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-line text-muted uppercase tracking-widest">
                <th className="py-3 px-4 font-normal">Transition Axis</th>
                {stages.map((stage) => {
                  const colors = stageColorMap[stage.token];
                  return (
                    <th
                      key={stage.id}
                      className={`py-3 px-4 font-normal ${colors.text}`}
                    >
                      Stage {stage.id} ({stage.window})
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="py-3.5 px-4 font-medium text-gold">Focus</td>
                {stages.map((stage) => (
                  <td key={stage.id} className="py-3.5 px-4 font-medium text-fg">
                    {stage.title}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-4 text-muted">Hardware</td>
                {stages.map((stage) => (
                  <td key={stage.id} className="py-3.5 px-4 text-muted">
                    {stage.hardwareLevel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-4 text-muted">Intelligence</td>
                {stages.map((stage) => (
                  <td key={stage.id} className="py-3.5 px-4 text-muted">
                    {stage.intelligenceType}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-4 text-muted">Immersion</td>
                {stages.map((stage) => {
                  const colors = stageColorMap[stage.token];
                  return (
                    <td key={stage.id} className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 bg-line overflow-hidden">
                          <div
                            className="h-full"
                            style={{
                              width: `${stage.immersionScore}%`,
                              backgroundColor: colors.hex,
                            }}
                          />
                        </div>
                        <span className="tabular-nums text-fg">
                          {stage.immersionScore}%
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="py-3.5 px-4 text-muted">Sync Scope</td>
                {stages.map((stage) => (
                  <td key={stage.id} className="py-3.5 px-4 text-muted">
                    {stage.syncLevel}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
