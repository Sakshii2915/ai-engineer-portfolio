import React, { useState } from 'react';
import { Award, GraduationCap, ShieldAlert } from 'lucide-react';
import { profile } from '../data/profile';

export default function EducationSection() {
  const [selectedCert, setSelectedCert] = useState(profile.certifications[0].id);

  return (
    <section id="education" className="reveal py-16 md:py-24 border-b border-line">
      <div className="mb-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
          // 06_education.log
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">EDUCATION &amp; CERTIFICATIONS</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Education Timeline */}
        <div className="lg:col-span-7 border border-line bg-surface/50 p-6 md:p-8">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-lime-acid mb-6 pb-3 border-b border-line">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            <span>ACADEMIC TIMELINE</span>
          </div>

          <ol className="relative border-l border-line ml-2 space-y-8">
            {profile.education.map((edu, idx) => (
              <li key={edu.id} className="pl-6 relative">
                <span
                  className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 border ${
                    idx === 0
                      ? 'bg-lime-acid border-lime-acid'
                      : 'bg-obsidian border-muted'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] mb-1.5">
                  <span className={idx === 0 ? 'text-lime-acid font-semibold' : 'text-muted'}>
                    {edu.period}
                  </span>
                  <span className="px-2 py-0.5 border border-line bg-obsidian text-ink font-semibold">
                    {edu.metric}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-ink leading-snug">
                  {edu.institution}
                </h3>
                <div className="font-mono text-xs text-ink/85 mt-1">{edu.degree}</div>
                <p className="text-xs text-muted mt-2 leading-relaxed">{edu.note}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Interactive Certifications */}
        <div className="lg:col-span-5 border border-line bg-obsidian flex flex-col">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-lime-acid px-6 py-4 border-b border-line bg-panel/70">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>VERIFIED CREDENTIAL LIST</span>
          </div>

          <div className="divide-y divide-line">
            {profile.certifications.map((cert, idx) => {
              const isOpen = selectedCert === cert.id;
              return (
                <div key={cert.id} className={isOpen ? 'bg-surface/80' : 'bg-obsidian'}>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(isOpen ? null : cert.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-4 hover:bg-surface/60 transition-colors flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="font-mono text-[10px] text-muted uppercase tracking-widest mb-1">
                        CERT-0{idx + 1} · {cert.issuer}
                      </div>
                      <div className="font-bold text-sm md:text-base text-ink leading-snug">
                        {cert.title}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 border shrink-0 mt-1 ${
                        isOpen
                          ? 'border-lime-acid text-lime-acid'
                          : 'border-line text-muted'
                      }`}
                    >
                      {isOpen ? 'OPEN' : 'VIEW'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 space-y-3 border-t border-line/60">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-lime-acid">
                        Track: {cert.track}
                      </div>
                      <p className="text-xs text-ink/90 leading-relaxed">{cert.focus}</p>
                      <div className="flex items-start gap-2 text-[10px] font-mono text-muted bg-panel/70 border border-line p-2.5">
                        <ShieldAlert className="w-3.5 h-3.5 text-status-partial shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Credential ID and external certificate URL not publicly listed (zero invented IDs).</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
