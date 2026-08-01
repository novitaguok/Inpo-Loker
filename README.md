# inpoLoker — AI Job-Offer Safety Triage Powered by Gemma

> **Tagline:** Cek dulu sebelum berangkat.  
> **Deployed Live App:** [https://novitaguok.github.io/Inpo-Loker/](https://novitaguok.github.io/Inpo-Loker/)  
> **Repository:** [https://github.com/novitaguok/Inpo-Loker](https://github.com/novitaguok/Inpo-Loker)  
> **Model Target:** `publishers/google/models/gemma-4-26b-a4b-it-maas` (Google Cloud Vertex AI MaaS)  
> **Built with:** Google Antigravity CLI (AGY) Agentic Developer Tools

---

## 📌 Problem & Impact (20 Points)

Job seekers in Southeast Asia and Indonesia face increasing threats of **online job scams and human trafficking** (as highlighted by IOM Indonesia & UNODC). Victims are lured by fake overseas job offers (e.g. Customer Service in Thailand/Cambodia offering IDR 25M/month with no experience required) and coerced into scam centres.

**inpoLoker** acts as a **digital bodyguard** — an AI-powered job-offer risk checker that helps job seekers pause, verify, and make safer decisions before paying deposits, handing over passports, or traveling.

---

## 🤖 Gemma Model & Agentic Integration (20 Points)

* **Target Model**: `publishers/google/models/gemma-4-26b-a4b-it-maas`
* **Agentic Workflow Architecture**:
  1. **Agent 1 — Gemma Offer Analyzer**: Multimodal understanding that extracts structured entities (`role`, `company_name`, `salary`, `upfront_payment`, `passport_requested`, `urgency_detected`, `secrecy_requested`).
  2. **Tool — Deterministic Risk Scorer**: Transparent weighted rule engine (`+25` deposit, `+20` passport, `+20` secrecy, `+15` contract, `+15` urgency).
  3. **Agent 2 — Gemma Safety Guide**: Generates verification questions and pre-drafted Indonesian safe reply text.

---

## ☁️ Google Cloud & Antigravity Utilisation (30 Points)

* **Google Cloud Vertex AI MaaS**: Hosted endpoint `https://us-central1-aiplatform.googleapis.com/v1/publishers/google/models/gemma-4-26b-a4b-it-maas:predict`
* **Antigravity CLI (AGY)**: Full agentic software development lifecycle (scaffolding, domain modeling, SOLID refactoring, component generation, and verification).

---

## 🚀 Quick Start & Testing Instructions (10 Points)

### Prerequisites
* Node.js v18+
* npm

### Installation & Running Locally
```bash
# Clone repository and navigate to project folder
cd info-loker

# Install dependencies
npm install

# Start local development server
npm run dev

# Run production build validation
npm run build
```

The application will be accessible at: `http://localhost:5173/`

### Test Scenarios (Golden Demo)
1. **Persona Rina (Critical Scam)**: Click **`[Golden Demo] Persona Rina: CS Thailand Rp 25jt`** preset on the home page.
2. **Urgent Safety Mode**: Click the prominent **`"Saya Berangkat < 48 Jam Lagi!"`** button in the header bar.
3. **Gemma Architecture Inspector**: Click **`GEMMA ARCHITECTURE INSPECTOR`** in the header to view live system prompts, JSON schemas, and GCP integration mappings.
4. **Evidence Export**: On the Analysis tab, click **`Ekspor Evidence Pack (.txt)`** to download the generated evidence report.
