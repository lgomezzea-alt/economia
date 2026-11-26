import { useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardCheck, FileSpreadsheet, BookOpen, Calculator } from 'lucide-react';
import {
  DIAGNOSTIC_QUESTIONS,
  FINAL_EXAM_QUESTIONS,
  GRANERO_INSTITUTIONAL,
  PROCESS_MAP_NODES,
  TRAINING_MODULES,
} from '../data/graneroContent';
import { LearnerProgress, ViewId } from '../types/training';

interface OverviewSectionProps {
  progress: LearnerProgress;
  onUpdateProfile: (name: string, role: string) => void;
  onNavigate: (view: ViewId) => void;
}

const ROLES = [
  'Cajero / Atención al Cliente',
  'Auxiliar de Bodega y Surtido',
  'Administrador / Propietario',
  'Aprendiz SENA en Gestión Empresarial',
];

export function OverviewSection({ progress, onUpdateProfile, onNavigate }: OverviewSectionProps) {
  const [selectedProcessId, setSelectedProcessId] = useState<string>(PROCESS_MAP_NODES[0].id);

  const selectedProcess =
    PROCESS_MAP_NODES.find((node) => node.id === selectedProcessId) ?? PROCESS_MAP_NODES[0];

  const diagnosticCorrect = DIAGNOSTIC_QUESTIONS.filter(
    (q) => progress.diagnosticAnswers[q.id] === q.correctIndex
  ).length;
  const finalCorrect = FINAL_EXAM_QUESTIONS.filter(
    (q) => progress.finalAnswers[q.id] === q.correctIndex
  ).length;

  const simulatorStepsDone =
    (progress.ledgerCompleted ? 1 : 0) +
    (progress.arqueoCompleted ? 1 : 0) +
    (progress.excelChallengesDone.length >= 3 ? 1 : 0);

  const totalUnits = 1 + TRAINING_MODULES.length + 3 + 1;
  const completedUnits =
    (progress.diagnosticSubmitted ? 1 : 0) +
    progress.completedModules.length +
    simulatorStepsDone +
    (progress.finalSubmitted ? 1 : 0);
  const overallPercent = Math.round((completedUnits / totalUnits) * 100);

  return (
    <div className="space-y-12">
      {/* Hero 2-column balanced split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-xs font-medium text-slate-500">
              <span>{GRANERO_INSTITUTIONAL.academicContext}</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight text-balance">
              Capacitación y Evaluación en Contabilidad Básica
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              {GRANERO_INSTITUTIONAL.centralProblem} Esta plataforma transforma el plan de mejora de{' '}
              <strong className="font-semibold text-slate-900">{GRANERO_INSTITUTIONAL.name}</strong> en una
              ruta práctica de diagnóstico, cartilla didáctica, simulador de caja e inventario y evaluación certificada.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="learner-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Nombre del colaborador
                </label>
                <input
                  id="learner-name"
                  type="text"
                  value={progress.learnerName}
                  onChange={(e) => onUpdateProfile(e.target.value, progress.learnerRole)}
                  placeholder="Ej. María Fernanda Gómez"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-2 focus:outline-emerald-700"
                />
              </div>
              <div>
                <label
                  htmlFor="learner-role"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Cargo en el establecimiento
                </label>
                <select
                  id="learner-role"
                  value={progress.learnerRole}
                  onChange={(e) => onUpdateProfile(progress.learnerName, e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-2 focus:outline-emerald-700"
                >
                  {ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(progress.diagnosticSubmitted ? 'cartilla' : 'diagnostico')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {progress.diagnosticSubmitted ? 'Continuar con la Cartilla' : 'Comenzar Diagnóstico Inicial'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('simulador')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Abrir Simulador de Caja y Excel
              </button>
            </div>
          </div>
        </div>

        {/* Right column: Live Training Progress Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  Avance de Capacitación
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {progress.learnerName.trim() || 'Colaborador sin asignar'} · {progress.learnerRole}
                </p>
              </div>
              <span className="font-mono text-2xl font-semibold text-emerald-800 tabular-nums">
                {overallPercent}%
              </span>
            </div>

            <div className="mt-4 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-700 transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <div className="mt-6 divide-y divide-slate-100">
              <button
                type="button"
                onClick={() => onNavigate('diagnostico')}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ClipboardCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="text-sm font-medium text-slate-800 truncate">
                    1. Diagnóstico de conocimientos
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                  {progress.diagnosticSubmitted
                    ? `${diagnosticCorrect}/${DIAGNOSTIC_QUESTIONS.length} aciertos`
                    : 'Pendiente'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('cartilla')}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <BookOpen className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="text-sm font-medium text-slate-800 truncate">
                    2. Cartilla didáctica (6 módulos)
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                  {progress.completedModules.length}/{TRAINING_MODULES.length} completados
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('simulador')}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="text-sm font-medium text-slate-800 truncate">
                    3. Simulador contable y Excel
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                  {simulatorStepsDone}/3 talleres
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('evaluacion')}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Calculator className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="text-sm font-medium text-slate-800 truncate">
                    4. Evaluación final certificada
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                  {progress.finalSubmitted
                    ? `${Math.round((finalCorrect / FINAL_EXAM_QUESTIONS.length) * 100)}%`
                    : 'Sin presentar'}
                </span>
              </button>
            </div>
          </div>

          <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
            {GRANERO_INSTITUTIONAL.theoreticalFoundation}
          </p>
        </div>
      </section>

      {/* 4-column KPI strip aligned with Indicadores & Mapa de Competitividad */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Diagnóstico Base (Contabilizar)</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 mt-1 tabular-nums">3,80 / 5,00</p>
          <p className="text-xs text-slate-600 mt-1">Meta de mejora: 4,80 en procesos contables</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Procesamiento de Información</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 mt-1 tabular-nums">3,20 / 5,00</p>
          <p className="text-xs text-slate-600 mt-1">Brecha crítica: registros manuales y soportes</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Cartilla Didáctica</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 mt-1 tabular-nums">6 Módulos</p>
          <p className="text-xs text-slate-600 mt-1">Ejercicios reales sobre la operación diaria</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Criterio de Efectividad</p>
          <p className="font-mono text-2xl font-semibold text-emerald-800 mt-1 tabular-nums">80% Mínimo</p>
          <p className="text-xs text-slate-600 mt-1">Reducción de errores y dominio de arqueo</p>
        </div>
      </section>

      {/* Interactive Mapa de Procesos y Puntos de Control Contable */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Mapa de Procesos y Puntos de Control Contable
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Selecciona cada etapa de la operación diaria en Granero La Economía para revisar sus controles contables y lista de chequeo.
            </p>
          </div>
          <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
            Flujo operativo · 4 etapas críticas
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PROCESS_MAP_NODES.map((node) => {
            const isSelected = node.id === selectedProcess.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedProcessId(node.id)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-700 text-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <p className="text-xs font-medium text-slate-500">{node.phase}</p>
                <p className="font-display text-base font-semibold text-slate-900 mt-1">{node.title}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
          <div>
            <h3 className="text-xs font-semibold text-slate-500">Descripción operativa</h3>
            <p className="text-sm text-slate-800 mt-2 leading-relaxed">{selectedProcess.description}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-emerald-800">Control contable obligatorio</h3>
            <p className="text-sm text-slate-800 mt-2 leading-relaxed">
              {selectedProcess.accountingControl}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-500">Verificación en observación directa</h3>
            <p className="text-sm text-slate-800 mt-2 leading-relaxed flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>{selectedProcess.qualityCheck}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Identity & Strategic Context (Mission & Vision 2030) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Misión de Granero La Economía
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mt-3">{GRANERO_INSTITUTIONAL.mission}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Visión 2030 e Impacto del Proyecto
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mt-3">{GRANERO_INSTITUTIONAL.vision2030}</p>
          <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-100">
            Autores del diagnóstico: {GRANERO_INSTITUTIONAL.authors}
          </p>
        </div>
      </section>
    </div>
  );
}
