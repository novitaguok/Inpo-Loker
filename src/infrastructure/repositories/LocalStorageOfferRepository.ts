import type { JobOfferEntity } from '../../domain/entities/JobOffer';
import type { IJobOfferRepository } from '../../domain/interfaces/IJobOfferRepository';
import { goldenDemoScenarios } from '../../shared/goldenDemoScenarios';

export class LocalStorageOfferRepository implements IJobOfferRepository {
  private readonly STORAGE_KEY = 'inpoloker_job_offers_v1';

  public async getAll(): Promise<JobOfferEntity[]> {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback if local storage fails
    }
    // Initialize with golden demo scenarios if empty
    this.saveAll(goldenDemoScenarios);
    return [...goldenDemoScenarios];
  }

  public async save(offer: JobOfferEntity): Promise<void> {
    const current = await this.getAll();
    const existingIndex = current.findIndex((o) => o.id === offer.id);
    let updated: JobOfferEntity[];

    if (existingIndex >= 0) {
      updated = [...current];
      updated[existingIndex] = offer;
    } else {
      updated = [offer, ...current];
    }

    this.saveAll(updated);
  }

  public async findById(id: string): Promise<JobOfferEntity | null> {
    const current = await this.getAll();
    const found = current.find((o) => o.id === id);
    return found ? { ...found } : null;
  }

  private saveAll(offers: JobOfferEntity[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(offers));
    } catch {
      // Graceful error handling
    }
  }
}
