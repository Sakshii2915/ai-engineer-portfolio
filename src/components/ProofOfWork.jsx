import React, { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp, ShieldCheck, Images, Play, FileText } from 'lucide-react';
import { projects } from '../data/projects';
import StatusBadge from './StatusBadge';
import ArchDiagram from './ArchDiagram';
import ProjectMediaModal from './ProjectMediaModal';

export default function ProofOfWork() {
  const [expanded, setExpanded] = useState('datapilot');
  const [galleryState, setGalleryState] = useState({
    isOpen: false,
    projectName: '',
    video: null,
    pdf: null,
    screenshots: [],
    initialTab: 'screenshots',
    activeIndex: 0,
  });

  const openGallery = (project, index = 0, tab = 'screenshots') => {
    const shots = project?.demoMedia?.screenshots || [];
    const vid = project?.demoMedia?.video || null;
    const pdfDoc = project?.demoMedia?.pdf || null;
    if (!shots.length && !vid) return;
    setGalleryState({
      isOpen: true,
      projectName: project.name,
      video: vid,
      pdf: pdfDoc,
      screenshots: shots,
      initialTab: tab,
      activeIndex: index,
    });
  };

  return (
    <section id="proof" className="reveal py-16 md:py-24 border-b border-line">
      <div className="mb-12">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
          // 03_proof_of_work
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.02] max-w-3xl">
          PROOF OF WORK — <span className="text-muted">DON&apos;T TAKE MY WORD FOR IT.</span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-muted max-w-2xl">
          Three audited AI engineering systems. Every badge, test count, and case study reflects actual runs.
          DataPilot and AgentVerse are <span className="font-mono text-lime-acid">LIVE</span>; RAG Document Assistant
          displays <span className="font-mono text-status-offline">OFFLINE</span> while awaiting public deployment.
        </p>
      </div>

      <div className="space-y-8">
        {projects.map((p, idx) => {
          const isOpen = expanded === p.id;
          const total = p.testEvidence.passed + p.testEvidence.failed;
          return (
            <article
              key={p.id}
              id={`project-${p.id}`}
              className="border border-line bg-surface/50 hover:border-lime-acid/50 transition-colors"
            >
              {/* Asymmetric editorial top bar */}
              <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-line">
                <div className="lg:col-span-8 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-line">
                  <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-[11px]">
                    <span className="text-lime-acid font-semibold">{p.code}</span>
                    <span className="text-line">|</span>
                    <span className="text-muted">{p.file}</span>
                    <StatusBadge status={p.status} title={p.statusNote} />
                  </div>

                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight mb-2">{p.name}</h3>
                  <p className="font-mono text-xs text-lime-acid/90 mb-4">{p.subtitle}</p>
                  <p className="text-sm text-muted max-w-2xl leading-relaxed">{p.summary}</p>

                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {p.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 border border-line bg-obsidian font-mono text-[10px] text-ink/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {p.capabilities && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-5 font-mono text-[10px]">
                      {p.capabilities.map((cap) => (
                        <div
                          key={cap.label}
                          className="flex items-start gap-2 px-2.5 py-1.5 border border-line/70 bg-obsidian/50"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1 ${
                              cap.status === 'planned' ? 'bg-status-partial' : 'bg-lime-acid'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={cap.status === 'planned' ? 'text-muted' : 'text-ink/90'}>
                            {cap.label}
                            {cap.status === 'planned' && (
                              <span className="ml-1 text-status-partial">(planned)</span>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right evidence telemetry rail */}
                <div className="lg:col-span-4 p-6 md:p-8 flex flex-col justify-between bg-panel/60">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-3">
                      VERIFIED LOCAL PYTEST
                    </div>
                    <div className="grid grid-cols-3 gap-2 font-mono mb-3">
                      <div className="border border-line bg-obsidian p-2.5">
                        <div className="text-xl font-bold text-lime-acid">{p.testEvidence.passed}</div>
                        <div className="text-[9px] text-muted uppercase">Passed</div>
                      </div>
                      <div className="border border-line bg-obsidian p-2.5">
                        <div className={`text-xl font-bold ${p.testEvidence.failed ? 'text-status-offline' : 'text-ink'}`}>
                          {p.testEvidence.failed}
                        </div>
                        <div className="text-[9px] text-muted uppercase">{p.testEvidence.failed ? 'Blocked' : 'Failed'}</div>
                      </div>
                      <div className="border border-line bg-obsidian p-2.5">
                        <div className="text-xl font-bold text-ink">{p.testEvidence.runtime}</div>
                        <div className="text-[9px] text-muted uppercase">/{total} run</div>
                      </div>
                    </div>
                    <p className="text-[11px] text-muted leading-relaxed">{p.testEvidence.note}</p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2 font-mono text-[11px]">
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 border border-lime-acid text-lime-acid hover:bg-lime-acid hover:text-obsidian transition-colors font-semibold"
                    >
                      <span>VIEW SOURCE ON GITHUB</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    {p.liveUrl ? (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-3 py-2 border border-lime-acid bg-lime-acid/10 text-lime-acid hover:bg-lime-acid hover:text-obsidian transition-colors font-semibold"
                      >
                        <span>OPEN LIVE DEMO</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center justify-between px-3 py-2 border border-line text-muted cursor-not-allowed"
                      >
                        <span>LIVE DEMO (PENDING DEPLOY)</span>
                        <span className="text-[10px] text-status-offline">OFFLINE</span>
                      </button>
                    )}
                    {p.demoMedia?.video && (
                      <button
                        type="button"
                        onClick={() => openGallery(p, 0, 'video')}
                        className="inline-flex items-center justify-between px-3 py-2 border border-line bg-obsidian text-ink hover:border-lime-acid hover:text-lime-acid transition-colors font-semibold"
                      >
                        <span>WATCH LOCAL WALKTHROUGH</span>
                        <Play className="w-3.5 h-3.5 text-lime-acid" aria-hidden="true" />
                      </button>
                    )}
                    {p.demoMedia?.pdf && (
                      <a
                        href={p.demoMedia.pdf.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-3 py-2 border border-line bg-obsidian text-ink hover:border-lime-acid hover:text-lime-acid transition-colors font-semibold"
                        title={p.demoMedia.pdf.title}
                      >
                        <span>OPEN SAMPLE PDF REPORT</span>
                        <FileText className="w-3.5 h-3.5 text-lime-acid" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Architecture + honest screenshot slot */}
              <div className={`grid grid-cols-1 lg:grid-cols-12 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''} border-b border-line`}>
                <div className="lg:col-span-8 p-5 md:p-6 bg-obsidian/70 border-b lg:border-b-0 lg:border-r border-line overflow-x-auto">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-3">
                    ARCHITECTURE TOPOLOGY
                  </div>
                  <div className="min-w-[440px]">
                    <ArchDiagram projectId={p.id} />
                  </div>
                </div>
                <div className="lg:col-span-4 p-5 md:p-6 flex flex-col justify-center">
                  {p.demoMedia?.screenshots?.length ? (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        <span>VERIFIED LOCAL CAPTURES</span>
                        <span className="text-lime-acid">{p.demoMedia.screenshots.length} SHOTS</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openGallery(p, 0)}
                        className="group relative block w-full border border-line bg-obsidian overflow-hidden hover:border-lime-acid transition-colors text-left"
                      >
                        <img
                          src={p.demoMedia.screenshots[0].src}
                          alt={p.demoMedia.screenshots[0].alt}
                          className="w-full h-36 object-cover object-top"
                        />
                        <div className="px-3 py-2 border-t border-line bg-panel/90 flex items-center justify-between font-mono text-[10px]">
                          <span className="text-ink/90 truncate pr-2">
                            {p.demoMedia.screenshots[0].caption.split('—')[0].trim()}
                          </span>
                          <span className="inline-flex items-center gap-1 text-lime-acid shrink-0 font-semibold">
                            <Images className="w-3 h-3" aria-hidden="true" />
                            <span>VIEW GALLERY</span>
                          </span>
                        </div>
                      </button>

                      <div className="grid grid-cols-5 gap-1.5">
                        {p.demoMedia.screenshots.map((shot, shotIdx) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => openGallery(p, shotIdx)}
                            title={shot.caption}
                            className="border border-line bg-obsidian overflow-hidden hover:border-lime-acid transition-colors"
                          >
                            <img
                              src={shot.src}
                              alt={shot.alt}
                              className="w-full h-9 object-cover object-top"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="border border-dashed border-line bg-obsidian/50 p-5 text-center font-mono text-[11px] text-muted">
                      <div className="text-ink/80 mb-1">SCREENSHOT SLOT</div>
                      <div>Pending live deployment — zero fabricated mockups.</div>
                    </div>
                  )}
                  <p className="mt-3 font-mono text-[10px] text-muted leading-relaxed">
                    <span className="text-ink/70">EVAL:</span> {p.benchmarkNote}
                  </p>
                </div>
              </div>

              {/* Expandable Case Study */}
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : p.id)}
                className="w-full flex items-center justify-between px-6 py-3.5 font-mono text-xs text-ink hover:bg-panel transition-colors"
                aria-expanded={isOpen}
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-lime-acid" aria-hidden="true" />
                  <span>{isOpen ? 'HIDE' : 'READ'} TECHNICAL CASE STUDY ({p.code})</span>
                </span>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {isOpen && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 md:p-8 border-t border-line bg-obsidian/60 text-sm">
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-status-offline mb-2">
                      01 / Audit Findings
                    </h4>
                    <p className="text-muted leading-relaxed">{p.caseStudy.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-acid mb-2">
                      02 / Engineering Fixes
                    </h4>
                    <ul className="space-y-1.5 text-ink/90 list-disc pl-4">
                      {p.caseStudy.solution.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-status-partial mb-2">
                      03 / Remaining Before Live
                    </h4>
                    <ul className="space-y-1.5 text-muted list-disc pl-4">
                      {p.caseStudy.next.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <ProjectMediaModal
        isOpen={galleryState.isOpen}
        onClose={() => setGalleryState((prev) => ({ ...prev, isOpen: false }))}
        projectName={galleryState.projectName}
        video={galleryState.video}
        pdf={galleryState.pdf}
        screenshots={galleryState.screenshots}
        initialTab={galleryState.initialTab}
        activeIndex={galleryState.activeIndex}
        onSelectIndex={(idx) => setGalleryState((prev) => ({ ...prev, activeIndex: idx }))}
      />
    </section>
  );
}
