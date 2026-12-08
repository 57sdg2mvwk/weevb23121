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

const STRESS_SCENARIOS: StressScenario[] = [
  {
    id: 'stress-whiteboard',
    index: '01',
    category: 'Pizarrones y Post-its',
    title: 'Pizarrones llenos, tachones y embarques borrados por error',
    icon: Kanban,
    chaosSymptom:
      'Operaciones completas dependen de un pizarrón acrílico saturado o libretas de escritorio. Cuando cambia el turno o alguien borra una línea, nadie sabe qué contenedor ya liberó aduana ni qué inspección urge hoy.',
    realLoss: 'Retrasos en despacho, doble programación de transporte y cero historial por cliente.',
    chaosEvidence: [
      'Anotaciones ilegibles de BL, naviera y pedimento sin respaldo digital',
      'Sin alertas cuando cambia el ETA del buque o vence un previo',
      'Cada ejecutivo lleva su propia libreta y el equipo opera a ciegas',
    ],
    wiseshipsFix:
      'Tablero operativo centralizado con estatus en vivo, historial auditable por expediente y responsables claros en cada hito.',
    fixBullets: [
      'Vista unificada por etapa: cotizado, en tránsito, previo, despacho y entregado',
      'Registro automático de quién movió cada tarea, fecha y hora exacta',
      'Filtros instantáneos por ejecutivo, cliente, aduana o fecha límite',
    ],
    impactMetric: '100%',
    impactLabel: 'trazabilidad sin pizarrones',
  },
  {
    id: 'stress-excel',
    index: '02',
    category: 'Archivos Excel Rotos',
    title: 'Hojas de cálculo duplicadas y fórmulas dañadas al cerrar mes',
    icon: FileSpreadsheet,
    chaosSymptom:
      'Circulan 8 versiones del mismo archivo ("Embarques_Abril_FINAL_v4.xlsx"). Alguien borra una fórmula de tipo de cambio o olvida capturar un almacenaje, y el error se descubre cuando ya se cobró al cliente.',
    realLoss: 'Fugas silenciosas de margen del 8% al 15% por demoras y gastos no refacturados.',
    chaosEvidence: [
      'Fórmulas manuales para convertir USD/MXN y prorratear fletes consolidados',
      'Bloqueos de archivo compartido: solo una persona puede editar a la vez',
      'Horas perdidas cada viernes armando reportes para dirección',
    ],
    wiseshipsFix:
      'Un solo registro por operación que vincula tarifas, costos de carriers, gastos aduanales, facturación CFDI y utilidad neta real.',
    fixBullets: [
      'Margen operativo calculado automáticamente por embarque y cliente',
      'Múltiples áreas capturando en tiempo real sin sobrescribir celdas',
      'Reportes financieros y P&L descargables en un clic',
    ],
    impactMetric: '−14 h',
    impactLabel: 'semanales de captura manual',
  },
  {
    id: 'stress-leads',
    index: '03',
    category: 'Fuga de Clientes',
    title: 'Cero seguimiento a cotizaciones: los clientes se enfrían y se van',
    icon: UserX,
    chaosSymptom:
      'Llega una solicitud de tarifa urgente por correo o WhatsApp; pasa a una carpeta, nadie da seguimiento a las 24 horas y el importador cierra con otro forwarder que sí contestó a tiempo.',
    realLoss: 'Hasta 35% de cotizaciones cotizadas con esfuerzo terminan perdidas por falta de atención.',
    chaosEvidence: [
      'Sin recordatorios de cuándo volver a llamar a un prospecto o cliente',
      'Propuestas enviadas como PDFs estáticos sin saber si el cliente las abrió',
      'Cuando renuncia un vendedor, sus cuentas y acuerdos se quedan sin dueño',
    ],
    wiseshipsFix:
      'Embudo comercial integrado al tarifario con seguimiento programado, enlaces vivos de cotización y conversión a cliente en un clic.',
    fixBullets: [
      'Alertas automáticas de cotizaciones sin respuesta a las 24 y 48 horas',
      'Enlace público interactivo donde el cliente revisa y aprueba la tarifa',
      'Historial completo de cada cuenta para que ningún contacto quede huérfano',
    ],
    impactMetric: '2.1x',
    impactLabel: 'tasa de cierre en cotizaciones',
  },
  {
    id: 'stress-tasks',
    index: '04',
    category: 'Tareas Sin Seguimiento',
    title: '¿Tú pediste el previo o era tráfico? Cero control de pendientes',
    icon: Clock,
    chaosSymptom:
      'El trabajo diario se coordina gritando por la oficina o en 12 grupos de chat. Nadie confirma si ya se validó el COVE, si se solicitó la cita de andén o si el proveedor mandó el Packing List correcto.',
    realLoss: 'Contenedores detenidos en fin de semana porque una tarea clave quedó en el aire.',
    chaosEvidence: [
      'Instrucciones enterradas entre decenas de mensajes y audios de WhatsApp',
      'Sin checklists obligatorios por tipo de despacho (marítimo, aéreo o inspección)',
      'Cuellos de botella invisibles hasta que el cliente llama molesto',
    ],
    wiseshipsFix:
      'Checklists automáticos por operación con tareas asignadas, fechas de vencimiento y escalamiento preventivo antes de caer en demoras.',
    fixBullets: [
      'Cada embarque o inspección genera sus tareas estándar al instante',
      'Notificación directa al responsable cuando una fecha límite está por vencer',
      'Tablero de pendientes por usuario para iniciar el día con prioridades claras',
    ],
    impactMetric: '−82%',
    impactLabel: 'omisiones en despacho',
  },
  {
    id: 'stress-losses',
    index: '05',
    category: 'Demoras y Pérdidas',
    title: 'Falta de atención a días libres que cuesta miles de dólares',
    icon: TrendingDown,
    chaosSymptom:
      'Por no monitorear a tiempo el arribo, el pago de garantía o la liberación de BL, se vencen los días libres en terminal. Las demoras y almacenajes superan la ganancia del embarque.',
    realLoss: 'Multas, estadías de transporte y pérdida definitiva de cuentas clave.',
    chaosEvidence: [
      'Revisión manual uno por uno en portales de navieras cada madrugada',
      'El cliente se entera tarde de que su carga tiene rojo aduanal o inspección',
      'Disputas comerciales por cargos extra que pudieron evitarse con aviso temprano',
    ],
    wiseshipsFix:
      'Alertas automáticas de días libres de demora, hitos portuarios y enlace de tracking que mantiene informado al cliente sin desgaste.',
    fixBullets: [
      'Semáforo preventivo de días libres de contenedor en puerto y patio',
      'Actualizaciones automáticas de hitos enviadas al consignatario',
      'Registro de evidencias e inspecciones para proteger tu responsabilidad',
    ],
    impactMetric: '−70%',
    impactLabel: 'reclamos por demoras evitables',
  },
  {
    id: 'stress-paper',
    index: '06',
    category: 'Papel y Búsqueda Eterna',
    title: 'Carpetas físicas, PDFs pesados y fotos perdidas en chats',
    icon: ShieldAlert,
    chaosSymptom:
      'Para auditar una operación pasada hay que buscar en archiveros, descargar adjuntos de correos viejos o pedirle fotos de inspección al supervisor que las tomó en su celular personal.',
    realLoss: 'Horas improductivas y vulnerabilidad ante auditorías SAT, VUCEM o clientes.',
    chaosEvidence: [
      'PDFs de pedimentos y BL que superan el límite de peso de portales oficiales',
      'Evidencias fotográficas de previo sin orden ni vínculo al número de embarque',
      'Cero respaldo centralizado cuando se daña una computadora de oficina',
    ],
    wiseshipsFix:
      'Expediente digital único en la nube por operación con compresión PDF integrada, extracción de datos y archivo fotográfico inmediato.',
    fixBullets: [
      'Bóveda documental en AWS S3 ordenada por cliente y referencia',
      'Compresor integrado calibrado a 300 DPI y límites de VUCEM',
      'Búsqueda instantánea por BL, pedimento, contenedor o RFC en segundos',
    ],
    impactMetric: '3 seg',
    impactLabel: 'para ubicar cualquier expediente',
  },
];

