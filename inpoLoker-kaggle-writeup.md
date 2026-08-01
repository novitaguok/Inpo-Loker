# inpoLoker — Verify Before You Trust

## Project Name

**inpoLoker — Verify Before You Trust**

## Team Members

- **Zulfida Rahmi**
- **Novita**

## Problem Statement

Social media has made job opportunities easier to discover, but it has also made job offers harder to verify.

Many job postings shared through X, WhatsApp, Telegram, Threads, and other informal channels do not provide essential information such as:

- the company’s legal identity;
- a written employment contract;
- a clear salary or commission structure;
- an official recruitment channel;
- worker protection and privacy policies;
- the reason for requesting money or identity documents.

Job seekers, especially students, fresh graduates, young workers, and people under financial pressure, may not know which warning signs to look for or what questions they should ask before continuing.

Most existing approaches stop at classifying an offer as suspicious. However, users still need practical guidance on how to verify the offer and evaluate new information from the recruiter.

## Proposed Solution

**inpoLoker** is an AI-powered job-offer safety screening and verification assistant built with Gemma.

Users can paste job-offer text or upload a screenshot of a job poster, social-media post, or recruiter message. The application then:

1. extracts important job information;
2. identifies observable risk signals;
3. links every finding to evidence from the original input;
4. highlights information that is missing;
5. generates verification questions for the recruiter;
6. creates a safe response that the user can send;
7. compares the recruiter’s new response against the original offer;
8. updates the recommendation based on the new evidence.

The core workflow is:

```text
Analyze → Ask → Verify → Recheck → Decide
```

Unlike a one-time scam classifier, inpoLoker supports an **evidence-driven verification journey**.

The application does not claim that a recruiter or company is committing a crime. It provides preliminary safety screening and helps users make a more informed decision before sending money, sharing identity documents, or accepting a job.

## Gemma Integration

Gemma is central to the main user experience.

The project uses the organiser-provided model:

```text
publishers/google/models/gemma-4-26b-a4b-it-maas
```

### 1. Job-offer understanding

Gemma analyzes informal job-offer content such as:

- social-media posts;
- recruiter messages;
- job posters;
- copied text;
- screenshots, when multimodal input is available.

It extracts structured information including:

- job role;
- company name;
- work location;
- salary or compensation;
- contact channel;
- contract availability;
- payment requests;
- identity-document requests;
- urgency;
- secrecy requests;
- missing information.

### 2. Evidence-grounded findings

Every risk signal is connected to evidence from the source.

Example:

```text
Signal:
Unclear company identity

Evidence:
“Company details will be provided after joining.”

Why it matters:
The user cannot independently verify who is offering the job.
```

This improves transparency and helps prevent unsupported conclusions.

### 3. Verification-question generation

Gemma generates targeted questions based on the information missing from each offer.

Examples:

- What is the company’s registered legal name?
- Can you provide a written employment contract?
- Is the compensation fixed salary, commission, or target-based?
- Why is an upfront payment required?
- Is there an official company email or recruitment channel?

### 4. Safe-reply generation

Gemma creates a professional response that users can send to the recruiter.

Example:

> Thank you for the information. Before continuing, please provide the company’s legal name, official address, written contract, and complete payment structure. I will not send money or identity documents before the information is independently verified.

### 5. Recruiter-response comparison

After the user asks the recruiter, the new response can be pasted back into the application.

Gemma compares:

- the original offer;
- the first analysis;
- the recruiter’s new response.

It identifies:

- new risk signals;
- contradictions;
- information that has been clarified;
- unresolved questions;
- evidence supporting each conclusion.

This comparison step is the main differentiator of inpoLoker.

### 6. Structured output handling

Gemma returns structured JSON so the application can reliably display:

- extracted job details;
- risk signals;
- supporting evidence;
- missing information;
- verification questions;
- safe replies;
- recheck results.

A deterministic scoring function is used separately to calculate the risk score. Gemma performs language understanding and contextual explanation, while the scoring logic remains transparent and repeatable.

## Agentic Development Workflow

