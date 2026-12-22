# Staging & Production Deployment Plan — AI Engineering Portfolio

- **Last Updated:** 2026-12-23
- **Public Deployment Status:** **NOT DEPLOYED** — awaiting explicit user approval.
- **Transparency Note on GitHub State:** In the previous turn (prior to your hold instruction), `production-hardening` branches were pushed to `Sakshii2915/datapilot`, `Sakshii2915/AgentVerse`, and `Sakshii2915/rag-document-assistant`, and `Sakshii2915/ai-engineer-portfolio` (`main`) was created. **No Vercel projects or public cloud deployments were created**, and **no further pushes have been made since**. The local `vite@^6.4.6` security patch and RAG benchmark-caveat edits are currently **local only**.

---

## 1. Security Remediation Summary (npm Audit Fix)

All three React frontends previously reported **`1 critical` + `1 moderate`** vulnerability:
- **`vite@5.4.21` (`CRITICAL`)** — path traversal / `launch-editor` / `server.fs.allow` / `server.fs.deny` / network-exposed dev server RCE (`>=4.0.0 <6.4.6`). Dependency path: `devDependencies -> vite`.
- **`esbuild <= 0.24.2` (`MODERATE`)** — dev server cross-origin request/read exposure. Dependency path: `devDependencies -> vite -> esbuild`.
- Note: Both packages are **`devDependencies`** (build/dev tooling, not bundled into static `dist/` artifacts).

**Fix applied locally (no `--force` breaking jump):** Upgraded `vite` to **`^6.4.6`** in all three frontends (drop-in compatible with React 18, Tailwind 3, and `@vitejs/plugin-react@4`).
- `datapilot/frontend`: **`found 0 vulnerabilities`** (242 packages audited)
- `rag-document-assistant/frontend`: **`found 0 vulnerabilities`** (208 packages audited)
- `ai-engineer-portfolio`: **`found 0 vulnerabilities`** (182 packages audited)

---

## 2. RAG Embedding Benchmark Review & Caveat

Measured locally on `all-MiniLM-L6-v2` (384 dimensions) via `rag-document-assistant/backend/scripts/evaluate_embeddings.py`:
- Cold model load: **`8.198s`**
- Encoding latency (10 short texts on CPU): **`300.71 ms`**
- Process RSS memory: **`410.1 MB` → `431.3 MB`** (`+21.2 MB` delta *after* importing PyTorch/Transformers/SentenceTransformers)
- API cost: **`$0.00 / 1M tokens`**
- Smoke-corpus accuracy: `5/5` Top-1 (`1.0`), MRR (`1.0`)

> **MANDATORY CAVEAT:** The `1.0` Top-1 / MRR figures were measured on a **tiny 5-document synthetic test corpus** designed solely to verify non-random semantic ranking. They **must NOT be presented as general production retrieval accuracy**. A real domain-representative evaluation set (50–200+ multi-page documents + hard negative queries) and live comparison against `text-embedding-3-small` remain required before publishing accuracy claims.

---

## 3. Staging Deployment Architecture

Keep all three AI backends **isolated** (no shared monolith) so RAG's ~431 MB+ PyTorch footprint never bloats or crashes lightweight APIs, and security blast radius stays contained.

```mermaid
flowchart TB
    subgraph Edge["Static Frontends (Vercel Hobby Free)"]
        PF["Portfolio SPA (ai-engineer-portfolio)"]
        DPF["DataPilot SPA (VITE_API_URL -> staging API)"]
        RAGF["RAG Assistant SPA (VITE_API_URL -> staging API)"]
    end

    subgraph Backends["Isolated Backend Services"]
        DPB["DataPilot API (Render Free, 512 MB, 1 worker)"]
        AVB["AgentVerse API (Render Free, 512 MB, 1 worker)"]
        AVF["AgentVerse Streamlit (HF Space / Streamlit Cloud)"]
        RAGB["RAG API (HF Spaces Free Docker, 16 GB RAM, 1 worker)"]
    end

    subgraph Data["Isolated Persistent Data Layer"]
        N1[("Neon PG: datapilot + datapilot_ro")]
        N2[("Neon PG: agentverse")]
        N3[("Neon PG: rag_db + pgvector + HNSW")]
        R2[("Cloudflare R2 Bucket (10 GB Free, Private PDFs)")]
    end

    DPF -->|"HTTPS + Auth + CORS"| DPB
    RAGF -->|"HTTPS + Auth + CORS"| RAGB
    AVF -->|"HTTPS + Auth"| AVB
    DPB -->|"RW (history) + RO (6 tables, 10s)"| N1
    AVB --> N2
    RAGB --> N3
    RAGB --> R2
```

---

## 4. Hosting Options Comparison (Verified Against Real Requirements)

