import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCheck,
  Code2,
  Container,
  FileCheck2,
  GitBranch,
  Globe,
  Layers,
  Lightbulb,
  Lock,
  Receipt,
  Rocket,
  ShieldCheck,
  Tag,
  TrendingUp,
  Users,
  Wand2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { IMAGES, type RouteId } from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  AnimatedCounter,
  BigMarqueeBanner,
  Cta2Banner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface AboutPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

const LOGISTICS_CORRIDORS = [
  'Manzanillo',
  'Lázaro Cárdenas',
  'Veracruz',
  'Altamira',
  'AICM / AIFA',
  'Nuevo Laredo',
  'Laredo TX',
  'Monterrey',
  'Bajío / Querétaro',
  'CDMX',
];

export function AboutPage({ onNavigate, onOpenBooking, onOpenDetail }: AboutPageProps) {
  const { tr } = useLanguage();

  const timeline = [
    {
      year: tr('Módulo 01', 'Module 01'),
      stat: tr('Cotizador Multimodal', 'Multimodal Rate Engine'),
      desc: tr(
        'Tarifario centralizado para fletes FCL, LCL, Aéreo y Terrestre con cálculo de márgenes y conversión a embarque.',
        'Centralized rate book for FCL, LCL, Air, and Road freight with margin protection and one-click shipment conversion.'
      ),
      icon: Layers,
    },
    {
      year: tr('Módulo 02', 'Module 02'),
      stat: tr('Torre BL & ISO 6346', 'BL Tower & ISO 6346'),
      desc: tr(
        'Seguimiento por Master BL, House BL, días libres de contenedor y semáforo preventivo de demoras.',
        'Tracking by Master BL, House BL, container free-time days, and preventive demurrage alerts.'
      ),
      icon: Container,
    },
    {
      year: tr('Módulo 03', 'Module 03'),
      stat: tr('Bóveda AWS S3 & VUCEM', 'AWS S3 Vault & VUCEM'),
      desc: tr(
        'Expediente documental aislado por razón social con compresión PDF a 300 DPI por debajo de 3 MB.',
        'Company-isolated document vault with automated 300 DPI PDF compression under the 3 MB portal threshold.'
      ),
      icon: Anchor,
    },
    {
      year: tr('Módulo 04', 'Module 04'),
      stat: tr('FacturAPI CFDI 4.0', 'FacturAPI CFDI 4.0'),
      desc: tr(
        'Timbrado fiscal y Complemento Carta Porte 3.1 alimentado directo desde el expediente sin recaptura.',
        'Fiscal stamping and Carta Porte 3.1 supplement fed straight from each shipment file without re-keying.'
      ),
      icon: Receipt,
    },
    {
      year: tr('Módulo 05', 'Module 05'),
      stat: tr('Ingeniería a Medida', 'Custom Engineering'),
      desc: tr(
        'Equipo interno para adaptar reglas operativas, actas de inspección en patio y conectores API hacia tu ERP.',
        'In-house engineering team to adapt workflow rules, yard inspection reports, and API bridges to your ERP.'
      ),
      icon: Rocket,
    },
  ];

  const values = [
    {
      num: '01',
      title: tr('Diseñado para Tráfico Real', 'Built for Real Dispatch Desks'),
      desc: tr(
        'Cada vista responde a flujos de Master BL, House BL, contenedores, demoras e inspecciones en patio.',
        'Every view maps directly to Master BL, House BL, container free time, demurrage, and yard inspection workflows.'
      ),
      icon: TrendingUp,
    },
    {
      num: '02',
      title: tr('Ingeniería Propia In-House', '100% In-House Engineering'),
      desc: tr(
        'Equipo de desarrollo interno dedicado al sector logístico con mejoras continuas de producto.',
        'Dedicated internal engineering team focused on freight operations with continuous product releases.'
      ),
      icon: CheckCheck,
    },
    {
      num: '03',
      title: tr('Velocidad Comercial', 'Commercial Quote Velocity'),
      desc: tr(
        'Arma cotizaciones con tus márgenes protegidos desde tarifarios cargados antes de que el cliente enfríe la carga.',
        'Build margin-protected quotes from preloaded carrier tariffs before your shipper moves on.'
      ),
      icon: Lightbulb,
    },
    {
      num: '04',
      title: tr('Aislamiento y Cifrado S3', 'S3 Isolation & Encryption'),
      desc: tr(
        'Tarifarios confidenciales, pedimentos y comprobantes fiscales aislados por razón social y RFC.',
        'Confidential rate cards, customs entries, and fiscal invoices strictly isolated by legal entity and tax ID.'
      ),
      icon: ShieldCheck,
    },
    {
      num: '05',
      title: tr('Módulos a la Medida', 'Tailored Operational Modules'),
      desc: tr(
        'Adaptamos reglas de aprobación, reportes financieros o actas de inspección según tu operación exacta.',
        'We configure approval rules, financial P&L exports, and field inspection templates to your exact playbook.'
      ),
      icon: Code2,
    },
    {
      num: '06',
      title: tr('Cero Recaptura en Excel', 'Zero Spreadsheet Re-Keying'),
      desc: tr(
        'De la cotización aprobada al expediente operativo y la factura timbrada sin volver a capturar datos.',
        'Move from approved quote to active shipment file and stamped invoice without re-entering a single field.'
      ),
      icon: Wand2,
    },
  ];

  const architecturePillars = [
    {
      num: '01',
      tag: tr('Comercial · FCL / LCL / AIR / FTL', 'Commercial · FCL / LCL / AIR / FTL'),
      title: tr('Mesa Comercial y Cotizador Multimodal', 'Commercial Desk & Multimodal Rate Engine'),
      summary: tr(
        'Centraliza costos de navieras, aerolíneas, autotransporte y despacho aduanal para emitir cotizaciones con margen protegido.',
        'Centralize ocean carrier, airline, drayage, and customs brokerage costs to issue margin-protected quotes.'
      ),
      specs: [
        tr('Tarifarios vigentes por puerto, ruta y naviera', 'Live rate tables organized by port, lane, and carrier'),
        tr(
          'Link interactivo de consulta y aprobación para el importador',
          'Interactive shareable link for buyer review and instant approval'
        ),
        tr(
          'Conversión inmediata de cotización a expediente activo',
          'One-click conversion from approved quote to active shipment file'
        ),
      ],
      icon: Layers,
    },
    {
      num: '02',
      tag: tr('Tráfico · ISO 6346 & Inspecciones', 'Dispatch · ISO 6346 & Inspections'),
      title: tr('Torre de Control de Embarques y Patio', 'Shipment & Yard Control Tower'),
      summary: tr(
        'Visibilidad puntual por contenedor, BL o guía aérea con alertas de días libres, demoras, almacenajes y actas de inspección.',
        'Granular visibility by container, BL, or AWB with alerts for free days, demurrage, storage, and yard inspections.'
      ),
      specs: [
        tr(
          'Validación de contenedores ISO 6346 y enlace de tracking',
          'ISO 6346 container validation with public client tracking links'
        ),
        tr(
          'Control de días libres en puerto y semáforo crítico',
          'Port free-time tracking with preventive risk status indicators'
        ),
        tr(
          'Checklist y evidencia fotográfica de inspecciones en patio',
          'Digital checklists and photo evidence for pre-clearance yard inspections'
        ),
      ],
      icon: Container,
    },
    {
      num: '03',
      tag: tr('Documental · AWS S3 & VUCEM', 'Documents · AWS S3 & VUCEM'),
      title: tr('Bóveda Aduanal y Expediente Único', 'Customs Vault & Single Shipment File'),
      summary: tr(
        'Adiós carpetas regadas en escritorios o chats. Cada embarque resguarda Master/House BL, pedimentos, packing lists y actas comprimidas.',
        'End scattered desktop folders and chat attachments. Every file stores Master/House BLs, entries, packing lists, and compressed PDFs.'
      ),
      specs: [
        tr(
          'Compresión automática 300 DPI (< 3 MB) lista para portal VUCEM',
          'Automated 300 DPI compression (< 3 MB) calibrated for VUCEM customs portals'
        ),
        tr(
          'Permisos granulares por rol (Comercial, Tráfico, Finanzas)',
          'Role-based access controls across Sales, Operations, and Finance'
        ),
        tr(
          'Bitácora de auditoría sobre cada carga y descarga',
          'Full audit trail across every document upload and download'
        ),
      ],
      icon: FileCheck2,
    },
    {
      num: '04',
      tag: tr('Fiscal · SAT CFDI 4.0', 'Fiscal · SAT CFDI 4.0'),
      title: tr('Rentabilidad Real y Facturación Carta Porte', 'Live P&L & Carta Porte Stamping'),
      summary: tr(
        'Controla ingresos, costos por proveedor y utilidad neta por operación sin conciliar múltiples libros de cálculo al cierre de mes.',
        'Track revenue, vendor payables, and net job margin per shipment without reconciling multiple workbooks at month-end.'
      ),
      specs: [
        tr(
          'Prefacturación directa desde el cierre de embarque',
          'Pre-billing generated straight from shipment cost closure'
        ),
        tr(
          'Timbrado CFDI 4.0 y Complemento Carta Porte 3.1 vía FacturAPI',
          'CFDI 4.0 and Carta Porte 3.1 stamping powered by FacturAPI'
        ),
        tr(
          'Control de cuentas por cobrar, anticipos y saldos multimoneda',
          'Multi-currency A/R, advances, and aging balance management'
        ),
      ],
      icon: Receipt,
    },
  ];

  const operationalStandards = [
    {
      kicker: tr('Desarrollo In-House', 'In-House Engineering'),
      title: tr('Ingeniería propia sin intermediarios', 'Dedicated product team, zero middlemen'),
      desc: tr(
        'No dependemos de proveedores externos ni consultoras genéricas. Nuestro equipo técnico desarrolla mejoras continuas y atiende directo las necesidades del forwarder.',
        'We do not outsource core workflows to generic agencies. Our internal engineering team ships continuous upgrades built directly for freight forwarders.'
      ),
      points: [
        tr('Evolución continua del producto', 'Continuous weekly product improvements'),
        tr('Soporte técnico directo con ingeniería', 'Direct escalation channel with engineering'),
      ],
      icon: Code2,
    },
    {
      kicker: tr('Implementación Controlada', 'Guided Rollout'),
      title: tr('Migración desde Excel sin detener cargas', 'Migrate off spreadsheets without halting cargo'),
      desc: tr(
        'Importamos clientes, tarifarios y embarques abiertos en fases claras para que tráfico, inspecciones y administración adopten el CRM sin frenar despachos diarios.',
        'We import customers, rate sheets, and open shipments in clean milestones so dispatch, inspections, and finance transition without delaying releases.'
      ),
      points: [
        tr('Acompañamiento de onboarding incluido', 'Structured onboarding included'),
        tr('Módulos adaptables a tu flujo', 'Workflows adapted to your team'),
      ],
      icon: Building2,
    },
    {
      kicker: tr('Seguridad Empresarial', 'Enterprise Security'),
      title: tr('Confidencialidad absoluta de tus tarifas y clientes', 'Strict confidentiality for rates & accounts'),
      desc: tr(
        'Infraestructura aislada por RFC y razón social con cifrado TLS 1.3 en tránsito y AES-256 en reposo sobre AWS S3, con respaldos continuos.',
        'Tenant-isolated architecture per legal entity with TLS 1.3 in transit and AES-256 encryption at rest on AWS S3 with continuous backups.'
      ),
      points: [
        tr('Aislamiento lógico por empresa', 'Strict logical tenant isolation'),
        tr('Bitácora de accesos y permisos', 'Granular access and permission logs'),
      ],
      icon: Lock,
    },
  ];

  return (
    <>
      <PageBanner
        word={tr('NOSOTROS', 'ABOUT')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Sobre WiseShips', 'About WiseShips') },
        ]}
        titleLead={tr('Nacimos para el', 'Built specifically for the')}
        titleScribble="Freight Forwarder"
        lead={tr(
          'WiseShips nació dentro de operaciones de carga internacional para darle a forwarders y empresas de inspecciones control total de embarques, contenedores, expedientes y rentabilidad sin depender de Excel.',
          'WiseShips was engineered inside international cargo operations to give freight forwarders and inspection firms complete control over shipments, containers, customs files, and net margin—without relying on spreadsheets.'
        )}
        primaryButton={{
          label: tr('Agendar Llamada', 'Book a Call'),
          onClick: () =>
            onOpenBooking(
              tr('Agendar llamada estratégica: Conocer WiseShips CRM', 'Strategy call: Discover WiseShips CRM')
            ),
        }}
        secondaryButton={{
          label: tr('Activar Plataforma', 'Activate Platform'),
          route: 'signup',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--album reveal d-2" aria-hidden="true">
            <figure className="album__pic album__pic--a">
              <img
                src={IMAGES.portTerminal}
                alt={tr(
                  'Terminal marítima internacional operando buques portacontenedores',
                  'International container terminal handling ocean freight vessels'
                )}
                referrerPolicy="no-referrer"
              />
              <figcaption>{tr('Marítimo · FCL / LCL', 'Ocean · FCL / LCL')}</figcaption>
            </figure>
            <figure className="album__pic album__pic--b">
              <img
                src={IMAGES.controlTower}
                alt={tr(
                  'Torre de control de tráfico logístico en tiempo real',
                  'Real-time freight dispatch control tower'
                )}
                referrerPolicy="no-referrer"
              />
              <figcaption>Tracking + AWS S3</figcaption>
            </figure>
            <figure className="album__pic album__pic--c">
              <img
                src={IMAGES.airFreight}
                alt={tr(
                  'Operación de carga aérea internacional en pista',
                  'International air cargo tarmac handling'
                )}
                referrerPolicy="no-referrer"
              />
              <figcaption>{tr('Aéreo · Terrestre · CFDI', 'Air · Road · CFDI')}</figcaption>
            </figure>
            <span className="album__stamp">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="albumRing" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text>
                  <textPath href="#albumRing">
                    {tr(
                      'ARQUITECTURA SaaS • WISESHIPS CRM • LOGÍSTICA • ',
                      'SAAS ARCHITECTURE • WISESHIPS CRM • LOGISTICS • '
                    )}
                  </textPath>
                </text>
              </svg>
              <b>4</b>
              <small>{tr('modos', 'modes')}</small>
            </span>
            <div className="album__note">
              <b>100%</b>
              {tr('enfocados en operación forwarder e inspecciones', 'built for freight forwarders & inspections')}
            </div>
            <span className="pbv__note pbv__note--album">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              {tr('enfoque vertical', 'vertical focus')}
            </span>
          </div>
        }
      />

      {/* ===== Nuestra Historia ===== */}
      <section className="sec" id="story">
        <div className="wrap story2">
          <div className="story2__media reveal">
            <img
              src={IMAGES.controlTower}
              alt={tr(
                'Centro de coordinación multimodal en torre de control',
                'Multimodal freight coordination control tower'
              )}
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <img
              src={IMAGES.customsWarehouse}
              alt={tr(
                'Almacén fiscal y centro de inspección logística',
                'Bonded warehouse and cargo inspection hub'
              )}
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="story2__since">
              <b>SaaS B2B</b>
              {tr(
                'Diseñado para operaciones de carga, inspección y aduana',
                'Engineered for freight forwarding, inspections, and customs workflows'
              )}
            </div>
            <div className="story2__chip" aria-hidden="true">
              <span className="ico">
                <GitBranch size={18} />
              </span>
              <span>
                <b>In-House</b>
                {tr('Ingeniería propia dedicada', 'Dedicated internal engineering')}
              </span>
            </div>
          </div>

          <div className="reveal d-1">
            <span className="eyebrow">
              <Anchor size={14} aria-hidden="true" />
              {tr('Por qué existe WiseShips', 'Why WiseShips Exists')}
            </span>
            <h2>
              {tr('Un CRM construido para la ', 'A CRM engineered for the ')}
              <span className="serif">{tr('realidad del forwarder', 'freight forwarder reality')}</span>
              <HeadNote text={tr('cero excel', 'zero spreadsheets')} />
            </h2>
            <p className="lead-text">
              {tr(
                'Los ERP genéricos no entienden días libres en puerto, contenedores ISO 6346, House BL, inspecciones en patio ni Carta Porte. Y operar con hojas de Excel y chats desconectados resta visibilidad y margen cada día.',
                'Generic CRMs and ERPs do not understand port free days, ISO 6346 containers, House BLs, yard inspections, or Carta Porte. Running operations on spreadsheets and disconnected chats drains visibility and net margin every day.'
              )}
            </p>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[#5C5C56]">
              {tr(
                'Construimos una plataforma vertical dedicada al 100% a agencias de carga y empresas de inspección: cotizador multimodal con link compartible, seguimiento de contenedores, expediente aislado en AWS S3 y facturación CFDI 4.0 bajo un mismo tablero.',
                'We built a dedicated vertical platform 100% focused on freight forwarders and cargo inspection firms: a multimodal rate quote engine with shareable approval links, container tracking, an isolated AWS S3 vault, and CFDI 4.0 billing in one workspace.'
              )}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() =>
                  onOpenBooking(
                    tr(
                      'Agendar llamada: Diagnóstico para dejar Excel en mi Forwarder',
                      'Book call: Transition away from spreadsheets'
                    )
                  )
                }
              >
                {tr('Agendar Llamada', 'Book a Call')}
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
              <button
                type="button"
                className="btn-x btn-x--ghost"
                onClick={() => onNavigate('signup')}
              >
                {tr('Registrar mi Forwarder', 'Register My Company')}
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>

            <div className="story2__stats">
              <div>
                <span className="ic" aria-hidden="true">
                  <Calendar size={20} />
                </span>
                <b>{tr('4 Modos', '4 Modes')}</b>
                {tr('Mar · Air · Ter · Insp', 'Ocean · Air · Road · Insp')}
              </div>
              <div>
                <span className="ic" aria-hidden="true">
                  <Users size={20} />
                </span>
                <b>CFDI 4.0</b>+ Carta Porte 3.1
              </div>
              <div>
                <span className="ic" aria-hidden="true">
                  <Globe size={20} />
                </span>
                <b>AWS S3</b>
                {tr('Bóveda aislada', 'Isolated vault')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Misión y Visión ===== */}
      <section className="sec pt-0" id="mission">
        <div className="wrap">
          <div className="sec-head sec-head--center reveal">
            <span className="eyebrow">
              <Rocket size={14} aria-hidden="true" />
              {tr('Propósito Operativo', 'Operational Purpose')}
            </span>
            <h2>
              {tr('Misión y ', 'Mission & ')}
              <span className="serif">{tr('visión', 'Vision')}</span>
            </h2>
          </div>

          <div className="mvx">
            <article className="mvx__card reveal">
              <div className="mvx__top">
                <span className="tag-num">01</span>
                <h3 className="mvx__label m-0">{tr('Nuestra Misión', 'Our Mission')}</h3>
              </div>
              <p className="mvx__text">
                {tr('Convertir la operación multimodal en un flujo ', 'Turn multimodal freight into a ')}
                <span className="serif">{tr('claro, rentable y auditable', 'clear, profitable, and auditable')}</span>{' '}
                {tr('para cada equipo forwarder.', 'workflow for every forwarder team.')}
              </p>
              <ul className="mvx__pillars">
                <li>
                  <span className="ico">
                    <Wand2 size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Adopción gradual', 'Guided adoption')}</b>
                    {tr(
                      'Migración ordenada sin proyectos interminables ni frenar cargas.',
                      'Structured rollout without long consulting engagements or halting releases.'
                    )}
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <Tag size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Desarrollo propio', 'In-house software')}</b>
                    {tr(
                      'Mejoras continuas de producto y módulos diseñados a tu medida.',
                      'Continuous product upgrades and custom modules built in-house.'
                    )}
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <TrendingUp size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Rentabilidad visible', 'Real-time profitability')}</b>
                    {tr(
                      'Utilidad real por embarque, proveedor e inspección sin Excel.',
                      'Track true job margin per shipment, carrier, and inspection without spreadsheets.'
                    )}
                  </span>
                </li>
              </ul>
            </article>

            <div className="mvx__media reveal d-1">
              <img
                src={IMAGES.dispatchDesk}
                alt={tr(
                  'Mesa de tráfico forwarder gestionando embarques multimodales y documentos',
                  'Freight forwarder dispatch team managing multimodal shipments and customs files'
                )}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <span className="mvx__est" aria-hidden="true">
                <b>B2B</b>SaaS
              </span>
              <p className="mvx__quote">
                {tr(
                  '“El sistema absorbe el seguimiento repetitivo para que tu mesa de tráfico cierre más carga y evite demoras.”',
                  '“The platform absorbs repetitive manual follow-ups so your dispatch team closes more freight and prevents demurrage.”'
                )}
                <span>{tr('Arquitectura de Producto · WiseShips', 'Product Architecture · WiseShips')}</span>
              </p>
            </div>

            <article className="mvx__card mvx__card--dark reveal d-2">
              <div className="mvx__top">
                <span className="tag-num">02</span>
                <h3 className="mvx__label m-0">{tr('Nuestra Visión', 'Our Vision')}</h3>
              </div>
              <p className="mvx__text">
                {tr('Que tus coordinadores dediquen su jornada a ', 'So your coordinators spend their day on ')}
                <span className="serif">{tr('clientes y estrategia', 'shippers and margin')}</span>
                {tr(', no a perseguir archivos en correos.', ', not chasing PDF attachments across inbox threads.')}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-2.5 text-left">
                <div className="rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-300">{tr('Operación en hojas sueltas', 'Scattered spreadsheet ops')}</span>
                  <strong className="text-xs font-bold text-rose-300">
                    {tr('Múltiples archivos y recaptura', 'Duplicate files & re-keying')}
                  </strong>
                </div>
                <div className="rounded-xl border border-[#D4FF3F]/30 bg-[#D4FF3F]/10 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-xs text-white font-semibold">{tr('Con WiseShips CRM', 'With WiseShips CRM')}</span>
                  <strong className="text-xs font-bold text-[#D4FF3F]">
                    {tr('1 expediente único auditado', '1 audited shipment record')}
                  </strong>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Arquitectura Operativa para Forwarders ===== */}
      <section className="sec sec--surface" id="architecture">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Layers size={14} aria-hidden="true" />
                {tr('Plataforma Especializada', 'Vertical Platform')}
              </span>
              <h2>
                {tr('Cuatro pilares diseñados para ', 'Four core pillars built for ')}
                <span className="serif">{tr('operaciones forwarder', 'freight operations')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Cada módulo resuelve un cuello de botella concreto entre mesa comercial, tráfico, inspecciones, bóveda documental y administración fiscal.',
                'Each module eliminates an operational bottleneck spanning quoting, dispatch, yard inspections, document storage, and billing.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {architecturePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.num}
                  className={`reveal${idx % 2 === 1 ? ' d-1' : ''} rounded-[22px] border border-[#E2E2DC] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between transition hover:border-[#111111]/40`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B7A00]">
                        <Icon size={15} aria-hidden="true" />
                        {pillar.tag}
                      </span>
                      <span className="tag-num">{pillar.num}</span>
                    </div>

                    <h3 className="m-0 mb-2.5 text-[1.28rem] font-extrabold tracking-[-0.02em] text-[#111111]">
                      {pillar.title}
                    </h3>
                    <p className="m-0 mb-4 text-[0.94rem] leading-relaxed text-[#5C5C56]">{pillar.summary}</p>

                    <ul className="space-y-2 mb-5">
                      {pillar.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2.5 text-[0.87rem] text-[#111111] font-medium">
                          <CheckCheck size={16} className="text-[#5B7A00] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#ECECE7] flex items-center justify-between gap-3">
                    <span className="text-[12px] font-semibold text-[#6B6B65]">
                      {tr('Incluido en el CRM', 'Included in WiseShips CRM')}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDetail({
                          tag: pillar.tag,
                          title: pillar.title,
                          meta: tr('Arquitectura WiseShips Forwarder CRM', 'WiseShips Forwarder CRM Architecture'),
                          summary: pillar.summary,
                          bullets: pillar.specs,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#111111] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                    >
                      {tr('Ver alcance operativo', 'Inspect module scope')}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Trayectoria y Módulos ===== */}
      <section className="sec" id="journey">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <GitBranch size={14} aria-hidden="true" />
                {tr('Arquitectura del Producto', 'Product Architecture')}
              </span>
              <h2>
                {tr('Cinco bloques integrados sobre ', 'Five integrated modules on ')}
                <span className="serif">{tr('flujos reales', 'real workflows')}</span>
                <HeadNote text={tr('un expediente', 'single file')} />
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Cada módulo resuelve una etapa operativa exigida por despachos marítimos, aéreos, terrestres y de inspección.',
                'Each block powers a core lifecycle stage across ocean, air, ground dispatch, and field inspections.'
              )}
            </p>
          </div>

          <ol className="growth reveal">
            {timeline.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.year}>
                  <div className="growth__card">
                    <span className="ico">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <b>{item.stat}</b>
                    <p>{item.desc}</p>
                  </div>
                  <div className="growth__bar">
                    <span>{item.year}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ===== Principios Operativos ===== */}
      <section className="sec sec--surface" id="values">
        <div className="wrap">
          <div className="sec-head sec-head--center reveal">
            <span className="eyebrow">
              <ShieldCheck size={14} aria-hidden="true" />
              {tr('Criterios de Diseño', 'Engineering Principles')}
            </span>
            <h2>
              {tr('Principios que ', 'Principles that ')}
              <span className="serif">{tr('nos definen', 'define our build')}</span>
            </h2>
            <HeadNote text={tr('sin rodeos', 'no fluff')} />
          </div>

          <div className="values">
            {values.map((val, idx) => {
              const Icon = val.icon;
              const delayClass = idx % 3 === 1 ? ' d-1' : idx % 3 === 2 ? ' d-2' : '';
              return (
                <article className={`value reveal${delayClass}`} key={val.num} data-num={val.num}>
                  <div className="value__top">
                    <span className="ico">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="tag-num">{val.num}</span>
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Especificaciones Técnicas de Plataforma ===== */}
      <section className="sec--tight" aria-label={tr('Especificaciones técnicas de WiseShips', 'WiseShips technical specifications')}>
        <div className="wrap">
          <div className="stats-band">
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={4} />
              </span>
              {tr('Modos Logísticos Integrados', 'Integrated Freight Modes')}
            </div>
            <div className="stat">
              <span className="stat__num">CFDI 4.0</span>
              {tr('+ Carta Porte 3.1 vía FacturAPI', '+ Carta Porte 3.1 via FacturAPI')}
            </div>
            <div className="stat">
              <span className="stat__num">&lt; 3 MB</span>
              {tr('Compresión PDF 300 DPI VUCEM', '300 DPI PDF Compression for VUCEM')}
            </div>
            <div className="stat">
              <span className="stat__num">AWS S3</span>
              {tr('Cifrado TLS 1.3 y AES-256', 'TLS 1.3 & AES-256 Encryption')}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Garantías Técnicas y Cobertura Corredores ===== */}
      <section className="sec" id="standards">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <ShieldCheck size={14} aria-hidden="true" />
                {tr('Respaldo Tecnológico', 'Technical Commitment')}
              </span>
              <h2>
                {tr('Compromiso técnico con tu ', 'Engineering commitment to your ')}
                <span className="serif">{tr('operación diaria', 'daily operations')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Sin adornos comerciales: ingeniería propia, migración ordenada desde Excel y resguardo confidencial de tus tarifas y expedientes.',
                'No sales fluff: dedicated engineering, clean spreadsheet migration, and strict tenant confidentiality.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {operationalStandards.map((std, idx) => {
              const Icon = std.icon;
              return (
                <article
                  key={std.kicker}
                  className={`reveal${idx ? ` d-${idx}` : ''} rounded-[22px] border border-[#E2E2DC] bg-[#FAF9F6] p-6 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-[#D4FF3F]">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C5C56]">
                        {std.kicker}
                      </span>
                    </div>
                    <h3 className="m-0 mb-2 text-[1.15rem] font-extrabold tracking-[-0.02em] text-[#111111]">
                      {std.title}
                    </h3>
                    <p className="m-0 mb-5 text-[0.9rem] leading-relaxed text-[#5C5C56]">{std.desc}</p>
                  </div>

                  <ul className="pt-4 border-t border-[#E5E5E0] space-y-1.5">
                    {std.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-[0.82rem] font-bold text-[#111111]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#6A8F00] shrink-0" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-6 rounded-[20px] bg-[#111111] text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 reveal">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4FF3F] mb-1">
                {tr('Corredores y Aduanas Compatibles', 'Supported Freight Corridors & Customs Hubs')}
              </span>
              <p className="m-0 text-[0.92rem] text-slate-300">
                {tr(
                  'Configurado para flujos de importación y exportación marítima, aérea, fronteriza e inspección.',
                  'Configured for ocean, air, cross-border trucking, and customs cargo inspection workflows.'
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end">
              {LOGISTICS_CORRIDORS.map((hub) => (
                <span
                  key={hub}
                  className="px-3 py-1 rounded-full border border-white/15 bg-white/[0.06] text-[11.5px] font-semibold text-slate-100 whitespace-nowrap"
                >
                  {hub}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        pt0
        word="WISESHIPS"
        kicker={tr(
          'Control total para tu forwarder o empresa de inspecciones',
          'Full operational control for freight forwarders & inspectors'
        )}
        heading={tr(
          'Agenda una sesión de 45 minutos y deja atrás el Excel',
          'Schedule a 45-minute demo and replace scattered spreadsheets'
        )}
        description={tr(
          'Te mostramos en vivo cómo operar cotizaciones, embarques, contenedores, bóveda S3 y CFDI 4.0 con tus flujos reales.',
          'See live how to run quotes, shipments, containers, AWS S3 files, and billing around your actual workflows.'
        )}
        primaryLabel={tr('Agendar Llamada', 'Book a Call')}
        onPrimaryClick={() =>
          onOpenBooking(tr('Agendar llamada estratégica: WiseShips CRM', 'Strategy call: WiseShips CRM'))
        }
        secondaryMode="booking"
        secondaryLabel={tr('Registrar mi Empresa', 'Register My Company')}
        onSecondaryClick={() => onNavigate('signup')}
        perks={[
          tr('Desarrolladores propios', 'In-house engineering team'),
          tr('Soporte bilingüe CDMX', 'Bilingual CDMX support'),
          tr('Módulos a la medida', 'Custom workflow modules'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Arquitectura Forwarder · WiseShips', 'Forwarder Architecture · WiseShips'),
          status: tr('Lun–Vie 9:00 AM – 3:00 PM CDMX', 'Mon–Fri 9:00 AM – 3:00 PM CDMX'),
          msg1: tr(
            '¿Qué parte de tus embarques o inspecciones sigue dependiendo de hojas de cálculo?',
            'Which part of your shipments or inspections still depends on spreadsheets?'
          ),
          msgMe: tr(
            'Cotizaciones FCL/Aéreas, control de demoras y el timbrado Carta Porte.',
            'FCL/Air quotes, demurrage tracking, and Carta Porte invoicing.'
          ),
          msg2: tr(
            'En 45 minutos revisamos tu flujo actual y cómo migrarlo paso a paso sin frenar tráfico.',
            'In 45 minutes we map your live workflow and walk through a phased rollout without halting cargo.'
          ),
        }}
        badgeText={tr('AGENDAR LLAMADA • DEJAR EXCEL • ', 'BOOK A CALL • DROP EXCEL • ')}
      />

      <BigMarqueeBanner
        onClick={() =>
          onOpenBooking(tr('Agendar llamada operativa de 45 minutos', '45-minute technical call'))
        }
      />
    </>
  );
}
