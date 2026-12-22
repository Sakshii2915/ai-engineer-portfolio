import React, { useState } from 'react';
import { projects } from '../data/projects';
import { SQL_PRESETS, inspectSql } from '../utils/sqlInspector';

const LAB_TABS = [
  { id: 'agent', label: '01 AgentVerse Network' },
  { id: 'rag', label: '02 RAG Pipeline Inspector' },
  { id: 'sql', label: '03 DataPilot SQL Guard' },
];

export default function AiSystemsLab() {
  const [tab, setTab] = useState('agent');

  // AgentVerse state
  const avProject = projects[0];
  const [activeNode, setActiveNode] = useState(0);
  const [simulateFail, setSimulateFail] = useState(false);

  // RAG state
  const ragProject = projects[1];
  const [activeStage, setActiveStage] = useState(0);

  // SQL state
  const [sqlValue, setSqlValue] = useState(SQL_PRESETS[0].sql);
  const sqlCheck = inspectSql(sqlValue);

  const selectedNode = avProject.agentNodes[activeNode];
  const selectedStage = ragProject.pipelineStages[activeStage];

  return (
    <section id="lab" className="reveal py-16 md:py-24 border-b border-line">
      <div className="mb-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-acid mb-3">
          // 04_ai_systems.lab
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">AI SYSTEMS LAB</h2>
        <p className="mt-3 text-sm text-muted max-w-2xl">
          Interactive inspection of the real agent routing, retrieval contracts, and AST SQL safety logic powering all three repositories.
          Labeled clearly as architecture/rule simulations — not live LLM calls.
        </p>
      </div>

      {/* Lab Tab Bar */}
      <div className="flex flex-wrap border-t border-l border-r border-line bg-panel">
        {LAB_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-5 py-3 font-mono text-xs border-r border-line transition-colors ${
              tab === t.id
                ? 'bg-lime-acid text-obsidian font-semibold'
                : 'text-muted hover:text-ink hover:bg-surface'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="border border-line bg-obsidian p-6 md:p-8">
        {tab === 'agent' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="font-mono text-[11px] text-muted">
                Click any LangGraph node to inspect state delta &amp; hardening guardrails.
              </div>
              <label className="font-mono text-[11px] inline-flex items-center gap-2 cursor-pointer border border-line px-3 py-1.5 bg-surface">
                <input
                  type="checkbox"
                  checked={simulateFail}
                  onChange={(e) => setSimulateFail(e.target.checked)}
                  className="accent-lime-acid"
                />
                <span>Simulate node failure short-circuit</span>
              </label>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
              {avProject.agentNodes.map((n, idx) => {
                const isActive = idx === activeNode;
                const skipped = simulateFail && idx > activeNode && activeNode < 4;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveNode(idx)}
                    className={`p-3 border text-left font-mono transition-colors ${
                      isActive
                        ? 'border-lime-acid bg-lime-acid/10 text-lime-acid'
                        : skipped
                          ? 'border-status-offline/40 bg-status-offline/5 text-status-offline/60 line-through'
                          : 'border-line bg-surface text-ink hover:border-lime-acid/50'
                    }`}
                  >
                    <div className="text-[10px] opacity-70 mb-1">NODE {n.phase}</div>
                    <div className="text-xs font-semibold">{n.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="border border-line bg-surface p-5 font-mono text-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-lime-acid font-semibold uppercase">
                  [{selectedNode.phase}] {selectedNode.title}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] border ${
                    simulateFail && activeNode < 4
                      ? 'border-status-offline text-status-offline'
                      : 'border-lime-acid text-lime-acid'
                  }`}
                >
                  {simulateFail && activeNode < 4 ? 'SHORT-CIRCUIT → END' : 'ACTIVE EDGE'}
                </span>
              </div>
              <p className="font-sans text-sm text-ink/90">{selectedNode.role}</p>
              <div className="text-muted">
                <span className="text-ink">STATE:</span> {selectedNode.stateKey}
              </div>
              <div className="text-muted">
                <span className="text-lime-acid">GUARDRAIL:</span> {selectedNode.guardrail}
              </div>
            </div>
          </div>
        )}

        {tab === 'rag' && (
          <div>
            <div className="font-mono text-[11px] text-muted mb-5">
              Verified 5-stage ingestion &amp; retrieval pipeline from <code>rag-document-assistant</code>.
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-6">
              {ragProject.pipelineStages.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`p-3 border text-left font-mono transition-colors ${
                    idx === activeStage
                      ? 'border-lime-acid bg-lime-acid/10 text-lime-acid'
                      : 'border-line bg-surface text-ink hover:border-lime-acid/50'
                  }`}
                >
                  <div className="text-xs font-semibold">{s.title}</div>
                </button>
              ))}
            </div>
            <div className="border border-line bg-surface p-5 font-mono text-xs space-y-3">
              <div className="text-lime-acid font-semibold">{selectedStage.title}</div>
              <div className="text-[11px] text-muted">SOURCE: {selectedStage.file}</div>
              <p className="font-sans text-sm text-ink/90">{selectedStage.detail}</p>
              <pre className="p-3 bg-obsidian border border-line text-lime-acid/90 overflow-x-auto text-[11px]">
                {selectedStage.spec}
              </pre>
            </div>
          </div>
        )}

        {tab === 'sql' && (
          <div>
            <div className="font-mono text-[11px] text-muted mb-4">
              Client-side mirror of DataPilot&apos;s hardened <code>sql_validator.py</code> rules. Try presets or type custom SQL.
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {SQL_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSqlValue(preset.sql)}
                  className={`px-2.5 py-1 border font-mono text-[10px] transition-colors ${
                    sqlValue === preset.sql
                      ? 'border-lime-acid bg-lime-acid text-obsidian font-semibold'
                      : 'border-line bg-surface text-muted hover:text-ink hover:border-lime-acid'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <textarea
              rows={2}
              value={sqlValue}
              onChange={(e) => setSqlValue(e.target.value)}
              className="w-full p-3 border border-line bg-surface font-mono text-xs text-ink focus:border-lime-acid focus:outline-none mb-4"
              aria-label="SQL query input for safety inspection"
            />

            <div className="border border-line bg-surface p-4 font-mono text-xs space-y-2">
              <span
                className={`inline-block px-2 py-0.5 border text-[10px] font-semibold uppercase tracking-widest ${
                  sqlCheck.ok
                    ? 'border-lime-acid text-lime-acid bg-lime-acid/10'
                    : 'border-status-offline text-status-offline bg-status-offline/10'
                }`}
              >
                {sqlCheck.ok ? 'ALLOWED (READ-ONLY)' : 'REJECTED BY AST GUARD'}
              </span>
              <p className="text-ink/90">{sqlCheck.reason}</p>
              {sqlCheck.sanitized && (
                <pre className="p-3 bg-obsidian border border-line text-lime-acid whitespace-pre-wrap break-words text-[11px]">
                  {sqlCheck.sanitized}
                </pre>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
