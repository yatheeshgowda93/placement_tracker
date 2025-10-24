export interface InterviewQuestion {
  id: string;
  category: "technical" | "behavioral" | "hr" | "coding";
  difficulty: "easy" | "medium" | "hard";
  question: string;
  hints?: string[];
  sampleAnswer?: string;
  evaluationCriteria?: string[];
}

export interface MockInterview {
  id: string;
  type: "technical" | "behavioral" | "hr" | "mixed" | "coding";
  scheduledDate?: Date;
  duration: number; // in minutes
  status: "scheduled" | "in-progress" | "completed" | "cancelled";
  questions: InterviewQuestion[];
  score?: number;
  feedback?: string;
  interviewerName?: string;
  companyName?: string;
  recordingUrl?: string;
  completedAt?: Date;
}

export interface InterviewPerformance {
  interviewId: string;
  questionId: string;
  timeSpent: number; // in seconds
  confidence: number; // 1-5
  clarity: number; // 1-5
  technicalAccuracy: number; // 1-5
  communicationSkill: number; // 1-5
  bodyLanguage?: number; // 1-5
  notes?: string;
}

export interface InterviewPreparation {
  category: string;
  topicsStudied: string[];
  practiceCount: number;
  lastPracticed?: Date;
  confidence: number;
}
