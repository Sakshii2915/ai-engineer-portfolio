// Single source of truth for Proof of Work & AI Systems Lab.
// Status meanings:
//   LIVE    = verified working public demo
//   PARTIAL = some functionality unavailable
//   OFFLINE = demo currently unavailable / not yet deployed

export const projects = [
  {
    id: 'agentverse',
    code: 'SYS-01',
    file: 'agentverse.graph',
    name: 'AgentVerse',
    subtitle: 'Multi-Agent Research System',
    status: 'OFFLINE',
    statusNote: 'Hardened locally (45/45 pytest passed). Pending Render + Neon + Streamlit deployment & live API keys.',
    githubUrl: 'https://github.com/Sakshii2915/AgentVerse',
    liveUrl: null,
    summary:
      'Supervisor-led six-agent LangGraph research system coordinating Researcher, Analyst, Fact-Checker, Reviewer, and Report Generator nodes with structured outputs, canonical URL deduplication, evidence validation, and failure isolation.',
    stack: ['Python', 'LangGraph', 'OpenAI API', 'FastAPI', 'PostgreSQL', 'Docker', 'GitHub Actions', 'LangSmith'],
    capabilities: [
      { label: 'Supervisor-led multi-agent architecture', status: 'verified' },
      { label: 'Specialised agents & conditional routing', status: 'verified' },
      { label: 'Persistent relational state (PostgreSQL / SQLAlchemy)', status: 'verified' },
      { label: 'Structured LLM outputs & tool calling', status: 'verified' },
      { label: 'Evidence validation & bounded revisions', status: 'verified' },
      { label: 'Failure isolation & timeout handling', status: 'verified' },
    ],
    testEvidence: {
      passed: 45,
      failed: 0,
      runtime: '4.54s',
      python: '3.12.3',
      note: 'Includes 21 security tests (13 SSRF cases, XSS escaping, failure short-circuit, terminal cancel guard, read-only demo 403, API auth 401). Run with SEARCH_PROVIDER=mock; live OpenAI/Tavily & LangSmith tracing remain pending staging keys.',
    },
    benchmarkNote: 'No live latency/cost numbers claimed — pending deployment with real OpenAI + Tavily keys. GitHub Actions & LangSmith are part of the target CI/observability stack.',
    caseStudy: {
      problem:
        'SSRF bypasses in URL validation, unvalidated redirects, unconditional LangGraph edges continuing after failure, duplicate batch citation numbers, silent mock fallbacks, and unescaped HTML inside Streamlit markdown.',
      solution: [
        'Rewrote is_valid_http_url() to check parsed.hostname, public IPs, and DNS resolution; disabled auto-redirects with per-hop validation + 512 KB streaming cap.',
        'Added _route_on_failure conditional edges to short-circuit cleanly to END when any node fails, plus hard max_iterations bounds.',
        'Fixed sequential citation numbering, terminal-state guard in cancel_job(), and N+1 history queries (selectinload).',
        'Added safe_html.py (html.escape + safe_href) across Streamlit components and pages 1–5.',
        'Split requirements into backend/frontend/dev, built multi-stage non-root Dockerfiles, and added read-only demo mode + rate/daily caps.',
      ],
      next: [
        'Deploy Render Free API + Neon Postgres + Streamlit UI and test with real OpenAI/Tavily keys.',
        'Add LangGraph checkpointer (PostgresSaver) and GitHub Actions CI workflow + LangSmith live trace verification.',
      ],
    },
    agentNodes: [
      {
        id: 'supervisor',
        title: 'Supervisor',
        phase: '01',
        role: 'Decomposes research question into prioritized subtopics and queries.',
        stateKey: 'plan: SupervisorPlanOutput',
        guardrail: 'Fails fast in prod if OPENAI_API_KEY missing and ALLOW_MOCK_LLM=false.',
      },
      {
        id: 'researcher',
        title: 'Researcher',
        phase: '02',
        role: 'Queries Tavily (fallback: DuckDuckGo), normalizes canonical URLs, extracts text.',
        stateKey: 'sources: List[ExtractedEvidence]',
        guardrail: 'SSRF-hardened DNS/redirect checks + 512 KB max body + sequential citation IDs.',
      },
      {
        id: 'analyst',
        title: 'Analyst',
        phase: '03',
        role: 'Synthesizes patterns, direct facts vs projections, opportunities, risks, and gaps.',
        stateKey: 'analysis: AnalystOutput',
        guardrail: 'Context bounded to 15 sources × 400 chars.',
      },
      {
        id: 'fact_checker',
        title: 'Fact-Checker',
        phase: '04',
        role: 'Audits claims against retrieved citations and flags contradictions.',
        stateKey: 'fact_check: FactCheckerOutput',
        guardrail: 'Structured Pydantic output persisted to relational claims table.',
      },
      {
        id: 'reviewer',
        title: 'Reviewer',
        phase: '05',
        role: 'Checks completeness and routes either back to research/analysis or forward to report.',
        stateKey: 'review: ReviewerOutput',
        guardrail: 'Hard max_iterations loop bound prevents runaway API spend.',
      },
      {
        id: 'report_generator',
        title: 'Report Generator',
        phase: '06',
        role: 'Produces executive Markdown report with linked citations and in-memory PDF export.',
        stateKey: 'report: ReportGeneratorOutput',
        guardrail: 'Quoted sanitized Content-Disposition header; cached PDF bytes in Streamlit.',
      },
    ],
  },
  {
    id: 'rag-document-assistant',
    code: 'SYS-02',
    file: 'rag_pipeline.py',
    name: 'RAG-Based Document Assistant',
    subtitle: 'Grounded PDF Q&A with Embeddings & pgvector',
    status: 'OFFLINE',
    statusNote: 'Hardened & locally verified (36/36 pytest + e2e_verify passed with real all-MiniLM-L6-v2). Pending cloud hosting + Neon pgvector + R2 storage.',
    githubUrl: 'https://github.com/Sakshii2915/rag-document-assistant',
    liveUrl: null,
    summary:
      'Extracts page-indexed text from PDFs via PyMuPDF, chunks with overlap, generates 384-d embeddings with Sentence Transformers (all-MiniLM-L6-v2), retrieves via PostgreSQL pgvector cosine search, and synthesizes source-grounded answers with citations.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Sentence Transformers', 'Docker'],
    capabilities: [
      { label: 'PDF ingestion (magic-byte & streaming validation)', status: 'verified' },
      { label: 'Text extraction & overlap chunking', status: 'verified' },
      { label: 'Embedding generation (all-MiniLM-L6-v2)', status: 'verified' },
      { label: 'Semantic retrieval (pgvector HNSW cosine)', status: 'verified' },
      { label: 'Hybrid retrieval & reranking', status: 'planned' },
      { label: 'Source-grounded answers & page citations', status: 'verified' },
    ],
    testEvidence: {
      passed: 36,
      failed: 0,
      runtime: '31.55s',
      python: '3.12.3',
      note: '36/36 pytest + full 9-step e2e_verify.py PASSED with real sentence-transformers all-MiniLM-L6-v2 and ALLOW_FALLBACK_EMBEDDINGS=false. Live Neon pgvector & OpenAI API remain pending deploy.',
    },
    benchmarkNote:
      'DISCLOSURE — 5-document synthetic smoke corpus ONLY (NOT a general production benchmark): all-MiniLM-L6-v2 scored Top-1 = 1.0 and MRR = 1.0 (384d, 8.198s load, 300.71ms/10 texts, 431.3 MB RSS / +21.2 MB delta). Production eval (50–200+ docs) & OpenAI text-embedding-3-small comparison remain pending.',
    caseStudy: {
      problem:
        'Broken backend Dockerfile COPY path, CUDA PyTorch bloat, Nginx 1 MB body cap vs 25 MB uploads, missing pgvector ::vector cast & HNSW index, missing rollback(), unused sanitize_filename(), RAM-buffering uploads, and silent MD5 random embeddings.',
      solution: [
        'Fixed Dockerfile with CPU-only PyTorch wheels, multi-stage non-root image, HF_HOME cache, and Nginx client_max_body_size 30M.',
        'Added CAST(:query_vector AS vector), ORDER BY distance ASC, db.rollback() on error, and Alembic migration 002_add_hnsw_index.py.',
        'Hardened uploads with 1 MB streaming cap, %PDF- magic bytes, sanitize_filename(), path containment check, MAX_PDF_PAGES=200, and DB-first delete.',
        'Disabled silent MD5/mock fallbacks in production, added threading.Lock around model load, read-only demo mode (403), auth (401), and daily caps (429).',
      ],
      next: [
        'Run evaluate_embeddings.py on a real 50–200+ doc corpus comparing local 384-d vs OpenAI text-embedding-3-small.',
        'Add BM25/hybrid retrieval + reranking stage, verify live Neon pgvector migrations (001 + 002), and wire Cloudflare R2 PDF storage.',
      ],
    },
    pipelineStages: [
      {
        id: 'upload',
        title: '01 Upload Gate',
        file: 'backend/app/api/documents.py',
        spec: '1 MB streaming read · %PDF- magic bytes · sanitize_filename() · resolve() containment · 25 MB cap',
        detail: 'Rejects spoofed extensions, path traversal, empty files, and invalid chunk_overlap before touching PyMuPDF.',
      },
      {
        id: 'extract',
        title: '02 PDF Extract',
        file: 'backend/app/services/pdf_service.py',
        spec: 'PyMuPDF (fitz) · try/finally: doc.close() · MAX_PDF_PAGES = 200',
        detail: 'Preserves 1-indexed page numbers and rejects encrypted, corrupted, scanned, or oversized PDFs cleanly with HTTP 400.',
      },
      {
        id: 'chunk',
        title: '03 Chunking',
        file: 'backend/app/services/chunking_service.py',
        spec: 'DEFAULT_CHUNK_SIZE = 600 · DEFAULT_CHUNK_OVERLAP = 100',
        detail: 'Sentence-aware sliding window preserving page_number and chunk_index metadata for verifiable citations.',
      },
      {
        id: 'embed',
        title: '04 Embeddings',
        file: 'backend/app/services/embedding_service.py',
        spec: 'all-MiniLM-L6-v2 (384d) · threading.Lock · batch_size = 32',
        detail: 'CPU-only PyTorch in Docker. Silent MD5 random-vector fallback is disabled in production.',
      },
      {
        id: 'retrieve',
        title: '05 pgvector Search',
        file: 'vector_service.py + 002_add_hnsw_index.py',
        spec: 'CAST(:query_vector AS vector) · HNSW vector_cosine_ops · ORDER BY distance ASC',
        detail: 'Parameterized cosine similarity query with explicit rollback on failure and XML-delimited context grounding. Hybrid BM25 + reranking is planned next.',
      },
    ],
  },
  {
    id: 'datapilot',
    code: 'SYS-03',
    file: 'sql_guard.ast',
    name: 'DataPilot',
    subtitle: 'Natural Language to SQL Analytics Agent',
    status: 'LIVE',
    statusNote: 'Live on Vercel (Groq Mode openai/gpt-oss-20b + SQLite). Local pytest: 42 passed, 2 skipped.',
    githubUrl: 'https://github.com/Sakshii2915/datapilot',
    liveUrl: 'https://datapilot-blue.vercel.app',
    summary:
      'Translates natural-language analytics questions into schema-aware, AST-validated read-only SQL via OpenAI, executing through a strictly scoped PostgreSQL role with safety constraints, automated query correction, and safe CSV export.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'OpenAI API', 'pytest', 'Docker'],
    capabilities: [
      { label: 'Natural-language-to-SQL workflow', status: 'verified' },
      { label: 'Schema-aware query generation', status: 'verified' },
      { label: 'SQL validation & read-only execution', status: 'verified' },
      { label: 'Role-based authorization (datapilot_ro)', status: 'verified' },
      { label: 'Query safety constraints (timeout & LIMIT)', status: 'verified' },
      { label: 'Automated query correction loop', status: 'verified' },
    ],
    testEvidence: {
      passed: 40,
      failed: 0,
      runtime: '0.62s',
      python: '3.12.3',
      note: 'Includes 15 security regression tests (CTE shadowing, qualified CTE bypass, PG DoS functions, root LIMIT, LIMIT <= 0, SQLite RO URI, read-only demo 403, API auth 401, rate/daily limits 429, prompt delimiters).',
    },
    benchmarkNote: 'No live accuracy/latency numbers claimed — pending Neon PostgreSQL (datapilot_ro) + OpenAI verification.',
    demoMedia: {
      video: {
        src: '/media/datapilot/walkthrough.mp4',
        title: 'DataPilot — Live Groq Text-to-SQL & SQLGlot Security Walkthrough',
        duration: '1:32',
      },
      screenshots: [
        {
          src: '/media/datapilot/01-dashboard-overview.png',
          alt: 'DataPilot Dashboard Overview running in Groq Mode with live SQLite schema counts',
          caption: 'Dashboard Overview — Live SQLite connection, SQLGlot AST Guard, Groq Mode (openai/gpt-oss-20b), and dynamic schema KPIs.',
        },
        {
          src: '/media/datapilot/02-groq-query-assistant.png',
          alt: 'DataPilot Query Assistant executing natural language to SQL via Groq and SQLGlot AST validation',
          caption: 'AI Query Assistant — 5-stage pipeline in Groq Mode generating AST-validated SQL and grounded executive insights.',
        },
        {
          src: '/media/datapilot/03-visual-analytics.png',
          alt: 'DataPilot Visual Analytics Recharts line chart showing monthly revenue trend',
          caption: 'Visual Analytics — Auto-selected Recharts Line chart plotting monthly revenue across 14 months of SQLite data.',
        },
        {
          src: '/media/datapilot/04-schema-explorer.png',
          alt: 'DataPilot Schema Explorer inspecting the orders table with primary keys, foreign keys, and sample values',
          caption: 'Schema Explorer — Dynamic table inspection with PK/FK relationships and distinct categorical values for prompt grounding.',
        },
        {
          src: '/media/datapilot/05-sqlglot-security-rejection.png',
          alt: 'Swagger UI showing POST /api/query/validate rejecting DROP TABLE customers via SQLGlot AST',
          caption: 'SQLGlot AST Security Gate — Rejecting DROP TABLE customers before database execution.',
        },
      ],
    },
    caseStudy: {
      problem:
        'Backend Docker crashed on startup (COPY app/ app/ vs from backend.app...), SQLGlot validator allowed CTE shadowing of query_history, dangerous PG functions, subquery LIMIT bypass, and datapilot_ro was granted SELECT on query_history.',
      solution: [
        'Fixed Dockerfile package layout, converted to multi-stage non-root image, and copied database/seed.py.',
        'Hardened sql_validator.py: unified 6-table allowlist, strict dialect, blocked exp.Into/Lock/Pragma/Attach/Copy & PG DoS functions, closed CTE shadowing & qualified refs, enforced root LIMIT.',
        'Scoped init_ro_user.sql strictly to 6 business tables, explicitly revoked query_history, added statement_timeout = 10s & default_transaction_read_only = on.',
        'Added XML prompt delimiters, TTL schema cache, CSV formula-injection neutralization, VITE_API_URL, read-only demo mode, and daily spend budget.',
      ],
      next: [
        'Provision Neon PostgreSQL, seed data, verify query_history access fails independently as datapilot_ro.',
        'Deploy Render Free API + Vercel Free SPA and verify live OpenAI self-correction loop.',
      ],
    },
  },
];
