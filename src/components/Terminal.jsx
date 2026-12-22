import React, { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillNodes } from '../data/skills';

const QUICK_COMMANDS = ['help', 'about', 'projects', 'skills', 'status', 'contact', 'clear'];

function runCommand(raw) {
  const clean = raw.trim();
  const [cmd, ...rest] = clean.toLowerCase().split(/\s+/);
  const arg = rest.join(' ');

  switch (cmd) {
    case '':
      return [];
    case 'help':
      return [
        'Available commands:',
        '  help            Show this command index',
        '  about           Role & engineering focus',
        '  projects        List audited AI systems + real test counts',
        '  skills          List core stack & mapped repositories',
        '  experience      Summary of engineering work',
        '  status          Honest live deployment status (no fake LIVE)',
        '  contact         GitHub, LinkedIn, and email links',
        '  open <name>     Jump to project (agentverse | rag | datapilot)',
        '  ls              List workspace files',
        '  whoami          Print current engineer handle',
        '  clear           Clear terminal output',
      ];
    case 'whoami':
      return [`${profile.handle} — ${profile.roleLine}`];
    case 'ls':
      return [
        '00_hero.tsx   01_workspace.sh   02_proof_of_work/   03_ai_systems.lab',
        '04_experience.md   05_stack.graph   06_contact.sh',
      ];
    case 'about':
      return [
        profile.headline,
        profile.summary,
        `Focus: Generative AI · Agentic Systems · Backend Engineering`,
      ];
    case 'projects':
      return projects.flatMap((p) => [
        `[${p.code}] ${p.name} (${p.status}) — ${p.testEvidence.passed}/${p.testEvidence.passed + p.testEvidence.failed} pytest (${p.testEvidence.runtime})`,
        `        repo: ${p.githubUrl}`,
      ]);
    case 'skills':
      return skillNodes.map((s) => `  • ${s.label.padEnd(15)} → ${s.projects.join(', ')}`);
    case 'experience':
      return profile.experience.map((e) => `  [${e.type}] ${e.role} (${e.period})`);
    case 'status':
      return [
        'Deployment status (honest — verified only):',
        ...projects.map((p) => `  ${p.name.padEnd(24)} ${p.status}  (${p.statusNote})`),
      ];
    case 'contact':
      return [
        `  GitHub   : ${profile.links.github}`,
        `  LinkedIn : ${profile.links.linkedin || 'Not configured yet (edit src/data/profile.js)'}`,
        `  Email    : ${profile.links.email || 'Not configured yet (edit src/data/profile.js)'}`,
      ];
    case 'open': {
      const target = projects.find((p) => p.id.includes(arg) || p.name.toLowerCase().includes(arg));
      if (!arg || !target) {
        return ['Usage: open agentverse | rag | datapilot'];
      }
      const el = document.getElementById(`project-${target.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return [`Scrolling to ${target.name} (${target.githubUrl})...`];
    }
    default:
      return [`command not found: ${clean}. Type 'help' for available commands.`];
  }
}

export default function Terminal({ queuedCommand, onQueuedConsumed, compact = false }) {
  const [lines, setLines] = useState([
    { type: 'sys', text: 'guest@sakshii2915.os — interactive portfolio shell ready.' },
    { type: 'sys', text: "Type 'help' or click a command chip below. (Ctrl+K opens palette.)" },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  const execute = (cmdText) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === 'clear') {
      setLines([{ type: 'sys', text: 'Terminal cleared.' }]);
      setInput('');
      return;
    }
    const output = runCommand(trimmed);
    setLines((prev) => [
      ...prev,
      { type: 'cmd', text: `$ ${trimmed}` },
      ...output.map((text) => ({ type: 'out', text })),
    ]);
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistIdx(-1);
    setInput('');
  };

  useEffect(() => {
    if (queuedCommand) {
      execute(queuedCommand);
      onQueuedConsumed?.();
    }
  }, [queuedCommand]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [lines]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, histIdx + 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div
      className="border border-line bg-obsidian font-mono text-xs flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-line bg-panel text-[10px] text-muted">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-lime-acid" aria-hidden="true" />
          <span className="uppercase tracking-widest text-ink">zsh — portfolio@local</span>
        </div>
        <span>interactive shell</span>
      </div>

      <div
        className={`p-4 overflow-y-auto space-y-1.5 leading-relaxed ${
          compact ? 'h-56' : 'h-72'
        }`}
        aria-live="polite"
      >
        {lines.map((line, i) => (
          <div
            key={i}
            className={
              line.type === 'cmd'
                ? 'text-lime-acid font-medium break-words'
                : line.type === 'sys'
                  ? 'text-muted break-words'
                  : 'text-ink/90 whitespace-pre-wrap break-words'
            }
          >
            {line.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          execute(input);
        }}
        className="flex items-center gap-2 px-4 py-2.5 border-t border-line bg-surface"
      >
        <span className="text-lime-acid font-bold select-none" aria-hidden="true">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help' and press Enter..."
          className="flex-1 bg-transparent text-ink placeholder-muted focus:outline-none text-xs"
          aria-label="Terminal command input"
        />
      </form>

      <div className="flex flex-wrap gap-1.5 px-3 py-2 border-t border-line bg-panel/60">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              execute(cmd);
            }}
            className="px-2 py-0.5 text-[10px] border border-line text-muted hover:border-lime-acid hover:text-lime-acid transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
