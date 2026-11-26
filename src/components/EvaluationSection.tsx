import { CheckCircle2, AlertTriangle, Printer, Download, RotateCcw } from 'lucide-react';
import {
  DIAGNOSTIC_QUESTIONS,
  FINAL_EXAM_QUESTIONS,
  GRANERO_INSTITUTIONAL,
} from '../data/graneroContent';
import { CompetencyArea, LearnerProgress } from '../types/training';

interface EvaluationSectionProps {
  progress: LearnerProgress;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onSubmit: () => void;
  onReset: () => void;
}

const COMPETENCY_AREAS: CompetencyArea[] = [
  'Conceptos Básicos',
  'Ingresos y Gastos',
  'Soportes y Caja',
  'Inventario FIFO y Mermas',
  'Excel Contable',
];

export function EvaluationSection({
  progress,
  onSelectAnswer,
  onSubmit,
  onReset,
}: EvaluationSectionProps) {
  const answers = progress.finalAnswers;
  const submitted = progress.finalSubmitted;

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === FINAL_EXAM_QUESTIONS.length;
  const correctCount = FINAL_EXAM_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const scorePercent = Math.round((correctCount / FINAL_EXAM_QUESTIONS.length) * 100);
  const passed = scorePercent >= 80;

  const diagnosticCorrect = DIAGNOSTIC_QUESTIONS.filter(
    (q) => progress.diagnosticAnswers[q.id] === q.correctIndex
  ).length;
  const diagnosticPercent = progress.diagnosticSubmitted
    ? Math.round((diagnosticCorrect / DIAGNOSTIC_QUESTIONS.length) * 100)
    : null;

  const handleDownloadCertificateSvg = () => {
    const learner = progress.learnerName.trim() || 'Colaborador Granero La Economía';
    const role = progress.learnerRole;
    const dateStr = progress.finalTimestamp
      ? new Date(progress.finalTimestamp).toLocaleDateString('es-CO', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : new Date().toLocaleDateString('es-CO', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });

    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="720" viewBox="0 0 1100 720">
  <rect width="1100" height="720" fill="#f8fafc"/>
  <rect x="36" y="36" width="1028" height="648" rx="16" fill="#ffffff" stroke="#065f46" stroke-width="3"/>
  <rect x="54" y="54" width="992" height="612" rx="12" fill="none" stroke="#cbd5e1" stroke-width="1"/>
  <text x="550" y="130" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="600" fill="#065f46">GRANERO LA ECONOMÍA · PROGRAMA DE CAPACITACIÓN CONTABLE</text>
  <text x="550" y="195" text-anchor="middle" font-family="sans-serif" font-size="38" font-weight="700" fill="#0f172a">Constancia de Aprobación en Contabilidad Básica</text>
  <text x="550" y="255" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#475569">Se certifica que el/la colaborador(a)</text>
  <text x="550" y="325" text-anchor="middle" font-family="sans-serif" font-size="36" font-weight="700" fill="#065f46">${learner.replace(/[<>&"]/g, '')}</text>
  <text x="550" y="368" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#334155">Cargo: ${role.replace(/[<>&"]/g, '')}</text>
  <text x="550" y="430" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#334155">completó satisfactoriamente la capacitación y evaluación integral en procedimientos contables,</text>
  <text x="550" y="458" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#334155">clasificación de ingresos y gastos, arqueo de caja, control FIFO/PEPS y Excel básico.</text>
  <text x="550" y="530" text-anchor="middle" font-family="monospace" font-size="24" font-weight="700" fill="#0f172a">Calificación Final: ${scorePercent}% (${correctCount}/${FINAL_EXAM_QUESTIONS.length} aciertos)</text>
  <line x1="200" y1="600" x2="460" y2="600" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="330" y="626" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#475569">Granero La Economía · Administración</text>
  <line x1="640" y1="600" x2="900" y2="600" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="770" y="626" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#475569">Fecha: ${dateStr}</text>
</svg>`;

    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `constancia-contabilidad-${learner.toLowerCase().replace(/\s+/g, '-')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 no-print">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Indicadores de Eficacia y Efectividad · Evaluación de lo aprendido
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 mt-1 text-balance">
            Evaluación Final y Certificación
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Demuestra el dominio de los 6 módulos contables. El criterio de aprobación es igual o superior al 80% (10 de 12 respuestas correctas).
          </p>
        </div>
        <div className="text-left md:text-right shrink-0">
          <p className="text-xs text-slate-500">Preguntas respondidas</p>
          <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
            {answeredCount} / {FINAL_EXAM_QUESTIONS.length}
          </p>
        </div>
      </div>

      {/* Results & Certificate View */}
      {submitted && (
        <section className="space-y-6">
          <div
            className={`border rounded-xl p-6 sm:p-8 ${
              passed
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                  {passed ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>Evaluación aprobada · Competencia contable certificada</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-700" />
                      <span>Puntaje inferior al 80% · Repasa la cartilla y vuelve a intentarlo</span>
                    </>
                  )}
                </p>
                <h2 className="font-display text-3xl font-bold text-slate-900 mt-2 tabular-nums">
                  Resultado: {scorePercent}% ({correctCount} de {FINAL_EXAM_QUESTIONS.length})
                </h2>
                {diagnosticPercent !== null && (
                  <p className="text-sm text-slate-700 mt-1">
                    Comparativo frente al diagnóstico inicial ({diagnosticPercent}%):{' '}
                    <strong className="font-mono">
                      {scorePercent - diagnosticPercent >= 0
                        ? `+${scorePercent - diagnosticPercent} pts`
                        : `${scorePercent - diagnosticPercent} pts`}
                    </strong>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 no-print">
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Nueva Evaluación</span>
                </button>
                {passed && (
                  <>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Imprimir Constancia</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadCertificateSvg}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Descargar Constancia</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Area Breakdown */}
            <div className="mt-6 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {COMPETENCY_AREAS.map((area) => {
                const areaQs = FINAL_EXAM_QUESTIONS.filter((q) => q.area === area);
                const areaOk = areaQs.filter((q) => answers[q.id] === q.correctIndex).length;
                const areaPct = Math.round((areaOk / areaQs.length) * 100);
                return (
                  <div key={area} className="bg-white border border-slate-200 rounded-lg p-3.5">
                    <p className="text-xs text-slate-500 truncate">{area}</p>
                    <p className="font-mono text-lg font-semibold text-slate-900 mt-1 tabular-nums">
                      {areaOk}/{areaQs.length} ({areaPct}%)
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Printable Certificate Preview */}
          {passed && (
            <div className="bg-white border-2 border-emerald-800 rounded-xl p-8 sm:p-10 text-center space-y-4">
              <p className="text-xs font-semibold text-emerald-800">
                {GRANERO_INSTITUTIONAL.name.toUpperCase()} · {GRANERO_INSTITUTIONAL.academicContext}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Constancia de Capacitación en Contabilidad Básica
              </h3>
              <p className="text-sm text-slate-600">Se certifica que el/la colaborador(a):</p>
              <p className="font-display text-2xl font-bold text-emerald-800">
                {progress.learnerName.trim() || 'Colaborador Granero La Economía'}
              </p>
              <p className="text-xs text-slate-500">Cargo: {progress.learnerRole}</p>
              <p className="text-sm text-slate-700 max-w-2xl mx-auto leading-relaxed">
                Aprobó satisfactoriamente la evaluación de competencias contables básicas, clasificación de ingresos y gastos, arqueo de caja, control de inventarios FIFO/PEPS y registro en herramientas digitales de hoja de cálculo.
              </p>
              <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums pt-2">
                Calificación obtenida: {scorePercent}% ({correctCount} de {FINAL_EXAM_QUESTIONS.length} aciertos)
              </p>
            </div>
          )}
        </section>
      )}

      {/* Exam Questions */}
      <div className="space-y-5 no-print">
        {FINAL_EXAM_QUESTIONS.map((q, idx) => {
          const selected = answers[q.id];
          const isCorrect = selected === q.correctIndex;

          return (
            <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span>Pregunta {idx + 1} de {FINAL_EXAM_QUESTIONS.length}</span>
                <span>{q.area}</span>
              </div>

              <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 mt-2 leading-snug">
                {q.prompt}
              </h2>
              {q.scenario && (
                <p className="text-xs text-slate-500 mt-1">{q.scenario}</p>
              )}

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isPicked = selected === optIdx;
                  let style = 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100';

                  if (submitted) {
                    if (optIdx === q.correctIndex) {
                      style = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-medium';
                    } else if (isPicked && optIdx !== q.correctIndex) {
                      style = 'border-red-600 bg-red-50 text-red-950';
                    } else {
                      style = 'border-slate-200 bg-white text-slate-400';
                    }
                  } else if (isPicked) {
                    style = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-medium';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => onSelectAnswer(q.id, optIdx)}
                      className={`text-left px-4 py-3 text-sm rounded-lg border transition-colors flex items-start gap-2.5 ${style} ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span className="font-mono text-xs mt-0.5 text-slate-500 shrink-0">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-4 pt-3 border-t text-xs leading-relaxed flex items-start gap-2 ${
                    isCorrect
                      ? 'border-emerald-100 text-emerald-900'
                      : 'border-red-100 text-red-900'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <span>{q.explanation}</span>
                </div>
              )}
            </div>
          );
        })}

        {!submitted && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-500">
              {allAnswered
                ? 'Evaluación completa. Haz clic en finalizar para calificar y generar tu constancia.'
                : `Te faltan ${FINAL_EXAM_QUESTIONS.length - answeredCount} preguntas por responder.`}
            </p>
            <button
              type="button"
              disabled={!allAnswered}
              onClick={onSubmit}
              className={`px-6 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                allAnswered
                  ? 'bg-emerald-800 hover:bg-emerald-900 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              Finalizar y Calificar Evaluación
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
