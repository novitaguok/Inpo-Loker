import type { ExtractedJobDetails } from '../entities/JobOffer';

export interface IGemmaProvider {
  extractDetails(rawText: string): Promise<ExtractedJobDetails>;
}
