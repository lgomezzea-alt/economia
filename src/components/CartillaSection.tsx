import { useState } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';
import { TRAINING_MODULES } from '../data/graneroContent';
import { ViewId } from '../types/training';

interface CartillaSectionProps {
  completedModules: string[];
  moduleScores: Record<string, number>;
  onCompleteModule: (moduleId: string, scorePercent: number) => void;
  onNavigate: (view: ViewId) => void;
}

export function CartillaSection({
  completedModules,
  moduleScores,
  onCompleteModule,
  onNavigate,
}: CartillaSectionProps) {
  const [activeModuleId, setActiveModuleId] = useState<string>(TRAINING_MODULES[0].id);
  const [selectionsByModule, setSelectionsByModule] = useState<
    Record<string, Record<string, string>>
  >({});
  const [verifiedByModule, setVerifiedByModule] = useState<Record<string, boolean>>({});

  const activeModule =
    TRAINING_MODULES.find((m) => m.id === activeModuleId) ?? TRAINING_MODULES[0];
  const currentSelections = selectionsByModule[activeModule.id] ?? {};
  const isVerified = Boolean(verifiedByModule[activeModule.id]);

  const allItemsSelected = activeModule.exerciseItems.every(
    (item) => Boolean(currentSelections[item.id])
  );

  const handlePickCategory = (itemId: string, category: string) => {
    if (isVerified) return;
    setSelectionsByModule((prev) => ({
      ...prev,
      [activeModule.id]: {
        ...(prev[activeModule.id] ?? {}),
        [itemId]: category,
      },
    }));
  };

  const handleVerifyExercise = () => {
    const correct = activeModule.exerciseItems.filter(
      (item) => currentSelections[item.id] === item.expectedCategory
    ).length;
    const score = Math.round((correct / activeModule.exerciseItems.length) * 100);
    setVerifiedByModule((prev) => ({ ...prev, [activeModule.id]: true }));
    onCompleteModule(activeModule.id, score);
  };

  const handleRetryExercise = () => {
    setVerifiedByModule((prev) => ({ ...prev, [activeModule.id]: false }));
    setSelectionsByModule((prev) => ({ ...prev, [activeModule.id]: {} }));
  };

  const activeIndex = TRAINING_MODULES.findIndex((m) => m.id === activeModule.id);
  const nextModule = TRAINING_MODULES[activeIndex + 1];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Objetivos Específicos 2 y 3 · Cartilla didáctica con ejercicios aplicados
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 mt-1 text-balance">
            Cartilla Didáctica de Contabilidad
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Recorre los 6 módulos diseñados para la operación diaria del Granero La Economía y resuelve cada ejercicio práctico para desbloquear tu certificación.
          </p>
        </div>

        <div className="text-left md:text-right shrink-0">
          <p className="text-xs text-slate-500">Módulos aprobados</p>
          <p className="font-mono text-xl font-semibold text-emerald-800 tabular-nums">
            {completedModules.length} / {TRAINING_MODULES.length}
          </p>
        </div>
      </div>

      {/* Horizontal Segmented Module Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 bg-slate-100 p-1.5 rounded-xl">
        {TRAINING_MODULES.map((mod) => {
          const isCurrent = mod.id === activeModule.id;
          const isDone = completedModules.includes(mod.id);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveModuleId(mod.id)}
              className={`text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-emerald-800">{mod.number}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />}
              </div>
              <p className="text-xs font-semibold mt-1 truncate">{mod.title}</p>
            </button>
          );
        })}
      </div>

      {/* Two-zone Educational Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Conceptual Guide */}
        <article className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-slate-200">
            <p className="text-xs font-medium text-slate-500">
              Módulo {activeModule.number} · {activeModule.subtitle}
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              {activeModule.title}
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activeModule.objective}</p>
          </div>

          <div className="space-y-5">
            {activeModule.keyPoints.map((kp) => (
              <div key={kp.heading}>
                <h3 className="text-sm font-semibold text-slate-900">{kp.heading}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-1">{kp.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-5 border-t border-slate-200 space-y-3">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-slate-700">Aplicación en Granero La Economía</p>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {activeModule.applicationInGranero}
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-emerald-900">Regla de oro</p>
              <p className="text-sm text-emerald-950 mt-1 leading-relaxed">{activeModule.goldenRule}</p>
            </div>
          </div>
        </article>

        {/* Right: Interactive Practice Exercise */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-slate-200 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {activeModule.exerciseTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{activeModule.exerciseInstruction}</p>
            </div>
            {moduleScores[activeModule.id] !== undefined && (
              <span className="font-mono text-sm font-semibold text-emerald-800 tabular-nums shrink-0">
                {moduleScores[activeModule.id]}%
              </span>
            )}
          </div>

          <div className="space-y-5">
            {activeModule.exerciseItems.map((item) => {
              const selected = currentSelections[item.id];
              const isCorrect = selected === item.expectedCategory;

              return (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-lg p-4 bg-slate-50/60 space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.label}</p>
                      {item.detail && <p className="text-xs text-slate-500 mt-0.5">{item.detail}</p>}
                    </div>
                    {item.amount && (
                      <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums whitespace-nowrap shrink-0">
                        {item.amount}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeModule.exerciseCategories.map((cat) => {
                      const isPicked = selected === cat;
                      let btnStyle =
                        'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';

                      if (isVerified) {
                        if (cat === item.expectedCategory) {
                          btnStyle = 'bg-emerald-50 border-emerald-700 text-emerald-900 font-semibold';
                        } else if (isPicked && cat !== item.expectedCategory) {
                          btnStyle = 'bg-red-50 border-red-600 text-red-900';
                        } else {
                          btnStyle = 'bg-white border-slate-200 text-slate-400';
                        }
                      } else if (isPicked) {
                        btnStyle = 'bg-emerald-800 border-emerald-800 text-white font-semibold';
                      }

                      return (
                        <button
                          key={cat}
                          type="button"
                          disabled={isVerified}
                          onClick={() => handlePickCategory(item.id, cat)}
                          className={`px-3 py-2 text-xs rounded-lg border transition-colors whitespace-nowrap ${btnStyle} ${
                            isVerified ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>

                  {isVerified && (
                    <div
                      className={`text-xs flex items-start gap-2 pt-2 border-t ${
                        isCorrect
                          ? 'border-emerald-200 text-emerald-900'
                          : 'border-red-200 text-red-900'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      )}
                      <span>
                        {isCorrect
                          ? item.feedback
                          : `Respuesta esperada: ${item.expectedCategory}. ${item.feedback}`}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            {!isVerified ? (
              <>
                <span className="text-xs text-slate-500">
                  Clasifica todos los casos para validar este módulo.
                </span>
                <button
                  type="button"
                  disabled={!allItemsSelected}
                  onClick={handleVerifyExercise}
                  className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    allItemsSelected
                      ? 'bg-emerald-800 hover:bg-emerald-900 text-white cursor-pointer'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Verificar Práctica
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleRetryExercise}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Repetir ejercicio</span>
                </button>

                {nextModule ? (
                  <button
                    type="button"
                    onClick={() => setActiveModuleId(nextModule.id)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <span>Siguiente: Módulo {nextModule.number}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('simulador')}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <span>Ir al Simulador Práctico</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
