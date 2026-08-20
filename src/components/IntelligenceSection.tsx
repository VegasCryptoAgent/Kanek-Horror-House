import React, { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { SectionContainer, SectionLabel } from './Common';
import {
  engagementChartData,
  topContentMetrics,
  heatmapData,
} from '../data';

export function IntelligenceSection() {
  const [activeGuests, setActiveGuests] = useState(1248);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = window.setInterval(() => {
      setActiveGuests((prev) => prev + (Math.random() > 0.5 ? 1 : 0));
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <SectionContainer>
      <SectionLabel index="08">Real-time intelligence</SectionLabel>
      <h2 className="mt-4 font-display text-3xl text-fg sm:text-5xl">
        Measure. Learn. Optimize.
      </h2>
      <p className="mt-4 max-w-2xl text-muted">
        Target operating picture for Stage 2 — the ops view UHU leadership would
        live in. Figures are illustrative of the dashboard, not a claim on
        current floor performance.
      </p>

      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        {/* Engagement over time chart */}
        <article className="border border-line bg-surface p-5 lg:col-span-7">
          <p className="text-xs tracking-widest text-muted uppercase">
            Engagement over time
          </p>
          <div className="mt-4 h-48">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={engagementChartData}>
                  <defs>
                    <linearGradient id="eng" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="var(--color-hud)"
                        stopOpacity={0.5}
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--color-hud)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="t"
                    stroke="var(--color-muted)"
                    fontSize={11}
                    tickLine={false}
                  />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-line)',
                      color: 'var(--color-fg)',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="var(--color-hud)"
                    fill="url(#eng)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full bg-bg-elev" />
            )}
          </div>
        </article>

        {/* Active guests card */}
        <article className="border border-line bg-surface p-5 lg:col-span-5">
          <p className="text-xs tracking-widest text-muted uppercase">
            Active guests now
          </p>
          <p className="mt-3 font-display text-5xl tabular-nums text-fg">
            {activeGuests.toLocaleString()}
          </p>
          <p className="mt-2 text-sm text-hud">+18% vs last hour</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted uppercase">Completion</p>
              <p className="font-display text-3xl text-fg">61%</p>
              <p className="text-xs text-hud">+12% vs last week</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase">Returning</p>
              <p className="font-display text-3xl text-fg">34%</p>
              <p className="text-xs text-muted">AP holders 28%</p>
            </div>
          </div>
        </article>

        {/* Dwell time heatmap */}
        <article className="border border-line bg-surface p-5 lg:col-span-5">
          <p className="text-xs tracking-widest text-muted uppercase">
            Dwell time heatmap
          </p>
          <div className="mt-4 grid grid-cols-8 gap-1">
            {heatmapData.map((val, idx) => (
              <div
                key={idx}
                className="aspect-square bg-crimson"
                style={{ opacity: 0.15 + val * 0.85 }}
              />
            ))}
          </div>
        </article>

        {/* Top content list */}
        <article className="border border-line bg-surface p-5 lg:col-span-7">
          <p className="text-xs tracking-widest text-muted uppercase">
            Top content
          </p>
          <ul className="mt-4 space-y-3">
            {topContentMetrics.map((item) => (
              <li key={item.name}>
                <div className="flex justify-between text-sm">
                  <span className="text-fg">{item.name}</span>
                  <span className="tabular-nums text-muted">{item.pct}%</span>
                </div>
                <div className="mt-1 h-1 bg-line">
                  <div
                    className="h-1 bg-hud"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </SectionContainer>
  );
}
