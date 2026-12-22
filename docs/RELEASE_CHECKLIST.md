# Staging Release & Smoke-Test Checklist

- **Date:** 2026-12-23
- **Release Gate:** **HOLD — awaiting explicit user approval before any further GitHub push or public deployment.**

---

## 1. Local Pre-Release Gates

- [x] `npm audit` vulnerabilities resolved locally across all 3 frontends (`vite@^6.4.6` → **`0 vulnerabilities`** in DataPilot, RAG, and Portfolio) — *pending commit/push approval*.
- [x] Production Vite builds verified locally for all 3 frontends (`datapilot`, `rag-document-assistant`, `ai-engineer-portfolio`).
- [x] Full pytest suites passed locally:
  - DataPilot: **`40/40`** (`0.62s`, SQLite)
  - AgentVerse: **`45/45`** (`4.54s`, `SEARCH_PROVIDER=mock`)
  - RAG Document Assistant: **`36/36`** (`31.55s`, real `all-MiniLM-L6-v2`, `ALLOW_FALLBACK_EMBEDDINGS=false`) + `e2e_verify.py` exit `0`.
- [x] RAG benchmark caveat explicitly documented (5-document synthetic smoke corpus only, not general production accuracy).
- [x] Zero secrets committed in working trees or frontend code.
- [ ] **BLOCKED:** Run `docker compose config && docker compose build --no-cache && docker compose up -d` on a Docker-enabled host for all 3 repos.
- [ ] **PENDING:** Commit & push local `vite@^6.4.6` + benchmark caveat updates after explicit approval.

---

## 2. Staging Smoke-Test Checklist (Execute After Staging Provisioning)

### A. Infrastructure, Health & Security Headers
- [ ] `GET /api/live` returns HTTP `200` on DataPilot, AgentVerse, and RAG APIs.
- [ ] `GET /api/health` returns HTTP `200` when DB is up and HTTP `503` when DB URL is intentionally invalid.
- [ ] Response headers include `X-Request-ID`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Referrer-Policy`.
- [ ] `/docs`, `/redoc`, and `/openapi.json` return HTTP `404` (`ENVIRONMENT=production`).
- [ ] CORS preflight allows **only** the exact staging frontend origin(s) and rejects arbitrary origins (`https://evil.example`).

### B. Authentication, Read-Only Demo Mode & Rate Limits
- [ ] With `READ_ONLY_DEMO_MODE=true`:
  - DataPilot: `DELETE /api/query/history`, `DELETE /api/query/history/{id}`, `POST /api/schema/refresh` return **`403`**.
  - AgentVerse: `POST /api/research`, `DELETE /api/research/history/{id}`, `POST /api/research/{id}/cancel` return **`403`**.
  - RAG: `POST /api/documents/upload`, `DELETE /api/documents/{id}`, `POST /api/conversations`, `DELETE /api/conversations/{id}` return **`403`**.
- [ ] With `READ_ONLY_DEMO_MODE=false` + `API_AUTH_TOKEN=<secret>`: missing or wrong `X-API-Key` returns **`401`**.
- [ ] Rapid bursts exceed `RATE_LIMIT_PER_MINUTE` and return **`429`**.
- [ ] Exceeding `DAILY_*_LIMIT` returns **`429`** (confirms OpenAI/Tavily spend cap enforcement).

### C. Database Isolation & Migrations
- [ ] Confirm 3 distinct Neon databases exist (`datapilot`, `agentverse`, `rag_db`) with distinct credentials.
- [ ] **DataPilot (`datapilot_ro` independent DB test):** Connect directly with `psql` as `datapilot_ro`:
  - `SELECT COUNT(*) FROM products;` → **succeeds**.
  - `SELECT COUNT(*) FROM query_history;` → **MUST fail (`permission denied`)**.
  - `DELETE FROM products;` / `CREATE TABLE t(a int);` → **MUST fail (`permission denied` / `read-only transaction`)**.
  - `SELECT pg_sleep(15);` → **aborted at 10s** by role-level `statement_timeout`.
- [ ] **RAG (`pgvector` + Alembic):** Run `alembic -c backend/alembic.ini upgrade head`; confirm `vector` extension and `ix_document_embeddings_hnsw_cosine` index exist.
- [ ] **AgentVerse:** Confirm all 6 tables created cleanly on startup with no SQLite fallback logs.

### D. Real AI Model Calls & End-to-End Workflows
- [ ] **DataPilot:** Submit a real NL question (e.g., *"Top 5 products by revenue"*), confirm `is_mock: false`, SQL executed via `datapilot_ro`, results render in Recharts, and CSV export neutralizes leading `=`. Confirm `DROP TABLE orders` and CTE shadowing `query_history` are rejected.
- [ ] **AgentVerse:** Launch 1 real research mission (with temporary auth token, `ALLOW_MOCK_LLM=false`, `ALLOW_MOCK_SEARCH=false`), confirm real Tavily/OpenAI calls, sequential citations, report rendering, PDF download, and history persistence. Verify `http://169.254.169.254/` is blocked.
- [ ] **RAG Document Assistant:** Upload a real multi-page PDF **> 1 MB** (verifies Nginx `30M` cap & streaming upload), confirm `processing_status: completed`, confirm file survives container restart/rebuild (requires R2/persistent volume!), ask grounded + follow-up questions with `is_fallback: false`, verify citations + out-of-scope refusal, verify cascade delete.

### E. Cold Starts, Timeouts & Portfolio Cutover
- [ ] Measure real Render Free cold-start wake time and HF Spaces wake time; verify frontends show clear loading/error states (no hanging spinner).
- [ ] Capture **real** screenshots from verified staging/production apps.
- [ ] Only **after** every applicable check above passes: update `src/data/projects.js` with real `liveUrl`, real screenshots, and flip `OFFLINE` → `LIVE` (or `PARTIAL` if any feature is gated).
- [ ] Set OpenAI & Tavily monthly budget alerts and hard caps before sharing URLs publicly.
