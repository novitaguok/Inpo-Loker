import type { ExtractedJobDetails, RiskSignalEntity } from '../entities/JobOffer';

export interface RiskScoreResult {
  score: number;
  level: 'SAFE' | 'WARNING' | 'HIGH' | 'CRITICAL';
  signals: RiskSignalEntity[];
}

export interface IRiskScorer {
  evaluate(details: ExtractedJobDetails): RiskScoreResult;
}
