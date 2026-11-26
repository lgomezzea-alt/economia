import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Plus,
  RotateCcw,
  FileSpreadsheet,
  Calculator,
  BookMarked,
} from 'lucide-react';
import {
  CASH_DENOMINATIONS,
  INITIAL_LEDGER_TRANSACTIONS,
  formatCOP,
} from '../data/graneroContent';
import { LedgerCategory, LedgerTransaction } from '../types/training';

interface SimulatorSectionProps {
  ledgerCompleted: boolean;
  arqueoCompleted: boolean;
  excelChallengesDone: string[];
  onCompleteLedger: () => void;
  onCompleteArqueo: () => void;
  onCompleteExcelChallenge: (challengeId: string) => void;
}

type SimulatorTab = 'libro' | 'arqueo' | 'excel';

const LEDGER_CATEGORIES: LedgerCategory[] = [
  'Ingreso',
  'Costo de Mercancía',
  'Gasto Operativo',
  'Pérdida / Merma',
  'Irregularidad',
];

interface ExcelRow {
  producto: string;
  costo: number;
  precioVenta: number;
  vendidas: number;
  stockActual: number;
  stockMin: number;
}

const INITIAL_EXCEL_ROWS: ExcelRow[] = [
  { producto: 'Arroz Diana 500g', costo: 2100, precioVenta: 2800, vendidas: 42, stockActual: 18, stockMin: 20 },
  { producto: 'Aceite Vegetal 1L', costo: 7800, precioVenta: 9600, vendidas: 19, stockActual: 24, stockMin: 12 },
  { producto: 'Leche Entera 1L', costo: 3400, precioVenta: 4300, vendidas: 35, stockActual: 8, stockMin: 15 },
  { producto: 'Huevos AA x30', costo: 14500, precioVenta: 17500, vendidas: 14, stockActual: 10, stockMin: 10 },
  { producto: 'Café Molido 250g', costo: 8200, precioVenta: 10500, vendidas: 16, stockActual: 15, stockMin: 8 },
];

