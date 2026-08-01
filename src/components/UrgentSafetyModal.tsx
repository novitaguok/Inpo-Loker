import React from 'react';
import { AlertOctagon, X } from 'lucide-react';

interface UrgentSafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UrgentSafetyModal: React.FC<UrgentSafetyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.85)',
      backdropFilter: 'blur(8px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-lg)',
        maxWidth: '680px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        border: '3px solid var(--color-critical-risk)',
        boxShadow: '0 20px 50px rgba(211, 47, 47, 0.3)',
        animation: 'modalSlideIn 0.3s ease'
      }}>
        {/* Urgent Header */}
        <div style={{
          backgroundColor: 'var(--color-critical-risk)',
          color: '#ffffff',
          padding: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <AlertOctagon size={32} />
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 800, margin: 0 }}>
                URGENT SAFETY MODE (&lt; 48 JAM KEBERANGKATAN)
              </h2>
              <p style={{ fontSize: '13px', margin: 0, opacity: 0.9 }}>
                Panduan Darurat Penyelamatan Diri &amp; Keamanan Pekerja Migran
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Survival Instructions Content */}
        <div style={{ padding: '28px' }}>
          <div style={{
            backgroundColor: 'var(--color-critical-bg)',
            border: '1px solid var(--color-critical-border)',
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '24px',
            color: 'var(--color-critical-risk)',
            fontSize: '14px',
            fontWeight: 700,
            lineHeight: 1.5
          }}>
            ⚠️ JIKA ANDA DIASAK UNTUK BERANGKAT ATAU DITAGIH UANG DALAM WAKTU KURANG DARI 48 JAM, LAKUKAN 4 TINDAKAN DARURAT INI SEKARANG:
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '16px', backgroundColor: 'var(--color-surface-gray)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-critical-risk)' }}>
              <div style={{ backgroundColor: 'var(--color-critical-risk)', color: '#ffffff', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>1</div>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-on-surface)', marginBottom: '4px' }}>
                  JANGAN TRANSFER UANG ATAU BAYAR DEPOSIT
                </h4>
                <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', margin: 0 }}>
                  Jangan sekali-kali mengirim uang ke rekening pribadi perorangan. Perusahaan resmi tidak pernah menagih biaya tiket atau deposit keberangkatan.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '16px', backgroundColor: 'var(--color-surface-gray)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-critical-risk)' }}>
              <div style={{ backgroundColor: 'var(--color-critical-risk)', color: '#ffffff', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>2</div>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-on-surface)', marginBottom: '4px' }}>
                  JANGAN SERAHKAN PASPOR ASLI KEPADA RECRUITER
                </h4>
                <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', margin: 0 }}>
                  Paspor adalah dokumen negara milik pribadi Anda. Menahan paspor adalah bentuk penguasaan fisik paling umum pada kasus human trafficking.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '16px', backgroundColor: 'var(--color-surface-gray)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-critical-risk)' }}>
              <div style={{ backgroundColor: 'var(--color-critical-risk)', color: '#ffffff', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>3</div>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-on-surface)', marginBottom: '4px' }}>
                  BAGIKAN LOKASI LIVE &amp; INFORMASI LOKER KEPADA KELUARGA
                </h4>
                <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', margin: 0 }}>
                  Kirimkan foto recruiter, nomor telepon, dan nomor rekening kepada setidaknya 2 orang keluarga terdekat yang Anda percayai.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '16px', backgroundColor: 'var(--color-surface-gray)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-critical-risk)' }}>
              <div style={{ backgroundColor: 'var(--color-critical-risk)', color: '#ffffff', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>4</div>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-on-surface)', marginBottom: '4px' }}>
                  HUBUNGI HOTLINE DARURAT BP2MI / KEMNAKER
                </h4>
                <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', margin: 0 }}>
                  Segera laporkan sebelum melangkah lebih jauh: Hotline BP2MI (0800-1000) atau Polisi Cyber (patrolisiber.id).
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: '14px',
                backgroundColor: 'var(--color-critical-risk)',
                color: '#ffffff',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontWeight: 800,
                fontSize: '14px',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              Saya Mengerti &amp; Siap Melakukan Langkah Keamanan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
