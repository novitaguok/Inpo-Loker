export type RiskCategory = 'IDENTITY' | 'PAYMENT' | 'CONTRACT' | 'TRAVEL' | 'EXPLOITATION';

export interface ExtractedJobDetails {
  role: string | null;
  companyName: string | null;
  country: string | null;
  salary: string | null;
  recruiterChannel: string | null;
  upfrontPayment: boolean;
  passportRequested: boolean;
  contractAvailable: boolean;
  urgencyDetected: boolean;
  secrecyRequested: boolean;
  changingLocation: boolean;
  personalAccountPayment: boolean;
}

export interface RiskSignalEntity {
  category: RiskCategory;
  signalKey: string;
  title: string;
  evidence: string;
  explanation: string;
  weight: number;
}

export interface ChecklistItemEntity {
  id: string;
  label: string;
  description: string;
  isChecked: boolean;
  impactWeight: number;
}

export interface RecheckResultEntity {
  timestamp: string;
  recruiterResponseText: string;
  newSignals: RiskSignalEntity[];
  unresolvedInformation: string[];
  scoreDelta: number;
  updatedScore: number;
  updatedRiskLevel: 'SAFE' | 'WARNING' | 'HIGH' | 'CRITICAL';
  updatedRecommendation: string;
}

export interface JobOfferEntity {
  id: string;
  timestamp: string;
  rawText: string;
  details: ExtractedJobDetails;
  riskScore: number;
  riskLevel: 'SAFE' | 'WARNING' | 'HIGH' | 'CRITICAL';
  verdictMessage: string;
  signals: RiskSignalEntity[];
  missingInformation: string[];
  verificationQuestions: string[];
  safeReplyText: string;
  checklist: ChecklistItemEntity[];
  recheckResult?: RecheckResultEntity;
}
