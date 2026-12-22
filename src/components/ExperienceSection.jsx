import React from 'react';
import { profile } from '../data/profile';

export default function ExperienceSection() {
  return (
    <section id="experience" className="reveal py-16 md:py-24 border-b border-line">
      <div className="mb-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
          // 04_experience.md
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">ENGINEERING EXPERIENCE</h2>
        <p className="mt-3 text-sm text-muted max-w-2xl">
          Evidence-backed backend &amp; AI systems contributions. Employer slots are left intentionally unpopulated until you fill in verified details in <code>src/data/profile.js</code>.
        </p>
      </div>

      <div className="space-y-4">
        {profile.experience.map((exp) => (
          <div
            key={exp.id}
            className={`border p-6 md:p-8 ${
              exp.isTemplate ? 'border-dashed border-line bg-surface/30' : 'border-line bg-surface/70'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-[11px]">
              <span className="text-lime-acid uppercase tracking-widest">{exp.type}</span>
              <span className="text-muted">{exp.period}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-1">{exp.role}</h3>
            <div className="font-mono text-xs text-muted mb-4">{exp.org}</div>
            <ul className="space-y-2 text-sm text-ink/90 list-disc pl-5 mb-4">
              {exp.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="font-mono text-[11px] text-lime-acid border-t border-line pt-3">
              EVIDENCE: {exp.evidence}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
