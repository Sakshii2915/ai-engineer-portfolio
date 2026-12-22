// Edit your personal details here — kept strictly separated from presentation components.
// Do NOT commit API keys or private credentials in this file.

export const profile = {
  handle: 'sakshii2915',
  displayName: 'AI Engineer',
  roleLine: 'AI Engineer / Agentic Systems / Backend Engineering',
  headline: 'I BUILD INTELLIGENCE INTO SOFTWARE.',
  summary:
    'Designing reliable agentic workflows, retrieval-augmented generation pipelines, and hardened FastAPI + PostgreSQL backends built to survive real users.',
  location: 'Configure location in src/data/profile.js',
  links: {
    github: 'https://github.com/Sakshii2915',
    linkedin: '', // Add your real LinkedIn URL in src/data/profile.js
    email: '', // Add your real contact email in src/data/profile.js
  },
  experience: [
    {
      id: 'exp-01',
      type: 'INDEPENDENT ENGINEERING',
      period: 'VERIFIED REPO AUDIT // 2026',
      role: 'AI Systems & Backend Production Hardening',
      org: 'Open-Source Portfolio Systems (AgentVerse · RAG · DataPilot)',
      highlights: [
        'Audited 3 full-stack AI codebases across 15 engineering areas (security, Docker, DB isolation, LLM resilience, tests).',
        'Closed SQLGlot AST bypasses in DataPilot (CTE shadowing, qualified public.<cte>, PG DoS functions, subquery LIMIT) and scoped datapilot_ro strictly to 6 analytics tables.',
        'Hardened AgentVerse against SSRF (DNS/redirect validation + 512 KB cap), XSS (html.escape + safe_href), and unguarded LangGraph failure propagation.',
        'Fixed RAG Document Assistant Docker build, Nginx 1 MB cap (30M), pgvector casting + HNSW migration, CPU-only PyTorch wheels, and streaming PDF validation.',
      ],
      evidence: '40/40 DataPilot pytest · 45/45 AgentVerse pytest · 36/36 RAG pytest + e2e_verify',
    },
    {
      id: 'exp-02',
      type: 'INTERNSHIP / ROLE SLOT',
      period: 'ADD DATES',
      role: 'Configure Internship / Engineering Experience',
      org: 'Edit src/data/profile.js → profile.experience',
      highlights: [
        'Add verified employer, dates, backend/AI contributions, and measurable outcomes supported by real evidence.',
        'Intentionally left unpopulated rather than inventing fictional companies or fabricated metrics.',
      ],
      evidence: 'Pending user input',
      isTemplate: true,
    },
  ],
};
