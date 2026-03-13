export interface SubCriteria {
  id: string;
  label: string;
}

export interface ScoringCategory {
  id: string;
  name: string;
  weight: number;
  description: string;
  subCriteria: SubCriteria[];
  guidance: {
    score5: string;
    score4: string;
    score3: string;
    score2: string;
    score1: string;
  };
}

export interface RecommendationThreshold {
  min: number;
  max: number;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  darkBgColor: string;
  darkBorderColor: string;
  emoji: string;
}

export const scoringCategories: ScoringCategory[] = [
  {
    id: 'system-design',
    name: 'System Design Ability',
    weight: 0.25,
    description: 'Can the candidate design a scalable, production-grade AI system?',
    subCriteria: [
      { id: 'sd-1', label: 'Defines clear system components and boundaries' },
      { id: 'sd-2', label: 'Identifies appropriate data flow and pipelines' },
      { id: 'sd-3', label: 'Considers scaling and performance trade-offs' },
      { id: 'sd-4', label: 'Selects appropriate tools/databases for the problem' },
      { id: 'sd-5', label: 'Addresses failure modes and error handling' },
    ],
    guidance: {
      score5: 'Complete architecture with clear reasoning. Addressed edge cases, scaling, monitoring unprompted.',
      score4: 'Strong architecture with good tool selection. Addressed most trade-offs when prompted.',
      score3: 'Reasonable architecture but missed some components. Needed prompting for trade-offs.',
      score2: 'Vague architecture. Could name tools but couldn\'t explain connections.',
      score1: 'Could not produce a coherent system design.',
    },
  },
  {
    id: 'coding',
    name: 'Coding Ability',
    weight: 0.20,
    description: 'Can the candidate write clean, functional Python code for AI pipelines?',
    subCriteria: [
      { id: 'ca-1', label: 'Code correctness and functionality' },
      { id: 'ca-2', label: 'Code structure and readability' },
      { id: 'ca-3', label: 'Proper error handling' },
      { id: 'ca-4', label: 'Use of appropriate libraries and APIs' },
      { id: 'ca-5', label: 'Testing awareness' },
    ],
    guidance: {
      score5: 'Production-quality code. Proper abstractions, error handling, type hints, testing.',
      score4: 'Functional, well-structured code with minor gaps.',
      score3: 'Code works but structural issues — long functions, missing error handling.',
      score2: 'Code has logical errors or unfamiliarity with Python/AI libraries.',
      score1: 'Could not produce functional code.',
    },
  },
  {
    id: 'llm-pipeline',
    name: 'LLM Pipeline Understanding',
    weight: 0.25,
    description: 'Does the candidate understand end-to-end LLM-based systems?',
    subCriteria: [
      { id: 'lp-1', label: 'Understanding of RAG architecture and components' },
      { id: 'lp-2', label: 'Chunking strategy knowledge (size, overlap, method)' },
      { id: 'lp-3', label: 'Embedding model selection and usage' },
      { id: 'lp-4', label: 'Vector database operations (indexing, querying, filtering)' },
      { id: 'lp-5', label: 'Prompt engineering and LLM integration' },
      { id: 'lp-6', label: 'Evaluation and quality metrics awareness' },
    ],
    guidance: {
      score5: 'Deep RAG understanding. Trade-offs, hybrid search, re-ranking, evaluation (RAGAS).',
      score4: 'Can build working RAG pipeline. Aware of evaluation but limited experience.',
      score3: 'Basic RAG description. Struggles with nuances of chunking or re-ranking.',
      score2: 'Heard of RAG but can\'t describe a real implementation.',
      score1: 'No practical understanding of LLM pipelines.',
    },
  },
  {
    id: 'debugging',
    name: 'Debugging Skills',
    weight: 0.15,
    description: 'Can the candidate identify and fix issues in AI pipelines systematically?',
    subCriteria: [
      { id: 'db-1', label: 'Systematic debugging approach' },
      { id: 'db-2', label: 'Ability to read and interpret error messages/logs' },
      { id: 'db-3', label: 'Root cause identification' },
      { id: 'db-4', label: 'Proposed fix quality and reasoning' },
      { id: 'db-5', label: 'Awareness of common AI pipeline failure modes' },
    ],
    guidance: {
      score5: 'Immediate debugging strategy. Found root cause quickly. Suggested preventive measures.',
      score4: 'Good debugging approach. Found issue with minimal help. Reasonable fix.',
      score3: 'Identified general area but needed hints for root cause.',
      score2: 'Struggled to formulate approach. Tried random fixes.',
      score1: 'Could not identify any issues or propose fixes.',
    },
  },
  {
    id: 'communication',
    name: 'Communication',
    weight: 0.15,
    description: 'Can the candidate explain technical concepts clearly and justify decisions?',
    subCriteria: [
      { id: 'cm-1', label: 'Clarity of technical explanations' },
      { id: 'cm-2', label: 'Thinks aloud and shows reasoning process' },
      { id: 'cm-3', label: 'Asks clarifying questions when appropriate' },
      { id: 'cm-4', label: 'Acknowledges trade-offs and alternatives' },
      { id: 'cm-5', label: 'Responds well to feedback and follow-up questions' },
    ],
    guidance: {
      score5: 'Exceptional communicator. Explained complex concepts simply. Proactive trade-off discussion.',
      score4: 'Clear communicator. Explained decisions well. Responsive to follow-ups.',
      score3: 'Adequate communication. Sometimes needed prompting to explain reasoning.',
      score2: 'Struggled to articulate technical decisions. Vague or brief answers.',
      score1: 'Very poor communication. Could not explain thinking.',
    },
  },
];

export const recommendationThresholds: RecommendationThreshold[] = [
  {
    min: 4.5, max: 5.0,
    label: 'Strong Hire',
    color: '#10b981',
    bgColor: '#d1fae5',
    borderColor: '#6ee7b7',
    darkBgColor: 'rgba(16, 185, 129, 0.15)',
    darkBorderColor: 'rgba(16, 185, 129, 0.4)',
    emoji: '🟢',
  },
  {
    min: 3.5, max: 4.49,
    label: 'Hire',
    color: '#22c55e',
    bgColor: '#dcfce7',
    borderColor: '#86efac',
    darkBgColor: 'rgba(34, 197, 94, 0.15)',
    darkBorderColor: 'rgba(34, 197, 94, 0.4)',
    emoji: '🟡',
  },
  {
    min: 2.5, max: 3.49,
    label: 'Borderline',
    color: '#f59e0b',
    bgColor: '#fef3c7',
    borderColor: '#fcd34d',
    darkBgColor: 'rgba(245, 158, 11, 0.15)',
    darkBorderColor: 'rgba(245, 158, 11, 0.4)',
    emoji: '🟠',
  },
  {
    min: 1.5, max: 2.49,
    label: 'No Hire',
    color: '#f97316',
    bgColor: '#ffedd5',
    borderColor: '#fdba74',
    darkBgColor: 'rgba(249, 115, 22, 0.15)',
    darkBorderColor: 'rgba(249, 115, 22, 0.4)',
    emoji: '🔴',
  },
  {
    min: 1.0, max: 1.49,
    label: 'Strong No Hire',
    color: '#ef4444',
    bgColor: '#fee2e2',
    borderColor: '#fca5a5',
    darkBgColor: 'rgba(239, 68, 68, 0.15)',
    darkBorderColor: 'rgba(239, 68, 68, 0.4)',
    emoji: '⛔',
  },
];

export const positions = ['Senior AI Engineer', 'Junior AI Engineer'] as const;
export type Position = typeof positions[number];
