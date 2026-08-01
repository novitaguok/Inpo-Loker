import React from 'react';
import { Shield, ShieldAlert, ShieldCheck, FileSearch, CheckSquare, Search, AlertOctagon, Terminal } from 'lucide-react';

interface HeaderProps {
  activeTab: 'input' | 'analysis' | 'action-plan';
  setActiveTab: (tab: 'input' | 'analysis' | 'action-plan') => void;
  activeReport: {
    riskLevel: 'SAFE' | 'WARNING' | 'HIGH' | 'CRITICAL';
    riskScore: number;
  };
  onOpenUrgentModal: () => void;
  onOpenInspectorModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  activeReport,
  onOpenUrgentModal,
  onOpenInspectorModal
}) => {
  const isCritical = activeReport.riskLevel === 'CRITICAL' || activeReport.riskLevel === 'HIGH';

  return (
    <header style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--color-border-subtle)' }}>
      {/* Top Security Banner */}
      {isCritical && (
        <div style={{
          backgroundColor: 'var(--color-critical-risk)',
          color: '#ffffff',
          padding: '10px 16px',
          fontSize: '13px',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          letterSpacing: '0.01em'
        }}>
          <ShieldAlert size={18} />
          <span>URGENT SAFETY ALERT: Indikasi risiko tinggi terdeteksi! Jangan lakukan transfer uang atau menyerahkan paspor.</span>
        </div>
      )}

      {/* Main Header Bar */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        {/* Brand Logo & Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            backgroundColor: 'var(--color-primary)',
            color: '#ffffff',
            padding: '10px 12px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <Shield size={26} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--color-primary)', margin: 0, letterSpacing: '-0.02em' }}>
                inpoLoker
              </h1>
              <button
                onClick={onOpenInspectorModal}
                className="mono-font button-interactive"
                style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  backgroundColor: 'var(--color-primary-container)',
                  color: 'var(--color-primary)',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--color-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer'
                }}
              >
                <Terminal size={12} />
                GEMMA ARCHITECTURE INSPECTOR
              </button>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', margin: 0, fontWeight: 500 }}>
              AI Safety Check for Overseas Job Offers — Cek dulu sebelum berangkat
            </p>
          </div>
        </div>

        {/* Right CTA Area */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={onOpenUrgentModal}
            className="button-interactive"
            style={{
              backgroundColor: 'var(--color-critical-bg)',
              color: 'var(--color-critical-risk)',
              border: '2px solid var(--color-critical-risk)',
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              fontWeight: 800,
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 2px 8px rgba(220, 38, 38, 0.15)'
            }}
          >
            <AlertOctagon size={18} />
            <span>Saya Berangkat &lt; 48 Jam Lagi!</span>
          </button>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: isCritical ? 'var(--color-critical-bg)' : 'var(--color-safe-bg)',
            border: `1px solid ${isCritical ? 'var(--color-critical-border)' : 'var(--color-safe-border)'}`,
            padding: '8px 14px',
            borderRadius: 'var(--radius-md)'
          }}>
            {isCritical ? (
              <ShieldAlert size={20} color="var(--color-critical-risk)" />
            ) : (
              <ShieldCheck size={20} color="var(--color-safe-success)" />
            )}
            <div>
              <div style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--color-on-surface-variant)', fontWeight: 700 }}>
                Status Loker Aktif
              </div>
              <div style={{
                fontSize: '12px',
                fontWeight: 800,
                color: isCritical ? 'var(--color-critical-risk)' : 'var(--color-safe-success)'
              }}>
                {activeReport.riskLevel} ({activeReport.riskScore}/100)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{
        backgroundColor: 'var(--color-surface-gray)',
        borderTop: '1px solid var(--color-border-subtle)',
        padding: '0 24px'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          gap: '8px'
        }}>
          <button
            onClick={() => setActiveTab('input')}
            className="button-interactive"
            style={{
              padding: '14px 20px',
              fontSize: '14px',
              fontWeight: 700,
              backgroundColor: activeTab === 'input' ? '#ffffff' : 'transparent',
              color: activeTab === 'input' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
              border: 'none',
              borderBottom: activeTab === 'input' ? '3px solid var(--color-primary)' : '3px solid transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              borderRadius: 'var(--radius-md) var(--radius-md) 0 0'
            }}
          >
            <Search size={16} />
            <span>1. Upload / Input Loker</span>
          </button>

          <button
            onClick={() => setActiveTab('analysis')}
            className="button-interactive"
            style={{
              padding: '14px 20px',
              fontSize: '14px',
              fontWeight: 700,
              backgroundColor: activeTab === 'analysis' ? '#ffffff' : 'transparent',
              color: activeTab === 'analysis' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
              border: 'none',
              borderBottom: activeTab === 'analysis' ? '3px solid var(--color-primary)' : '3px solid transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              borderRadius: 'var(--radius-md) var(--radius-md) 0 0'
            }}
          >
            <FileSearch size={16} />
            <span>2. Hasil Analisis Gemma</span>
          </button>

          <button
            onClick={() => setActiveTab('action-plan')}
            className="button-interactive"
            style={{
              padding: '14px 20px',
              fontSize: '14px',
              fontWeight: 700,
              backgroundColor: activeTab === 'action-plan' ? '#ffffff' : 'transparent',
              color: activeTab === 'action-plan' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
              border: 'none',
              borderBottom: activeTab === 'action-plan' ? '3px solid var(--color-primary)' : '3px solid transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              borderRadius: 'var(--radius-md) var(--radius-md) 0 0'
            }}
          >
            <CheckSquare size={16} />
            <span>3. Rencana Verifikasi &amp; Balasan Aman</span>
          </button>
        </div>
      </div>
    </header>
  );
};
