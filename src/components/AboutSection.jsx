import React, { useState } from 'react';
import { profile } from '../data/profile';

export default function AboutSection() {
  const [activeId, setActiveId] = useState(profile.aboutPillars[0].id);
  const active = profile.aboutPillars.find((p) => p.id === activeId) || profile.aboutPillars[0];

  return (
    <section id="about" className="reveal py-16 md:py-24 border-b border-line">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
            // 01_about.md
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">ABOUT // SYSTEM SPEC</h2>
        </div>
        <div className="font-mono text-[11px] text-muted border border-line px-3 py-1.5 bg-surface/60">
          {profile.name} · B.Tech CSE (AI &amp; DS) · Class of {profile.graduationYear}
        </div>
      </div>

      {/* Compact editorial lead + interactive capability matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-line bg-obsidian">
        <div className="lg:col-span-5 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-line bg-surface/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-acid">
              profile.summary
            </div>
            <p className="text-sm md:text-base text-ink/90 leading-relaxed">
              {profile.summary}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-line font-mono">
            <div className="border border-line bg-obsidian p-3">
              <div className="text-lg font-bold text-lime-acid">8+</div>
              <div className="text-[9px] text-muted uppercase mt-0.5">Prod REST APIs</div>
            </div>
            <div className="border border-line bg-obsidian p-3">
              <div className="text-lg font-bold text-ink">25%</div>
              <div className="text-[9px] text-muted uppercase mt-0.5">SQL Opt. Gain</div>
            </div>
            <div className="border border-line bg-obsidian p-3">
              <div className="text-lg font-bold text-lime-acid">121</div>
              <div className="text-[9px] text-muted uppercase mt-0.5">AI Repo Tests</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          {/* Interactive 8-pillar selector */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 border-b border-line bg-panel/60"
            role="tablist"
            aria-label="Core engineering focus areas"
          >
            {profile.aboutPillars.map((pillar) => {
              const selected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(pillar.id)}
                  className={`p-3.5 text-left font-mono border-b sm:border-b border-r border-line transition-colors ${
                    selected
                      ? 'bg-lime-acid text-obsidian font-semibold'
                      : 'text-muted hover:text-ink hover:bg-surface'
                  }`}
                >
                  <div className={`text-[9px] mb-1 ${selected ? 'text-obsidian/70' : 'text-lime-acid/80'}`}>
                    {pillar.code}
                  </div>
                  <div className="text-[11px] leading-snug">{pillar.label}</div>
                </button>
              );
            })}
          </div>

          {/* Active pillar inspector */}
          <div className="flex-1 p-6 md:p-8 flex flex-col justify-between bg-obsidian" role="tabpanel">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-2">
                MODULE {active.code} // {active.label.toUpperCase()}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
                {active.title}
              </h3>
              <p className="text-sm md:text-base text-ink/90 leading-relaxed max-w-2xl">
                {active.detail}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-line flex flex-wrap gap-1.5 font-mono text-[10px]">
              {active.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 border border-lime-acid/40 bg-surface text-lime-acid">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
