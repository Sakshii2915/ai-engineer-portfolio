import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDownRight, ExternalLink, TerminalSquare, Command } from 'lucide-react';
import TopOsBar from './components/TopOsBar';
import WorkspaceSidebar from './components/WorkspaceSidebar';
import CommandPalette from './components/CommandPalette';
import Terminal from './components/Terminal';
import ProofOfWork from './components/ProofOfWork';
import AiSystemsLab from './components/AiSystemsLab';
import ExperienceSection from './components/ExperienceSection';
import TechConstellation from './components/TechConstellation';
import ContactTerminal from './components/ContactTerminal';
import { profile } from './data/profile';
import { projects } from './data/projects';

const SECTION_IDS = ['hero', 'workspace', 'proof', 'lab', 'experience', 'stack', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [queuedCommand, setQueuedCommand] = useState(null);

  const navigateTo = useCallback((id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Global Ctrl+K / Cmd+K shortcut + Escape closes mobile drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll spy + fast scroll-triggered reveals
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 80px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spyObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-ink relative">
      <div className="grain-overlay" aria-hidden="true" />

      <TopOsBar
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
        mobileNavOpen={mobileNavOpen}
        onToggleMobileNav={() => setMobileNavOpen((o) => !o)}
      />

      <div className="flex">
        <WorkspaceSidebar
          activeSection={activeSection}
          onNavigate={navigateTo}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <main className="flex-1 min-w-0 bg-tech-grid">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12">
            {/* 01 HERO */}
            <section id="hero" className="min-h-[calc(100vh-49px)] flex flex-col justify-center py-14 md:py-20 border-b border-line">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-end">
                <div className="xl:col-span-8">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid border border-lime-acid/40 bg-lime-acid/5 px-3 py-1 mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-acid" aria-hidden="true" />
                    <span>{profile.roleLine}</span>
                  </div>

                  <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.4rem] font-bold tracking-[-0.03em] leading-[0.94] mb-6">
                    {profile.headline}
                  </h1>

                  <p className="text-base md:text-lg text-muted max-w-2xl leading-relaxed mb-8">
                    {profile.summary}
                  </p>

                  <div className="flex flex-wrap gap-3 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => navigateTo('proof')}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-lime-acid text-obsidian font-bold hover:bg-lime-dim transition-colors"
                    >
                      <span>INSPECT PROOF OF WORK</span>
                      <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaletteOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-3 border border-line bg-surface text-ink hover:border-lime-acid hover:text-lime-acid transition-colors"
                    >
                      <Command className="w-4 h-4" aria-hidden="true" />
                      <span>COMMAND PALETTE (Ctrl+K)</span>
                    </button>

                    <a
                      href={profile.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 border border-line text-muted hover:border-ink hover:text-ink transition-colors"
                    >
                      <span>GITHUB</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right asymmetric Hero Spec Rail */}
                <div className="xl:col-span-4 border border-line bg-surface/80 p-5 font-mono text-[11px] space-y-3">
                  <div className="flex items-center justify-between text-muted border-b border-line pb-2">
                    <span className="inline-flex items-center gap-1.5 text-ink">
                      <TerminalSquare className="w-3.5 h-3.5 text-lime-acid" aria-hidden="true" />
                      SYSTEM MANIFEST
                    </span>
                    <span className="text-lime-acid">VERIFIED</span>
                  </div>
                  {projects.map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-2">
                      <span className="text-muted truncate">{p.code} {p.name}</span>
                      <span className={p.testEvidence.failed ? 'text-status-partial' : 'text-lime-acid'}>
                        {p.testEvidence.passed}/{p.testEvidence.passed + p.testEvidence.failed} tests
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-line pt-2 text-[10px] text-muted leading-relaxed">
                    Status: <span className="text-status-offline">3/3 OFFLINE</span> pending cloud deploy.
                    No fake GitHub graphs or live telemetry.
                  </div>
                </div>
              </div>
            </section>

            {/* 02 DEVELOPER WORKSPACE */}
            <section id="workspace" className="reveal py-16 md:py-24 border-b border-line">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
                    // 01_workspace.sh
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight">DEVELOPER WORKSPACE</h2>
                </div>
                <p className="font-mono text-xs text-muted">
                  Try: <span className="text-ink">help</span> · <span className="text-ink">projects</span> · <span className="text-ink">skills</span> · <span className="text-ink">status</span> · <span className="text-ink">open datapilot</span>
                </p>
              </div>
              <Terminal
                queuedCommand={queuedCommand}
                onQueuedConsumed={() => setQueuedCommand(null)}
              />
            </section>

            {/* 03 PROOF OF WORK */}
            <ProofOfWork />

            {/* 04 AI SYSTEMS LAB */}
            <AiSystemsLab />

            {/* 05 ENGINEERING EXPERIENCE */}
            <ExperienceSection />

            {/* 06 TECH CONSTELLATION */}
            <TechConstellation />

            {/* 07 CONTACT */}
            <ContactTerminal />
          </div>
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigateTo}
        onRunTerminalCommand={(cmd) => setQueuedCommand(cmd)}
      />
    </div>
  );
}
