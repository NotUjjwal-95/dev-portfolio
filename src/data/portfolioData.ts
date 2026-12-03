export interface ProjectArchitectureStep {
  layer: string;
  specification: string;
  detail: string;
}

export interface FeaturedProject {
  id: 'chronicle' | 'udbhav-rag' | 'devscout' | 'hardware-iot-rover';
  index: string;
  title: string;
  subtitle: string;
  category: 'ai-rag' | 'fullstack' | 'embedded';
  categoryLabel: string;
  year: string;
  summary: string;
  techStack: string[];
  architectureHighlights: string[];
  architecturePipeline: ProjectArchitectureStep[];
  metricLabel: string;
  metricValue: string;
  githubUrl?: string;
  liveUrl?: string;
  verificationNote: string;
  terminalSnippet: {
    header: string;
    lines: { label: string; value: string; accent?: boolean }[];
  };
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  skills: {
    name: string;
    context: string;
    proficiency: string;
  }[];
}

export const PROFILE_DATA = {
  name: 'Ujjwal Tyagi',
  headline: 'B.Tech CSE (AI) | Full-Stack, AI Agents & Embedded Systems',
  heroTitle: 'Architecting verifiable full-stack platforms, agentic RAG pipelines, and autonomous hardware.',
  bio: 'Computer Science & Engineering (Artificial Intelligence) undergraduate at KIET Deemed to be University building across the full compute stack—from cryptographic project handover systems and multi-stage retrieval agents to bare-metal ESP32 + Arduino UNO autonomous telemetry rovers.',
  email: 'ujjwaltyagi660@gmail.com',
  location: 'India · Open to Full-Stack, AI Engineering & Systems Roles',
  degree: 'B.Tech in Computer Science & Engineering (Artificial Intelligence) · KIET Deemed to be University',
  links: {
    github: 'https://github.com/notujjwal-kiet',
    linkedin: 'https://linkedin.com/in/notujjwal-kiet',
    leetcode: 'https://leetcode.com/u/notujjwal-kiet',
  },
  metrics: [
    {
      value: '04',
      unit: 'Core Systems',
      context: 'Knowledge graphs, hybrid RAG, dev discovery & dual-MCU robotics',
    },
    {
      value: 'SHA-256',
      unit: 'Canonical Digests',
      context: 'Deterministic snapshot state verification in Chronicle',
    },
    {
      value: 'Hybrid RRF',
      unit: 'RRF + Reranking',
      context: 'Dense + BM25 Reciprocal Rank Fusion & cross-encoder scoring',
    },
    {
      value: '115200',
      unit: 'Baud UART Bridge',
      context: 'Framed serial telemetry between Arduino UNO & ESP32 Dev Module',
    },
  ],
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'chronicle',
    index: '01',
    title: 'Chronicle',
    subtitle: 'Project Knowledge & Handover Intelligence Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & Cryptographic State',
    year: '2026',
    summary:
      'Eliminates engineering context loss during developer transitions by capturing architectural decisions, codebase state snapshots, and operational runbooks with deterministic SHA-256 integrity verification and structured AI synthesis.',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'SHA-256 Verification', 'Gemini AI', 'PostgreSQL'],
    architectureHighlights: [
      'Deterministic SHA-256 canonical payload hashing verifies immutable handover snapshots across releases.',
      'Structured AI synthesis engine transforms commit diffs and ADR threads into actionable onboarding briefs.',
      'Row-Level Security (RLS) multi-tenant knowledge graph backed by Supabase PostgreSQL.',
    ],
    architecturePipeline: [
      {
        layer: 'Ingestion & Snapshot Canonicalization',
        specification: 'Next.js Server Actions · Deterministic JSON Tree',
        detail: 'Normalizes repository trees, environment schemas, and architectural decision records into canonical trees before hashing.',
      },
      {
        layer: 'Cryptographic Integrity Engine',
        specification: 'SHA-256 Digest Chain · Tamper-Evident Audit Log',
        detail: 'Computes cryptographic digests over each handover state so incoming engineers can verify snapshot authenticity.',
      },
      {
        layer: 'Handover Brief Synthesis',
        specification: 'Structured Schema Extraction · PostgreSQL RLS',
        detail: 'Generates dependency risk matrices, operational runbooks, and verifiable onboarding trails.',
      },
    ],
    metricLabel: 'Integrity Protocol',
    metricValue: 'SHA-256 Canonical Digests',
    githubUrl: 'https://github.com/notujjwal-kiet',
    verificationNote: 'Deterministic canonical serialization with SHA-256 digest verification.',
    terminalSnippet: {
      header: 'chronicle/verify-snapshot.ts',
      lines: [
        { label: 'SNAPSHOT_STATE', value: 'Canonical JSON Tree + ADR Graph' },
        { label: 'HASH_ALGORITHM', value: 'SHA-256 Deterministic Digest' },
        { label: 'INTEGRITY_CHECK', value: 'Snapshot Hash Verified [MATCH]', accent: true },
        { label: 'RLS_POLICY', value: 'Supabase PostgreSQL Tenant Isolation' },
      ],
    },
  },
  {
    id: 'udbhav-rag',
    index: '02',
    title: 'UDBHAV RAG',
    subtitle: 'Agentic Retrieval-Augmented Generation Research Assistant',
    category: 'ai-rag',
    categoryLabel: 'AI Agents & Hybrid Retrieval',
    year: '2026',
    summary:
      'Multi-hop agentic research assistant engineered for deep technical literature and documentation synthesis, combining dense vector retrieval, lexical BM25 fusion, and cross-encoder reranking with grounded citations.',
    techStack: ['FastAPI', 'Python', 'Agentic RAG', 'Hybrid RRF', 'Cross-Encoder', 'Vector Index'],
    architectureHighlights: [
      'Agentic query decomposition breaks complex research prompts into parallel sub-queries with iterative self-correction.',
      'Hybrid Reciprocal Rank Fusion (RRF) merges dense semantic embeddings with sparse BM25 indices.',
      'Strict citation grounding verifier inspects generated claims against retrieved source chunks.',
    ],
    architecturePipeline: [
      {
        layer: 'Document Chunking & Semantic Indexing',
        specification: 'AST/Markdown-Aware Chunker · Dense Vector Store',
        detail: 'Preserves code blocks, mathematical equations, and section hierarchy metadata during ingestion.',
      },
      {
        layer: 'Hybrid Retrieval & Reranking',
        specification: 'Dense + BM25 RRF · Cross-Encoder Scoring',
        detail: 'Retrieves candidate chunks across dense and lexical modalities and re-scores relevance prior to context window injection.',
      },
      {
        layer: 'Agentic Synthesis Loop',
        specification: 'FastAPI Async Stream · Citation Verification',
        detail: 'Evaluates answer completeness, triggers follow-up retrieval hops when gaps are detected, and emits inline source citations.',
      },
    ],
    metricLabel: 'Retrieval Pipeline',
    metricValue: 'Hybrid RRF + Reranking',
    githubUrl: 'https://github.com/notujjwal-kiet',
    verificationNote: 'Claim-to-chunk citation grounding with multi-hop query decomposition.',
    terminalSnippet: {
      header: 'udbhav/retrieval_pipeline.py',
      lines: [
        { label: 'QUERY_PLANNER', value: 'Multi-hop sub-query decomposition' },
        { label: 'HYBRID_FUSION', value: 'Dense Vector ⊕ Sparse BM25 (RRF)' },
        { label: 'RERANK_STAGE', value: 'Cross-Encoder relevance scoring', accent: true },
        { label: 'GROUNDING', value: 'Inline claim-to-chunk citation guard' },
      ],
    },
  },
  {
    id: 'devscout',
    index: '03',
    title: 'DEVSCOUT',
    subtitle: 'Developer Discovery & Engineering Intelligence Platform',
    category: 'fullstack',
    categoryLabel: 'Developer Intelligence',
    year: '2026',
    summary:
      'High-signal engineering discovery engine that evaluates real repository architecture, commit velocity patterns, and domain specialization to surface builders based on verifiable code artifacts rather than keyword resumes.',
    techStack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'FastAPI', 'GraphQL'],
    architectureHighlights: [
      'Multi-signal repository analyzer parses language AST distributions, dependency depth, and maintenance consistency.',
      'Faceted search architecture supporting filtering across systems, AI/ML, and full-stack engineering vectors.',
      'Interactive engineering topology profiles comparing architectural footprint and project shipping cadence.',
    ],
    architecturePipeline: [
      {
        layer: 'Artifact Ingestion Pipeline',
        specification: 'GitHub GraphQL / REST Workers · Delta Cache',
        detail: 'Fetches commit graphs, repository trees, and pull request review depth with incremental delta caching.',
      },
      {
        layer: 'Competency Vector Engine',
        specification: 'PostgreSQL Relational Views · Signal Scoring',
        detail: 'Distills raw repository activity into domain specialization signatures across AI, systems, and web stacks.',
      },
      {
        layer: 'Discovery Console',
        specification: 'React + TypeScript · Faceted Query Execution',
        detail: 'Enables technical teams to query engineers by verifiable architectural footprints.',
      },
    ],
    metricLabel: 'Signal Source',
    metricValue: 'Verifiable Code Artifacts',
    githubUrl: 'https://github.com/notujjwal-kiet/DEVSCOUT-V2',
    verificationNote: 'Evaluates multi-repository commit topologies and language AST distributions.',
    terminalSnippet: {
      header: 'devscout/artifact-analyzer.ts',
      lines: [
        { label: 'INGEST_SOURCE', value: 'GitHub GraphQL + REST Artifact Worker' },
        { label: 'VECTOR_AXES', value: 'Systems · AI/RAG · Full-Stack Signals' },
        { label: 'INDEX_ENGINE', value: 'PostgreSQL Faceted Competency Views', accent: true },
        { label: 'SIGNAL_RATIO', value: 'Artifact-verified repository analysis' },
      ],
    },
  },
  {
    id: 'hardware-iot-rover',
    index: '04',
    title: 'WALL-E — Dual-MCU Autonomous Rover & Telemetry System',
    subtitle: 'Arduino UNO + ESP32 Dev Module, L298N Drive, Multi-Sensor Array & Blynk Control',
    category: 'embedded',
    categoryLabel: 'Embedded Systems & Robotics',
    year: '2026',
    summary:
      'Dual-microcontroller autonomous rover pairing an Arduino UNO real-time motor and sensor control loop with an ESP32 Dev Module over a 115200-baud UART serial bridge, equipped with an L298N motor driver, 4 IR sensors, 2 ultrasonic sensors, a servo gimbal scanner, and Blynk wireless telemetry and remote override.',
    techStack: [
      'Embedded C++',
      'Arduino UNO',
      'ESP32 Dev Module',
      'L298N Motor Driver',
      '4x IR + 2x Ultrasonic',
      'Servo Gimbal',
      'Blynk IoT',
    ],
    architectureHighlights: [
      'Split-controller architecture: Arduino UNO drives the L298N H-Bridge, 4 IR sensors, 2 HC-SR04 ultrasonic sensors, and servo gimbal while the ESP32 Dev Module manages Wi-Fi telemetry and Blynk cloud control.',
      'Servo-mounted ultrasonic spatial scanner works alongside 4 perimeter IR sensors and a secondary ultrasonic unit for obstacle avoidance and edge detection.',
      'Framed 115200-baud UART serial telemetry bridge between the Arduino UNO and ESP32 Dev Module with seamless switching between autonomous navigation and Blynk remote override.',
    ],
    architecturePipeline: [
      {
        layer: 'Multi-Sensor & Actuation Loop (Arduino UNO)',
        specification: 'L298N Driver · 4x IR · 2x Ultrasonic · Servo Gimbal',
        detail: 'Executes real-time PWM motor actuation via the L298N driver while sampling 4 IR proximity channels and 2 ultrasonic distance sensors across a servo-actuated sweep.',
      },
      {
        layer: 'Inter-MCU Serial Telemetry Bridge',
        specification: '115200 Baud UART · Framed Serial Packets',
        detail: 'Streams obstacle distance vectors, IR perimeter flags, and L298N drive states between the Arduino UNO and ESP32 Dev Module.',
      },
      {
        layer: 'Wireless Telemetry & Remote Override (ESP32 Dev Module)',
        specification: 'ESP32 Wi-Fi · Blynk IoT Telemetry & Control',
        detail: 'Bridges live rover telemetry to the Blynk dashboard and relays low-latency manual directional or mode-switch commands back to the UNO.',
      },
    ],
    metricLabel: 'Control Topology',
    metricValue: 'UNO + ESP32 · L298N & Blynk',
    githubUrl: 'https://github.com/notujjwal-kiet',
    verificationNote: 'Hardware-integrated dual-MCU rover with L298N drive, 4x IR, 2x Ultrasonic, servo gimbal, and Blynk control.',
    terminalSnippet: {
      header: 'walle_rover :: 115200 UART [UNO <-> ESP32]',
      lines: [
        { label: 'DRIVE_STAGE', value: 'Arduino UNO -> L298N Dual H-Bridge PWM' },
        { label: 'SENSOR_ARRAY', value: '4x IR Perimeter + 2x Ultrasonic + Servo' },
        { label: 'UART_BRIDGE', value: '115200 Baud Framed Telemetry Stream', accent: true },
        { label: 'ESP32_BLYNK', value: 'ESP32 Dev Module :: Blynk Remote & Auto' },
      ],
    },
  },
];

