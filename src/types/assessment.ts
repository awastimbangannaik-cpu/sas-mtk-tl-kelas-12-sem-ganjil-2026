export type TopicGroupCode = 'A' | 'B' | 'C' | 'D' | 'E';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type VisualKind =
  | 'q1_processor_limit'
  | 'q2_two_curves_hole'
  | 'q8_trig_pi4'
  | 'q13_trig_hole_zero'
  | 'q17_tank_asymptote'
  | 'q21_circle_center_point'
  | 'q29_circle_origin';

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
}

export interface DiscussionSection {
  kunciJawaban: string;
  teoriSingkat: string;
  highlightsRumus: string[];
  analisisSoal: string;
  penyelesaianSistematis: string[];
  kesimpulan: string;
}

export interface RubricCriterion {
  id: string;
  label: string;
  description: string;
  maxPoints: number;
}

export interface BaseQuestion {
  id: number; // 1..30
  topicCode: TopicGroupCode;
  topicName: string;
  indicator: string;
  stimulusText?: string;
  visualKind?: VisualKind;
  visualCaption?: string;
  prompt: string;
  discussion: DiscussionSection;
}

export interface PGQuestion extends BaseQuestion {
  type: 'pg';
  options: QuestionOption[];
  correctOption: OptionLetter;
}

export interface EssayQuestion extends BaseQuestion {
  type: 'essay';
  rubric: RubricCriterion[];
  maxPoints: number; // 20
}

export type AssessmentQuestion = PGQuestion | EssayQuestion;

export type EssayReviewStatus = 'belum_dinilai' | 'perlu_diperiksa' | 'sudah_dinilai';

export interface EssayGradeRecord {
  status: EssayReviewStatus;
  criteriaScores: Record<string, number>;
  teacherNote?: string;
}

export interface StudentSession {
  studentName: string;
  studentClass: string;
  pgAnswers: Record<number, OptionLetter>;
  essayAnswers: Record<number, string>;
  essayGrades: Record<number, EssayGradeRecord>;
  currentQuestionId: number;
  isSubmitted: boolean;
  submittedAt: string | null;
  lastUpdatedAt: string;
}

export type AppScreen = 'login' | 'dashboard' | 'exam' | 'results';

export interface TopicCompetency {
  code: TopicGroupCode;
  name: string;
  questionIds: number[];
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  correctPGCount: number;
  totalPGCount: number;
  gradedEssayCount: number;
  totalEssayCount: number;
  recommendation: string;
  needsReview: boolean;
}

export interface ScoreSummary {
  correctPG: number;
  wrongPG: number;
  unansweredPG: number;
  pgPoints: number; // out of 100
  essayAnsweredCount: number;
  essayGradedCount: number;
  essayStatusLabel: 'Belum dinilai' | 'Perlu diperiksa' | 'Sudah dinilai';
  essayPoints: number; // out of 100
  totalPoints: number; // out of 200
  finalScore: number; // 0-100
  percentage: number; // 0-100
  competencies: TopicCompetency[];
  studyRecommendations: string[];
}
