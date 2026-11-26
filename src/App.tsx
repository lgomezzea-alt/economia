/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { DiagnosticSection } from './components/DiagnosticSection';
import { CartillaSection } from './components/CartillaSection';
import { SimulatorSection } from './components/SimulatorSection';
import { EvaluationSection } from './components/EvaluationSection';
import { GRANERO_INSTITUTIONAL } from './data/graneroContent';
import { LearnerProgress, ViewId } from './types/training';

const STORAGE_KEY = 'granero_economia_capacitacion_v1';

const DEFAULT_PROGRESS: LearnerProgress = {
  learnerName: '',
  learnerRole: 'Cajero / Atención al Cliente',
  diagnosticAnswers: {},
  diagnosticSubmitted: false,
  completedModules: [],
  moduleScores: {},
  ledgerCompleted: false,
  arqueoCompleted: false,
  excelChallengesDone: [],
  finalAnswers: {},
  finalSubmitted: false,
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('inicio');
  const [progress, setProgress] = useState<LearnerProgress>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback to default state if storage is unavailable
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleNavigate = (view: ViewId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = (name: string, role: string) => {
    setProgress((prev) => ({ ...prev, learnerName: name, learnerRole: role }));
  };

  const handleSelectDiagnosticAnswer = (questionId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      diagnosticAnswers: { ...prev.diagnosticAnswers, [questionId]: optionIndex },
    }));
  };

  const handleSubmitDiagnostic = () => {
    setProgress((prev) => ({ ...prev, diagnosticSubmitted: true }));
  };

  const handleResetDiagnostic = () => {
    setProgress((prev) => ({
      ...prev,
      diagnosticAnswers: {},
      diagnosticSubmitted: false,
    }));
  };

  const handleCompleteModule = (moduleId: string, scorePercent: number) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      return {
        ...prev,
        completedModules: exists ? prev.completedModules : [...prev.completedModules, moduleId],
        moduleScores: { ...prev.moduleScores, [moduleId]: scorePercent },
      };
    });
  };

  const handleCompleteLedger = () => {
    setProgress((prev) => ({ ...prev, ledgerCompleted: true }));
  };

  const handleCompleteArqueo = () => {
    setProgress((prev) => ({ ...prev, arqueoCompleted: true }));
  };

  const handleCompleteExcelChallenge = (challengeId: string) => {
    setProgress((prev) => {
      if (prev.excelChallengesDone.includes(challengeId)) return prev;
      return {
        ...prev,
        excelChallengesDone: [...prev.excelChallengesDone, challengeId],
      };
    });
  };

  const handleSelectFinalAnswer = (questionId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      finalAnswers: { ...prev.finalAnswers, [questionId]: optionIndex },
    }));
  };

  const handleSubmitFinal = () => {
    setProgress((prev) => ({
      ...prev,
      finalSubmitted: true,
      finalTimestamp: new Date().toISOString(),
    }));
  };

  const handleResetFinal = () => {
    setProgress((prev) => ({
      ...prev,
      finalAnswers: {},
      finalSubmitted: false,
      finalTimestamp: undefined,
    }));
  };

  const handleResetAllProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    setActiveView('inicio');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        finalSubmitted={progress.finalSubmitted}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeView === 'inicio' && (
          <OverviewSection
            progress={progress}
            onUpdateProfile={handleUpdateProfile}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'diagnostico' && (
          <DiagnosticSection
            answers={progress.diagnosticAnswers}
            submitted={progress.diagnosticSubmitted}
            onSelectAnswer={handleSelectDiagnosticAnswer}
            onSubmit={handleSubmitDiagnostic}
            onReset={handleResetDiagnostic}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'cartilla' && (
          <CartillaSection
            completedModules={progress.completedModules}
            moduleScores={progress.moduleScores}
            onCompleteModule={handleCompleteModule}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'simulador' && (
          <SimulatorSection
            ledgerCompleted={progress.ledgerCompleted}
            arqueoCompleted={progress.arqueoCompleted}
            excelChallengesDone={progress.excelChallengesDone}
            onCompleteLedger={handleCompleteLedger}
            onCompleteArqueo={handleCompleteArqueo}
            onCompleteExcelChallenge={handleCompleteExcelChallenge}
          />
        )}

        {activeView === 'evaluacion' && (
          <EvaluationSection
            progress={progress}
            onSelectAnswer={handleSelectFinalAnswer}
            onSubmit={handleSubmitFinal}
            onReset={handleResetFinal}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <p className="font-semibold text-slate-700">
              {GRANERO_INSTITUTIONAL.name} · {GRANERO_INSTITUTIONAL.projectTitle}
            </p>
            <p className="mt-0.5">{GRANERO_INSTITUTIONAL.academicContext}</p>
          </div>
          <button
            type="button"
            onClick={handleResetAllProgress}
            className="text-slate-500 hover:text-slate-900 underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Reiniciar progreso guardado
          </button>
        </div>
      </footer>
    </div>
  );
}
