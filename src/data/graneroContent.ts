import {
  CompetitivenessMetric,
  LedgerTransaction,
  ProcessNode,
  Question,
  TrainingModule,
} from '../types/training';

export const GRANERO_INSTITUTIONAL = {
  name: 'Granero La Economía',
  projectTitle: 'Plan de Capacitación y Evaluación en Contabilidad Básica',
  academicContext: 'Centro de Servicios y Gestión Empresarial · Tecnología en Gestión Empresarial · Ficha 3409041 (2026)',
  authors: 'Salomé Acevedo Marín · Julián Andrés Henao Castaño · Maritza Montoya Acevedo',
  mission:
    'Satisfacer las necesidades de abastecimiento de la comunidad mediante la comercialización de productos de excelente calidad, amplia variedad y precios competitivos, brindando un servicio cálido, oportuno y personalizado apoyado en una gestión eficiente y orientada al mejoramiento continuo.',
  vision2030:
    'Para el año 2030, ser reconocida como la tienda de barrio líder en la comunidad, destacándose por la excelencia en el servicio al cliente, la calidad y variedad de sus productos, la innovación, la eficiencia en su gestión y el compromiso con el desarrollo sostenible.',
  centralProblem:
    'El Granero La Economía presenta dificultades para tomar decisiones financieras oportunas debido a la falta de capacitación del personal en procesos contables básicos, registro de ingresos y gastos, organización de soportes y manejo de herramientas digitales.',
  theoreticalFoundation:
    'Fundamentado en la Teoría del Capital Humano de Gary Becker (1964), que concibe la capacitación en el trabajo como una inversión directa en las competencias del personal para reducir errores y fortalecer la sostenibilidad del negocio.',
};

export const COMPETITIVENESS_DATA: CompetitivenessMetric[] = [
  { id: 1, label: 'Dirigir el talento', shortLabel: 'Talento', score: 3.4 },
  { id: 2, label: 'Controlar inventarios', shortLabel: 'Inventarios', score: 3.8 },
  { id: 3, label: 'Administrar la S.O (SG-SST)', shortLabel: 'SG-SST', score: 1.0 },
  { id: 4, label: 'Organizar eventos', shortLabel: 'Eventos', score: 1.0 },
  { id: 5, label: 'Mejoramiento organizacional', shortLabel: 'Mejora Org.', score: 1.0 },
  { id: 6, label: 'Generar propuestas', shortLabel: 'Propuestas', score: 4.6 },
  { id: 7, label: 'Facilitar el servicio al cliente', shortLabel: 'Servicio', score: 4.8 },
  { id: 8, label: 'Procesar la información', shortLabel: 'Información', score: 3.2 },
  { id: 9, label: 'Contabilizar operaciones', shortLabel: 'Contabilizar', score: 3.8 },
  { id: 10, label: 'Proponer alternativas', shortLabel: 'Alternativas', score: 3.8 },
  { id: 11, label: 'Proyectar el mercado', shortLabel: 'Mercado', score: 4.6 },
  { id: 12, label: 'Planear actividades', shortLabel: 'Planeación', score: 3.6 },
];

export const PROCESS_MAP_NODES: ProcessNode[] = [
  {
    id: 'recepcion',
    title: '01. Recepción y Revisión',
    phase: 'Proveedores',
    description: 'Verificación física de cantidades, empaques intactos y fechas de vencimiento al recibir pedidos.',
    accountingControl: 'Exigir siempre factura o remisión antes de firmar. Si hay productos dañados o por vencer (<15 días), rechazar y registrar acta de devolución.',
    qualityCheck: '¿Cuenta los productos antes de firmar? ¿Verifica empaques y fechas?',
  },
  {
    id: 'almacenamiento',
    title: '02. Almacenamiento FIFO',
    phase: 'Almacén',
    description: 'Ubicación por categorías (aseo separado de alimentos), precios visibles y rotación PEPS / FIFO.',
    accountingControl: 'Registrar ingreso inmediato al inventario del sistema o tabla Excel y marcar alertas de stock mínimo y máximo.',
    qualityCheck: '¿Coloca al frente lo que vence primero (FIFO)? ¿Anota producto vencido retirado?',
  },
  {
    id: 'venta',
    title: '03. Venta y Cobro',
    phase: 'Caja y Venta',
    description: 'Atención cordial, lectura en caja, confirmación del total al cliente y entrega de tiquete o factura.',
    accountingControl: 'Registrar cada venta sin excepción, revisar autenticidad de billetes, contar vueltas en voz alta y jamás prestar dinero de la caja.',
    qualityCheck: '¿Registra cada venta en sistema o papel? ¿Entrega factura después del pago?',
  },
  {
    id: 'arqueo',
    title: '04. Arqueo y Ajuste',
    phase: 'Control',
    description: 'Conteo de efectivo al cierre del turno, conciliación con reportes de venta y auditoría semanal de inventario.',
    accountingControl: 'Cuadrar Base + Ventas - Egresos autorizados contra efectivo físico. Actualizar registros contables y reportar diferencias o mermas.',
    qualityCheck: '¿Cuenta la caja al final del turno? ¿Participa en conteos semanales físico vs. sistema?',
  },
];