| Option | RAM / CPU | Persistent Storage | Cold Starts | PG / `pgvector` Compatibility | Est. Monthly Cost | Best Fit |
|---|---|---|---|---|---|---|
| **Vercel Hobby** | Edge CDN (static) | N/A | None | N/A | **\$0** | Portfolio, DataPilot SPA, RAG SPA |
| **Render Free** | `512 MB` / `0.1 vCPU` | Ephemeral disk only | Yes (~30–60s after 15m idle) | External Neon SSL OK | **\$0** | DataPilot API, AgentVerse API (**NOT** RAG!) |
| **Render Starter** | `512 MB` / `0.5 vCPU` | Optional paid disk (\$0.25/GB) | None (always-on) | External Neon SSL OK | **\$7 / svc** | Always-on DataPilot / AgentVerse |
| **Render Standard** | `2 GB` / `1 vCPU` | Optional paid disk | None | External Neon SSL OK | **\$25 / svc** | Production RAG API (if leaving HF Spaces) |
| **HF Spaces Free (Docker)** | `16 GB` / `2 vCPU` | Ephemeral on rebuild (pair w/ R2!) | Yes (sleeps after 48h idle) | External Neon SSL OK | **\$0** | **RAG API (PyTorch MiniLM)** & AgentVerse Streamlit |
| **Streamlit Community Cloud** | Shared (~1 GB soft cap) | Ephemeral | Yes | Talks to backend API | **\$0** | AgentVerse Streamlit UI (simple alt) |
| **Neon Postgres Free** | Managed serverless PG 16 | `0.5 GB` storage (verify current cap) | Brief scale-to-zero wake | Native `pgvector` + custom roles | **\$0** | 3 isolated DBs (`datapilot`, `agentverse`, `rag_db`) |
| **Cloudflare R2 Free** | Object storage | `10 GB` / mo, zero egress fees | None | S3-compatible API | **\$0** | Durable PDF storage for RAG |
| **Single 4 GB VPS + Caddy** | `4 GB` / `2 vCPU` | Local SSD (needs backups) | None | Local PG 16 + `pgvector` | **\$18–\$30** | Consolidated alternative if moving off PaaS |

---

## 5. Secure Environment-Variable Checklist (Zero Secrets in Frontend or Git)

### Rules
- Never place `OPENAI_API_KEY`, `TAVILY_API_KEY`, `DATABASE_URL`, `READONLY_DATABASE_URL`, or `API_AUTH_TOKEN` in any `VITE_*` variable, browser code, `render.yaml` literal, `vercel.json`, or Git commit.
- Inject all secrets solely through hosting dashboards (Render Secrets, HF Space Secrets, Vercel Env Vars).
- Set hard monthly billing spend caps inside the OpenAI and Tavily consoles before enabling live keys.

| Service | Secret Env Vars (Dashboard Only) | Non-Secret Config Vars |
|---|---|---|
| **DataPilot API** | `DATABASE_URL`, `READONLY_DATABASE_URL`, `OPENAI_API_KEY`, `API_AUTH_TOKEN` | `ENVIRONMENT=production`, `ALLOW_MOCK_LLM=false`, `READ_ONLY_DEMO_MODE=true`, `DAILY_QUERY_LIMIT=200`, `RATE_LIMIT_PER_MINUTE=30`, `QUERY_TIMEOUT_SECONDS=10`, `MAX_RESULT_ROWS=100`, `CORS_ORIGINS=https://<staging-dp-fe>` |
| **DataPilot SPA** | *(None — browser public!)* | `VITE_API_URL=https://<staging-dp-api>/api` |
| **AgentVerse API** | `DATABASE_URL`, `OPENAI_API_KEY`, `TAVILY_API_KEY`, `API_AUTH_TOKEN` | `ENVIRONMENT=production`, `ALLOW_MOCK_LLM=false`, `ALLOW_MOCK_SEARCH=false`, `READ_ONLY_DEMO_MODE=true`, `DAILY_RESEARCH_LIMIT=50`, `RATE_LIMIT_PER_MINUTE=15`, `MAX_CONCURRENT_JOBS=4`, `REQUEST_TIMEOUT=30`, `CORS_ORIGINS=https://<staging-av-fe>` |
| **AgentVerse UI** | `API_AUTH_TOKEN` *(server-side Streamlit only)* | `BACKEND_URL=https://<staging-av-api>` |
| **RAG API** | `DATABASE_URL`, `OPENAI_API_KEY`, `API_AUTH_TOKEN`, *(future: R2 keys)* | `ENVIRONMENT=production`, `USE_SQLITE_FALLBACK=false`, `MOCK_LLM_IF_NO_KEY=false`, `ALLOW_FALLBACK_EMBEDDINGS=false`, `READ_ONLY_DEMO_MODE=true`, `DAILY_CHAT_LIMIT=200`, `RATE_LIMIT_PER_MINUTE=20`, `MAX_FILE_SIZE_MB=25`, `MAX_PDF_PAGES=200`, `CORS_ORIGINS=https://<staging-rag-fe>` |
| **RAG SPA** | *(None — browser public!)* | `VITE_API_URL=https://<staging-rag-api>/api` |
| **Portfolio SPA** | *(None — static only!)* | *(None required)* |

---

## 6. Docker Compose & Production Build Instructions

> **Verification Status:** Docker Compose builds and container startup have **NOT** been executed in this environment (`docker` / `docker-compose` CLIs are not installed locally). Do **NOT** claim Docker verification until run on a Docker-enabled host.

Hardened Compose files and multi-stage non-root Dockerfiles exist in all three repositories:
- `datapilot/docker-compose.yml` + `backend/Dockerfile` + `frontend/Dockerfile`
- `AgentVerse/docker-compose.yml` + `Dockerfile.backend` + `Dockerfile.frontend`
- `rag-document-assistant/docker-compose.yml` + `backend/Dockerfile` (CPU-only PyTorch) + `frontend/Dockerfile` (Nginx `client_max_body_size 30M`, unprivileged port `8080`)

### Verification Commands (Run on a Machine With Docker)
```bash
# For each repository:
cp .env.example .env  # fill strong POSTGRES_PASSWORD, API_AUTH_TOKEN, API keys
docker compose config # validate interpolated YAML
docker compose build --no-cache
docker compose up -d
docker compose ps     # confirm all services reach (healthy)
curl -f http://localhost:8000/api/live
curl -f http://localhost:8000/api/health
```
