import { Header } from './components/Header';
import { LandingInput } from './components/LandingInput';
import { RiskAnalysis } from './components/RiskAnalysis';
import { ActionPlan } from './components/ActionPlan';
import { UrgentSafetyModal } from './components/UrgentSafetyModal';
import { GemmaInspectorModal } from './components/GemmaInspectorModal';
import { useJobAnalysis } from './presentation/hooks/useJobAnalysis';

export function App() {
  const {
    activeTab,
    setActiveTab,
    activeOffer,
    history,
    isAnalyzing,
    isRechecking,
    isUrgentModalOpen,
    setIsUrgentModalOpen,
    isInspectorModalOpen,
    setIsInspectorModalOpen,
    analyzeOffer,
    recheckRecruiterResponse,
    selectOfferFromHistory,
    exportEvidence
  } = useJobAnalysis();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-surface)' }}>
      {/* Header */}
      {activeOffer && (
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeReport={{
            riskLevel: activeOffer.riskLevel,
            riskScore: activeOffer.riskScore
          }}
          onOpenUrgentModal={() => setIsUrgentModalOpen(true)}
          onOpenInspectorModal={() => setIsInspectorModalOpen(true)}
        />
      )}

      {/* Main View Controller */}
      <main style={{ flex: 1, paddingBottom: '48px' }}>
        {activeTab === 'input' && (
          <LandingInput
            onAnalyze={analyzeOffer}
            onSelectHistory={selectOfferFromHistory}
            historyResults={history}
            isAnalyzing={isAnalyzing}
          />
        )}

        {activeTab === 'analysis' && activeOffer && (
          <RiskAnalysis
            report={activeOffer}
            onGoToActionPlan={() => setActiveTab('action-plan')}
            onExportEvidence={exportEvidence}
          />
        )}

        {activeTab === 'action-plan' && activeOffer && (
          <ActionPlan
            report={activeOffer}
            onRecheckRecruiter={recheckRecruiterResponse}
            isRechecking={isRechecking}
          />
        )}
      </main>

      {/* Urgent Safety Mode Modal */}
      <UrgentSafetyModal
        isOpen={isUrgentModalOpen}
        onClose={() => setIsUrgentModalOpen(false)}
      />

      {/* Gemma Architecture & Prompt Inspector Modal */}
      <GemmaInspectorModal
        isOpen={isInspectorModalOpen}
        onClose={() => setIsInspectorModalOpen(false)}
      />

      {/* Footer */}
      <footer style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid var(--color-border-subtle)',
        padding: '20px 24px',
        textAlign: 'center',
        fontSize: '13px',
        color: 'var(--color-on-surface-variant)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <strong>inpoLoker — Verify Before You Trust</strong> — Model: <code>publishers/google/models/gemma-4-26b-a4b-it-maas</code>
          </div>
          <div className="mono-font" style={{ fontSize: '11px' }}>
            Workflow: Analyze → Ask → Verify → Recheck → Decide
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