export const DIAGNOSTIC_QUESTIONS: Question[] = [
  {
    id: 'diag-1',
    area: 'Conceptos Básicos',
    prompt: '¿Por qué es un error mezclar el dinero de la caja del Granero La Economía con gastos personales del dueño o préstamos a empleados?',
    options: [
      'Porque impide conocer si el negocio realmente genera ganancias o pérdidas y desordena el arqueo.',
      'Porque solo es permitido hacerlo los fines de semana cuando hay más ventas.',
      'Porque los proveedores no aceptan billetes pequeños en los pagos.',
      'No es un error si se recuerda mentalmente cuánto se sacó.',
    ],
    correctIndex: 0,
    explanation:
      'El principio de entidad contable exige separar las finanzas personales de las del negocio. Prestar dinero de caja altera el cuadre diario y oculta la rentabilidad real.',
  },
  {
    id: 'diag-2',
    area: 'Ingresos y Gastos',
    prompt: 'Cuando el granero paga el recibo de energía eléctrica del local por $240.000, ¿cómo debe clasificarse esa operación?',
    options: [
      'Como un ingreso operacional porque mantiene abiertas las neveras.',
      'Como un gasto operativo necesario para el funcionamiento del establecimiento.',
      'Como una merma de inventario.',
      'Como un activo fijo del negocio.',
    ],
    correctIndex: 1,
    explanation:
      'Los servicios públicos, el arriendo y el transporte son disminuciones de beneficios económicos necesarias para operar: corresponden a Gastos Operativos.',
  },
  {
    id: 'diag-3',
    area: 'Soportes y Caja',
    prompt: 'Llega un proveedor con 20 pacas de arroz, pero 2 tienen el empaque roto y 3 vencen en menos de 10 días. ¿Qué procedimiento debe seguirse?',
    options: [
      'Firmar la remisión completa y luego llamar al proveedor la próxima semana.',
      'Recibir todo para no perder el surtido y ponerlo en promoción inmediata.',
      'No firmar conformidad total: rechazar las unidades dañadas o próximas a vencer, registrar la novedad en la remisión y conservar soporte.',
      'Pagar en efectivo sin factura para obtener un descuento rápido.',
    ],
    correctIndex: 2,
    explanation:
      'Solo se firma la remisión después de revisar cantidades, empaques y vencimientos. Toda devolución debe quedar soportada por escrito para ajustar la factura.',
  },
  {
    id: 'diag-4',
    area: 'Inventario FIFO y Mermas',
    prompt: 'En la estantería quedan 4 bolsas de leche que vencen en 5 días y llega un lote nuevo que vence en 30 días. Según el método FIFO/PEPS, ¿qué debe hacer?',
    options: [
      'Colocar el lote nuevo adelante porque tiene mejor presentación.',
      'Dejar las 4 bolsas antiguas al frente para que salgan primero y ubicar el lote nuevo detrás.',
      'Mezclar ambos lotes al azar sin revisar fechas.',
      'Retirar inmediatamente las 4 bolsas antiguas como pérdida aunque estén vigentes.',
    ],
    correctIndex: 1,
    explanation:
      'FIFO/PEPS (Primero en Entrar / Vencer, Primero en Salir) asegura que los productos más próximos a vencer se exhiban adelante para evitar pérdidas por vencimiento.',
  },
  {
    id: 'diag-5',
    area: 'Soportes y Caja',
    prompt: 'Al finalizar el turno, la base inicial era $100.000, las ventas en efectivo sumaron $450.000 y hubo un pago autorizado con recibo por $30.000. ¿Cuánto efectivo debe haber en caja?',
    options: ['$550.000', '$580.000', '$520.000', '$420.000'],
    correctIndex: 2,
    explanation: 'Arqueo esperado = Base ($100.000) + Ventas en efectivo ($450.000) - Egresos soportados ($30.000) = $520.000.',
  },
  {
    id: 'diag-6',
    area: 'Excel Contable',
    prompt: 'En una tabla de Excel de inventario donde la columna C tiene el "Stock Actual" y la columna D tiene el "Stock Mínimo", ¿qué fórmula alerta automáticamente cuando falta mercancía?',
    options: [
      '=SUMA(C2:D2)',
      '=SI(C2<=D2;"PEDIR";"OK")',
      '=PROMEDIO(C2;D2)',
      '=CONTAR(C2:D2)',
    ],
    correctIndex: 1,
    explanation: 'La función condicional =SI(C2<=D2;"PEDIR";"OK") evalúa si el inventario actual llegó al mínimo y emite una alerta automática de reabastecimiento.',
  },
];

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'mod-1',
    number: '01',
    title: 'Conceptos Básicos de Contabilidad',
    subtitle: 'Fundamentos, ecuación patrimonial y separación de finanzas',
    objective: 'Comprender la finalidad de la contabilidad en el Granero La Economía y evitar la mezcla entre el dinero del negocio y el dinero personal.',
    applicationInGranero: 'Reconocer la importancia de llevar información contable organizada para tomar decisiones reales sobre compras, precios y rentabilidad.',
    keyPoints: [
      {
        heading: '¿Qué es la contabilidad en una tienda de barrio?',
        body: 'Es el sistema que permite identificar, medir, registrar y comunicar cada movimiento económico del negocio (ventas, compras, gastos e inventarios) para saber con certeza si el granero gana o pierde.',
      },
      {
        heading: 'Ecuación Contable Básica',
        body: 'Activo (lo que tiene el granero: efectivo en caja, mercancía, neveras) = Pasivo (deudas con proveedores) + Patrimonio (capital aportado por el dueño y utilidades acumuladas).',
      },
      {
        heading: 'Separación de Finanzas (Cero Finanzas Mezcladas)',
        body: 'Una de las principales debilidades detectadas en el diagnóstico es mezclar el dinero de la caja con gastos familiares o préstamos informales. El granero es una unidad económica independiente.',
      },
    ],
    goldenRule: 'Cada peso que entra o sale de la caja pertenece al Granero La Economía y debe quedar respaldado por un registro y un soporte.',
    exerciseTitle: 'Práctica 01: Clasifica cuentas y movimientos del Granero',
    exerciseInstruction: 'Determina si cada elemento corresponde a un Activo del negocio, una Deuda (Pasivo) o una Práctica Incorrecta (Finanzas Mezcladas).',
    exerciseCategories: ['Activo del Granero', 'Pasivo (Deuda)', 'Finanzas Mezcladas (Error)'],
    exerciseItems: [
      {
        id: 'm1-1',
        label: 'Efectivo de la base de caja y ventas del día',
        amount: '$480.000',
        expectedCategory: 'Activo del Granero',
        feedback: 'Correcto: el dinero disponible en caja pertenece al Activo corriente del negocio.',
      },
      {
        id: 'm1-2',
        label: 'Factura pendiente por pagar al distribuidor de granos a 15 días',
        amount: '$850.000',
        expectedCategory: 'Pasivo (Deuda)',
        feedback: 'Correcto: las cuentas por pagar a proveedores constituyen un Pasivo.',
      },
      {
        id: 'm1-3',
        label: 'Tomar $50.000 de la caja registradora para el almuerzo familiar sin soporte',
        amount: '$50.000',
        expectedCategory: 'Finanzas Mezcladas (Error)',
        feedback: 'Correcto: retirar dinero de caja para uso personal sin registro desordena la contabilidad.',
      },
      {
        id: 'm1-4',
        label: 'Inventario de abarrotes y lácteos en estantería y bodega',
        amount: '$4.200.000',
        expectedCategory: 'Activo del Granero',
        feedback: 'Correcto: la mercancía disponible para la venta es uno de los principales Activos del granero.',
      },
    ],
  },
  {
    id: 'mod-2',
    number: '02',
    title: 'Identificación de Ingresos',
    subtitle: 'Reconocimiento de ventas, medios de pago y devoluciones',
    objective: 'Identificar correctamente qué constituye un ingreso real del granero y diferenciarlo de la base de caja o préstamos recibidos.',
    applicationInGranero: 'Registrar de forma exacta cada venta al cliente (efectivo, transferencia o tarjeta) y descontar devoluciones válidas.',
    keyPoints: [
      {
        heading: '¿Qué es un Ingreso?',
        body: 'Representa el aumento en los beneficios económicos del granero derivado de su actividad principal: la venta de productos de la canasta familiar a los clientes.',
      },
      {
        heading: 'Lo que NO es Ingreso',
        body: 'La base de sencillo que se deja al abrir la caja ($100.000) o un dinero prestado para dar vueltas no es una venta ni un ingreso nuevo del día.',
      },
      {
        heading: 'Control en el Cobro',
        body: 'Antes de cobrar se informa el total al cliente, se revisa que los billetes no sean falsos, se cuentan las vueltas en voz alta y se entrega factura o tiquete.',
      },
    ],
    goldenRule: 'Solo las ventas efectivas de mercancía generan ingresos operacionales; la base de caja inicial se separa siempre al hacer el cierre.',
    exerciseTitle: 'Práctica 02: Distingue Ingresos Reales vs. Otros Movimientos',
    exerciseInstruction: 'Clasifica cada movimiento ocurrido durante la jornada de ventas en el mostrador.',
    exerciseCategories: ['Ingreso por Ventas', 'No es Ingreso (Base / Préstamo)', 'Menor Valor del Ingreso (Devolución)'],
    exerciseItems: [
      {
        id: 'm2-1',
        label: 'Venta de mercado familiar pagada por transferencia Nequi',
        amount: '$134.500',
        expectedCategory: 'Ingreso por Ventas',
        feedback: 'Correcto: las ventas por transferencia o datáfono son ingresos operacionales del día.',
      },
      {
        id: 'm2-2',
        label: 'Sencillo depositado por el administrador a las 7:00 a.m. para dar vueltas',
        amount: '$120.000',
        expectedCategory: 'No es Ingreso (Base / Préstamo)',
        feedback: 'Correcto: es la base de caja inicial, no una venta realizada.',
      },
      {
        id: 'm2-3',
        label: 'Reintegro al cliente por bolsa de leche cortada con tiquete de compra',
        amount: '-$5.200',
        expectedCategory: 'Menor Valor del Ingreso (Devolución)',
        feedback: 'Correcto: las devoluciones en ventas disminuyen el ingreso neto del período.',
      },
      {
        id: 'm2-4',
        label: 'Venta de granos, huevos y pan en efectivo registrada en caja',
        amount: '$68.000',
        expectedCategory: 'Ingreso por Ventas',
        feedback: 'Correcto: corresponde a ingresos directos por comercialización.',
      },
    ],
  },
  {
    id: 'mod-3',
    number: '03',
    title: 'Identificación de Costos y Gastos',
    subtitle: 'Diferencia entre comprar mercancía y pagar la operación diaria',
    objective: 'Diferenciar con precisión los costos de mercancía para la venta frente a los gastos operativos y los insumos internos del establecimiento.',
    applicationInGranero: 'Calcular el margen real de ganancia sin confundir el pago de servicios públicos o bolsas de empaque con el costo del producto.',
    keyPoints: [
      {
        heading: 'Costo de Mercancía (Proveedores)',
        body: 'Es el valor pagado por los productos que el granero compra para revender (arroz, aceite, huevos, lácteos, productos de aseo). Sin mercancía no hay venta.',
      },
      {
        heading: 'Gastos Operativos',
        body: 'Desembolsos necesarios para mantener abierta la tienda: arrendamiento del local, energía de neveras, agua, internet, transporte de pedidos y salarios.',
      },
      {
        heading: 'Insumos de Consumo Interno',
        body: 'Bolsas para empacar, rollos de papel para tickets, etiquetas de precios y elementos de limpieza. Cuidar estos insumos evita sobrecostos invisibles.',
      },
    ],
    goldenRule: 'Utilidad Bruta = Ventas − Costo de Mercancía. Utilidad Neta = Utilidad Bruta − Gastos Operativos.',
    exerciseTitle: 'Práctica 03: Separa Costos de Mercancía y Gastos Operativos',
    exerciseInstruction: 'Clasifica cada desembolso registrado durante la semana en el Granero La Economía.',
    exerciseCategories: ['Costo de Mercancía', 'Gasto Operativo', 'Insumo Interno'],
    exerciseItems: [
      {
        id: 'm3-1',
        label: 'Compra de 10 bultos de arroz y 24 botellas de aceite al mayorista',
        amount: '$940.000',
        expectedCategory: 'Costo de Mercancía',
        feedback: 'Correcto: es mercancía adquirida directamente para comercializar.',
      },
      {
        id: 'm3-2',
        label: 'Pago mensual de arrendamiento y servicio de energía eléctrica',
        amount: '$1.380.000',
        expectedCategory: 'Gasto Operativo',
        feedback: 'Correcto: son gastos fijos necesarios para operar el establecimiento.',
      },
      {
        id: 'm3-3',
        label: 'Compra de 500 bolsas plásticas de empaque y 4 rollos para tiquetes',
        amount: '$42.000',
        expectedCategory: 'Insumo Interno',
        feedback: 'Correcto: son insumos de consumo interno que apoyan la venta y facturación.',
      },
      {
        id: 'm3-4',
        label: 'Pago de flete por transporte de mercancía desde la central de abastos',
        amount: '$35.000',
        expectedCategory: 'Gasto Operativo',
        feedback: 'Correcto: el transporte operativo es un desembolso del negocio que debe registrarse con soporte.',
      },
    ],
  },
  {
    id: 'mod-4',
    number: '04',
    title: 'Clasificación Contable y Control FIFO/Mermas',
    subtitle: 'Rotación de inventario, registro de vencimientos y prevención de pérdidas',
    objective: 'Aplicar la rotación FIFO/PEPS en estanterías y documentar formalmente las mermas para evitar pérdidas económicas ocultas.',
    applicationInGranero: 'Detectar productos próximos a vencer (<15 días), marcar alertas visuales, retirar mercancía dañada y registrar su costo como pérdida.',
    keyPoints: [
      {
        heading: 'Rotación FIFO / PEPS',
        body: 'Primero en Vencer, Primero en Salir. Al surtir un estante con producto nuevo, el producto antiguo vigente se corre hacia adelante y el nuevo se ubica detrás.',
      },
      {
        heading: 'Registro de Mermas y Vencimientos',
        body: 'En el diagnóstico se observó que no siempre se anota cuánto producto se pierde por vencimiento, daño o hurto. Registrar mermas permite ajustar compras y pedir menos de lo que casi no rota.',
      },
      {
        heading: 'Auditoría Semanal Físico vs. Sistema',
        body: 'Contar una vez por semana las existencias físicas y compararlas contra el sistema o tabla de Excel permite detectar diferencias a tiempo.',
      },
    ],
    goldenRule: 'Producto vencido o dañado que no se anota es dinero que desaparece sin explicación en las utilidades del negocio.',
    exerciseTitle: 'Práctica 04: Decisiones de Estantería FIFO y Registro de Mermas',
    exerciseInstruction: 'Elige la acción contable y operativa correcta para cada situación de bodega o góndola.',
    exerciseCategories: ['Exhibir al Frente (FIFO)', 'Promoción / Alerta (<15 días)', 'Retirar y Registrar Merma'],
    exerciseItems: [
      {
        id: 'm4-1',
        label: 'Yogurt recibido hoy con vencimiento en 28 días vs. lote en nevera que vence en 18 días',
        detail: 'Lote en nevera vence en 18 días',
        expectedCategory: 'Exhibir al Frente (FIFO)',
        feedback: 'Correcto: el lote que vence en 18 días va adelante y el nuevo lote detrás.',
      },
      {
        id: 'm4-2',
        label: 'Galletas vigentes cuya fecha de vencimiento está a 9 días de cumplirse',
        detail: 'Vigentes pero próximas a vencer',
        expectedCategory: 'Promoción / Alerta (<15 días)',
        feedback: 'Correcto: se señaliza con etiqueta de pronta rotación y se sugiere promoción al cliente.',
      },
      {
        id: 'm4-3',
        label: 'Paquete de harina perforado por manipulación y con fecha vencida ayer',
        detail: 'No apto para consumo',
        expectedCategory: 'Retirar y Registrar Merma',
        feedback: 'Correcto: se retira de exhibición inmediatamente y se registra en el formato de mermas/pérdidas.',
      },
    ],
  },
  {
    id: 'mod-5',
    number: '05',
    title: 'Soportes Contables y Arqueo de Caja',
    subtitle: 'Facturas, remisiones, recibos de egreso y cuadre de turno',
    objective: 'Estandarizar el manejo de documentos soporte en recepción de proveedores y ejecutar el arqueo de caja sin descuadres.',
    applicationInGranero: 'Nunca recibir mercancía sin factura/remisión ni firmar sin contar; realizar arqueo escrito al cierre de cada turno.',
    keyPoints: [
      {
        heading: 'Soportes Obligatorios',
        body: 'Toda transacción necesita respaldo: Factura de compra o Remisión verificada (para proveedores), Tiquete/Factura de venta (para clientes) y Comprobante de Egreso firmado (para pagos menores autorizados).',
      },
      {
        heading: 'Protocolo de Arqueo de Caja',
        body: 'Al terminar el turno: 1) Separar la base inicial. 2) Contar billetes por denominación y monedas. 3) Sumar ventas en efectivo según sistema y restar egresos autorizados con recibo. 4) Comparar físico vs. esperado.',
      },
      {
        heading: 'Prohibición de Préstamos de Caja',
        body: 'Si falta dinero al cierre, se revisan las ventas y se investiga el error. Ningún empleado está autorizado a prestar dinero de la caja registradora.',
      },
    ],
    goldenRule: 'Documento sin revisar no se firma; egreso sin recibo no se descuenta; caja sin arqueo no se cierra.',
    exerciseTitle: 'Práctica 05: Validación de Soportes Contables',
    exerciseInstruction: 'Indica qué acción corresponde frente a cada documento o situación de caja.',
    exerciseCategories: ['Aprobar y Archivar Soporte', 'Rechazar / Corregir antes de Firmar', 'Registrar Novedad en Arqueo'],
    exerciseItems: [
      {
        id: 'm5-1',
        label: 'Factura de proveedor donde las cantidades, precios y empaques coinciden 100% con lo contado',
        expectedCategory: 'Aprobar y Archivar Soporte',
        feedback: 'Correcto: tras verificar todo físicamente, se firma recibido y se registra de inmediato.',
      },
      {
        id: 'm5-2',
        label: 'Remisión que cobra 12 cajas de huevos pero el transportador solo entregó 10',
        expectedCategory: 'Rechazar / Corregir antes de Firmar',
        feedback: 'Correcto: jamás se firma una remisión con cantidades incompletas sin anotar la devolución o faltante.',
      },
      {
        id: 'm5-3',
        label: 'Faltante de $12.000 al contar billetes al final del turno respecto al reporte de caja',
        expectedCategory: 'Registrar Novedad en Arqueo',
        feedback: 'Correcto: se deja constancia escrita en el acta de arqueo para revisar ventas y vueltas entregadas.',
      },
    ],
  },
  {
    id: 'mod-6',
    number: '06',
    title: 'Herramientas Básicas de Excel Contable',
    subtitle: 'Tablas de registro, fórmulas esenciales y alertas de inventario',
    objective: 'Utilizar hojas de cálculo básicas para registrar operaciones diarias, calcular utilidades y activar alertas automáticas de stock mínimo.',
    applicationInGranero: 'Reemplazar los apuntes sueltos y empíricos por una plantilla organizada en Excel con fórmulas automáticas sin errores de cálculo manual.',
    keyPoints: [
      {
        heading: 'Fórmulas de Suma y Totales (=SUMA)',
        body: 'Permite totalizar los ingresos del día o los gastos de la semana sin usar calculadora manual: ejemplo =SUMA(C2:C15).',
      },
      {
        heading: 'Cálculo de Ganancia por Producto',
        body: 'Restando el Costo Unitario al Precio de Venta (=D2-C2) se conoce la utilidad unitaria. Multiplicando por las unidades vendidas se obtiene la ganancia total.',
      },
      {
        heading: 'Alertas de Stock Mínimo y Máximo (=SI)',
        body: 'Con =SI(StockActual<=StockMinimo;"PEDIR";"OK"), el encargado sabe exactamente qué pedir al proveedor sin comprar en exceso productos perecederos.',
      },
    ],
    goldenRule: 'Nunca escribas resultados calculados a mano en Excel: usa siempre fórmulas (=SUMA, =SI, restas) para que se actualicen solas al cambiar un dato.',
    exerciseTitle: 'Práctica 06: Selecciona la fórmula de Excel correcta',
    exerciseInstruction: 'Elige la función de Excel adecuada para automatizar cada necesidad del Granero La Economía.',
    exerciseCategories: ['=SUMA(rango)', '=D2-C2 (Diferencia)', '=SI(condición;"PEDIR";"OK")'],
    exerciseItems: [
      {
        id: 'm6-1',
        label: 'Calcular el total de todas las ventas registradas desde la fila 2 hasta la fila 20 en la columna C',
        expectedCategory: '=SUMA(rango)',
        feedback: 'Correcto: =SUMA(C2:C20) suma automáticamente todas las ventas registradas.',
      },
      {
        id: 'm6-2',
        label: 'Mostrar una alerta automática si el inventario de aceite (E2) es menor o igual al mínimo (F2)',
        expectedCategory: '=SI(condición;"PEDIR";"OK")',
        feedback: 'Correcto: la función condicional =SI evalúa el nivel mínimo y avisa cuándo pedir.',
      },
      {
        id: 'm6-3',
        label: 'Calcular la utilidad bruta unitaria con Precio de Venta en D2 y Costo de Compra en C2',
        expectedCategory: '=D2-C2 (Diferencia)',
        feedback: 'Correcto: la resta directa entre precio de venta y costo muestra la ganancia por unidad.',
      },
    ],
  },
];

