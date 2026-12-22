import React, { useState } from 'react';
import { skillNodes, skillEdges, skillGroups } from '../data/skills';

export default function TechConstellation() {
  const [activeId, setActiveId] = useState('fastapi');
  const [focusedId, setFocusedId] = useState(null);
  const [groupFilter, setGroupFilter] = useState('all');

  const nodeMap = Object.fromEntries(skillNodes.map((n) => [n.id, n]));
  const activeNode = nodeMap[activeId];

  const isHighlighted = (id) => {
    if (groupFilter !== 'all' && nodeMap[id].group !== groupFilter) return false;
    if (id === activeId) return true;
    return skillEdges.some(
      ([a, b]) => (a === activeId && b === id) || (b === activeId && a === id)
    );
  };

  return (
    <section id="stack" className="reveal py-16 md:py-24 border-b border-line">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
            // 05_stack.graph
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">TECH CONSTELLATION</h2>
        </div>

        <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setGroupFilter('all')}
            className={`px-2.5 py-1 border uppercase tracking-wider ${
              groupFilter === 'all' ? 'border-lime-acid bg-lime-acid text-obsidian font-semibold' : 'border-line text-muted hover:text-ink'
            }`}
          >
            All
          </button>
          {skillGroups.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroupFilter(g.id)}
              className={`px-2.5 py-1 border uppercase tracking-wider ${
                groupFilter === g.id ? 'border-lime-acid bg-lime-acid text-obsidian font-semibold' : 'border-line text-muted hover:text-ink'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-line bg-obsidian">
        <div className="lg:col-span-8 p-4 md:p-6 border-b lg:border-b-0 lg:border-r border-line">
          <svg viewBox="0 0 100 100" className="w-full aspect-[16/10] bg-tech-grid" role="img" aria-label="Interactive technology constellation">
            {/* Edges never intercept pointer clicks */}
            <g className="pointer-events-none">
              {skillEdges.map(([a, b]) => {
                const na = nodeMap[a];
                const nb = nodeMap[b];
                const active = a === activeId || b === activeId;
                return (
                  <line
                    key={`${a}-${b}`}
                    x1={na.x}
                    y1={na.y}
                    x2={nb.x}
                    y2={nb.y}
                    stroke={active ? '#C6FF3E' : '#262B26'}
                    strokeWidth={active ? 0.55 : 0.3}
                    opacity={active ? 0.95 : 0.65}
                  />
                );
              })}
            </g>

            {/* Nodes rendered strictly above edges with generous hit target & opaque label pills */}
            {skillNodes.map((node) => {
              const lit = isHighlighted(node.id);
              const selected = node.id === activeId;
              const isFocused = node.id === focusedId;
              const pillWidth = Math.max(12, node.label.length * 2.15 + 3.2);
              return (
                <g
                  key={node.id}
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  onFocus={() => {
                    setFocusedId(node.id);
                    setActiveId(node.id);
                  }}
                  onBlur={() => setFocusedId(null)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${node.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                >
                  {/* Custom non-obscuring keyboard focus ring */}
                  {isFocused && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={4.8}
                      fill="none"
                      stroke="#C6FF3E"
                      strokeWidth={0.45}
                      strokeDasharray="1.2 0.8"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={selected ? 3.0 : 2.1}
                    fill={selected ? '#C6FF3E' : lit ? '#EAECE8' : '#3C433C'}
                  />
                  {/* Transparent larger click/tap target */}
                  <circle cx={node.x} cy={node.y} r={6} fill="transparent" />
                  <rect
                    x={node.x - pillWidth / 2}
                    y={node.y - 8.2}
                    width={pillWidth}
                    height={4.6}
                    rx={0.6}
                    fill="#0A0B0A"
                    fillOpacity={0.92}
                    stroke={selected ? '#C6FF3E' : '#262B26'}
                    strokeWidth={0.22}
                  />
                  <text
                    x={node.x}
                    y={node.y - 4.9}
                    textAnchor="middle"
                    fill={selected ? '#C6FF3E' : lit ? '#EAECE8' : '#6A7168'}
                    fontSize="2.7"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight={selected ? 700 : 400}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-4 p-6 bg-panel/70 flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted mb-2">SELECTED NODE</div>
            <h3 className="text-2xl font-sans font-bold text-lime-acid mb-3">{activeNode.label}</h3>
            <p className="font-sans text-sm text-ink/90 leading-relaxed mb-5">{activeNode.note}</p>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted mb-2">USED IN</div>
            <div className="flex flex-wrap gap-1.5">
              {activeNode.projects.map((proj) => (
                <span key={proj} className="px-2 py-0.5 border border-line bg-obsidian text-ink text-[10px]">
                  {proj}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-line text-[10px] text-muted">
            Hover, click, or press Tab/Enter on any node to inspect real repository connections.
          </div>
        </div>
      </div>
    </section>
  );
}
