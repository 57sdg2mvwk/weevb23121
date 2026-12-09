import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Barcode,
  Box,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  Layers,
  LockKeyhole,
  LogIn,
  MapPin,
  PackageCheck,
  Printer,
  Scale,
  ShieldCheck,
  Truck,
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

interface ServiceParcelShippingPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

interface ParcelScenario {
  id: string;
  index: string;
  category: string;
  title: string;
  icon: typeof PackageCheck;
  chaosSymptom: string;
  realLoss: string;
  chaosEvidence: string[];
  wiseshipsFix: string;
  fixBullets: string[];
  impactMetric: string;
  impactLabel: string;
}

const PARCEL_SCENARIOS: ParcelScenario[] = [
  {
    id: 'parcel-portals',
    index: '01',
    category: 'Captura Repetida',
    title: 'Abrir 3 portales web distintos para comparar y emitir cada envío',
    icon: Layers,
    chaosSymptom:
      'El equipo de tráfico teclea la misma dirección, código postal y medidas primero en FedEx, luego en Estafeta y después en DHL para ver qué servicio llega más rápido o cuesta menos.',
    realLoss: 'Hasta 18 minutos perdidos por guía y errores de dedo en colonia o código postal.',
    chaosEvidence: [
      'Tres usuarios y tres contraseñas caducadas que solo conoce una persona',
      'Captura repetida de RFC, contacto y referencias en cada sitio externo',
      'Sin comparativa lado a lado de tiempos de tránsito antes de emitir',
    ],
    wiseshipsFix:
      'Cotizador y emisión multi-carrier unificada dentro de tu sesión WiseShips: captura una vez y elige FedEx, Estafeta o DHL en segundos.',
    fixBullets: [
      'Directorio compartido de remitentes y destinatarios frecuentes sin recaptura',
      'Comparativa transparente de servicio, tránsito y costo en una sola vista',
      'Emisión inmediata de guía protegida bajo tu usuario corporativo (/login)',
    ],
    impactMetric: '1 clic',
    impactLabel: 'para comparar 3 carriers',
  },
  {
    id: 'parcel-extended',
    index: '02',
    category: 'Zonas Extendidas',
    title: 'Cargos sorpresa de reexpedición que salen después en el estado de cuenta',
    icon: MapPin,
    chaosSymptom:
      'Se envía un paquete o muestra urgente creyendo que la tarifa es estándar, pero semanas después llega el cargo por zona extendida cuando la factura al cliente ya se cerró.',
    realLoss: 'Márgenes negativos en última milla y refacturaciones incómodas con el cliente.',
    chaosEvidence: [
      'Sin alerta automática cuando el código postal destino requiere reexpedición',
      'Diferencias entre cobertura urbana de FedEx, Estafeta y DHL sin comparar',
      'Sobrecargos absorbidos por el forwarder o la bodega al cierre de mes',
    ],
    wiseshipsFix:
      'Validación preventiva de código postal y cobertura antes de confirmar la guía, mostrando exactamente qué carrier conviene más en esa ruta.',
    fixBullets: [
      'Detección temprana de Zona Extendida por código postal destino',
      'Alternativa automática entre FedEx, Estafeta y DHL para optimizar costo',
      'Transparencia total desde tu cuenta antes de timbrar el envío',
    ],
    impactMetric: '0',
    impactLabel: 'cargos sorpresa en reexpedición',
  },
  {
    id: 'parcel-volumetric',
    index: '03',
    category: 'Peso Volumétrico',
    title: 'Ajustes de tarifa por diferencias entre peso báscula y volumen',
    icon: Scale,
    chaosSymptom:
      'Al calcular precios “al tanteo” o sin aplicar (Largo × Ancho × Alto) ÷ 5,000, la paquetería reajusta el cobro por peso dimensional y reduce la utilidad del servicio.',
    realLoss: 'Diferencias de 15% a 35% por ajustes posteriores de cubicación.',
    chaosEvidence: [
      'Cotizaciones hechas solo con kilos físicos sin validar dimensiones de caja',
      'Cálculo manual distinto en cada escritorio sin estandarización',
      'Sin historial de medidas para cajas recurrentes del mismo cliente',
    ],
    wiseshipsFix:
      'Motor de cálculo dimensional integrado que determina el peso cobrable exacto antes de emitir cada guía dentro del portal.',
    fixBullets: [
      'Fórmula automática (L×A×H) ÷ 5,000 comparada frente al peso báscula',
      'Plantillas de empaques y cajas frecuentes guardadas por sucursal',
      'Tarifa final clara y auditable ligada al expediente operativo',
    ],
    impactMetric: '100%',
    impactLabel: 'precisión en peso cobrable',
  },
  {
    id: 'parcel-pickups',
    index: '04',
    category: 'Recolecciones',
    title: 'Paquetes listos en bodega esperando recolección que nunca se solicitó',
    icon: Truck,
    chaosSymptom:
      'Se imprime la etiqueta pero nadie levanta el ticket de recolección en el portal del transportista, o el folio queda perdido en una llamada telefónica sin evidencia.',
    realLoss: 'Retrasos de 24 a 48 horas en entregas urgentes y clientes pidiendo explicación.',
    chaosEvidence: [
      'Horarios límite de corte distintos para FedEx, Estafeta y DHL',
      'Sin folio visible de confirmación para vigilancia o recibo en almacén',
      'Múltiples sucursales pidiendo unidades sin coordinación centralizada',
    ],
    wiseshipsFix:
      'Programación directa de recolecciones desde WiseShips con ventanas horarias de tu bodega y número de folio confirmado en el expediente.',
    fixBullets: [
      'Solicitud de recolección en la misma pantalla al generar tus guías',
      'Control de direcciones de almacén y horarios de corte por carrier',
      'Folio de confirmación y manifiesto de entrega listos para imprimir',
    ],
    impactMetric: 'Hoy',
    impactLabel: 'recolección con folio confirmado',
  },
  {
    id: 'parcel-labels',
    index: '05',
    category: 'Etiquetas ZPL y PDF',
    title: 'PDFs sueltos en descargas y problemas al imprimir en térmicas 4×6"',
    icon: Printer,
    chaosSymptom:
      'Bodega tiene que recortar hojas carta a mano para pegar etiquetas o pierde minutos convirtiendo formatos porque el archivo descargado no sale listo para Zebra.',
    realLoss: 'Cuellos de botella en empaque al despachar decenas de paquetes diarios.',
    chaosEvidence: [
      'Sin opción nativa de descarga térmica ZPL 4×6 pulgadas junto con PDF',
      'Guías extraviadas en carpetas locales si alguien cierra el navegador',
      'Imposible reimprimir rápido una etiqueta dañada sin volver al portal externo',
    ],
    wiseshipsFix:
      'Generación dual en ZPL térmico 4×6" y PDF carta con respaldo automático por envío dentro de la bóveda AWS S3.',
    fixBullets: [
      'Formato Zebra ZPL/EPL listo para almacén e impresión carta estándar',
      'Generación masiva en lote para campañas y entregas múltiples',
      'Reimpresión instantánea las 24 h desde tu sesión en /login',
    ],
    impactMetric: '4×6"',
    impactLabel: 'ZPL térmico y PDF en 1 clic',
  },
  {
    id: 'parcel-cfdi',
    index: '06',
    category: 'Última Milla y CFDI',
    title: 'Envíos nacionales desconectados del embarque principal y la facturación',
    icon: FileSpreadsheet,
    chaosSymptom:
      'Despachas una carga marítima o aérea con muestras o última milla nacional, pero la guía queda aparte y nunca se cobra ni se respalda junto al expediente.',
    realLoss: 'Fugas de refacturación y falta de trazabilidad de entrega final al importador.',
    chaosEvidence: [
      'El cliente pregunta por su entrega final y tráfico debe buscar el número en correos',
      'Gastos de paquetería sin ligar al P&L ni a la factura CFDI 4.0 del cliente',
      'Cero auditoría de qué coordinador generó cada guía y bajo qué RFC',
    ],
    wiseshipsFix:
      'Cada guía generada vive vinculada a tu cuenta, cliente y embarque, alimentando el rastreo live y tu facturación CFDI 4.0.',
    fixBullets: [
      'Control de accesos y saldos por usuario y RFC autenticado en /login',
      'Tracking automático visible para tu importador en el mismo enlace operativo',
      'Listo para incluir o refacturar dentro de tu CFDI 4.0 en WiseShips',
    ],
    impactMetric: '360°',
    impactLabel: 'trazabilidad envío + factura',
  },
];

