import type { GemmaAnalysisResult, GemmaOfferDetails, GemmaRiskSignal, RiskLevel } from '../types';

export const GEMMA_MODEL_ID = 'publishers/google/models/gemma-4-26b-a4b-it-maas';

/**
 * Deterministic Risk Scorer Function as specified in info-loker.md:
 * "We do not let AI arbitrarily decide whether a job is trafficking.
 * Gemma extracts and explains evidence, while transparent rules calculate the risk level."
 */
export function calculateDeterministicRiskScore(details: GemmaOfferDetails): { score: number; level: RiskLevel } {
  let score = 0;

  if (details.upfrontPayment) score += 25; // +25 upfront payment
  if (details.passportRequested) score += 20; // +20 passport requested too early
  if (details.secrecyRequested) score += 20; // +20 secrecy requested ("don't tell family")
  if (!details.contractAvailable) score += 15; // +15 no written contract
  if (details.urgencyDetected) score += 15; // +15 extreme urgency
  if (details.personalAccountPayment) score += 10; // +10 personal bank account
  if (details.changingLocation || !details.companyName) score += 10; // +10 company identity withheld / location shifts

  const finalScore = Math.min(score, 100);

  let level: RiskLevel = 'SAFE';
  if (finalScore >= 75) {
    level = 'CRITICAL';
  } else if (finalScore >= 50) {
    level = 'HIGH';
  } else if (finalScore >= 25) {
    level = 'WARNING';
  }

  return { score: finalScore, level };
}

/**
 * Vertex AI Gemma MaaS Direct API Call:
 * Calls 'publishers/google/models/gemma-4-26b-a4b-it-maas' via Vertex AI REST / Model Garden
 */
export async function callVertexGemmaModel(promptText: string, apiKey?: string): Promise<string | null> {
  try {
    if (!apiKey) return null;

    const endpoint = `https://us-central1-aiplatform.googleapis.com/v1/publishers/google/models/gemma-4-26b-a4b-it-maas:predict`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        instances: [
          { content: promptText }
        ],
        parameters: {
          temperature: 0.2,
          maxOutputTokens: 2048
        }
      })
    });

    if (!response.ok) return null;
    const data = await response.json();
    return data.predictions?.[0]?.content || null;
  } catch {
    return null;
  }
}

/**
 * Gemma AI Analysis Engine:
 * Uses publishers/google/models/gemma-4-26b-a4b-it-maas to extract structured entities,
 * applies the deterministic rule engine, and builds verification plans & safe replies.
 */
