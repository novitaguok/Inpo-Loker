import type { JobOfferEntity } from '../domain/entities/JobOffer';
import type { IGemmaProvider } from '../domain/interfaces/IGemmaProvider';
import type { IRiskScorer } from '../domain/interfaces/IRiskScorer';
import type { IJobOfferRepository } from '../domain/interfaces/IJobOfferRepository';

export class AnalyzeJobOfferUseCase {
  private readonly gemmaProvider: IGemmaProvider;
  private readonly riskScorer: IRiskScorer;
  private readonly offerRepository: IJobOfferRepository;

  constructor(
    gemmaProvider: IGemmaProvider,
    riskScorer: IRiskScorer,
    offerRepository: IJobOfferRepository
  ) {
    this.gemmaProvider = gemmaProvider;
    this.riskScorer = riskScorer;
    this.offerRepository = offerRepository;
  }

  public async execute(rawText: string): Promise<JobOfferEntity> {
    const details = await this.gemmaProvider.extractDetails(rawText);
    const evaluation = this.riskScorer.evaluate(details);

    const missingInformation = [
      'Nama legal perusahaan terdaftar di Kemenkumham / AHU',
      'Alamat kantor fisik terverifikasi',
      'Izin operasional penempatan PMI (Perusahaan Penempatan Pekerja Migran Indonesia)',
      'Rincian jenis visa (Wajib Visa Kerja, bukan Visa Turis)',
      'Draf Kontrak Kerja tertulis yang ditandatangani kedua pihak'
    ];

    const verificationQuestions = [
      'Apa nama legal PT/perusahaan yang terdaftar resmi beserta alamat kantor fisiknya?',
      'Bisakah dikirimkan draf Kontrak Kerja tertulis resmi sebelum ada komitmen pembayaran/keberangkatan?',
      'Apakah visa yang digunakan adalah Visa Kerja resmi (bukan visa kunjungan/turis)?',
      'Siapa pihak yang akan memegang paspor fisik selama di lokasi kerja?'
    ];

    const safeReplyText = `Terima kasih atas informasinya. Sebelum melanjutkan proses rekrutmen atau menyerahkan dokumen pribadi, mohon dapat dikirimkan:
1. Nama legal perusahaan terdaftar & alamat kantor fisik.
2. Draf Kontrak Kerja tertulis resmi.
3. Rincian jenis visa kerja yang digunakan.

Sesuai prosedur keamanan, saya tidak dapat melakukan pembayaran ke rekening pribadi maupun mengirimkan paspor fisik sebelum informasi tersebut terverifikasi. Terima kasih.`;

    const offerEntity: JobOfferEntity = {
      id: `offer-${Date.now()}`,
      timestamp: new Date().toLocaleString('id-ID'),
      rawText,
      details,
      riskScore: evaluation.score,
      riskLevel: evaluation.level,
      verdictMessage: evaluation.level === 'CRITICAL' || evaluation.level === 'HIGH'
        ? 'RISIKO SANGAT TINGGI — INDIKASI PENIPUAN / HUMAN TRAFFICKING'
        : evaluation.level === 'WARNING'
        ? 'PERLU VERIFIKASI TAMBAHAN'
        : 'LOWONGAN TERVERIFIKASI AMAN',
      signals: evaluation.signals,
      missingInformation,
      verificationQuestions,
      safeReplyText,
      checklist: [
        { id: 'c1', label: 'Jangan Transfer Uang / Deposit', description: 'Perusahaan resmi tidak meminta biaya apapun.', isChecked: evaluation.level === 'CRITICAL' || evaluation.level === 'HIGH', impactWeight: 25 },
        { id: 'c2', label: 'Verifikasi Nama Legal di AHU Online', description: 'Pastikan nama PT terdaftar di database Kemenkumham.', isChecked: false, impactWeight: 20 },
        { id: 'c3', label: 'Bicarakan dengan Keluarga / Orang Terpercaya', description: 'Jangan rahasiakan keberangkatan atau tawaran kerja ini.', isChecked: false, impactWeight: 20 },
        { id: 'c4', label: 'Minta Draf Kontrak Kerja Resmi', description: 'Pastikan ada pasal hak & kewajiban yang jelas.', isChecked: false, impactWeight: 15 },
        { id: 'c5', label: 'Pastikan Visa Kerja (Bukan Visa Turis)', description: 'Bekerja dengan visa turis di luar negeri adalah ilegal.', isChecked: false, impactWeight: 20 }
      ]
    };

    await this.offerRepository.save(offerEntity);
    return offerEntity;
  }
}