Antigravity was used as the core agentic pair-programming assistant throughout the entire development lifecycle.

### Antigravity usage

Antigravity assisted the team with:

- querying Google Stitch design files via the Stitch MCP server to extract the official "Vigilant Guardian" design tokens and screen specs;
- scaffolding the React TypeScript web application using Vite;
- refactoring the codebase into Clean Architecture and SOLID principles (Domain Entities, Use Cases, Infrastructure Adapters, and Presentation Hooks);
- implementing structured extraction and API endpoints for Gemma model `publishers/google/models/gemma-4-26b-a4b-it-maas`;
- building the full "Analyze → Ask → Verify → Recheck → Decide" workflow, including the Recruiter Response Comparison engine;
- implementing the "Urgent Safety Mode (<48h Departure)" emergency survival modal and Golden Demo test scenarios;
- integrating native OS file picker capabilities for uploading screenshot evidence with image previews;
- validating production builds using `npm run build` and managing the live Vite dev server.

### Development impact

The agentic workflow dramatically accelerated the development velocity, allowing a complex, production-grade application to be built within a limited hackathon window.

Instead of manually writing boilerplates or setting up integrations from scratch, the team used Antigravity to iteratively:

1. inspect Google Stitch project files via MCP tools;
2. architect domain models, use cases, and interfaces following Clean Architecture;
3. generate responsive UI components matching the design system;
4. implement deterministic risk scoring rules;
5. debug build failures and TypeScript type errors instantly;
6. test and validate golden demo user flows.

This agentic approach allowed the team to deliver a fully functional, well-architected prototype in record time.

### Skills and MCP integrations

The project used the following Skills or MCP integrations:

- **Stitch MCP Server** (`stitch`): Used to connect directly to Google Stitch projects, list available screens (`list_screens`), and fetch design metadata and tokens (`get_screen`) for the "Vigilant Guardian" design system.
- **Modern Web Guidance Skill** (`modern-web-guidance`): Used to look up modern Web API standards, accessible UI patterns, and React TypeScript best practices.

These integrations enabled Antigravity to seamlessly bridge design assets from Google Stitch into clean, executable React TypeScript code.

## Google Cloud Architecture

The project uses the Gemini Enterprise Agent platform to access Gemma. Note: not all of this is implemented yet, as we are still in the development phase.

```text
User
  ↓
inpoLoker Web Application
  ↓
Backend / Secure Agent Adapter
  ↓
Gemini Enterprise Agent Platform
  ↓
Gemma 4
  ↓
Structured JSON Output
  ↓
Deterministic Risk-Scoring Function
  ↓
Evidence-Linked Results and Verification Actions
```

### Component responsibilities

#### Web application

The frontend provides:

- job-offer text input;
- screenshot upload;
- analysis results;
- evidence-linked findings;
- verification questions;
- safe reply;
- recruiter-response recheck.

#### Gemini Enterprise Agent platform

The platform provides temporary event-day access to Gemma and manages the model interaction.

#### Gemma

Gemma performs:

- content understanding;
- structured extraction;
- contextual explanation;
- question generation;
- safe-reply generation;
- new-evidence comparison.

#### Deterministic risk-scoring function

A separate scoring function converts observable signals into a transparent score.

Example:

```text
Upfront payment requested        +25
Company identity missing         +20
Written contract missing         +15
Identity document requested      +15
Urgency detected                 +15
Secrecy requested                +20
```

The final score is limited to 100.

### Additional Google Cloud products

Only include services that were actually implemented.

**If Cloud Run was used:**

> Google Cloud Run was used to deploy the application or backend service.

**If Cloud Storage was used:**

> Google Cloud Storage was used for temporary screenshot storage.

**If neither was used:**

> The main Google Cloud component used in the prototype is the organiser-provided Gemini Enterprise Agent platform. Additional products were not added because they were not necessary for the core prototype.

## Functionality

### Implemented functionality

