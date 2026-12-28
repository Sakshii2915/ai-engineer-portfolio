import React from 'react';
import { Command, Menu, X, TerminalSquare } from 'lucide-react';
import { profile } from '../data/profile';

export default function TopOsBar({ activeSection, onOpenPalette, mobileNavOpen, onToggleMobileNav }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-obsidian/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 md:px-6 h-12 font-mono text-[11px]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileNav}
            className="lg:hidden p-1.5 border border-line text-muted hover:text-lime-acid hover:border-lime-acid transition-colors"
            aria-label={mobileNavOpen ? 'Close workspace navigation' : 'Open workspace navigation'}
          >
            {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <a href="#hero" className="flex items-center gap-2 text-ink hover:text-lime-acid transition-colors shrink-0">
            <TerminalSquare className="w-4 h-4 text-lime-acid" aria-hidden="true" />
            <span className="font-semibold tracking-wider uppercase">{profile.handle}.os</span>
          </a>

          <span className="hidden sm:inline text-line">/</span>
          <span className="hidden sm:inline text-muted truncate">
            ~/portfolio/<span className="text-lime-acid">{activeSection}</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline-flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-muted border border-line px-2 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-acid" aria-hidden="true" />
            3/3 demos live (AgentVerse, RAG, DataPilot)
          </span>

          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 px-2.5 py-1 border border-line bg-surface text-ink hover:border-lime-acid hover:text-lime-acid transition-colors"
            aria-label="Open command palette (Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">CMD</span>
            <kbd className="text-[10px] text-muted border border-line px-1">Ctrl+K</kbd>
          </button>
        </div>
      </div>
      <div className="lime-scan-line" aria-hidden="true" />
    </header>
  );
}
