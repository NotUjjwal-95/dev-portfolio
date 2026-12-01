export interface ProjectArchitectureStep {
  layer: string;
  specification: string;
  detail: string;
}

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'ai-rag' | 'fullstack' | 'embedded';
  categoryLabel: string;
  year: string;
  span: 'wide' | 'normal';
  image: string;
  imageAlt: string;
  summary: string;
  techStack: string[];
  architectureHighlights: string[];
  architecturePipeline: ProjectArchitectureStep[];
  metricLabel: string;
  metricValue: string;
  githubUrl: string;
  liveUrl: string;
  verificationNote: string;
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
  bio: 'Computer Science & Engineering (Artificial Intelligence) undergraduate building across the full compute stack—from cryptographic project handover systems and multi-stage retrieval agents to bare-metal ESP32/Arduino telemetry rovers.',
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
      value: '4',
      unit: 'Production Systems',
      context: 'Spanning SaaS knowledge graphs, RAG & IoT rovers',
    },
    {
      value: 'SHA-256',
      unit: 'State Verification',
      context: 'Deterministic snapshot hashing in Chronicle',
    },
    {
      value: '< 420ms',
      unit: 'Hybrid Retrieval P95',
      context: 'Cross-encoder reranked semantic search in UDBHAV',
    },
    {
      value: '115200',
      unit: 'Baud UART Bridge',
      context: 'Real-time Arduino UNO to ESP32 telemetry stream',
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
    categoryLabel: 'Full-Stack & Applied AI',
    year: '2026',
    span: 'wide',
    image: '/src/assets/images/project_chronicle_graph_1796098804308.jpg',
    imageAlt: 'Isometric diagram of Chronicle cryptographic knowledge graph and versioned snapshot verification architecture',
    summary:
      'Eliminates engineering context loss during developer transitions by capturing architectural decisions, codebase state snapshots, and operational runbooks with deterministic SHA-256 integrity verification and Gemini AI synthesis.',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'SHA-256 Verification', 'Gemini AI', 'PostgreSQL'],
    architectureHighlights: [
      'Deterministic SHA-256 canonical payload hashing to verify immutable handover snapshots across releases.',
      'Context-aware Gemini AI synthesis engine that transforms raw commit diffs and ADR threads into structured onboarding briefs.',
      'Row-Level Security (RLS) multi-tenant knowledge graph backed by Supabase PostgreSQL and real-time subscription channels.',
    ],
    architecturePipeline: [
      {
        layer: 'Ingestion & Snapshot Canonicalization',
        specification: 'Next.js Server Actions · Deterministic JSON Serialization',
        detail: 'Normalizes repository trees, environment schemas, and architectural decision records into canonical trees before hashing.',
      },
      {
        layer: 'Cryptographic Integrity Engine',
        specification: 'SHA-256 Digest Chain · Tamper-Evident Audit Log',
        detail: 'Computes cryptographic digests over each handover state so incoming engineers can verify snapshot authenticity.',
      },
      {
        layer: 'Gemini Handover Synthesis',
        specification: 'Gemini API · Structured Schema Extraction',
        detail: 'Generates dependency risk matrices, unwritten operational tribal knowledge summaries, and interactive Q&A trails.',
      },
    ],
    metricLabel: 'Integrity Protocol',
    metricValue: 'SHA-256 Verified Snapshots',
    githubUrl: 'https://github.com/ujjwaltyagi/chronicle',
    liveUrl: 'https://chronicle-handover.pages.dev',
    verificationNote: 'Includes automated SHA-256 state hash verification and multi-role handover checklists.',
  },
  {
    id: 'udbhav-rag',
    index: '02',
    title: 'UDBHAV RAG Research Assistant',
    subtitle: 'Agentic Retrieval-Augmented Generation Technical Research Engine',
    category: 'ai-rag',
    categoryLabel: 'AI Agents & RAG',
    year: '2026',
    span: 'normal',
    image: '/src/assets/images/project_udbhav_rag_1796098804805.jpg',
    imageAlt: 'Isometric rendering of UDBHAV multi-stage retrieval-augmented generation vector index pipeline',
    summary:
      'Multi-hop agentic research assistant engineered for deep technical literature and documentation synthesis, combining dense vector retrieval, lexical BM25 fusion, and cross-encoder reranking with grounded citations.',
    techStack: ['FastAPI', 'Python', 'Agentic RAG', 'Vector Search', 'Cross-Encoder Reranking', 'Gemini AI'],
    architectureHighlights: [
      'Agentic query decomposition breaks complex research prompts into parallel sub-queries with iterative self-correction.',
      'Hybrid Reciprocal Rank Fusion (RRF) merges dense semantic embeddings with sparse keyword indices to prevent terminology misses.',
      'Strict citation grounding verifier inspects generated claims against retrieved source chunks before streaming to the client.',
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
        detail: 'Retrieves top-K candidates across modalities and re-scores relevance prior to context window injection.',
      },
      {
        layer: 'Agentic Synthesis Loop',
        specification: 'FastAPI Async Stream · Citation Verification',
        detail: 'Evaluates answer completeness, triggers follow-up retrieval hops when gaps are detected, and emits inline source citations.',
      },
    ],
    metricLabel: 'Retrieval Architecture',
    metricValue: 'Hybrid RRF + Cross-Encoder',
    githubUrl: 'https://github.com/ujjwaltyagi/udbhav-rag',
    liveUrl: 'https://udbhav-rag.pages.dev',
    verificationNote: 'Zero-hallucination citation enforcement with claim-to-chunk traceability.',
  },
  {
    id: 'devscout',
    index: '03',
    title: 'DEVSCOUT',
    subtitle: 'Developer Discovery & Engineering Intelligence Platform',
    category: 'fullstack',
    categoryLabel: 'Developer Intelligence',
    year: '2025',
    span: 'normal',
    image: '/src/assets/images/project_devscout_radar_1796098804924.jpg',
    imageAlt: 'Isometric diagram of DEVSCOUT distributed developer intelligence topology network',
    summary:
      'High-signal engineering discovery engine that evaluates real repository architecture, commit velocity patterns, and domain specialization to surface builders based on verifiable code artifacts rather than keyword resumes.',
    techStack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'FastAPI', 'REST & GraphQL'],
    architectureHighlights: [
      'Multi-signal repository analyzer parses language AST distributions, dependency complexity, and long-term maintenance consistency.',
      'Low-latency faceted search index supporting real-time filtering across systems, AI/ML, and full-stack competency vectors.',
      'Interactive engineering topology profiles comparing architectural depth, open-source impact, and project shipping cadence.',
    ],
    architecturePipeline: [
      {
        layer: 'Artifact Ingestion Pipeline',
        specification: 'GitHub GraphQL / REST Workers · Rate-Limit Queue',
        detail: 'Fetches commit graphs, repository trees, and pull request review depth with incremental delta caching.',
      },
      {
        layer: 'Competency Vector Engine',
        specification: 'PostgreSQL Materialized Views · Weighted Signal Scoring',
        detail: 'Distills raw repository activity into domain specialization signatures across AI, systems, and web stacks.',
      },
      {
        layer: 'Discovery Console',
        specification: 'React + TypeScript · Instant Keyboard-First Filtering',
        detail: 'Enables technical recruiters and founders to query engineers by verifiable architectural footprints.',
      },
    ],
    metricLabel: 'Signal Source',
    metricValue: 'Verifiable Code Artifacts',
    githubUrl: 'https://github.com/ujjwaltyagi/devscout',
    liveUrl: 'https://devscout-intel.pages.dev',
    verificationNote: 'Indexes multi-repository commit topologies and language distribution matrices.',
  },
  {
    id: 'hardware-iot-rover',
    index: '04',
    title: 'Hardware & IoT Builds',
    subtitle: 'Arduino UNO + ESP32 Serial Telemetry & Autonomous Ultrasonic/Servo Rover',
    category: 'embedded',
    categoryLabel: 'Embedded Systems & Robotics',
    year: '2025',
    span: 'wide',
    image: '/src/assets/images/project_hardware_rover_1796098805846.jpg',
    imageAlt: 'Studio photograph of custom autonomous robotics rover chassis built with ESP32 and Arduino UNO',
    summary:
      'Dual-microcontroller autonomous rover pairing an Arduino UNO real-time motor and sensor control loop with an ESP32 Wi-Fi telemetry co-processor over a framed UART serial bridge, featuring a 180° servo-actuated ultrasonic spatial scanner.',
    techStack: ['Embedded C++', 'ESP32', 'Arduino UNO', 'UART Telemetry', 'Ultrasonic HC-SR04', 'PWM Servo Control'],
    architectureHighlights: [
      'Deterministic split-controller architecture: Arduino UNO executes hard real-time PWM motor drive and ultrasonic echo timing while ESP32 handles wireless telemetry.',
      '180-degree micro-servo gimbal sweeps an HC-SR04 ultrasonic array to construct a local polar obstacle clearance map before path selection.',
      'Framed binary/JSON UART serial protocol (115200 baud) with checksum validation streaming live distance vectors, motor duty cycles, and heading state.',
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
    verificationNote: 'Hardware-tested dual-MCU serial framing with autonomous obstacle avoidance state machine.',
  },
];