const REEL_ITEMS = [
  { icon: Barcode, title: 'FedEx Express', desc: 'Guía ZPL 4×6 + recolección en bodega', stat: '24 h' },
  { icon: Truck, title: 'Estafeta Nacional', desc: 'Cobertura total y validación de CP', stat: '1–3 d' },
  { icon: PackageCheck, title: 'DHL Express', desc: 'Prioridad aérea y entrega garantizada', stat: '10:30' },
  { icon: Printer, title: 'ZPL 4×6" + PDF', desc: 'Impresión térmica y carta en 1 clic', stat: '10 seg' },
  { icon: CalendarClock, title: 'Recolecciones Hoy', desc: 'Folio directo en planta y manifiesto', stat: 'Folio' },
  { icon: LockKeyhole, title: 'Exclusivo vía Login', desc: 'Tarifas, saldos y bóveda S3 protegidos', stat: 'RFC' },
  { icon: Barcode, title: 'FedEx Express', desc: 'Guía ZPL 4×6 + recolección en bodega', stat: '24 h' },
  { icon: Truck, title: 'Estafeta Nacional', desc: 'Cobertura total y validación de CP', stat: '1–3 d' },
  { icon: PackageCheck, title: 'DHL Express', desc: 'Prioridad aérea y entrega garantizada', stat: '10:30' },
];

