import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Layers,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  IMAGES,
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  BigMarqueeBanner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface CaseStudiesPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

type CategoryKey = 'all' | 'agents' | 'chatbots' | 'voice' | 'workflow' | 'crm';

interface BlueprintCard {
  id: string;
  tags: CategoryKey[];
  layout: 'tall' | 'num' | 'default' | 'quote' | 'wide' | 'num-dark' | 'more';
  badge: string;
  metric: string;
  what: string;
  vertical: string;
  service: string;
  image?: string;
  alt?: string;
  icon?: 'truck' | 'doc';
  statement?: string;
  statementAuthor?: string;
  statementRole?: string;
  statementTag?: string;
  summary: string;
  bullets: string[];
}

const PER_PAGE = 6;

export function CaseStudiesPage({ onNavigate, onOpenBooking, onOpenDetail }: CaseStudiesPageProps) {
  const { tr } = useLanguage();
  const [filter, setFilter] = useState<CategoryKey>('all');
  const [page, setPage] = useState(1);

  const filters: { key: CategoryKey; label: string }[] = [
    { key: 'all', label: tr('Todos', 'All') },
    { key: 'agents', label: tr('Despacho', 'Dispatch') },
    { key: 'chatbots', label: 'Tracking' },
    { key: 'voice', label: tr('Andén y Carriers', 'Dock & Carriers') },
    { key: 'workflow', label: tr('CFDI y Bóveda S3', 'CFDI & S3 Vault') },
    { key: 'crm', label: tr('CRM y Tarifas', 'CRM & Rates') },
  ];

  const blueprintCards: BlueprintCard[] = [
    {
      id: 'tracking-live',
      tags: ['chatbots'],
      layout: 'tall',
      badge: tr('Tracking en Vivo', 'Live Tracking'),
      metric: 'ISO 6346',
      what: tr('enlaces geoespaciales para importadores', 'geospatial tracking links for shippers'),
      vertical: tr('Freight Forwarders Marítimos', 'Ocean Freight Forwarders'),
      service: tr('Links públicos sin contraseña', 'Passwordless public links'),
      image: IMAGES.portTerminal,
      alt: tr(
        'Terminal portuaria internacional operando contenedores ISO 6346',
        'International container terminal handling ISO 6346 ocean cargo'
      ),
      summary: tr(
        'Reemplaza correos manuales de ETA por enlaces compartibles de rastreo geoespacial con hitos de puerto, días libres y alertas directas hacia tu cliente.',
        'Replace manual ETA emails with shareable geospatial tracking links featuring port milestones, free-day countdowns, and direct shipper notifications.'
      ),
      bullets: [
        tr(
          'Enlaces públicos de tracking responsivos visibles en cualquier celular',
          'Responsive public tracking pages viewable on any smartphone'
        ),
        tr(
          'Alertas de arribo, previo y despacho en puerto o frontera',
          'Automated alerts for vessel arrival, pre-inspection, and port/border release'
        ),
        tr(
          'Bitácora auditable de eventos por contenedor Master & House BL',
          'Auditable event log per container, Master BL, and House BL'
        ),
      ],
    },
    {
      id: 'citas-anden',
      tags: ['voice'],
      layout: 'num',
      badge: tr('Despacho Terrestre', 'Ground Dispatch'),
      metric: 'POD Live',
      what: tr('citas en andén y prueba de entrega', 'dock appointments & Proof of Delivery'),
      vertical: tr('Autotransporte y Cruce', 'Trucking & Cross-Border'),
      service: tr('Coordinación de unidades y patio', 'Fleet & yard coordination'),
      icon: 'truck',
      summary: tr(
        'Registra citas en andén, asignación de operador, placas y evidencia POD directamente ligada al embarque maestro y su Carta Porte.',
        'Track dock slots, driver assignment, tractor plates, and Proof of Delivery linked straight to the master load and Carta Porte.'
      ),
      bullets: [
        tr(
          'Validación estructurada de contenedor, caja, tracto y placas',
          'Structured validation of container, trailer, tractor, and plate numbers'
        ),
        tr(
          'Confirmación de ventana de entrega y evidencia POD en la nube',
          'Delivery window confirmation and cloud-archived POD evidence'
        ),
        tr(
          'Sincronización inmediata con el tablero de tráfico multimodal',
          'Real-time synchronization with the multimodal dispatch control board'
        ),
      ],
    },
    {
      id: 'operacion-multimodal',
      tags: ['workflow'],
      layout: 'default',
      badge: tr('Operación Multimodal', 'Multimodal Ops'),
      metric: tr('4 Modos', '4 Modes'),
      what: tr('en un solo tablero operativo', 'on a single operational board'),
      vertical: tr('Operadores 3PL y Forwarders', '3PL Operators & Forwarders'),
      service: tr('Marítimo, Aéreo, Terrestre y Paquetería', 'Ocean, Air, Road & Parcel'),
      image: IMAGES.customsWarehouse,
      alt: tr(
        'Centro de distribución y almacén fiscal operando inventario 3PL',
        'Distribution center and bonded 3PL warehouse facility'
      ),
      summary: tr(
        'Unifica despacho marítimo FCL/LCL, carga aérea AWB, autotransporte y paquetería nacional junto con costos y refacturación por expediente.',
        'Unify FCL/LCL ocean freight, AWB air cargo, ground trucking, and parcel shipping alongside vendor costs and pass-through billing per file.'
      ),
      bullets: [
        tr(
          'Visibilidad centralizada por etapa operativa sin hojas duplicadas',
          'Centralized visibility across operational stages without duplicate spreadsheets'
        ),
        tr(
          'Cruce multimoneda de cuentas por pagar y cobrar (USD, MXN, EUR)',
          'Multi-currency accounts payable and receivable tracking (USD, MXN, EUR)'
        ),
        tr(
          'Checklists obligatorios asignados por tipo de operación',
          'Mandatory checklists assigned automatically per shipment mode'
        ),
      ],
    },
    {
      id: 'crm-arquitectura',
      tags: ['crm'],
      layout: 'quote',
      badge: 'CRM Forwarder',
      metric: tr('Panel', 'Board'),
      what: tr('tarifas y márgenes protegidos', 'protected rates & job margins'),
      vertical: tr('Mesa Comercial', 'Commercial Desk'),
      service: tr('Cotizador dinámico de carriers', 'Dynamic carrier rate engine'),
      statement: tr(
        'Tarifarios multimodales, márgenes por ruta y conversión de cotización a embarque en un clic para responder antes sin depender de archivos de Excel sueltos.',
        'Multimodal rate tables, lane-level margins, and one-click quote-to-shipment conversion so you quote faster without scattered Excel workbooks.'
      ),
      statementAuthor: tr('Ingeniería WiseShips', 'WiseShips Engineering'),
      statementRole: tr('Arquitectura Comercial B2B', 'B2B Commercial Architecture'),
      statementTag: tr('Cotización → Embarque', 'Quote → Shipment'),
      summary: tr(
        'Tarifario estructurado y cotizaciones aprobables en línea.',
        'Structured rate tables with online buyer quote approvals.'
      ),
      bullets: [],
    },
    {
      id: 'torre-multimodal',
      tags: ['agents', 'voice'],
      layout: 'wide',
      badge: tr('Torre de Control', 'Control Tower'),
      metric: tr('1 Panel', '1 Board'),
      what: tr('para Master BL, AWB y Guías', 'for Master BL, AWB & Waybills'),
      vertical: tr('Agencias de Carga Integrales', 'Full-Service Freight Agencies'),
      service: tr('Carriers marítimos, aéreos y paquetería MX', 'Ocean, air & MX parcel carriers'),
      image: IMAGES.intermodalHub,
      alt: tr(
        'Terminal intermodal ferroviaria y de autotransporte de carga',
        'Intermodal rail and freight trucking transfer terminal'
      ),
      summary: tr(
        'Conecta cotizador RFQ con carriers nacionales e internacionales, seguimiento por contenedor ISO 6346 y emisión de guías FedEx, Estafeta y DHL vía login.',
        'Connect your RFQ desk with domestic and international carriers, ISO 6346 container tracking, and FedEx, Estafeta, and DHL label issuance via portal login.'
      ),
      bullets: [
        tr(
          'Tablas tarifarias dinámicas en USD, MXN y EUR por cliente y ruta',
          'Dynamic rate tables in USD, MXN, and EUR organized by client and lane'
        ),
        tr(
          'Conversión inmediata de cotización aprobada a despacho y CFDI',
          'Immediate conversion from approved quote to dispatch and CFDI billing'
        ),
        tr(
          'Control de responsables y fechas límite desde la primera semana',
          'Clear task ownership and deadline alerts from week one'
        ),
      ],
    },
    {
      id: 'cfdi-vucem',
      tags: ['workflow'],
      layout: 'num-dark',
      badge: tr('CFDI y Aduanas', 'CFDI & Customs'),
      metric: 'CFDI 4.0',
      what: 'Carta Porte 3.1 + VUCEM 300 DPI',
      vertical: tr('Cumplimiento Fiscal y Aduanal', 'Fiscal & Customs Compliance'),
      service: tr('FacturAPI 4.0 y compresión PDF < 3 MB', 'FacturAPI 4.0 & < 3 MB PDF compression'),
      icon: 'doc',
      summary: tr(
        'Timbrado automático de Carta Porte 3.1 vía FacturAPI y compresión PDF en 300 DPI para VUCEM sin recapturar fracciones ni RFCs entre tráfico y contabilidad.',
        'Automated Carta Porte 3.1 stamping via FacturAPI alongside 300 DPI PDF compression for VUCEM without re-keying HS codes or tax IDs between teams.'
      ),
      bullets: [
        tr(
          'Compresor integrado a 300 DPI bajo el umbral de 3 MB para portales oficiales',
          'Built-in 300 DPI PDF compressor staying under the 3 MB portal ceiling'
        ),
        tr(
          'CFDI 4.0 y Carta Porte generados directo desde los datos del embarque',
          'CFDI 4.0 and Carta Porte generated directly from live shipment fields'
        ),
        tr(
          'Historial fiscal ligado a la constancia y divisa de cada cliente',
          'Fiscal invoice history tied to each customer tax profile and currency'
        ),
      ],
    },
    {
      id: 'cobranza-360',
      tags: ['workflow'],
      layout: 'default',
      badge: tr('Finanzas y P&L', 'Finance & P&L'),
      metric: tr('Multi-Divisa', 'Multi-Currency'),
      what: tr('rentabilidad real por carga', 'live profitability per shipment'),
      vertical: tr('Dirección y Administración', 'Leadership & Finance'),
      service: tr('CxC, CxP y cartera vencida', 'A/R, A/P & overdue tracking'),
      image: IMAGES.airFreight,
      alt: tr(
        'Operación de carga aérea prioritaria en plataforma aeroportuaria',
        'Priority air freight handling on international tarmac'
      ),
      summary: tr(
        'Conecta ingresos, gastos de terceros, demoras y facturas vencidas por cada número de expediente en USD, MXN o EUR para cuidar el margen neto.',
        'Connect revenue, third-party vendor bills, demurrage, and overdue invoices to every shipment file in USD, MXN, or EUR to safeguard net profit.'
      ),
      bullets: [
        tr(
          'Desglose de utilidad bruta y neta por operación, ruta y cliente',
          'Gross and net margin breakdown by operation, lane, and account'
        ),
        tr(
          'Seguimiento de saldos pendientes y recordatorios de cobranza',
          'Open balance tracking and automated collection reminders'
        ),
        tr(
          'Sin fugas por almacenajes o maniobras olvidadas fuera del Excel',
          'No more unbilled warehouse storage or drayage fees left outside Excel'
        ),
      ],
    },
    {
      id: 'boveda-s3',
      tags: ['chatbots'],
      layout: 'wide',
      badge: tr('Bóveda AWS S3', 'AWS S3 Vault'),
      metric: 'AES-256',
      what: tr('expediente aduanal cifrado y auditable', 'encrypted & auditable customs file'),
      vertical: tr('Inspecciones y Agencias Aduanales', 'Inspections & Customs Brokers'),
      service: tr('Almacenamiento aislado en la nube', 'Tenant-isolated cloud storage'),
      image: IMAGES.dispatchDesk,
      alt: tr(
        'Mesa de cumplimiento aduanal con documentos digitales de embarque',
        'Customs compliance desk managing digital shipment files'
      ),
      summary: tr(
        'Centraliza BLs, pedimentos, packing lists, facturas comerciales y actas fotográficas de previo en AWS S3 con permisos por empresa y búsqueda al instante.',
        'Centralize BLs, customs entries, packing lists, commercial invoices, and inspection photo reports in AWS S3 with per-company permissions and instant search.'
      ),
      bullets: [
        tr(
          'Cifrado TLS 1.3 en tránsito y AES-256 en reposo por empresa',
          'TLS 1.3 encryption in transit and AES-256 at rest isolated per tenant'
        ),
        tr(
          'Compresión directa para VUCEM sin recurrir a herramientas externas',
          'Built-in compression for VUCEM portals without third-party websites'
        ),
        tr(
          'Localización inmediata por contenedor, BL, pedimento o referencia',
          'Instant retrieval by container, BL, customs entry, or internal reference'
        ),
      ],
    },
    {
      id: 'your-turn',
      tags: ['agents', 'chatbots', 'voice', 'workflow', 'crm'],
      layout: 'more',
      badge: tr('A Medida', 'Custom'),
      metric: tr('Tu Flujo', 'Your Flow'),
      what: tr('módulos adaptados a tus rutas reales', 'modules tailored to your actual lanes'),
      vertical: tr('Siguiente Implementación', 'Next Rollout'),
      service: tr('¿Tu operación?', 'Your desk?'),
      summary: tr(
        'Agenda un diagnóstico en vivo y configuramos WiseShips sobre tus rutas y tarifarios.',
        'Book a live assessment and we configure WiseShips around your lanes and rate tables.'
      ),
      bullets: [],
    },
  ];

  const filtered = useMemo(
    () => (filter === 'all' ? blueprintCards : blueprintCards.filter((c) => c.tags.includes(filter))),
    [filter, blueprintCards]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const openStarFlow = () =>
    onOpenDetail({
      tag: tr('Playbook Operativo · Freight Forwarder', 'Operational Playbook · Freight Forwarder'),
      title: tr(
        'De hojas de Excel a embarque trazable y Carta Porte 3.1 en un panel',
        'From scattered Excel sheets to traceable shipments and Carta Porte 3.1 in one hub'
      ),
      meta: tr(
        '4 Modos Integrados · CFDI 4.0 vía FacturAPI · Bóveda AWS S3',
        '4 Integrated Modes · CFDI 4.0 via FacturAPI · AWS S3 Vault'
      ),
      image: IMAGES.caseOffice,
      summary: tr(
        'Modelo de implementación integral donde cotizador multimodal, tablero ISO 6346, compresor VUCEM a 300 DPI y timbrado CFDI 4.0 operan sobre un mismo expediente sin recaptura manual.',
        'End-to-end deployment model where the multimodal rate engine, ISO 6346 board, 300 DPI VUCEM PDF compressor, and CFDI 4.0 stamping operate on one shared shipment record without manual re-keying.'
      ),
      bullets: [
        tr(
          'Cotización multimodal aprobada en línea convertida en embarque activo con un clic',
          'Online approved multimodal quote converted into an active shipment in one click'
        ),
        tr(
          'Rastreo público por contenedor y alertas de días libres para reducir llamadas de estatus',
          'Public container tracking links and free-day alerts reducing manual status calls'
        ),
        tr(
          'Expediente completo (BL, pedimento, fotos de previo y XML/PDF) resguardado en AWS S3',
          'Complete file (BL, entry, survey photos, and XML/PDF) archived in AWS S3'
        ),
      ],
    });

  const handleFilterClick = (key: CategoryKey) => {
    setFilter(key);
    setPage(1);
  };

  return (
    <>
      <PageBanner
        word={tr('FLUJOS', 'PLAYBOOKS')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Casos de Éxito', 'Playbooks & Cases') },
        ]}
        titleLead={tr('Playbooks y Casos', 'Applied Operational')}
        titleScribble={tr('Aplicados', 'Playbooks')}
        lead={tr(
          'Así transformamos la operación de freight forwarders, empresas de inspecciones y operadores 3PL que deciden dejar atrás Excel y pizarrones.',
          'See how we structure daily execution for freight forwarders, cargo inspection firms, and 3PL teams moving beyond spreadsheets and whiteboards.'
        )}
        primaryButton={{
          label: tr('Agendar Diagnóstico', 'Book Assessment'),
          onClick: () => onNavigate('book-call'),
        }}
        secondaryButton={{
          label: tr('Ver Flujo Destacado', 'Featured Architecture'),
          onClick: () => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--deck reveal d-2" aria-hidden="true">
            <div className="deck">
              <article className="deck__card deck__card--a">
                <span className="deck__brand">
                  <i>01</i>
                  {tr('Cotizador + RFQ', 'Quoter + RFQ')}
                </span>
                <b>{tr('4 Modos', '4 Modes')}</b>
                <span className="deck__what">{tr('FCL, LCL, Aéreo y Terrestre', 'FCL, LCL, Air & Road')}</span>
                <span className="deck__bar">
                  <i />
                </span>
                <small>{tr('Conversión directa a embarque', 'One-click quote to shipment')}</small>
              </article>
              <article className="deck__card deck__card--b">
                <span className="deck__brand">
                  <i>02</i>Tracking ISO 6346
                </span>
                <b>Link Live</b>
                <span className="deck__what">
                  {tr('estatus geoespacial para clientes', 'live geospatial client status')}
                </span>
                <span className="deck__bar">
                  <i />
                </span>
                <small>{tr('Menos llamadas y correos manuales', 'Fewer manual status emails')}</small>
              </article>
              <article className="deck__card deck__card--c">
                <span className="deck__brand">
                  <i>03</i>
                  {tr('Aduanas y Fiscal', 'Customs & Fiscal')}
                </span>
                <b>CFDI 4.0</b>
                <span className="deck__what">Carta Porte + VUCEM &lt; 3 MB</span>
                <span className="deck__bar">
                  <i />
                </span>
                <small>{tr('Respaldo cifrado AWS S3', 'Encrypted AWS S3 vault')}</small>
              </article>
            </div>
            <div className="deck__total">
              <span>{tr('Operación unificada', 'Unified operations')}</span>
              <b>{tr('1 Panel', '1 Board')}</b>
            </div>
            <span className="pbv__note pbv__note--deck">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              {tr('flujos reales,', 'real workflows,')}
              <br />
              {tr('listos para activar', 'ready to deploy')}
            </span>
          </div>
        }
      />

      {/* ===== Flujo Destacado ===== */}
      <section className="sec pb-0" id="featured">
        <div className="wrap">
          <article className="cspot reveal">
            <button
              type="button"
              className="cspot__media border-0 p-0 cursor-pointer text-left"
              onClick={openStarFlow}
              aria-label={tr(
                'Inspeccionar arquitectura operativa de despacho multimodal y Carta Porte',
                'Inspect multimodal dispatch and Carta Porte workflow architecture'
              )}
            >
              <img
                src={IMAGES.caseOffice}
                alt={tr(
                  'Operación portuaria multimodal integrada en plataforma WiseShips',
                  'Multimodal port freight operation unified on WiseShips platform'
                )}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <span className="cspot__flag">
                <Layers size={14} aria-hidden="true" />
                {tr('Playbook Estrella', 'Featured Blueprint')}
              </span>
              <span className="cspot__big">
                <b>{tr('4 Modos', '4 Modes')}</b>
                {tr('en un solo expediente S3', 'in one AWS S3 file')}
              </span>
            </button>

            <div className="cspot__body">
              <span className="cspot__client">
                <span className="cspot__logo">WS</span>
                {tr('Arquitectura Integral · Freight Forwarder', 'End-to-End Architecture · Freight Forwarder')}
              </span>
              <h2>
                <button
                  type="button"
                  className="border-0 bg-transparent p-0 text-left font-inherit text-inherit cursor-pointer hover:underline"
                  onClick={openStarFlow}
                >
                  {tr(
                    'De hojas de Excel dispersas a despacho multimodal, bóveda S3 y Carta Porte 3.1 en un clic',
                    'From scattered Excel sheets to multimodal dispatch, AWS S3 vault, and Carta Porte 3.1 in one click'
                  )}
                </button>
              </h2>
              <div className="cspot__ba">
                <div>
                  <span>{tr('Captura y tarifas', 'Quotes & tariffs')}</span>
                  <s>{tr('Excel suelto', 'Loose Excel')}</s>
                  <span className="ic" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                  <b>{tr('CRM Único', 'Unified CRM')}</b>
                </div>
                <div>
                  <span>{tr('Expediente VUCEM', 'VUCEM File')}</span>
                  <s>{tr('PDFs pesados', 'Oversized PDFs')}</s>
                  <span className="ic" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                  <b>300 DPI S3</b>
                </div>
                <div>
                  <span>{tr('Facturación SAT', 'Fiscal Billing')}</span>
                  <s>{tr('Recaptura', 'Re-keying')}</s>
                  <span className="ic" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                  <b>CFDI 4.0</b>
                </div>
              </div>
              <blockquote>
                {tr(
                  '“Centralizar tarifario, contenedores ISO 6346, evidencia documental y Carta Porte en una misma ficha elimina los errores entre tráfico, aduanas y administración.”',
                  '“Centralizing rate cards, ISO 6346 containers, customs files, and Carta Porte on a single record eliminates handoff errors between dispatch, customs, and billing.”'
                )}
                <span>{tr('Arquitectura de Producto · WiseShips', 'Product Architecture · WiseShips')}</span>
              </blockquote>
              <button type="button" className="btn-x btn-x--accent cspot__btn" onClick={openStarFlow}>
                {tr('Ver Arquitectura Completa', 'View Full Architecture')}
                <span className="btn-x__icon">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* ===== Biblioteca de Playbooks por Vertical ===== */}
      <section className="sec" id="work">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Escenarios Implementables', 'Deployable Workflows')}</span>
              <h2>
                {tr('Flujos probados por ', 'Proven blueprints by ')}
                <span className="serif">{tr('vertical logística', 'logistics vertical')}</span>
                <HeadNote text={tr('filtra por módulo', 'filter by module')} />
              </h2>
            </div>
          </div>

          <div className="cfilter reveal" role="group" aria-label={tr('Filtrar flujos por módulo', 'Filter blueprints by module')}>
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  className={`cat-tab${active ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterClick(f.key)}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="cwork" id="portfolio">
            {visible.map((card) => {
              if (card.layout === 'quote') {
                return (
                  <figure key={card.id} className="cwork__card cwork__card--quote">
                    <span className="cwork__mark" aria-hidden="true">
                      “
                    </span>
                    <blockquote>{card.statement}</blockquote>
                    <figcaption>
                      <span className="person__av av-c" aria-hidden="true">
                        WS
                      </span>
                      <span>
                        <b>{card.statementAuthor}</b>
                        {card.statementRole}
                      </span>
                      <em>{card.statementTag}</em>
                    </figcaption>
                  </figure>
                );
              }

              if (card.layout === 'more') {
                return (
                  <button
                    key={card.id}
                    type="button"
                    className="cwork__card cwork__card--more text-left cursor-pointer"
                    onClick={() => onNavigate('book-call')}
                  >
                    <span className="cwork__tag">{card.badge}</span>
                    <b>{card.metric}</b>
                    <span className="cwork__what">{card.what}</span>
                    <span className="cwork__meta">
                      <i>{card.vertical}</i>
                      {card.service}
                    </span>
                    <span className="cwork__go" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </button>
                );
              }

              if (card.layout === 'num' || card.layout === 'num-dark') {
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`cwork__card cwork__card--num${card.layout === 'num-dark' ? ' cwork__card--dark' : ''} text-left cursor-pointer`}
                    onClick={() =>
                      onOpenDetail({
                        tag: `${card.badge} · ${card.vertical}`,
                        title: `${card.vertical}: ${card.metric} — ${card.what}`,
                        meta: card.service,
                        summary: card.summary,
                        bullets: card.bullets,
                      })
                    }
                  >
                    <span className="cwork__tag">{card.badge}</span>
                    <span className="cwork__ico">
                      {card.icon === 'truck' ? (
                        <Truck size={22} aria-hidden="true" />
                      ) : (
                        <FileText size={22} aria-hidden="true" />
                      )}
                    </span>
                    <b>{card.metric}</b>
                    <span className="cwork__what">{card.what}</span>
                    <span className="cwork__meta">
                      <i>{card.vertical}</i>
                      {card.service}
                    </span>
                    <span className="cwork__go" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </button>
                );
              }

              const layoutMod =
                card.layout === 'tall'
                  ? ' cwork__card--tall'
                  : card.layout === 'wide'
                    ? ' cwork__card--wide'
                    : '';

              return (
                <button
                  key={card.id}
                  type="button"
                  className={`cwork__card${layoutMod} text-left cursor-pointer`}
                  onClick={() =>
                    onOpenDetail({
                      tag: `${card.badge} · ${card.vertical}`,
                      title: `${card.vertical}: ${card.metric} — ${card.what}`,
                      meta: card.service,
                      image: card.image,
                      summary: card.summary,
                      bullets: card.bullets,
                    })
                  }
                >
                  {card.image && (
                    <img
                      src={card.image}
                      alt={card.alt || card.vertical}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  )}
                  <span className="cwork__tag">{card.badge}</span>
                  <span className="cwork__over">
                    <b>{card.metric}</b>
                    <span className="cwork__what">{card.what}</span>
                    <span className="cwork__meta">
                      <i>{card.vertical}</i>
                      {card.service}
                    </span>
                  </span>
                  <span className="cwork__go" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav className="pager" aria-label={tr('Páginas de flujos implementables', 'Blueprint pages')}>
              <button
                type="button"
                aria-label={tr('Página anterior', 'Previous page')}
                disabled={currentPage === 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={p === currentPage ? 'is-active' : ''}
                  aria-current={p === currentPage ? 'page' : undefined}
                  onClick={() => {
                    setPage(p);
                    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {p}
                </button>
              ))}

              <button
                type="button"
                aria-label={tr('Página siguiente', 'Next page')}
                disabled={currentPage === totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* ===== Estándares Técnicos Verificables ===== */}
      <section className="sec pt-0" aria-label={tr('Estándares de arquitectura WiseShips', 'WiseShips architecture standards')}>
        <div className="wrap">
          <div className="score reveal">
            <div className="score__head">
              <span className="score__live">{tr('Arquitectura estándar de plataforma', 'Standard platform architecture')}</span>
              <span>{tr('Incluida desde la activación', 'Included from day one')}</span>
            </div>
            <div className="score__grid">
              <div className="score__cell">
                <span className="score__tile">{tr('4 Modos', '4 Modes')}</span>
                <b>{tr('Marítimo, aéreo, terrestre y paquetería', 'Ocean, air, road & parcel')}</b>
              </div>
              <div className="score__cell">
                <span className="score__tile">CFDI 4.0</span>
                <b>{tr('Timbrado y Carta Porte 3.1 vía FacturAPI', 'Stamping & Carta Porte 3.1 via FacturAPI')}</b>
              </div>
              <div className="score__cell">
                <span className="score__tile">&lt; 3 MB</span>
                <b>{tr('Compresión PDF 300 DPI para VUCEM', '300 DPI PDF compression for VUCEM')}</b>
              </div>
              <div className="score__cell score__cell--hl">
                <span className="score__tile">AWS S3</span>
                <b>{tr('Bóveda documental cifrada TLS 1.3 / AES-256', 'Encrypted vault with TLS 1.3 / AES-256')}</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA Carpetas ===== */}
      <section className="sec pt-0">
        <div className="wrap">
          <div className="ccta reveal">
            <div className="ccta__text">
              <span className="cta2__kicker">
                {tr('Sesiones en vivo · Lun–Vie 9:00 AM – 3:00 PM CDMX', 'Live sessions · Mon–Fri 9:00 AM – 3:00 PM CDMX')}
              </span>
              <h2>{tr('Implementa este orden en tu propia operación', 'Bring this structure to your own desk')}</h2>
              <p>
                {tr(
                  'Agenda un diagnóstico de 45 minutos. Revisamos cómo manejas hoy tus tarifarios, inspecciones y archivos de Excel para trazar tu migración por etapas.',
                  'Book a 45-minute technical review. We look at your rate tables, inspections, and spreadsheets to map a clean phased rollout.'
                )}
              </p>
              <div className="cta2__actions">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('book-call')}
                >
                  {tr('Agendar Diagnóstico', 'Book Assessment')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
                <a
                  className="cta2__link"
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="ic" aria-hidden="true">
                    <MessageCircle size={16} />
                  </span>
                  WhatsApp {WHATSAPP_SUPPORT_DISPLAY}
                </a>
              </div>
            </div>

            <div className="ccta__art" aria-hidden="true">
              <div className="ccta__folder ccta__folder--back">
                <span className="ccta__tab">{tr('#01 Cotización', '#01 Quoting')}</span>
              </div>
              <div className="ccta__folder ccta__folder--mid">
                <span className="ccta__tab">{tr('#02 Expediente', '#02 File Vault')}</span>
              </div>
              <div className="ccta__folder ccta__folder--front">
                <span className="ccta__tab">{tr('#03 Implementación', '#03 Rollout')}</span>
                <span className="ccta__label">{tr('Plan de arranque', 'Launch roadmap')}</span>
                <b>{tr('Tu empresa', 'Your company')}</b>
                <ul>
                  <li className="is-done">
                    <CheckCircle2 size={14} />
                    {tr('Diagnóstico operativo 45 min', '45-min operational review')}
                  </li>
                  <li className="is-done">
                    <CheckCircle2 size={14} />
                    {tr('Migración guiada desde Excel', 'Guided Excel migration')}
                  </li>
                  <li>
                    <Clock size={14} />
                    {tr('Módulos a tu medida', 'Custom modules adapted')}
                  </li>
                </ul>
                <span className="ccta__stamp">
                  {tr('Activa', 'Start')}
                  <b>{tr('hoy', 'now')}</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BigMarqueeBanner
        onClick={() => onOpenBooking(tr('Diagnóstico operativo de 45 minutos', '45-minute technical call'))}
      />
    </>
  );
}
