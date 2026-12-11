import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  CheckCircle2,
  Code2,
  FileText,
  GitBranch,
  Layers,
  Sparkles,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { IMAGES, WHATSAPP_SUPPORT_URL, type RouteId } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';
import type { ArticleOrDetail } from './Modals';

interface FaqBlogCtaFooterProps {
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

export function FaqBlogCtaFooter({ onOpenDetail, onNavigate }: FaqBlogCtaFooterProps) {
  const { tr } = useLanguage();

  const DEDICATED_VERTICALS: ArticleOrDetail[] = [
    {
      tag: tr('Carga Marítima FCL / LCL', 'Ocean Freight FCL / LCL'),
      meta: tr('Torre Portuaria · Master BL & Inspecciones Previas', 'Port Tower · Master BL & Pre-Clearance Inspections'),
      title: tr('Control de Contenedores, Zarpes e Inspecciones', 'Container Control, Sailings & Field Inspections'),
      image: IMAGES.portTerminal,
      summary: tr(
        'Centraliza reservas marítimas con navieras globales, inspecciones previas en origen/puerto y días libres de contenedor en Manzanillo, Veracruz o Lázaro Cárdenas sin hojas de Excel.',
        'Centralize ocean bookings with global carriers, port/origin inspections, and container free-time days across Manzanillo, Veracruz, or Lázaro Cárdenas without spreadsheets.'
      ),
      bullets: [
        tr('Prorrateo automático de conceptos operativos entre Master BL, House BLs e inspecciones', 'Automatic cost prorating across Master BL, House BLs, and field inspections'),
        tr('Alertas tempranas de días libres y reportes fotográficos de carga/descarga', 'Early free-day expiration alerts and loading/unloading photo reports'),
        tr('Enlaces públicos de tracking marítimo visibles desde cualquier navegador sin contraseña', 'Zero-login public ocean tracking links accessible from any browser'),
      ],
    },
    {
      tag: tr('Carga Aérea y Terrestre', 'Air & Road Freight'),
      meta: tr('Despacho Prioritario · Guías AWB & Cross-Border', 'Priority Dispatch · AWB Air Waybills & Cross-Border'),
      title: tr('Cotizador Dinámico AWB y Autotransporte', 'Dynamic AWB & Trucking Quoting Engine'),
      image: IMAGES.airFreight,
      summary: tr(
        'Cotiza fletes aéreos urgentes (DHL Express, aerolíneas de carga) y cruces terrestres con cálculo automático de peso cobrable, recargos fuel/security, divisa bloqueada y conversión a embarque en 1 clic.',
        'Quote urgent air shipments and cross-border trucking with automated IATA chargeable weight, fuel/security surcharges, locked currency, and 1-click file conversion.'
      ),
      bullets: [
        tr('Comparativo inmediato entre tarifas de compra de carriers y tarifa comercial', 'Side-by-side comparison of carrier buy rates versus client sell rate cards'),
        tr('Confirmación automatizada de citas en andén y registro de prueba de entrega (POD)', 'Automated dock appointment confirmations and POD archiving'),
        tr('Generación directa del Complemento Carta Porte vinculado a operador y unidad', 'Direct Carta Porte billing generation linked to driver and truck plates'),
      ],
    },
    {
      tag: tr('Aduanas, Inspecciones y S3', 'Customs, Inspections & S3'),
      meta: tr('Cumplimiento SAT · FacturAPI 4.0 y Compresión PDF', 'Tax Compliance · FacturAPI 4.0 & PDF Compression'),
      title: tr('Expediente Aduanal, Inspecciones y Bóveda S3', 'Customs File, Field Inspections & S3 Vault'),
      image: IMAGES.customsWarehouse,
      summary: tr(
        'Organiza pedimentos, actas de inspección, packing lists y facturas en una bóveda AWS S3 compartida por empresa, con compresión automática optimizada para portales aduanales y timbrado CFDI 4.0.',
        'Organize customs entries, inspection certificates, packing lists, and invoices inside a company-isolated AWS S3 vault with automated VUCEM PDF compression and CFDI 4.0 billing.'
      ),
      bullets: [
        tr('Compresor PDF automático ajustado a límites de VUCEM y ventanillas portuarias', 'Automated PDF compression tuned for VUCEM and port portal size limits'),
        tr('Timbrado oficial CFDI 4.0 y Carta Porte alimentado sin recaptura desde el embarque', 'Official CFDI 4.0 and Carta Porte stamping fed straight from shipment data'),
        tr('Módulos a la medida desarrollados por nuestro equipo interno con entregas continuas', 'Custom workflows built by our internal engineering team with weekly releases'),
      ],
    },
  ];

  const FAQS = [
    {
      num: '01',
      q: tr(
        '¿WiseShips soporta embarques marítimos, aéreos, terrestres e intermodales?',
        'Does WiseShips support ocean, air, trucking, and intermodal shipments?'
      ),
      a: tr(
        'Sí. Todos los modos —marítimo FCL/LCL, aéreo, autotransporte nacional o cruce fronterizo y paquetería— conviven en un mismo tablero operativo.',
        'Yes. Every freight mode — Ocean FCL/LCL, Air, Domestic or Cross-Border Trucking, and Parcel — lives inside one unified operating workspace.'
      ),
    },
    {
      num: '02',
      q: tr(
        '¿Cómo funciona el timbrado de CFDI 4.0 y Complemento Carta Porte?',
        'How do CFDI 4.0 and Complemento Carta Porte invoicing work?'
      ),
      a: tr(
        'WiseShips se conecta nativamente con FacturAPI 4.0 usando plantillas fiscales alimentadas directamente desde los datos del embarque, RFCs y mercancías.',
        'WiseShips integrates natively with FacturAPI 4.0 using billing templates populated straight from shipment data, tax IDs, and cargo details.'
      ),
    },
    {
      num: '03',
      q: tr(
        '¿Mis clientes necesitan cuenta o contraseña para ver cotizaciones y tracking?',
        'Do my clients need logins or passwords to view freight quotes and tracking?'
      ),
      a: tr(
        'No. Los enlaces de cotizaciones dinámicas, CFDIs y rastreo geoespacial son compartibles y responsivos desde cualquier navegador móvil o escritorio.',
        'No. Dynamic freight quote links, invoices, and live geospatial tracking maps are securely shareable on any mobile or desktop browser.'
      ),
    },
    {
      num: '04',
      q: tr(
        '¿Podemos mantener nuestros carriers actuales y sistema contable?',
        'Can we keep our existing carriers and accounting ERP?'
      ),
      a: tr(
        'Sí. Gestiona carriers como Maersk Line, DHL Express y FedEx/Estafeta junto con cuentas bancarias, bóvedas AWS S3 y conectividad hacia tu ERP.',
        'Yes. Manage carriers such as Maersk Line, DHL Express, and FedEx/Estafeta alongside bank accounts, AWS S3 vaults, and REST APIs for your ERP.'
      ),
    },
    {
      num: '05',
      q: tr(
        '¿Tienen desarrolladores propios y crean módulos a la medida para nuestra empresa?',
        'Do you have in-house developers who can build custom modules for our agency?'
      ),
      a: tr(
        'Sí. Contamos con equipo interno de ingeniería para lanzar mejoras continuas y desarrollar módulos específicos a la medida de tu forwarder o empresa de inspecciones.',
        'Yes. Our internal engineering team releases weekly improvements and builds custom modules tailored to your freight forwarder or inspection agency.'
      ),
    },
    {
      num: '06',
      q: tr(
        'Ya uso Zoho, Kommo, Pipedrive o GoHighLevel, ¿en qué cambia WiseShips?',
        'We already use Zoho, Kommo, Pipedrive, or GoHighLevel — how is WiseShips different?'
      ),
      a: tr(
        'Zoho, Kommo, Pipedrive y GoHighLevel son CRMs horizontales excelentes para embudos comerciales genéricos o chats B2C, pero no incluyen tablero Master/House BL, contenedores ISO 6346, alertas de días libres, compresión PDF VUCEM ni Carta Porte 4.0. WiseShips sí está construido para operar un Freight Forwarder e inspecciones de punta a punta sin depender de hojas de Excel aparte.',
        'Zoho, Kommo, Pipedrive, and GoHighLevel are great horizontal CRMs for general sales funnels or B2C chats, yet lack Master/House BL boards, ISO 6346 tracking, free-time alerts, VUCEM PDF compression, and Carta Porte billing. WiseShips is purpose-built to run forwarders and inspections end-to-end without spreadsheets.'
      ),
    },
  ];

  const BLOG_POSTS: ArticleOrDetail[] = [
    {
      tag: tr('Operación', 'Operations'),
      meta: tr('Guía Técnica · 6 min lectura', 'Technical Guide · 6 min read'),
      title: tr('Flujos logísticos clave que todo Freight Forwarder debe digitalizar', 'Core Freight Workflows Every Forwarder Should Digitize'),
      image: IMAGES.intermodalHub,
      summary: tr(
        'Desde el cotizador multimodal conectado a tus tarifarios hasta el timbrado de Carta Porte y la compresión de PDFs en AWS S3, centralizar el expediente elimina pasos repetitivos entre tráfico y finanzas.',
        'From carrier-connected multimodal quoting to Carta Porte stamping and AWS S3 PDF archiving, centralizing the file removes repetitive handoffs between traffic and finance.'
      ),
      bullets: [
        tr('Conversión directa de cotización aprobada a expediente operativo con tarifas de carriers', 'One-click conversion from approved freight quote to active shipment dossier'),
        tr('Enlaces de rastreo geoespacial que permiten al importador consultar estatus sin llamadas', 'Geospatial tracking links letting shippers monitor cargo without calling ops'),
        tr('Facturación CFDI 4.0 ligada al embarque, conciliación bancaria y seguimiento de cartera', 'Shipment-linked CFDI 4.0 invoicing, bank sync, and collections tracking'),
      ],
    },
    {
      tag: tr('Plataforma CRM', 'CRM Architecture'),
      meta: tr('Arquitectura · 5 min lectura', 'Architecture · 5 min read'),
      title: tr('CRM Vertical Logístico vs Hojas de Cálculo: impacto en control operativo', 'Vertical Logistics CRM vs Spreadsheets: Operational Impact'),
      image: IMAGES.airFreight,
      summary: tr(
        'Las hojas de cálculo obligan a recapturar BLs, pedimentos y facturas entre portales desconectados. Un CRM vertical multimodal conecta despacho, aduanas y finanzas en un flujo único.',
        'Spreadsheets force staff to re-type BLs, customs entries, and invoices across disconnected portals. A vertical multimodal CRM connects dispatch, customs, and finance in one flow.'
      ),
      bullets: [
        tr('Historial por expediente y contenedor ISO 6346 en lugar de archivos CSV sueltos', 'Auditable history per shipment file and ISO 6346 container instead of stray CSVs'),
        tr('Compresión automática de PDFs optimizada para portales aduanales y VUCEM', 'Automatic PDF compression tuned for customs portals and VUCEM limits'),
        tr('Control de rentabilidad por embarque organizado por divisa (USD, MXN y EUR)', 'Per-shipment profitability tracking organized across USD, MXN, and EUR'),
      ],
    },
    {
      tag: tr('Finanzas y SAT', 'Finance & Compliance'),
      meta: tr('Cumplimiento · 7 min lectura', 'Compliance · 7 min read'),
      title: tr('Cómo evitar retrabajos en CFDI 4.0 y Complemento Carta Porte 3.1', 'Eliminating Rework on CFDI 4.0 & Complemento Carta Porte 3.1'),
      image: IMAGES.customsWarehouse,
      summary: tr(
        'Conectar cada hito operativo directo a plantillas de FacturAPI 4.0 evita recapturas manuales, reduce errores en claves SAT y mejora la visibilidad sobre cuentas por cobrar.',
        'Wiring each operational milestone straight into FacturAPI 4.0 templates stops double entry, avoids SAT tax-code rejections, and clarifies accounts receivable.'
      ),
      bullets: [
        tr('Validación previa de RFCs, claves de producto SAT y datos de operador/unidad', 'Pre-validation of tax IDs, SAT product keys, and driver/vehicle fields'),
        tr('Seguimiento estructurado de cuentas por cobrar multimoneda por cliente', 'Structured multi-currency accounts receivable per importer'),
        tr('Expediente fiscal completo resguardado en bóveda AWS S3 junto al BL y pedimento', 'Complete tax dossier stored in AWS S3 alongside the BL and customs entry'),
      ],
    },
  ];

  return (
    <>
      {/* ===== Apartado de Tools Logísticas Dedicadas ===== */}
      <section className="sec sec--surface" id="tools">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Wrench size={14} aria-hidden="true" />
                {tr('WiseShips Tools · Utilerías para Forwarders', 'WiseShips Tools · Forwarder Utilities')}
              </span>
              <h2>
                {tr('Herramientas logísticas', 'Logistics utilities')}{' '}
                <span className="serif grad-text">{tr('listas para tu operación', 'ready for daily ops')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Usa nuestras utilerías dedicadas para mesas de tráfico, aduanas y cubicación de carga, o actívalas directo dentro de tu CRM sin hojas de cálculo.',
                'Use our standalone utilities for traffic desks, customs teams, and container load planning — or run them directly inside your CRM.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {[
              {
                route: 'tools-glossary' as RouteId,
                url: '/tools/glossary',
                badge: tr('GLOSARIO ADUANAL', 'CUSTOMS GLOSSARY'),
                title: tr('Glosario Logístico Forwarder', 'Freight Forwarder Glossary'),
                desc: tr(
                  'Consulta términos de MBL/HBL, Incoterms 2020, Carta Porte 3.1, VUCEM, demoras e inspecciones con ejemplos reales.',
                  'Search MBL/HBL terms, Incoterms 2020, Carta Porte 3.1, VUCEM, demurrage, and inspection concepts with practical notes.'
                ),
                cta: tr('Abrir Glosario', 'Open Glossary'),
                icon: BookOpen,
                dark: false,
              },
              {
                route: 'tools-cbm-calculator' as RouteId,
                url: '/tools/cbm-calculator',
                badge: tr('CUBICACIÓN EN VIVO', 'LIVE LOAD PLANNER'),
                title: tr('Calculadora CBM y Contenedores', 'CBM & Container Calculator'),
                desc: tr(
                  'Calcula metros cúbicos, peso cobrable W/M y ocupación exacta en contenedores 20’, 40’ Dry y 40’ High Cube.',
                  'Compute cubic meters, chargeable W/M weight, and exact load fit across 20’, 40’ Dry, and 40’ High Cube containers.'
                ),
                cta: tr('Abrir Calculadora CBM', 'Open CBM Calculator'),
                icon: Box,
                dark: true,
              },
              {
                route: 'tools-pdf-compressor' as RouteId,
                url: '/tools/pdf-compressor',
                badge: tr('300 DPI · EN VIVO', '300 DPI · IN-BROWSER'),
                title: tr('Compresor PDF VUCEM (300 DPI)', 'VUCEM PDF Compressor (300 DPI)'),
                desc: tr(
                  'Comprime pedimentos, BLs y actas fotográficas directo en tu navegador a 300 DPI en escala de grises y descarga tu PDF al instante.',
                  'Compress customs entries, BLs, and inspection files right in your browser at 300 DPI grayscale and download instantly.'
                ),
                cta: tr('Abrir Compresor PDF', 'Open PDF Compressor'),
                icon: FileText,
                dark: false,
              },
            ].map((tool) => {
              const Icon = tool.icon;
              return (
                <article
                  key={tool.route}
                  className={`min-w-0 reveal rounded-3xl border p-6 md:p-7 flex flex-col justify-between transition hover:-translate-y-1 ${
                    tool.dark
                      ? 'border-[#111111] bg-[#111111] text-white shadow-[0_24px_56px_-28px_rgba(17,17,17,0.45)]'
                      : 'border-[#E5E5E0] bg-white text-[#111111] shadow-[0_12px_36px_-24px_rgba(17,17,17,0.14)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                          tool.dark ? 'bg-[#D4FF3F] text-[#111111]' : 'bg-[#111111] text-[#D4FF3F]'
                        }`}
                      >
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[10.5px] font-extrabold tracking-wider ${
                          tool.dark
                            ? 'bg-white/10 text-[#D4FF3F]'
                            : 'border border-[#E5E5E0] bg-[#FAF9F6] text-[#5C5C56]'
                        }`}
                      >
                        {tool.badge}
                      </span>
                    </div>

                    <h3 className={`m-0 text-xl font-bold ${tool.dark ? 'text-white' : 'text-[#111111]'}`}>
                      {tool.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        tool.dark ? 'text-white/75' : 'text-[#55554F]'
                      }`}
                    >
                      {tool.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-current/10 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono ${tool.dark ? 'text-white/55' : 'text-[#7A7A73]'}`}
                    >
                      wiseships.com{tool.url}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(tool.route)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition cursor-pointer border-0 ${
                        tool.dark
                          ? 'bg-[#D4FF3F] text-[#111111] hover:brightness-95'
                          : 'bg-[#111111] text-[#D4FF3F] hover:brightness-110'
                      }`}
                    >
                      {tool.cta}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Secciones Dedicadas CRM Forwarder ===== */}
      <section className="sec" id="crm-forwarder">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('CRM Forwarder e Inspecciones', 'Forwarder & Inspection CRM')}</span>
              <h2>
                {tr('Infraestructura diseñada para', 'Infrastructure engineered for')}{' '}
                <span className="serif grad-text">{tr('cada modalidad logística', 'every freight mode')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Operaciones marítimas, aéreas, terrestres, empresas de inspecciones, despacho aduanal y control financiero en un mismo expediente digital para dejar atrás el Excel.',
                'Ocean, air, trucking, cargo inspection teams, customs brokerage, and financial control unified in one digital file to leave Excel behind.'
              )}
            </p>
          </div>

          <div className="bgrid bgrid--3">
            {DEDICATED_VERTICALS.map((card, idx) => (
              <article
                key={card.title}
                className={`bpost min-w-0 reveal is-visible${idx === 1 ? ' d-1' : idx === 2 ? ' d-2' : ''}`}
              >
                <button
                  type="button"
                  aria-hidden="true"
                  tabIndex={-1}
                  className="bpost__img block w-full border-0 p-0 cursor-pointer"
                  onClick={() => onOpenDetail(card)}
                >
                  <img src={card.image} alt={card.title} referrerPolicy="no-referrer" loading="lazy" />
                </button>
                <div className="bpost__meta">
                  <span className="bpost__cat">{card.tag}</span>
                  <span>{card.meta}</span>
                </div>
                <h3>
                  <a
                    href="#crm-forwarder"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenDetail(card);
                    }}
                  >
                    {card.title}
                  </a>
                </h3>
                <p>{card.summary}</p>
                <button
                  type="button"
                  className="bpost__more border-0 bg-transparent p-0 cursor-pointer"
                  onClick={() => onOpenDetail(card)}
                >
                  {tr('Explorar especificaciones', 'View specifications')}
                  <span className="ic" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </button>
              </article>
            ))}
          </div>

          {/* Arquitectura operativa dedicada al Freight Forwarder */}
          <div className="mt-8 rounded-3xl border border-[#E5E5E0] bg-white p-6 md:p-8 shadow-[0_12px_36px_-22px_rgba(17,17,17,0.14)] reveal">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#ECECE7]">
              <div>
                <span className="eyebrow">{tr('Especialización Logística Total', 'Deep Vertical Specialization')}</span>
                <h3 className="m-0 text-xl md:text-2xl font-bold tracking-tight text-[#111111]">
                  {tr('Lo que todo Freight Forwarder necesita para dejar Excel atrás', 'Everything a Freight Forwarder needs to replace Excel')}
                </h3>
              </div>
              <button
                type="button"
                className="btn-x btn-x--accent shrink-0"
                onClick={() => onNavigate('signup')}
              >
                {tr('Acceso Inmediato al Panel', 'Launch Workspace')}
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  num: tr('01 · TORRE PORTUARIA', '01 · PORT CONTROL TOWER'),
                  title: tr('Master BL, House BL y Demoras', 'Master BL, House BL & Demurrage'),
                  desc: tr(
                    'Controla reservas, fechas de arribo, días libres de contenedor y alertas críticas en Manzanillo, Veracruz y Lázaro Cárdenas.',
                    'Manage bookings, ETAs, container free-time days, and critical port alerts across key gateways.'
                  ),
                },
                {
                  num: tr('02 · COMERCIAL Y TARIFAS', '02 · SALES & RATE CARDS'),
                  title: tr('Cotizador Multi-Carrier', 'Multi-Carrier Quoting'),
                  desc: tr(
                    'Compara compra de navieras y aerolíneas contra venta en USD, MXN o EUR y envía propuestas con link compartible en segundos.',
                    'Compare carrier buy rates against sell rates in USD, MXN, or EUR and send shareable quote links in seconds.'
                  ),
                },
                {
                  num: tr('03 · EXPERIENCIA CLIENTE', '03 · CLIENT PORTAL'),
                  title: tr('Tracking en Vivo sin Contraseña', 'Zero-Login Live Tracking'),
                  desc: tr(
                    'Elimina los correos y llamadas de “¿dónde viene mi carga?” entregando un mapa geoespacial vivo con la marca de tu empresa.',
                    'Eliminate “where is my freight?” emails by sharing a live white-label geospatial map link.'
                  ),
                },
                {
                  num: tr('04 · CUMPLIMIENTO Y P&L', '04 · COMPLIANCE & P&L'),
                  title: tr('Bóveda S3, VUCEM y CFDI 4.0', 'S3 Vault, VUCEM & CFDI 4.0'),
                  desc: tr(
                    'Comprime pedimentos automáticamente, timbra Carta Porte desde el expediente y conoce tu rentabilidad real por embarque.',
                    'Compress customs PDFs automatically, stamp invoices from shipment records, and monitor per-file profitability.'
                  ),
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-[#ECECE7] bg-[#FAF9F6] p-4 flex flex-col justify-between"
                >
                  <div>
                    <span className="block text-[10px] font-extrabold tracking-wider text-[#6B6B65] mb-1.5">
                      {item.num}
                    </span>
                    <strong className="block text-sm font-bold text-[#111111] mb-1.5">{item.title}</strong>
                    <p className="m-0 text-xs leading-relaxed text-[#5C5C56]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Módulos y Automatizaciones a la Medida ===== */}
      <section className="sec sec--surface" id="custom-modules">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Ingeniería Propia · Desarrollo a la Medida', 'In-House Engineering · Custom Builds')}</span>
              <h2>
                {tr('¿Requieres un módulo o', 'Need a custom workflow or')}{' '}
                <span className="serif grad-text">{tr('automatización? ¡La hacemos!', 'automation? We build it!')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Si tu forwarder o empresa de inspecciones necesita un flujo especial, reporte aduanal o conexión externa, nuestro equipo propio de desarrolladores lo construye dentro de tu CRM con entregas semanales.',
                'If your forwarding or inspection agency needs a dedicated workflow, customs report, or ERP connector, our internal engineering team builds it directly into your CRM with weekly deployments.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_0.92fr] gap-5 items-stretch">
            {/* Ejemplos de módulos y automatizaciones a la medida */}
            <div className="min-w-0 reveal rounded-[20px] border border-[rgba(17,17,17,0.12)] bg-[#FAF9F6] p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[rgba(17,17,17,0.08)]">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                    <Layers size={15} aria-hidden="true" />
                    {tr('Ejemplos de módulos y automatizaciones configurables', 'Examples of configurable custom modules & automations')}
                  </span>
                  <span className="rounded-full border border-[rgba(17,17,17,0.12)] bg-white px-3 py-1 text-[11px] font-bold text-[#55554F]">
                    {tr('Ingeniería dedicada in-house', 'Dedicated in-house team')}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    {
                      tag: tr('AUTOMATIZACIÓN PORTUARIA', 'PORT AUTOMATION'),
                      title: tr('Alertas de Días Libres y Previos', 'Free-Day & Pre-Clearance Alerts'),
                      desc: tr(
                        'Dispara avisos automáticos por WhatsApp y correo antes de vencer demoras en Manzanillo, Veracruz o Lázaro Cárdenas.',
                        'Trigger automated WhatsApp and email alerts before container demurrage deadlines.'
                      ),
                    },
                    {
                      tag: tr('MÓDULO DE INSPECCIONES', 'INSPECTION MODULE'),
                      title: tr('App Checklist y Actas con Fotos', 'Field Checklist & Photo Reports'),
                      desc: tr(
                        'Tus inspectores suben evidencias desde bodega o puerto y el CRM genera el reporte PDF con folio y sello para tu cliente.',
                        'Field inspectors upload warehouse or yard photos and the CRM compiles branded stamped PDF certificates.'
                      ),
                    },
                    {
                      tag: tr('INTEGRACIÓN CONTABLE / ERP', 'ERP & ACCOUNTING SYNC'),
                      title: tr('Conexión Directa con tu ERP y Bancos', 'Direct ERP & Bank Synchronization'),
                      desc: tr(
                        'Sincroniza pólizas, cuentas por pagar/cobrar y timbrado CFDI 4.0 hacia CONTPAQi, SAP, NetSuite u Odoo sin recaptura.',
                        'Sync journal entries, AP/AR ledgers, and tax billing straight into SAP, NetSuite, CONTPAQi, or Odoo.'
                      ),
                    },
                    {
                      tag: tr('COMISIONES Y TARIFARIOS', 'COMMISSIONS & RATES'),
                      title: tr('Reglas de Márgenes y Reparto BL', 'Margin Rules & BL Cost Splitting'),
                      desc: tr(
                        'Calcula comisiones por ejecutivo, prorrateo automático entre Master/House BL y tarifas preferenciales por importador.',
                        'Compute rep commissions, automatic Master/House BL cost prorating, and tier rates per importer.'
                      ),
                    },
                  ].map((mod) => (
                    <button
                      key={mod.title}
                      type="button"
                      onClick={() => onNavigate('book-call')}
                      className="group rounded-2xl border border-[rgba(17,17,17,0.1)] bg-white p-4 text-left transition hover:border-[#111111] hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between shadow-[0_2px_10px_-6px_rgba(17,17,17,0.08)]"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-[#6A8F00] mb-1.5">
                          <Zap size={11} aria-hidden="true" />
                          {mod.tag}
                        </span>
                        <strong className="block text-[15px] font-bold text-[#111111] leading-snug mb-1.5">
                          {mod.title}
                        </strong>
                        <p className="m-0 text-xs leading-relaxed text-[#55554F]">{mod.desc}</p>
                      </div>
                      <span className="mt-3 pt-2.5 border-t border-[rgba(17,17,17,0.06)] inline-flex items-center gap-1 text-[11.5px] font-bold text-[#111111]">
                        {tr('Solicitar módulo similar', 'Request similar module')}
                        <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(17,17,17,0.08)] flex flex-wrap items-center justify-between gap-2 text-xs text-[#55554F]">
                <span>{tr('¿Tu operación tiene una regla distinta o un archivo complejo en Excel?', 'Does your agency rely on complex spreadsheets or unique billing rules?')}</span>
                <strong className="text-[#111111]">{tr('Lo diseñamos directo con tu equipo operativo.', 'We architect it straight with your ops team.')}</strong>
              </div>
            </div>

            {/* Tarjeta oscura de ingeniería dedicada */}
            <div className="min-w-0 reveal d-1 rounded-[20px] bg-[#111111] text-white p-6 md:p-8 flex flex-col justify-between shadow-[0_24px_60px_-28px_rgba(17,17,17,0.45)]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4FF3F]/40 bg-[#D4FF3F]/15 px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#D4FF3F]">
                  <Code2 size={13} aria-hidden="true" />
                  {tr('DESARROLLADORES PROPIOS IN-HOUSE', 'DEDICATED IN-HOUSE ENGINEERS')}
                </span>

                <h3 className="mt-5 mb-2.5 text-2xl md:text-[1.75rem] font-bold leading-tight text-white">
                  {tr('Cuéntanos qué automatización necesitas y la construimos para ti.', 'Tell us what automation you need — we engineer it for you.')}
                </h3>
                <p className="text-sm leading-relaxed text-white/75 mb-6">
                  {tr(
                    'Olvídate de esperar meses por un proveedor externo. Contáctanos o agenda una reunión técnica para revisar tu flujo y sumarlo al plan semanal de entregas.',
                    'Stop waiting quarters for external vendors. Book a technical call to scope your workflow and slot it into our weekly release sprint.'
                  )}
                </p>

                <ol className="m-0 p-0 list-none grid gap-3 mb-7">
                  {[
                    {
                      step: '01',
                      title: tr('Sesión Técnica de 45 min', '45-Min Technical Discovery'),
                      sub: tr('Revisamos tu proceso manual en Excel, aduanas o facturación.', 'We audit your Excel workflows, customs steps, or billing bottlenecks.'),
                    },
                    {
                      step: '02',
                      title: tr('Diseño del Módulo y Reglas', 'Module & Rule Architecture'),
                      sub: tr('Definimos pantallas, alertas, permisos por rol e integraciones API.', 'Define views, alerts, RBAC permissions, and API webhooks.'),
                    },
                    {
                      step: '03',
                      title: tr('Despliegue Progresivo', 'Zero-Downtime Rollout'),
                      sub: tr('Liberamos el módulo directo en tu espacio sin detener tu operación.', 'Deploy straight into your live workspace without halting active cargo.'),
                    },
                  ].map((item) => (
                    <li
                      key={item.step}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#D4FF3F] text-xs font-extrabold text-[#111111] tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <strong className="block text-sm font-bold text-white leading-tight">{item.title}</strong>
                        <span className="block text-xs text-white/70 mt-0.5">{item.sub}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('book-call')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#D4FF3F] px-5 py-3 text-sm font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer whitespace-nowrap"
                >
                  {tr('Agendar Diagnóstico', 'Book Engineering Call')}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <a
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition whitespace-nowrap"
                >
                  {tr('WhatsApp Directo', 'Direct WhatsApp')}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Sobre WiseShips · Historia y Origen Forwarder ===== */}
      <section className="sec" id="about">
        <div className="wrap story2">
          <div className="story2__media reveal">
            <img
              src={IMAGES.controlTower}
              alt={tr('Equipo de coordinación multimodal en torre de control logística', 'Multimodal dispatch coordination in logistics control tower')}
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <img
              src={IMAGES.customsWarehouse}
              alt={tr('Centro de inspecciones y almacén fiscal para freight forwarders', 'Inspection hub and bonded warehouse for freight forwarders')}
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="story2__since">
              <b>SaaS B2B</b>{tr('Plataforma vertical para Freight Forwarders, Aduanas e Inspectores', 'Vertical platform for Freight Forwarders, Customs & Inspectors')}
            </div>
            <div className="story2__chip" aria-hidden="true">
              <span className="ico">
                <GitBranch size={18} />
              </span>
              <span>
                <b>{tr('4 Modos', '4 Modes')}</b>{tr('Integrados en un expediente', 'Unified in one file')}
              </span>
            </div>
          </div>

          <div className="reveal d-1">
            <span className="eyebrow">
              <Users size={14} aria-hidden="true" />
              {tr('Sobre WiseShips · CRM Logístico Especializado', 'About WiseShips · Purpose-Built Freight CRM')}
            </span>
            <h2>
              {tr('WiseShips nació de la necesidad real de los', 'WiseShips was built from the real daily pain of')}{' '}
              <span className="serif grad-text">Freight Forwarders</span>
            </h2>
            <p className="lead-text">
              {tr(
                'Las empresas forwarders y de inspecciones perdían tiempo y visibilidad por operar entre hojas de Excel, correos sueltos y seguimientos manuales de contenedores. Creamos un CRM logístico dedicado para centralizar embarques, cotizaciones, clientes y CFDI 4.0 desde el día uno.',
                'Freight forwarders and inspection firms lost hours and visibility bouncing between spreadsheets, email threads, and manual container checks. We created a dedicated vertical CRM unifying shipments, quotes, clients, and tax billing from day one.'
              )}
            </p>
            <p className="mt-3 text-[0.96rem] leading-relaxed text-[#55554F]">
              {tr(
                'Mientras otros sistemas genéricos tardan meses y no contemplan un Master BL o un previo aduanal, nuestro equipo interno de desarrollo evoluciona la plataforma de forma continua para acompañar el crecimiento de tu operación.',
                'While generic tools take quarters to bend around a Master BL or customs pre-clearance exam, our internal product engineers ship continuous releases matched to how your agency grows.'
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() => onNavigate('signup')}
              >
                {tr('Generar Acceso Inmediato', 'Create Workspace Access')}
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
              <button
                type="button"
                className="btn-x btn-x--ghost"
                onClick={() => onNavigate('book-call')}
              >
                {tr('Agendar Diagnóstico', 'Book Engineering Call')}
                <span className="btn-x__icon">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 border-0 bg-transparent px-2 py-2 text-xs font-extrabold uppercase tracking-wider text-[#111111] underline decoration-[#D4FF3F] decoration-2 underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                {tr('Arquitectura y visión', 'Architecture & vision')}
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>

            <div className="story2__stats">
              <div>
                <b>{tr('4 Modos', '4 Modes')}</b>{tr('Cobertura operativa', 'Operational coverage')}
              </div>
              <div>
                <b>100%</b>{tr('Libre de Excel', 'Excel-free ops')}
              </div>
              <div>
                <b>CFDI 4.0</b>+ Carta Porte 3.1
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Preguntas Frecuentes ===== */}
      <section className="sec sec--surface" id="faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="reveal">
              <span className="eyebrow">{tr('Preguntas Frecuentes', 'Frequently Asked Questions')}</span>
              <h2>
                {tr('Resolvemos tus', 'Answering your')} <span className="serif">{tr('dudas', 'questions')}</span>
              </h2>
              <p>{tr('Todo lo que necesitas saber antes de centralizar tu operación en WiseShips.', 'Everything you need to know before centralizing operations inside WiseShips.')}</p>

              <div className="help-card">
                <div className="help-card__top">
                  <span className="help-card__avatars" aria-hidden="true">
                    <span className="person__av av-a">WS</span>
                  </span>
                  <span className="help-card__status">
                    {tr('Lun–Vie · 9:00 AM–3:00 PM CDMX', 'Mon–Fri · 9:00 AM–3:00 PM CDMX')}
                  </span>
                </div>
                <h3>{tr('¿Tienes otra pregunta?', 'Have another question?')}</h3>
                <p>
                  {tr(
                    'Conversa con el equipo de ingeniería sobre módulos, tarifarios, FacturAPI o migración desde Excel.',
                    'Speak directly with engineering about custom modules, rate cards, FacturAPI, or Excel migration.'
                  )}
                </p>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('book-call')}
                >
                  {tr('Agendar Diagnóstico', 'Book Engineering Call')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="faq faq--cards reveal d-1">
              {FAQS.map((item, idx) => (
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
      </section>

      {/* ===== Blog Section ===== */}
      <section className="sec" id="blog">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Desde Nuestro Blog', 'From Our Playbook')}</span>
              <h2>
                {tr('Guías prácticas sobre', 'Practical guides on')}{' '}
                <span className="serif grad-text">{tr('carga y automatización', 'freight & automation')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr('Manuales operativos, guías CFDI 4.0 y mejores prácticas de operación multimodal.', 'Operational playbooks, billing guides, and multimodal logistics best practices.')}
            </p>
          </div>

          <div className="posts">
            {BLOG_POSTS.map((post, idx) => (
              <article key={post.title} className={`reveal${idx === 1 ? ' d-1' : idx === 2 ? ' d-2' : ''}`}>
                <button
                  type="button"
                  className={`post${idx === 0 ? ' post--big' : ''}`}
                  onClick={() => onOpenDetail(post)}
                >
                  <div className="post__img">
                    <img src={post.image} alt={post.title} referrerPolicy="no-referrer" loading="lazy" />
                    <span className="pill">{post.tag}</span>
                  </div>
                  <p className="post__meta">{post.meta}</p>
                  <h3>{post.title}</h3>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA Final Dedicado al CRM Forwarder ===== */}
      <section className="sec sec--surface" id="cta-crm">
        <div className="wrap">
          {/* Bloque de Urgencia Operativa */}
          <div className="mb-8 md:mb-10 grid grid-cols-1 md:grid-cols-3 gap-4 reveal">
            {[
              {
                step: tr('01 · Hoy en minutos', '01 · Today in minutes'),
                title: tr('Registro inmediato al panel', 'Instant workspace signup'),
                desc: tr(
                  'Creas tu cuenta con tu empresa o RFC y emites tu primera cotización con link compartible en segundos.',
                  'Register your company workspace and send your first shareable freight quote in seconds.'
                ),
              },
              {
                step: tr('02 · Primeros 7 días', '02 · First 7 days'),
                title: tr('Cero carpetas y cero recaptura', 'Zero folders, zero re-entry'),
                desc: tr(
                  'Centralizas BLs, alertas de días libres, bóveda AWS S3 y guías FedEx/Estafeta/DHL sin perseguir chats.',
                  'Centralize BLs, free-time alerts, AWS S3 vaults, and courier tracking without chasing chats.'
                ),
              },
              {
                step: tr('03 · Cada semana', '03 · Every week'),
                title: tr('Tu ventaja competitiva crece', 'Compounding operational edge'),
                desc: tr(
                  'Nuestro equipo propio libera mejoras semanales y construye módulos a tu medida sin frenar tu tráfico.',
                  'Our in-house engineers ship weekly enhancements and custom modules without disrupting traffic.'
                ),
              },
            ].map((item, idx) => (
              <div
                key={item.step}
                className={`rounded-2xl border p-5 ${
                  idx === 0
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E2E2DA] bg-white text-[#111111]'
                }`}
              >
                <span
                  className={`block text-xs font-bold mb-1.5 ${
                    idx === 0 ? 'text-[#D4FF3F]' : 'text-[#6A8F00]'
                  }`}
                >
                  {item.step}
                </span>
                <strong className={`block text-base font-bold mb-1.5 ${idx === 0 ? 'text-white' : 'text-[#111111]'}`}>
                  {item.title}
                </strong>
                <p className={`m-0 text-xs leading-relaxed ${idx === 0 ? 'text-white/75' : 'text-[#55554F]'}`}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="cta reveal">
            <span className="cta__word" aria-hidden="true">
              WISESHIPS
            </span>

            <div className="cta__main">
              <span className="eyebrow">{tr('Decisión Hoy · Registro Inmediato o Diagnóstico 1-a-1', 'Act Today · Instant Access or 1-on-1 Discovery')}</span>
              <h2>
                {tr('No regales un cliente más por', "Don't lose another shipper because of")}{' '}
                <span className="serif">{tr('seguir en Excel', 'staying in Excel')}</span>
              </h2>
              <p>
                {tr(
                  'Deja atrás las hojas de cálculo sueltas y entrega enlaces de seguimiento sin contraseña desde el primer expediente. Genera tu acceso al panel hoy o agenda tu diagnóstico operativo 1-a-1.',
                  'Leave scattered spreadsheets behind and deliver zero-login live tracking links from your very first file. Create your workspace today or book a 1-on-1 engineering discovery.'
                )}
              </p>
              <div className="cta__actions">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('signup')}
                >
                  {tr('Generar Acceso Inmediato', 'Create Workspace Access')}
                  <span className="btn-x__icon">
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  className="btn-x btn-x--ghost"
                  onClick={() => onNavigate('book-call')}
                >
                  {tr('Agendar Diagnóstico', 'Book Engineering Call')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  aria-label={tr('Generar registro inmediato en WiseShips', 'Create instant WiseShips account')}
                  className="spin-badge cursor-pointer border-0"
                  onClick={() => onNavigate('signup')}
                >
                  <svg viewBox="0 0 128 128" aria-hidden="true">
                    <defs>
                      <path id="ctaBadge" d="M64,64 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
                    </defs>
                    <text>
                      <textPath href="#ctaBadge">
                        {tr('ACCESO INMEDIATO • DEJA EL EXCEL HOY • ', 'INSTANT ACCESS • LEAVE EXCEL TODAY • ')}
                      </textPath>
                    </text>
                  </svg>
                  <span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>

              <ul className="cta__perks">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  {tr('Alta directa al panel empresarial', 'Direct workspace onboarding')}
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  {tr('Ingeniería propia · soporte ES/EN', 'In-house engineering · ES/EN support')}
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  {tr('Migración guiada desde hojas de cálculo', 'Guided migration from spreadsheets')}
                </li>
              </ul>
            </div>

            <div className="cta__book">
              <div className="cta__book-head">
                <span className="person__av av-b" aria-hidden="true">
                  WS
                </span>
                <span>
                  <b>{tr('Diagnóstico en vivo · Ingeniería WiseShips', 'Live Discovery · WiseShips Engineering')}</b>
                  {tr('Especialistas en Freight Forwarders e Inspecciones', 'Freight Forwarder & Inspection Specialists')}
                </span>
              </div>
              <span className="cta__label">{tr('Qué resolveremos en tu diagnóstico de 45 minutos', 'What we cover in your 45-minute diagnostic')}</span>
              <ol className="cta__agenda">
                <li>
                  <span className="cta__time">15 min</span>
                  <span>
                    <b>{tr('Auditoría de fugas en Excel', 'Excel Bottleneck Audit')}</b>
                    {tr('Detectamos dónde pierdes tiempo entre cotizaciones, BL y aduanas', 'Identify delays across quoting, BL tracking, and customs')}
                  </span>
                </li>
                <li>
                  <span className="cta__time">15 min</span>
                  <span>
                    <b>{tr('Cotizador, Tracking e Inspecciones', 'Quoting, Tracking & Inspections')}</b>
                    {tr('Recorrido en vivo con tus rutas, contenedores y tarimas', 'Live walkthrough tailored to your lanes, containers, and pallets')}
                  </span>
                </li>
                <li>
                  <span className="cta__time">15 min</span>
                  <span>
                    <b>{tr('Módulos a la Medida y Migración', 'Custom Modules & Rollout')}</b>
                    {tr('Alcance técnico para activar tu operación sin frenar cargas', 'Technical roadmap to go live without halting freight')}
                  </span>
                </li>
              </ol>
              <div className="cta__gift">
                <span className="ico ico--accent">
                  <FileText size={18} aria-hidden="true" />
                </span>
                <span>
                  <b>{tr('Acceso directo incluido', 'Direct workspace included')}</b>
                  {tr('Hoja de ruta de migración + alta de cuenta empresarial', 'Migration roadmap + corporate workspace setup')}
                </span>
              </div>
              <div className="cta__avail">
                {tr('Lunes a Viernes · 9:00 AM – 3:00 PM (Hora CDMX)', 'Monday to Friday · 9:00 AM – 3:00 PM (CDMX Time)')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Marquee Final ===== */}
      <button
        type="button"
        aria-label={tr('Generar registro inmediato al panel WiseShips', 'Create instant WiseShips workspace account')}
        className="big-marquee w-full border-0 bg-transparent text-left cursor-pointer"
        onClick={() => onNavigate('signup')}
      >
        <span className="marquee" aria-hidden="true">
          {[0, 1].map((loop) => (
            <span className="marquee__track" key={loop}>
              <span>{tr('Deja atrás el Excel · Genera tu Acceso Hoy', 'Leave Excel Behind · Create Workspace Today')}</span>
              <Sparkles size={44} className="big-star" />
              <span>{tr('Registro Inmediato al Panel WiseShips', 'Instant WiseShips Panel Access')}</span>
              <Sparkles size={44} className="big-star" />
            </span>
          ))}
        </span>
      </button>
    </>
  );
}
