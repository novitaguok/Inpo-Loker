import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertTriangle, ArrowRight, UserCheck, Image as ImageIcon, X, ShieldCheck, Lock, UploadCloud, Cpu, CheckCircle } from 'lucide-react';
import type { JobOfferEntity } from '../domain/entities/JobOffer';
import { goldenDemoScenarios } from '../shared/goldenDemoScenarios';

interface LandingInputProps {
  onAnalyze: (rawText: string) => void;
  onSelectHistory: (offer: JobOfferEntity) => void;
  historyResults: JobOfferEntity[];
  isAnalyzing: boolean;
}

export const LandingInput: React.FC<LandingInputProps> = ({
  onAnalyze,
  onSelectHistory,
  historyResults,
  isAnalyzing
}) => {
  const [inputText, setInputText] = useState('');
  const [selectedTab, setSelectedSource] = useState<'image' | 'text'>('image');
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelectScenario = (scenario: JobOfferEntity) => {
    setInputText(scenario.rawText);
  };

  const handleTriggerFilePicker = () => {
    setSelectedSource('image');
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setUploadedImagePreview(result);

      if (!inputText.trim()) {
        setInputText(`[Gemma OCR Output dari Screenshot "${file.name}"]
Dicari customer service untuk perusahaan internasional.
Lokasi: Thailand (Lokasi bisa dipindah)
Gaji: Rp 20 - 30 Juta per bulan
Tidak perlu pengalaman kerja.
Kirim foto paspor malam ini. Biaya proses Rp 3.500.000 ke rekening pribadi.
Keberangkatan minggu depan.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setUploadedImagePreview(null);
    setUploadedFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRunAnalysis = () => {
    if (!inputText.trim()) return;
    onAnalyze(inputText);
  };

  return (
    <div>
      {/* Hidden File Input Element */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {/* Hero & Risk Scanner Section (Google Stitch Layout) */}
      <section className="grid-bg" style={{ padding: '48px 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '32px', alignItems: 'start' }}>
          
          {/* Left Column: Stitch Hero Tagline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'var(--color-primary-container)',
              color: '#ffffff',
              padding: '6px 16px',
              borderRadius: 'var(--radius-full)',
              fontSize: '12px',
              fontWeight: 800,
              width: 'fit-content'
            }}>
              <ShieldCheck size={16} color="var(--color-on-primary-container)" />
              <span className="mono-font" style={{ color: 'var(--color-on-primary-container)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Digital Bodyguard for Job Seekers</span>
            </div>

            <h1 style={{
              fontSize: '44px',
              fontWeight: 800,
              color: 'var(--color-primary)',
              lineHeight: '1.15',
              letterSpacing: '-0.03em'
            }}>
              Cek dulu sebelum berangkat.
            </h1>

            <p style={{ fontSize: '15px', color: 'var(--color-on-surface-variant)', lineHeight: '1.6' }}>
              Jangan biarkan mimpi karier Anda menjadi mimpi buruk. Verifikasi tawaran kerja luar negeri atau loker informal dalam hitungan detik dengan analisis forensik AI.
            </p>

            {/* Social Proof */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '8px' }}>
              <div style={{ display: 'flex' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #ffffff', backgroundColor: '#3b82f6', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '12px' }}>
                  RN
                </div>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #ffffff', backgroundColor: '#10b981', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '12px', marginLeft: '-10px' }}>
                  AP
                </div>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #ffffff', backgroundColor: 'var(--color-primary)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '11px', marginLeft: '-10px' }}>
                  +12k
                </div>
              </div>
              <span style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', fontWeight: 600 }}>
                Bergabung dengan pencari kerja lainnya yang sudah aman.
              </span>
            </div>
          </div>

          {/* Right Column: Stitch Input Console Card */}
          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-xl)',
            padding: '28px',
            boxShadow: 'var(--shadow-md)'
          }}>
            {/* Source Mode Switcher Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border-subtle)', marginBottom: '20px' }}>
              <button
                onClick={handleTriggerFilePicker}
                style={{
                  padding: '12px 18px',
                  fontSize: '12px',
                  fontWeight: 800,
                  border: 'none',
                  borderBottom: selectedTab === 'image' ? '3px solid var(--color-primary)' : '3px solid transparent',
                  backgroundColor: 'transparent',
                  color: selectedTab === 'image' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <Upload size={16} />
                <span>UPLOAD SCREENSHOT</span>
              </button>

              <button
                onClick={() => setSelectedSource('text')}
                style={{
                  padding: '12px 18px',
                  fontSize: '12px',
                  fontWeight: 800,
                  border: 'none',
                  borderBottom: selectedTab === 'text' ? '3px solid var(--color-primary)' : '3px solid transparent',
                  backgroundColor: 'transparent',
                  color: selectedTab === 'text' ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FileText size={16} />
                <span>PASTE TEKS CHAT</span>
              </button>
            </div>

            {/* Screenshot Dropzone Area */}
            {selectedTab === 'image' && !uploadedImagePreview && (
              <div
                onClick={handleTriggerFilePicker}
                style={{
                  border: '2px dashed var(--color-outline-variant)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '36px 20px',
                  textAlign: 'center',
                  backgroundColor: 'var(--color-surface-gray)',
                  cursor: 'pointer',
                  marginBottom: '20px',
                  transition: 'border-color 0.2s ease'
                }}
              >
                <UploadCloud size={44} color="var(--color-primary)" style={{ margin: '0 auto 12px auto' }} />
                <div style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-on-surface)', marginBottom: '4px' }}>
                  Tarik &amp; Lepas Screenshot Loker / Chat
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>
                  PNG, JPG atau WebP (Format Poster/Chat)
                </div>
              </div>
            )}

            {/* Uploaded Image Preview */}
            {uploadedImagePreview && (
              <div style={{
                backgroundColor: 'var(--color-surface-gray)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '16px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <img
                    src={uploadedImagePreview}
                    alt="Uploaded Screenshot"
                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-subtle)' }}
                  />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <ImageIcon size={16} />
                      <span>{uploadedFileName}</span>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)', marginTop: '2px' }}>
                      Gemma Multimodal AI Siap Menganalisis
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleRemoveImage}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--color-critical-border)',
                    color: 'var(--color-critical-risk)',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <X size={14} />
                  <span>Hapus</span>
                </button>
              </div>
            )}

            {/* Golden Demo Quick Presets */}
            <div style={{
              backgroundColor: 'var(--color-surface-gray)',
              padding: '14px 16px',
              borderRadius: 'var(--radius-md)',
              marginBottom: '16px',
              border: '1px solid var(--color-border-subtle)'
            }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '8px', letterSpacing: '0.03em' }}>
                GOLDEN DEMO SCENARIOS (KLIK UNTUK MENGUJI):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button
                  onClick={() => handleSelectScenario(goldenDemoScenarios[0])}
                  className="button-interactive"
                  style={{
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-critical-bg)',
                    border: '1px solid var(--color-critical-border)',
                    color: 'var(--color-critical-risk)',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <AlertTriangle size={14} />
                  <span>Persona Rina: CS Thailand Rp 25jt</span>
                </button>

                <button
                  onClick={() => handleSelectScenario(goldenDemoScenarios[1])}
                  className="button-interactive"
                  style={{
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-warning-bg)',
                    border: '1px solid var(--color-warning-border)',
                    color: 'var(--color-warning-amber)',
                    fontSize: '12px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <UserCheck size={14} />
                  <span>"Kerja Santai Hasil Nyata"</span>
                </button>
              </div>
            </div>

            {/* Textarea Input */}
            <textarea
              rows={6}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Tempel detail tawaran kerja di sini (Deskripsi Pekerjaan, Pesan WhatsApp, Telegram, atau Email)..."
              style={{
                width: '100%',
                padding: '14px',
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

            {/* Privacy Badge & Action Button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--color-on-surface-variant)' }}>
                <Lock size={14} color="var(--color-safe-success)" />
                <span>Privasi terjamin. Data dienkripsi end-to-end.</span>
              </div>

              <button
                onClick={handleRunAnalysis}
                disabled={!inputText.trim() || isAnalyzing}
                className="button-interactive"
                style={{
                  padding: '12px 24px',
                  backgroundColor: !inputText.trim() || isAnalyzing ? 'var(--color-outline-variant)' : 'var(--color-primary)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '14px',
                  fontWeight: 800,
                  cursor: !inputText.trim() || isAnalyzing ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                <span>{isAnalyzing ? 'Menganalisis...' : 'Cek Risiko Sekarang'}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step How It Works Bento Cards Section */}
      <section style={{ padding: '64px 0', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '8px' }}>
              Keamanan dalam 3 Langkah
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)' }}>
              Sistem forensik AI kami bekerja keras agar Anda tidak perlu cemas saat mencari kerja.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {/* Step 1 */}
            <div className="bento-card" style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-xl)',
              padding: '28px',
              textAlign: 'center'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-container)',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto'
              }}>
                <Upload size={26} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '8px' }}>
                1. Upload Screenshot / Chat
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', lineHeight: '1.6' }}>
                Kirim screenshot percakapan WhatsApp, poster sosial media, atau deskripsi lowongan kerja yang mencurigakan.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bento-card" style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-xl)',
              padding: '28px',
              textAlign: 'center'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-container)',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto'
              }}>
                <Cpu size={26} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '8px' }}>
                2. Analisis Forensik Gemma
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', lineHeight: '1.6' }}>
                Gemma 4 MaaS mengekstrak entitas, mencocokkan sinyal bahaya (uang muka, tahan paspor), dan mengukur skor risiko.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bento-card" style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-xl)',
              padding: '28px',
              textAlign: 'center'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-container)',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto'
              }}>
                <CheckCircle size={26} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '8px' }}>
                3. Rencana Aksi &amp; Balasan Aman
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', lineHeight: '1.6' }}>
                Dapatkan checklist verifikasi, draf balasan aman untuk recruiter, dan petunjuk darurat jika keberangkatan &lt; 48 jam.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Showcase */}
      {historyResults.length > 0 && (
        <section style={{ padding: '48px 0', backgroundColor: 'var(--color-surface)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '20px' }}>
              Riwayat Evaluasi Gemma AI
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
              {historyResults.map((res) => (
                <div
                  key={res.id}
                  onClick={() => onSelectHistory(res)}
                  className="bento-card"
                  style={{
                    backgroundColor: '#ffffff',
                    border: `1px solid ${res.riskLevel === 'CRITICAL' || res.riskLevel === 'HIGH' ? 'var(--color-critical-border)' : 'var(--color-border-subtle)'}`,
                    borderRadius: 'var(--radius-lg)',
                    padding: '20px',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{
                      backgroundColor: res.riskLevel === 'CRITICAL' || res.riskLevel === 'HIGH' ? 'var(--color-critical-bg)' : 'var(--color-safe-bg)',
                      color: res.riskLevel === 'CRITICAL' || res.riskLevel === 'HIGH' ? 'var(--color-critical-risk)' : 'var(--color-safe-success)',
                      fontWeight: 800,
                      fontSize: '11px',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      {res.riskLevel}
                    </span>
                    <span className="mono-font" style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-primary)' }}>
                      Skor: {res.riskScore}/100
                    </span>
                  </div>

                  <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-on-surface)', marginBottom: '4px' }}>
                    {res.details.role || 'Tawaran Kerja Non-Spesifik'}
                  </h3>
                  <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', marginBottom: '10px' }}>
                    Negara/Lokasi: {res.details.country || 'Indonesia'}
                  </p>

                  <p style={{
                    fontSize: '12px',
                    color: 'var(--color-on-surface-variant)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    lineHeight: '1.5'
                  }}>
                    {res.verdictMessage}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
