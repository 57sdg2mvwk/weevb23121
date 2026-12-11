import {
  AlertCircle,
  Anchor,
  ArrowRight,
  ArrowUpRight,
  CheckCheck,
  Clock,
  Container,
  Copy,
  DollarSign,
  FileCheck2,
  Globe2,
  PackageCheck,
  Plane,
  Server,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { IMAGES, type RouteId } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';
import type { ArticleOrDetail } from './Modals';

interface ProblemServicesProps {
  onOpenDetail: (detail: ArticleOrDetail) => void;
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

const LOGOS = [
  { key: 'a', label: 'Maersk Line', cls: 'logo-mark--a', icon: Anchor },
  { key: 'b', label: 'CMA CGM · COSCO', cls: 'logo-mark--b', icon: Container },
  { key: 'c', label: 'FacturAPI 4.0', cls: 'logo-mark--c', icon: ShieldCheck },
  { key: 'd', label: 'FedEx · Estafeta', cls: 'logo-mark--d', icon: Truck },
  { key: 'e', label: 'AWS S3 · VUCEM', cls: 'logo-mark--e', icon: Globe2 },
  { key: 'f', label: 'DHL', bold: 'Express', cls: 'logo-mark--f', icon: Plane },
];

const CORRIDORS = [
  'Manzanillo',
  'Veracruz',
  'Lázaro Cárdenas',
  'Altamira',
  'Nuevo Laredo',
  'AIFA / AICM',
  'Shanghai',
  'Ningbo',
  'Rotterdam',
  'Los Angeles',
];

interface VerticalCard {
  id: 'maritime' | 'air' | 'land' | 'customs' | 'network' | 'customDev';
  num: string;
  tag: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  corridorLine: string;
  ctaLabel: string;
  isCustom?: boolean;
}

export function ProblemServicesSection({ onOpenDetail, onNavigate }: ProblemServicesProps) {
  const { tr } = useLanguage();

  const SERVICE_DETAILS: Record<VerticalCard['id'], ArticleOrDetail> = {
    maritime: {
      tag: tr('Vertical 01 · Marítimo FCL / LCL', 'Vertical 01 · Ocean Freight FCL / LCL'),
      title: tr('Despacho Marítimo y Control de Contenedores ISO 6346', 'Ocean Dispatch & ISO 6346 Container Control'),
      summary: tr(
        'Centraliza reservas Master BL, House BL, contenedores FCL 20’/40’HC y consolidados LCL con alertas preventivas de días libres y demoras en puerto.',
        'Centralize Master BL, House BL, FCL 20’/40’HC containers, and LCL consolidations with preventive free-time and port demurrage alerts.'
      ),
      bullets: [
        tr('Seguimiento en vivo por número ISO 6346, naviera (Maersk, COSCO, CMA CGM) y puerto de descarga', 'Live tracking by ISO 6346 unit number, ocean carrier (Maersk, COSCO, CMA CGM), and discharge port'),
        tr('Control preventivo de días libres, estadías, revalidaciones y previos en terminal', 'Preventive tracking of free days, detention, BL releases, and terminal inspections'),
        tr('Rentabilidad real por contenedor calculada automáticamente en USD, MXN o EUR', 'Per-container P&L margin automatically tracked across USD, MXN, or EUR'),
      ],
    },
    air: {
      tag: tr('Vertical 02 · Carga Aérea Internacional', 'Vertical 02 · International Air Freight'),
      title: tr('Guías AWB, Carga Prioritaria y Tracking Express', 'AWB Air Waybills, Priority Cargo & Express Tracking'),
      summary: tr(
        'Opera embarques aéreos urgentes hacia AIFA, AICM, Guadalajara y Monterrey con control de ULD, cálculo cobrable peso/volumen (W/M) y trazabilidad por vuelo.',
        'Manage urgent air shipments with ULD visibility, automated chargeable weight/volume calculations (IATA W/M), and flight milestone tracking.'
      ),
      bullets: [
        tr('Gestión de Master & House AWB con validaciones de volumen y peso cobrable IATA', 'Master & House AWB workflows with IATA chargeable weight and volume validation'),
        tr('Enlaces públicos de tracking geoespacial para que tu importador siga la guía sin llamarte', 'Shareable geospatial tracking links so shippers check status without calling operations'),
        tr('Integración directa con tarifas de aerolíneas cargueras y couriers globales (DHL, Lufthansa Cargo)', 'Direct rate sheet comparison across cargo airlines and express couriers'),
      ],
    },
    land: {
      tag: tr('Vertical 03 · Autotransporte y Cruces Fronterizos', 'Vertical 03 · Road Freight & Cross-Border'),
      title: tr('Flete Terrestre, Citas en Andén y Carta Porte 4.0', 'Trucking, Dock Appointments & Carta Porte 4.0'),
      summary: tr(
        'Coordina cajas secas de 53 ft, portacontenedores desde Manzanillo/Veracruz y cruces Nuevo Laredo–Monterrey con timbrado nativo de Complemento Carta Porte 4.0.',
        'Coordinate 53ft dry vans, drayage from major ports, and US–Mexico cross-border transfers with native Carta Porte 4.0 stamping.'
      ),
      bullets: [
        tr('Confirmación de citas de carga/descarga, placas, operador y pruebas de entrega (POD) en S3', 'Dock appointment logs, license plates, driver IDs, and POD files stored in AWS S3'),
        tr('Timbrado oficial CFDI 4.0 + Complemento Carta Porte vía FacturAPI alimentado sin recaptura', 'Official CFDI 4.0 + Carta Porte stamping via FacturAPI directly from shipment records'),
        tr('Control de transferencias en frontera EE. UU.–México y estatus GPS en tiempo real', 'Cross-border transfer milestones and real-time route tracking visibility'),
      ],
    },
    customs: {
      tag: tr('Vertical 04 · Aduanas, Inspecciones y Bóveda S3', 'Vertical 04 · Customs, Inspections & S3 Vault'),
      title: tr('Expediente Aduanal, Inspecciones y Compresor VUCEM', 'Customs Dossier, Field Inspections & VUCEM PDF Tool'),
      summary: tr(
        'Digitaliza actas de inspección fotográfica, pedimentos, COVE y cartas encomienda en bóvedas privadas AWS S3 con compresión automática apta para Ventanilla Única (VUCEM).',
        'Store photographic inspection logs, customs entries, and compliance paperwork in isolated AWS S3 vaults with built-in VUCEM PDF compression.'
      ),
      bullets: [
        tr('Compresión integrada de expedientes PDF bajo límite de 3 MB manteniendo códigos QR y sellos nítidos', 'Built-in 300 DPI PDF compression under 3 MB keeping QR codes and customs stamps legible'),
        tr('Bitácora auditable por patente aduanal, previo, reconocimiento y liberación de mercancía', 'Auditable timeline by customs broker ID, pre-clearance inspection, and cargo release'),
        tr('Acceso controlado por permisos para inspectores en patio, tráfico y clientes finales', 'Role-based permissions for field inspectors, traffic desks, and external clients'),
      ],
    },
    network: {
      tag: tr('Vertical 05 · Red de Carriers y Cotizador', 'Vertical 05 · Carrier Network & Quoting'),
      title: tr('Tarifarios de Navieras, Aerolíneas y Tracking Compartible', 'Ocean/Air Rate Cards & Shareable Client Tracking'),
      summary: tr(
        'Administra tarifas de compra/venta por corredor marítimo, aéreo y terrestre, convierte cotizaciones aprobadas en embarques con un clic y comparte enlaces live 24/7.',
        'Manage buy/sell tariffs by ocean, air, and road lane, convert approved quotes into active shipments in 1 click, and share live tracking 24/7.'
      ),
      bullets: [
        tr('Catálogo centralizado de navieras, líneas aéreas y transportistas con vigencias y márgenes', 'Centralized carrier rate catalog with validity dates and markup rules'),
        tr('Cotizaciones compartibles por enlace web con la marca de tu forwarder desde tus tarifarios cargados', 'Branded web quote links built straight from your loaded carrier rate cards'),
        tr('Conversión instantánea de lead a cliente con reglas fiscales SAT y divisa preconfigurada', 'Instant lead-to-client conversion with preconfigured tax IDs and billing currencies'),
      ],
    },
    customDev: {
      tag: tr('Vertical 06 · Ingeniería Logística y APIs', 'Vertical 06 · Logistics Engineering & APIs'),
      title: tr('Módulos a la Medida, Bancos y Conectores ERP', 'Custom Modules, Banking & ERP Connectors'),
      summary: tr(
        'Nuestro equipo de desarrolladores internos libera mejoras continuas y construye flujos, reportes o integraciones ERP (SAP, NetSuite, CONTPAQi, Odoo) hechas para tu operación.',
        'Our in-house engineering team ships continuous improvements and tailors workflows, reports, or ERP connectors (SAP, NetSuite, CONTPAQi, Odoo) for your operation.'
      ),
      bullets: [
        tr('Conciliación bancaria multimoneda USD/MXN y cobranza automatizada ligada a cada BL', 'Multi-currency USD/MXN bank reconciliation and AR tracking tied to each BL'),
        tr('Webhooks y API REST para conectar portales portuarios, GPS satelitales y WMS de almacén', 'REST API & Webhooks connecting port portals, GPS trackers, and WMS platforms'),
        tr('Desarrollo ágil de módulos específicos para forwarders, NVOCCs y empresas de inspecciones', 'Rapid custom engineering built specifically for forwarders, NVOCCs, and cargo inspectors'),
      ],
    },
  };

  const TASK_CHIPS = [
    tr('Contenedor FCL liberado', 'FCL container released'),
    tr('Carta Porte 4.0 timbrada', 'Carta Porte 4.0 stamped'),
    tr('Cotización multimodal enviada', 'Multimodal quote shared'),
    tr('Pedimento VUCEM comprimido en S3', 'VUCEM dossier compressed in S3'),
    tr('Ruta GPS actualizada en mapa', 'Route live on tracking map'),
    tr('Tarifa de naviera asignada', 'Carrier rate assigned'),
    tr('Acta de inspección sellada', 'Inspection report sealed'),
    tr('Conciliación USD/MXN al día', 'USD/MXN billing reconciled'),
  ];

  const LOGISTICS_VERTICALS: VerticalCard[] = [
    {
      id: 'maritime',
      num: '01',
      tag: tr('MARÍTIMO FCL / LCL', 'OCEAN FCL / LCL'),
      title: tr('Despacho Marítimo y Contenedores ISO', 'Ocean Dispatch & ISO Containers'),
      desc: tr('Controla Master & House BL, días libres en puerto y demoras desde un solo tablero operativo.', 'Track Master & House BLs, port free-time days, and demurrage alerts from one control board.'),
      image: IMAGES.portTerminal,
      alt: tr('Terminal portuaria con grúas pórtico cargando contenedores ISO en buque carguero', 'Container port terminal loading ISO boxes onto cargo vessel'),
      corridorLine: 'Manzanillo · Veracruz · Lázaro Cárdenas',
      ctaLabel: tr('Ver detalle marítimo', 'View ocean specs'),
    },
    {
      id: 'air',
      num: '02',
      tag: tr('CARGA AÉREA INTERNACIONAL', 'INTERNATIONAL AIR FREIGHT'),
      title: tr('Guías AWB y Embarques Prioritarios', 'Air Waybills & Priority Freight'),
      desc: tr('Gestiona carga urgente IATA, cubicación cobrable W/M y seguimiento hacia AIFA, AICM y hubs globales.', 'Handle urgent IATA shipments, chargeable weight calculations, and tracking across global air hubs.'),
      image: IMAGES.airFreight,
      alt: tr('Avión carguero de fuselaje ancho en plataforma aeroportuaria cargando contenedores ULD', 'Wide-body freighter aircraft loading ULD cargo pallets'),
      corridorLine: 'Frankfurt · AIFA · Los Angeles · Shanghai',
      ctaLabel: tr('Ver detalle aéreo', 'View air specs'),
    },
    {
      id: 'land',
      num: '03',
      tag: tr('AUTOTRANSPORTE Y FRONTERA', 'ROAD & CROSS-BORDER'),
      title: tr('Flete Terrestre y Carta Porte 4.0', 'Road Freight & Carta Porte 4.0'),
      desc: tr('Coordina cajas 53 ft, portacontenedores y cruces fronterizos con timbrado CFDI + Carta Porte sin recaptura.', 'Coordinate 53ft dry vans, port drayage, and border crossings with automated Carta Porte stamping.'),
      image: IMAGES.dispatchDesk,
      alt: tr('Tráiler y coordinación de despacho terrestre hacia terminal intermodal y cruce fronterizo', 'Semi-truck freight dispatch toward intermodal yard and border crossing'),
      corridorLine: 'Nuevo Laredo · Monterrey · Bajío · CDMX',
      ctaLabel: tr('Ver detalle terrestre', 'View road specs'),
    },
    {
      id: 'customs',
      num: '04',
      tag: tr('ADUANAS E INSPECCIONES', 'CUSTOMS & INSPECTIONS'),
      title: tr('Previos, Bóveda AWS S3 y VUCEM', 'Inspections, AWS S3 Vault & VUCEM'),
      desc: tr('Resguarda pedimentos comprimidos bajo 3 MB, actas fotográficas de inspección y evidencia auditable por patente.', 'Store compressed PDF customs entries under 3 MB, photo inspection logs, and audit trails in S3.'),
      image: IMAGES.customsWarehouse,
      alt: tr('Supervisor aduanal inspeccionando tarimas y expediente logístico en almacén fiscalizado', 'Customs supervisor inspecting cargo pallets in bonded warehouse'),
      corridorLine: tr('Compresor VUCEM · Actas S3 · Patente Aduanal', 'VUCEM Compressor · S3 Vault · Customs Broker'),
      ctaLabel: tr('Ver detalle aduanal', 'View customs specs'),
    },
    {
      id: 'network',
      num: '05',
      tag: tr('CARRIERS Y TRACKING LIVE', 'CARRIERS & LIVE TRACKING'),
      title: tr('Red de Carriers y Cotizador Live', 'Carrier Network & Live Quoting'),
      desc: tr('Centraliza tarifas de navieras y aerolíneas, arma RFQs con tus márgenes y comparte mapas live sin contraseña.', 'Centralize ocean/air buy rates, quote with custom markups, and share zero-login live tracking maps.'),
      image: IMAGES.intermodalHub,
      alt: tr('Terminal intermodal ferroviaria y portuaria conectando múltiples modos de transporte', 'Intermodal rail and port terminal connecting multi-modal freight'),
      corridorLine: 'Maersk · COSCO · DHL · Kuehne+Nagel',
      ctaLabel: tr('Ver red y cotizador', 'View network & quoting'),
    },
    {
      id: 'customDev',
      num: '06',
      tag: tr('INGENIERÍA Y MÓDULOS PROPIOS', 'IN-HOUSE ENGINEERING'),
      title: tr('¿Necesitas un módulo a la medida?', 'Need a custom operational module?'),
      desc: tr('Desarrolladores internos y mejoras continuas para adaptar el CRM, bancos y conectores ERP a tu operación.', 'In-house developers shipping continuous releases to tailor the CRM, bank sync, and ERP links.'),
      image: IMAGES.controlTower,
      alt: tr('Torre de control de operaciones logísticas WiseShips monitoreando rutas globales', 'WiseShips logistics control tower monitoring global trade routes'),
      corridorLine: 'SAP · Odoo · CONTPAQi · FacturAPI 4.0',
      ctaLabel: tr('Agendar Diagnóstico', 'Book Engineering Call'),
      isCustom: true,
    },
  ];

  return (
    <>
      {/* ===== Ecosistema de Carriers y Estándares Portuarios ===== */}
      <section className="sec--tight logos" aria-label={tr('Carriers, estándares fiscales y puertos compatibles en WiseShips', 'Compatible carriers, tax standards, and ports in WiseShips')}>
        <div className="wrap">
          <div className="logos__inner">
            <div className="logos__intro">
              <strong className="logos__num">{tr('4 Modos', '4 Modes')}</strong>
              <p>
                {tr('Marítimo, Aéreo, Terrestre y Paquetería en una arquitectura unificada', 'Ocean, Air, Road, and Parcel freight in one unified architecture')}
                <span className="logos__rating">
                  {tr('Compatible con carriers internacionales, FacturAPI SAT y bóveda AWS S3', 'Compatible with global carriers, tax automation APIs, and AWS S3 storage')}
                </span>
              </p>
            </div>

            <div className="marquee logos__marquee">
              {[0, 1].map((loop) => (
                <div className="marquee__track" key={loop} aria-hidden={loop === 1}>
                  {LOGOS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <span key={`${loop}-${item.key}`} className={`logo-mark ${item.cls}`}>
                        <Icon size={20} aria-hidden="true" />
                        {item.label}
                        {item.bold && <b>{item.bold}</b>}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E5E5E0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5C56]">
            <span className="font-bold uppercase tracking-[0.12em] text-[#111111]">
              {tr('Corredores y aduanas soportados', 'Supported corridors & customs hubs')}
            </span>
            <p className="m-0 font-medium text-[#4A4A45] leading-relaxed">
              {CORRIDORS.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* ===== Problema vs Solución ===== */}
      <section className="sec" id="problem">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="reveal">
              {tr('Seguir en Excel o CRMs genéricos le está', 'Staying on Excel or generic CRMs is')}{' '}
              <span className="serif grad-text">
                {tr('costando clientes y utilidad a tu operación.', 'costing your operation clients and margin.')}
              </span>
            </h2>
            <p className="reveal d-1">
              {tr(
                'Mientras tu mesa de tráfico busca archivos sueltos o intenta adaptar CRMs genéricos de ventas, una operación en WiseShips cotiza desde tarifarios cargados y controla BLs, bóveda S3 y Carta Porte en un solo lugar.',
                'While dispatch hunts scattered files or forces generic sales CRMs into logistics workflows, teams on WiseShips quote directly from loaded carrier rate sheets and control BLs, S3 vaults, and billing in one place.'
              )}
            </p>
          </div>

          <div className="versus">
            <div className="versus__side versus__side--before reveal">
              <span className="versus__label">
                <AlertCircle size={16} aria-hidden="true" />
                {tr('El costo oculto de seguir en Excel', 'The hidden cost of staying in Excel')}
              </span>
              <h3>{tr('Cada hora manual frena tu crecimiento', 'Every manual hour slows down growth')}</h3>
              <div className="chaos">
                <div className="chaos__note">
                  <Copy size={20} aria-hidden="true" />
                  <span>
                    {tr('Cotizaciones lentas en hojas de cálculo', 'Slow quotes in spreadsheet tabs')}
                    <small>{tr('Pierdes embarques frente a forwarders más ágiles', 'Lose bookings to faster freight forwarders')}</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <Clock size={20} aria-hidden="true" />
                  <span>
                    {tr('Llamadas de “¿dónde viene mi carga?”', 'Constant “where is my cargo?” calls')}
                    <small>{tr('Horas diarias perdidas dando estatus por teléfono', 'Daily hours wasted sending manual WhatsApp updates')}</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <Server size={20} aria-hidden="true" />
                  <span>
                    {tr('BLs, días libres y aduanas sin control', 'BLs, free days, and customs untracked')}
                    <small>{tr('Errores de captura, demoras y margen oculto', 'Re-entry errors, demurrage fees, and hidden margin loss')}</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <DollarSign size={20} aria-hidden="true" />
                  <span>
                    {tr('Carta Porte y cobranza desconectadas', 'Invoicing and collections disconnected')}
                    <small>{tr('Recaptura manual entre tráfico y administración', 'Manual double-entry between traffic and finance')}</small>
                  </span>
                </div>
              </div>
            </div>

            <span className="versus__vs" aria-hidden="true">
              vs
            </span>

            <div className="versus__side versus__side--after reveal d-2">
              <span className="versus__label">
                <PackageCheck size={16} aria-hidden="true" />
                {tr('Con WiseShips', 'With WiseShips')}
              </span>
              <h3>{tr('Control logístico multimodal unificado.', 'Unified multimodal freight control.')}</h3>
              <p>
                {tr(
                  'Cotizador de fletes, expedientes Master/House BL, tracking geoespacial, facturación CFDI 4.0 y P&L por embarque en un solo centro operativo.',
                  'Freight quoting engine, Master/House BL files, geospatial tracking links, tax invoicing, and per-shipment P&L from one control center.'
                )}
              </p>
              <ul className="auto-list">
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  {tr('Marítimo FCL/LCL, aéreo, terrestre e intermodal', 'Ocean FCL/LCL, air, road, and intermodal freight')}
                  <span className="auto-tag">Multimodal</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  {tr('Cotizaciones y enlaces de tracking live', 'Live shareable quotes and tracking links')}
                  <span className="auto-tag">{tr('Tarifario activo', 'Active rate sheet')}</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  {tr('CFDI 4.0 y Carta Porte automatizados', 'Automated CFDI 4.0 & Carta Porte')}
                  <span className="auto-tag">FacturAPI</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  {tr('Márgenes por embarque y bancos USD/MXN', 'Per-shipment margins & USD/MXN banking')}
                  <span className="auto-tag">{tr('Por operación', 'Per file')}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="reveal mt-7 flex flex-col md:flex-row items-center justify-between gap-4 rounded-3xl border border-[#111111]/15 bg-[#F5F5F0] px-6 py-5">
            <div>
              <strong className="block text-base font-bold text-[#111111]">
                {tr('¿Cuántos embarques y horas operativas vas a dejar ir esta semana por seguir en hojas de cálculo?', 'How many shipments and ops hours will you lose this week by staying on spreadsheets?')}
              </strong>
              <span className="block text-sm text-[#5C5C56] mt-0.5">
                {tr('Genera tu acceso inmediato al panel ahora o agenda un diagnóstico para migrar tu operación en días.', 'Create your workspace access right now or book a technical call to migrate in days.')}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() => onNavigate('signup')}
              >
                {tr('Acceso Inmediato al Panel', 'Launch Workspace')}
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
              <button
                type="button"
                className="btn-x btn-x--ghost"
                onClick={() => onNavigate('book-call')}
              >
                {tr('Agendar Diagnóstico', 'Book a Call')}
                <span className="btn-x__icon">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Verticales de Transporte y Carga estilo Obra ===== */}
      <section className="sec sec--surface" id="services">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Verticales Logísticas y Módulos CRM', 'Logistics Verticals & CRM Modules')}</span>
              <h2>
                {tr('Transporte global y control aduanal', 'Global freight & customs control')}{' '}
                <span className="serif">{tr('en una sola plataforma', 'in one platform')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Cada modalidad de carga cuenta con su flujo operativo, validación documental, seguimiento geoespacial y facturación SAT dentro de WiseShips.',
                'Each freight mode includes dedicated operational workflows, document validation, geospatial tracking, and automated invoicing inside WiseShips.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LOGISTICS_VERTICALS.map((card, idx) => (
              <article
                key={card.id}
                className={`group reveal ${idx % 3 === 1 ? 'd-1' : idx % 3 === 2 ? 'd-2' : ''} flex flex-col rounded-[24px] border border-[#E5E5E0] bg-[#FFFFFF] overflow-hidden shadow-[0_8px_30px_-20px_rgba(17,17,17,0.16)] hover:border-[#111111]/30 transition`}
              >
                <div className="relative h-56 overflow-hidden bg-[#0B0E14]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/92 via-[#0B0E14]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2 text-left">
                    <div>
                      <span className="block text-[10px] font-bold tracking-[0.14em] uppercase text-[#D4FF3F]">
                        {card.tag}
                      </span>
                      <span className="block text-[11.5px] font-medium text-slate-200 mt-0.5">
                        {card.corridorLine}
                      </span>
                    </div>
                    <span className="serif italic text-2xl text-white/80 leading-none tabular-nums">
                      {card.num}
                    </span>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between p-6 text-left">
                  <div>
                    <h3 className="text-[1.15rem] font-extrabold text-[#111111] tracking-tight mb-2">
                      {card.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[#5C5C56] mb-5">{card.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-[#ECECE7] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      className="link-x"
                      onClick={() =>
                        card.isCustom
                          ? onNavigate('book-call')
                          : onOpenDetail(SERVICE_DETAILS[card.id])
                      }
                    >
                      {card.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
                    </button>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B6B65]">
                      {card.isCustom ? tr('A medida', 'Custom build') : tr('Activo en CRM', 'Active in CRM')}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Marquee de Hitos Logísticos ===== */}
      <div className="sec--tight task-marquee" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((loop) => (
            <div className="marquee__track" key={loop}>
              {TASK_CHIPS.map((chip) => (
                <span className="task-chip" key={`${loop}-${chip}`}>
                  <FileCheck2 size={15} />
                  {chip}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
