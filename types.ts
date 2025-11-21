export interface Employee {
  id: string;
  name: string;
  role: string;
  achievements: string;
  avatarId: number; // For picsum
}

export interface AssessmentScore {
  employeeId: string;
  impact: number;
  teamwork: number;
  innovation: number;
}

export interface WinnerSelection {
  winnerId: string;
  title: string;
  reasoning: string;
  scores: AssessmentScore[];
}

export interface PastWinner {
  id: string;
  name: string;
  role: string;
  title: string;
  date: string; // "Marzo 2024"
  avatarId: number;
}

export interface EvaluationCriteria {
  id: string;
  name: string;
  description: string;
}

export interface Nomination {
  id: string;
  candidateName: string;
  candidateRole: string;
  justification: string;
  criteriaId: string; // Linked to EvaluationCriteria
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR',
}