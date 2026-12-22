import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowRight, ExternalLink, X } from 'lucide-react';
import { NAV_ITEMS } from './WorkspaceSidebar';
import { projects } from '../data/projects';
import { profile } from '../data/profile';

export default function CommandPalette({ open, onClose, onNavigate, onRunTerminalCommand }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navActions = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigate',
      label: `Go to ${item.label}`,
      meta: item.file,
      run: () => onNavigate(item.id),
    }));

    const projectActions = projects.flatMap((p) => [
      {
        id: `jump-${p.id}`,
        group: 'Proof of Work',
        label: `Inspect ${p.name} case study`,
        meta: p.file,
        keywords: `${p.name} ${p.file} ${p.subtitle} ${p.stack.join(' ')}`.toLowerCase(),
        run: () => {
          onNavigate('proof');
          setTimeout(() => {
            document.getElementById(`project-${p.id}`)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        },
      },
      {
        id: `gh-${p.id}`,
        group: 'Repositories',
        label: `Open ${p.name} on GitHub`,
        meta: p.code,
        keywords: `${p.name} ${p.file} ${p.stack.join(' ')} github`.toLowerCase(),
        external: true,
        run: () => window.open(p.githubUrl, '_blank', 'noopener,noreferrer'),
      },
    ]);

    const shellActions = ['help', 'whoami', 'about', 'projects', 'skills', 'experience', 'education', 'certs', 'status', 'contact'].map(
      (cmd) => ({
        id: `cmd-${cmd}`,
        group: 'Terminal',
        label: `Run \`${cmd}\` in workspace shell`,
        meta: 'shell',
        run: () => {
          onNavigate('workspace');
          onRunTerminalCommand(cmd);
        },
      })
    );

    const extActions = [
      {
        id: 'ext-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        meta: profile.handle,
        keywords: 'github sakshi code repos',
        external: true,
        run: () => window.open(profile.links.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        meta: 'linkedin',
        keywords: 'linkedin sakshi sarswat connect profile',
        external: true,
        run: () => window.open(profile.links.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-email',
        group: 'Links',
        label: `Email ${profile.links.email}`,
        meta: 'mailto',
        keywords: 'email mail contact sakshi',
        external: true,
        run: () => {
          window.location.href = `mailto:${profile.links.email}`;
        },
      },
    ];

    return [...navActions, ...projectActions, ...shellActions, ...extActions];
  }, [onNavigate, onRunTerminalCommand]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.meta.toLowerCase().includes(q) ||
        (a.keywords && a.keywords.includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  const execute = (item) => {
    if (!item) return;
    item.run();
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      execute(filtered[selectedIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-panel border border-lime-acid/70 shadow-2xl font-mono"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-line">
          <Search className="w-4 h-4 text-lime-acid shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, file, project, or section..."
            className="flex-1 bg-transparent text-sm text-ink placeholder-muted focus:outline-none"
            aria-label="Filter commands"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-muted hover:text-ink"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-muted">
              No matching commands for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => execute(item)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-xs transition-colors ${
                    active ? 'bg-lime-acid text-obsidian' : 'text-ink hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`text-[10px] uppercase tracking-wider px-1.5 py-0.5 border shrink-0 ${
                        active ? 'border-obsidian/40 text-obsidian' : 'border-line text-muted'
                      }`}
                    >
                      {item.group}
                    </span>
                    <span className="truncate font-medium">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span className={`text-[10px] ${active ? 'text-obsidian/70' : 'text-muted'}`}>
                      {item.meta}
                    </span>
                    {item.external ? (
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2 border-t border-line text-[10px] text-muted bg-surface">
          <span>↑↓ navigate · Enter select · Esc close</span>
          <span>Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
