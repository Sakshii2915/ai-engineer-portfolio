import React from 'react';

export default function ArchDiagram({ projectId }) {
  if (projectId === 'agentverse') {
    return (
      <svg viewBox="0 0 560 156" className="w-full h-auto" role="img" aria-label="AgentVerse architecture diagram">
        <rect x="6" y="48" width="98" height="58" fill="#111311" stroke="#262B26" />
        <text x="55" y="73" textAnchor="middle" fill="#EAECE8" fontSize="9.5" fontFamily="JetBrains Mono,monospace">STREAMLIT</text>
        <text x="55" y="90" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">6 Pages · XSS-Safe</text>

        <line x1="104" y1="77" x2="132" y2="77" stroke="#C6FF3E" strokeWidth="1.2" />
        <rect x="132" y="42" width="110" height="70" fill="#151815" stroke="#C6FF3E" />
        <text x="187" y="68" textAnchor="middle" fill="#C6FF3E" fontSize="9.5" fontFamily="JetBrains Mono,monospace">FASTAPI</text>
        <text x="187" y="84" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">Auth · Rate Limit</text>
        <text x="187" y="98" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">503 Health · JSON</text>

        <line x1="242" y1="77" x2="270" y2="77" stroke="#C6FF3E" strokeWidth="1.2" />
        <rect x="270" y="16" width="136" height="122" fill="#111311" stroke="#262B26" />
        <text x="338" y="34" textAnchor="middle" fill="#EAECE8" fontSize="9" fontFamily="JetBrains Mono,monospace">LANGGRAPH DAG</text>
        {['Supervisor', 'Researcher', 'Analyst', 'Fact-Checker', 'Reviewer ↻', 'Report Gen'].map((label, i) => (
          <text key={label} x="338" y={53 + i * 15} textAnchor="middle" fill={i === 4 ? '#C6FF3E' : '#8D948A'} fontSize="8" fontFamily="JetBrains Mono,monospace">
            {i + 1}. {label}
          </text>
        ))}

        <line x1="406" y1="48" x2="434" y2="48" stroke="#262B26" strokeWidth="1.2" />
        <rect x="434" y="22" width="120" height="50" fill="#151815" stroke="#262B26" />
        <text x="494" y="45" textAnchor="middle" fill="#EAECE8" fontSize="9" fontFamily="JetBrains Mono,monospace">GROQ + DDGS</text>
        <text x="494" y="60" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">gpt-oss-20b · Filter</text>

        <line x1="406" y1="108" x2="434" y2="108" stroke="#262B26" strokeWidth="1.2" />
        <rect x="434" y="84" width="120" height="50" fill="#151815" stroke="#262B26" />
        <text x="494" y="107" textAnchor="middle" fill="#EAECE8" fontSize="9" fontFamily="JetBrains Mono,monospace">SQLITE / PG 16</text>
        <text x="494" y="122" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">6 Tables · Local/Neon</text>
      </svg>
    );
  }

  if (projectId === 'rag-document-assistant') {
    return (
      <svg viewBox="0 0 560 156" className="w-full h-auto" role="img" aria-label="RAG Document Assistant architecture diagram">
        <rect x="6" y="48" width="96" height="58" fill="#111311" stroke="#262B26" />
        <text x="54" y="73" textAnchor="middle" fill="#EAECE8" fontSize="9.5" fontFamily="JetBrains Mono,monospace">REACT SPA</text>
        <text x="54" y="90" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">Vercel / Nginx 30M</text>

        <line x1="102" y1="77" x2="128" y2="77" stroke="#C6FF3E" strokeWidth="1.2" />
        <rect x="128" y="24" width="144" height="108" fill="#151815" stroke="#C6FF3E" />
        <text x="200" y="46" textAnchor="middle" fill="#C6FF3E" fontSize="9.5" fontFamily="JetBrains Mono,monospace">FASTAPI (CPU TORCH)</text>
        <text x="200" y="65" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">%PDF- + 1MB Stream</text>
        <text x="200" y="82" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">PyMuPDF (≤200 pgs)</text>
        <text x="200" y="99" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">Chunk 600 / 100</text>
        <text x="200" y="116" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">MiniLM-L6-v2 (384d)</text>

        <line x1="272" y1="50" x2="306" y2="50" stroke="#262B26" strokeWidth="1.2" />
        <rect x="306" y="22" width="126" height="52" fill="#111311" stroke="#262B26" />
        <text x="369" y="45" textAnchor="middle" fill="#EAECE8" fontSize="9" fontFamily="JetBrains Mono,monospace">PGVECTOR (NEON)</text>
        <text x="369" y="60" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">HNSW Cosine Index</text>

        <line x1="272" y1="108" x2="306" y2="108" stroke="#262B26" strokeWidth="1.2" />
        <rect x="306" y="84" width="126" height="50" fill="#111311" stroke="#262B26" />
        <text x="369" y="107" textAnchor="middle" fill="#EAECE8" fontSize="9" fontFamily="JetBrains Mono,monospace">PDF STORAGE</text>
        <text x="369" y="122" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">Volume / R2 Target</text>

        <line x1="432" y1="48" x2="454" y2="77" stroke="#C6FF3E" strokeWidth="1.2" />
        <rect x="454" y="48" width="100" height="58" fill="#151815" stroke="#262B26" />
        <text x="504" y="73" textAnchor="middle" fill="#EAECE8" fontSize="9" fontFamily="JetBrains Mono,monospace">OPENAI API</text>
        <text x="504" y="90" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">Cited Q&A + XML</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 560 156" className="w-full h-auto" role="img" aria-label="DataPilot architecture diagram">
      <rect x="6" y="48" width="96" height="58" fill="#111311" stroke="#262B26" />
      <text x="54" y="73" textAnchor="middle" fill="#EAECE8" fontSize="9.5" fontFamily="JetBrains Mono,monospace">REACT SPA</text>
      <text x="54" y="90" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">Recharts · Safe CSV</text>

      <line x1="102" y1="77" x2="128" y2="77" stroke="#C6FF3E" strokeWidth="1.2" />
      <rect x="128" y="34" width="124" height="86" fill="#151815" stroke="#C6FF3E" />
      <text x="190" y="60" textAnchor="middle" fill="#C6FF3E" fontSize="9.5" fontFamily="JetBrains Mono,monospace">FASTAPI</text>
      <text x="190" y="77" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">TTL Schema Cache</text>
      <text x="190" y="93" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">OpenAI Self-Repair</text>
      <text x="190" y="109" textAnchor="middle" fill="#8D948A" fontSize="8" fontFamily="JetBrains Mono,monospace">Daily Cap · 403 Demo</text>

      <line x1="252" y1="77" x2="278" y2="77" stroke="#C6FF3E" strokeWidth="1.2" />
      <rect x="278" y="42" width="118" height="70" fill="#111311" stroke="#262B26" />
      <text x="337" y="68" textAnchor="middle" fill="#EAECE8" fontSize="9.5" fontFamily="JetBrains Mono,monospace">SQLGLOT AST</text>
      <text x="337" y="84" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">6-Table Allowlist</text>
      <text x="337" y="98" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">Root LIMIT · No CTE Shadow</text>

      <line x1="396" y1="58" x2="424" y2="48" stroke="#C6FF3E" strokeWidth="1.2" />
      <rect x="424" y="20" width="130" height="52" fill="#151815" stroke="#C6FF3E" />
      <text x="489" y="43" textAnchor="middle" fill="#C6FF3E" fontSize="8.5" fontFamily="JetBrains Mono,monospace">RO: datapilot_ro</text>
      <text x="489" y="59" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">6 Tables · 10s Timeout</text>

      <line x1="396" y1="98" x2="424" y2="108" stroke="#262B26" strokeWidth="1.2" />
      <rect x="424" y="84" width="130" height="52" fill="#111311" stroke="#262B26" />
      <text x="489" y="107" textAnchor="middle" fill="#EAECE8" fontSize="8.5" fontFamily="JetBrains Mono,monospace">RW: primary</text>
      <text x="489" y="123" textAnchor="middle" fill="#8D948A" fontSize="7.5" fontFamily="JetBrains Mono,monospace">query_history only</text>
    </svg>
  );
}
