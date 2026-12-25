export const aboutContent = {
  introduction:
    'I’m a Senior Software Developer at BNY and a full stack engineer by background. My experience spans Angular micro-frontends, Java services, Python automation, and AI applications.',
  perspective:
    'A recurring thread in my work is connecting systems: sharing state across frontend modules, coordinating work across services, and grounding language workflows with retrieval.',
  interests: ['LLMs', 'RAG', 'AI agents', 'NLP', 'Intelligent automation'],
  themes: [
    {
      number: '01',
      title: 'Interfaces that work together',
      description:
        'Angular and Module Federation work across enterprise micro-frontends, with shared state and communication across teams.',
      technologies: ['Angular', 'Module Federation'],
    },
    {
      number: '02',
      title: 'Services built for coordination',
      description:
        'Java concurrency, dependency-aware task execution, and distributed caching across backend systems.',
      technologies: ['Java', 'Microservices', 'Hazelcast'],
    },
    {
      number: '03',
      title: 'AI grounded in useful context',
      description:
        'RAG, NLP, and agentic workflows applied to search, support, and engineering tasks.',
      technologies: ['RAG', 'NLP', 'LLMs'],
    },
  ],
} as const;
