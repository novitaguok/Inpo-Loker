import React, { useState } from 'react';
import { Cpu, Cloud, Layers, Code, X, Copy, Check } from 'lucide-react';

interface GemmaInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GemmaInspectorModal: React.FC<GemmaInspectorModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'prompt' | 'workflow' | 'gcp'>('prompt');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  if (!isOpen) return null;

  const systemPrompt = `You are a job-offer safety screening assistant powered by Gemma.
Model Resource: publishers/google/models/gemma-4-26b-a4b-it-maas

Analyze the supplied job offer text, recruiter conversation, or contract.
Your role is NOT to make a legal declaration of criminal activity.
Identify observable risk signals and missing information.

Extract structured JSON matching this schema:
{
  "role": string,
  "company_name": string | null,
  "country": string,
  "salary": string,
  "recruiter_channel": string,
  "upfront_payment": boolean,
  "passport_requested": boolean,
  "contract_available": boolean,
  "urgency_detected": boolean,
  "secrecy_requested": boolean,
  "changing_location": boolean,
  "personal_account_payment": boolean
}`;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(systemPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(6px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-lg)',
        maxWidth: '820px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        border: '2px solid var(--color-primary)',
        boxShadow: 'var(--shadow-lg)'
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: 'var(--color-primary)',
          color: '#ffffff',
          padding: '20px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Cpu size={24} />
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>
                GEMMA AI ARCHITECTURE &amp; AGENT WORKFLOW INSPECTOR
              </h2>
              <p className="mono-font" style={{ fontSize: '11px', margin: 0, opacity: 0.9 }}>
                publishers/google/models/gemma-4-26b-a4b-it-maas
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{ backgroundColor: 'transparent', border: 'none', color: '#ffffff', cursor: 'pointer' }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', backgroundColor: 'var(--color-surface-gray)', borderBottom: '1px solid var(--color-border-subtle)', padding: '0 24px' }}>
          <button
            onClick={() => setActiveTab('prompt')}
            style={{
              padding: '12px 18px',
              fontSize: '13px',
              fontWeight: 700,
              border: 'none',
              borderBottom: activeTab === 'prompt' ? '3px solid var(--color-primary)' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeTab === 'prompt' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Code size={16} />
            <span>1. Gemma System Prompt &amp; Schema</span>
          </button>

          <button
            onClick={() => setActiveTab('workflow')}
            style={{
              padding: '12px 18px',
              fontSize: '13px',
              fontWeight: 700,
              border: 'none',
              borderBottom: activeTab === 'workflow' ? '3px solid var(--color-primary)' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeTab === 'workflow' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Layers size={16} />
            <span>2. Agentic Workflow Architecture</span>
          </button>

          <button
            onClick={() => setActiveTab('gcp')}
            style={{
              padding: '12px 18px',
              fontSize: '13px',
              fontWeight: 700,
              border: 'none',
              borderBottom: activeTab === 'gcp' ? '3px solid var(--color-primary)' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeTab === 'gcp' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Cloud size={16} />
            <span>3. Google Cloud Services Mapping</span>
          </button>
        </div>

        {/* Tab Content */}
        <div style={{ padding: '24px' }}>
          {activeTab === 'prompt' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-primary)' }}>
                  Gemma 4 System Instructions (Model: Gemma 4 MaaS 26B)
                </div>

                <button
                  onClick={handleCopyPrompt}
                  style={{
                    padding: '4px 10px',
                    fontSize: '12px',
                    fontWeight: 700,
                    backgroundColor: 'var(--color-primary)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  {copiedPrompt ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedPrompt ? 'Tersalin' : 'Salin Prompt'}</span>
                </button>
              </div>

              <pre className="mono-font" style={{
                fontSize: '12px',
                color: 'var(--color-on-surface)',
                backgroundColor: 'var(--color-surface-gray)',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border-subtle)',
                whiteSpace: 'pre-wrap',
                lineHeight: '1.5',
                maxHeight: '360px',
                overflowY: 'auto'
              }}>
                {systemPrompt}
              </pre>
            </div>
          )}

          {activeTab === 'workflow' && (
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '12px' }}>
                Two-Agent + Deterministic Tool Workflow
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-gray)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
                  <div style={{ fontWeight: 800, fontSize: '13px', color: 'var(--color-primary)', marginBottom: '4px' }}>
                    STEP 1: Agent 1 — Gemma Multimodal Offer Analyzer
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>
                    Membaca pesan/poster/screenshot informal, mengekstrak entitas konkret, dan menyusun JSON terstruktur.
                  </div>
                </div>

                <div style={{ padding: '14px', backgroundColor: 'var(--color-primary-container)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
                  <div style={{ fontWeight: 800, fontSize: '13px', color: 'var(--color-primary)', marginBottom: '4px' }}>
                    STEP 2: Tool — Deterministic Risk Scorer
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>
                    Kalkulasi skor transparan berbasis aturan terbobot (Upfront payment +25, Passport +20, Secrecy +20, Contract +15, Urgency +15).
                  </div>
                </div>

                <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-gray)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
                  <div style={{ fontWeight: 800, fontSize: '13px', color: 'var(--color-primary)', marginBottom: '4px' }}>
                    STEP 3: Agent 2 — Gemma Safety Guide
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>
                    Menerima skor dan bukti, lalu menghasilkan draf balasan aman bahasa Indonesia dan pertanyaan verifikasi.
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'gcp' && (
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '12px' }}>
                Google Cloud Products Architecture
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                <div style={{ padding: '14px', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '4px' }}>
                    Gemma 4 MaaS Model
                  </div>
                  <div className="mono-font" style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)' }}>
                    publishers/google/models/gemma-4-26b-a4b-it-maas
                  </div>
                </div>

                <div style={{ padding: '14px', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '4px' }}>
                    Google Cloud Vertex AI
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)' }}>
                    Model Garden &amp; MaaS Prediction Endpoint
                  </div>
                </div>

                <div style={{ padding: '14px', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '4px' }}>
                    Google Antigravity CLI
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)' }}>
                    Agentic Coding &amp; Project Scaffold Environment
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
