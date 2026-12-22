import React from 'react';

const STYLES = {
  LIVE: 'border-lime-acid text-lime-acid bg-lime-acid/10',
  PARTIAL: 'border-status-partial text-status-partial bg-status-partial/10',
  OFFLINE: 'border-status-offline text-status-offline bg-status-offline/10',
};

const LABELS = {
  LIVE: 'LIVE',
  PARTIAL: 'PARTIAL',
  OFFLINE: 'OFFLINE',
};

export default function StatusBadge({ status = 'OFFLINE', title }) {
  const key = STYLES[status] ? status : 'OFFLINE';
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[10px] font-semibold tracking-widest uppercase ${STYLES[key]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
      {LABELS[key]}
    </span>
  );
}
