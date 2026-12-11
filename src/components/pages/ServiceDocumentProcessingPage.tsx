import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  Download,
  FilePlus,
  FileSpreadsheet,
  FileText,
  GitBranch,
  LayoutGrid,
  Mail,
  MessageCircle,
  Paperclip,
  PieChart,
  Plug,
  RefreshCw,
  ShieldCheck,
  Timer,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  BigMarqueeBanner,
  Cta2Banner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface ServiceDocumentProcessingPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

export function ServiceDocumentProcessingPage({
  onNavigate,
  onOpenBooking,
  onOpenDetail,
}: ServiceDocumentProcessingPageProps) {
  const { tr } = useLanguage();

  const allServices = [
    {
      label: tr('Despacho Multimodal', 'Multimodal Dispatch'),
      summary: tr(
        'Controla embarques marítimos, aéreos, terrestres e intermodales en un tablero en tiempo real.',
        'Control ocean, air, ground, and intermodal shipments on a single real-time board.'
      ),
      bullets: [
        tr('Rastreo geoespacial de buques y unidades', 'Geospatial tracking for vessels and trucks'),
        tr('Alertas de hitos hacia clientes', 'Automated milestone alerts to clients'),
        tr('P&L 360° por embarque', '360° P&L margin per shipment'),
      ],
    },
    {
      label: tr('CFDI 4.0 y Carta Porte', 'CFDI 4.0 & Carta Porte'),
      summary: tr(
        'Timbrado oficial SAT vía FacturAPI alimentado directamente desde cada operación.',
        'Official SAT XML stamping via FacturAPI fed directly from each shipment file.'
      ),
      bullets: [
        tr('Cero recaptura de RFCs o mercancías', 'Zero re-typing of tax IDs or cargo lines'),
        tr('Control multimoneda USD / MXN / EUR', 'Multi-currency USD / MXN / EUR control'),
        tr('Alertas de cartera vencida', 'Overdue AR aging alerts'),
      ],
    },
    {
      label: tr('Links de Tracking en Vivo', 'Live Tracking Links'),
      summary: tr(
        'Enlaces públicos de cotización, facturas y rastreo geoespacial visibles desde cualquier dispositivo.',
        'Public quote, invoice, and geospatial tracking URLs viewable on any device.'
      ),
      bullets: [
        tr('Sin usuario ni contraseña para importadores', 'No login friction for your importers'),
        tr('Hitos de puerto y frontera en vivo', 'Live port & border crossing milestones'),
        tr('Reduce drásticamente las llamadas y correos de estatus', 'Cuts down status emails and check-in calls'),
      ],
    },
    {
      label: tr('Voz de Despacho Carriers', 'Carrier Dispatch Voice'),
      summary: tr(
        'Llamadas automatizadas para confirmar arribos terrestres, citas de andén y entregas POD.',
        'Automated carrier calls confirming dock appointments, arrivals, and POD delivery.'
      ),
      bullets: [
        tr('Validación de contenedor y placas', 'Container & plate number verification'),
        tr('Sincronización automática de citas', 'Automated dock slot synchronization'),
        tr('Bitácora adjunta al expediente', 'Audit trail attached to the shipment dossier'),
      ],
    },
    {
      label: tr('CRM Forwarder y Tarifas', 'Forwarder CRM & Tariffs'),
      summary: tr(
        'Directorio de clientes, divisas preferentes y tarifario dinámico (FedEx, Estafeta, DHL).',
        'Client directory, preferred currencies, and dynamic carrier tariff management.'
      ),
      bullets: [
        tr('Comparativo instantáneo de tarifas', 'Instant multi-carrier rate comparison'),
        tr('Conversión a embarque en 1 clic', '1-click conversion from quote to active shipment'),
        tr('Historial financiero auditado', 'Audited financial history'),
      ],
    },
    {
      label: tr('Compresión PDF y Bóveda S3', 'PDF Compression & S3 Vault'),
      summary: tr(
        'Comprime expedientes aduanales pesados para VUCEM y portales con historial compartido en S3.',
        'Compress heavy customs PDFs for VUCEM and port portals with shared AWS S3 history.'
      ),
      bullets: [
        tr('Ajuste automático de peso de archivo', 'Automatic file size optimization (< 3 MB)'),
        tr('Historial centralizado por empresa', 'Company-isolated document history'),
        tr('Cifrado privado sin fugas de datos', 'Private AES-256 encryption with zero leaks'),
      ],
    },
    {
      label: tr('Expediente Aduanal y Docs AI', 'Customs Vault & Docs AI'),
      active: true,
      summary: '',
      bullets: [],
    },
    {
      label: tr('Analítica Financiera 360', '360° Financial Analytics'),
      summary: tr(
        'Flujo de efectivo, conciliación de cuentas bancarias y margen neto por embarque.',
        'Cash flow tracking, bank reconciliation, and net margin per shipment file.'
      ),
      bullets: [
        tr('Control de cuentas por cobrar y pagar', 'Accounts receivable & payable visibility'),
        tr('Saldos multi-divisa actualizados', 'Live multi-currency balances'),
        tr('Indicadores listos para dirección', 'Executive-ready profitability dashboards'),
      ],
    },
    {
      label: tr('APIs Carriers y ERP', 'Carrier & ERP APIs'),
      summary: tr(
        'Conecta SAP, NetSuite, CONTPAQi, WMS y webhooks EDI/REST directo con WiseShips.',
        'Connect SAP, NetSuite, CONTPAQi, WMS, and EDI/REST webhooks directly to WiseShips.'
      ),
      bullets: [
        tr('Bóveda S3 privada y SLA empresarial', 'Private S3 bucket & enterprise SLA'),
        tr('Flujos webhook personalizados', 'Custom outbound & inbound webhooks'),
        tr('Propiedad total de tus datos', '100% ownership of your logistics data'),
      ],
    },
  ];

  const serviceFaqs = [
    {
      num: '01',
      q: tr(
        '¿Qué documentos logísticos y aduanales puede procesar?',
        'Which logistics and customs documents can it process?'
      ),
      a: tr(
        'Bills of Lading (BL), guías aéreas (AWB), pedimentos, packing lists, facturas comerciales, constancias fiscales y facturas de proveedores.',
        'Bills of Lading (BL), Air Waybills (AWB), pedimentos, packing lists, commercial invoices, tax certificates (CSF), and carrier vendor bills.'
      ),
    },
    {
      num: '02',
      q: tr(
        '¿Comprime automáticamente PDFs para portales aduanales?',
        'Does it automatically compress PDFs for customs portals?'
      ),
      a: tr(
        'Sí. El compresor integrado reduce expedientes escaneados pesados cumpliendo los límites estrictos de VUCEM y portales portuarios, y los respalda en S3.',
        'Yes. Our built-in compressor shrinks bulky scanned dossiers to meet strict VUCEM (< 3 MB / 300 DPI) and port portal caps while backing them up to AWS S3.'
      ),
    },
    {
      num: '03',
      q: tr(
        '¿Se conecta directo con CFDI 4.0 y Carta Porte?',
        'Does it connect directly to CFDI 4.0 and Carta Porte?'
      ),
      a: tr(
        'Sí. Los pesos, fracciones arancelarias, RFCs y rutas alimentan automáticamente tus plantillas de FacturAPI 4.0.',
        'Yes. Gross weights, tariff codes, tax IDs (RFC), and transport routes automatically populate your FacturAPI 4.0 and Carta Porte 3.1 templates.'
      ),
    },
    {
      num: '04',
      q: tr(
        '¿Cómo se resguarda el historial documental de nuestra empresa?',
        'How is our company document archive secured?'
      ),
      a: tr(
        'Cada archivo procesado se archiva en almacenamiento cifrado AWS S3 compartido internamente para tu equipo y vinculado al embarque.',
        'Every processed file is archived in encrypted AWS S3 storage isolated per organization, shared across authorized team roles and tied to its shipment ID.'
      ),
    },
  ];

  const relatedCards = [
    {
      icon: GitBranch,
      badge: tr('Sin recaptura', 'Zero re-entry'),
      title: tr('Flujos Operación y Cobranza', 'Operations & Billing Sync'),
      desc: tr(
        'Conecta cotización, despacho y facturación en un paso.',
        'Link quoting, dispatch, and XML billing in one unified flow.'
      ),
      doneText: tr('CFDI timbrado', 'CFDI stamped'),
      runText: tr('CRM actualizado', 'CRM synced'),
      summary: tr(
        'Al combinar el expediente aduanal con el flujo operativo, cada pedimento o BL procesado actualiza el estado del embarque y prepara la facturación sin recaptura.',
        'By linking the customs vault with dispatch operations, every processed BL or pedimento updates shipment milestones and prepares invoicing with zero double entry.'
      ),
      bullets: [
        tr('Cero copiar y pegar entre aduanas, tráfico y contabilidad', 'Zero copy-pasting between customs, traffic, and finance'),
        tr('Notificaciones ordenadas hacia importadores y finanzas', 'Structured milestone alerts for importers and billing'),
        tr('Un mismo expediente auditable para todo el equipo', 'One auditable dossier shared across every department'),
      ],
    },
    {
      icon: PieChart,
      badge: tr('P&L por carga', 'Per-file P&L'),
      title: tr('Analítica Financiera 360', '360° Financial Analytics'),
      desc: tr(
        'Márgenes por embarque y saldos al día sin hojas sueltas.',
        'Live gross margin per shipment and balances without loose spreadsheets.'
      ),
      doneText: tr('P&L actualizado', 'P&L updated'),
      runText: tr('Saldos en orden', 'Balances synced'),
      summary: tr(
        'Convierte los comprobantes de proveedores y cobros a clientes en tableros de rentabilidad por carga, alertas de cartera vencida y saldos en USD/MXN/EUR.',
        'Turn vendor bills and client payments into shipment-level profitability views, overdue AR alerts, and multi-currency USD/MXN/EUR ledgers.'
      ),
      bullets: [
        tr('Desglose ordenado de costos por proveedor y ruta', 'Structured cost breakdown per carrier and trade lane'),
        tr('Alertas preventivas ante desviación de margen o facturas vencidas', 'Early warnings on margin slippage or overdue invoices'),
        tr('Reportes ejecutivos listos para dirección', 'Executive financial reports ready for leadership'),
      ],
    },
    {
      icon: Cpu,
      badge: tr('4 Modos', '4 Modes'),
      title: tr('Despacho Multimodal', 'Multimodal Dispatch'),
      desc: tr(
        'Torre de control para carga marítima, aérea, terrestre e inspecciones.',
        'Control tower for ocean, air, ground freight, and field inspections.'
      ),
      doneText: tr('Hito sincronizado', 'Milestone synced'),
      runText: tr('Tracking enviado', 'Tracking shared'),
      summary: tr(
        'Supervisa contenedores ISO 6346, vuelos, inspecciones y camiones en una sola pantalla con enlaces compartibles de rastreo geoespacial para cada cliente.',
        'Monitor ISO 6346 containers, air cargo, inspections, and trucks on one screen with shareable geospatial tracking links for every client.'
      ),
      bullets: [
        tr('Enlaces públicos sin fricción ni registro previo', 'Frictionless public tracking URLs with no login required'),
        tr('Catálogo conectado de carriers y tarifarios', 'Connected carrier catalog and rate sheets'),
        tr('Evolución continua desarrollada por ingeniería propia', 'Continuous updates delivered by our in-house engineers'),
      ],
    },
  ];

  return (
    <>
      <PageBanner
        word={tr('ADUANAS', 'CUSTOMS')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Plataforma', 'Platform'), route: 'home-1' },
          { label: tr('Expediente Aduanal y S3', 'Customs Vault & S3') },
        ]}
        titleLead={tr('Docs Aduanales', 'Customs Docs')}
        titleScribble={tr('y Bóveda S3', '& S3 Vault')}
        lead={tr(
          'Extrae datos de Bills of Lading, comprime PDFs para portales aduanales e inspecciones y timbra CFDI 4.0 y Carta Porte en segundos.',
          'Extract Bill of Lading data, compress heavy PDFs for VUCEM & customs portals, and stamp CFDI 4.0 & Carta Porte 3.1 in seconds.'
        )}
        primaryButton={{
          label: tr('Agendar Reunión', 'Book a Call'),
          onClick: () =>
            onOpenBooking(
              tr(
                'Reunión: Expediente Aduanal y Compresión S3',
                'Call: Customs Document Vault & S3 Compression'
              )
            ),
        }}
        secondaryButton={{
          label: tr('Probar Plataforma', 'Try Platform'),
          route: 'signup',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--pipe reveal d-2" aria-hidden="true">
            <span className="pipe__line">
              <i />
            </span>
            <div className="pipe__node">
              <span className="pipe__ico">
                <FilePlus size={18} />
              </span>
              <span>
                <small>{tr('Entrada', 'Input')}</small>
                <b>{tr('BL / Pedimento PDF cargado', 'BL / Pedimento PDF uploaded')}</b>
              </span>
              <em>{tr('Paso 01', 'Step 01')}</em>
            </div>
            <div className="pipe__node pipe__node--ai">
              <span className="pipe__ico">
                <Cpu size={18} />
              </span>
              <span>
                <small>{tr('Motor WiseShips', 'WiseShips Engine')}</small>
                <b>{tr('Extrae, comprime y timbra', 'Extracts, compresses & stamps')}</b>
              </span>
              <em>{tr('Paso 02', 'Step 02')}</em>
            </div>
            <div className="pipe__outs">
              <span>
                <span className="ic">
                  <CheckCircle2 size={14} />
                </span>
                {tr('Fracción y BL estructurados', 'Structured HS code & BL fields')}
              </span>
              <span>
                <span className="ic">
                  <CheckCircle2 size={14} />
                </span>
                PDF 300 DPI &lt; 3 MB S3
              </span>
              <span>
                <span className="ic">
                  <CheckCircle2 size={14} />
                </span>
                {tr('CFDI 4.0 timbrado', 'CFDI 4.0 XML stamped')}
              </span>
            </div>
            <div className="pipe__runs">
              <b>300 DPI</b>&lt; 3 MB VUCEM
              <small>{tr('Respaldo AWS S3', 'AWS S3 Backup')}</small>
            </div>
          </div>
        }
      />

      {/* ===== Detalle del Módulo ===== */}
      <section className="sec">
        <div className="wrap sd">
          <aside className="sd__side" aria-label={tr('Menú de módulos WiseShips', 'WiseShips modules menu')}>
            <div className="side-box">
              <h2>{tr('Todos los Módulos', 'All Modules')}</h2>
              <ul className="side-nav">
                <li>
                  <a
                    href="/service-parcel-shipping"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('service-parcel-shipping');
                    }}
                  >
                    {tr('Guías FedEx, Estafeta y DHL', 'FedEx, Estafeta & DHL Labels')}
                  </a>
                </li>
                {allServices.map((svc) => (
                  <li key={svc.label}>
                    {svc.active ? (
                      <a
                        aria-current="page"
                        href="/service-document-processing"
                        onClick={(e) => {
                          e.preventDefault();
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {svc.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="w-full text-left border-0 bg-transparent cursor-pointer"
                        onClick={() =>
                          onOpenDetail({
                            tag: tr('Módulo WiseShips', 'WiseShips Module'),
                            title: svc.label,
                            summary: svc.summary,
                            bullets: svc.bullets,
                          })
                        }
                      >
                        {svc.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="side-help">
              <h2>{tr('¿Necesitas ayuda?', 'Need help?')}</h2>
              <p>
                {tr(
                  'Atención en vivo de lunes a viernes de 9:00 AM a 3:00 PM (hora CDMX) o vía WhatsApp.',
                  'Live engineering & ops support Monday to Friday from 9:00 AM to 3:00 PM (CDMX) or via WhatsApp.'
                )}
              </p>
              <ul>
                <li>
                  <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                    <span className="ic" aria-hidden="true">
                      <MessageCircle size={15} />
                    </span>
                    WhatsApp {WHATSAPP_SUPPORT_DISPLAY}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="border-0 bg-transparent p-0 text-left text-inherit cursor-pointer flex items-center gap-2 font-inherit"
                    onClick={() => onNavigate('book-call')}
                  >
                    <span className="ic" aria-hidden="true">
                      <Timer size={15} />
                    </span>
                    {tr('Lun–Vie · 9:00 AM – 3:00 PM CDMX', 'Mon–Fri · 9:00 AM – 3:00 PM CDMX')}
                  </button>
                </li>
              </ul>
              <button
                type="button"
                className="btn-x cursor-pointer"
                onClick={() => onNavigate('book-call')}
              >
                {tr('Agendar Diagnóstico', 'Schedule Diagnostic')}
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>

            <button
              type="button"
              className="side-file w-full text-left cursor-pointer"
              onClick={() =>
                onOpenDetail({
                  tag: tr('Ficha Técnica · Bóveda Aduanal', 'Tech Sheet · Customs Vault'),
                  title: tr(
                    'Especificaciones: Procesamiento Documental y AWS S3',
                    'Specs: Document Processing & AWS S3 Vault'
                  ),
                  meta: tr(
                    'Estándar VUCEM 300 DPI (< 3 MB) · AWS S3 TLS 1.3',
                    'VUCEM 300 DPI Standard (< 3 MB) · AWS S3 TLS 1.3'
                  ),
                  summary: tr(
                    'Resumen técnico completo sobre estructuración de BLs/pedimentos, compresión automática de PDFs para portales aduanales, timbrado FacturAPI 4.0 y cifrado en nube.',
                    'Complete technical overview covering BL/pedimento extraction, automated VUCEM PDF compression, FacturAPI 4.0 XML stamping, and cloud encryption.'
                  ),
                  bullets: [
                    tr(
                      'Entradas soportadas: BLs, AWBs, pedimentos, packing lists, facturas comerciales y CSF',
                      'Supported inputs: BLs, AWBs, pedimentos, packing lists, commercial invoices & tax certificates'
                    ),
                    tr(
                      'Salidas: FacturAPI 4.0 (CFDI y Carta Porte), bóveda AWS S3 y webhooks ERP',
                      'Outputs: FacturAPI 4.0 (CFDI & Carta Porte 3.1), AWS S3 vault & ERP webhooks'
                    ),
                    tr(
                      'Seguridad: TLS 1.3 en tránsito, cifrado AES-256 en reposo y aislamiento por empresa',
                      'Security: TLS 1.3 in transit, AES-256 encryption at rest & tenant isolation'
                    ),
                  ],
                })
              }
            >
              <span className="side-file__ico" aria-hidden="true">
                PDF
              </span>
              <span>
                <b>{tr('Ficha Técnica', 'Tech Spec Sheet')}</b>
                <span>PDF · 34 KB</span>
              </span>
              <span className="ic" aria-hidden="true">
                <Download size={18} />
              </span>
            </button>
          </aside>

          <div className="sd__main">
            {/* Diagrama de Arquitectura */}
            <div
              className="wdiag reveal"
              role="img"
              aria-label={tr(
                'Diagrama de procesamiento documental: BL o pedimento, factura de proveedor y packing list pasan por el núcleo WiseShips hacia archivo S3, PDF comprimido y CFDI timbrado',
                'Document processing flow: BL or pedimento, carrier bill, and packing list flow through WiseShips Core into S3 archive, compressed PDF, and stamped CFDI'
              )}
            >
              <div className="wdiag__col wdiag__col--in">
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <FilePlus size={16} />
                  </span>
                  {tr('BL / Pedimento', 'BL / Customs Entry')}
                </span>
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  {tr('Factura proveedor', 'Vendor invoice')}
                </span>
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <Paperclip size={16} />
                  </span>
                  Packing list
                </span>
              </div>

              <div className="wdiag__hub">
                <span>
                  <span className="ic" aria-hidden="true">
                    <Cpu size={24} />
                  </span>
                  {tr('Núcleo', 'Core')}
                  <br />
                  WiseShips
                </span>
              </div>

              <div className="wdiag__col wdiag__col--out">
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <Database size={16} />
                  </span>
                  {tr('Archivado S3', 'S3 Archived')}
                  <small>✓</small>
                </span>
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <ShieldCheck size={16} />
                  </span>
                  {tr('PDF comprimido', 'Compressed PDF')}
                  <small>✓</small>
                </span>
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <FileSpreadsheet size={16} />
                  </span>
                  {tr('CFDI timbrado', 'CFDI stamped')}
                  <small>✓</small>
                </span>
              </div>
            </div>

            <div className="reveal">
              <span className="eyebrow">
                <GitBranch size={14} aria-hidden="true" />
                {tr('Visión General', 'Platform Overview')}
              </span>
              <h2>
                {tr('De expedientes pesados a', 'From heavy PDF files to')}{' '}
                <span className="serif">{tr('despacho ágil y limpio', 'fast, audit-ready dispatch')}</span>
              </h2>
              <p className="lead-text">
                {tr(
                  'WiseShips lee Bills of Lading, pedimentos, facturas comerciales y gastos de terceros; comprime los PDFs al peso requerido por portales aduanales, los guarda en bóveda compartida S3 y sincroniza los campos a CFDI 4.0 y Carta Porte.',
                  'WiseShips parses Bills of Lading, pedimentos, commercial invoices, and third-party vendor receipts; compresses PDFs to meet customs portal thresholds, archives them in a shared AWS S3 vault, and syncs fields to CFDI 4.0 and Carta Porte.'
                )}
              </p>
            </div>

            <div className="reveal">
              <h2>{tr('Qué automatizamos', 'What We Automate')}</h2>
              <ul className="checklist">
                {[
                  tr('Extracción de BL, AWB y pedimentos', 'BL, AWB & pedimento field extraction'),
                  tr('Compresión PDF para portales aduanales', '300 DPI PDF compression for customs portals'),
                  tr('Campos para CFDI 4.0 y Carta Porte', 'Auto-mapped CFDI 4.0 & Carta Porte 3.1 fields'),
                  tr('Cruce de facturas de carriers y proveedores', 'Carrier & third-party vendor invoice matching'),
                  tr('Validación de Constancias Fiscales (RFC)', 'Tax certificate (RFC) & SAT validation'),
                  tr('Bóveda documental compartida en AWS S3', 'Company-shared AWS S3 document vault'),
                ].map((item) => (
                  <li key={item}>
                    <span className="ic" aria-hidden="true">
                      <CheckCircle2 size={18} />
                    </span>
                    {item}
                    <span className="auto-switch" aria-hidden="true">
                      Auto
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal">
              <h2>{tr('Cómo funciona', 'How It Works')}</h2>
              <ol className="arrows">
                <li>
                  <span>{tr('PASO 01', 'STEP 01')}</span>
                  {tr('Carga el expediente', 'Upload the dossier')}
                </li>
                <li>
                  <span>{tr('PASO 02', 'STEP 02')}</span>
                  {tr('Extrae y valida', 'Extract & validate')}
                </li>
                <li>
                  <span>{tr('PASO 03', 'STEP 03')}</span>
                  {tr('Comprime para portal', 'Compress for VUCEM')}
                </li>
                <li>
                  <span>{tr('PASO 04', 'STEP 04')}</span>
                  {tr('Archiva S3 y timbra', 'Archive to S3 & stamp')}
                </li>
              </ol>
            </div>

            <div className="reveal">
              <h2>{tr('Estándares clave', 'Core Technical Standards')}</h2>
              <div className="benefits">
                <div className="benefit">
                  <span className="ico">
                    <Zap size={20} aria-hidden="true" />
                  </span>
                  <b className="benefit__num">300 DPI</b>
                  <h3>{tr('Calidad VUCEM', 'VUCEM Clarity')}</h3>
                </div>
                <div className="benefit">
                  <span className="ico">
                    <ShieldCheck size={20} aria-hidden="true" />
                  </span>
                  <b className="benefit__num">&lt; 3 MB</b>
                  <h3>{tr('Compresión PDF', 'PDF Compression')}</h3>
                </div>
                <div className="benefit">
                  <span className="ico">
                    <Timer size={20} aria-hidden="true" />
                  </span>
                  <b className="benefit__num">CFDI 4.0</b>
                  <h3>Carta Porte 3.1</h3>
                </div>
                <div className="benefit">
                  <span className="ico">
                    <FileSpreadsheet size={20} aria-hidden="true" />
                  </span>
                  <b className="benefit__num">AWS S3</b>
                  <h3>{tr('Cifrado AES-256', 'AES-256 Encrypted')}</h3>
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2>{tr('Herramientas conectadas', 'Connected Stack')}</h2>
              <ul className="tools">
                <li>
                  <span className="ic" aria-hidden="true">
                    <FileText size={16} />
                  </span>
                  PDF / OCR
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  {tr('Correo', 'Email')}
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Database size={16} />
                  </span>
                  FacturAPI
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <FileSpreadsheet size={16} />
                  </span>
                  {tr('Contabilidad', 'Accounting')}
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Cloud size={16} />
                  </span>
                  AWS S3
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Plug size={16} />
                  </span>
                  REST API
                </li>
              </ul>
            </div>

            <div className="reveal">
              <h2>{tr('Capacidades técnicas incluidas', 'Included Technical Capabilities')}</h2>
              <div className="results">
                <div>
                  <b>VUCEM 300 DPI</b>
                  {tr('Compresión por debajo de 3 MB', 'Compression under 3 MB')}
                </div>
                <div>
                  <b>FacturAPI 4.0</b>
                  {tr('Timbrado directo desde embarques', 'Direct stamping from shipments')}
                </div>
                <div>
                  <b>{tr('Bóveda AWS S3', 'AWS S3 Vault')}</b>
                  {tr('Aislada por empresa con TLS 1.3', 'Company-isolated with TLS 1.3')}
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2>{tr('Preguntas Frecuentes', 'Frequently Asked Questions')}</h2>
              <div className="faq faq--cards mt-4">
                {serviceFaqs.map((item, idx) => (
                  <details className="faq__item" key={item.num} open={idx === 0}>
                    <summary>
                      <span className="faq__num">{item.num}</span>
                      <span className="faq__q">{item.q}</span>
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Módulos Complementarios ===== */}
      <section className="sec sec--surface">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">
                <LayoutGrid size={14} aria-hidden="true" />
                {tr('Módulos Relacionados', 'Related Modules')}
              </span>
              <h2>
                {tr('Combina perfectamente con', 'Pairs seamlessly with')}{' '}
                <span className="serif">{tr('tu gestión aduanal', 'your customs ops')}</span>
              </h2>
              <HeadNote text={tr('mejor juntos', 'better together')} />
            </div>
          </div>

          <div className="rel">
            {relatedCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.title}
                  type="button"
                  className={`rel__card reveal${idx ? ` d-${idx}` : ''} text-left cursor-pointer`}
                  onClick={() =>
                    onOpenDetail({
                      tag: `${tr('Módulo Relacionado', 'Related Module')} · ${card.badge}`,
                      title: card.title,
                      summary: card.summary,
                      bullets: card.bullets,
                    })
                  }
                >
                  <span className="ico">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="rel__badge">{card.badge}</span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <ul className="svc9__ui" aria-hidden="true">
                    <li>
                      <span className="ic">
                        <CheckCircle2 size={14} />
                      </span>
                      {card.doneText}
                      <b>{tr('Listo', 'Ready')}</b>
                    </li>
                    <li className="is-run">
                      <span className="ic">
                        <RefreshCw size={14} />
                      </span>
                      {card.runText}
                      <b>S3</b>
                    </li>
                  </ul>
                  <span className="link-x">
                    {tr('Ver módulo', 'Inspect module')}
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <Cta2Banner
        word={tr('BÓVEDA', 'VAULT')}
        kicker={tr(
          'Ingeniería propia · Lun–Vie 9:00 AM – 3:00 PM CDMX',
          'In-house engineering · Mon–Fri 9:00 AM – 3:00 PM CDMX'
        )}
        heading={tr(
          '¿Listo para ordenar todos tus expedientes?',
          'Ready to bring order to every customs dossier?'
        )}
        description={tr(
          'Agenda un diagnóstico de 45 minutos o regístrate para probar la compresión PDF a 300 DPI, inspecciones y el timbrado directo.',
          'Book a 45-minute diagnostic call or sign up to test 300 DPI VUCEM compression, inspection dossiers, and direct FacturAPI stamping.'
        )}
        primaryLabel={tr('Agendar Diagnóstico', 'Schedule Diagnostic')}
        onPrimaryClick={() => onNavigate('book-call')}
        secondaryMode="booking"
        secondaryLabel={tr('Probar Plataforma', 'Try Platform')}
        onSecondaryClick={() => onNavigate('signup')}
        perks={[
          tr('Desarrolladores propios', 'In-house developers'),
          tr('VUCEM 300 DPI', 'VUCEM 300 DPI'),
          tr('Módulos a la medida', 'Custom modules'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Equipo WiseShips · Bóveda y Aduanas', 'WiseShips Team · Vault & Customs'),
          status: tr('Lun–Vie · 9:00 AM – 3:00 PM CDMX', 'Mon–Fri · 9:00 AM – 3:00 PM CDMX'),
          msg1: tr(
            '¡Hola! ¿Qué documentos siguen capturando en Excel hoy?',
            'Hi! Which logistics documents is your team still keying into spreadsheets today?'
          ),
          msgMe: tr(
            'BLs pesados, reportes de inspección y Carta Porte 4.0.',
            'Oversized BLs, inspection reports, and Carta Porte 3.1 + CFDI 4.0.'
          ),
          msg2: tr(
            'WiseShips los comprime a 300 DPI en S3 y timbra directo con FacturAPI. Lo vemos en 45 min.',
            'WiseShips compresses them to 300 DPI in AWS S3 and stamps XML directly via FacturAPI. Let us review in 45 min.'
          ),
        }}
        badgeText={tr('AGENDA REUNIÓN • AGENDA REUNIÓN • ', 'BOOK A CALL • BOOK A CALL • ')}
      />

      <BigMarqueeBanner
        onClick={() =>
          onOpenBooking(tr('Reunión operativa de 45 minutos', '45-minute operations consultation'))
        }
      />
    </>
  );
}
