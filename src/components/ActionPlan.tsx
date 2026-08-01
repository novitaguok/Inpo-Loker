import React, { useState } from 'react';
import { CheckSquare, Copy, Check, MessageSquareQuote, RefreshCw, AlertTriangle, ArrowRight, ShieldAlert, Lock, MapPin, DollarSign } from 'lucide-react';
import type { JobOfferEntity } from '../domain/entities/JobOffer';

interface ActionPlanProps {
  report: JobOfferEntity;
  onRecheckRecruiter?: (recruiterText: string) => Promise<void>;
  isRechecking?: boolean;
}

export const ActionPlan: React.FC<ActionPlanProps> = ({
  report,
  onRecheckRecruiter,
  isRechecking
}) => {
  const [checklist, setChecklist] = useState(report.checklist);
  const [isCopied, setIsCopied] = useState(false);
  const [recruiterInputText, setRecruiterInputText] = useState('');

  const toggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, isChecked: !item.isChecked } : item));
  };

  const handleCopySafeReply = () => {
    navigator.clipboard.writeText(report.safeReplyText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handlePresetRecruiterTest = () => {
    setRecruiterInputText(`Nama perusahaan nanti diberi setelah bergabung.
Tidak ada kontrak tertulis.
Penghasilan tergantung target.
Untuk aktivasi akun perlu deposit Rp300 ribu.
Kirim KTP dan selfie hari ini melalui Telegram.`);
  };

  const handleRunRecheck = () => {
    if (!recruiterInputText.trim() || !onRecheckRecruiter) return;
    onRecheckRecruiter(recruiterInputText);
  };

  const checkedCount = checklist.filter(c => c.isChecked).length;
  const recheck = report.recheckResult;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Header Section (Stitch Style) */}
      <div style={{
        borderLeft: '4px solid var(--color-primary)',
        paddingLeft: '20px',
        marginBottom: '32px'
      }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '4px' }}>
          Rencana Tindakan &amp; Keamanan
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--color-on-surface-variant)' }}>
          Langkah-langkah preventif dan verifikasi lanjutan untuk melindungi diri Anda dari potensi penipuan kerja.
        </p>
      </div>

      {/* Recruiter Response Recheck & Comparison Box */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl)',
        border: '2px solid var(--color-primary)',
        padding: '24px',
        marginBottom: '32px',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
            <RefreshCw size={22} />
            <span>Recheck &amp; Bandingkan Balasan Recruiter (Analyze → Ask → Recheck)</span>
          </h2>
          <span className="mono-font" style={{ fontSize: '11px', fontWeight: 800, backgroundColor: 'var(--color-primary-container)', color: 'var(--color-on-primary-container)', padding: '4px 10px', borderRadius: 'var(--radius-full)' }}>
            RECHECK ENGINE
          </span>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', marginBottom: '16px' }}>
          Setelah Anda mengajukan pertanyaan verifikasi, tempelkan jawaban dari recruiter di bawah ini untuk mengevaluasi ulang skor risiko secara dinamis.
        </p>

        {/* Preset Recruiter Test Button */}
        <div style={{ marginBottom: '12px' }}>
          <button
            onClick={handlePresetRecruiterTest}
            className="button-interactive"
            style={{
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 700,
              backgroundColor: 'var(--color-warning-bg)',
              color: 'var(--color-warning-amber)',
              border: '1px solid var(--color-warning-border)',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <AlertTriangle size={14} />
            <span>[Kaggle Writeup Test Preset] Balasan Recruiter: "Aktivasi Rp 300rb &amp; KTP Selfie"</span>
          </button>
        </div>

        {/* Textarea for Recruiter Answer */}
        <textarea
          rows={3}
          value={recruiterInputText}
          onChange={(e) => setRecruiterInputText(e.target.value)}
          placeholder="Tempelkan jawaban chat dari recruiter di sini..."
          style={{
            width: '100%',
            padding: '12px 16px',
            fontSize: '13px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border-subtle)',
            fontFamily: 'var(--font-sans)',
            resize: 'vertical',
            outline: 'none',
            lineHeight: '1.5',
            marginBottom: '16px'
          }}
        />

        <button
          onClick={handleRunRecheck}
          disabled={!recruiterInputText.trim() || isRechecking}
          className="button-interactive"
          style={{
            padding: '12px 24px',
            backgroundColor: !recruiterInputText.trim() || isRechecking ? 'var(--color-outline-variant)' : 'var(--color-primary)',
            color: '#ffffff',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: '14px',
            fontWeight: 800,
            cursor: !recruiterInputText.trim() || isRechecking ? 'not-allowed' : 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span>{isRechecking ? 'Membandingkan...' : 'Bandingkan Balasan Recruiter dengan Gemma AI'}</span>
          <ArrowRight size={16} />
        </button>

        {/* Comparison Result Display */}
        {recheck && (
          <div style={{
            marginTop: '20px',
            padding: '20px',
            backgroundColor: 'var(--color-critical-bg)',
            border: '2px solid var(--color-critical-risk)',
            borderRadius: 'var(--radius-lg)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-critical-risk)', fontWeight: 800, fontSize: '15px' }}>
                <ShieldAlert size={22} />
                <span>HASIL EVALUASI ULANG RECHECK</span>
              </div>
              <div className="mono-font" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-critical-risk)' }}>
                ESKALASI SKOR: +{recheck.scoreDelta} Pts $\rightarrow$ {recheck.updatedScore}/100 ({recheck.updatedRiskLevel})
              </div>
            </div>

            <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-critical-risk)', marginBottom: '12px' }}>
              {recheck.updatedRecommendation}
            </div>

            <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '8px' }}>
              SINYAL BAHAYA BARU DARI JAWABAN RECRUITER:
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recheck.newSignals.map((sig, idx) => (
                <div key={idx} style={{ backgroundColor: '#ffffff', padding: '10px 14px', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--color-critical-risk)' }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-critical-risk)' }}>
                    [{sig.category}] {sig.title} (+{sig.weight} Pts)
                  </div>
                  <div className="mono-font" style={{ fontSize: '12px', color: 'var(--color-on-surface)', marginTop: '2px' }}>
                    "{sig.evidence}"
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2-Column Stitch Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'start' }}>
        
        {/* Left Column (8 cols equivalent): Verification Checklist & Safe Reply Generator */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', flex: '1 1 500px' }}>
          
          {/* Section 1: Langkah Verifikasi Selanjutnya */}
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckSquare size={22} color="var(--color-primary)" />
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-primary)', margin: 0 }}>
                  Langkah Verifikasi Selanjutnya
                </h2>
              </div>
              <span className="mono-font" style={{ fontSize: '12px', fontWeight: 800, backgroundColor: 'var(--color-primary-container)', color: 'var(--color-on-primary-container)', padding: '4px 10px', borderRadius: 'var(--radius-full)' }}>
                {checkedCount} / {checklist.length} Selesai
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {checklist.map((item) => (
                <label
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className="checklist-item bento-card"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    padding: '16px 20px',
                    backgroundColor: item.isChecked ? 'var(--color-safe-bg)' : '#ffffff',
                    border: `1px solid ${item.isChecked ? 'var(--color-safe-border)' : 'var(--color-border-subtle)'}`,
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={item.isChecked}
                    onChange={() => {}}
                    style={{ marginTop: '4px', cursor: 'pointer', width: '18px', height: '18px' }}
                  />
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: '2px' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)' }}>
                      {item.description}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Section 2: Safe Reply Generator (Stitch Theme Card) */}
          <section style={{
            backgroundColor: 'var(--color-surface-container)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-xl)',
            padding: '28px',
            position: 'relative'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MessageSquareQuote size={22} color="var(--color-safe-success)" />
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-primary)', margin: 0 }}>
                  Safe Reply Generator
                </h2>
              </div>
              <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: 'rgba(56, 142, 60, 0.15)', color: 'var(--color-safe-success)', padding: '4px 12px', borderRadius: 'var(--radius-full)', textTransform: 'uppercase' }}>
                SARAN GEMMA AI
              </span>
            </div>

            <div className="mono-font" style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '20px',
              fontSize: '13px',
              color: 'var(--color-on-surface)',
              lineHeight: '1.6',
              marginBottom: '20px',
              whiteSpace: 'pre-wrap'
            }}>
              "{report.safeReplyText}"
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={handleCopySafeReply}
                className="button-interactive"
                style={{
                  padding: '12px 24px',
                  backgroundColor: 'var(--color-primary)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '14px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {isCopied ? <Check size={16} /> : <Copy size={16} />}
                <span>{isCopied ? 'Tersalin ke Clipboard!' : 'Salin Draf Balasan'}</span>
              </button>
            </div>
          </section>

        </div>

        {/* Right Column (4 cols equivalent): Emergency Mode Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Emergency Mode Card (Exact Stitch Styling) */}
          <div style={{
            backgroundColor: 'var(--color-critical-bg)',
            border: '2px solid var(--color-critical-risk)',
            borderRadius: 'var(--radius-xl)',
            padding: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: 'var(--color-critical-risk)' }}>
              <ShieldAlert size={24} />
              <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>
                Emergency Mode
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', padding: '14px', borderRadius: 'var(--radius-md)', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <DollarSign size={20} color="var(--color-critical-risk)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-critical-risk)' }}>Jangan Membayar</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', marginTop: '2px' }}>Perusahaan resmi TIDAK PERNAH meminta biaya seleksi/deposit.</div>
                </div>
              </div>

              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', padding: '14px', borderRadius: 'var(--radius-md)', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Lock size={20} color="var(--color-critical-risk)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-critical-risk)' }}>Tahan Identitas</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', marginTop: '2px' }}>Jangan berikan KTP/Paspor sebelum kontrak kerja resmi ditandatangani.</div>
                </div>
              </div>

              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', padding: '14px', borderRadius: 'var(--radius-md)', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <MapPin size={20} color="var(--color-critical-risk)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-critical-risk)' }}>Bagi Lokasi</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', marginTop: '2px' }}>Selalu beritahu orang terdekat ke mana Anda pergi wawancara.</div>
                </div>
              </div>
            </div>

            {/* Emergency Hotline Button */}
            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--color-critical-border)' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-critical-risk)', marginBottom: '8px' }}>
                KONTAK DARURAT RESMI:
              </div>
              <a
                href="tel:112"
                style={{
                  display: 'block',
                  width: '100%',
                  backgroundColor: 'var(--color-critical-risk)',
                  color: '#ffffff',
                  textAlign: 'center',
                  padding: '14px',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 800,
                  fontSize: '16px',
                  textDecoration: 'none',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                112 (Panggilan Darurat Polisi)
              </a>
            </div>
          </div>

          {/* Data Integrity Card */}
          <div style={{
            backgroundColor: 'var(--color-primary-container)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px',
            color: 'var(--color-on-primary-container)'
          }}>
            <div className="mono-font" style={{ fontSize: '11px', fontWeight: 800, opacity: 0.8, marginBottom: '4px' }}>
              DATA INTEGRITY
            </div>
            <div style={{ fontSize: '12px', lineHeight: '1.5' }}>
              Semua langkah di atas disusun berdasarkan protokol keamanan perlindungan pekerja migran (BP2MI) &amp; pola penipuan kerja online.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
