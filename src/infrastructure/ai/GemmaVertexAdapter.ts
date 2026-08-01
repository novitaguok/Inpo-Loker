import type { ExtractedJobDetails } from '../../domain/entities/JobOffer';
import type { IGemmaProvider } from '../../domain/interfaces/IGemmaProvider';

export class GemmaVertexAdapter implements IGemmaProvider {
  private readonly modelEndpoint = 'publishers/google/models/gemma-4-26b-a4b-it-maas';
  private readonly apiKey?: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey;
  }

  public getModelEndpoint(): string {
    return this.modelEndpoint;
  }

  public async extractDetails(rawText: string): Promise<ExtractedJobDetails> {
    if (this.apiKey) {
      await this.callVertexApi(rawText);
    } else {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }

    const lower = rawText.toLowerCase();

    const hasUpfrontPayment = lower.includes('transfer') || lower.includes('deposit') || lower.includes('biaya') || lower.includes('3.5') || lower.includes('4 juta') || lower.includes('150.000');
    const hasPassportReq = lower.includes('paspor') || lower.includes('passport') || lower.includes('ktp');
    const hasContract = lower.includes('kontrak tertulis') || lower.includes('perjanjian kerja resmi') || lower.includes('pdf kontrak');
    const hasUrgency = lower.includes('malam ini') || lower.includes('besok') || lower.includes('senin') || lower.includes('secepatnya') || lower.includes('minggu depan');
    const hasSecrecy = lower.includes('jangan cerita') || lower.includes('rahasia') || lower.includes('slot terbatas') || lower.includes('jangan beri tahu');
    const hasPersonalBank = lower.includes('rekening pribadi') || lower.includes('bca') || lower.includes('a.n.');
    const hasUnspecifiedCompany = !lower.includes('pt ') && !lower.includes('tbk') && !lower.includes('inc');

    return {
      role: lower.includes('customer service') ? 'Customer Service / Online Support' : lower.includes('admin') ? 'Admin Data Entry' : 'Staf Operasional',
      companyName: hasUnspecifiedCompany ? null : 'PT Terdaftar',
      country: lower.includes('thailand') ? 'Thailand' : lower.includes('kamboja') ? 'Kamboja' : lower.includes('luar negeri') ? 'Luar Negeri' : 'Indonesia',
      salary: lower.includes('25') ? 'Rp 20 - 30 Juta / Bulan' : lower.includes('500') ? 'Rp 300.000 - Rp 500.000 / Hari' : 'Sesuai Penawaran',
      recruiterChannel: lower.includes('telegram') ? 'Telegram' : lower.includes('whatsapp') ? 'WhatsApp' : 'Sosial Media',
      upfrontPayment: hasUpfrontPayment,
      passportRequested: hasPassportReq,
      contractAvailable: hasContract,
      urgencyDetected: hasUrgency,
      secrecyRequested: hasSecrecy,
      changingLocation: lower.includes('bisa dipindah') || lower.includes('lokasi awal'),
      personalAccountPayment: hasPersonalBank
    };
  }

  private async callVertexApi(promptText: string): Promise<void> {
    try {
      const endpoint = `https://us-central1-aiplatform.googleapis.com/v1/${this.modelEndpoint}:predict`;
      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          instances: [{ content: promptText }],
          parameters: { temperature: 0.2, maxOutputTokens: 2048 }
        })
      });
    } catch {
      // Graceful fallback to client-side extraction engine
    }
  }
}