const PARCEL_CAPABILITIES = [
  {
    name: 'FedEx Express y Nacional',
    stat: '24–48 h',
    unit: 'tránsito ágil',
    problem: 'Ingresar al portal de FedEx aparte para capturar dimensiones, etiquetas y recolecciones repetidas.',
    solution: 'Cotiza, emite guías FedEx Express/Saver y confirma recolección en planta desde tu cuenta WiseShips.',
    icon: Barcode,
    variant: 'wide-dark',
    bullets: [
      'Emisión inmediata en formato ZPL térmico 4×6" o PDF carta',
      'Programación de recolección en almacén con folio oficial FedEx',
      'Seguimiento automático de estatus y prueba de entrega (POD) en S3',
    ],
  },
  {
    name: 'Estafeta Nacional',
    stat: '1–3 d',
    unit: 'capilaridad MX',
    problem: 'Validar manualmente zonas extendidas y reexpediciones en envíos nacionales terrestres o día siguiente.',
    solution: 'Tarifas Estafeta Terrestre y Día Siguiente con detección previa de cobertura y recolección programada.',
    icon: Truck,
    variant: 'default',
    bullets: [
      'Cobertura amplia en corredores industriales, aduanas y última milla',
      'Validación automática de código postal antes de timbrar la guía',
      'Historial por cliente y sucursal protegido en tu sesión de usuario',
    ],
  },
  {
    name: 'DHL Express y Global',
    stat: '10:30',
    unit: 'entrega prioritaria',
    problem: 'Documentación aduanal urgente y muestras críticas atrasadas por portales lentos o falta de recolección.',
    solution: 'Despacho prioritario DHL Domestic & Worldwide con seguimiento punto a punto y retiro exprés.',
    icon: PackageCheck,
    variant: 'lime',
    bullets: [
      'Ideal para documentos originales (BLs, certificados) y refacciones urgentes',
      'Ventanas rápidas de recolección en oficina o bodega',
      'Eventos de tránsito centralizados en el expediente de tu cliente',
    ],
  },
  {
    name: 'Impresión Térmica 4×6"',
    stat: 'ZPL',
    unit: 'y PDF estándar',
    problem: 'Recortar etiquetas PDF tamaño carta en mesa de empaque o perder tiempo reconfigurando impresoras.',
    solution: 'Descarga nativa en Zebra ZPL/EPL para bodegas de alto volumen y PDF listo para envío por correo.',
    icon: Printer,
    variant: 'default',
    bullets: [
      'Compatible directo con impresoras térmicas de almacén Zebra',
      'Reimpresión ilimitada desde el historial del módulo en /login',
      'Manifiesto de entrega agrupado por recolección diaria',
    ],
  },
  {
    name: 'Recolecciones Programadas',
    stat: '1 clic',
    unit: 'folio confirmado',
    problem: 'Olvidar pedir la unidad tras emitir la etiqueta y perder un día completo de salida de almacén.',
    solution: 'Solicita recolección en una o varias bodegas dentro del mismo flujo y guarda el folio de confirmación.',
    icon: CalendarClock,
    variant: 'default',
    bullets: [
      'Agenda recolecciones por carrier respetando ventanas de corte locales',
      'Asigna dirección de bodega guardada y contacto de vigilancia',
      'Trazabilidad del retiro vinculada directamente al número de guía',
    ],
  },
  {
    name: 'Generación Masiva en Lote',
    stat: 'Lotes',
    unit: 'emisión múltiple',
    problem: 'Capturar decenas de guías una por una al distribuir mercancía nacional o envíos ecommerce.',
    solution: 'Carga destinatarios por archivo o desde tu CRM y timbra decenas de guías de forma simultánea.',
    icon: FileSpreadsheet,
    variant: 'wide',
    bullets: [
      'Ideal tras desconsolidar contenedores LCL para distribución nacional',
      'Asigna el mejor carrier por costo o velocidad de entrega en cada fila',
      'Descarga un paquete consolidado de etiquetas ZPL o PDF al instante',
    ],
  },
  {
    name: 'Zona Extendida y Peso Vol.',
    stat: '÷ 5,000',
    unit: 'validación previa',
    problem: 'Ajustes de paquetería al cierre de mes por exceso de volumen o cobertura de reexpedición no prevista.',
    solution: 'Cálculo automático de peso cobrable y verificación de zona extendida antes de autorizar la emisión.',
    icon: Scale,
    variant: 'default',
    bullets: [
      'Calcula peso dimensional vs físico en tiempo real por caja',
      'Advierte códigos postales con reexpedición antes de timbrar',
      'Protege el margen cotizado en cada envío de última milla',
    ],
  },
  {
    name: 'Vínculo con Embarques y CFDI',
    stat: '4.0',
    unit: 'CFDI + AWS S3',
    problem: 'Envíos de paquetería aislados sin integrarse al expediente del cliente ni a la facturación SAT.',
    solution: 'Conecta cada guía nacional con tu embarque maestro, bóveda AWS S3 y timbrado CFDI 4.0.',
    icon: ShieldCheck,
    variant: 'default',
    bullets: [
      'Guarda evidencia documental, guía y factura en un mismo expediente',
      'Auditoría completa por usuario, área y RFC registrado',
      'Acceso seguro exclusivo para cuentas autenticadas vía /login',
    ],
  },
] as const;

