import type { JobOfferEntity } from '../../domain/entities/JobOffer';
import type { IJobOfferRepository } from '../../domain/interfaces/IJobOfferRepository';
import { goldenDemoScenarios } from '../../shared/goldenDemoScenarios';

export class InMemoryOfferRepository implements IJobOfferRepository {
  private offers: JobOfferEntity[] = [...goldenDemoScenarios];

  public async getAll(): Promise<JobOfferEntity[]> {
    return [...this.offers];
  }

  public async save(offer: JobOfferEntity): Promise<void> {
    const existingIndex = this.offers.findIndex((o) => o.id === offer.id);
    if (existingIndex >= 0) {
      this.offers[existingIndex] = offer;
    } else {
      this.offers.unshift(offer);
    }
  }

  public async findById(id: string): Promise<JobOfferEntity | null> {
    const found = this.offers.find((o) => o.id === id);
    return found ? { ...found } : null;
  }
}
