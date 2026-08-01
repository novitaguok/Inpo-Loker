import type { ExtractedJobDetails, RiskSignalEntity } from '../entities/JobOffer';
import type { IRiskScorer, RiskScoreResult } from '../interfaces/IRiskScorer';

export class DeterministicRiskScorer implements IRiskScorer {
  evaluate(details: ExtractedJobDetails): RiskScoreResult {
    let score = 0;
    const signals: RiskSignalEntity[] = [];

    if (details.upfrontPayment) {
      score += 25;
      signals.push({
        category: 'PAYMENT',
        signalKey: 'upfront_payment',
        title: 'Permintaan Biaya / Deposit Awal',
        evidence: 'Transfer biaya tiket/visa atau deposit administrasi sebelum berangkat',
        explanation: 'Perusahaan resmi tidak pernah memungut biaya rekrutmen atau meminta deposit uang dari pencari kerja.',
        weight: 25
      });
    }

    if (details.secrecyRequested) {
      score += 20;
      signals.push({
        category: 'EXPLOITATION',
        signalKey: 'secrecy_requested',
        title: 'Isolasi Sosial (Diminta Merahasiakan Tawaran)',
        evidence: '"Jangan cerita ke keluarga dulu karena slot terbatas"',
        explanation: 'Permintaan merahasiakan tawaran bertujuan memutus akses perlindungan dari keluarga atau pihak berwenang.',
        weight: 20
      });
    }

    if (details.passportRequested) {
      score += 20;
      signals.push({
        category: 'IDENTITY',
        signalKey: 'passport_requested',
        title: 'Permintaan Dokumen Identitas Terlalu Dini',
        evidence: 'Kirim foto paspor / KTP asli sebelum verifikasi legalitas perusahaan',
        explanation: 'Dokumen identitas rentan disalahgunakan untuk pinjaman online atau tindak pidana identitas palsu.',
        weight: 20
      });
    }

    if (!details.contractAvailable) {
      score += 15;
      signals.push({
        category: 'CONTRACT',
        signalKey: 'missing_contract',
        title: 'Tidak Ada Kontrak Kerja Resmi',
        evidence: 'Tidak ada draf perjanjian kerja tertulis sebelum jadwal keberangkatan',
        explanation: 'Bekerja tanpa kontrak tertulis menghilangkan hak hukum dan jaminan keselamatan kerja Anda.',
        weight: 15
      });
    }

    if (details.urgencyDetected) {
      score += 15;
      signals.push({
        category: 'TRAVEL',
        signalKey: 'unrealistic_urgency',
        title: 'Desakan Keberangkatan Sangat Mendesak',
        evidence: 'Keberangkatan dijadwalkan dalam hitungan hari / dipaksa mengambil keputusan cepat',
        explanation: 'Mekanisme manipulasi psikologis agar korban tidak sempat melakukan verifikasi mandiri.',
        weight: 15
      });
    }

    if (details.personalAccountPayment) {
      score += 10;
      signals.push({
        category: 'PAYMENT',
        signalKey: 'personal_account',
        title: 'Pembayaran ke Rekening Pribadi Recruiter',
        evidence: 'Transfer biaya ditujukan ke rekening atas nama perorangan',
        explanation: 'Transaksi bisnis legal selalu menggunakan rekening giro badan hukum terverifikasi.',
        weight: 10
      });
    }

    if (details.changingLocation || !details.companyName) {
      score += 10;
      signals.push({
        category: 'IDENTITY',
        signalKey: 'missing_company',
        title: 'Identitas Perusahaan Tidak Jelas / Ditutupi',
        evidence: 'Nama perusahaan tidak tercantum atau lokasi kerja berpindah-pindah',
        explanation: 'Perusahaan terdaftar selalu mempublikasikan nama badan hukum dan alamat kantor fisik resmi.',
        weight: 10
      });
    }

    const finalScore = Math.min(score, 100);

    let level: 'SAFE' | 'WARNING' | 'HIGH' | 'CRITICAL' = 'SAFE';
    if (finalScore >= 75) {
      level = 'CRITICAL';
    } else if (finalScore >= 50) {
      level = 'HIGH';
    } else if (finalScore >= 25) {
      level = 'WARNING';
    }

    return { score: finalScore, level, signals };
  }
}
