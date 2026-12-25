export const experience = [
  {
    period: 'Jan 2025 — Present',
    role: 'Senior Software Developer (SDE-2)',
    company: 'BNY Mellon',
    location: 'Pune, India',
    current: true,
    highlights: [
      'Built a Java task execution engine using ThreadPoolExecutor and DFS-based topological sorting to coordinate 20+ interdependent microservices, reducing complex API latency by 90%.',
      'Architected an enterprise RAG pipeline that vectorized 200+ hours of multimedia into Pinecone using GCP Speech-to-Text and Gemini embeddings, reducing manual research time by 55%.',
      'Engineered Hazelcast-backed model retrieval supporting 1 million concurrent users with retrieval under 500 ms.',
    ],
    technologies: ['Java 17', 'ThreadPoolExecutor', 'Pinecone', 'GCP', 'Gemini', 'Hazelcast'],
  },
  {
    period: 'Jul 2023 — Jan 2025',
    role: 'Software Developer',
    company: 'BNY Mellon',
    location: 'Pune, India',
    current: false,
    highlights: [
      'Built a shared communication library for Angular micro-frontends, adopted by 15+ developers across multiple Agile PODs.',
      'Created Python and GitLab API automation for RFC generation, saving 20+ engineering hours per month; a separate SDLC automation suite reclaimed 350+ engineering hours annually.',
      'Automated cleanup and vulnerability workflows, including resolving 500+ legacy code vulnerabilities and reducing XML report generation time by 60%.',
    ],
    technologies: ['Angular', 'Module Federation', 'Python', 'GitLab CI/CD', 'Splunk'],
  },
  {
    period: 'Jan 2023 — Jun 2023',
    role: 'Software Developer Intern',
    company: 'BNY Mellon',
    location: 'Pune, India',
    current: false,
    highlights: [
      'Built an Angular and Python (Flask) support chatbot using Hugging Face Transformers and intent classification.',
      'Authored Jasmine unit tests to check model reliability and integration with enterprise support workflows.',
    ],
    technologies: ['Angular', 'Python', 'Flask', 'Hugging Face', 'Jasmine'],
  },
  {
    period: 'Jan 2023 — Jun 2023',
    role: 'Lead AI Engineer and Co-Founder',
    company: 'GeeksMan',
    location: 'Haryana, India',
    current: false,
    highlights: [
      'Prototyped a GPT-4 testing agent using a ReAct loop to execute Angular regression tests from natural-language instructions.',
      'Used a Neo4j knowledge graph of 1,000+ DOM nodes to ground LLM action selection, alongside Python NLP chatbot integrations.',
    ],
    technologies: ['GPT-4', 'ReAct', 'Angular', 'Neo4j', 'Python', 'NLP'],
  },
] as const;
