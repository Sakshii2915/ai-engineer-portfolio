// Centralized personal & professional data layer for Sakshi Sarswat.
// Kept strictly separated from presentation components.
// Do NOT commit phone numbers, API keys, or private credentials in this file.

export const profile = {
  name: 'Sakshi Sarswat',
  handle: 'sakshii2915',
  displayName: 'Sakshi Sarswat',
  graduationYear: '2026',
  roleLine: 'AI Engineer | Generative AI | Agentic Systems | Backend Engineering',
  headline: 'I BUILD INTELLIGENCE INTO SOFTWARE.',
  summary:
    'Computer Science graduate (2026) specializing in AI and Data Science, with internship experience and hands-on expertise in backend development, multi-agent systems and LLM-powered applications. Skilled in API design, automated testing, application security, CI/CD and cloud deployment, focused on building scalable and reliable AI-powered solutions.',
  heroIntro:
    'Computer Science graduate (2026) specializing in AI & Data Science — engineering multi-agent workflows, grounded RAG pipelines, and secure FastAPI + PostgreSQL backends built for real production constraints.',
  links: {
    github: 'https://github.com/Sakshii2915',
    linkedin: 'https://www.linkedin.com/in/sakshi-sarswat-03350b283/',
    email: 'saraswatsakshi500@gmail.com',
  },
  aboutPillars: [
    {
      id: 'ai-ds',
      code: '01',
      label: 'AI & Data Science',
      title: 'B.Tech CSE (AI & DS) Foundation',
      detail:
        'Computer Science graduate (2026) from Graphic Era University (CGPA 8.5/10), grounding applied Generative AI engineering in DSA, OOP, DBMS, OS, and Computer Networks.',
      tags: ['Python', 'Embeddings', 'Evaluation', 'MLflow'],
    },
    {
      id: 'backend',
      code: '02',
      label: 'Backend Engineering',
      title: 'Data-Intensive Services & Storage',
      detail:
        'Hands-on backend delivery across production REST APIs (Safex Group internship) and hardened FastAPI + PostgreSQL/SQL Server services with pooling, timeouts, and query optimization.',
      tags: ['FastAPI', 'PostgreSQL', 'SQL Server', 'Redis'],
    },
    {
      id: 'agents',
      code: '03',
      label: 'Multi-Agent Systems',
      title: 'Bounded, Observable Agent Graphs',
      detail:
        'Designs supervisor-led LangGraph workflows with specialized roles, structured outputs, conditional failure short-circuits, bounded review loops, and relational persistence.',
      tags: ['LangGraph', 'Tool Calling', 'MCP', 'State Routing'],
    },
    {
      id: 'llm-apps',
      code: '04',
      label: 'LLM Applications',
      title: 'Grounded Retrieval & NL-to-SQL',
      detail:
        'Builds citation-grounded RAG assistants with pgvector and schema-aware natural-language-to-SQL agents — disabling silent mock/random fallbacks in production.',
      tags: ['LLMs', 'RAG', 'OpenAI API', 'Prompt Engineering'],
    },
    {
      id: 'apis',
      code: '05',
      label: 'API Development',
      title: 'Clean Contracts & Production Reliability',
      detail:
        'Delivered 8+ live production REST APIs for vendor data processing and validation during internship; enforces strict Pydantic schemas, pagination, rate limits, and health probes.',
      tags: ['REST APIs', 'FastAPI', 'Node.js', 'Pydantic'],
    },
    {
      id: 'security',
      code: '06',
      label: 'Application Security',
      title: 'Defense-in-Depth Engineering',
      detail:
        'Applies AST SQL allowlisting, DB-level read-only roles, SSRF DNS/redirect validation, HTML escaping, magic-byte upload checks, CORS locking, and secret-free repos.',
      tags: ['Input Validation', 'RBAC / RO Roles', 'SSRF Guard', 'Auth'],
    },
    {
      id: 'testing',
      code: '07',
      label: 'Automated Testing',
      title: 'Evidence-First Verification',
      detail:
        'Achieved 85% unit/integration test coverage at Safex Group and built 121 passing automated pytest tests across DataPilot (40), AgentVerse (45), and RAG Assistant (36).',
      tags: ['pytest', 'Integration Tests', 'Regression', 'Security Tests'],
    },
    {
      id: 'cloud',
      code: '08',
      label: 'CI/CD & Cloud',
      title: 'Containerized, Reproducible Delivery',
      detail:
        'Multi-stage non-root Dockerfiles, .dockerignore hygiene, Git/GitHub Actions workflows, Linux environments, and AWS/Azure AI foundational certifications.',
      tags: ['Docker', 'GitHub Actions', 'AWS', 'Linux'],
    },
  ],
  experience: [
    {
      id: 'exp-safex',
      type: 'INTERNSHIP',
      period: 'May 2025 – July 2025',
      role: 'Software Development Intern',
      org: 'Safex Group',
      location: 'Delhi, India',
      highlights: [
        'Developed and delivered 8+ REST APIs for vendor data processing and validation in a live production module.',
        'Contributed to end-to-end feature development, from requirement analysis to testing and release.',
        'Optimised SQL Server queries and data validation workflows, reducing average data retrieval and processing time by 25%.',
        'Implemented unit and integration tests achieving 85% test coverage.',
        'Strengthened API security through input validation, exception handling and secure access.',
        'Contributed to code reviews, defect resolution, regression testing and Agile sprint deliveries.',
      ],
      evidence: '8+ live production REST APIs · 25% faster SQL Server workflows · 85% test coverage',
      stack: ['REST APIs', 'SQL Server', 'Unit & Integration Testing', 'Agile'],
    },
    {
      id: 'exp-portfolio',
      type: 'INDEPENDENT ENGINEERING',
      period: '2026 // Audited AI Portfolio Systems',
      role: 'AI Systems & Backend Production Hardening',
      org: 'AgentVerse · RAG-Based Document Assistant · DataPilot',
      location: 'Open-Source Repositories',
      highlights: [
        'Hardened 3 full-stack AI codebases across security, containerization, database isolation, LLM resilience, and automated test coverage.',
        'Closed SQLGlot AST bypasses in DataPilot (CTE shadowing, qualified public.<cte>, PG DoS functions, subquery LIMIT) and scoped datapilot_ro strictly to 6 analytics tables.',
        'Hardened AgentVerse against SSRF (DNS/redirect validation + 512 KB cap), XSS (html.escape + safe_href), and unguarded LangGraph failure propagation.',
        'Fixed RAG Assistant Docker build (CPU-only PyTorch), Nginx 30M body limit, pgvector casting + HNSW migration, streaming PDF validation, and disabled silent MD5 fallbacks.',
      ],
      evidence: '40/40 DataPilot pytest · 45/45 AgentVerse pytest · 36/36 RAG pytest + e2e_verify',
      stack: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'pgvector', 'Docker'],
    },
  ],
  education: [
    {
      id: 'edu-geu',
      institution: 'Graphic Era University, Dehradun',
      degree: 'B.Tech in Computer Science and Engineering (AI & DS)',
      period: '2022–2026',
      metric: 'CGPA: 8.5/10',
      note: 'As stated in supplied resume. Specializing in Artificial Intelligence and Data Science.',
    },
    {
      id: 'edu-ucskm-12',
      institution: 'UCSKM Public School, Bhiwadi',
      degree: 'Class XII (CBSE)',
      period: '2022',
      metric: '91.4%',
      note: 'Senior Secondary Certificate (Central Board of Secondary Education).',
    },
    {
      id: 'edu-ucskm-10',
      institution: 'UCSKM Public School, Bhiwadi',
      degree: 'Class X (CBSE)',
      period: '2020',
      metric: '90.4%',
      note: 'Secondary School Certificate (Central Board of Secondary Education).',
    },
  ],
  certifications: [
    {
      id: 'cert-azure-ai',
      title: 'Microsoft Azure AI Fundamentals',
      issuer: 'Microsoft',
      track: 'AI & Machine Learning',
      focus: 'Foundational AI workloads, NLP, computer vision, generative AI, and responsible AI principles on Azure.',
    },
    {
      id: 'cert-aws-cp',
      title: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
      track: 'Cloud Infrastructure',
      focus: 'Core AWS compute, storage, networking, IAM security, billing governance, and cloud architecture basics.',
    },
    {
      id: 'cert-pbi',
      title: 'Microsoft Power BI Data Analyst Associate',
      issuer: 'Microsoft',
      track: 'Data & Analytics',
      focus: 'Data preparation, relational modeling, DAX analytics, visualization, and governed BI reporting.',
    },
  ],
};
