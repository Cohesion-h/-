export interface CaseFile {
  id: string;
  title: string;
  titleAr: string;
  period: string;
  location: string;
  summary: string;
  details: string[];
  evidence: string[];
  conclusion: string;
  classification: 'low' | 'high' | 'critical';
  threadId: string;
}

export interface Thread {
  id: string;
  title: string;
  titleAr: string;
  icon: string;
  description: string;
  color: string;
  chain: string[];
}

export interface SardalRole {
  role: string;
  roleAr: string;
  compensation: string;
  description: string;
  responsibilities: string[];
}

export interface SardalPhase {
  id: number;
  week: string;
  weekAr: string;
  milestone: string;
  milestoneAr: string;
  tasks: string[];
  status: 'completed' | 'current' | 'pending';
}

export interface InteractionTier {
  id: number;
  level: string;
  levelAr: string;
  scope: string;
  scopeAr: string;
  technology: string[];
  legalFramework: string;
  riskRating: 'low' | 'medium' | 'high';
}

export interface SuppressedPhysicsTopic {
  id: string;
  title: string;
  titleAr: string;
  icon: string;
  description: string;
  evidence: string;
  modernAnalog: string;
}
