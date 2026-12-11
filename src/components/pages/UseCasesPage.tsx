import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Building,
  Calendar,
  CheckCircle2,
  ChefHat,
  ClipboardList,
  Clock,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  GraduationCap,
  Headphones,
  HeartPulse,
  Kanban,
  Mail,
  MessageSquare,
  MessageSquareHeart,
  PhoneCall,
  Scale,
  SearchCheck,
  ShieldAlert,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  UserX,
  Wand2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { RouteId } from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  AnimatedCounter,
  BigMarqueeBanner,
  Cta2Banner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface UseCasesPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

interface StressScenario {
  id: string;
  index: string;
  category: string;
  title: string;
  icon: typeof ClipboardList;
  chaosSymptom: string;
  realLoss: string;
  chaosEvidence: string[];
  wiseshipsFix: string;
  fixBullets: string[];
  impactMetric: string;
  impactLabel: string;
}

export function UseCasesPage({ onNavigate, onOpenBooking, onOpenDetail }: UseCasesPageProps) {
  const { tr } = useLanguage();

  const stressScenarios: StressScenario[] = [
    {
      id: 'stress-whiteboard',
      index: '01',
      category: tr('Pizarrones y Post-its', 'Whiteboards & Sticky Notes'),
      title: tr(
        'Pizarrones llenos, tachones y embarques borrados por error',
        'Crowded whiteboards, smudged notes, and erased shipments'
      ),
      icon: Kanban,
      chaosSymptom: tr(
        'Operaciones completas dependen de un pizarrón acrílico saturado o libretas de escritorio. Cuando cambia el turno o alguien borra una línea, nadie sabe qué contenedor ya liberó aduana ni qué inspección urge hoy.',
        'Entire operations depend on a crowded whiteboard or paper notebooks. When shifts change or a line gets erased, nobody knows which container cleared customs or which inspection is urgent today.'
      ),
      realLoss: tr(
        'Retrasos en despacho, doble programación de transporte y cero historial por cliente.',
        'Customs clearance delays, double-booked trucks, and zero account history.'
      ),
      chaosEvidence: [
        tr(
          'Anotaciones ilegibles de BL, naviera y pedimento sin respaldo digital',
          'Illegible BL numbers, carrier notes, and customs references without backups'
        ),
        tr(
          'Sin alertas cuando cambia el ETA del buque o vence un previo',
          'No alerts when vessel ETAs shift or pre-inspection deadlines expire'
        ),
        tr(
          'Cada ejecutivo lleva su propia libreta y el equipo opera a ciegas',
          'Every coordinator keeps a private notebook while the rest of the team flies blind'
        ),
      ],
      wiseshipsFix: tr(
        'Tablero operativo centralizado con estatus en vivo, historial auditable por expediente y responsables claros en cada hito.',
        'Centralized operational board with live status stages, audited file history, and clear ownership on every milestone.'
      ),
      fixBullets: [
        tr(
          'Vista unificada por etapa: cotizado, en tránsito, previo, despacho y entregado',
          'Unified stage view: quoted, in transit, pre-inspection, customs release, delivered'
        ),
        tr(
          'Registro automático de quién movió cada tarea, fecha y hora exacta',
          'Automatic log showing who updated each milestone with exact timestamps'
        ),
        tr(
          'Filtros instantáneos por ejecutivo, cliente, aduana o fecha límite',
          'Instant filters by coordinator, account, customs port, or due date'
        ),
      ],
      impactMetric: tr('1 Panel', '1 Board'),
      impactLabel: tr('trazabilidad sin pizarrones', 'traceability without whiteboards'),
    },
    {
      id: 'stress-excel',
      index: '02',
      category: tr('Archivos Excel Rotos', 'Broken Spreadsheets'),
      title: tr(
        'Hojas de cálculo duplicadas y fórmulas dañadas al cerrar mes',
        'Duplicate workbooks and broken formulas at month-end'
      ),
      icon: FileSpreadsheet,
      chaosSymptom: tr(
        'Circulan 8 versiones del mismo archivo ("Embarques_Abril_FINAL_v4.xlsx"). Alguien borra una fórmula de tipo de cambio o olvida capturar un almacenaje, y el error se descubre cuando ya se cobró al cliente.',
        'Multiple versions of "Shipments_FINAL_v4.xlsx" float around inboxes. Someone deletes an FX formula or misses a storage charge, discovered only after the customer invoice is sent.'
      ),
      realLoss: tr(
        'Fugas silenciosas de margen por demoras, almacenajes y gastos extra que no alcanzan a refacturarse.',
        'Silent margin leakage from unbilled demurrage, warehouse storage, and carrier accessorials.'
      ),
      chaosEvidence: [
        tr(
          'Fórmulas manuales para convertir USD/MXN y prorratear fletes consolidados',
          'Manual FX formulas and error-prone LCL proration calculations'
        ),
        tr(
          'Bloqueos de archivo compartido: solo una persona puede editar a la vez',
          'Shared workbook locks allowing only one teammate to edit at a time'
        ),
        tr(
          'Horas perdidas cada viernes armando reportes para dirección',
          'Hours wasted every Friday stitching executive status reports by hand'
        ),
      ],
      wiseshipsFix: tr(
        'Un solo registro por operación que vincula tarifas, costos de carriers, gastos aduanales, facturación CFDI y utilidad neta real.',
        'One live record per job linking carrier rates, vendor payables, customs expenses, invoicing, and true net margin.'
      ),
      fixBullets: [
        tr(
          'Margen operativo calculado automáticamente por embarque y cliente',
          'Net operating margin calculated live per shipment and customer account'
        ),
        tr(
          'Múltiples áreas capturando en tiempo real sin sobrescribir celdas',
          'Dispatch, sales, and accounting updating concurrently without overwriting cells'
        ),
        tr(
          'Reportes financieros y P&L descargables en un clic',
          'One-click downloadable financial summaries and job P&L'
        ),
      ],
      impactMetric: tr('P&L Vivo', 'Live P&L'),
      impactLabel: tr('sin Excel roto ni duplicado', 'no broken or duplicate Excel files'),
    },
    {
      id: 'stress-leads',
      index: '03',
      category: tr('Fuga de Clientes', 'Quote Leakage'),
      title: tr(
        'Cero seguimiento a cotizaciones: los clientes se enfrían y se van',
        'No quote follow-up: shippers cool off and book elsewhere'
      ),
      icon: UserX,
      chaosSymptom: tr(
        'Llega una solicitud de tarifa urgente por correo o WhatsApp; pasa a una carpeta, nadie da seguimiento a las 24 horas y el importador cierra con otro forwarder que sí contestó a tiempo.',
        'An urgent RFQ lands by email or WhatsApp, sits in a folder without 24-hour follow-up, and the importer awards the cargo to a competitor who responded faster.'
      ),
      realLoss: tr(
        'Oportunidades trabajadas con esfuerzo que terminan perdidas por falta de recordatorio oportuno.',
        'Hard-won rate quotes lost simply from missed follow-up reminders.'
      ),
      chaosEvidence: [
        tr(
          'Sin recordatorios de cuándo volver a llamar a un prospecto o cliente',
          'No automated reminders on when to follow up on open RFQs'
        ),
        tr(
          'Propuestas enviadas como PDFs estáticos sin saber si el cliente las abrió',
          'Static PDF quotes sent with zero visibility into buyer views or approval'
        ),
        tr(
          'Cuando renuncia un vendedor, sus cuentas y acuerdos se quedan sin dueño',
          'When a sales rep leaves, rates and account notes leave with them'
        ),
      ],
      wiseshipsFix: tr(
        'Embudo comercial integrado al tarifario con seguimiento programado, enlaces vivos de cotización y conversión a cliente en un clic.',
        'Commercial pipeline tied straight to your carrier rate book with scheduled follow-ups, live quote links, and one-click conversion.'
      ),
      fixBullets: [
        tr(
          'Alertas automáticas de cotizaciones sin respuesta a las 24 y 48 horas',
          'Automated alerts for unanswered quotes at 24 and 48 hours'
        ),
        tr(
          'Enlace público interactivo donde el cliente revisa y aprueba la tarifa',
          'Interactive shareable link where buyers review terms and approve in one click'
        ),
        tr(
          'Historial completo de cada cuenta para que ningún contacto quede huérfano',
          'Unified account history so no shipper lead or pricing agreement is orphaned'
        ),
      ],
      impactMetric: '24/48 h',
      impactLabel: tr('recordatorios de seguimiento', 'automated follow-up reminders'),
    },
    {
      id: 'stress-tasks',
      index: '04',
      category: tr('Tareas Sin Seguimiento', 'Untracked Tasks'),
      title: tr(
        '¿Tú pediste el previo o era tráfico? Cero control de pendientes',
        'Did you book the inspection or did dispatch? Zero task ownership'
      ),
      icon: Clock,
      chaosSymptom: tr(
        'El trabajo diario se coordina gritando por la oficina o en múltiples grupos de chat. Nadie confirma si ya se validó el COVE, si se solicitó la cita de andén o si el proveedor mandó el Packing List correcto.',
        'Daily execution runs via hallway shout-outs and busy group chats. Nobody confirms if customs filings were validated, dock slots booked, or final packing lists received.'
      ),
      realLoss: tr(
        'Contenedores detenidos en fin de semana porque una tarea clave quedó en el aire.',
        'Containers stuck over the weekend because one critical task fell through the cracks.'
      ),
      chaosEvidence: [
        tr(
          'Instrucciones enterradas entre mensajes y audios sin asignación',
          'Instructions buried inside chat threads and voice notes without owners'
        ),
        tr(
          'Sin checklists obligatorios por tipo de despacho (marítimo, aéreo o inspección)',
          'No mandatory checklists per mode (ocean, air, or cargo inspection)'
        ),
        tr(
          'Cuellos de botella invisibles hasta que el cliente llama molesto',
          'Invisible bottlenecks uncovered only when an angry client calls'
        ),
      ],
      wiseshipsFix: tr(
        'Checklists automáticos por operación con tareas asignadas, fechas de vencimiento y escalamiento preventivo antes de caer en demoras.',
        'Automated operational checklists per shipment with assigned owners, due dates, and preventive escalation before demurrage starts.'
      ),
      fixBullets: [
        tr(
          'Cada embarque o inspección genera sus tareas estándar al instante',
          'Every new shipment or inspection spawns its standard checklist immediately'
        ),
        tr(
          'Notificación directa al responsable cuando una fecha límite está por vencer',
          'Direct notification to the task owner ahead of approaching cutoffs'
        ),
        tr(
          'Tablero de pendientes por usuario para iniciar el día con prioridades claras',
          'Per-coordinator task queue to start every shift with clear priorities'
        ),
      ],
      impactMetric: 'Checklist',
      impactLabel: tr('asignado por operación', 'assigned per operation'),
    },
    {
      id: 'stress-losses',
      index: '05',
      category: tr('Demoras y Pérdidas', 'Demurrage & Losses'),
      title: tr(
        'Falta de atención a días libres que genera demoras evitables',
        'Missed port free-day cutoffs causing avoidable demurrage fees'
      ),
      icon: TrendingDown,
      chaosSymptom: tr(
        'Por no monitorear a tiempo el arribo, el pago de garantía o la liberación de BL, se vencen los días libres en terminal. Las demoras y almacenajes superan la ganancia del embarque.',
        'Because arrival notices, guarantee deposits, or BL releases slip behind, terminal free time expires. Demurrage and storage quickly wipe out the profit on the file.'
      ),
      realLoss: tr(
        'Multas, estadías de transporte y pérdida de cuentas clave.',
        'Terminal penalties, truck detention charges, and lost shipper accounts.'
      ),
      chaosEvidence: [
        tr('Revisión manual uno por uno en portales externos', 'Manual container lookups across external carrier portals'),
        tr(
          'El cliente se entera tarde de que su carga tiene rojo aduanal o inspección',
          'Clients hear too late about customs holds or yard inspections'
        ),
        tr(
          'Disputas comerciales por cargos extra que pudieron evitarse con aviso temprano',
          'Billing disputes over extra charges that early alerts would have prevented'
        ),
      ],
      wiseshipsFix: tr(
        'Alertas automáticas de días libres de demora, hitos portuarios y enlace de tracking que mantiene informado al cliente sin desgaste.',
        'Automated free-day alerts, port milestones, and live client tracking links that keep consignees informed without manual calls.'
      ),
      fixBullets: [
        tr(
          'Semáforo preventivo de días libres de contenedor en puerto y patio',
          'Preventive status color coding for container free time at port and yard'
        ),
        tr(
          'Actualizaciones automáticas de hitos enviadas al consignatario',
          'Automated milestone alerts delivered straight to the consignee'
        ),
        tr(
          'Registro de evidencias e inspecciones para proteger tu responsabilidad',
          'Timestamped evidence and inspection logs protecting your liability'
        ),
      ],
      impactMetric: tr('Días Libres', 'Free Days'),
      impactLabel: tr('alertas preventivas en puerto', 'preventive port cutoff alerts'),
    },
    {
      id: 'stress-paper',
      index: '06',
      category: tr('Papel y Búsqueda Eterna', 'Paper & Endless Search'),
      title: tr(
        'Carpetas físicas, PDFs pesados y fotos perdidas en chats',
        'Paper folders, oversized PDFs, and inspection photos lost in chats'
      ),
      icon: ShieldAlert,
      chaosSymptom: tr(
        'Para auditar una operación pasada hay que buscar en archiveros, descargar adjuntos de correos viejos o pedirle fotos de inspección al supervisor que las tomó en su celular personal.',
        'Auditing a past shipment means digging through filing cabinets, searching old email attachments, or asking an inspector for photos still sitting on their personal phone.'
      ),
      realLoss: tr(
        'Horas improductivas y vulnerabilidad ante auditorías SAT, VUCEM o clientes.',
        'Wasted staff hours and audit exposure during customs or shipper reviews.'
      ),
      chaosEvidence: [
        tr(
          'PDFs de pedimentos y BL que superan el límite de peso de portales oficiales',
          'Customs entries and BL PDFs exceeding strict government portal size limits'
        ),
        tr(
          'Evidencias fotográficas de previo sin orden ni vínculo al número de embarque',
          'Yard inspection photos without labels or linkage to the shipment ID'
        ),
        tr(
          'Cero respaldo centralizado cuando se daña una computadora de oficina',
          'Zero centralized backup if a coordinator laptop fails or resets'
        ),
      ],
      wiseshipsFix: tr(
        'Expediente digital único en la nube por operación con compresión PDF integrada, extracción de datos y archivo fotográfico inmediato.',
        'Single cloud shipment folder per job with built-in PDF compression, structured field capture, and instant photo archiving.'
      ),
      fixBullets: [
        tr(
          'Bóveda documental en AWS S3 ordenada por cliente y referencia',
          'Document vault on AWS S3 organized cleanly by client and shipment reference'
        ),
        tr(
          'Compresor integrado calibrado a 300 DPI y límites de VUCEM',
          'Built-in PDF compressor calibrated to 300 DPI and VUCEM thresholds'
        ),
        tr(
          'Búsqueda instantánea por BL, pedimento, contenedor o RFC en la nube',
          'Instant cloud search by BL, customs entry, container ID, or tax ID'
        ),
      ],
      impactMetric: 'AWS S3',
      impactLabel: tr('bóveda 300 DPI VUCEM', '300 DPI VUCEM cloud vault'),
    },
  ];

  const reelItems = [
    {
      icon: Kanban,
      title: tr('Adiós Pizarrones', 'No More Whiteboards'),
      desc: tr('Control digital por etapa y dueño', 'Digital control by stage & owner'),
      stat: tr('Panel', 'Board'),
    },
    {
      icon: FileSpreadsheet,
      title: tr('Cero Excel Roto', 'Zero Broken Excel'),
      desc: tr('Costos, margen y CFDI en vivo', 'Live costs, margin & invoicing'),
      stat: 'P&L',
    },
    {
      icon: UserX,
      title: tr('Cero Leads Perdidos', 'Zero Dropped Quotes'),
      desc: tr('Alertas de seguimiento automático', 'Automated follow-up alerts'),
      stat: 'CRM',
    },
    {
      icon: ClipboardList,
      title: tr('Tareas Asignadas', 'Assigned Tasks'),
      desc: tr('Checklists por embarque e inspección', 'Checklists per load & inspection'),
      stat: tr('Orden', 'Order'),
    },
    {
      icon: TrendingDown,
      title: tr('Días Libres al Día', 'Free-Day Control'),
      desc: tr('Semáforo preventivo y ETAs', 'Preventive traffic lights & ETAs'),
      stat: tr('Alertas', 'Alerts'),
    },
    {
      icon: GitBranch,
      title: 'Freight Forwarders',
      desc: tr('De cotización a despacho en 1 clic', 'Quote to dispatch in 1 click'),
      stat: tr('4 Modos', '4 Modes'),
    },
    {
      icon: Kanban,
      title: tr('Adiós Pizarrones', 'No More Whiteboards'),
      desc: tr('Control digital por etapa y dueño', 'Digital control by stage & owner'),
      stat: tr('Panel', 'Board'),
    },
    {
      icon: FileSpreadsheet,
      title: tr('Cero Excel Roto', 'Zero Broken Excel'),
      desc: tr('Costos, margen y CFDI en vivo', 'Live costs, margin & invoicing'),
      stat: 'P&L',
    },
    {
      icon: UserX,
      title: tr('Cero Leads Perdidos', 'Zero Dropped Quotes'),
      desc: tr('Alertas de seguimiento automático', 'Automated follow-up alerts'),
      stat: 'CRM',
    },
  ];

  const industries = [
    {
      name: 'Freight Forwarders',
      stat: tr('4 Modos', '4 Modes'),
      unit: tr('FCL, LCL, Aéreo y Terrestre', 'FCL, LCL, Air & Road'),
      problem: tr(
        'Pizarrones llenos, hojas de Excel y chats aislados frenan cada despacho y generan olvidos.',
        'Crowded whiteboards, spreadsheets, and scattered chats slow down releases and cause misses.'
      ),
      solution: tr(
        'Centraliza embarques marítimos, aéreos, terrestres e intermodales con tareas por responsable.',
        'Centralize ocean, air, ground, and intermodal shipments with owner-assigned tasks.'
      ),
      icon: GitBranch,
      variant: 'wide-dark' as const,
      bullets: [
        tr(
          'Convierte cotizaciones aprobadas en embarques activos con checklist automático',
          'Convert approved quotes into active shipments with automated checklists'
        ),
        tr(
          'Enlaces públicos de tracking y cotización responsivos en cualquier celular',
          'Mobile-friendly public quote approval and tracking links'
        ),
        tr(
          'Administra tarifarios de navieras, aerolíneas, FedEx, Estafeta y DHL',
          'Manage ocean, air, and FedEx / Estafeta / DHL rate sheets in one place'
        ),
      ],
    },
    {
      name: tr('Inspecciones y Previos', 'Cargo Inspections & Surveys'),
      stat: tr('Actas S3', 'S3 Reports'),
      unit: tr('evidencia con fotos en campo', 'field photo evidence'),
      problem: tr(
        'Hojas de papel en almacén, fotos perdidas en WhatsApp y actas enviadas días tarde.',
        'Paper forms at the warehouse, photos buried in messaging apps, and delayed survey reports.'
      ),
      solution: tr(
        'Captura de inspección en campo vinculada directo al expediente con evidencia fotográfica.',
        'Field inspection logging linked directly to the shipment file with timestamped photo evidence.'
      ),
      icon: SearchCheck,
      variant: 'default' as const,
      bullets: [
        tr(
          'Actas digitales de previo y revisión física sin transcripción en oficina',
          'Digital pre-clearance inspection reports with zero office re-typing'
        ),
        tr(
          'Fotos fechadas, conteo de bultos y discrepancias ligadas al embarque',
          'Timestamped photos, piece counts, and discrepancy notes tied to the file'
        ),
        tr(
          'Envío automático de hallazgos al cliente e importador en tiempo real',
          'Real-time findings shared straight with the consignee or broker'
        ),
      ],
    },
    {
      name: tr('Agentes Aduanales', 'Customs Brokers'),
      stat: '< 3 MB',
      unit: tr('compresión 300 DPI VUCEM', '300 DPI VUCEM compression'),
      problem: tr(
        'PDFs pesados, carpetas de papel y revisión manual de BLs atascan los portales de aduana.',
        'Oversized PDFs, paper folders, and manual BL checks stall customs portal uploads.'
      ),
      solution: tr(
        'Extracción de campos, compresión PDF VUCEM a 300 DPI y bóveda compartida en AWS S3.',
        'Field extraction, 300 DPI VUCEM PDF compression, and shared AWS S3 document vault.'
      ),
      icon: FileSpreadsheet,
      variant: 'lime' as const,
      bullets: [
        tr(
          'Comprime BLs, packing lists y pedimentos para límites de VUCEM y aduanas',
          'Compress BLs, packing lists, and entries to meet customs portal thresholds'
        ),
        tr(
          'Ordena fracciones arancelarias, pesos, bultos y RFC en cada expediente',
          'Organize HS codes, weights, carton counts, and tax IDs per shipment'
        ),
        tr(
          'Historial compartido por empresa resguardado en almacenamiento AWS S3',
          'Company-isolated history secured on encrypted AWS S3 storage'
        ),
      ],
    },
    {
      name: tr('CFDI 4.0 y Finanzas', 'Billing & Job P&L'),
      stat: 'CFDI 4.0',
      unit: 'Carta Porte 3.1 FacturAPI',
      problem: tr(
        'La Carta Porte manual, cargos sin refacturar y facturas vencidas destruyen tu flujo.',
        'Manual Carta Porte prep, unbilled accessorials, and overdue invoices strain cash flow.'
      ),
      solution: tr(
        'Timbrado FacturAPI 4.0, control multimoneda y alertas de cartera vencida.',
        'FacturAPI CFDI 4.0 stamping, multi-currency control, and aging A/R alerts.'
      ),
      icon: Scale,
      variant: 'default' as const,
      bullets: [
        tr(
          'Emisión oficial de CFDI 4.0 y Complemento Carta Porte directo desde el embarque',
          'Issue CFDI 4.0 and Carta Porte supplements straight from the job record'
        ),
        tr(
          'Alertas preventivas de facturas vencidas y demoras pendientes de cobro',
          'Preventive alerts on overdue invoices and unbilled demurrage charges'
        ),
        tr(
          'Divisa preferente por cuenta de cliente y documento fiscal',
          'Per-client currency settings across quotes, billing, and statements'
        ),
      ],
    },
    {
      name: tr('Importadores y Exportadores', 'Importers & Exporters'),
      stat: 'ISO 6346',
      unit: tr('tracking público en mapa', 'live map public tracking'),
      problem: tr(
        'Tu equipo pierde horas respondiendo llamadas por ETAs que nadie actualizó en el Excel.',
        'Your team spends hours answering status calls for ETAs nobody updated in the spreadsheet.'
      ),
      solution: tr(
        'Rastreo geoespacial en vivo con alertas automáticas de hitos hacia tu cliente.',
        'Live geospatial tracking with automated milestone updates sent to shippers.'
      ),
      icon: ShoppingCart,
      variant: 'default' as const,
      bullets: [
        tr(
          'Hitos de puerto, aeropuerto y frontera publicados de forma ordenada',
          'Port, airport, and border milestones published in a clear timeline'
        ),
        tr(
          'Visibilidad de costos por operación en USD, MXN y EUR',
          'Cost visibility per shipment across USD, MXN, and EUR'
        ),
        tr(
          'Un enlace limpio para proveedores y equipos internos de cadena de suministro',
          'One clean link for vendors and internal supply-chain stakeholders'
        ),
      ],
    },
    {
      name: tr('Autotransporte y Cruce', 'Trucking & Cross-Border'),
      stat: 'POD Live',
      unit: tr('despacho y Carta Porte', 'dispatch & Carta Porte'),
      problem: tr(
        'Llamadas a operadores, citas perdidas y programación en pizarrón saturan a tráfico.',
        'Constant driver check-calls, missed dock appointments, and whiteboard scheduling overwhelm dispatch.'
      ),
      solution: tr(
        'Rastreo de unidades, bitácora de citas en andén y Carta Porte vinculada.',
        'Unit milestone tracking, dock appointment logs, and linked Carta Porte records.'
      ),
      icon: Headphones,
      variant: 'wide' as const,
      bullets: [
        tr(
          'Seguimiento de hitos en corredores nacionales y cruce México–EE. UU.',
          'Milestone tracking across domestic lanes and Mexico–U.S. border crossings'
        ),
        tr(
          'Complemento Carta Porte automático vinculado a operador, tracto y placas',
          'Automated Carta Porte supplement linked to driver, tractor, and plates'
        ),
        tr(
          'Confirmación de citas en andén y registro de prueba de entrega (POD)',
          'Dock appointment tracking and cloud-stored Proof of Delivery (POD)'
        ),
      ],
    },
    {
      name: tr('Carga Aérea (AWB)', 'Air Cargo (AWB)'),
      stat: 'L×A×H',
      unit: tr('peso cobrable automático', 'automated chargeable weight'),
      problem: tr(
        'Cotizaciones urgentes esperan por cálculo volumétrico mientras el cliente decide rápido.',
        'Time-critical quotes stall on manual dimensional weight math while buyers decide fast.'
      ),
      solution: tr(
        'Tarifario dinámico aéreo con cálculo automático de peso cobrable y tracking de guía.',
        'Dynamic air tariff engine with automated chargeable weight and AWB milestone tracking.'
      ),
      icon: TrendingUp,
      variant: 'default' as const,
      bullets: [
        tr(
          'Cálculo dinámico de peso cobrable (kg volumétrico), fuel y seguridad',
          'Dynamic chargeable weight (volumetric kg), fuel, and security surcharges'
        ),
        tr(
          'Cotizaciones compartibles aprobadas por el cliente con un solo clic',
          'Shareable air quotes approved by the shipper in one click'
        ),
        tr(
          'Hitos de vuelo desde recolección hasta liberación en aduana aeroportuaria',
          'Flight milestones from pickup through airport customs clearance'
        ),
      ],
    },
    {
      name: tr('Operadores 3PL y Almacén', '3PL & Bonded Warehousing'),
      stat: '360°',
      unit: tr('P&L por embarque y cliente', 'job & account P&L'),
      problem: tr(
        'Estadías, almacenajes y maniobras anotados en papel se quedan sin refacturar al cierre.',
        'Detention, storage days, and handling fees jotted on paper slip through unbilled at month-end.'
      ),
      solution: tr(
        'Libro operativo, aduanal y financiero unificado por cada embarque.',
        'Unified operational, warehouse, and financial ledger per shipment record.'
      ),
      icon: GraduationCap,
      variant: 'default' as const,
      bullets: [
        tr(
          'Asigna estadías, almacenajes y gastos aduanales directo al P&L del embarque',
          'Post detention, storage, and customs charges straight to job P&L'
        ),
        tr(
          'Rentabilidad bruta visible por cliente, ruta y ejecutivo comercial',
          'Gross margin visibility by account, trade lane, and sales rep'
        ),
        tr(
          'Conciliación ordenada de ingresos y pagos por operación',
          'Structured reconciliation of revenue and vendor settlements per file'
        ),
      ],
    },
    {
      name: tr('Comercial y Seguimiento', 'Sales & Follow-Up'),
      stat: 'CRM B2B',
      unit: tr('de cotización a embarque', 'quote to active load'),
      problem: tr(
        'Los prospectos se olvidan entre notas adhesivas y correos sin asignar responsable.',
        'Prospects get buried between sticky notes and unassigned email threads.'
      ),
      solution: tr(
        'CRM comercial con recordatorios automáticos, conversión lead-a-cliente y tarifario.',
        'Commercial CRM with automated reminders, lead-to-client conversion, and rate book.'
      ),
      icon: ChefHat,
      variant: 'default' as const,
      bullets: [
        tr(
          'Control de estatus de prospectos, alertas de seguimiento y condiciones comerciales',
          'Lead pipeline tracking, follow-up alerts, and rate terms history'
        ),
        tr(
          'Convierte propuestas ganadoras en clientes y embarques activos en un clic',
          'Convert won quotes into active shippers and shipments in one click'
        ),
        tr(
          'Cero pérdida de cartera si cambia un ejecutivo comercial',
          'Zero account loss during sales team handoffs or turnover'
        ),
      ],
    },
  ];

  const explorerTabs = [
    {
      id: 'ux-1',
      label: 'Freight Forwarders',
      icon: GitBranch,
      icoClass: 'ico--c5',
      heading: tr(
        'Elimina el Excel y el pizarrón desde la cotización hasta la entrega',
        'Eliminate spreadsheets and whiteboards from rate quote to final POD'
      ),
      steps: [
        { icon: Mail, text: tr('Ingresa RFQ sin hojas sueltas', 'Log RFQs without stray sheets') },
        { icon: Cpu, text: tr('Cotiza con márgenes protegidos', 'Quote with protected margins') },
        { icon: Calendar, text: tr('Asigna tareas y fechas límite', 'Assign tasks and cutoffs') },
        { icon: SearchCheck, text: tr('Cliente sigue su carga en vivo', 'Client tracks cargo live') },
      ],
      metric: tr('4 Modos', '4 Modes'),
      metricLabel: tr('embarques operados en 1 panel', 'freight modes run on 1 board'),
      note: tr(
        'Antes: buscar entre múltiples versiones de Excel. Con WiseShips: trazabilidad total por expediente.',
        'Before: digging through broken Excel versions. With WiseShips: full auditability per job.'
      ),
      ctaLabel: tr('Explorar Flujo Forwarder', 'Explore Forwarder Flow'),
    },
    {
      id: 'ux-2',
      label: tr('Inspecciones y Aduanas', 'Inspections & Customs'),
      icon: FileSpreadsheet,
      icoClass: 'ico--c1',
      heading: tr(
        'Adiós carpetas físicas y fotos regadas en grupos de mensajería',
        'End paper folders and inspection photos lost inside group chats'
      ),
      steps: [
        { icon: FileText, text: tr('Sube pedimento, BL y fotos', 'Upload entry, BL & photos') },
        { icon: Cpu, text: tr('Ordena fracciones, pesos y RFC', 'Organize HS codes & weights') },
        { icon: ShieldAlert, text: tr('Comprime a 300 DPI para VUCEM', 'Compress to 300 DPI for VUCEM') },
        { icon: Database, text: tr('Respaldo seguro en AWS S3', 'Encrypted storage on AWS S3') },
      ],
      metric: '< 3 MB',
      metricLabel: tr('compresión PDF VUCEM lista', 'VUCEM-ready PDF compression'),
      note: tr(
        'Cero actas de inspección extraviadas ni rechazos por peso de archivo.',
        'Zero lost inspection surveys and zero portal rejections from oversized files.'
      ),
      ctaLabel: tr('Explorar Flujo Aduanal', 'Explore Customs Flow'),
    },
    {
      id: 'ux-3',
      label: tr('Finanzas y Márgenes', 'Finance & Margins'),
      icon: Scale,
      icoClass: 'ico--c4',
      heading: tr(
        'Detecta fugas, demoras y facturas vencidas antes del cierre',
        'Catch margin leakage, demurrage, and overdue invoices before month-end'
      ),
      steps: [
        { icon: FileText, text: tr('Cargos extra al P&L en vivo', 'Post accessorials to live P&L') },
        { icon: Cpu, text: tr('Timbra CFDI 4.0 y Carta Porte', 'Stamp CFDI 4.0 & Carta Porte') },
        { icon: ShieldAlert, text: tr('Alerta de cartera y días libres', 'Aging A/R & free-day alerts') },
        { icon: Database, text: tr('Control de saldo multimoneda', 'Multi-currency balance tracking') },
      ],
      metric: 'CFDI 4.0',
      metricLabel: tr('timbrado directo del embarque', 'stamped straight from the file'),
      note: tr(
        'Cero recaptura entre tráfico, almacén y contabilidad.',
        'Zero manual re-keying between dispatch, warehouse, and accounting.'
      ),
      ctaLabel: tr('Explorar Flujo Fiscal', 'Explore Billing Flow'),
    },
    {
      id: 'ux-4',
      label: tr('Atención a Clientes', 'Client Visibility'),
      icon: PhoneCall,
      icoClass: 'ico--c3',
      heading: tr(
        'Atiende cada cliente a tiempo sin depender de la memoria del equipo',
        'Keep every shipper updated without relying on human memory'
      ),
      steps: [
        { icon: MessageSquare, text: tr('Recordatorio automático 24 h', '24h follow-up reminder') },
        { icon: Clock, text: tr('Enlace con mapa GPS y ETA', 'Live tracking link & ETA') },
        { icon: Calendar, text: tr('Aviso preventivo de despacho', 'Early clearance notification') },
        { icon: MessageSquareHeart, text: tr('Descarga de POD y CFDI 24/7', '24/7 POD & invoice access') },
      ],
      metric: 'Link Live',
      metricLabel: tr('menos llamadas pidiendo estatus', 'fewer "where is my cargo?" calls'),
      note: tr(
        'Tus clientes consultan su avance directamente y dejan de pedir reportes manuales.',
        'Shippers self-serve shipment milestones anytime instead of requesting manual updates.'
      ),
      ctaLabel: tr('Explorar Flujo Atención', 'Explore Visibility Flow'),
    },
  ];

  const [activeTab, setActiveTab] = useState(0);
  const [stressView, setStressView] = useState<'chaos' | 'control'>('chaos');
  const [selectedStressId, setSelectedStressId] = useState<string>(stressScenarios[0].id);
  const currentTab = explorerTabs[activeTab];
  const selectedStress = stressScenarios.find((s) => s.id === selectedStressId) ?? stressScenarios[0];

  return (
    <>
      <PageBanner
        word={tr('CASOS', 'USE CASES')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Casos de Uso', 'Use Cases') },
        ]}
        titleLead={tr('Casos reales de', 'Real cases from')}
        titleScribble={tr('Estrés y Control', 'Chaos to Control')}
        lead={tr(
          'Si hoy operas con pizarrones llenos, hojas de Excel rotas, tareas olvidadas y clientes sin seguimiento, mira cómo WiseShips elimina las pérdidas desde la primera semana.',
          'If your desk still runs on crowded whiteboards, broken spreadsheets, missed tasks, and unfollowed quotes, see how WiseShips eliminates leakage from week one.'
        )}
        primaryButton={{
          label: tr('Dejar el Excel Hoy', 'Drop Excel Today'),
          route: 'signup',
        }}
        secondaryButton={{
          label: tr('Agendar Demo en Vivo', 'Book a Live Demo'),
          onClick: () =>
            onOpenBooking(
              tr('Diagnóstico de operación sin Excel ni pizarrones', 'Workflow review: replace Excel & whiteboards')
            ),
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--reel reveal d-2" aria-hidden="true">
            <div className="reel">
              <div className="reel__head">
                <b>{tr('Caos resuelto en operación', 'Operational chaos resolved')}</b>
                <span>{tr('4 modos integrados', '4 integrated modes')}</span>
              </div>
              <div className="reel__window">
                <span className="reel__frame" />
                <ul className="reel__track">
                  {reelItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <li key={idx}>
                        <span className="reel__ico">
                          <Icon size={18} />
                        </span>
                        <span>
                          <b>{item.title}</b>
                          {item.desc}
                        </span>
                        <em>{item.stat}</em>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <span className="pbv__note pbv__note--reel">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              {tr('del caos al', 'from chaos')}
              <br />
              {tr('control total', 'to control')}
            </span>
          </div>
        }
      />

      {/* ===== Casos de Estrés Operativo: Papel, Excel y Pizarrones Llenos ===== */}
      <section className="sec sec--surface" id="stress-cases">
        <div className="wrap min-w-0">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Realidad en la Oficina', 'Inside Dispatch Today')}</span>
              <h2>
                {tr('El costo real de operar entre ', 'The true cost of running on ')}
                <span className="serif">{tr('papel, Excel y pizarrones', 'paper, Excel & whiteboards')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Cada tarea olvidada, cada archivo duplicado y cada cliente sin respuesta se traduce directamente en demoras, reclamos y pérdida de cuentas.',
                'Every missed cutoff, duplicate file, and unanswered RFQ turns directly into demurrage fees, disputes, and churned shippers.'
              )}
            </p>
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E2DA] bg-white p-4">
            <div className="min-w-0">
              <p className="m-0 text-sm font-bold text-[#111111]">
                {tr(
                  'Compara cómo luce una operación desordenada frente a un flujo gobernado en WiseShips',
                  'Compare an uncoordinated desk against a governed workflow inside WiseShips'
                )}
              </p>
              <p className="m-0 text-xs text-[#55554F]">
                {tr(
                  'Haz clic en cualquier escenario para inspeccionar el impacto operativo y financiero.',
                  'Click any scenario card below to inspect the operational and financial impact.'
                )}
              </p>
            </div>

            <div
              className="inline-flex items-center rounded-full border border-[#DCDCD4] bg-[#FAF9F6] p-1 shrink-0"
              role="group"
              aria-label={tr('Modo de visualización de escenarios', 'Scenario comparison mode')}
            >
              <button
                type="button"
                onClick={() => setStressView('chaos')}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer border-0 ${
                  stressView === 'chaos'
                    ? 'bg-[#111111] text-[#FF8A8A]'
                    : 'bg-transparent text-[#55554F] hover:text-[#111111]'
                }`}
              >
                {tr('Escenario Estrés (Papel / Excel)', 'Chaos State (Paper / Excel)')}
              </button>
              <button
                type="button"
                onClick={() => setStressView('control')}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer border-0 ${
                  stressView === 'control'
                    ? 'bg-[#111111] text-[#D4FF3F]'
                    : 'bg-transparent text-[#55554F] hover:text-[#111111]'
                }`}
              >
                {tr('Con WiseShips CRM', 'With WiseShips CRM')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 min-w-0">
            {stressScenarios.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedStress.id;
              const isControl = stressView === 'control';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedStressId(item.id)}
                  className={`group flex flex-col justify-between text-left rounded-2xl border p-6 transition cursor-pointer min-w-0 ${
                    isSelected
                      ? 'border-[#111111] bg-[#111111] text-white shadow-[0_24px_60px_-28px_rgba(17,17,17,0.35)]'
                      : 'border-[#E2E2DA] bg-white text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`text-xs font-bold tracking-wide ${
                          isSelected ? 'text-[#D4FF3F]' : 'text-[#55554F]'
                        }`}
                      >
                        {item.index}. {item.category}
                      </span>
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          isSelected ? 'bg-[#D4FF3F] text-[#111111]' : 'bg-[#F5F5F0] text-[#111111]'
                        }`}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </span>
                    </div>

                    <h3
                      className={`text-lg font-bold leading-snug mb-3 ${
                        isSelected ? 'text-white' : 'text-[#111111]'
                      }`}
                    >
                      {item.title}
                    </h3>

                    {isControl ? (
                      <p
                        className={`text-sm leading-relaxed m-0 ${
                          isSelected ? 'text-white/85' : 'text-[#464642]'
                        }`}
                      >
                        {item.wiseshipsFix}
                      </p>
                    ) : (
                      <p
                        className={`text-sm leading-relaxed m-0 ${
                          isSelected ? 'text-white/80' : 'text-[#55554F]'
                        }`}
                      >
                        {item.chaosSymptom}
                      </p>
                    )}
                  </div>

                  <div
                    className={`mt-5 pt-4 border-t flex items-center justify-between gap-2 ${
                      isSelected ? 'border-white/15' : 'border-[#ECECE6]'
                    }`}
                  >
                    <div className="min-w-0">
                      <strong
                        className={`block text-xl font-extrabold tabular-nums ${
                          isControl
                            ? isSelected
                              ? 'text-[#D4FF3F]'
                              : 'text-[#12A150]'
                            : isSelected
                              ? 'text-[#FF9E9E]'
                              : 'text-[#D92D20]'
                        }`}
                      >
                        {isControl ? item.impactMetric : tr('Pérdida directa', 'Direct leakage')}
                      </strong>
                      <span
                        className={`block text-xs truncate ${
                          isSelected ? 'text-white/70' : 'text-[#6B6B65]'
                        }`}
                      >
                        {isControl ? item.impactLabel : item.category}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
                        isSelected ? 'text-[#D4FF3F]' : 'text-[#111111]'
                      }`}
                    >
                      {tr('Ver detalle', 'View details')}
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-5 rounded-3xl border border-[#E2E2DA] bg-white p-6 md:p-8 min-w-0">
            <div className="min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#D92D20] mb-2">
                  <AlertTriangle size={15} aria-hidden="true" />
                  <span>
                    {tr('Sin sistema', 'Without system')} · {selectedStress.category}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#111111] mb-3">{selectedStress.title}</h3>
                <p className="text-sm text-[#55554F] mb-5">{selectedStress.realLoss}</p>

                <ul className="grid gap-3">
                  {selectedStress.chaosEvidence.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 rounded-xl border border-[#F2D0D0] bg-[#FFF8F8] px-4 py-3 text-sm text-[#111111]"
                    >
                      <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#D92D20]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="m-0 mt-5 text-xs text-[#6B6B65]">
                {tr(
                  'Resultado habitual en operación manual: estrés constante al cierre de turno, reclamos de clientes y cargos extra que erosionan tu utilidad.',
                  'Typical manual outcome: end-of-shift fire drills, client disputes, and unbilled charges eroding job profit.'
                )}
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-[#111111] text-white p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-bold text-[#D4FF3F]">
                    {tr('Con WiseShips', 'With WiseShips')} · {selectedStress.impactMetric} {selectedStress.impactLabel}
                  </span>
                  <CheckCircle2 size={18} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                </div>

                <h4 className="text-lg md:text-xl font-bold text-white mb-4 leading-snug">
                  {selectedStress.wiseshipsFix}
                </h4>

                <ul className="grid gap-2.5 mb-6">
                  {selectedStress.fixBullets.map((fix) => (
                    <li
                      key={fix}
                      className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white/90"
                    >
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#D4FF3F]" aria-hidden="true" />
                      <span>{fix}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4FF3F] px-5 py-3 text-xs font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0 whitespace-nowrap"
                >
                  {tr('Resolver esto en mi Cuenta', 'Fix This in My Account')}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(
                      tr(`Resolver caso: ${selectedStress.category}`, `Resolve workflow: ${selectedStress.category}`)
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-transparent px-4 py-3 text-xs font-bold text-white hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
                >
                  {tr('Ver solución en Demo', 'See Solution Live')}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Contraste directo: Pizarrón saturado de oficina vs Tablero WiseShips */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5 min-w-0">
            <div className="rounded-3xl border border-[#E2E2DA] bg-[#FAF9F6] p-6 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E5E5DD]">
                <strong className="text-sm font-bold text-[#111111]">
                  {tr(
                    'Pizarrón de tráfico + Excel sin control (Lunes 10:15 a. m.)',
                    'Dispatch whiteboard + uncontrolled Excel (Monday 10:15 AM)'
                  )}
                </strong>
                <span className="text-xs font-bold text-[#D92D20]">{tr('Sin responsable', 'Unassigned')}</span>
              </div>
              <div className="grid gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111] line-through decoration-[#D92D20]/60">
                    {tr(
                      'MSCU-482190 · Urgente validar previo (borrado parcial en pizarrón)',
                      'MSCU-482190 · Urgent pre-inspection check (partially erased off whiteboard)'
                    )}
                  </span>
                  <span className="font-bold text-[#D92D20] tabular-nums shrink-0">
                    {tr('Día 2 demora', 'Day 2 demurrage')}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    {tr(
                      'Cotización cliente Monterrey · Sin seguimiento desde el jueves',
                      'Monterrey shipper RFQ · No follow-up since Thursday'
                    )}
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">{tr('Lead perdido', 'Lost lead')}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    {tr(
                      'Inspección contenedor LCL · Fotos en celular de supervisor',
                      'LCL container survey · Photos stuck on supervisor phone'
                    )}
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">{tr('Sin expediente', 'No cloud file')}</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#111111] bg-[#111111] text-white p-6 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/15">
                <strong className="text-sm font-bold text-white">
                  {tr('Misma operación gobernada en WiseShips CRM', 'Same desk governed inside WiseShips CRM')}
                </strong>
                <span className="text-xs font-bold text-[#D4FF3F]">{tr('Todo bajo control', 'Under full control')}</span>
              </div>
              <div className="grid gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    {tr(
                      'EJEMPLO-482190 · Previo asignado a Tráfico · Link enviado al cliente',
                      'SAMPLE-482190 · Pre-inspection assigned to Dispatch · Live link sent'
                    )}
                  </span>
                  <span className="font-bold text-[#D4FF3F] tabular-nums shrink-0">{tr('A tiempo', 'On time')}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    {tr(
                      'Cotización Monterrey · Alerta 24 h ejecutada · Aprobada en línea',
                      'Monterrey shipper RFQ · 24h alert completed · Approved online'
                    )}
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">{tr('Booking activo', 'Active booking')}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    {tr(
                      'Inspección LCL · Acta con fotos y PDF VUCEM archivados en S3',
                      'LCL survey · Photo report & VUCEM PDF archived in AWS S3'
                    )}
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">{tr('Auditado', 'Audited')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Industrias y Especialidades ===== */}
      <section className="sec" id="industries">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Especialidades', 'Vertical Coverage')}</span>
              <h2>
                {tr('Flujos logísticos para ', 'Freight workflows for ')}
                <span className="serif">{tr('cada operación', 'every operation')}</span>
                <HeadNote text={tr('multimodal', 'multimodal')} />
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Pasa el cursor sobre cualquier tarjeta para ver el cuello de botella que eliminamos y cómo WiseShips lo resuelve de principio a fin.',
                'Hover over any card to compare the bottleneck eliminated and how WiseShips solves it end to end.'
              )}
            </p>
          </div>

          <div className="indy">
            {industries.map((ind, idx) => {
              const Icon = ind.icon;
              const modClass =
                ind.variant === 'wide-dark'
                  ? ' indy__card--wide indy__card--dark'
                  : ind.variant === 'lime'
                    ? ' indy__card--lime'
                    : ind.variant === 'wide'
                      ? ' indy__card--wide'
                      : '';
              const delay = idx % 3 === 1 ? ' d-1' : idx % 3 === 2 ? ' d-2' : '';

              return (
                <button
                  key={ind.name}
                  type="button"
                  className={`indy__card${modClass} reveal${delay} text-left cursor-pointer`}
                  onClick={() =>
                    onOpenDetail({
                      tag: tr(`Automatización · ${ind.name}`, `Workflow · ${ind.name}`),
                      title: `${ind.name}: ${ind.stat} ${ind.unit}`,
                      summary: `${ind.problem} ${ind.solution}`,
                      bullets: [...ind.bullets],
                    })
                  }
                >
                  <span className="indy__bg" aria-hidden="true">
                    <Icon size={120} />
                  </span>
                  <span className="indy__ico">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="indy__res">
                    <b>{ind.stat}</b>
                    {ind.unit}
                  </span>
                  <span className="indy__name">{ind.name}</span>
                  <span className="indy__ps">
                    <span className="indy__p">
                      <em>{tr('Problema', 'Bottleneck')}</em>
                      {ind.problem}
                    </span>
                    <span className="indy__s">
                      <em>{tr('Solución', 'Solution')}</em>
                      {ind.solution}
                    </span>
                  </span>
                  <span className="indy__go" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              className="indy__card indy__card--ask reveal d-3 text-left cursor-pointer"
              onClick={() => onOpenBooking(tr('Flujo logístico a medida', 'Custom logistics workflow'))}
            >
              <span className="indy__plus" aria-hidden="true">
                <Wand2 size={24} />
              </span>
              <span className="indy__name">{tr('¿Módulos a la medida?', 'Need custom modules?')}</span>
              <span className="indy__asktxt">
                {tr(
                  'Nuestro equipo propio de desarrollo adapta flujos para cargas proyecto, inspecciones previas, hazmat y cadena fría.',
                  'Our in-house engineering team adapts workflows for project cargo, pre-clearances, hazmat, and cold chain.'
                )}
              </span>
              <span className="indy__asklink">
                {tr('Agenda una reunión', 'Book a meeting')}
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Explorador de Flujos ===== */}
      <section className="sec sec--surface" id="explorer">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <GitBranch size={14} aria-hidden="true" />
                {tr('Explorador de Flujos', 'Workflow Explorer')}
              </span>
              <h2>
                {tr('Explora cada paso ', 'Explore each step ')}
                <span className="serif">{tr('según tu rol', 'by team role')}</span>
                <HeadNote text={tr('elige una pestaña', 'pick a role')} />
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Selecciona un perfil operativo para ver paso a paso cómo WiseShips reemplaza el caos manual y protege cada cuenta.',
                'Select an operational role to see step by step how WiseShips replaces manual work and protects margin.'
              )}
            </p>
          </div>

          <div className="uxp reveal">
            <div className="uxp__tabs" role="tablist" aria-label={tr('Perfiles logísticos', 'Operational profiles')}>
              {explorerTabs.map((tab, idx) => {
                const Icon = tab.icon;
                const isSelected = idx === activeTab;
                return (
                  <button
                    key={tab.id}
                    className={`uxp__tab${isSelected ? ' is-active' : ''}`}
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-controls={tab.id}
                    onClick={() => setActiveTab(idx)}
                  >
                    <span className={`ico ${tab.icoClass}`}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="uxp__panel" id={currentTab.id} role="tabpanel" aria-labelledby={`tab-${currentTab.id}`}>
              <div className="uxp__flow">
                <h3>{currentTab.heading}</h3>
                <ol className="chain chain--4">
                  {currentTab.steps.map((s) => {
                    const StepIcon = s.icon;
                    return (
                      <li key={s.text}>
                        <span className="ic" aria-hidden="true">
                          <StepIcon size={18} />
                        </span>
                        {s.text}
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="uxp__result">
                <span>{tr('Beneficio operativo', 'Operational gain')}</span>
                <b>{currentTab.metric}</b>
                <p>
                  <strong>{currentTab.metricLabel}</strong>
                  <br />
                  {currentTab.note}
                </p>
                <button
                  type="button"
                  className="link-x border-0 bg-transparent cursor-pointer"
                  onClick={() => onOpenBooking(`Demo: ${currentTab.label}`)}
                >
                  {currentTab.ctaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Pilares Operativos Verificables ===== */}
      <section className="sec pb-0" aria-label={tr('Pilares técnicos de la plataforma', 'Platform technical pillars')}>
        <div className="wrap">
          <div className="nums reveal">
            <span className="nums__word" aria-hidden="true">
              CONTROL
            </span>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--icons" aria-hidden="true">
                <span className="nchip">
                  <ShoppingCart size={16} />
                </span>
                <span className="nchip">
                  <Building size={16} />
                </span>
                <span className="nchip">
                  <HeartPulse size={16} />
                </span>
                <span className="nchip">
                  <FileSpreadsheet size={16} />
                </span>
                <span className="nchip">
                  <Scale size={16} />
                </span>
                <span className="nchip">
                  <ChefHat size={16} />
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={4} />
              </span>
              <b className="nums__label">{tr('Modos logísticos', 'Freight modes')}</b>
              <small>{tr('Marítimo, aéreo, terrestre y paquetería', 'Ocean, air, road & parcel')}</small>
            </div>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--bars" aria-hidden="true">
                <i className="h-30" />
                <i className="h-40" />
                <i className="h-50" />
                <i className="h-60" />
                <i className="h-70" />
                <i className="h-80" />
                <i className="h-100" />
              </div>
              <span className="stat__num">
                <AnimatedCounter target={3} />
              </span>
              <b className="nums__label">{tr('Paqueterías en portal', 'Integrated parcel carriers')}</b>
              <small>{tr('FedEx, Estafeta y DHL vía /login', 'FedEx, Estafeta & DHL via /login')}</small>
            </div>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--ring" aria-hidden="true">
                <span>
                  <b>DPI</b>
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={300} />
              </span>
              <b className="nums__label">{tr('Compresión VUCEM', 'VUCEM Compression')}</b>
              <small>{tr('Expedientes < 3 MB respaldados en S3', 'Files < 3 MB stored on AWS S3')}</small>
            </div>

            <div className="nums__cell nums__cell--hl">
              <div className="nums__vis nums__vis--clock" aria-hidden="true">
                <Clock size={22} />
              </div>
              <span className="stat__num">CFDI 4.0</span>
              <b className="nums__label">Carta Porte 3.1</b>
              <small>{tr('Timbrado directo desde cada embarque', 'Stamped directly from each shipment')}</small>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word={tr('A MEDIDA', 'CUSTOM')}
        kicker={tr(
          'Desarrolladores propios · Atención Lun–Vie 9:00 AM – 3:00 PM CDMX',
          'In-house engineering · Support Mon–Fri 9:00 AM – 3:00 PM CDMX'
        )}
        heading={tr(
          '¿Sigues controlando tu operación en pizarrones o Excel?',
          'Still running shipments off whiteboards and Excel sheets?'
        )}
        description={tr(
          'Digitalizamos tus embarques, inspecciones y seguimiento comercial con módulos adaptados a tu forma real de trabajar.',
          'We digitize your shipments, yard inspections, and sales pipeline with modules tailored to your actual workflows.'
        )}
        primaryLabel={tr('Crear Cuenta en WiseShips', 'Create WiseShips Account')}
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel={tr('Agendar Llamada', 'Book a Call')}
        onSecondaryClick={() =>
          onOpenBooking(
            tr('Reunión sobre módulos a la medida y migración de Excel', 'Custom modules & Excel migration call')
          )
        }
        perks={[
          tr('Desarrolladores propios', 'In-house developers'),
          tr('Migración guiada', 'Guided onboarding'),
          tr('Cero Excel ni papel', 'Zero Excel or paper'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Ingeniería WiseShips', 'WiseShips Engineering'),
          status: tr('Lun–Vie · 9:00 AM – 3:00 PM CDMX', 'Mon–Fri · 9:00 AM – 3:00 PM CDMX'),
          msg1: tr(
            '¡Hola! ¿Qué tareas siguen llevando en pizarrones o Excel en tu oficina?',
            'Hi there! Which workflows is your desk still managing on whiteboards or Excel?'
          ),
          msgMe: tr(
            'Pendientes de despacho, cotizaciones olvidadas e inspecciones en puerto.',
            'Dispatch checklists, unfollowed quotes, and port cargo inspections.'
          ),
          msg2: tr(
            'WiseShips ordena cada tarea con alertas y seguimiento a clientes desde el día uno. Te lo mostramos en 45 min.',
            'WiseShips structures every task with alerts and client visibility from day one. See it in 45 min.'
          ),
        }}
        badgeText={tr('AGENDA REUNIÓN • AGENDA REUNIÓN • ', 'BOOK A MEETING • BOOK A MEETING • ')}
      />

      <BigMarqueeBanner
        onClick={() => onOpenBooking(tr('Reunión operativa de 45 minutos', '45-minute technical call'))}
      />
    </>
  );
}
