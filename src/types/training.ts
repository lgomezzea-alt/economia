export type ViewId = 'inicio' | 'diagnostico' | 'cartilla' | 'simulador' | 'evaluacion';

export type CompetencyArea =
  | 'Conceptos Básicos'
  | 'Ingresos y Gastos'
  | 'Soportes y Caja'
  | 'Inventario FIFO y Mermas'
  | 'Excel Contable';

export interface Question {
  id: string;
  area: CompetencyArea;
  prompt: string;
  scenario?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CompetitivenessMetric {
  id: number;
  label: string;
  shortLabel: string;
  score: number;
}

export interface ProcessNode {
  id: string;
  title: string;
  phase: 'Proveedores' | 'Almacén' | 'Caja y Venta' | 'Control';
  description: string;
  accountingControl: string;
  qualityCheck: string;
}

export interface ModuleMiniItem {
  id: string;
  label: string;
  amount?: string;
  detail?: string;
  expectedCategory: string;
  feedback: string;
}

export interface TrainingModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  objective: string;
  applicationInGranero: string;
  keyPoints: {
    heading: string;
    body: string;
  }[];
  goldenRule: string;
  exerciseTitle: string;
  exerciseInstruction: string;
  exerciseCategories: string[];
  exerciseItems: ModuleMiniItem[];
}

export type LedgerCategory = 'Ingreso' | 'Costo de Mercancía' | 'Gasto Operativo' | 'Pérdida / Merma' | 'Irregularidad';

export interface LedgerTransaction {
  id: string;
  date: string;
  concept: string;
  supportDoc: string;
  amount: number;
  expectedCategory: LedgerCategory;
  assignedCategory?: LedgerCategory;
  note: string;
}

export interface LearnerProgress {
  learnerName: string;
  learnerRole: string;
  diagnosticAnswers: Record<string, number>;
  diagnosticSubmitted: boolean;
  completedModules: string[];
  moduleScores: Record<string, number>;
  ledgerCompleted: boolean;
  arqueoCompleted: boolean;
  excelChallengesDone: string[];
  finalAnswers: Record<string, number>;
  finalSubmitted: boolean;
  finalTimestamp?: string;
}