const REEL_ITEMS = [
  { icon: Kanban, title: 'Adiós Pizarrones', desc: 'Control digital por etapa y dueño', stat: '100%' },
  { icon: FileSpreadsheet, title: 'Cero Excel Roto', desc: 'Costos, margen y CFDI en vivo', stat: '−14h' },
  { icon: UserX, title: 'Cero Leads Perdidos', desc: 'Alertas de seguimiento automático', stat: '2.1x' },
  { icon: ClipboardList, title: 'Tareas Asignadas', desc: 'Checklists por embarque e inspección', stat: '−82%' },
  { icon: TrendingDown, title: 'Menos Demoras', desc: 'Semáforo de días libres y ETAs', stat: '−70%' },
  { icon: GitBranch, title: 'Freight Forwarders', desc: 'De cotización a despacho en segundos', stat: '+62%' },
  { icon: Kanban, title: 'Adiós Pizarrones', desc: 'Control digital por etapa y dueño', stat: '100%' },
  { icon: FileSpreadsheet, title: 'Cero Excel Roto', desc: 'Costos, margen y CFDI en vivo', stat: '−14h' },
  { icon: UserX, title: 'Cero Leads Perdidos', desc: 'Alertas de seguimiento automático', stat: '2.1x' },
];

const INDUSTRIES = [
  {
    name: 'Freight Forwarders',
    stat: '+62%',
    unit: 'cargas operadas',
    problem: 'Pizarrones llenos, hojas de Excel y chats aislados frenan cada despacho y generan olvidos.',
    solution: 'Centraliza embarques marítimos, aéreos, terrestres e intermodales con tareas por responsable.',
    icon: GitBranch,
    variant: 'wide-dark',
    bullets: [
      'Convierte cotizaciones aprobadas en embarques activos con checklist automático',
      'Enlaces públicos de tracking y cotización responsivos en cualquier celular',
      'Administra carriers como Maersk Line, DHL Express y Kuehne+Nagel en un catálogo',
    ],
  },
  {
    name: 'Inspecciones y Previos',
    stat: '−85%',
    unit: 'tiempos de reporte',
    problem: 'Hojas de papel en almacén, fotos perdidas en WhatsApp y actas enviadas días tarde.',
    solution: 'Captura de inspección en campo vinculada directo al expediente con evidencia fotográfica.',
    icon: SearchCheck,
    variant: 'default',
    bullets: [
      'Actas digitales de previo y revisión física sin transcripción en oficina',
      'Fotos fechadas, conteo de bultos y discrepancias ligadas al embarque',
      'Envío automático de hallazgos al cliente e importador en tiempo real',
    ],
  },
  {
    name: 'Agentes Aduanales',
    stat: '90%',
    unit: 'docs más ágiles',
    problem: 'PDFs pesados, carpetas de papel y revisión manual de BLs atascan los portales de aduana.',
    solution: 'Extracción inteligente, compresión PDF VUCEM y bóveda compartida en AWS S3.',
    icon: FileSpreadsheet,
    variant: 'lime',
    bullets: [
      'Comprime BLs, packing lists y pedimentos para límites de VUCEM y aduanas',
      'Extrae fracciones arancelarias, pesos, bultos y RFC automáticamente',
      'Historial compartido por empresa resguardado en almacenamiento AWS S3',
    ],
  },
  {
    name: 'CFDI 4.0 y Finanzas',
    stat: '4 seg',
    unit: 'timbrado SAT',
    problem: 'La Carta Porte manual, cargos sin refacturar y facturas vencidas destruyen tu flujo.',
    solution: 'Timbrado FacturAPI 4.0, conciliación bancaria y alertas de cartera vencida.',
    icon: Scale,
    variant: 'default',
    bullets: [
      'Emisión oficial de CFDI 4.0 y Complemento Carta Porte directo desde el embarque',
      'Alertas automáticas de facturas vencidas y demoras pendientes de cobro',
      'Bloqueo de divisa preferida por cuenta de cliente y documento fiscal',
    ],
  },
  {
    name: 'Importadores y Exportadores',
    stat: '−70%',
    unit: 'correos de estatus',
    problem: 'Tu equipo pierde horas respondiendo llamadas por ETAs que nadie actualizó en el Excel.',
    solution: 'Rastreo geoespacial en tiempo real con alertas automáticas de hitos al cliente.',
    icon: ShoppingCart,
    variant: 'default',
    bullets: [
      'Hitos de puerto, aeropuerto y frontera publicados en vivo automáticamente',
      'Visibilidad de costos puestos en destino (landed cost) en USD, MXN y EUR',
      'Un enlace limpio para proveedores y equipos internos de cadena de suministro',
    ],
  },
  {
    name: 'Autotransporte y Cruce',
    stat: '24/7',
    unit: 'despacho y GPS',
    problem: 'Llamadas a operadores, citas perdidas y programación en pizarrón saturan a tráfico.',
    solution: 'Rastreo geoespacial, bitácora de citas en andén y Carta Porte instantánea.',
    icon: Headphones,
    variant: 'wide',
    bullets: [
      'Geocercas y alertas GPS en corredores nacionales y cruce México–EE. UU.',
      'Complemento Carta Porte automático vinculado a operador, tracto y placas',
      'Confirmación de citas en andén y registro de prueba de entrega (POD)',
    ],
  },
  {
    name: 'Carga Aérea (AWB)',
    stat: '−50%',
    unit: 'tiempo al cotizar',
    problem: 'Cotizaciones urgentes esperan horas por cálculo volumétrico mientras el cliente compra en otro lado.',
    solution: 'Tarifario dinámico aéreo con cálculo automático de peso cobrable y tracking de guía.',
    icon: TrendingUp,
    variant: 'default',
    bullets: [
      'Cálculo dinámico de peso cobrable (kg volumétrico), fuel y seguridad',
      'Cotizaciones compartibles aprobadas por el cliente con un solo clic',
      'Hitos de vuelo desde recolección hasta liberación en aduana aeroportuaria',
    ],
  },
  {
    name: 'Operadores 3PL y Almacén',
    stat: '360°',
    unit: 'control de margen',
    problem: 'Estadías, almacenajes y maniobras anotados en papel se quedan sin refacturar al cierre.',
    solution: 'Libro operativo, aduanal y financiero unificado por cada embarque.',
    icon: GraduationCap,
    variant: 'default',
    bullets: [
      'Asigna estadías, almacenajes y gastos aduanales directo al P&L del embarque',
      'Rentabilidad bruta en tiempo real por cliente, ruta y ejecutivo comercial',
      'Conciliación bancaria automatizada de transferencias recibidas',
    ],
  },
  {
    name: 'Comercial y Seguimiento',
    stat: '2.1x',
    unit: 'cierre de cuentas',
    problem: 'Los prospectos se olvidan entre notas adhesivas y correos sin asignar responsable.',
    solution: 'CRM comercial con recordatorios automáticos, conversión lead-a-cliente y tarifario.',
    icon: ChefHat,
    variant: 'default',
    bullets: [
      'Control de estatus de prospectos, alertas de seguimiento y condiciones comerciales',
      'Convierte propuestas ganadoras en clientes y embarques activos en un clic',
      'Cero pérdida de cartera si cambia un ejecutivo comercial',
    ],
  },
] as const;

