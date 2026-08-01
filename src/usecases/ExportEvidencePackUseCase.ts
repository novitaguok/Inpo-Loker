import type { JobOfferEntity } from '../domain/entities/JobOffer';

export class ExportEvidencePackUseCase {
  public execute(offer: JobOfferEntity): void {
    const reportText = `================================================
INPOLOKER — EVIDENCE PACK REPORT
Gemma Model Target: publishers/google/models/gemma-4-26b-a4b-it-maas
Tanggal Evaluasi: ${offer.timestamp}
================================================

SKOR RISIKO: ${offer.riskScore}/100 (${offer.riskLevel})
STATUS: ${offer.verdictMessage}

1. ENTITAS HASIL EKSTRAKSI GEMMA:
- Posisi Pekerjaan: ${offer.details.role || 'Tidak Disebutkan'}
- Nama Perusahaan: ${offer.details.companyName || 'TIDAK DIPEROLAH / DISAMARKAN'}
- Negara/Lokasi: ${offer.details.country || 'Tidak Jelas'}
- Gaji yang Ditawarkan: ${offer.details.salary || 'Tidak Jelas'}
- Saluran Komunikasi: ${offer.details.recruiterChannel || 'Sosial Media/Pribadi'}
- Permintaan Biaya Tiket/Visa: ${offer.details.upfrontPayment ? 'YA (BAHAYA)' : 'TIDAK'}
- Permintaan Tahan Paspor: ${offer.details.passportRequested ? 'YA (BAHAYA)' : 'TIDAK'}

2. DAFTAR SINYAL RISIKO TERDETEKSI:
${offer.signals.map((s, idx) => `${idx + 1}. [${s.category}] ${s.title}
   Bukti Teks: "${s.evidence}"
   Penjelasan: ${s.explanation}`).join('\n\n')}

3. INFORMASI KRUSIAL YANG HILANG:
${offer.missingInformation.map((m) => `- ${m}`).join('\n')}

================================================
DISCLAIMER: inpoLoker memberikan penapisan risiko awal (risk screening), bukan penetapan hukum resmi.
================================================`;

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `inpoLoker_Evidence_Pack_${Date.now()}.txt`;
    link.click();
  }
}
