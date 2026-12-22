// Interactive technical constellation nodes & project edges.
export const skillGroups = [
  { id: 'ai', label: 'AI & Agentic Systems' },
  { id: 'backend', label: 'Backend & Data Layer' },
  { id: 'infra', label: 'Containers & Delivery' },
];

export const skillNodes = [
  { id: 'python', label: 'Python', group: 'backend', x: 18, y: 38, projects: ['AgentVerse', 'RAG Document Assistant', 'DataPilot'], note: 'Core runtime (3.12) across all FastAPI services, AST validators, and agent pipelines.' },
  { id: 'fastapi', label: 'FastAPI', group: 'backend', x: 38, y: 24, projects: ['AgentVerse', 'RAG Document Assistant', 'DataPilot'], note: 'Async/sync APIs, Pydantic v2 validation, lifespan hooks, middleware, 503 readiness probes.' },
  { id: 'langgraph', label: 'LangGraph', group: 'ai', x: 64, y: 18, projects: ['AgentVerse'], note: '6-node StateGraph orchestration with conditional failure short-circuits and bounded review loops.' },
  { id: 'openai', label: 'OpenAI API', group: 'ai', x: 80, y: 40, projects: ['AgentVerse', 'RAG Document Assistant', 'DataPilot'], note: 'Structured JSON outputs, explicit timeouts, max_retries, max_tokens caps, and usage logging.' },
  { id: 'pytorch', label: 'PyTorch', group: 'ai', x: 74, y: 74, projects: ['RAG Document Assistant'], note: 'CPU-only wheel builds powering local all-MiniLM-L6-v2 sentence embeddings.' },
  { id: 'postgresql', label: 'PostgreSQL', group: 'backend', x: 34, y: 66, projects: ['AgentVerse', 'RAG Document Assistant', 'DataPilot'], note: 'pgvector HNSW cosine search, dual RW/RO role isolation, statement_timeout defense-in-depth.' },
  { id: 'sqlalchemy', label: 'SQLAlchemy', group: 'backend', x: 16, y: 74, projects: ['AgentVerse', 'RAG Document Assistant', 'DataPilot'], note: 'ORM models, bounded connection pooling, selectinload N+1 fixes, and safe parameterization.' },
  { id: 'docker', label: 'Docker', group: 'infra', x: 52, y: 50, projects: ['AgentVerse', 'RAG Document Assistant', 'DataPilot'], note: 'Multi-stage non-root builds, .dockerignore hygiene, unprivileged Nginx, and healthchecks.' },
  { id: 'gha', label: 'GitHub Actions', group: 'infra', x: 50, y: 84, projects: ['Recommended CI/CD Baseline'], note: 'Listed in core toolkit; automated workflows planned across all three repositories.' },
];

export const skillEdges = [
  ['python', 'fastapi'],
  ['python', 'sqlalchemy'],
  ['fastapi', 'langgraph'],
  ['fastapi', 'openai'],
  ['fastapi', 'postgresql'],
  ['fastapi', 'docker'],
  ['langgraph', 'openai'],
  ['postgresql', 'sqlalchemy'],
  ['postgresql', 'docker'],
  ['pytorch', 'docker'],
  ['pytorch', 'openai'],
  ['docker', 'gha'],
];
