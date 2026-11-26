import { CheckCircle2, AlertTriangle, RotateCcw, ArrowRight } from 'lucide-react';
import { COMPETITIVENESS_DATA, DIAGNOSTIC_QUESTIONS } from '../data/graneroContent';
import { ViewId } from '../types/training';

interface DiagnosticSectionProps {
  answers: Record<string, number>;
  submitted: boolean;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onSubmit: () => void;
  onReset: () => void;
  onNavigate: (view: ViewId) => void;
}

function CompetitivenessRadarChart() {
  const size = 340;
  const center = size / 2;
  const radius = 112;
  const levels = [1, 2, 3, 4, 5];
  const count = COMPETITIVENESS_DATA.length;

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (value / 5) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const polygonPoints = COMPETITIVENESS_DATA.map((item, idx) => {
    const pt = getPoint(idx, item.score);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Gráfico radial del Mapa de Competitividad de Granero La Economía"
      className="w-full max-w-[340px] mx-auto"
    >
      {levels.map((lvl) => {
        const ringPoints = COMPETITIVENESS_DATA.map((_, idx) => {
          const pt = getPoint(idx, lvl);
          return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
        }).join(' ');
        return (
          <polygon
            key={lvl}
            points={ringPoints}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        );
      })}

      {COMPETITIVENESS_DATA.map((item, idx) => {
        const outer = getPoint(idx, 5);
        const labelPt = getPoint(idx, 5.9);
        return (
          <g key={item.id}>
            <line
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
            <text
              x={labelPt.x}
              y={labelPt.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-600 text-[9px] font-medium"
            >
              {item.shortLabel}
            </text>
          </g>
        );
      })}

      <polygon
        points={polygonPoints}
        fill="rgba(5, 150, 105, 0.16)"
        stroke="#047857"
        strokeWidth="2"
      />

      {COMPETITIVENESS_DATA.map((item, idx) => {
        const pt = getPoint(idx, item.score);
        return (
          <circle
            key={item.id}
            cx={pt.x}
            cy={pt.y}
            r="3.2"
            fill="#065f46"
          />
        );
      })}
    </svg>
  );
}

export function DiagnosticSection({
  answers,
  submitted,
  onSelectAnswer,
  onSubmit,
  onReset,
  onNavigate,
}: DiagnosticSectionProps) {
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === DIAGNOSTIC_QUESTIONS.length;
  const correctCount = DIAGNOSTIC_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const percentage = Math.round((correctCount / DIAGNOSTIC_QUESTIONS.length) * 100);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Objetivo Específico 1 · Evaluación inicial de brechas contables
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 mt-1 text-balance">
            Diagnóstico de Conocimientos Contables
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Responde las 6 situaciones basadas en la operación real de Granero La Economía para identificar qué temas de la cartilla debes reforzar prioritariamente.
          </p>
        </div>

        <div className="text-left md:text-right shrink-0">
          <p className="text-xs text-slate-500">Progreso de respuesta</p>
          <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
            {answeredCount} / {DIAGNOSTIC_QUESTIONS.length}
          </p>
        </div>
      </div>

      {/* Two-zone layout: Left Diagnostic Quiz, Right Competitiveness Context */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          {submitted && (
            <div
              className={`border rounded-xl p-6 ${
                percentage >= 70
                  ? 'bg-emerald-50 border-emerald-200'
                  : 'bg-amber-50 border-amber-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                    {percentage >= 70 ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span>Base sólida detectada</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-amber-700" />
                        <span>Se requiere refuerzo en procedimientos contables</span>
                      </>
                    )}
                  </p>
                  <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
                    Resultado diagnóstico: {correctCount} de {DIAGNOSTIC_QUESTIONS.length} ({percentage}%)
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reintentar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('cartilla')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <span>Ir a la Cartilla</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
            const selected = answers[q.id];
            const isCorrect = selected === q.correctIndex;

            return (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>Pregunta {idx + 1} de {DIAGNOSTIC_QUESTIONS.length}</span>
                  <span>{q.area}</span>
                </div>
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 mt-2 leading-snug">
                  {q.prompt}
                </h2>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = selected === optIdx;
                    let optionStyle = 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100';

                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        optionStyle = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-medium';
                      } else if (isPicked && optIdx !== q.correctIndex) {
                        optionStyle = 'border-red-600 bg-red-50 text-red-950';
                      } else {
                        optionStyle = 'border-slate-200 bg-white text-slate-500';
                      }
                    } else if (isPicked) {
                      optionStyle = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-medium';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => onSelectAnswer(q.id, optIdx)}
                        className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors flex items-start gap-3 ${optionStyle} ${
                          submitted ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span className="font-mono text-xs mt-0.5 shrink-0 text-slate-500">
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
            <div className="flex items-center justify-between gap-4 pt-2">
              <p className="text-xs text-slate-500">
                {allAnswered
                  ? 'Todas las preguntas respondidas. Puedes finalizar el diagnóstico.'
                  : `Faltan ${DIAGNOSTIC_QUESTIONS.length - answeredCount} preguntas por responder.`}
              </p>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={onSubmit}
                className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  allAnswered
                    ? 'bg-emerald-800 hover:bg-emerald-900 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                Calcular Diagnóstico
              </button>
            </div>
          )}
        </div>

        {/* Right column: Mapa de Competitividad */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900">
              Mapa de Competitividad Actual
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Línea base levantada en Granero La Economía (escala 1,00 a 5,00 · promedio general: 3,22).
            </p>
          </div>

          <CompetitivenessRadarChart />

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="text-left py-2 font-semibold">Competencia</th>
                  <th className="text-right py-2 font-semibold">Calificación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPETITIVENESS_DATA.map((item) => {
                  const isFocusArea = item.id === 2 || item.id === 8 || item.id === 9;
                  return (
                    <tr key={item.id} className={isFocusArea ? 'bg-emerald-50/50' : ''}>
                      <td className="py-2 text-slate-700">
                        <span className="font-mono text-slate-400 mr-2 tabular-nums">
                          {String(item.id).padStart(2, '0')}
                        </span>
                        <span className={isFocusArea ? 'font-semibold text-slate-900' : ''}>
                          {item.label}
                        </span>
                      </td>
                      <td className="py-2 text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {item.score.toFixed(2).replace('.', ',')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-200">
                  <td className="py-2.5 font-semibold text-slate-900">Calificación total</td>
                  <td className="py-2.5 text-right font-mono font-bold text-emerald-800 tabular-nums">
                    3,22
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </aside>
      </div>
    </div>
  );
}
