export type ProjectCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Natural Language Processing'
  | 'Computer Vision'
  | 'Data Science';

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ComparisonRow {
  model: string;
  dataset: string;
  primaryMetric: string;
  secondaryMetric: string;
  notes: string;
}

export interface PipelineStep {
  step: string;
  title: string;
  detail: string;
  tools: string[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  primaryCategory: Exclude<ProjectCategory, 'All'>;
  summary: string;
  highlightResult: string;
  highlightContext: string;
  technologies: string[];
  role: string;
  duration: string;
  year: number;
  awardBadge?: string;
  featured: boolean;
  visualType:
    | 'fake-news'
    | 'turbofan'
    | 'anti-spoofing'
    | 'multimodal-rag'
    | 'rice-supply'
    | 'aviation-bot';
  metrics: ProjectMetric[];
  problemStatement: string;
  objectives: string[];
  datasetProcessing: {
    source: string;
    scale: string;
    preprocessing: string[];
    featureEngineering: string[];
  };
  methodology: {
    overview: string;
    architectureChoices: { name: string; rationale: string }[];
  };
  implementation: {
    workflowSummary: string;
    pipeline: PipelineStep[];
  };
  evaluation: {
    summary: string;
    comparisonTable: ComparisonRow[];
    keyInsights: string[];
  };
  challenges: {
    challenge: string;
    resolution: string;
  }[];
  contributionNote?: string;
  links: {
    github: string;
    demo?: string | null;
    paper?: string | null;
    notebook?: string | null;
  };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  type: 'Research & Academic' | 'Internship' | 'Engineering' | 'Training Program';
  organization: string;
  position: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
}

export interface ResearchPublication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status: string;
  doi?: string | null;
  pdfUrl?: string | null;
  relatedProjectSlug?: string;
  abstract: string;
  methodology: string[];
  results: {
    label: string;
    value: string;
    detail: string;
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Award' | 'Academic' | 'Certification' | 'Research';
  summary: string;
  credentialFocus: string[];
  verificationNote: string;
}