export const INITIAL_LEDGER_TRANSACTIONS: LedgerTransaction[] = [
  {
    id: 'tx-1',
    date: '2026-11-26',
    concept: 'Ventas mostrador mañana (granos, huevos, lácteos)',
    supportDoc: 'Tiquetes #101 - #128',
    amount: 345000,
    expectedCategory: 'Ingreso',
    note: 'Ingresos operacionales en efectivo y transferencia registrados en caja.',
  },
  {
    id: 'tx-2',
    date: '2026-11-26',
    concept: 'Compra de 8 pacas de arroz y 12 aceites a Distribuidora Central',
    supportDoc: 'Factura Compra #FC-4492',
    amount: 410000,
    expectedCategory: 'Costo de Mercancía',
    note: 'Mercancía verificada en cantidades y fechas antes de firmar remisión.',
  },
  {
    id: 'tx-3',
    date: '2026-11-26',
    concept: 'Pago factura de energía eléctrica del establecimiento',
    supportDoc: 'Comprobante Egreso #CE-081',
    amount: 165000,
    expectedCategory: 'Gasto Operativo',
    note: 'Servicio público indispensable para neveras e iluminación.',
  },
  {
    id: 'tx-4',
    date: '2026-11-26',
    concept: 'Retiro de 6 bolsas de leche vencidas no rotadas a tiempo',
    supportDoc: 'Acta de Merma #AM-014',
    amount: 28800,
    expectedCategory: 'Pérdida / Merma',
    note: 'Se registra la pérdida al costo para ajustar inventario y corregir rotación FIFO.',
  },
  {
    id: 'tx-5',
    date: '2026-11-26',
    concept: 'Ventas mostrador tarde (aseo, panadería y bebidas)',
    supportDoc: 'Tiquetes #129 - #164',
    amount: 425000,
    expectedCategory: 'Ingreso',
    note: 'Ventas totales de la jornada vespertina.',
  },
  {
    id: 'tx-6',
    date: '2026-11-26',
    concept: 'Compra de rollos para caja registradora y bolsas de empaque',
    supportDoc: 'Factura Compra #FC-4501',
    amount: 32000,
    expectedCategory: 'Gasto Operativo',
    note: 'Insumos de consumo interno para atención y facturación.',
  },
  {
    id: 'tx-7',
    date: '2026-11-26',
    concept: 'Préstamo de efectivo de caja para asunto personal sin autorización',
    supportDoc: 'Sin soporte',
    amount: 40000,
    expectedCategory: 'Irregularidad',
    note: 'No debe ocurrir: prestar dinero de caja genera descuadre y mezcla de finanzas.',
  },
];

