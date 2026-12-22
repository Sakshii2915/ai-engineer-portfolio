import React, { useState } from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { profile } from '../data/profile';

export default function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(profile.experience[0].id);
  const active = profile.experience.find((e) => e.id === selectedId) || profile.experience[0];

  return (
    <section id="experience" className="reveal py-16 md:py-24 border-b border-line">
      <div className="mb-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
          // 05_experience.md
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">ENGINEERING EXPERIENCE</h2>
        <p className="mt-3 text-sm text-muted max-w-2xl">
          Production backend internship experience alongside independent AI systems hardening — every metric reflects supplied resume outcomes or verified local test suites.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-line bg-obsidian">
        {/* Interactive timeline selector */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-line bg-panel/50 divide-y divide-line">
          {profile.experience.map((exp, idx) => {
            const isActive = exp.id === selectedId;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                className={`w-full text-left p-5 md:p-6 transition-colors border-l-2 ${
                  isActive
                    ? 'border-lime-acid bg-surface text-ink'
                    : 'border-transparent text-muted hover:bg-surface/40 hover:text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] mb-2">
                  <span className={isActive ? 'text-lime-acid font-semibold' : 'text-muted'}>
                    0{idx + 1} // {exp.type}
                  </span>
                  <span className="text-muted">{exp.period}</span>
                </div>
                <div className="font-bold text-base md:text-lg leading-snug mb-1">{exp.role}</div>
                <div className="font-mono text-[11px] text-muted">{exp.org}</div>
              </button>
            );
          })}
        </div>

        {/* Selected experience detail view */}
        <div className="lg:col-span-8 p-6 md:p-8 bg-surface/40 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted mb-4 pb-3 border-b border-line">
              <span className="inline-flex items-center gap-1.5 text-lime-acid">
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                {active.org}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {active.period}
              </span>
              {active.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {active.location}
                </span>
              )}
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-5">{active.role}</h3>

            <ul className="space-y-2.5 text-sm md:text-[15px] text-ink/90 list-disc pl-5 leading-relaxed">
              {active.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-line">
            <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
              {active.stack.map((tech) => (
                <span key={tech} className="px-2 py-0.5 border border-line bg-obsidian text-ink/85">
                  {tech}
                </span>
              ))}
            </div>
            <div className="font-mono text-[11px] text-lime-acid">
              OUTCOME: {active.evidence}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