- Paste job-offer text
- Upload a job-offer screenshot
- Extract structured job information
- Identify observable risk signals
- Show evidence for every finding
- Calculate a transparent risk score
- Identify missing information
- Generate recruiter-verification questions
- Generate a safe recruiter response
- Paste the recruiter’s answer
- Compare old and new evidence
- Display new signals and unresolved information
- Update the safety recommendation

Adjust this list based on what is actually working at submission time.

## Known Limitations

- inpoLoker provides preliminary screening, not a legal determination.
- The application does not confirm that a recruiter or company is fraudulent.
- The application does not currently verify company registration through official government databases.
- It does not verify bank accounts, phone numbers, or social-media profiles in real time.
- Output quality depends on the readability and completeness of the user’s input.
- Screenshots with low resolution or unclear text may produce incomplete extraction.
- The risk score is based on predefined indicators and is not a statistical probability of fraud.
- Generated recommendations should be reviewed by the user.
- Users should avoid uploading unnecessary sensitive information.
- The current prototype focuses primarily on Indonesian-language job offers.
- `[ADD ANY TECHNICAL LIMITATION FROM YOUR TEAMMATE]`

## Project Links

- **Public repository:** `https://github.com/novitaguok/Inpo-Loker.git`
- **Kaggle Notebook:** `N/A`
- **Deployed application:** `https://novitaguok.github.io/Inpo-Loker/`
- **Public YouTube demo:** `[FILL YOUTUBE URL]`
- **Public Medium or Dev.to article:** `[FILL BLOG URL]`

All links should be tested in an incognito or private browser before submission.

## Instructions to Run or Test

### Option 1 — Local development instance

1. Open the running application in your browser:
   `http://localhost:5173/`
2. Select a Golden Demo test scenario or paste a job offer / upload a screenshot.
3. Click **Cek Risiko Sekarang / Analisis Lowongan Kerja dengan Gemma AI**.
4. Review extracted details, evidence-linked risk signals, and missing information.
5. Click **Lanjutkan ke Rencana Verifikasi** to view verification questions and copy the generated safe reply message.
6. Under **Recheck & Bandingkan Balasan Recruiter**, click `[Kaggle Writeup Test Preset]` or paste the recruiter's answer.
7. Click **Bandingkan Balasan Recruiter dengan Gemma AI**.
8. Review updated risk score, newly detected risk signals, and updated safety recommendation.

### Option 2 — Local setup from repository

```bash
git clone https://github.com/novitaguok/Inpo-Loker.git
cd Inpo-Loker
```

Then follow the project’s setup instructions:

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173/
```

### Golden demo input

```text
KERJA SANTAI, HASIL NYATA!

Kerja online dari rumah.
Tugas: pemasaran produk, memperluas jaringan, dan customer chat.
Penghasilan Rp70.000 sampai Rp1.000.000.
Dibayar mingguan.
Cocok untuk pelajar, mahasiswa, dan remaja.
Tanpa minimal umur.
Daftar melalui WhatsApp atau Telegram.
```

### Recruiter-response test input

```text
Nama perusahaan nanti diberi setelah bergabung.
Tidak ada kontrak tertulis.
Penghasilan tergantung target.
Untuk aktivasi akun perlu deposit Rp300 ribu.
Kirim KTP dan selfie hari ini melalui Telegram.
```

Expected behavior:

- the first input produces evidence-linked findings and verification questions;
- the recruiter response introduces additional risk signals;
- the application displays new evidence and an updated recommendation.

## External Resources and Disclosure

### Pre-existing resources

- Initial project concept and planning materials
- Initial user-interface scaffold
- Demo job-offer screenshots
- Prompt and risk-rule drafts

### Tools used during the hackathon

- Gemma through the organiser-provided Gemini Enterprise Agent platform
- Antigravity
- `[FILL ANY ADDITIONAL AI TOOL]`
- `[FILL ANY TEMPLATE, LIBRARY, OR EXTERNAL API]`

### Responsible-use statement

inpoLoker is designed as a decision-support and verification assistant.

It does not label recruiters as criminals, replace authorities, or guarantee that a job is safe. Its purpose is to help users identify missing information, ask better questions, and avoid making rushed decisions before an offer has been verified.
