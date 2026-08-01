# Google DeepDive

#### Idea

![image.png](Google%20DeepDive/image.png)

Menurutku **KerjaAman lebih memorable daripada DeployGuard**, asal diposisikan sebagai **AI risk-screening assistant**, bukan “AI yang memutuskan lowongan ini trafficking atau bukan.”

Kasusnya juga nyata: IOM Indonesia menjelaskan bahwa korban sering direkrut lewat tawaran kerja palsu, lalu dipaksa bekerja di operasi penipuan daring dalam kondisi keras. UNODC juga menyoroti penggunaan iklan kerja online dan media sosial untuk menjebak korban ke scam centres. ([IOM Indonesia](https://indonesia.iom.int/news/iom-indonesia-supports-repatriation-online-scam-trafficking-victims?utm_source=chatgpt.com))

# Konsep final

## **KerjaAman**

**AI job-offer risk checker that helps people verify suspicious overseas jobs before they accept, pay, or travel.**

Tagline:

> **Cek dulu sebelum berangkat.**
> 

Aplikasi ini membaca:

- screenshot chat recruiter;
- poster lowongan;
- kontrak kerja;
- email penawaran;
- deskripsi pekerjaan;
- permintaan pembayaran;
- itinerary atau lokasi penempatan.

Lalu Gemma membantu menjawab:

- Apa saja red flag-nya?
- Informasi apa yang belum jelas?
- Apa yang perlu diverifikasi?
- Pertanyaan apa yang harus diajukan ke recruiter?
- Langkah aman apa yang harus dilakukan selanjutnya?

Gemma cocok untuk demo semacam ini karena varian terbarunya mendukung pemahaman teks dan gambar, termasuk OCR dokumen dan screenshot. ([Google AI for Developers](https://ai.google.dev/gemma/docs/core/model_card_4?utm_source=chatgpt.com))

# Jangan membuat “scam score” biasa

Versi generik:

```
Scam probability: 87%
```

Versi KerjaAman:

```
RISIKO SANGAT TINGGI

Mengapa:
• Nama perusahaan tidak konsisten
• Gaji jauh di atas standar tanpa kualifikasi jelas
• Diminta membayar tiket dan visa ke rekening pribadi
• Recruiter meminta paspor asli ditahan
• Lokasi kerja berubah setelah interview
• Tidak ada kontrak sebelum keberangkatan

Jangan bayar atau berangkat dahulu.
```

Nilai utamanya bukan angka, tetapi **membantu user mengambil keputusan aman**.

# Target pengguna

Jangan terlalu luas. Pilih persona yang emosional dan jelas:

> Pencari kerja muda Indonesia yang menerima tawaran kerja luar negeri melalui WhatsApp, Telegram, Facebook, atau Instagram.
> 

Contoh persona:

**Rina, 22 tahun**

- baru lulus;
- ingin membantu ekonomi keluarga;
- ditawari kerja customer service di luar negeri;
- gaji Rp20 juta;
- tidak perlu pengalaman;
- proses hanya lewat Telegram;
- diminta mengirim foto paspor dan membayar tiket.

Persona ini membuat pitch terasa manusiawi.

# User flow

## 1. Upload tawaran kerja

User mengunggah screenshot atau menempel teks.

```
Dicari customer service untuk perusahaan internasional.

Lokasi: Thailand
Gaji: Rp20–30 juta per bulan
Tidak perlu pengalaman
Tiket dan visa dibantu

Kirim paspor sekarang.
Biaya proses Rp3.500.000.
Berangkat minggu depan.
```

## 2. Gemma mengekstrak informasi

```
Job title: Customer Service
Country: Thailand
Salary: Rp20–30 million
Recruiter: Unverified
Upfront payment: Rp3.5 million
Passport requested: Yes
Contract provided: No
Departure urgency: One week
```

## 3. Risk engine menganalisis

Tampilkan lima kategori:

- identity risk;
- payment risk;
- contract risk;
- travel risk;
- exploitation risk.

Contoh:

```
Overall risk: Critical
Score: 91/100
```

## 4. Jelaskan red flags

```
Upfront payment requested
Recruiter asks for money before a verified contract exists.

Passport requested too early
The recruiter requests sensitive identity documents before company verification.

Unrealistic urgency
The applicant is pressured to leave within one week.

Missing employment details
No office address, legal company name, work permit, or signed contract is provided.
```

## 5. Buat verification plan

```
Before continuing:

1. Ask for the company’s registered legal name.
2. Request a signed employment contract.
3. Verify the work location independently.
4. Confirm who will hold your passport.
5. Do not transfer money to a personal account.
6. Discuss the offer with a trusted person.
```

## 6. Generate safe reply

Tombol:

```
Generate Verification Message
```

Hasil:

```
Terima kasih atas informasinya. Sebelum melanjutkan, mohon kirimkan nama legal
perusahaan, alamat kantor, kontrak kerja, rincian visa kerja, serta identitas
resmi pihak perekrut. Saya tidak dapat melakukan pembayaran atau menyerahkan
dokumen tambahan sebelum informasi tersebut diverifikasi.
```

## 7. Buat evidence pack

Aplikasi mengekspor:

- screenshot;
- nama recruiter;
- nomor telepon;
- rekening pembayaran;
- lokasi;
- red flags;
- kronologi komunikasi.

Ini membuatnya terasa seperti produk, bukan chatbot.

# MVP untuk satu hari

Fokus hanya pada satu alur:

```
Upload screenshot atau paste teks
        ↓
Extract job details
        ↓
Detect red flags
        ↓
Show risk categories
        ↓
Generate verification checklist
        ↓
Generate safe reply
```

Cukup enam komponen UI:

1. input;
2. extracted information;
3. risk badge;
4. red-flag cards;
5. verification checklist;
6. safe-reply generator.

Jangan mengerjakan dulu:

- login;
- database pengguna;
- pemeriksaan perusahaan real-time;
- integrasi pemerintah;
- scraping media sosial;
- pengiriman laporan otomatis;
- aplikasi mobile native.

# Arsitektur teknis

```
Frontend
   ↓
Image/text input
   ↓
Gemma multimodal analysis
   ↓
Structured JSON
   ↓
Rule-based risk scoring
   ↓
User action plan
```

Versi lebih detail:

```
Next.js / React
      ↓
Backend API
      ↓
Gemma
      ↓
Entity extraction
      ↓
Deterministic red-flag rules
      ↓
Risk dashboard
```

Pembagian peran:

## Gemma

- membaca screenshot;
- mengekstrak informasi;
- memahami bahasa informal;
- menjelaskan red flag;
- menghasilkan pertanyaan verifikasi;
- membuat safe reply.

## Rule engine

Memberi poin berdasarkan indikator konkret:

```
+25 upfront payment
+20 passport retention
+15 no formal contract
+15 unrealistic salary
+10 urgent departure
+10 personal bank account
+10 changing work location
```

Batasi skor maksimum 100.

Ini membuat jawaban terhadap juri lebih kuat:

> We do not let AI arbitrarily decide whether a job is trafficking. Gemma extracts and explains evidence, while transparent rules calculate the risk level.
> 

# Format JSON Gemma

```json
{
  "job_details": {
    "role": "Customer Service",
    "country": "Thailand",
    "salary": "IDR 20–30 million",
    "company_name": null,
    "contract_available": false,
    "payment_requested": true,
    "passport_requested": true
  },
  "detected_signals": [
    {
      "signal": "upfront_payment",
      "evidence": "Applicant must pay IDR 3.5 million",
      "explanation": "Payment is requested before company verification."
    },
    {
      "signal": "urgent_departure",
      "evidence": "Departure is scheduled next week",
      "explanation": "The applicant is pressured to decide quickly."
    }
  ],
  "missing_information": [
    "Registered company name",
    "Work permit details",
    "Signed employment contract",
    "Verified office address"
  ],
  "verification_questions": [
    "What is the company’s registered legal name?",
    "Can you provide a signed employment contract?",
    "Who will hold the employee’s passport?"
  ]
}
```

# Prompt awal

```
You are a job-offer safety screening assistant.

Analyze the supplied job offer, recruiter conversation, or contract.

Your role is not to declare that a person or organization is criminal.
Identify observable risk signals and missing information.

Extract:
1. Job role
2. Company name
3. Recruiter identity
4. Salary
5. Work location
6. Payment requests
7. Passport or identity document requests
8. Contract details
9. Travel arrangements
10. Pressure or urgency

For each risk signal:
- quote or paraphrase the supporting evidence;
- explain why it deserves verification;
- provide a safe next action.

Return valid JSON only.
```

# Golden demo

Gunakan satu screenshot buatan sendiri. Jangan memakai data korban asli.

Isi chat demo:

```
Recruiter:
Kami lihat profil kamu cocok untuk posisi customer service.

Applicant:
Perusahaannya apa ya?

Recruiter:
Nanti dijelaskan setelah sampai. Lokasi awal Thailand, bisa dipindah.

Gaji 25 juta, tidak perlu pengalaman.

Kirim foto paspor malam ini. Besok transfer biaya tiket dan visa 4 juta
ke rekening pribadi saya. Keberangkatan hari Senin.

Jangan cerita ke keluarga dulu karena slot terbatas.
```

KerjaAman mendeteksi:

```
CRITICAL RISK

• Company identity withheld
• Work location may change
• Personal bank-account payment
• Passport requested
• Extreme urgency
• Encouragement to hide the offer from family
• No written contract
```

Bagian paling kuat:

```
Why “don’t tell your family” matters:

Isolation reduces the chance that another person will question the offer.
Treat this as a serious warning and involve a trusted person before continuing.
```

# Tampilan hasil

```
KERJAAMAN

Risk level: CRITICAL
7 warning signals found
```

Lalu kartu:

```
IDENTITY RISK
Company name is not provided.

PAYMENT RISK
Payment is requested through a personal account.

TRAVEL RISK
The exact workplace is uncertain.

DOCUMENT RISK
Passport is requested before verification.

ISOLATION SIGNAL
The applicant is told not to inform family members.
```

Tombol utama:

```
Build Verification Plan
Generate Safe Reply
Ask Someone I Trust
Export Evidence
```

# Hal yang harus dihindari

Jangan mengatakan:

> “This recruiter is a trafficker.”
> 

Katakan:

> “This offer contains multiple high-risk indicators that require independent verification.”
> 

Jangan membuat tool seolah-olah bisa menjamin keselamatan.

Tambahkan disclaimer:

```
KerjaAman provides preliminary risk screening, not a legal determination.
Verify through official authorities and trusted channels before paying,
sharing documents, or travelling.
```

Jangan menghubungi recruiter atau menuduh pihak tertentu secara otomatis.

# Pitch 60 detik

> A high-paying job abroad can look like an opportunity of a lifetime. But for some job seekers, it becomes the first step into exploitation.
> 
> 
> Fake recruiters often use informal chats, urgent departures, hidden company identities, upfront payments, and requests for passports. The warning signs are scattered, and people under financial pressure may not recognize them.
> 
> KerjaAman is an AI job-offer risk screening assistant powered by Gemma. Users upload a screenshot, contract, or recruiter conversation. KerjaAman extracts the job details, identifies observable risk signals, explains why they matter, and creates a verification plan before the user pays, shares documents, or travels.
> 
> We combine Gemma’s multimodal understanding with transparent risk rules. KerjaAman does not accuse anyone of a crime. It helps people pause, verify, and make a safer decision.
> 

# Kenapa juri bisa tertarik

- Masalahnya langsung dimengerti.
- Memiliki dampak manusia yang tinggi.
- Demo screenshot menghasilkan transformasi visual.
- Gemma punya fungsi multimodal yang jelas.
- Ada deterministic rules, jadi bukan wrapper.
- Bisa digunakan dalam bahasa Indonesia informal.
- Bisa dikembangkan menjadi on-device tool untuk menjaga privasi; Google menyediakan jalur deployment Gemma ke perangkat mobile. ([Google AI for Developers](https://ai.google.dev/gemma/docs/core/model_card_3?utm_source=chatgpt.com))
- Ceritanya sangat relevan dengan kawasan Asia Tenggara dan pencari kerja Indonesia. ([IOM Indonesia](https://indonesia.iom.int/id/news/iom-indonesia-mendukung-pemulangan-korban-perdagangan-orang-di-sektor-online-scam?utm_source=chatgpt.com))

# Pembagian tim

**Kamu**

- product flow;
- golden demo;
- risk framework;
- prompt;
- pitch.

**Partner frontend**

- upload;
- risk cards;
- checklist;
- result page.

**Partner backend/AI**

- Gemma integration;
- JSON schema;
- image/text handling;
- rule engine.

**Partner tambahan**

- UI polish;
- evidence export;
- presentation dan testing.

# Strategi kemenangan

Nama `KerjaAman` bagus untuk audiens Indonesia, tetapi tambahkan subjudul Inggris:

> **KerjaAman — AI Safety Check for Overseas Job Offers**
> 

Presentasikan tiga lapisan:

```
UNDERSTAND
Gemma reads informal chats and job documents.

ASSESS
Transparent rules identify concrete risk indicators.

ACT
Users receive verification questions and safe next steps.
```

Satu hal yang membuatnya benar-benar menonjol: tambahkan tombol besar:

> **“Saya berangkat kurang dari 48 jam lagi.”**
> 

Saat ditekan, aplikasi masuk ke **Urgent Safety Mode** dan hanya menampilkan tindakan paling penting:

```
Do not send money.
Do not hand over your passport.
Share your location and offer with a trusted person.
Verify the company independently.
```

Itulah momen demo yang akan diingat juri.

# **KerjaAman Lite**

### AI Job-Offer Safety Triage powered by Gemma

Bukan aplikasi yang menyatakan lowongan “penipuan” atau “trafficking”. Aplikasi ini membaca poster, screenshot, atau teks lowongan lalu menunjukkan **indikator risiko, bukti pendukung, informasi yang hilang, dan tindakan verifikasi**.

Ini cocok dengan rubrik karena Gemma benar-benar menjadi pusat pengalaman pengguna, masalahnya relevan, demonya mudah dipahami, dan masih realistis dibuat dua orang dalam tiga jam.

---

## Core user flow

Batasi menjadi satu alur saja:

```
Upload screenshot / paste job offer
            ↓
Gemma membaca dan mengekstrak informasi
            ↓
Risk-scoring function menghitung skor transparan
            ↓
Gemma menjelaskan red flags
            ↓
Generate verification checklist + safe reply
```

Output akhirnya cukup:

- Job details
- Risk level
- Detected signals
- Evidence dari input
- Missing information
- Verification checklist
- Safe reply

Jangan membuat login, histori, integrasi X, pencarian perusahaan real-time, atau evidence export sebelum alur utama selesai.

---

# Peran Gemma

Agar mendapat nilai tinggi di **Gemma Integration**, Gemma jangan hanya membuat ringkasan.

## 1. Multimodal understanding

Gemma membaca:

- screenshot postingan X;
- poster lowongan;
- teks WhatsApp;
- caption media sosial.

Contohnya Gemma mengekstrak:

```json
{
  "role": "Customer Service",
  "company_name": null,
  "salary": "Rp25 juta",
  "contact_channel": "Telegram",
  "upfront_payment": true,
  "contract_available": false,
  "urgency_detected": true
}
```

## 2. Evidence-grounded analysis

Setiap indikator harus mempunyai bukti:

```json
{
  "signal": "upfront_payment",
  "evidence": "Transfer biaya administrasi Rp4 juta",
  "reason": "Pembayaran diminta sebelum perusahaan dan kontrak diverifikasi."
}
```

Ini memperkuat kualitas output dan mengurangi kesan AI mengarang.

## 3. Action generation

Gemma menghasilkan:

- pertanyaan untuk recruiter;
- verification plan;
- safe reply;
- ringkasan bahasa sederhana.

Contoh:

```
Sebelum melanjutkan, mohon berikan nama legal perusahaan,
alamat kantor, kontrak kerja, dan rincian sistem pembayaran.
Saya tidak akan mengirim uang atau dokumen sebelum informasi diverifikasi.
```

---

# Agentic workflow

Agar tidak terlihat sebagai wrapper sederhana, gunakan dua langkah agent:

## Agent 1 — Offer Analyzer

Tugas:

- membaca input;
- mengekstrak fakta;
- menemukan indikator;
- mengutip bukti;
- mengeluarkan JSON.

## Tool/function — Risk Scorer

Kode biasa menghitung skor:

```python
def calculate_risk(data):
    score = 0

    if data["upfront_payment"]:
        score += 25
    if not data["company_name"]:
        score += 20
    if not data["contract_available"]:
        score += 15
    if data["passport_requested"]:
        score += 15
    if data["urgency_detected"]:
        score += 15
    if data["secrecy_requested"]:
        score += 20

    return min(score, 100)
```

## Agent 2 — Safety Guide

Menerima hasil ekstraksi dan skor, lalu membuat:

- penjelasan;
- verification checklist;
- safe reply.

Kalimat pitch teknisnya:

> Gemma handles multimodal understanding and contextual guidance, while a deterministic risk-scoring tool keeps the assessment transparent and repeatable.
> 

Jika platform hanya memungkinkan satu agent, jalankan flow yang sama dalam satu agent dengan fungsi scoring terpisah.

---

# Arsitektur yang cukup

Jangan memasukkan banyak produk Google Cloud hanya untuk mengejar poin.

```
Frontend generated with Antigravity
        ↓
Backend API
        ↓
Gemini Enterprise Agent
        ↓
Gemma 4
        ↓
Risk scoring function
        ↓
Structured JSON response
```

Google Cloud yang masuk akal:

- **Gemini Enterprise Agent** untuk akses Gemma;
- **Cloud Run** hanya jika kalian sempat deploy aplikasi;
- **Cloud Storage** hanya jika benar-benar menyimpan screenshot sementara.

Kalau tidak sempat Cloud Run, jangan berbohong. Jelaskan aplikasi berjalan lokal dan Agent platform menjadi komponen cloud utama.

---

# MVP dua layar

## Layar 1

```
KerjaAman

[ Upload Screenshot ]
[ Paste Job Offer Text ]

[ Analyze Offer ]
```

## Layar 2

```
RISK LEVEL: HIGH
Score: 80/100

Detected signals:
• Company identity missing
• Payment scheme unclear
• Personal Telegram contact
• No written contract

Missing information:
• Legal company name
• Registered address
• Employment status
• Payment calculation

Recommended actions:
✓ Request a written contract
✓ Verify the legal company identity
✓ Do not send money or personal documents
✓ Discuss the offer with someone you trust

[ Generate Safe Reply ]
```

---

# Gunakan contoh poster yang kamu temukan

Untuk demo utama, pakai poster **“Kerja Santai Hasil Nyata”** karena visual dan mudah dipahami.

Gemma seharusnya mendeteksi:

- nama perusahaan tidak tersedia;
- jenis hubungan kerja tidak dijelaskan;
- pendapatan Rp70 ribu–Rp1 juta terlalu luas;
- tugas masih ambigu;
- pendaftaran melalui kontak pribadi;
- tidak ada kontrak;
- menargetkan “remaja” dan menulis “tanpa minimal umur”;
- tidak ada penjelasan apakah pembayaran berbasis target atau komisi.

Hasilnya jangan:

> “Ini penipuan.”
> 

Gunakan:

> “Tawaran ini mengandung beberapa indikator yang memerlukan verifikasi tambahan sebelum pengguna memberikan data pribadi atau mulai bekerja.”
> 

Post X tentang host dating app dapat dipakai sebagai **test case kedua** untuk menunjukkan produk memahami format sosial media dan risiko privasi/keamanan kerja.

---

# Pembagian dua orang

## Kamu

- product flow;
- prompt;
- JSON schema;
- risk rules;
- contoh data;
- testing;
- pitch;
- Kaggle write-up dan blog draft.

## Partner

- frontend;
- backend;
- integrasi Agent platform;
- deployment;
- recording demo.

Kalian harus mengerjakan submission secara paralel. Jangan menunggu aplikasi selesai baru menulis semuanya.

---

# Rencana tiga jam

## 0:00–0:20

- sepakati scope;
- buat repo public;
- buat README;
- pastikan satu request ke Gemma berhasil;
- tentukan output JSON.

## 0:20–1:10

- text input;
- Gemma extraction;
- validasi JSON;
- risk scoring.

## 1:10–1:50

- result UI;
- red-flag cards;
- verification plan;
- safe reply.

## 1:50–2:10

- screenshot input jika memungkinkan;
- kalau gagal, tetap gunakan paste text sebagai flow utama.

## 2:10–2:30

- deploy atau jalankan stabil;
- test golden demo;
- record video segera.

## Submission 30 menit

- YouTube;
- Kaggle write-up;
- Medium/Dev.to;
- Labtracer;
- cek semua link melalui incognito.

**Rekam video sebelum polishing terakhir.** Demo sederhana yang sudah direkam jauh lebih aman daripada aplikasi bagus tetapi belum punya video ketika waktu habis.

---

# One-slide pitch

Gunakan empat bagian:

### Problem

Social-media job offers often hide critical information, and job seekers may not know what to verify.

### Solution

KerjaAman analyzes job posters and recruiter messages, highlights observable risk signals, and creates safe verification steps.

### How Gemma works

```
Understand → Extract evidence → Explain risks → Recommend actions
```

### Architecture

```
Web App → Gemini Enterprise Agent → Gemma → Risk Tool → Safety Result
```

Tambahkan satu screenshot aplikasi besar di sisi kanan.

---

# Pitch singkat

> Social media makes it easy to discover job opportunities, but it also makes it difficult to distinguish a legitimate offer from one that hides important risks.
> 
> 
> KerjaAman is an AI job-offer safety assistant powered by Gemma. Users upload a job poster or paste its text. Gemma extracts the job details, identifies observable warning signals, and connects every finding to evidence from the offer.
> 
> A transparent scoring function evaluates the risk, and Gemma then generates verification questions and a safe reply before the user sends money, personal documents, or agrees to work.
> 
> KerjaAman does not accuse recruiters of crimes. It helps job seekers pause, verify, and make better-informed decisions.
> 

**Keputusan final:** bangun **KerjaAman Lite**, mulai dengan input teks, tambahkan screenshot hanya setelah flow utama bekerja. Ini paling seimbang untuk nilai innovation, impact, Gemma integration, functionality, dan waktu tiga jam.