const WORKFLOW_TABS = [
  {
    id: 'px-1',
    label: 'Mesa de Tráfico',
    icon: Layers,
    icoClass: 'ico--c5',
    heading: 'Cotiza 3 paqueterías y emite la guía desde el expediente operativo',
    steps: [
      { icon: LogIn, text: 'Inicia sesión en /login con tu usuario' },
      { icon: Scale, text: 'Valida peso, medidas y zona destino' },
      { icon: Barcode, text: 'Elige FedEx, Estafeta o DHL en 1 vista' },
      { icon: CalendarClock, text: 'Confirma recolección y envía tracking' },
    ],
    metric: '10 seg',
    metricLabel: 'para emitir sin cambiar portal',
    note: 'Antes: abrir 3 webs distintas y copiar direcciones. En WiseShips: un solo flujo dentro de tu sesión.',
    ctaLabel: 'Ir al Login para Emitir',
  },
  {
    id: 'px-2',
    label: 'Almacén y Bodega',
    icon: Printer,
    icoClass: 'ico--c2',
    heading: 'Impresión térmica ZPL 4×6" y control exacto de recolecciones diarias',
    steps: [
      { icon: LogIn, text: 'Accede con perfil de bodega en /login' },
      { icon: Printer, text: 'Imprime etiquetas ZPL 4×6" o PDF' },
      { icon: FileText, text: 'Genera manifiesto del corte del día' },
      { icon: Truck, text: 'Entrega con folio al operador' },
    ],
    metric: '4×6"',
    metricLabel: 'formato térmico Zebra listo',
    note: 'Cero recortes de hojas carta ni paquetes rezagados sin folio de recolección.',
    ctaLabel: 'Entrar al Portal de Bodega',
  },
  {
    id: 'px-3',
    label: 'Ecommerce y Última Milla',
    icon: Box,
    icoClass: 'ico--c4',
    heading: 'Distribuye carga consolidada y pedidos nacionales en lotes masivos',
    steps: [
      { icon: FileSpreadsheet, text: 'Carga lista de envíos desde tu cuenta' },
      { icon: MapPin, text: 'Filtra cobertura urbana vs extendida' },
      { icon: PackageCheck, text: 'Timbra guías FedEx/Estafeta/DHL' },
      { icon: CheckCircle2, text: 'Cliente consulta estatus en tiempo real' },
    ],
    metric: '−75%',
    metricLabel: 'tiempo en despachos masivos',
    note: 'Convierte desconsolidaciones y entregas B2B/B2C en guías listas en minutos.',
    ctaLabel: 'Acceder al Módulo en Login',
  },
  {
    id: 'px-4',
    label: 'Finanzas y CFDI 4.0',
    icon: ShieldCheck,
    icoClass: 'ico--c1',
    heading: 'Cada guía auditada, conciliada y ligada al RFC de tu empresa',
    steps: [
      { icon: LockKeyhole, text: 'Control por RFC y saldos en /login' },
      { icon: Scale, text: 'Concilia costo real vs tarifa cobrada' },
      { icon: FileText, text: 'Resguarda etiquetas y POD en AWS S3' },
      { icon: ShieldCheck, text: 'Refactura gastos en CFDI 4.0' },
    ],
    metric: '100%',
    metricLabel: 'auditoría por RFC y embarque',
    note: 'Olvídate de gastos de última milla pagados sin respaldo ni cobro al cliente.',
    ctaLabel: 'Iniciar Sesión Corporativa',
  },
];

