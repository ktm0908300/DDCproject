// User Data Types
export interface User {
  id: string;
  name: string;
  createdAt: Date;
}

// Trigger & Avoidance Data
export interface Trigger {
  id: string;
  category: 'visual' | 'auditory' | 'location' | 'situation' | 'other';
  description: string;
  dateRecorded: Date;
}

export interface AvoidanceBehavior {
  id: string;
  behavior: string;
  triggerId?: string;
  dateRecorded: Date;
}

export interface BodyResponse {
  id: string;
  response: string; // e.g., "increased heart rate", "fear"
  severity: number; // 1-10
  dateRecorded: Date;
}

// Diagnosis / Current State
export interface CheckIn {
  id: string;
  date: Date;
  triggers: any[];
  avoidanceBehaviors?: any[];
  avoidances?: AvoidanceBehavior[];
  bodyResponses?: any[];
  responses?: BodyResponse[];
  sudsScore?: number;
  notes?: string;
}

// Goals & SUDS
export interface Goal {
  id: string;
  finalGoal: string;
  description: string;
  sudsBaselineScore: number;
  createdAt: Date;
}

export interface SubGoal {
  id: string;
  goalId: string;
  title: string;
  description: string;
  order: number;
  isCompleted: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface SUDSRecord {
  id: string;
  goalId?: string;
  subGoalId?: string;
  score: number;
  context?: 'baseline' | 'before-action' | 'after-action' | 'check-in';
  date: Date;
  dateRecorded?: Date;
  notes?: string;
}

// Missions / Quests
export interface Mission {
  id: string;
  subGoalId?: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  nudge: string;
  dueDate: Date;
  isCompleted: boolean;
  completedAt?: Date;
  reward: number;
  status?: 'pending' | 'in-progress' | 'completed';
}

// Grounding Techniques
export interface GroundingTechnique {
  id: string;
  name: string;
  category: 'breathing' | 'sensory' | 'mindfulness' | 'emergency-contact';
  instructions: string[];
  duration?: number; // in seconds
}

// Statistics
export interface Statistics {
  totalMissionsCompleted: number;
  totalPoints: number;
  currentStreak: number;
  averageSUDS: number;
  completionRate: number; // percentage
}

// Badge/Achievement
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  criteria: string;
}