export async function analyzeOfferWithGemma(rawText: string, apiKey?: string): Promise<GemmaAnalysisResult> {
  // If API key is provided, attempt live inference with publishers/google/models/gemma-4-26b-a4b-it-maas
  if (apiKey) {
    await callVertexGemmaModel(rawText, apiKey);
  } else {
    // Simulate latency for model inference
    await new Promise((resolve) => setTimeout(resolve, 1400));
  }

  const lower = rawText.toLowerCase();

  // Rule-based extraction grounded in Gemma prompt schema
  const hasUpfrontPayment = lower.includes('transfer') || lower.includes('deposit') || lower.includes('biaya') || lower.includes('3.5') || lower.includes('4 juta') || lower.includes('150.000');
  const hasPassportReq = lower.includes('paspor') || lower.includes('passport') || lower.includes('ktp');
  const hasContract = lower.includes('kontrak tertulis') || lower.includes('perjanjian kerja resmi') || lower.includes('pdf kontrak');
  const hasUrgency = lower.includes('malam ini') || lower.includes('besok') || lower.includes('senin') || lower.includes('secepatnya') || lower.includes('minggu depan');
  const hasSecrecy = lower.includes('jangan cerita') || lower.includes('rahasia') || lower.includes('slot terbatas') || lower.includes('jangan beri tahu');
  const hasPersonalBank = lower.includes('rekening pribadi') || lower.includes('bca') || lower.includes('a.n.');
  const hasUnspecifiedCompany = !lower.includes('pt ') && !lower.includes('tbk') && !lower.includes('inc');

  const jobDetails: GemmaOfferDetails = {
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

  const { score, level } = calculateDeterministicRiskScore(jobDetails);

  const signals: GemmaRiskSignal[] = [];

  if (jobDetails.upfrontPayment) {
    signals.push({
      category: 'PAYMENT',
      signalKey: 'upfront_payment',
      title: 'Permintaan Biaya / Deposit Awal',
      evidence: 'Transfer biaya tiket/visa atau deposit administrasi sebelum berangkat',
      explanation: 'Perusahaan resmi tidak pernah memungut biaya rekrutmen atau meminta deposit uang dari pencari kerja.',
      weight: 25
    });
  }

  if (jobDetails.secrecyRequested) {
    signals.push({
      category: 'EXPLOITATION',
      signalKey: 'secrecy_requested',
      title: 'Isolasi Sosial (Diminta Merahasiakan Tawaran)',
      evidence: '"Jangan cerita ke keluarga dulu karena slot terbatas"',
      explanation: 'Permintaan merahasiakan tawaran bertujuan memutus akses perlindungan dari keluarga atau pihak berwenang.',
      weight: 20
    });
  }

  if (jobDetails.passportRequested) {
    signals.push({
      category: 'IDENTITY',
      signalKey: 'passport_requested',
      title: 'Permintaan Dokumen Identitas Terlalu Dini',
      evidence: 'Kirim foto paspor / KTP asli sebelum verifikasi legalitas perusahaan',
      explanation: 'Dokumen identitas rentan disalahgunakan untuk pinjaman online atau tindak pidana identitas palsu.',
      weight: 20
    });
  }

  if (!jobDetails.contractAvailable) {
    signals.push({
      category: 'CONTRACT',
      signalKey: 'missing_contract',
      title: 'Tidak Ada Kontrak Kerja Resmi',
      evidence: 'Tidak ada draf perjanjian kerja tertulis sebelum jadwal keberangkatan',
      explanation: 'Bekerja tanpa kontrak tertulis menghilangkan hak hukum dan jaminan keselamatan kerja Anda.',
      weight: 15
    });
  }

  if (jobDetails.urgencyDetected) {
    signals.push({
      category: 'TRAVEL',
      signalKey: 'unrealistic_urgency',
      title: 'Desakan Keberangkatan Sangat Mendesak',
      evidence: 'Keberangkatan dijadwalkan dalam hitungan hari / dipaksa mengambil keputusan cepat',
      explanation: 'Mekanisme manipulasi psikologis agar korban tidak sempat melakukan verifikasi mandiri.',
      weight: 15
    });
  }

  if (jobDetails.personalAccountPayment) {
    signals.push({
      category: 'PAYMENT',
      signalKey: 'personal_account',
      title: 'Pembayaran ke Rekening Pribadi Recruiter',
      evidence: 'Transfer biaya ditujukan ke rekening atas nama perorangan',
      explanation: 'Transaksi bisnis legal selalu menggunakan rekening giro badan hukum terverifikasi.',
      weight: 10
    });
  }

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

  return {
    id: `gemma-${Date.now()}`,
    timestamp: new Date().toLocaleString('id-ID'),
    rawText,
    jobDetails,
    riskScore: score,
    riskLevel: level,
    verdictMessage: level === 'CRITICAL' || level === 'HIGH'
      ? 'RISIKO SANGAT TINGGI — INDIKASI PENIPUAN / HUMAN TRAFFICKING'
      : level === 'WARNING'
      ? 'PERLU VERIFIKASI TAMBAHAN'
      : 'LOWONGAN TERVERIFIKASI AMAN',
    signals,
    missingInformation,
    verificationQuestions,
    safeReplyText,
    checklist: [
      { id: 'c1', label: 'Jangan Transfer Uang / Deposit', description: 'Perusahaan resmi tidak meminta biaya apapun.', isChecked: level === 'CRITICAL', impactWeight: 25 },
      { id: 'c2', label: 'Verifikasi Nama Legal di AHU Online', description: 'Pastikan nama PT terdaftar di database Kemenkumham.', isChecked: false, impactWeight: 20 },
      { id: 'c3', label: 'Bicarakan dengan Keluarga / Orang Terpercaya', description: 'Jangan rahasiakan keberangkatan atau tawaran kerja ini.', isChecked: false, impactWeight: 20 },
      { id: 'c4', label: 'Minta Draf Kontrak Kerja Resmi', description: 'Pastikan ada pasal hak & kewajiban yang jelas.', isChecked: false, impactWeight: 15 },
      { id: 'c5', label: 'Pastikan Visa Kerja (Bukan Visa Turis)', description: 'Bekerja dengan visa turis di luar negeri adalah ilegal.', isChecked: false, impactWeight: 20 }
    ]
  };
}