export function SimulatorSection({
  ledgerCompleted,
  arqueoCompleted,
  excelChallengesDone,
  onCompleteLedger,
  onCompleteArqueo,
  onCompleteExcelChallenge,
}: SimulatorSectionProps) {
  const [activeTab, setActiveTab] = useState<SimulatorTab>('libro');

  // Tab 1: Libro Diario state
  const [transactions, setTransactions] = useState<LedgerTransaction[]>(
    INITIAL_LEDGER_TRANSACTIONS
  );
  const [ledgerChecked, setLedgerChecked] = useState(false);
  const [newConcept, setNewConcept] = useState('');
  const [newSupport, setNewSupport] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState<LedgerCategory>('Ingreso');

  const handleAssignLedgerCategory = (id: string, cat: LedgerCategory) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, assignedCategory: cat } : tx))
    );
  };

  const handleAddCustomTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(newAmount.replace(/[^\d]/g, ''));
    if (!newConcept.trim() || !numericAmount || numericAmount <= 0) return;

    const customTx: LedgerTransaction = {
      id: `custom-${Date.now()}`,
      date: '2026-11-26',
      concept: newConcept.trim(),
      supportDoc: newSupport.trim() || 'Registro manual',
      amount: numericAmount,
      expectedCategory: newCategory,
      assignedCategory: newCategory,
      note: 'Operación agregada manualmente por el colaborador.',
    };
    setTransactions((prev) => [...prev, customTx]);
    setNewConcept('');
    setNewSupport('');
    setNewAmount('');
  };

  const handleVerifyLedger = () => {
    setLedgerChecked(true);
    const coreTxs = transactions.filter((t) => !t.id.startsWith('custom-'));
    const allCorrect = coreTxs.every((t) => t.assignedCategory === t.expectedCategory);
    if (allCorrect) {
      onCompleteLedger();
    }
  };

  const ledgerSummary = useMemo(() => {
    return transactions.reduce(
      (acc, tx) => {
        const cat = tx.assignedCategory;
        if (cat === 'Ingreso') acc.ingresos += tx.amount;
        else if (cat === 'Costo de Mercancía') acc.costos += tx.amount;
        else if (cat === 'Gasto Operativo') acc.gastos += tx.amount;
        else if (cat === 'Pérdida / Merma') acc.mermas += tx.amount;
        else if (cat === 'Irregularidad') acc.irregularidades += tx.amount;
        return acc;
      },
      { ingresos: 0, costos: 0, gastos: 0, mermas: 0, irregularidades: 0 }
    );
  }, [transactions]);

  const utilidadNeta =
    ledgerSummary.ingresos -
    ledgerSummary.costos -
    ledgerSummary.gastos -
    ledgerSummary.mermas;

  // Tab 2: Arqueo de Caja state
  // Scenario: Base inicial $120.000 + Ventas en efectivo $585.000 - Egreso autorizado con recibo (domicilio) $25.000 = $680.000 esperado.
  const expectedBase = 120000;
  const expectedSalesCash = 585000;
  const expectedAuthorizedOutflow = 25000;
  const expectedCashTotal = expectedBase + expectedSalesCash - expectedAuthorizedOutflow; // $680.000

  const [billCounts, setBillCounts] = useState<Record<number, number>>({
    100000: 2,
    50000: 5,
    20000: 6,
    10000: 8,
    5000: 4,
    2000: 5,
    1000: 0,
    500: 0,
    200: 0,
    100: 0,
  });
  const [arqueoObservation, setArqueoObservation] = useState('');
  const [arqueoChecked, setArqueoChecked] = useState(false);

  const countedCashTotal = useMemo(() => {
    return CASH_DENOMINATIONS.reduce(
      (sum, d) => sum + d.value * (billCounts[d.value] || 0),
      0
    );
  }, [billCounts]);

  const cashDifference = countedCashTotal - expectedCashTotal;

  const handleBillCountChange = (denom: number, raw: string) => {
    const parsed = Math.max(0, Math.min(999, Number(raw.replace(/[^\d]/g, '')) || 0));
    setBillCounts((prev) => ({ ...prev, [denom]: parsed }));
    setArqueoChecked(false);
  };

  const handleSubmitArqueo = () => {
    setArqueoChecked(true);
    if (cashDifference === 0) {
      onCompleteArqueo();
    }
  };

  // Tab 3: Interactive Excel Lab state
  const [excelRows, setExcelRows] = useState<ExcelRow[]>(INITIAL_EXCEL_ROWS);
  const [formulaMargin, setFormulaMargin] = useState('=C2-B2');
  const [formulaAlert, setFormulaAlert] = useState('=SI(E2<=F2;"PEDIR";"OK")');
  const [formulaTotalSales, setFormulaTotalSales] = useState('=SUMA(G2:G6)');
  const [excelFeedback, setExcelFeedback] = useState<Record<string, { ok: boolean; msg: string }>>({});

  const computedExcelRows = useMemo(() => {
    return excelRows.map((row) => {
      const gananciaUnit = row.precioVenta - row.costo;
      const ventaTotal = row.precioVenta * row.vendidas;
      const alerta = row.stockActual <= row.stockMin ? 'PEDIR' : 'OK';
      return { ...row, gananciaUnit, ventaTotal, alerta };
    });
  }, [excelRows]);

  const grandTotalSales = computedExcelRows.reduce((s, r) => s + r.ventaTotal, 0);

  const handleUpdateStock = (index: number, newStock: number) => {
    setExcelRows((prev) =>
      prev.map((row, idx) => (idx === index ? { ...row, stockActual: Math.max(0, newStock) } : row))
    );
  };

  const validateFormulaChallenge = (challengeId: string) => {
    const normalize = (s: string) => s.trim().toUpperCase().replace(/\s+/g, '').replace(/,/g, ';');

    if (challengeId === 'ch-margin') {
      const val = normalize(formulaMargin);
      const isOk = val === '=C2-B2';
      setExcelFeedback((prev) => ({
        ...prev,
        [challengeId]: isOk
          ? {
              ok: true,
              msg: `Fórmula válida: ${formatCOP(excelRows[0].precioVenta - excelRows[0].costo)} de ganancia por unidad de Arroz Diana.`,
            }
          : {
              ok: false,
              msg: 'Revisa la fórmula: Precio de Venta está en C2 y Costo en B2. Usa =C2-B2.',
            },
      }));
      if (isOk) onCompleteExcelChallenge(challengeId);
    }

    if (challengeId === 'ch-alert') {
      const val = normalize(formulaAlert);
      const isOk =
        val === '=SI(E2<=F2;"PEDIR";"OK")' ||
        val === '=SI(E2<F2;"PEDIR";"OK")' ||
        val === '=IF(E2<=F2;"PEDIR";"OK")' ||
        val === '=IF(E2<F2;"PEDIR";"OK")';
      setExcelFeedback((prev) => ({
        ...prev,
        [challengeId]: isOk
          ? {
              ok: true,
              msg: 'Fórmula condicional válida: detecta automáticamente cuándo el stock actual (E2) alcanza el mínimo (F2).',
            }
          : {
              ok: false,
              msg: 'Usa =SI(E2<=F2;"PEDIR";"OK") comparando Stock Actual (E2) contra Stock Mínimo (F2).',
            },
      }));
      if (isOk) onCompleteExcelChallenge(challengeId);
    }

    if (challengeId === 'ch-sum') {
      const val = normalize(formulaTotalSales);
      const isOk = val === '=SUMA(G2:G6)' || val === '=SUM(G2:G6)';
      setExcelFeedback((prev) => ({
        ...prev,
        [challengeId]: isOk
          ? {
              ok: true,
              msg: `Fórmula válida: totaliza ${formatCOP(grandTotalSales)} en ventas de los 5 productos.`,
            }
          : {
              ok: false,
              msg: 'Para sumar toda la columna Venta Total desde la fila 2 hasta la 6, usa =SUMA(G2:G6).',
            },
      }));
      if (isOk) onCompleteExcelChallenge(challengeId);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Formación Práctica · Aplicación directa en operaciones del Granero La Economía
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 mt-1 text-balance">
            Simulador Contable y Laboratorio Excel
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Practica la clasificación del libro diario, ejecuta un arqueo de caja al cierre del turno y automatiza cálculos de inventario en hoja de cálculo.
          </p>
        </div>

        {/* Segmented Tab Controls */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('libro')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'libro'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" />
            <span>Libro Diario</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('arqueo')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'arqueo'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Arqueo de Caja</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('excel')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'excel'
                ? 'bg-white text-slate-900 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Excel Contable</span>
          </button>
        </div>
      </div>

      {/* TAB 1: LIBRO DIARIO */}
      {activeTab === 'libro' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Total Ingresos</p>
              <p className="font-mono text-xl font-semibold text-emerald-800 mt-1 tabular-nums">
                {formatCOP(ledgerSummary.ingresos)}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Costos de Mercancía</p>
              <p className="font-mono text-xl font-semibold text-slate-900 mt-1 tabular-nums">
                {formatCOP(ledgerSummary.costos)}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Gastos y Mermas</p>
              <p className="font-mono text-xl font-semibold text-amber-700 mt-1 tabular-nums">
                {formatCOP(ledgerSummary.gastos + ledgerSummary.mermas)}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Utilidad Neta Calculada</p>
              <p
                className={`font-mono text-xl font-semibold mt-1 tabular-nums ${
                  utilidadNeta >= 0 ? 'text-emerald-800' : 'text-red-700'
                }`}
              >
                {formatCOP(utilidadNeta)}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Registro y Clasificación de Operaciones del Día
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Asigna la categoría contable correcta a cada movimiento del Granero y verifica el estado de resultados.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {ledgerCompleted && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Taller aprobado</span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleVerifyLedger}
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  Validar Clasificación
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Concepto de operación</th>
                    <th className="text-left py-3 px-4 font-semibold">Soporte</th>
                    <th className="text-right py-3 px-4 font-semibold">Valor</th>
                    <th className="text-left py-3 px-4 font-semibold">Clasificación contable</th>
                    {ledgerChecked && <th className="text-left py-3 px-4 font-semibold">Revisión</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {transactions.map((tx) => {
                    const isCorrect = tx.assignedCategory === tx.expectedCategory;
                    return (
                      <tr key={tx.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 text-slate-900 font-medium">{tx.concept}</td>
                        <td className="py-3.5 px-4 text-xs font-mono text-slate-500 whitespace-nowrap">
                          {tx.supportDoc}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                          {formatCOP(tx.amount)}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            aria-label={`Clasificar ${tx.concept}`}
                            value={tx.assignedCategory ?? ''}
                            onChange={(e) =>
                              handleAssignLedgerCategory(tx.id, e.target.value as LedgerCategory)
                            }
                            className="w-full min-w-[180px] px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-2 focus:outline-emerald-700"
                          >
                            <option value="" disabled>
                              Seleccionar categoría...
                            </option>
                            {LEDGER_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </td>
                        {ledgerChecked && (
                          <td className="py-3.5 px-4 text-xs">
                            {isCorrect ? (
                              <span className="inline-flex items-center gap-1 text-emerald-800 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                <span>Correcto</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-red-700 font-medium">
                                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                                <span>Esperado: {tx.expectedCategory}</span>
                              </span>
                            )}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Add custom transaction bar */}
            <form
              onSubmit={handleAddCustomTransaction}
              className="p-6 bg-slate-50 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
            >
              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Agregar nueva operación de práctica
                </label>
                <input
                  type="text"
                  value={newConcept}
                  onChange={(e) => setNewConcept(e.target.value)}
                  placeholder="Ej. Pago servicio de agua"
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Documento soporte
                </label>
                <input
                  type="text"
                  value={newSupport}
                  onChange={(e) => setNewSupport(e.target.value)}
                  placeholder="Ej. Recibo #CE-092"
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Valor COP</label>
                <input
                  type="number"
                  min={100}
                  step={100}
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="45000"
                  className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-lg"
                />
              </div>
              <div className="sm:col-span-3 flex items-center gap-2">
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as LedgerCategory)}
                  className="flex-1 px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                >
                  {LEDGER_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Registrar</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: ARQUEO DE CAJA */}
      {activeTab === 'arqueo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="pb-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Conteo Físico de Efectivo (Cierre de Turno)
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Ajusta las cantidades de billetes y monedas hasta cuadrar exactamente con el saldo esperado en sistema ({formatCOP(expectedCashTotal)}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBillCounts({
                    100000: 0,
                    50000: 0,
                    20000: 0,
                    10000: 0,
                    5000: 0,
                    2000: 0,
                    1000: 0,
                    500: 0,
                    200: 0,
                    100: 0,
                  });
                  setArqueoChecked(false);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Poner en cero</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {CASH_DENOMINATIONS.map((denom) => {
                const qty = billCounts[denom.value] || 0;
                const subtotal = qty * denom.value;
                return (
                  <div
                    key={denom.value}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <span className="text-sm text-slate-800 font-medium">{denom.label}</span>
                    <div className="flex items-center gap-4">
                      <input
                        type="number"
                        min={0}
                        max={999}
                        aria-label={`Cantidad de ${denom.label}`}
                        value={qty}
                        onChange={(e) => handleBillCountChange(denom.value, e.target.value)}
                        className="w-20 px-2.5 py-1.5 text-sm font-mono text-right bg-slate-50 border border-slate-200 rounded-lg tabular-nums"
                      />
                      <span className="w-28 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {formatCOP(subtotal)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-slate-900 pb-4 border-b border-slate-200">
              Conciliación Sistema vs. Físico
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Base inicial de caja</span>
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatCOP(expectedBase)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">(+) Ventas en efectivo del turno</span>
                <span className="font-mono font-medium text-emerald-800 tabular-nums">
                  {formatCOP(expectedSalesCash)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">(-) Egreso autorizado (Recibo #CE-044)</span>
                <span className="font-mono font-medium text-red-700 tabular-nums">
                  -{formatCOP(expectedAuthorizedOutflow)}
                </span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between font-semibold">
                <span className="text-slate-900">Saldo esperado en sistema</span>
                <span className="font-mono text-slate-900 tabular-nums">
                  {formatCOP(expectedCashTotal)}
                </span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-slate-900">Total efectivo contado</span>
                <span className="font-mono text-emerald-800 tabular-nums">
                  {formatCOP(countedCashTotal)}
                </span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                <span className="font-semibold text-slate-900">Diferencia de arqueo</span>
                <span
                  className={`font-mono text-base font-bold tabular-nums ${
                    cashDifference === 0
                      ? 'text-emerald-800'
                      : cashDifference > 0
                      ? 'text-amber-700'
                      : 'text-red-700'
                  }`}
                >
                  {cashDifference === 0
                    ? '$0 (Cuadre exacto)'
                    : cashDifference > 0
                    ? `+${formatCOP(cashDifference)} (Sobrante)`
                    : `${formatCOP(cashDifference)} (Faltante)`}
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="arqueo-obs"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Observación de cierre (obligatoria si hay diferencia)
              </label>
              <textarea
                id="arqueo-obs"
                rows={3}
                value={arqueoObservation}
                onChange={(e) => setArqueoObservation(e.target.value)}
                placeholder="Ej. Efectivo verificado sin préstamos de caja ni billetes falsos."
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <button
              type="button"
              onClick={handleSubmitArqueo}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer"
            >
              Registrar Arqueo de Caja
            </button>

            {(arqueoChecked || arqueoCompleted) && (
              <div
                className={`p-4 rounded-lg border text-xs flex items-start gap-2 ${
                  cashDifference === 0
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {cashDifference === 0 ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Arqueo exacto registrado. El efectivo físico coincide al 100% con el sistema de ventas y soportes.
                    </span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      Aún hay una diferencia de {formatCOP(Math.abs(cashDifference))}. Ajusta las denominaciones del conteo para lograr el cuadre exacto de $680.000.
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: EXCEL CONTABLE */}
      {activeTab === 'excel' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Plantilla de Inventario y Ventas en Excel — Granero La Economía
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Modifica el Stock Actual en la columna E para observar cómo cambia en tiempo real la alerta de pedido (=SI).
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                Retos completados: {excelChallengesDone.length} / 3
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 font-mono">
                    <th className="py-2.5 px-3 text-center border-r border-slate-200 w-10">#</th>
                    <th className="py-2.5 px-3 text-left border-r border-slate-200">A · Producto</th>
                    <th className="py-2.5 px-3 text-right border-r border-slate-200">B · Costo Unit.</th>
                    <th className="py-2.5 px-3 text-right border-r border-slate-200">C · Precio Venta</th>
                    <th className="py-2.5 px-3 text-right border-r border-slate-200">D · Ganancia (=C-B)</th>
                    <th className="py-2.5 px-3 text-right border-r border-slate-200">E · Stock Actual</th>
                    <th className="py-2.5 px-3 text-right border-r border-slate-200">F · Stock Mín.</th>
                    <th className="py-2.5 px-3 text-right border-r border-slate-200">G · Venta Total</th>
                    <th className="py-2.5 px-3 text-center">H · Alerta (=SI)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {computedExcelRows.map((row, idx) => (
                    <tr key={row.producto} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 text-center font-mono text-slate-400 border-r border-slate-200 bg-slate-50">
                        {idx + 2}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-900 border-r border-slate-200">
                        {row.producto}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-slate-700 tabular-nums border-r border-slate-200">
                        {formatCOP(row.costo)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-slate-700 tabular-nums border-r border-slate-200">
                        {formatCOP(row.precioVenta)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-emerald-800 tabular-nums border-r border-slate-200">
                        {formatCOP(row.gananciaUnit)}
                      </td>
                      <td className="py-2 px-3 text-right border-r border-slate-200">
                        <input
                          type="number"
                          min={0}
                          aria-label={`Stock actual de ${row.producto}`}
                          value={row.stockActual}
                          onChange={(e) => handleUpdateStock(idx, Number(e.target.value) || 0)}
                          className="w-16 px-2 py-1 text-right font-mono bg-emerald-50/50 border border-emerald-200 rounded text-slate-900 tabular-nums"
                        />
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-slate-600 tabular-nums border-r border-slate-200">
                        {row.stockMin}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-slate-900 tabular-nums border-r border-slate-200">
                        {formatCOP(row.ventaTotal)}
                      </td>
                      <td className="py-2.5 px-3 text-center font-mono font-semibold">
                        {row.alerta === 'PEDIR' ? (
                          <span className="text-amber-700">PEDIR</span>
                        ) : (
                          <span className="text-emerald-800">OK</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50 border-t border-slate-200 font-semibold">
                    <td colSpan={7} className="py-3 px-4 text-right text-slate-700">
                      Total Ventas (=SUMA(G2:G6))
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-emerald-800 tabular-nums">
                      {formatCOP(grandTotalSales)}
                    </td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* 3 Guided Excel Formula Challenges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <p className="text-xs font-semibold text-slate-500">Reto 1 · Margen Unitario</p>
              <h3 className="font-display text-base font-semibold text-slate-900">
                Calcula la ganancia en D2
              </h3>
              <p className="text-xs text-slate-600">
                Escribe la fórmula para restar el Costo (B2) al Precio de Venta (C2).
              </p>
              <input
                type="text"
                value={formulaMargin}
                onChange={(e) => setFormulaMargin(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg"
              />
              <button
                type="button"
                onClick={() => validateFormulaChallenge('ch-margin')}
                className="w-full py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Probar fórmula
              </button>
              {excelFeedback['ch-margin'] && (
                <p
                  className={`text-xs ${
                    excelFeedback['ch-margin'].ok ? 'text-emerald-800' : 'text-red-700'
                  }`}
                >
                  {excelFeedback['ch-margin'].msg}
                </p>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <p className="text-xs font-semibold text-slate-500">Reto 2 · Alerta Mínimo/Máximo</p>
              <h3 className="font-display text-base font-semibold text-slate-900">
                Configura la alerta en H2
              </h3>
              <p className="text-xs text-slate-600">
                Usa la función condicional =SI para mostrar &quot;PEDIR&quot; cuando E2 sea menor o igual a F2.
              </p>
              <input
                type="text"
                value={formulaAlert}
                onChange={(e) => setFormulaAlert(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg"
              />
              <button
                type="button"
                onClick={() => validateFormulaChallenge('ch-alert')}
                className="w-full py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Probar fórmula
              </button>
              {excelFeedback['ch-alert'] && (
                <p
                  className={`text-xs ${
                    excelFeedback['ch-alert'].ok ? 'text-emerald-800' : 'text-red-700'
                  }`}
                >
                  {excelFeedback['ch-alert'].msg}
                </p>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <p className="text-xs font-semibold text-slate-500">Reto 3 · Totalizador</p>
              <h3 className="font-display text-base font-semibold text-slate-900">
                Suma las ventas (G2:G6)
              </h3>
              <p className="text-xs text-slate-600">
                Aplica la función de suma para totalizar la columna G de ventas.
              </p>
              <input
                type="text"
                value={formulaTotalSales}
                onChange={(e) => setFormulaTotalSales(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg"
              />
              <button
                type="button"
                onClick={() => validateFormulaChallenge('ch-sum')}
                className="w-full py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Probar fórmula
              </button>
              {excelFeedback['ch-sum'] && (
                <p
                  className={`text-xs ${
                    excelFeedback['ch-sum'].ok ? 'text-emerald-800' : 'text-red-700'
                  }`}
                >
                  {excelFeedback['ch-sum'].msg}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
