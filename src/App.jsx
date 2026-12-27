import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDownRight, ExternalLink, TerminalSquare, Command, Mail } from 'lucide-react';
import TopOsBar from './components/TopOsBar';
import WorkspaceSidebar from './components/WorkspaceSidebar';
import CommandPalette from './components/CommandPalette';
import AboutSection from './components/AboutSection';
import Terminal from './components/Terminal';
import ProofOfWork from './components/ProofOfWork';
import AiSystemsLab from './components/AiSystemsLab';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import TechConstellation from './components/TechConstellation';
import ContactTerminal from './components/ContactTerminal';
import { profile } from './data/profile';
import { projects } from './data/projects';

const SECTION_IDS = [
  'hero',
  'about',
  'workspace',
  'proof',
  'lab',
  'experience',
  'education',
  'stack',
  'contact',
];

const HERO_BOOT_OUTPUTS = {
  whoami: `${profile.name} // ${profile.roleLine}`,
  focus: 'Multi-agent LangGraph workflows · Grounded pgvector RAG · Secure FastAPI + PostgreSQL',
  intern: 'Safex Group (Delhi) · Software Development Intern · 8+ APIs · -25% SQL · 85% coverage',
  contact: `${profile.links.email} · github.com/Sakshii2915`,
};

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [queuedCommand, setQueuedCommand] = useState(null);
  const [heroBootCmd, setHeroBootCmd] = useState('whoami');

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
            {/* 00 HERO */}
            <section id="hero" className="min-h-[calc(100vh-49px)] flex flex-col justify-center py-12 md:py-20 border-b border-line">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-end">
                <div className="xl:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 mb-5 font-mono text-[11px]">
                    <span className="text-ink font-semibold tracking-widest uppercase">
                      {profile.name}
                    </span>
                    <span className="text-line">//</span>
                    <span className="inline-flex items-center gap-2 uppercase tracking-[0.14em] text-lime-acid border border-lime-acid/40 bg-lime-acid/5 px-2.5 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-acid" aria-hidden="true" />
                      <span>{profile.roleLine}</span>
                    </span>
                  </div>

                  <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.2rem] font-bold tracking-[-0.03em] leading-[0.94] mb-6">
                    {profile.headline}
                  </h1>

                  <p className="text-base md:text-lg text-muted max-w-2xl leading-relaxed mb-8">
                    {profile.heroIntro}
                  </p>

                  <div className="flex flex-wrap gap-3 font-mono text-xs mb-6">
                    <button
                      type="button"
                      onClick={() => navigateTo('proof')}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-lime-acid text-obsidian font-bold hover:bg-lime-dim transition-colors"
                    >
                      <span>EXPLORE PROJECTS</span>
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
                  </div>

                  <div className="flex flex-wrap gap-2.5 font-mono text-[11px]">
                    <a
                      href={profile.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line text-muted hover:border-lime-acid hover:text-lime-acid transition-colors"
                    >
                      <span>GITHUB</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={profile.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line text-muted hover:border-lime-acid hover:text-lime-acid transition-colors"
                    >
                      <span>LINKEDIN</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${profile.links.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line text-muted hover:border-lime-acid hover:text-lime-acid transition-colors"
                    >
                      <Mail className="w-3 h-3" aria-hidden="true" />
                      <span>{profile.links.email}</span>
                    </a>
                  </div>
                </div>

                {/* Right asymmetric Hero Spec Rail + interactive boot terminal intro */}
                <div className="xl:col-span-4 space-y-4 font-mono text-[11px]">
                  <div className="border border-line bg-surface/85 p-5 space-y-3">
                    <div className="flex items-center justify-between text-muted border-b border-line pb-2">
                      <span className="inline-flex items-center gap-1.5 text-ink">
                        <TerminalSquare className="w-3.5 h-3.5 text-lime-acid" aria-hidden="true" />
                        SYSTEM MANIFEST
                      </span>
                      <span className="text-lime-acid">VERIFIED</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span className="text-muted">ENGINEER</span>
                      <span className="text-ink font-semibold">{profile.name}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span className="text-muted">DEGREE</span>
                      <span className="text-ink">B.Tech CSE (AI &amp; DS) &apos;26</span>
                    </div>
                    <div className="border-t border-line pt-2 space-y-2">
                      {projects.map((p) => (
                        <div key={p.id} className="flex items-center justify-between gap-3">
                          <span className="text-muted truncate">{p.code} {p.name}</span>
                          <span className={`shrink-0 whitespace-nowrap ${p.testEvidence.failed ? 'text-status-partial' : 'text-lime-acid'}`}>
                            {p.testEvidence.passed}/{p.testEvidence.passed + p.testEvidence.failed} tests
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-line pt-2 text-[10px] text-muted leading-relaxed">
                      Demo Status: <span className="text-lime-acid">1/3 LIVE</span> (DataPilot) ·{' '}
                      <span className="text-status-offline">2/3 OFFLINE</span> (AgentVerse, RAG Assistant — awaiting deployment).
                    </div>
                  </div>

                  {/* Interactive terminal intro card */}
                  <div className="border border-line bg-obsidian p-4 space-y-3">
                    <div className="flex items-center justify-between text-[10px] text-muted border-b border-line pb-2">
                      <span className="text-lime-acid">boot_intro.sh</span>
                      <button
                        type="button"
                        onClick={() => navigateTo('workspace')}
                        className="text-ink hover:text-lime-acid transition-colors"
                      >
                        FULL SHELL ↘
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {Object.keys(HERO_BOOT_OUTPUTS).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setHeroBootCmd(key)}
                          className={`px-2 py-0.5 border text-[10px] transition-colors ${
                            heroBootCmd === key
                              ? 'border-lime-acid bg-lime-acid text-obsidian font-semibold'
                              : 'border-line text-muted hover:text-ink hover:border-lime-acid'
                          }`}
                        >
                          ${key}
                        </button>
                      ))}
                    </div>
                    <div className="text-[11px] leading-relaxed">
                      <div className="text-lime-acid">$ {heroBootCmd}</div>
                      <div className="text-ink/90 mt-1 break-words">{HERO_BOOT_OUTPUTS[heroBootCmd]}</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 01 ABOUT ME */}
            <AboutSection />

            {/* 02 DEVELOPER WORKSPACE */}
            <section id="workspace" className="reveal py-16 md:py-24 border-b border-line">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
                    // 02_workspace.sh
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight">DEVELOPER WORKSPACE</h2>
                </div>
                <p className="font-mono text-xs text-muted">
                  Try: <span className="text-ink">help</span> · <span className="text-ink">whoami</span> · <span className="text-ink">projects</span> · <span className="text-ink">education</span> · <span className="text-ink">certs</span>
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

            {/* 06 EDUCATION & CERTIFICATIONS */}
            <EducationSection />

            {/* 07 TECH CONSTELLATION & SKILL MAP */}
            <TechConstellation />

            {/* 08 CONTACT */}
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