export const FINAL_EXAM_QUESTIONS: Question[] = [
  {
    id: 'eval-1',
    area: 'Conceptos Básicos',
    prompt: 'Según el diagnóstico realizado en Granero La Economía, ¿cuál es el problema central que ocasiona dificultades en la toma de decisiones financieras?',
    options: [
      'La ubicación del establecimiento frente a la competencia.',
      'La falta de capacitación del personal en el desarrollo de los procesos contables.',
      'El exceso de empleados contratados en el turno de la tarde.',
      'La falta de clientes interesados en productos de la canasta familiar.',
    ],
    correctIndex: 1,
    explanation:
      'El árbol de problemas del proyecto identifica que la dificultad para tomar decisiones financieras proviene de la falta de capacitación contable del personal.',
  },
  {
    id: 'eval-2',
    area: 'Conceptos Básicos',
    prompt: 'Si el Granero tiene $1.500.000 en efectivo, $6.500.000 en inventario, $2.000.000 en neveras/estantes y debe $2.500.000 a proveedores, ¿cuál es su Patrimonio neto?',
    scenario: 'Aplica la ecuación patrimonial: Activo = Pasivo + Patrimonio',
    options: ['$12.500.000', '$10.000.000', '$7.500.000', '$5.500.000'],
    correctIndex: 2,
    explanation: 'Activos totales = $1.500.000 + $6.500.000 + $2.000.000 = $10.000.000. Patrimonio = Activo ($10.000.000) - Pasivo ($2.500.000) = $7.500.000.',
  },
  {
    id: 'eval-3',
    area: 'Conceptos Básicos',
    prompt: 'De acuerdo con la Teoría del Capital Humano de Gary Becker (1964) aplicada al proyecto, la capacitación del personal debe verse como:',
    options: [
      'Un gasto innecesario que reduce la caja diaria.',
      'Una inversión en competencias que mejora el desempeño y reduce errores contables.',
      'Una actividad exclusiva para empresas multinacionales.',
      'Un reemplazo total de las facturas y soportes físicos.',
    ],
    correctIndex: 1,
    explanation: 'Gary Becker sustenta que formar y capacitar al trabajador es una inversión productiva que fortalece las capacidades y sostenibilidad de la organización.',
  },
  {
    id: 'eval-4',
    area: 'Ingresos y Gastos',
    prompt: 'En un día de ventas se vendieron $920.000. El costo de esa mercancía vendida fue de $640.000 y los gastos del día (luz prorrateada, bolsas y flete) sumaron $85.000. ¿Cuál fue la utilidad neta del día?',
    options: ['$280.000', '$195.000', '$365.000', '$835.000'],
    correctIndex: 1,
    explanation: 'Utilidad Bruta = $920.000 - $640.000 = $280.000. Utilidad Neta = $280.000 - $85.000 = $195.000.',
  },
  {
    id: 'eval-5',
    area: 'Ingresos y Gastos',
    prompt: '¿Cuál de los siguientes desembolsos corresponde a un Costo de Mercancía y NO a un Gasto Operativo?',
    options: [
      'Pago del servicio de agua potable del local.',
      'Compra de 15 cubetas de huevos para vender al público.',
      'Compra de escobas y jabón para limpiar los pasillos.',
      'Pago de arrendamiento del mes.',
    ],
    correctIndex: 1,
    explanation: 'Las cubetas de huevos se adquieren para su reventa directa al cliente; por tanto, integran el Costo de Mercancía.',
  },
  {
    id: 'eval-6',
    area: 'Ingresos y Gastos',
    prompt: 'Al abrir el turno, el dueño deja $150.000 de base para vueltas. Al mediodía las ventas en caja registran $310.000. ¿Cuánto dinero corresponde realmente a Ingresos por Ventas?',
    options: ['$460.000', '$150.000', '$310.000', '$160.000'],
    correctIndex: 2,
    explanation: 'La base de $150.000 ya existía al iniciar el turno; el ingreso real generado por la operación comercial es de $310.000.',
  },
  {
    id: 'eval-7',
    area: 'Soportes y Caja',
    prompt: 'Un compañero solicita $30.000 prestados de la caja registradora prometiendo devolverlos el viernes. ¿Cuál es el protocolo correcto según el control interno del granero?',
    options: [
      'Entregarle el dinero y anotarlo en un papel adhesivo.',
      'Rechazar el préstamo: está prohibido prestar dinero de la caja para gastos personales o ajenos al negocio.',
      'Dárselos solo si deja su documento de identidad.',
      'Registrarlos como si fueran una venta de arroz.',
    ],
    correctIndex: 1,
    explanation: 'Las entrevistas y lista de chequeo del Granero establecen que ningún colaborador está autorizado para prestar dinero de la caja.',
  },
  {
    id: 'eval-8',
    area: 'Soportes y Caja',
    prompt: '¿En qué momento exacto debe firmarse la remisión o factura de un proveedor que llega al Granero La Economía?',
    options: [
      'Apenas el camión estaciona, para agilizar la salida del conductor.',
      'Únicamente después de contar las unidades, revisar el estado físico de los empaques y verificar fechas de vencimiento.',
      'Al final del mes cuando se hace el pago total.',
      'No es necesario firmar ni guardar remisiones si el proveedor es conocido.',
    ],
    correctIndex: 1,
    explanation: 'Firmar antes de revisar impide reclamar faltantes o mercancía vencida/dañada. Siempre se verifica antes de firmar.',
  },
  {
    id: 'eval-9',
    area: 'Inventario FIFO y Mermas',
    prompt: '¿Qué significa aplicar el método FIFO / PEPS en las estanterías y neveras del Granero La Economía?',
    options: [
      'Fijar precios altos al inicio del mes y bajarlos al final.',
      'Ubicar al frente los productos más antiguos o próximos a vencer para que se vendan primero.',
      'Guardar los productos de aseo junto a los alimentos para ahorrar espacio.',
      'Hacer inventario únicamente una vez al año.',
    ],
    correctIndex: 1,
    explanation: 'FIFO / PEPS (Primero en Entrar/Vencer, Primero en Salir) previene pérdidas por vencimiento y garantiza calidad al cliente.',
  },
  {
    id: 'eval-10',
    area: 'Inventario FIFO y Mermas',
    prompt: 'Durante la revisión semanal se detectan 5 paquetes de pan tajado vencidos cuyo costo unitario fue de $4.200. ¿Qué se debe hacer?',
    options: [
      'Dejarlos en el estante con un descuento del 50%.',
      'Botarlos sin avisar para evitar reclamos del administrador.',
      'Retirarlos de exhibición inmediatamente, registrar la merma de $21.000 en el control de pérdidas y ajustar el stock.',
      'Sumarlos como ventas del día para que el inventario cuadre.',
    ],
    correctIndex: 2,
    explanation: 'Los productos vencidos jamás se venden; se retiran y se documenta la pérdida ($21.000) para ajustar el inventario y revisar la cantidad de compra futura.',
  },
  {
    id: 'eval-11',
    area: 'Excel Contable',
    prompt: 'En la hoja de cálculo de ventas semanales del Granero, los ingresos diarios están en las celdas B2, B3, B4, B5, B6 y B7. ¿Cuál fórmula calcula el total semanal sin errores?',
    options: ['=B2+B7', '=SUMA(B2:B7)', '=MAX(B2:B7)', '=SI(B2:B7>0)'],
    correctIndex: 1,
    explanation: '=SUMA(B2:B7) suma el rango completo de los seis días y se actualiza automáticamente si se corrige cualquier venta.',
  },
  {
    id: 'eval-12',
    area: 'Excel Contable',
    prompt: 'Si una libra de café se compra a $11.000 (celda C4) y se vende a $14.300 (celda D4), ¿qué fórmula muestra la ganancia por libra en la celda E4?',
    options: ['=C4-D4', '=D4-C4', '=C4+D4', '=D4/C4'],
    correctIndex: 1,
    explanation: 'La ganancia unitaria resulta de restar el costo de compra al precio de venta: =D4-C4 ($3.300 por libra).',
  },
];

export const CASH_DENOMINATIONS = [
  { value: 100000, label: 'Billete $100.000' },
  { value: 50000, label: 'Billete $50.000' },
  { value: 20000, label: 'Billete $20.000' },
  { value: 10000, label: 'Billete $10.000' },
  { value: 5000, label: 'Billete $5.000' },
  { value: 2000, label: 'Billete $2.000' },
  { value: 1000, label: 'Moneda / Billete $1.000' },
  { value: 500, label: 'Moneda $500' },
  { value: 200, label: 'Moneda $200' },
  { value: 100, label: 'Moneda $100' },
];

export function formatCOP(amount: number): string {
  const isNeg = amount < 0;
  const formatted = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
  return isNeg ? `-${formatted}` : formatted;
}