export const SKILL_MATRIX: SkillGroup[] = [
  {
    id: 'ai-ml-rag',
    index: '01',
    title: 'AI/ML & Agentic RAG',
    subtitle: 'Retrieval Systems, LLM Orchestration & Grounded Inference',
    description:
      'Designing production AI agents that prioritize deterministic verification, hybrid semantic-lexical search, and structured schema adherence over raw prompt wrappers.',
    skills: [
      {
        name: 'Agentic RAG Pipelines',
        context: 'Multi-hop query decomposition, Reciprocal Rank Fusion (RRF), and cross-encoder reranking (UDBHAV)',
        proficiency: 'Core Architecture',
      },
      {
        name: 'Gemini AI & LLM Tooling',
        context: 'Structured JSON outputs, system-instructed agents, function calling, and context synthesis (Chronicle)',
        proficiency: 'Production',
      },
      {
        name: 'Vector Databases & Embeddings',
        context: 'Dense semantic indexing, pgvector/Supabase, chunk boundary optimization, and citation verification',
        proficiency: 'Production',
      },
      {
        name: 'Python AI Stack',
        context: 'PyTorch, Sentence-Transformers, NumPy, asynchronous inference pipelines, and evaluation rubrics',
        proficiency: 'Advanced',
      },
    ],
  },
  {
    id: 'fullstack-mobile',
    index: '02',
    title: 'Full-Stack & Mobile Engineering',
    subtitle: 'Type-Safe Web Applications, High-Throughput APIs & Relational Data',
    description:
      'End-to-end product engineering from low-latency FastAPI and Next.js backends to responsive React and Flutter interfaces backed by normalized PostgreSQL schemas.',
    skills: [
      {
        name: 'Next.js & React (TypeScript)',
        context: 'Server Actions, SSR/ISR architectures, modular design systems, and state synchronization',
        proficiency: 'Core Stack',
      },
      {
        name: 'FastAPI & Python Backends',
        context: 'Async REST & SSE streaming endpoints, Pydantic validation, background workers, and OpenAPI specs',
        proficiency: 'Core Stack',
      },
      {
        name: 'PostgreSQL & Supabase',
        context: 'Relational schema design, Row-Level Security (RLS), materialized views, and real-time subscriptions',
        proficiency: 'Production',
      },
      {
        name: 'Flutter & Cross-Platform Mobile',
        context: 'Reactive widget trees, hardware/sensor integration, local state persistence, and clean architecture',
        proficiency: 'Applied',
      },
    ],
  },
  {
    id: 'systems-embedded',
    index: '03',
    title: 'Systems, Linux & Embedded Hardware',
    subtitle: 'Bare-Metal Microcontrollers, Serial Telemetry & Containerized Infrastructure',
    description:
      'Bridging software intelligence with physical hardware through deterministic C++ firmware, multi-MCU serial protocols, and reproducible Linux container deployments.',
    skills: [
      {
        name: 'C++ & Embedded Firmware',
        context: 'Deterministic control loops, non-blocking state machines, memory-constrained data structures',
        proficiency: 'Core Stack',
      },
      {
        name: 'ESP32 & Arduino UNO',
        context: 'UART/I2C/SPI serial bridges, PWM motor & servo control, ultrasonic time-of-flight sensing, Wi-Fi telemetry',
        proficiency: 'Hardware Builds',
      },
      {
        name: 'Linux & Systems Programming',
        context: 'Shell automation, serial device interfacing (/dev/ttyUSB), process management, and networking',
        proficiency: 'Daily Driver',
      },
      {
        name: 'Docker & Cloud Deployment',
        context: 'Multi-stage container builds, reproducible dev environments, CI/CD pipelines, and Cloudflare Pages/Edge',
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
   - Integrated Gemini AI to synthesize commit histories, ADRs, and operational tribal knowledge into structured onboarding briefs.

2. UDBHAV RAG RESEARCH ASSISTANT — Agentic Retrieval-Augmented Generation
   Stack: FastAPI, Python, Hybrid Vector + BM25 Search, Cross-Encoder Reranking, Gemini AI
   - Built an agentic technical research assistant performing query decomposition and multi-hop retrieval over complex technical corpora.
   - Combined dense vector embeddings with lexical BM25 via Reciprocal Rank Fusion (RRF) and cross-encoder reranking.
   - Enforced strict claim-to-chunk citation grounding to eliminate unsupported generations.

3. DEVSCOUT — Developer Discovery & Intelligence Platform
   Stack: React, Next.js, TypeScript, FastAPI, PostgreSQL
   - Architected an engineering intelligence platform evaluating repository topologies, language AST distributions, and shipping cadence.
   - Designed high-speed faceted discovery interfaces for querying builders by verifiable code artifacts.

4. HARDWARE & IoT BUILDS — Autonomous Rover & Dual-MCU Serial Telemetry
   Stack: C++, Arduino UNO, ESP32, UART Serial Bridge (115200 baud), HC-SR04 Ultrasonic, Servo Gimbal
   - Built an autonomous obstacle-avoiding rover using a split-controller architecture: Arduino UNO for hard real-time PWM motor actuation and ultrasonic timing, paired with an ESP32 over framed UART for real-time telemetry streaming.
   - Programmed a 180-degree servo-mounted ultrasonic scanner to construct local polar clearance maps prior to path execution.

================================================================================
TECHNICAL SKILLS
================================================================================
- AI/ML & RAG: Agentic RAG, Hybrid Search (Dense + BM25 RRF), Cross-Encoder Reranking, Gemini API, Vector Databases, Python
- Full-Stack & Mobile: FastAPI, Next.js, React, TypeScript, Flutter, PostgreSQL, Supabase, REST & Streaming SSE APIs
- Systems & Embedded: C++, Linux, Docker, ESP32, Arduino UNO, UART/I2C/SPI Serial Telemetry, PWM & Sensor Integration
`;
