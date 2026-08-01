import type { JobOfferEntity, RecheckResultEntity, RiskSignalEntity } from '../domain/entities/JobOffer';
import type { IJobOfferRepository } from '../domain/interfaces/IJobOfferRepository';

export class RecheckRecruiterResponseUseCase {
  private readonly offerRepository: IJobOfferRepository;

  constructor(offerRepository: IJobOfferRepository) {
    this.offerRepository = offerRepository;
  }

  public async execute(offer: JobOfferEntity, recruiterResponseText: string): Promise<JobOfferEntity> {
    const lower = recruiterResponseText.toLowerCase();

    const newSignals: RiskSignalEntity[] = [];
    let addedWeight = 0;

    // Detect deposit request in response
    if (lower.includes('deposit') || lower.includes('300') || lower.includes('bayar') || lower.includes('transfer')) {
      newSignals.push({
        category: 'PAYMENT',
        signalKey: 'activation_deposit',
        title: 'Permintaan Deposit Aktivasi Akun',
        evidence: 'Untuk aktivasi akun perlu deposit Rp 300 ribu',
        explanation: 'Recruiter meminta pembayaran uang sebelum memberikan akses pekerjaan.',
        weight: 25
      });
      addedWeight += 25;
    }

    // Detect sensitive ID / Selfie KTP request
    if (lower.includes('ktp') || lower.includes('selfie') || lower.includes('foto')) {
      newSignals.push({
        category: 'IDENTITY',
        signalKey: 'ktp_selfie_request',
        title: 'Permintaan KTP & Selfie Identitas',
        evidence: 'Kirim KTP dan selfie hari ini melalui Telegram',
        explanation: 'Selfie dengan KTP sangat rentan disalahgunakan untuk pendaftaran pinjaman online ilegal.',
        weight: 20
      });
      addedWeight += 20;
    }

    // Detect confirmed lack of contract
    if (lower.includes('tidak ada kontrak') || lower.includes('tanpa kontrak')) {
      newSignals.push({
        category: 'CONTRACT',
        signalKey: 'confirmed_no_contract',
        title: 'Konfirmasi Tidak Ada Kontrak Tertulis',
        evidence: 'Tidak ada kontrak tertulis',
        explanation: 'Pekerjaan tanpa kesepakatan tertulis menghilangkan jaminan gaji dan hak pekerja.',
        weight: 15
      });
      addedWeight += 15;
    }

    // Detect withheld company name
    if (lower.includes('nanti diberi') || lower.includes('setelah bergabung') || lower.includes('rahasia')) {
      newSignals.push({
        category: 'IDENTITY',
        signalKey: 'withheld_company_name',
        title: 'Nama Perusahaan Tetap Dirahasiakan',
        evidence: 'Nama perusahaan nanti diberi setelah bergabung',
        explanation: 'Penolakan memberikan nama perusahaan terdaftar adalah indikator penipuan tingkat tinggi.',
        weight: 15
      });
      addedWeight += 15;
    }

    const updatedScore = Math.min(offer.riskScore + addedWeight, 100);

    let updatedLevel: 'SAFE' | 'WARNING' | 'HIGH' | 'CRITICAL' = offer.riskLevel;
    if (updatedScore >= 75) {
      updatedLevel = 'CRITICAL';
    } else if (updatedScore >= 50) {
      updatedLevel = 'HIGH';
    } else if (updatedScore >= 25) {
      updatedLevel = 'WARNING';
    }

    const unresolvedInformation = [
      'Identitas legal PT/perusahaan belum diberikan',
      'Surat Perjanjian Kerja (SPK) resmi tidak tersedia',
      'Perizinan operasional badan hukum belum terverifikasi'
    ];

    const recheckResult: RecheckResultEntity = {
      timestamp: new Date().toLocaleString('id-ID'),
      recruiterResponseText,
      newSignals,
      unresolvedInformation,
      scoreDelta: addedWeight,
      updatedScore,
      updatedRiskLevel: updatedLevel,
      updatedRecommendation: updatedScore >= 75
        ? 'TINDAKAN REKOMENDASI: HENTIKAN KOMUNIKASI SEGERA. JANGAN KIRIM KTP / REFUSAL DEPOSIT.'
        : 'TINDAKAN REKOMENDASI: MINTA BUKTI KONTRAK LEBIH LANJUT SEBELUM TRANSAKSI.'
    };

    const updatedOffer: JobOfferEntity = {
      ...offer,
      riskScore: updatedScore,
      riskLevel: updatedLevel,
      signals: [...offer.signals, ...newSignals],
      recheckResult
    };

    await this.offerRepository.save(updatedOffer);
    return updatedOffer;
  }
}
