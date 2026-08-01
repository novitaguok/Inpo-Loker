import type { JobOfferEntity } from '../domain/entities/JobOffer';

export const goldenDemoScenarios: JobOfferEntity[] = [
  {
    id: 'golden-rina-thailand',
    timestamp: '2026-08-01 14:00:00',
    rawText: `Recruiter:
Kami lihat profil kamu cocok untuk posisi customer service di perusahaan kami.

Applicant:
Perusahaannya apa ya? Bisa minta alamat kantornya?

Recruiter:
Nanti dijelaskan setelah sampai. Lokasi awal Thailand, bisa dipindah ke negara lain tergantung kebutuhan project.

Gaji 25 juta per bulan, tidak perlu pengalaman kerja. Tiket dan visa kami bantu uruskan.

Kirim foto paspor malam ini. Besok transfer biaya tiket dan visa Rp 4.000.000 ke rekening pribadi saya. Keberangkatan hari Senin.

Jangan cerita ke keluarga dulu karena slot terbatas & takut keduluan orang lain.`,
    details: {
      role: 'Customer Service International',
      companyName: null,
      country: 'Thailand (Lokasi Berubah)',
      salary: 'Rp 25.000.000 / Bulan',
      recruiterChannel: 'Telegram / WhatsApp',
      upfrontPayment: true,
      passportRequested: true,
      contractAvailable: false,
      urgencyDetected: true,
      secrecyRequested: true,
      changingLocation: true,
      personalAccountPayment: true
    },
    riskScore: 91,
    riskLevel: 'CRITICAL',
    verdictMessage: 'RISIKO SANGAT TINGGI — INDIKASI PENIPUAN DEPOSIT & EXPLOITATION',
    signals: [
      {
        category: 'PAYMENT',
        signalKey: 'upfront_payment',
        title: 'Permintaan Biaya Tiket & Visa ke Rekening Pribadi',
        evidence: 'Besok transfer biaya tiket dan visa Rp 4.000.000 ke rekening pribadi saya',
        explanation: 'Perusahaan bona fide tidak pernah memungut pembayaran ke rekening perorangan recruiter.',
        weight: 25
      },
      {
        category: 'EXPLOITATION',
        signalKey: 'secrecy_requested',
        title: 'Instruksi Mengisolasi Diri dari Keluarga',
        evidence: 'Jangan cerita ke keluarga dulu karena slot terbatas',
        explanation: 'Merahasiakan keberangkatan memutus jalur pertolongan jika terjadi tindak penyekapan atau kerja paksa.',
        weight: 20
      },
      {
        category: 'IDENTITY',
        signalKey: 'passport_requested',
        title: 'Permintaan Paspor Fisik Tanpa Kontrak',
        evidence: 'Kirim foto paspor malam ini',
        explanation: 'Dokumen perjalanan diminta sebelum ada verifikasi nama PT atau draf kontrak kerja tertulis.',
        weight: 20
      },
      {
        category: 'CONTRACT',
        signalKey: 'missing_contract',
        title: 'Identitas Perusahaan Diberahasiakan',
        evidence: 'Nanti dijelaskan setelah sampai. Lokasi awal Thailand, bisa dipindah.',
        explanation: 'Lokasi kerja yang tidak pasti dan identitas perusahaan ditutupi adalah indikator utama operasi scam centre.',
        weight: 15
      },
      {
        category: 'TRAVEL',
        signalKey: 'unrealistic_urgency',
        title: 'Urgency & Tekanan Keberangkatan Kilat',
        evidence: 'Keberangkatan hari Senin ... Malam ini harus kirim paspor',
        explanation: 'Taktik menekan korban agar bertindak impulsif tanpa sempat berkonsultasi dengan pihak berwenang.',
        weight: 11
      }
    ],
    missingInformation: [
      'Nama legal perusahaan terdaftar di Kemenkumham / AHU',
      'Alamat kantor fisik terverifikasi di Thailand',
      'Izin P3MI (Pelaksana Penempatan Pekerja Migran Indonesia)',
      'Jenis visa kerja resmi (bukan visa kunjungan/turis)',
      'Draf Kontrak Kerja tertulis yang ditandatangani'
    ],
    verificationQuestions: [
      'Apa nama legal perusahaan terdaftar beserta alamat kantor fisiknya?',
      'Bisakah dikirimkan draf Kontrak Kerja tertulis dalam bahasa Indonesia & Inggris?',
      'Apakah visa yang digunakan adalah Visa Kerja resmi?',
      'Mengapa pembayaran biaya tiket ditransfer ke rekening pribadi perorangan?'
    ],
    safeReplyText: `Terima kasih atas penawarannya. Sebelum melanjutkan atau mengirimkan paspor dan transfer biaya, mohon dapat dikirimkan nama legal perusahaan terdaftar, alamat kantor fisik, serta draf Kontrak Kerja resmi.

Sesuai aturan keamanan kerja, saya tidak melakukan pembayaran ke rekening pribadi perorangan ataupun merahasiakan proses rekrutmen dari keluarga. Terima kasih.`,
    checklist: [
      { id: 'c1', label: 'JANGAN Transfer Uang Rp 4 Juta', description: 'Hentikan transaksi ke rekening pribadi perorangan.', isChecked: true, impactWeight: 25 },
      { id: 'c2', label: 'Beritahu Keluarga / Orang Terpercaya', description: 'Tunjukkan pesan ini kepada orang tua/keluarga sebelum bertindak.', isChecked: true, impactWeight: 20 },
      { id: 'c3', label: 'Cek Legalitas Perusahaan ke BP2MI', description: 'Hubungi Call Center BP2MI di 08001000 untuk cek izin P3MI.', isChecked: false, impactWeight: 20 },
      { id: 'c4', label: 'Minta Bukti Draf Kontrak Kerja Resmi', description: 'Pastikan pasal kontrak mencantumkan gaji dan asuransi.', isChecked: false, impactWeight: 15 }
    ]
  },
  {
    id: 'golden-poster-sosmed',
    timestamp: '2026-08-01 13:30:00',
    rawText: `KERJA SANTAI HASIL NYATA!
Dibutuhkan Pria/Wanita untuk mengisi posisi Admin Online Part Time.
Pendapatan: Rp 70.000 - Rp 1.000.000 per hari!
Syarat:
- Punya HP Android / iOS
- Tanpa minimal umur & tanpa pengalaman kerja
- Pendaftaran gratis lewat WA/Telegram
Hubungi Admin: 0812-8821-9011`,
    details: {
      role: 'Admin Online Part Time',
      companyName: null,
      country: 'Indonesia (Remote)',
      salary: 'Rp 70.000 - Rp 1.000.000 / Hari',
      recruiterChannel: 'WhatsApp / Telegram',
      upfrontPayment: false,
      passportRequested: false,
      contractAvailable: false,
      urgencyDetected: false,
      secrecyRequested: false,
      changingLocation: false,
      personalAccountPayment: false
    },
    riskScore: 45,
    riskLevel: 'WARNING',
    verdictMessage: 'PERLU VERIFIKASI TAMBAHAN (INFORMASI PT & DESKRIPSI KERJA AMBIGU)',
    signals: [
      {
        category: 'IDENTITY',
        signalKey: 'missing_company',
        title: 'Nama Perusahaan & Alamat Tidak Dicantumkan',
        evidence: 'Poster tidak menyebutkan nama PT/CV penerbit lowongan',
        explanation: 'Lowongan tanpa identitas badan hukum resmi rentan berujung pada scam tugas komisi atau spamming.',
        weight: 20
      },
      {
        category: 'CONTRACT',
        signalKey: 'vague_job_description',
        title: 'Rentang Komisi Terlalu Luas & Tanpa Kualifikasi',
        evidence: 'Rp 70.000 - Rp 1.000.000 per hari ... Tanpa minimal umur',
        explanation: 'Penawaran penghasilan tidak realistis tanpa kualifikasi khusus adalah indikator umum perangkap emosi.',
        weight: 15
      }
    ],
    missingInformation: [
      'Nama PT/Badan Hukum penyelenggara',
      'Rincian tugas harian yang harus dikerjakan',
      'Sistem perhitungan komisi dan pajak'
    ],
    verificationQuestions: [
      'Apa nama perusahaan penyedia lowongan ini?',
      'Apa rincian tugas teknis yang akan dikerjakan setiap harinya?'
    ],
    safeReplyText: `Selamat siang Admin. Mohon informasi nama perusahaan dan alamat kantor resminya, serta rincian deskripsi pekerjaan yang akan dilakukan. Terima kasih.`,
    checklist: [
      { id: 'c11', label: 'Tanyakan Nama PT & Alamat Kantor', description: 'Pastikan ada kantor fisik yang terdaftar.', isChecked: false, impactWeight: 20 },
      { id: 'c22', label: 'Pastikan Tidak Ada Permintaan Top-Up Tugas', description: 'Jika diminta isi saldo/deposit marketplace, segera keluar.', isChecked: true, impactWeight: 25 }
    ]
  }
];
