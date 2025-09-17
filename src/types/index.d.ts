export interface TierItem {
  id: string;
  title: string;
  desc: string;
  hours?: number;
}

export interface FieldTierData {
  beginner: TierItem[];
  intermediate: TierItem[];
  advanced: TierItem[];
}

export interface ResourceItem {
  title: string;
  type: string;
  url: string;
  tags?: string[];
}

export interface ProjectItem {
  title: string;
  desc: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  repoTemplate?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
}

export interface FieldData {
  id: string;
  title: string;
  summary: string;
  tiers: FieldTierData;
  resources: ResourceItem[];
  projects: ProjectItem[];
  quiz: QuizQuestion[];
}
