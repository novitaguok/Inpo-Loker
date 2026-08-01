import type { JobOfferEntity } from '../entities/JobOffer';

export interface IJobOfferRepository {
  getAll(): Promise<JobOfferEntity[]>;
  save(offer: JobOfferEntity): Promise<void>;
  findById(id: string): Promise<JobOfferEntity | null>;
}