export function ServiceParcelShippingPage({
  onNavigate,
  onOpenBooking,
  onOpenDetail,
}: ServiceParcelShippingPageProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [viewMode, setViewMode] = useState<'chaos' | 'control'>('chaos');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(PARCEL_SCENARIOS[0].id);

  const currentTab = WORKFLOW_TABS[activeTab];
  const selectedScenario =
    PARCEL_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? PARCEL_SCENARIOS[0];

  return (
    <>
      <PageBanner
        word="PAQUETERÍA"
        crumbs={[
          { label: 'Inicio', route: 'home-1' },
          { label: 'Plataforma', route: 'service-document-processing' },
          { label: 'Guías FedEx, Estafeta y DHL' },
        ]}
        titleLead="Guías FedEx, Estafeta y"
        titleScribble="DHL en tu portal"
        lead="Nuevo módulo dentro de WiseShips para emitir guías nacionales e internacionales, imprimir etiquetas térmicas 4×6” y programar recolecciones en bodega desde tu sesión en /login."
        primaryButton={{
          label: 'Ir al Login para Emitir Guías',
          onClick: () => onNavigate('login'),
          icon: <LogIn size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: 'Explorar Módulo',
          onClick: () =>
            document.getElementById('parcel-overview')?.scrollIntoView({ behavior: 'smooth' }),
          icon: <ArrowRight size={18} aria-hidden="true" />,
        }}
        trustHighlight="3 carriers"
        trustText="FedEx · Estafeta · DHL · acceso exclusivo vía Login"
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--reel reveal d-2" aria-hidden="true">
            <div className="reel">
              <div className="reel__head">
                <b>Módulo Paquetería · Login</b>
                <span>FedEx · Estafeta · DHL</span>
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
              emite y recolecta
              <br />
              desde /login
            </span>
          </div>
        }
      />

      {/* ===== Comparativa Informativa: Portales Dispersos vs Módulo WiseShips (/login) ===== */}
      <section className="sec sec--surface" id="parcel-overview">
        <div className="wrap min-w-0">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <PackageCheck size={14} aria-hidden="true" />
                Nuevo Módulo de Guías y Recolecciones
              </span>
              <h2>
                Adiós a operar entre <span className="serif">3 portales distintos</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Todo el proceso de cotización, impresión térmica y programación de recolecciones vive protegido dentro de
              tu cuenta en WiseShips (/login), vinculado a tu RFC y operación.
            </p>
          </div>

          {/* Selector de perspectiva */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E2DA] bg-white p-4">
            <div className="min-w-0">
              <p className="m-0 text-sm font-bold text-[#111111]">
                Compara el trabajo manual por carrier frente al nuevo módulo centralizado en /login
              </p>
              <p className="m-0 text-xs text-[#55554F]">
                Haz clic en cualquier escenario para revisar qué resuelve dentro del portal operativo.
              </p>
            </div>

            <div
              className="inline-flex items-center rounded-full border border-[#DCDCD4] bg-[#FAF9F6] p-1 shrink-0"
              role="group"
              aria-label="Modo de visualización del módulo de paquetería"
            >
              <button
                type="button"
                onClick={() => setViewMode('chaos')}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer border-0 ${
                  viewMode === 'chaos'
                    ? 'bg-[#111111] text-[#FF8A8A]'
                    : 'bg-transparent text-[#55554F] hover:text-[#111111]'
                }`}
              >
                3 portales externos hoy
              </button>
              <button
                type="button"
                onClick={() => setViewMode('control')}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer border-0 ${
                  viewMode === 'control'
                    ? 'bg-[#111111] text-[#D4FF3F]'
                    : 'bg-transparent text-[#55554F] hover:text-[#111111]'
                }`}
              >
                En WiseShips (/login)
              </button>
            </div>
          </div>

          {/* Grid de 6 escenarios informativos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 min-w-0">
            {PARCEL_SCENARIOS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedScenario.id;
              const isControl = viewMode === 'control';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(item.id)}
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
                        {isControl ? item.impactMetric : 'Fuga de tiempo'}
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

          {/* Panel Profundo de Detalle (Sin CRM vs Dentro de /login) */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-5 rounded-3xl border border-[#E2E2DA] bg-white p-6 md:p-8 min-w-0">
            <div className="min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#D92D20] mb-2">
                  <AlertTriangle size={15} aria-hidden="true" />
                  <span>Sin módulo centralizado · {selectedScenario.category}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#111111] mb-3">
                  {selectedScenario.title}
                </h3>
                <p className="text-sm text-[#55554F] mb-5">{selectedScenario.realLoss}</p>

                <ul className="grid gap-3">
                  {selectedScenario.chaosEvidence.map((bullet) => (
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
                Para proteger tus tarifas preferenciales, saldos y directorios por RFC, la emisión de guías reales y
                recolecciones opera exclusivamente tras iniciar sesión en WiseShips.
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-[#111111] text-white p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-bold text-[#D4FF3F]">
                    Dentro de tu Portal (/login) · {selectedScenario.impactMetric} {selectedScenario.impactLabel}
                  </span>
                  <CheckCircle2 size={18} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                </div>

                <h4 className="text-lg md:text-xl font-bold text-white mb-4 leading-snug">
                  {selectedScenario.wiseshipsFix}
                </h4>

                <ul className="grid gap-2.5 mb-6">
                  {selectedScenario.fixBullets.map((fix) => (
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
                  onClick={() => onNavigate('login')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FF3F] px-5 py-3 text-xs font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0 text-center sm:whitespace-nowrap"
                >
                  Iniciar Sesión para Emitir Guías
                  <LogIn size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-transparent px-4 py-3 text-xs font-bold text-white hover:bg-white/10 transition cursor-pointer text-center sm:whitespace-nowrap"
                >
                  Activar Cuenta con RFC
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Contraste directo: Portales sueltos vs Módulo en /login */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5 min-w-0">
            <div className="rounded-3xl border border-[#E2E2DA] bg-[#FAF9F6] p-6 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E5E5DD]">
                <strong className="text-sm font-bold text-[#111111]">
                  Portales individuales por carrier (Operación fragmentada)
                </strong>
                <span className="text-xs font-bold text-[#D92D20]">Sin control</span>
              </div>
              <div className="grid gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    Guía FedEx CDMX → MTY · Dirección recapturada manualmente con error en CP
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">Reexpedición</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    Paquete Estafeta en almacén · Se imprimió guía sin pedir recolección
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">+1 día parado</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-white px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    Envío urgente DHL · Etiqueta PDF sin ligar a factura ni embarque
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">Sin cobro</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#111111] bg-[#111111] text-white p-6 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/15">
                <strong className="text-sm font-bold text-white">
                  Misma operación dentro del módulo WiseShips (/login)
                </strong>
                <span className="text-xs font-bold text-[#D4FF3F]">Todo centralizado</span>
              </div>
              <div className="grid gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    Guía FedEx · CP validado del directorio + etiqueta térmica ZPL 4×6" en S3
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">Lista en 10 s</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    Estafeta Terrestre · Recolección confirmada en bodega hoy 14:00 – 18:00
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">Folio activo</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    DHL Express · Tracking enviado al importador y ligado a CFDI 4.0
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">Auditado</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Capacidades del Módulo (Estilo .indy de /use-cases) ===== */}
      <section className="sec" id="carriers-capabilities">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Cobertura y Herramientas</span>
              <h2>
                Capacidades del módulo de <span className="serif">guías y recolección</span>
                <HeadNote text="vía login" />
              </h2>
            </div>
            <p className="reveal d-1">
              Pasa el cursor o haz clic sobre cualquier tarjeta para ver el reto logístico que eliminamos y cómo opera
              al iniciar sesión en WiseShips.
            </p>
          </div>

          <div className="indy">
            {PARCEL_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              const modClass =
                cap.variant === 'wide-dark'
                  ? ' indy__card--wide indy__card--dark'
                  : cap.variant === 'lime'
                    ? ' indy__card--lime'
                    : cap.variant === 'wide'
                      ? ' indy__card--wide'
                      : '';
              const delay = idx % 3 === 1 ? ' d-1' : idx % 3 === 2 ? ' d-2' : '';

              return (
                <button
                  key={cap.name}
                  type="button"
                  className={`indy__card${modClass} reveal${delay} text-left cursor-pointer`}
                  onClick={() =>
                    onOpenDetail({
                      tag: `Módulo Paquetería · ${cap.name}`,
                      title: `${cap.name}: ${cap.stat} ${cap.unit}`,
                      summary: `${cap.problem} ${cap.solution}`,
                      bullets: [...cap.bullets],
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
                    <b>{cap.stat}</b>
                    {cap.unit}
                  </span>
                  <span className="indy__name">{cap.name}</span>
                  <span className="indy__ps">
                    <span className="indy__p">
                      <em>Sin módulo</em>
                      {cap.problem}
                    </span>
                    <span className="indy__s">
                      <em>En WiseShips (/login)</em>
                      {cap.solution}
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
              onClick={() => onNavigate('login')}
            >
              <span className="indy__plus" aria-hidden="true">
                <LogIn size={24} />
              </span>
              <span className="indy__name">Entrar al Módulo de Guías</span>
              <span className="indy__asktxt">
                Inicia sesión con tu correo y contraseña para cotizar tarifas reales, imprimir ZPL/PDF y pedir
                recolecciones de paquetes.
              </span>
              <span className="indy__asklink">
                Ir al Login ahora
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Explorador de Flujo dentro del Portal (/login) ===== */}
      <section className="sec sec--surface" id="parcel-workflow">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <LockKeyhole size={14} aria-hidden="true" />
                Operación Autenticada en Portal
              </span>
              <h2>
                Así opera cada área <span className="serif">dentro de /login</span>
                <HeadNote text="elige un perfil" />
              </h2>
            </div>
            <p className="reveal d-1">
              Selecciona un rol para revisar el flujo paso a paso desde el acceso seguro hasta la recolección y entrega
              de cada guía.
            </p>
          </div>

          <div className="uxp reveal">
            <div className="uxp__tabs" role="tablist" aria-label="Perfiles del módulo de paquetería">
              {WORKFLOW_TABS.map((tab, idx) => {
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
                <span>Ventaja en portal</span>
                <b>{currentTab.metric}</b>
                <p>
                  <strong>{currentTab.metricLabel}</strong>
                  <br />
                  {currentTab.note}
                </p>
                <button
                  type="button"
                  className="link-x border-0 bg-transparent cursor-pointer"
                  onClick={() => onNavigate('login')}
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
      <section className="sec pb-0" aria-label="Cifras del módulo de paquetería">
        <div className="wrap">
          <div className="nums reveal">
            <span className="nums__word" aria-hidden="true">
              PAQUETES
            </span>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--icons" aria-hidden="true">
                <span className="nchip">
                  <Barcode size={16} />
                </span>
                <span className="nchip">
                  <Truck size={16} />
                </span>
                <span className="nchip">
                  <PackageCheck size={16} />
                </span>
                <span className="nchip">
                  <Printer size={16} />
                </span>
                <span className="nchip">
                  <MapPin size={16} />
                </span>
                <span className="nchip">
                  <ShieldCheck size={16} />
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={3} />
              </span>
              <b className="nums__label">Carriers integrados</b>
              <small>FedEx, Estafeta y DHL en un flujo</small>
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
                <AnimatedCounter target={100} />
                <em>%</em>
              </span>
              <b className="nums__label">Trazabilidad por RFC</b>
              <small>Guías, folios y PODs en AWS S3</small>
            </div>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--ring" aria-hidden="true">
                <span>
                  <b>ZPL</b>
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={10} />
                <em>s</em>
              </span>
              <b className="nums__label">Para emitir y recolectar</b>
              <small>Etiqueta térmica 4×6" o PDF al instante</small>
            </div>

            <div className="nums__cell nums__cell--hl">
              <div className="nums__vis nums__vis--clock" aria-hidden="true">
                <Clock size={22} />
              </div>
              <span className="stat__num">
                <AnimatedCounter target={0} />
              </span>
              <b className="nums__label">Portales externos por abrir</b>
              <small>Todo concentrado desde /login</small>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word="PORTAL"
        kicker="Módulo de Guías y Recolecciones"
        heading="Genera tus guías FedEx, Estafeta y DHL desde tu sesión"
        description="Inicia sesión en WiseShips para emitir etiquetas térmicas o PDF, validar zonas extendidas y programar recolecciones en tu bodega sin cambiar de plataforma."
        primaryLabel="Ir al Login del Módulo"
        onPrimaryClick={() => onNavigate('login')}
        secondaryMode="booking"
        secondaryLabel="Agendar Demo 45 min"
        onSecondaryClick={() => onOpenBooking('Demo módulo de Guías FedEx, Estafeta y DHL')}
        perks={['FedEx · Estafeta · DHL', 'Impresión ZPL 4×6 y PDF', 'Recolección confirmada en bodega']}
        chat={{
          avatar: 'WS',
          name: 'Módulo Paquetería · WiseShips',
          status: 'Disponible en portal vía /login',
          msg1: '¿Listo para emitir guías FedEx, Estafeta y DHL desde una sola sesión?',
          msgMe: 'Sí, queremos centralizar etiquetas térmicas 4×6" y programar recolecciones.',
          msg2: 'Solo entra desde /login con tu cuenta corporativa para acceder al módulo activo.',
        }}
        badgeText="IR AL LOGIN • EMITIR GUÍAS • "
      />

      <BigMarqueeBanner
        items={['Guías FedEx · Estafeta · DHL', 'Recolección de Paquetes', 'Inicia Sesión en /login']}
        onClick={() => onNavigate('login')}
      />
    </>
  );
}