const EXPLORER_TABS = [
  {
    id: 'ux-1',
    label: 'Freight Forwarders',
    icon: GitBranch,
    icoClass: 'ico--c5',
    heading: 'Elimina el Excel y el pizarrón desde la cotización hasta la entrega',
    steps: [
      { icon: Mail, text: 'Ingresa RFQ sin hojas sueltas' },
      { icon: Cpu, text: 'Cotiza con márgenes protegidos' },
      { icon: Calendar, text: 'Asigna tareas y fechas límite' },
      { icon: SearchCheck, text: 'Cliente sigue su carga en vivo' },
    ],
    metric: '+62%',
    metricLabel: 'embarques operados sin caos',
    note: 'Antes: 45 min buscando versiones de Excel. Con WiseShips: 2 min con trazabilidad total.',
    ctaLabel: 'Explorar Flujo Forwarder',
  },
  {
    id: 'ux-2',
    label: 'Inspecciones y Aduanas',
    icon: FileSpreadsheet,
    icoClass: 'ico--c1',
    heading: 'Adiós carpetas físicas y fotos regadas en grupos de WhatsApp',
    steps: [
      { icon: FileText, text: 'Sube pedimento, BL y fotos' },
      { icon: Cpu, text: 'Extrae fracciones, pesos y RFC' },
      { icon: ShieldAlert, text: 'Comprime a 300 DPI para VUCEM' },
      { icon: Database, text: 'Respaldo seguro en AWS S3' },
    ],
    metric: '90%',
    metricLabel: 'menos tiempo documental',
    note: 'Cero actas de inspección extraviadas ni rechazos por peso de archivo.',
    ctaLabel: 'Explorar Flujo Aduanal',
  },
  {
    id: 'ux-3',
    label: 'Finanzas y Márgenes',
    icon: Scale,
    icoClass: 'ico--c4',
    heading: 'Detecta fugas, demoras y facturas vencidas antes del cierre',
    steps: [
      { icon: FileText, text: 'Cargos extra al P&L en vivo' },
      { icon: Cpu, text: 'Timbra CFDI 4.0 y Carta Porte' },
      { icon: ShieldAlert, text: 'Alerta de cartera y días libres' },
      { icon: Database, text: 'Concilia saldo multimoneda' },
    ],
    metric: '4 seg',
    metricLabel: 'timbrado directo del embarque',
    note: 'Cero recaptura entre tráfico, almacén y contabilidad.',
    ctaLabel: 'Explorar Flujo Fiscal',
  },
  {
    id: 'ux-4',
    label: 'Atención a Clientes',
    icon: PhoneCall,
    icoClass: 'ico--c3',
    heading: 'Atiende cada cliente a tiempo sin depender de la memoria del equipo',
    steps: [
      { icon: MessageSquare, text: 'Recordatorio automático 24 h' },
      { icon: Clock, text: 'Enlace con mapa GPS y ETA' },
      { icon: Calendar, text: 'Aviso preventivo de despacho' },
      { icon: MessageSquareHeart, text: 'Descarga de POD y CFDI 24/7' },
    ],
    metric: '−70%',
    metricLabel: 'llamadas pidiendo estatus',
    note: 'Tus clientes sienten control total y dejan de cotizar con la competencia.',
    ctaLabel: 'Explorar Flujo Atención',
  },
];

