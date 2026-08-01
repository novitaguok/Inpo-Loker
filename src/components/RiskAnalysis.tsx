import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, AlertTriangle, ArrowRight, Download, AlertCircle } from 'lucide-react';
import type { JobOfferEntity } from '../domain/entities/JobOffer';

interface RiskAnalysisProps {
  report: JobOfferEntity;
  onGoToActionPlan: () => void;
  onExportEvidence: () => void;
}

export const RiskAnalysis: React.FC<RiskAnalysisProps> = ({
  report,
  onGoToActionPlan,
  onExportEvidence
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const isCritical = report.riskLevel === 'CRITICAL' || report.riskLevel === 'HIGH';

  const filteredSignals = selectedCategory === 'ALL'
    ? report.signals
    : report.signals.filter(s => s.category === selectedCategory);

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Top High-Impact Risk Summary Box */}
      <div style={{
        backgroundColor: isCritical ? 'var(--color-critical-bg)' : 'var(--color-safe-bg)',
        border: `2px solid ${isCritical ? 'var(--color-critical-risk)' : 'var(--color-safe-success)'}`,
        borderRadius: 'var(--radius-xl)',
        padding: '32px',
        marginBottom: '32px',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
          <div style={{ flex: '1 1 500px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              {isCritical ? (
                <ShieldAlert size={32} color="var(--color-critical-risk)" />
              ) : (
                <ShieldCheck size={32} color="var(--color-safe-success)" />
              )}
              <span style={{
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: isCritical ? 'var(--color-critical-risk)' : 'var(--color-safe-success)'
              }}>
                HASIL EVALUASI GEMMA AI RISK SCREENING
              </span>
            </div>

            <h1 style={{
              fontSize: '26px',
              fontWeight: 800,
              color: isCritical ? 'var(--color-critical-risk)' : 'var(--color-safe-success)',
              marginBottom: '10px',
              letterSpacing: '-0.02em'
            }}>
              {report.verdictMessage}
            </h1>

            <p style={{ fontSize: '15px', color: 'var(--color-on-surface)', lineHeight: '1.6', marginBottom: '20px' }}>
              Berdasarkan ekstraksi bukti teks oleh Gemma dan fungsi kalkulasi skor risiko transparan, tawaran pekerjaan ini menemukan {report.signals.length} indikator bahaya yang wajib diverifikasi sebelum Anda mengambil keputusan.
            </p>

            {/* Export Evidence Pack Button */}
            <button
              onClick={onExportEvidence}
              className="button-interactive"
              style={{
                backgroundColor: '#ffffff',
                color: 'var(--color-primary)',
                border: '1px solid var(--color-primary)',
                padding: '10px 18px',
                borderRadius: 'var(--radius-md)',
                fontWeight: 800,
                fontSize: '13px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <Download size={16} />
              <span>Ekspor Evidence Pack (.txt / PDF)</span>
            </button>
          </div>

          {/* Transparent Risk Score Gauge Box */}
          <div style={{
            backgroundColor: '#ffffff',
            border: `2px solid ${isCritical ? 'var(--color-critical-border)' : 'var(--color-safe-border)'}`,
            borderRadius: 'var(--radius-lg)',
            padding: '24px 32px',
            textAlign: 'center',
            minWidth: '220px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-on-surface-variant)', marginBottom: '4px', letterSpacing: '0.05em' }}>
              DETERMINISTIC RISK SCORE
            </div>
            <div className="mono-font" style={{
              fontSize: '52px',
              fontWeight: 800,
              color: isCritical ? 'var(--color-critical-risk)' : 'var(--color-safe-success)',
              lineHeight: 1
            }}>
              {report.riskScore}<span style={{ fontSize: '20px' }}>/100</span>
            </div>
            <div style={{
              fontSize: '13px',
              fontWeight: 800,
              marginTop: '8px',
              color: isCritical ? 'var(--color-critical-risk)' : 'var(--color-safe-success)'
            }}>
              LEVEL: {report.riskLevel}
            </div>
          </div>
        </div>
      </div>

      {/* Extracted Entity Table */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 'var(--radius-xl)',
        padding: '28px',
        marginBottom: '32px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '18px', letterSpacing: '0.05em' }}>
          1. INFORMASI HASIL EKSTRAKSI GEMMA (EXTRACTED ENTITIES)
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          <div style={{ backgroundColor: 'var(--color-surface-gray)', padding: '14px 18px', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)', fontWeight: 700 }}>Posisi / Pekerjaan</div>
            <div className="mono-font" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-on-surface)', marginTop: '2px' }}>
              {report.details.role || 'Tidak Disebutkan'}
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--color-surface-gray)', padding: '14px 18px', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)', fontWeight: 700 }}>Nama Perusahaan</div>
            <div className="mono-font" style={{ fontSize: '13px', fontWeight: 700, color: report.details.companyName ? 'var(--color-on-surface)' : 'var(--color-critical-risk)', marginTop: '2px' }}>
              {report.details.companyName || 'DISAMARKAN / TIDAK ADA'}
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--color-surface-gray)', padding: '14px 18px', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)', fontWeight: 700 }}>Negara / Lokasi</div>
            <div className="mono-font" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-on-surface)', marginTop: '2px' }}>
              {report.details.country || 'Tidak Jelas'}
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--color-surface-gray)', padding: '14px 18px', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)', fontWeight: 700 }}>Estimasi Gaji</div>
            <div className="mono-font" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-on-surface)', marginTop: '2px' }}>
              {report.details.salary || 'Tidak Jelas'}
            </div>
          </div>
        </div>
      </div>

      {/* Red Flags Section Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-primary)' }}>
          2. Sinyal Risiko Terdeteksi ({report.signals.length} Red Flags)
        </h2>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['ALL', 'IDENTITY', 'PAYMENT', 'CONTRACT', 'TRAVEL', 'EXPLOITATION'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="button-interactive"
              style={{
                padding: '8px 16px',
                fontSize: '12px',
                fontWeight: 800,
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--color-border-subtle)',
                backgroundColor: selectedCategory === cat ? 'var(--color-primary)' : '#ffffff',
                color: selectedCategory === cat ? '#ffffff' : 'var(--color-on-surface-variant)',
                cursor: 'pointer'
              }}
            >
              {cat === 'ALL' ? 'Semua Kategori' : `${cat} RISK`}
            </button>
          ))}
        </div>
      </div>

      {/* Signal Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
        {filteredSignals.map((signal, idx) => (
          <div
            key={idx}
            className="card-hover"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border-subtle)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{
              padding: '14px 24px',
              backgroundColor: 'var(--color-critical-bg)',
              borderBottom: '1px solid var(--color-critical-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <AlertTriangle size={18} color="var(--color-critical-risk)" />
                <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-critical-risk)' }}>
                  {signal.title}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="mono-font" style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-critical-risk)' }}>
                  +{signal.weight} Pts
                </span>
                <span style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--color-critical-risk)',
                  color: '#ffffff'
                }}>
                  {signal.category} RISK
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '0' }}>
              <div style={{ padding: '20px 24px', backgroundColor: 'var(--color-surface-gray)', borderRight: '1px solid var(--color-border-subtle)' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-on-surface-variant)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  BUKTI TEKS DIEKSTRAKSI (EVIDENCE QUOTE):
                </div>
                <div className="mono-font" style={{
                  fontSize: '13px',
                  color: 'var(--color-on-surface)',
                  backgroundColor: '#ffffff',
                  padding: '14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-subtle)',
                  lineHeight: '1.5'
                }}>
                  "{signal.evidence}"
                </div>
              </div>

              <div style={{ padding: '20px 24px' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  MENGAPA HAL INI PENTING (EXPLANATION):
                </div>
                <p style={{ fontSize: '14px', color: 'var(--color-on-surface)', lineHeight: '1.6', margin: 0 }}>
                  {signal.explanation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Missing Information */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 'var(--radius-xl)',
        padding: '28px',
        marginBottom: '32px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '14px', letterSpacing: '0.05em' }}>
          3. INFORMASI KRUSIAL YANG MASIH HILANG (MISSING INFORMATION)
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {report.missingInformation.map((info, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--color-on-surface-variant)' }}>
              <AlertCircle size={18} color="var(--color-warning-amber)" />
              <span>{info}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 'var(--radius-xl)',
        padding: '32px',
        textAlign: 'center',
        boxShadow: 'var(--shadow-md)'
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '8px' }}>
          Langkah Selanjutnya: Susun Rencana Verifikasi &amp; Balasan Aman
        </h3>
        <p style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)', marginBottom: '24px' }}>
          Gunakan pertanyaan verifikasi yang disiapkan Gemma dan salin draf balasan aman untuk diajukan kepada recruiter.
        </p>
        <button
          onClick={onGoToActionPlan}
          className="button-interactive"
          style={{
            padding: '16px 32px',
            backgroundColor: 'var(--color-primary)',
            color: '#ffffff',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            fontSize: '15px',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          <span>Lanjutkan ke Rencana Verifikasi</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
