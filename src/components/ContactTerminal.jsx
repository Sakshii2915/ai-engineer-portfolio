import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function ContactTerminal() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="reveal py-16 md:py-24">
      <div className="mb-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
          // 08_contact.sh
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">INITIATE CONNECTION</h2>
        <p className="mt-3 text-sm text-muted max-w-2xl">
          Open to AI Engineering, Generative AI, Agentic Systems, and Backend Engineering opportunities. Phone number kept private.
        </p>
      </div>

      <div className="border border-line bg-surface/60 font-mono text-xs max-w-3xl">
        <div className="px-4 py-2 border-b border-line bg-panel text-[10px] text-muted flex justify-between">
          <span>./connect.sh --channel=all</span>
          <span className="text-lime-acid">READY</span>
        </div>

        <div className="p-6 md:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
            <div className="min-w-0">
              <div className="text-[10px] text-muted uppercase tracking-widest mb-1">GITHUB</div>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink hover:text-lime-acid transition-colors break-all"
              >
                {profile.links.github}
              </a>
            </div>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 border border-lime-acid text-lime-acid hover:bg-lime-acid hover:text-obsidian transition-colors font-semibold shrink-0"
            >
              <span>OPEN</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
            <div className="min-w-0">
              <div className="text-[10px] text-muted uppercase tracking-widest mb-1">LINKEDIN</div>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink hover:text-lime-acid transition-colors break-all"
              >
                {profile.links.linkedin}
              </a>
            </div>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 border border-line text-ink hover:border-lime-acid hover:text-lime-acid transition-colors shrink-0"
            >
              <span>OPEN</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] text-muted uppercase tracking-widest mb-1">EMAIL</div>
              <a
                href={`mailto:${profile.links.email}`}
                className="text-ink hover:text-lime-acid transition-colors break-all"
              >
                {profile.links.email}
              </a>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-2 border border-line text-ink hover:border-lime-acid hover:text-lime-acid transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-lime-acid" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex items-center gap-2 px-3 py-2 border border-lime-acid text-lime-acid hover:bg-lime-acid hover:text-obsidian transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>SEND</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-16 pt-6 border-t border-line flex flex-wrap justify-between gap-3 font-mono text-[10px] text-muted uppercase tracking-widest">
        <span>{profile.name} // {profile.handle}.os — React, Vite &amp; Tailwind</span>
        <span>Zero fake telemetry · Zero fabricated LIVE badges</span>
      </footer>
    </section>
  );
}
