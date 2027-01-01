export type TabId =
  | 'roadmap'
  | 'theory'
  | 'visualizer'
  | 'practice'
  | 'exam'
  | 'resources';

export type TopicId =
  | 'foundation'
  | 'generation'
  | 'recursion-backtrack'
  | 'divide-conquer'
  | 'greedy'
  | 'dp'
  | 'string';

export interface RoadmapTask {
  id: string;
  label: string;
  targetTab: TabId;
  targetId?: string;
}

export interface RoadmapPhase {
  id: string;
  order: number;
  title: string;
  standardDuration: string;
  sprintDuration: string;
  examBadge?: 'TX1' | 'TX2' | 'Cuối kỳ';
  summary: string;
  topicIds: TopicId[];
  sourceFiles: string[];
  tasks: RoadmapTask[];
}

export interface TheorySection {
  heading: string;
  points: string[];
  formula?: string;
  complexity?: string;
}

export interface CodeTemplate {
  title: string;
  description: string;
  code: string;
  warning?: string;
}

export interface TheoryChapter {
  id: TopicId;
  number: string;
  title: string;
  shortTitle: string;
  sourceLabel: string;
  examWeight: string;
  overview: string;
  sections: TheorySection[];
  templates: CodeTemplate[];
  pitfalls: string[];
}

export interface PracticeProblem {
  id: string;
  code: string;
  title: string;
  source: string;
  topic: TopicId;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Đề thi';
  examTag?: 'TX1' | 'TX2' | 'Cuối kỳ';
  statement: string;
  requirements: string[];
  hints: string[];
  starterCode: string;
  solutionCode: string;
  solutionNote?: string;
  checkRules: {
    forbidCin?: boolean;
    requireDivideConquerStrictBase?: boolean;
    requireRealisticNames?: boolean;
    requireDoubleField?: boolean;
  };
}

export interface QuizQuestion {
  id: string;
  topic: TopicId;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamRubricItem {
  id: string;
  label: string;
  points: number;
  isPenalty?: boolean;
}

export interface MockExam {
  id: string;
  title: string;
  type: 'TX1' | 'TX2' | 'Cuối kỳ';
  source: string;
  durationMinutes: number;
  imageUrl?: string;
  context: string;
  parts: {
    heading: string;
    points: string;
    items: string[];
  }[];
  rubric: ExamRubricItem[];
  starterCode: string;
  solutionCode: string;
}

export interface ResourceItem {
  id: number;
  name: string;
  folder: string;
  type: 'PDF' | 'DOCX' | 'JPG' | 'CPP';
  size: string;
  url: string;
  localImage?: string;
  phase: string;
}

export interface BugReport {
  id: string;
  file: string;
  algorithm: string;
  buggyCode: string;
  whyWrong: string;
  fixedCode: string;
}
