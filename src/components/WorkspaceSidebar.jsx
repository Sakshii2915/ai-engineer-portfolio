import React from 'react';
import {
  FolderOpen,
  FileCode2,
  GitBranch,
  Terminal,
  Cpu,
  Mail,
  UserCheck,
  User,
  GraduationCap,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'hero', file: '00_hero.tsx', label: 'Hero & Status', icon: Terminal },
  { id: 'about', file: '01_about.md', label: 'About Me', icon: User },
  { id: 'workspace', file: '02_workspace.sh', label: 'Dev Workspace', icon: FolderOpen },
  { id: 'proof', file: '03_proof_of_work/', label: 'Proof of Work', icon: FileCode2 },
  { id: 'lab', file: '04_ai_systems.lab', label: 'AI Systems Lab', icon: Cpu },
  { id: 'experience', file: '05_experience.md', label: 'Experience', icon: UserCheck },
  { id: 'education', file: '06_education.log', label: 'Education & Certs', icon: GraduationCap },
  { id: 'stack', file: '07_stack.graph', label: 'Tech Constellation', icon: GitBranch },
  { id: 'contact', file: '08_contact.sh', label: 'Contact', icon: Mail },
];

export default function WorkspaceSidebar({ activeSection, onNavigate, mobileOpen, onCloseMobile }) {
  const navContent = (showClose = false) => (
    <div className="flex flex-col h-full justify-between p-4 font-mono text-[11px]">
      <div>
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted px-2 mb-3 flex items-center justify-between">
          <span>EXPLORER</span>
          {showClose ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="px-2 py-0.5 border border-line text-ink hover:border-lime-acid hover:text-lime-acid transition-colors"
              aria-label="Close navigation drawer"
            >
              ESC ✕
            </button>
          ) : (
            <span className="text-lime-acid">v1.1</span>
          )}
        </div>

        <nav aria-label="Workspace navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  onNavigate(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`group flex items-center gap-2.5 px-2.5 py-2 border-l-2 transition-colors ${
                  isActive
                    ? 'border-lime-acid bg-panel text-lime-acid'
                    : 'border-transparent text-muted hover:text-ink hover:bg-surface'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.file}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-8 border-t border-line pt-4 px-2 space-y-2 text-[10px] text-muted">
          <div className="uppercase tracking-[0.16em] text-ink/70">STATUS LEGEND</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime-acid" />
            <span>LIVE — verified public</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-status-partial" />
            <span>PARTIAL — degraded</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-status-offline" />
            <span>OFFLINE — not deployed</span>
          </div>
        </div>
      </div>

      <div className="border-t border-line pt-3 px-2 text-[10px] text-muted space-y-1">
        <div>SHORTCUT: <span className="text-ink">Ctrl+K</span></div>
        <div>ENGINEER: <span className="text-ink">Sakshi Sarswat</span></div>
        <div>AUDIT: <span className="text-lime-acid">3 repos verified</span></div>
        <div className="text-[9px] leading-relaxed">
          No fake telemetry. Metrics reflect real resume data &amp; local pytest runs.
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-60 shrink-0 border-r border-line bg-surface/60 sticky top-[49px] h-[calc(100vh-49px)] overflow-y-auto">
        {navContent(false)}
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Workspace navigation drawer">
          <div className="w-64 bg-surface border-r border-line h-full overflow-y-auto shadow-2xl">
            {navContent(true)}
          </div>
          <button
            type="button"
            className="flex-1 bg-black/70"
            onClick={onCloseMobile}
            aria-label="Close menu backdrop"
          />
        </div>
      )}
    </>
  );
}
