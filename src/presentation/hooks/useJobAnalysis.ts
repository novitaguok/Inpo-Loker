import { useState, useEffect } from 'react';
import type { JobOfferEntity } from '../../domain/entities/JobOffer';
import { DeterministicRiskScorer } from '../../domain/services/DeterministicRiskScorer';
import { GemmaVertexAdapter } from '../../infrastructure/ai/GemmaVertexAdapter';
import { LocalStorageOfferRepository } from '../../infrastructure/repositories/LocalStorageOfferRepository';
import { AnalyzeJobOfferUseCase } from '../../usecases/AnalyzeJobOfferUseCase';
import { RecheckRecruiterResponseUseCase } from '../../usecases/RecheckRecruiterResponseUseCase';
import { ExportEvidencePackUseCase } from '../../usecases/ExportEvidencePackUseCase';

const offerRepository = new LocalStorageOfferRepository();
const riskScorer = new DeterministicRiskScorer();
const gemmaAdapter = new GemmaVertexAdapter();
const analyzeJobOfferUseCase = new AnalyzeJobOfferUseCase(gemmaAdapter, riskScorer, offerRepository);
const recheckRecruiterUseCase = new RecheckRecruiterResponseUseCase(offerRepository);
const exportEvidencePackUseCase = new ExportEvidencePackUseCase();

export function useJobAnalysis() {
  const [activeTab, setActiveTab] = useState<'input' | 'analysis' | 'action-plan'>('input');
  const [activeOffer, setActiveOffer] = useState<JobOfferEntity | null>(null);
  const [history, setHistory] = useState<JobOfferEntity[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRechecking, setIsRechecking] = useState(false);
  const [isUrgentModalOpen, setIsUrgentModalOpen] = useState(false);
  const [isInspectorModalOpen, setIsInspectorModalOpen] = useState(false);

  useEffect(() => {
    async function loadHistory() {
      const items = await offerRepository.getAll();
      setHistory(items);
      if (items.length > 0 && !activeOffer) {
        setActiveOffer(items[0]);
      }
    }
    loadHistory();
  }, []);

  const analyzeOffer = async (rawText: string) => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeJobOfferUseCase.execute(rawText);
      setActiveOffer(result);
      const updatedHistory = await offerRepository.getAll();
      setHistory(updatedHistory);
      setActiveTab('analysis');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const recheckRecruiterResponse = async (recruiterText: string) => {
    if (!activeOffer) return;
    setIsRechecking(true);
    try {
      const updated = await recheckRecruiterUseCase.execute(activeOffer, recruiterText);
      setActiveOffer(updated);
      const updatedHistory = await offerRepository.getAll();
      setHistory(updatedHistory);
    } finally {
      setIsRechecking(false);
    }
  };

  const selectOfferFromHistory = (offer: JobOfferEntity) => {
    setActiveOffer(offer);
  };

  const exportEvidence = () => {
    if (activeOffer) {
      exportEvidencePackUseCase.execute(activeOffer);
    }
  };

  return {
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
  };
}