export const SKILL_MATRIX: SkillGroup[] = [
  {
    id: 'ai-ml-rag',
    index: '01',
    title: 'AI/ML & Agentic RAG',
    subtitle: 'Retrieval Pipelines, LLM Orchestration & Grounded Inference',
    description:
      'Designing production AI systems that prioritize deterministic verification, hybrid semantic-lexical search, and structured schema adherence.',
    skills: [
      {
        name: 'Agentic RAG & Hybrid Search',
        context: 'Multi-hop query decomposition, Dense + BM25 Reciprocal Rank Fusion, cross-encoder reranking',
        proficiency: 'Core Focus',
      },
      {
        name: 'LLM Orchestration & Tooling',
        context: 'Structured JSON outputs, function calling, deterministic prompt pipelines, citation grounding',
        proficiency: 'Production',
      },
      {
        name: 'Vector Databases & Embeddings',
        context: 'pgvector, Supabase Vector, semantic chunking, AST-aware code indexing',
        proficiency: 'Production',
      },
      {
        name: 'Python AI & Data Stack',
        context: 'PyTorch, Sentence-Transformers, NumPy, async inference pipelines, evaluation benchmarks',
        proficiency: 'Advanced',
      },
    ],
  },
  {
    id: 'fullstack-mobile',
    index: '02',
    title: 'Full-Stack & Mobile',
    subtitle: 'Type-Safe Web Platforms, High-Throughput APIs & Relational Schemas',
    description:
      'End-to-end engineering from low-latency FastAPI and Next.js backends to responsive React and Flutter interfaces backed by PostgreSQL.',
    skills: [
      {
        name: 'Next.js, React & TypeScript',
        context: 'App Router, Server Actions, strict TypeScript architectures, low-latency UI systems',
        proficiency: 'Core Stack',
      },
      {
        name: 'FastAPI & Python Backends',
        context: 'Async REST & SSE streaming endpoints, Pydantic schemas, worker queues, OpenAPI',
        proficiency: 'Core Stack',
      },
      {
        name: 'PostgreSQL & Supabase',
        context: 'Normalized schema design, Row-Level Security (RLS), relational views, indexing',
        proficiency: 'Production',
      },
      {
        name: 'Flutter Cross-Platform',
        context: 'Reactive state architecture, hardware telemetry dashboards, native device APIs',
        proficiency: 'Applied',
      },
    ],
  },
  {
    id: 'systems-embedded',
    index: '03',
    title: 'Systems & Embedded',
    subtitle: 'Bare-Metal Microcontrollers, Serial Telemetry & Linux Infrastructure',
    description:
      'Bridging software intelligence with physical hardware through deterministic C++ firmware, multi-MCU serial bridges, and containerized Linux workflows.',
    skills: [
      {
        name: 'Embedded C++ Firmware',
        context: 'Non-blocking control loops, hardware timers, deterministic finite state machines',
        proficiency: 'Core Stack',
      },
      {
        name: 'ESP32 & Arduino UNO',
        context: '115200-baud UART packet framing, L298N motor drivers, 4x IR & 2x Ultrasonic arrays, Servo gimbal, Blynk IoT',
        proficiency: 'Hardware Builds',
      },
      {
        name: 'Linux & Systems Tooling',
        context: 'POSIX shell automation, serial tty diagnostics, process supervision, network debugging',
        proficiency: 'Daily Driver',
      },
      {
        name: 'Docker & Edge Deployment',
        context: 'Multi-stage container builds, reproducible environments, CI/CD, Cloudflare Pages',
        proficiency: 'Production',
      },
    ],
  },
];

