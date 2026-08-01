export type RiskLevel = 'SAFE' | 'WARNING' | 'HIGH' | 'CRITICAL';

export interface GemmaOfferDetails {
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

export interface GemmaRiskSignal {
  category: 'IDENTITY' | 'PAYMENT' | 'CONTRACT' | 'TRAVEL' | 'EXPLOITATION';
  signalKey: string;
  title: string;
  evidence: string; // Direct quote from text
  explanation: string;
  weight: number;
}

export interface GemmaAnalysisResult {
  id: string;
  timestamp: string;
  rawText: string;
  jobDetails: GemmaOfferDetails;
  riskScore: number; // 0 - 100 calculated deterministically
  riskLevel: RiskLevel;
  verdictMessage: string;
  signals: GemmaRiskSignal[];
  missingInformation: string[];
  verificationQuestions: string[];
  safeReplyText: string;
  checklist: {
    id: string;
    label: string;
    description: string;
    isChecked: boolean;
    impactWeight: number;
  }[];
}
