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
    status: 'LIVE',
    statusNote: 'LIVE on Streamlit Community Cloud + Render (Docker) + Neon PostgreSQL 16 (Groq openai/gpt-oss-20b). Verified public mission 42b12517-a203-4ecb-a77e-ef54a8522887 (9 accepted sources, 18 claims, Reviewer 82% approved) & 77/77 pytest passed.',
    githubUrl: 'https://github.com/Sakshii2915/AgentVerse',
    liveUrl: 'https://agentverse-research.streamlit.app/',
    summary:
      'Supervisor-led six-agent LangGraph research system (Groq openai/gpt-oss-20b + DuckDuckGo/arXiv/Wikipedia) coordinating Researcher, Analyst, Fact-Checker, Reviewer, and Report Generator nodes with Pydantic v2 structured validation, off-topic search filtering, bounded 429 retries, Neon PostgreSQL persistence, and PDF export.',
    stack: ['Python', 'LangGraph', 'Groq API', 'FastAPI', 'Streamlit', 'Pydantic v2', 'arXiv / Wikipedia / ddgs', 'Neon PostgreSQL'],
    capabilities: [
      { label: 'Six-agent LangGraph workflow & Supervisor planning', status: 'verified' },
      { label: 'Multi-provider search (ddgs + arXiv/Wikipedia) & dedup', status: 'verified' },
      { label: 'Off-topic relevance filtering & 429 retry handling', status: 'verified' },
      { label: 'Claim classification & Reviewer loop-back', status: 'verified' },
      { label: 'Citation-backed Markdown report & PDF export', status: 'verified' },
      { label: 'Public cloud deployment (Render + Streamlit + Neon)', status: 'verified' },
    ],
    testEvidence: {
      passed: 77,
      failed: 0,
      runtime: '14.20s',
      python: '3.12.3',
      note: '77/77 pytest passed covering Groq json_mode contracts, HTTP 429 retry/backoff, query simplification & off-topic filtering, arXiv/Wikipedia fallbacks, production PostgreSQL SSL validation, PDF export, and API endpoints. Public deployment verified via live mission 42b12517-a203-4ecb-a77e-ef54a8522887 (15 supported, 2 partially supported, 1 unverified, 0 contradicted).',
    },
    benchmarkNote:
      'LIVE PUBLIC MISSION (42b12517-a203-4ecb-a77e-ef54a8522887 · Streamlit + Render + Neon PostgreSQL + Groq openai/gpt-oss-20b): 9 accepted relevant sources (4 arXiv, 5 Wikipedia; 0 DuckDuckGo due to Render datacenter throttling), 18 claims audited (15 supported, 2 partially supported, 1 unverified, 0 contradicted), Reviewer 82% approved across 2 iterations, 5 core findings, 9 verified references & 6.5 KB PDF export.',
    demoMedia: {
      video: {
        src: '/media/agentverse/walkthrough.mp4',
        title: 'AgentVerse — Recorded Walkthrough (1:45) · Use OPEN LIVE DEMO for Interactive App',
        duration: '1:45',
      },
      pdf: {
        src: '/media/agentverse/agentverse-report-8a8786bb.pdf',
        title: 'Adoption of Multi-Agent AI Systems in Enterprise Software Development (Mission 8a8786bb · PDF)',
      },
      screenshots: [
        {
          src: '/media/agentverse/01-research-studio.png',
          alt: 'AgentVerse Research Studio mission submission interface',
          caption: 'Research Studio — Mission prompt configuration, depth selection (quick/standard/deep), source limits, and iteration bounds.',
        },
        {
          src: '/media/agentverse/02-live-agent-workspace.png',
          alt: 'AgentVerse Live Agent Workspace showing six-agent execution logs for mission 8a8786bb',
          caption: 'Live Agent Workspace — Six-agent LangGraph execution telemetry and Reviewer loop-back for mission 8a8786bb-f1b1-4c53-ac42-7fe241d6a0f8.',
        },
        {
          src: '/media/agentverse/03-research-report.png',
          alt: 'AgentVerse Final Research Report on Multi-Agent AI Systems in Enterprise Software Development',
          caption: 'Final Research Report — Groq-synthesized executive summary, methodology, findings, and limitations with inline numbered citations.',
        },
        {
          src: '/media/agentverse/04-verified-references.png',
          alt: 'AgentVerse Verified References tab displaying 14 canonical external sources',
          caption: 'Verified References — 14 canonical external sources ([1]–[14]) mapped 1-to-1 with report citations and zero mock fallbacks.',
        },
        {
          src: '/media/agentverse/05-source-explorer.png',
          alt: 'AgentVerse Source Explorer displaying 14 deduplicated sources and 21 audited claims',
          caption: 'Source Explorer — 14 genuine external sources with relevance scores, evidence snippets, and 21 associated fact-checked claims.',
        },
        {
          src: '/media/agentverse/06-research-history.png',
          alt: 'AgentVerse Research History listing completed mission 8a8786bb-f1b1-4c53-ac42-7fe241d6a0f8',
          caption: 'Research History — Persistent SQLite mission log showing completed status, 14 sources, 21 claims, and available PDF/report.',
        },
        {
          src: '/media/agentverse/07-agent-insights.png',
          alt: 'AgentVerse Agent Insights Plotly telemetry dashboard',
          caption: 'Agent Insights — Plotly telemetry charts tracking mission success rate, source/claim counts, and per-agent execution durations.',
        },
      ],
    },
    caseStudy: {
      problem:
        'Initial audit uncovered a 500 error on /api/research/history/{id} (missing ResearchTaskSchema), NumPy 2.0/xarray crash in Agent Insights, silent MockSearchProvider contamination, Groq 400 schema/token failures, and generic _simplify_query topic loss.',
      solution: [
        'Added Groq OpenAI-compatible provider (GROQ_MAX_TOKENS=8192, json_mode + exact nested JSON contracts) and bounded HTTP 429 retry-after/exponential backoff.',
        'Replaced duckduckgo_search with ddgs, tightened core technical domain anchors (rejecting off-topic enterprise/car-rental hits), and added cloud-reliable arXiv + Wikipedia fallbacks.',
        'Hardened production deployment with Neon PostgreSQL 16 (SSL enforced, no silent SQLite fallback), Render Docker backend, Streamlit Community Cloud frontend, and stale-job reconciliation.',
        'Verified live public 2-iteration mission (42b12517-a203-4ecb-a77e-ef54a8522887): 9 accepted sources (4 arXiv, 5 Wikipedia), 18 claims (15 supported, 2 partially supported, 1 unverified, 0 contradicted), Reviewer 82% approved, 5 findings, and PDF export.',
      ],
      next: [
        'Add a commercial web-search provider (e.g., Tavily) so cloud runs are not limited to academic/encyclopedic arXiv & Wikipedia coverage when DuckDuckGo throttles Render datacenter IPs.',
        'Normalize non-breaking Unicode hyphens in fpdf2 PDF export so report titles render cleanly without ? character artifacts.',
        'Move in-process LangGraph background tasks to a durable queue worker if scaling beyond free-tier single-instance hosting.',
      ],
    },
    agentNodes: [
      {
        id: 'supervisor',
        title: 'Supervisor',
        phase: '01',
        role: 'Decomposes research question into 3–6 prioritized subtopics and search queries.',
        stateKey: 'plan: SupervisorPlanOutput',
        guardrail: '2048-token budget + strict Pydantic validation + explicit JSON contract.',
      },
      {
        id: 'researcher',
        title: 'Researcher',
        phase: '02',
        role: 'Queries DuckDuckGo (ddgs) / Tavily, deduplicates canonical URLs, filters off-topic hits.',
        stateKey: 'sources: List[ExtractedEvidence]',
        guardrail: 'Word-boundary domain anchor filter + zero mock fallback in real-provider mode.',
      },
      {
        id: 'analyst',
        title: 'Analyst',
        phase: '03',
        role: 'Synthesizes patterns, direct facts vs projections, opportunities, risks, and gaps.',
        stateKey: 'analysis: AnalystOutput',
        guardrail: 'Deduplicated top 10 sources × 350 chars + bounded 429 retry.',
      },
      {
        id: 'fact_checker',
        title: 'Fact-Checker',
        phase: '04',
        role: 'Classifies claims (supported, partially_supported, contradicted, unverified).',
        stateKey: 'fact_check: FactCheckerOutput',
        guardrail: 'Flags unverified claims (e.g. 1 unverified in mission 8a8786bb) without fabrication.',
      },
      {
        id: 'reviewer',
        title: 'Reviewer',
        phase: '05',
        role: 'Audits completeness & citation coverage; triggers targeted follow-up or synthesis.',
        stateKey: 'review: ReviewerOutput',
        guardrail: 'Hard max_iterations (2/2) loop bound prevents infinite cycles.',
      },
      {
        id: 'report_generator',
        title: 'Report Generator',
        phase: '06',
        role: 'Produces citation-mapped Markdown report and downloadable %PDF-1.3 export.',
        stateKey: 'report: ReportGeneratorOutput',
        guardrail: '1-to-1 citation_number mapping ([1]–[14]) + validated PDF bytes.',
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
