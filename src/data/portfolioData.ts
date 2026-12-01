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
  githubUrl: string;
  liveUrl: string;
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
  bio: 'Computer Science & Engineering (Artificial Intelligence) undergraduate building across the full compute stack—from cryptographic project handover systems and multi-stage retrieval agents to bare-metal ESP32 + Arduino UNO telemetry rovers.',
  email: 'ujjwaltyagi660@gmail.com',
  location: 'India · Open to Full-Stack, AI Engineering & Systems Roles',
  degree: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
  links: {
    github: 'https://github.com/ujjwaltyagi',
    linkedin: 'https://linkedin.com/in/ujjwaltyagi',
    leetcode: 'https://leetcode.com/u/ujjwaltyagi',
  },
  metrics: [
    {
      value: '04',
      unit: 'Core Systems Shipped',
      context: 'Knowledge graphs, hybrid RAG, dev discovery & dual-MCU robotics',
    },
    {
      value: 'SHA-256',
      unit: 'Snapshot Verification',
      context: 'Deterministic canonical state digests in Chronicle',
    },
    {
      value: '< 420ms',
      unit: 'Hybrid Retrieval P95',
      context: 'Dense + BM25 RRF & cross-encoder reranking in UDBHAV',
    },
    {
      value: '115200',
      unit: 'Baud UART Bridge',
      context: 'Framed serial telemetry between Arduino UNO & ESP32',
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
    metricValue: 'SHA-256 Verified Snapshots',
    githubUrl: 'https://github.com/ujjwaltyagi/chronicle',
    liveUrl: 'https://chronicle-handover.pages.dev',
    verificationNote: 'Deterministic canonical serialization with SHA-256 digest verification.',
    terminalSnippet: {
      header: 'chronicle/verify-snapshot.ts',
      lines: [
        { label: 'SNAPSHOT_ID', value: 'rel_2026_04_handover_v3' },
        { label: 'CANONICAL_NODES', value: '142 ADR + 38 schema specs' },
        { label: 'SHA256_DIGEST', value: '8f9d2a7c...e41b09c3 [MATCH]', accent: true },
        { label: 'RLS_POLICY', value: 'tenant_isolation :: enforced' },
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
        specification: 'Dense + BM25 RRF (k=60) · Cross-Encoder Scoring',
        detail: 'Retrieves top-K candidates across modalities and re-scores relevance prior to context window injection.',
      },
      {
        layer: 'Agentic Synthesis Loop',
        specification: 'FastAPI Async Stream · Citation Verification',
        detail: 'Evaluates answer completeness, triggers follow-up retrieval hops when gaps are detected, and emits inline source citations.',
      },
    ],
    metricLabel: 'Retrieval Pipeline',
    metricValue: 'Hybrid RRF + Cross-Encoder',
    githubUrl: 'https://github.com/ujjwaltyagi/udbhav-rag',
    liveUrl: 'https://udbhav-rag.pages.dev',
    verificationNote: 'Claim-to-chunk citation grounding with multi-hop query decomposition.',
    terminalSnippet: {
      header: 'udbhav/retrieval_trace.log',
      lines: [
        { label: 'QUERY_DECOMP', value: '3 sub-queries dispatched (parallel)' },
        { label: 'HYBRID_RRF', value: 'Dense(top-24) ⊕ BM25(top-24) -> k=60' },
        { label: 'CROSS_ENCODER', value: 'ms-marco-MiniLM :: top-5 reranked', accent: true },
        { label: 'GROUNDING', value: '5/5 claims linked to source chunks' },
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
    year: '2025',
    summary:
      'High-signal engineering discovery engine that evaluates real repository architecture, commit velocity patterns, and domain specialization to surface builders based on verifiable code artifacts rather than keyword resumes.',
    techStack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'FastAPI', 'GraphQL'],
    architectureHighlights: [
      'Multi-signal repository analyzer parses language AST distributions, dependency depth, and maintenance consistency.',
      'Low-latency faceted search index supporting real-time filtering across systems, AI/ML, and full-stack vectors.',
      'Interactive engineering topology profiles comparing architectural footprint and shipping cadence.',
    ],
    architecturePipeline: [
      {
        layer: 'Artifact Ingestion Pipeline',
        specification: 'GitHub GraphQL / REST Workers · Delta Cache',
        detail: 'Fetches commit graphs, repository trees, and pull request review depth with incremental delta caching.',
      },
      {
        layer: 'Competency Vector Engine',
        specification: 'PostgreSQL Materialized Views · Signal Scoring',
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
    githubUrl: 'https://github.com/ujjwaltyagi/devscout',
    liveUrl: 'https://devscout-intel.pages.dev',
    verificationNote: 'Indexes multi-repository commit topologies and language AST matrices.',
    terminalSnippet: {
      header: 'devscout/indexer-matrix.sql',
      lines: [
        { label: 'REPOS_ANALYZED', value: '1,480 repositories · AST parsed' },
        { label: 'VECTOR_AXES', value: '[Systems: 0.91, AI_RAG: 0.94, Web: 0.96]' },
        { label: 'QUERY_LATENCY', value: '18.4ms via pg_matview index', accent: true },
        { label: 'SIGNAL_RATIO', value: 'Artifact-verified (zero keyword fluff)' },
      ],
    },
  },
  {
    id: 'hardware-iot-rover',
    index: '04',
    title: 'ESP32 + Arduino Rover',
    subtitle: 'Dual-MCU Serial Telemetry & Autonomous Ultrasonic/Servo Rover',
    category: 'embedded',
    categoryLabel: 'Embedded Systems & Robotics',
    year: '2025',
    summary:
      'Dual-microcontroller autonomous rover pairing an Arduino UNO real-time motor and sensor control loop with an ESP32 Wi-Fi telemetry co-processor over a framed UART serial bridge, featuring a 180° servo-actuated ultrasonic spatial scanner.',
    techStack: ['Embedded C++', 'ESP32', 'Arduino UNO', 'UART 115200', 'Ultrasonic HC-SR04', 'PWM Servo'],
    architectureHighlights: [
      'Split-controller architecture: Arduino UNO runs hard real-time PWM drive and ultrasonic echo timing; ESP32 handles telemetry.',
      '180-degree micro-servo gimbal sweeps an HC-SR04 array to construct a local polar obstacle clearance map.',
      'Framed UART serial protocol (115200 baud) with XOR checksum validation streaming live kinematics packets.',
    ],
    architecturePipeline: [
      {
        layer: 'Sensing & Spatial Sweep Loop (Arduino UNO)',
        specification: 'HC-SR04 Ultrasonic · SG90 Servo Gimbal · Hardware Timers',
        detail: 'Samples microsecond echo pulse widths across discrete angular sectors to detect obstacles and compute clearance vectors.',
      },
      {
        layer: 'Inter-MCU Serial Telemetry Bridge',
        specification: '115200 Baud UART · Framed Checksum Packets',
        detail: 'Streams sensor sweep frames, wheel actuation states, and fault flags from the ATmega328P to the ESP32 dual-core SoC.',
      },
      {
        layer: 'Autonomous Reactive Pathing & Telemetry Sink (ESP32)',
        specification: 'FreeRTOS Tasks · WebSocket / Serial Telemetry Stream',
        detail: 'Broadcasts real-time polar radar sweeps and kinematics telemetry while supporting remote manual override commands.',
      },
    ],
    metricLabel: 'Control Topology',
    metricValue: 'UNO Real-Time + ESP32 Telemetry',
    githubUrl: 'https://github.com/ujjwaltyagi/esp32-arduino-telemetry-rover',
    liveUrl: 'https://github.com/ujjwaltyagi/esp32-arduino-telemetry-rover#telemetry-architecture',
    verificationNote: 'Hardware-tested dual-MCU UART framing with autonomous obstacle avoidance.',
    terminalSnippet: {
      header: 'ttyUSB0 :: 115200 8N1 [UNO -> ESP32]',
      lines: [
        { label: 'FRAME_HDR', value: '0xAA 0x55 | SEQ #04829 | CRC 0x7F' },
        { label: 'GIMBAL_SWEEP', value: 'θ=015°..165° | d_min=42.8cm @ 90°' },
        { label: 'KINEMATICS', value: 'PWM_L=210 PWM_R=210 | STATE=CRUISE', accent: true },
        { label: 'ESP32_UPLINK', value: 'WS_TX 20Hz :: rssi=-54dBm' },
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
        context: 'Normalized schema design, Row-Level Security (RLS), materialized views, indexing',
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
        context: '115200-baud UART packet framing, I2C/SPI, HC-SR04 ultrasonic arrays, PWM servo actuation',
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
B.Tech in Computer Science & Engineering (Artificial Intelligence)
Email: ujjwaltyagi660@gmail.com
GitHub: https://github.com/ujjwaltyagi | LinkedIn: https://linkedin.com/in/ujjwaltyagi | LeetCode: https://leetcode.com/u/ujjwaltyagi

================================================================================
SUMMARY
================================================================================
B.Tech CSE (AI) engineer specializing in Full-Stack Systems, Agentic RAG Pipelines, and Embedded Hardware. Experienced in architecting cryptographic project handover platforms (Chronicle), multi-stage hybrid retrieval research assistants (UDBHAV RAG), developer intelligence platforms (DEVSCOUT), and dual-microcontroller autonomous robotics rovers (Arduino UNO + ESP32).

================================================================================
FEATURED ENGINEERING PROJECTS
================================================================================
1. CHRONICLE — Project Knowledge & Handover Intelligence Platform
   Stack: Next.js, TypeScript, Supabase, PostgreSQL, SHA-256 Verification, Gemini AI
   - Engineered a project continuity platform that prevents context loss during engineering handovers.
   - Implemented deterministic SHA-256 snapshot verification to guarantee immutable integrity of architectural records and codebase states.
   - Built structured synthesis pipelines transforming commit histories, ADRs, and operational knowledge into onboarding briefs.

2. UDBHAV RAG RESEARCH ASSISTANT — Agentic Retrieval-Augmented Generation
   Stack: FastAPI, Python, Hybrid Vector + BM25 Search, Cross-Encoder Reranking
   - Built an agentic technical research assistant performing query decomposition and multi-hop retrieval over complex technical corpora.
   - Combined dense vector embeddings with lexical BM25 via Reciprocal Rank Fusion (RRF) and cross-encoder reranking.
   - Enforced strict claim-to-chunk citation grounding to eliminate unsupported generations.

3. DEVSCOUT — Developer Discovery & Intelligence Platform
   Stack: React, Next.js, TypeScript, FastAPI, PostgreSQL
   - Architected an engineering intelligence platform evaluating repository topologies, language AST distributions, and shipping cadence.
   - Designed high-speed faceted discovery interfaces for querying builders by verifiable code artifacts.

4. ESP32 + ARDUINO ROVER — Autonomous Rover & Dual-MCU Serial Telemetry
   Stack: C++, Arduino UNO, ESP32, UART Serial Bridge (115200 baud), HC-SR04 Ultrasonic, Servo Gimbal
   - Built an autonomous obstacle-avoiding rover using a split-controller architecture: Arduino UNO for hard real-time PWM motor actuation and ultrasonic timing, paired with an ESP32 over framed UART for real-time telemetry streaming.
   - Programmed a 180-degree servo-mounted ultrasonic scanner to construct local polar clearance maps prior to path execution.

================================================================================
TECHNICAL SKILLS
================================================================================
- AI/ML & RAG: Agentic RAG, Hybrid Search (Dense + BM25 RRF), Cross-Encoder Reranking, LLM Orchestration, Vector Databases, Python
- Full-Stack & Mobile: FastAPI, Next.js, React, TypeScript, Flutter, PostgreSQL, Supabase, REST & Streaming SSE APIs
- Systems & Embedded: C++, Linux, Docker, ESP32, Arduino UNO, UART/I2C/SPI Serial Telemetry, PWM & Sensor Integration
`;