export const RESUME_DOCUMENT = `UJJWAL TYAGI
B.Tech in Computer Science & Engineering (Artificial Intelligence) · KIET Deemed to be University
Email: ujjwaltyagi660@gmail.com
GitHub: https://github.com/notujjwal-kiet | LinkedIn: https://linkedin.com/in/notujjwal-kiet | LeetCode: https://leetcode.com/u/notujjwal-kiet

================================================================================
SUMMARY
================================================================================
B.Tech CSE (AI) undergraduate at KIET Deemed to be University specializing in Full-Stack Systems, Agentic RAG Pipelines, and Embedded Hardware. Experienced in architecting cryptographic project handover platforms (Chronicle), multi-stage hybrid retrieval research assistants (UDBHAV RAG), developer intelligence platforms (DEVSCOUT), and dual-microcontroller autonomous robotics rovers (WALL-E: Arduino UNO + ESP32 Dev Module).

================================================================================
FEATURED ENGINEERING PROJECTS (2026)
================================================================================
1. CHRONICLE (2026) — Project Knowledge & Handover Intelligence Platform
   Stack: Next.js, TypeScript, Supabase, PostgreSQL, SHA-256 Verification, Gemini AI
   - Engineered a project continuity platform that prevents context loss during engineering handovers.
   - Implemented deterministic SHA-256 canonical snapshot verification to guarantee immutable integrity of architectural records and codebase states.
   - Built structured synthesis pipelines transforming commit histories, ADRs, and operational knowledge into onboarding briefs.

2. UDBHAV RAG RESEARCH ASSISTANT (2026) — Agentic Retrieval-Augmented Generation
   Stack: FastAPI, Python, Hybrid Vector + BM25 Search (RRF), Cross-Encoder Reranking
   - Built an agentic technical research assistant performing query decomposition and multi-hop retrieval over complex technical corpora.
   - Combined dense vector embeddings with lexical BM25 via Reciprocal Rank Fusion (RRF) and cross-encoder reranking.
   - Enforced strict claim-to-chunk citation grounding to eliminate unsupported generations.

3. DEVSCOUT (2026) — Developer Discovery & Engineering Intelligence Platform
   Stack: React, Next.js, TypeScript, FastAPI, PostgreSQL | Repo: https://github.com/notujjwal-kiet/DEVSCOUT-V2
   - Architected an engineering intelligence platform evaluating repository topologies, language AST distributions, and shipping cadence.
   - Designed faceted discovery interfaces for querying builders by verifiable code artifacts.

4. WALL-E (2026) — Dual-MCU Autonomous Rover & Telemetry System
   Stack: Embedded C++, Arduino UNO, ESP32 Dev Module, L298N Motor Driver, 4x IR Sensors, 2x Ultrasonic Sensors, Servo Gimbal, Blynk IoT
   - Built a dual-microcontroller autonomous rover pairing an Arduino UNO real-time actuation controller with an ESP32 Dev Module over a 115200-baud UART serial bridge.
   - Integrated an L298N dual H-bridge motor driver, 4 infrared perimeter sensors, 2 ultrasonic distance sensors, and a servo-mounted scanning gimbal for obstacle avoidance.
   - Configured the ESP32 Dev Module with Blynk wireless telemetry and remote override control.

================================================================================
TECHNICAL SKILLS
================================================================================
- AI/ML & RAG: Agentic RAG, Hybrid Search (Dense + BM25 RRF), Cross-Encoder Reranking, LLM Orchestration, Vector Databases, Python
- Full-Stack & Mobile: FastAPI, Next.js, React, TypeScript, Flutter, PostgreSQL, Supabase, REST & Streaming SSE APIs
- Systems & Embedded: C++, Linux, Docker, ESP32 Dev Module, Arduino UNO, L298N, UART Serial Telemetry, Blynk IoT
`;