export function UseCasesPage({ onNavigate, onOpenBooking, onOpenDetail }: UseCasesPageProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [stressView, setStressView] = useState<'chaos' | 'control'>('chaos');
  const [selectedStressId, setSelectedStressId] = useState<string>(STRESS_SCENARIOS[0].id);
  const currentTab = EXPLORER_TABS[activeTab];
  const selectedStress = STRESS_SCENARIOS.find((s) => s.id === selectedStressId) ?? STRESS_SCENARIOS[0];

  return (
    <>
      <PageBanner
        word="CASOS"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Casos de Uso' }]}
        titleLead="Casos reales de"
        titleScribble="Estrés y Control"
        lead="Si hoy operas con pizarrones llenos, hojas de Excel rotas, tareas olvidadas y clientes sin seguimiento, mira cómo WiseShips elimina las pérdidas desde la primera semana."
        primaryButton={{
          label: 'Dejar el Excel Hoy',
          route: 'signup',
        }}
        secondaryButton={{
          label: 'Agendar Demo en Vivo',
          onClick: () => onOpenBooking('Diagnóstico de operación sin Excel ni pizarrones'),
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--reel reveal d-2" aria-hidden="true">
            <div className="reel">
              <div className="reel__head">
                <b>Caos resuelto hoy</b>
                <span>350+ flujos activos</span>
              </div>
              <div className="reel__window">
                <span className="reel__frame" />
                <ul className="reel__track">
                  {REEL_ITEMS.map((item, idx) => {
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
              del caos al
              <br />
              control total
            </span>
          </div>
        }
      />

      {/* ===== Casos de Estrés Operativo: Papel, Excel y Pizarrones Llenos ===== */}
      <section className="sec sec--surface" id="stress-cases">
        <div className="wrap min-w-0">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Realidad en la Oficina</span>
              <h2>
                El costo real de operar entre <span className="serif">papel, Excel y pizarrones</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Cada tarea olvidada, cada archivo duplicado y cada cliente sin respuesta se traduce directamente en
              demoras, reclamos y pérdida de cuentas.
            </p>
          </div>

          {/* Selector de perspectiva + Comparativa Pizarrón/Excel vs WiseShips */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E2DA] bg-white p-4">
            <div className="min-w-0">
              <p className="m-0 text-sm font-bold text-[#111111]">
                Compara cómo luce una operación desordenada frente a un flujo gobernado en WiseShips
              </p>
              <p className="m-0 text-xs text-[#55554F]">
                Haz clic en cualquier escenario para inspeccionar el impacto operativo y financiero.
              </p>
            </div>

            <div
              className="inline-flex items-center rounded-full border border-[#DCDCD4] bg-[#FAF9F6] p-1 shrink-0"
              role="group"
              aria-label="Modo de visualización de escenarios"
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
                Escenario Estrés (Papel / Excel)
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
                Con WiseShips CRM
              </button>
            </div>
          </div>

          {/* Grid de 6 casos de estrés concretos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 min-w-0">
            {STRESS_SCENARIOS.map((item) => {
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
                        {isControl ? item.impactMetric : 'Pérdida directa'}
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
                      Ver detalle
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Panel Profundo de Comparativa Activa (Antes vs Con WiseShips) */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-5 rounded-3xl border border-[#E2E2DA] bg-white p-6 md:p-8 min-w-0">
            <div className="min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#D92D20] mb-2">
                  <AlertTriangle size={15} aria-hidden="true" />
                  <span>Sin sistema · {selectedStress.category}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#111111] mb-3">
                  {selectedStress.title}
                </h3>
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
                Resultado habitual en operación manual: estrés constante al cierre de turno, reclamos de clientes y
                cargos extra que erosionan tu utilidad.
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-[#111111] text-white p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-bold text-[#D4FF3F]">
                    Con WiseShips · {selectedStress.impactMetric} {selectedStress.impactLabel}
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
                  Resolver esto en mi Cuenta
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBooking(`Resolver caso: ${selectedStress.category}`)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-transparent px-4 py-3 text-xs font-bold text-white hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
                >
                  Ver solución en Demo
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
                  Pizarrón de tráfico + Excel sin control (Lunes 10:15 a. m.)
                </strong>
                <span className="text-xs font-bold text-[#D92D20]">Sin responsable</span>
              </div>
              <div className="grid gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111] line-through decoration-[#D92D20]/60">
                    MSCU-482190 · Urgente validar previo (borrado parcial en pizarrón)
                  </span>
                  <span className="font-bold text-[#D92D20] tabular-nums shrink-0">Día 2 demora</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    Cotización cliente Monterrey · Sin seguimiento desde el jueves
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">Lead perdido</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    Inspección contenedor LCL · Fotos en celular de supervisor
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">Sin expediente</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#111111] bg-[#111111] text-white p-6 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/15">
                <strong className="text-sm font-bold text-white">
                  Misma operación gobernada en WiseShips CRM
                </strong>
                <span className="text-xs font-bold text-[#D4FF3F]">Todo bajo control</span>
              </div>
              <div className="grid gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    MSCU-482190 · Previo asignado a Laura G. · Link enviado al cliente
                  </span>
                  <span className="font-bold text-[#D4FF3F] tabular-nums shrink-0">A tiempo</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    Cotización Monterrey · Alerta 24 h ejecutada · Aprobada en línea
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">Booking activo</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    Inspección LCL · Acta con fotos y PDF VUCEM archivados en S3
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">Auditado</span>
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
              <span className="eyebrow">Especialidades</span>
              <h2>
                Flujos logísticos para <span className="serif">cada operación</span>
                <HeadNote text="multimodal" />
              </h2>
            </div>
            <p className="reveal d-1">
              Pasa el cursor sobre cualquier tarjeta para ver el cuello de botella que eliminamos y cómo WiseShips lo
              resuelve de principio a fin.
            </p>
          </div>

          <div className="indy">
            {INDUSTRIES.map((ind, idx) => {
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
                      tag: `Automatización · ${ind.name}`,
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
                      <em>Problema</em>
                      {ind.problem}
                    </span>
                    <span className="indy__s">
                      <em>Solución</em>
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
              onClick={() => onOpenBooking('Flujo logístico a medida')}
            >
              <span className="indy__plus" aria-hidden="true">
                <Wand2 size={24} />
              </span>
              <span className="indy__name">¿Módulos a la medida?</span>
              <span className="indy__asktxt">
                Nuestro equipo propio de desarrollo adapta flujos para cargas proyecto, inspecciones previas, hazmat y
                cadena fría.
              </span>
              <span className="indy__asklink">
                Agenda una reunión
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
                Explorador de Flujos
              </span>
              <h2>
                Explora cada paso <span className="serif">según tu rol</span>
                <HeadNote text="elige una pestaña" />
              </h2>
            </div>
            <p className="reveal d-1">
              Selecciona un perfil operativo para ver paso a paso cómo WiseShips reemplaza el caos manual y protege cada
              cuenta.
            </p>
          </div>

          <div className="uxp reveal">
            <div className="uxp__tabs" role="tablist" aria-label="Perfiles logísticos">
              {EXPLORER_TABS.map((tab, idx) => {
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
                <span>Resultado típico</span>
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

      {/* ===== Cifras de Impacto ===== */}
      <section className="sec pb-0" aria-label="Impacto operativo en números">
        <div className="wrap">
          <div className="nums reveal">
            <span className="nums__word" aria-hidden="true">
              IMPACTO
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
                <AnimatedCounter target={12} />
                <em>+</em>
              </span>
              <b className="nums__label">Verticales logísticas</b>
              <small>De carga general a cadena fría</small>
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
                <AnimatedCounter target={350} />
                <em>+</em>
              </span>
              <b className="nums__label">Flujos activos</b>
              <small>Monitoreados 24/7 en la nube</small>
            </div>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--ring" aria-hidden="true">
                <span>
                  <b>85%</b>
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={85} />
                <em>%</em>
              </span>
              <b className="nums__label">Captura automatizada</b>
              <small>Menos trabajo manual por carga</small>
            </div>

            <div className="nums__cell nums__cell--hl">
              <div className="nums__vis nums__vis--clock" aria-hidden="true">
                <Clock size={22} />
              </div>
              <span className="stat__num">
                <AnimatedCounter target={40} />
                <em>h</em>
              </span>
              <b className="nums__label">Ahorradas al mes por equipo</b>
              <small>Tiempo libre para atender clientes</small>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word="A MEDIDA"
        kicker="Desarrolladores propios disponibles esta semana"
        heading="¿Sigues controlando tu operación en pizarrones o Excel?"
        description="Digitalizamos tus embarques, inspecciones y seguimiento comercial en días, con módulos adaptados a tu forma real de trabajar."
        primaryLabel="Crear Cuenta en WiseShips"
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel="Agendar Llamada"
        onSecondaryClick={() => onOpenBooking('Reunión sobre módulos a la medida y migración de Excel')}
        perks={['Desarrolladores propios', 'Actualizaciones semanales', 'Cero Excel ni papel']}
        chat={{
          avatar: 'DC',
          name: 'David · Soluciones Freight',
          status: 'En línea · responde en 2 h',
          msg1: '¡Hola! ¿Qué tareas siguen llevando en pizarrones o Excel en tu oficina?',
          msgMe: 'Pendientes de despacho, cotizaciones olvidadas e inspecciones en puerto 😩',
          msg2: 'WiseShips ordena cada tarea con alertas y seguimiento a clientes desde el día uno. Te lo mostramos en 45 min.',
        }}
        badgeText="AGENDA REUNIÓN • AGENDA REUNIÓN • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Reunión operativa de 45 minutos')} />
    </>
  );
}
