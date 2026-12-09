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
import type { ArticleOrDetail } from './Modals';

interface ProblemServicesProps {
  onOpenDetail: (detail: ArticleOrDetail) => void;
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

const SERVICE_DETAILS: Record<string, ArticleOrDetail> = {
  maritime: {
    tag: 'Vertical 01 · Marítimo FCL / LCL',
    title: 'Despacho Marítimo y Control de Contenedores ISO 6346',
    summary:
      'Centraliza reservas Master BL, House BL, contenedores FCL 20’/40’HC y consolidados LCL con alertas preventivas de días libres y demoras en puerto.',
    bullets: [
      'Seguimiento en vivo por número ISO 6346, naviera (Maersk, COSCO, CMA CGM) y puerto de descarga',
      'Control preventivo de días libres, estadías, revalidaciones y previos en terminal',
      'Rentabilidad real por contenedor calculada automáticamente en USD, MXN o EUR',
    ],
  },
  air: {
    tag: 'Vertical 02 · Carga Aérea Internacional',
    title: 'Guías AWB, Carga Prioritaria y Tracking Express',
    summary:
      'Opera embarques aéreos urgentes hacia AIFA, AICM, Guadalajara y Monterrey con control de ULD, cálculo cobrable peso/volumen (W/M) y trazabilidad por vuelo.',
    bullets: [
      'Gestión de Master & House AWB con validaciones de volumen y peso cobrable IATA',
      'Enlaces públicos de tracking geoespacial para que tu importador siga la guía sin llamarte',
      'Integración directa con tarifas de aerolíneas cargueras y couriers globales (DHL, Lufthansa Cargo)',
    ],
  },
  land: {
    tag: 'Vertical 03 · Autotransporte y Cruces Fronterizos',
    title: 'Flete Terrestre, Citas en Andén y Carta Porte 4.0',
    summary:
      'Coordina cajas secas de 53 ft, portacontenedores desde Manzanillo/Veracruz y cruces Nuevo Laredo–Monterrey con timbrado nativo de Complemento Carta Porte 4.0.',
    bullets: [
      'Confirmación de citas de carga/descarga, placas, operador y pruebas de entrega (POD) en S3',
      'Timbrado oficial CFDI 4.0 + Complemento Carta Porte vía FacturAPI alimentado sin recaptura',
      'Control de transferencias en frontera EE. UU.–México y estatus GPS en tiempo real',
    ],
  },
  customs: {
    tag: 'Vertical 04 · Aduanas, Inspecciones y Bóveda S3',
    title: 'Expediente Aduanal, Inspecciones y Compresor VUCEM',
    summary:
      'Digitaliza actas de inspección fotográfica, pedimentos, COVE y cartas encomienda en bóvedas privadas AWS S3 con compresión automática apta para Ventanilla Única (VUCEM).',
    bullets: [
      'Compresión integrada de expedientes PDF bajo límite de 3 MB manteniendo códigos QR y sellos nítidos',
      'Bitácora auditable por patente aduanal, previo, reconocimiento y liberación de mercancía',
      'Acceso controlado por permisos para inspectores en patio, tráfico y clientes finales',
    ],
  },
  network: {
    tag: 'Vertical 05 · Red de Carriers y Cotizador',
    title: 'Tarifarios de Navieras, Aerolíneas y Tracking Compartible',
    summary:
      'Administra tarifas de compra/venta por corredor marítimo, aéreo y terrestre, convierte cotizaciones aprobadas en embarques con un clic y comparte enlaces live 24/7.',
    bullets: [
      'Catálogo centralizado de navieras, líneas aéreas y transportistas con vigencias y márgenes',
      'Cotizaciones compartibles por enlace web con la marca de tu forwarder en menos de 10 segundos',
      'Conversión instantánea de lead a cliente con reglas fiscales SAT y divisa preconfigurada',
    ],
  },
  customDev: {
    tag: 'Vertical 06 · Ingeniería Logística y APIs',
    title: 'Módulos a la Medida, Bancos y Conectores ERP',
    summary:
      'Nuestro equipo de desarrolladores propios libera mejoras semanales y construye flujos, reportes o integraciones ERP (SAP, NetSuite, CONTPAQi, Odoo) hechas para tu operación.',
    bullets: [
      'Conciliación bancaria multimoneda USD/MXN y cobranza automatizada ligada a cada BL',
      'Webhooks y API REST para conectar portales portuarios, GPS satelitales y WMS de almacén',
      'Desarrollo ágil de módulos específicos para forwarders, NVOCCs y empresas de inspecciones',
    ],
  },
};

const LOGOS = [
  { key: 'a', label: 'Navis Cargo', cls: 'logo-mark--a', icon: Anchor },
  { key: 'b', label: 'Vektor Freight', cls: 'logo-mark--b', icon: Container },
  { key: 'c', label: 'Praxis Aduanas', cls: 'logo-mark--c', icon: ShieldCheck },
  { key: 'd', label: 'Nordic 3PL', cls: 'logo-mark--d', icon: Truck },
  { key: 'e', label: 'altamar.', cls: 'logo-mark--e', icon: Globe2 },
  { key: 'f', label: 'Meridian', bold: 'Port', cls: 'logo-mark--f', icon: Plane },
];

const CORRIDORS = [
  'Manzanillo',
  'Veracruz',
  'Lázaro Cárdenas',
  'Altamira',
  'Nuevo Laredo',
  'AIFA / AICM',
  'Shanghái',
  'Ningbo',
  'Rotterdam',
  'Los Ángeles',
];

const TASK_CHIPS = [
  'Contenedor FCL liberado',
  'Carta Porte 4.0 timbrada',
  'Cotización multimodal enviada',
  'Pedimento VUCEM comprimido en S3',
  'Ruta GPS actualizada en mapa',
  'Tarifa de naviera asignada',
  'Acta de inspección sellada',
  'Conciliación USD/MXN al día',
];

interface VerticalCard {
  id: keyof typeof SERVICE_DETAILS;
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

const LOGISTICS_VERTICALS: VerticalCard[] = [
  {
    id: 'maritime',
    num: '01',
    tag: 'MARÍTIMO FCL / LCL',
    title: 'Despacho Marítimo y Contenedores ISO',
    desc: 'Controla Master & House BL, días libres en puerto y demoras en tiempo real desde un solo tablero operativo.',
    image: IMAGES.portTerminal,
    alt: 'Terminal portuaria con grúas pórtico cargando contenedores ISO en buque carguero',
    corridorLine: 'Manzanillo · Veracruz · Lázaro Cárdenas',
    ctaLabel: 'Ver detalle marítimo',
  },
  {
    id: 'air',
    num: '02',
    tag: 'CARGA AÉREA INTERNACIONAL',
    title: 'Guías AWB y Embarques Prioritarios',
    desc: 'Gestiona carga urgente IATA, cubicación cobrable W/M y tracking en vivo hacia AIFA, AICM y hubs globales.',
    image: IMAGES.airFreight,
    alt: 'Avión carguero de fuselaje ancho en plataforma aeroportuaria cargando contenedores ULD',
    corridorLine: 'Fráncfort · AIFA · Los Ángeles · Shanghái',
    ctaLabel: 'Ver detalle aéreo',
  },
  {
    id: 'land',
    num: '03',
    tag: 'AUTOTRANSPORTE Y FRONTERA',
    title: 'Flete Terrestre y Carta Porte 4.0',
    desc: 'Coordina cajas 53 ft, portacontenedores y cruces fronterizos con timbrado CFDI + Carta Porte sin recaptura.',
    image: IMAGES.dispatchDesk,
    alt: 'Tráiler y coordinación de despacho terrestre hacia terminal intermodal y cruce fronterizo',
    corridorLine: 'Nuevo Laredo · Monterrey · Bajío · CDMX',
    ctaLabel: 'Ver detalle terrestre',
  },
  {
    id: 'customs',
    num: '04',
    tag: 'ADUANAS E INSPECCIONES',
    title: 'Previos, Bóveda AWS S3 y VUCEM',
    desc: 'Resguarda pedimentos comprimidos bajo 3 MB, actas fotográficas de inspección y evidencia auditable por patente.',
    image: IMAGES.customsWarehouse,
    alt: 'Supervisor aduanal inspeccionando tarimas y expediente logístico en almacén fiscalizado',
    corridorLine: 'Compresor VUCEM · Actas S3 · Patente Aduanal',
    ctaLabel: 'Ver detalle aduanal',
  },
  {
    id: 'network',
    num: '05',
    tag: 'CARRIERS Y TRACKING LIVE',
    title: 'Red de Carriers y Cotizador Live',
    desc: 'Centraliza tarifas de navieras y aerolíneas, responde RFQs en segundos y comparte mapas live sin contraseña.',
    image: IMAGES.intermodalHub,
    alt: 'Terminal intermodal ferroviaria y portuaria conectando múltiples modos de transporte',
    corridorLine: 'Maersk · COSCO · DHL · Kuehne+Nagel',
    ctaLabel: 'Ver red y cotizador',
  },
  {
    id: 'customDev',
    num: '06',
    tag: 'INGENIERÍA Y MÓDULOS PROPIOS',
    title: '¿Necesitas un módulo a la medida?',
    desc: 'Desarrolladores propios y mejoras semanales para adaptar el CRM, bancos y conectores ERP exactamente a tu operación.',
    image: IMAGES.controlTower,
    alt: 'Torre de control de operaciones logísticas WiseShips monitoreando rutas globales',
    corridorLine: 'SAP · Odoo · CONTPAQi · FacturAPI 4.0',
    ctaLabel: 'Agendar Reunión',
    isCustom: true,
  },
];

export function ProblemServicesSection({ onOpenDetail, onOpenBooking, onNavigate }: ProblemServicesProps) {
  return (
    <>
      {/* ===== Logos de Clientes y Corredores Portuarios ===== */}
      <section className="sec--tight logos" aria-label="Empresas y puertos conectados en WiseShips">
        <div className="wrap">
          <div className="logos__inner">
            <div className="logos__intro">
              <strong className="logos__num">200+</strong>
              <p>
                Forwarders, NVOCCs y 3PLs operando con WiseShips
                <span className="logos__rating">
                  <span className="stars" aria-hidden="true">
                    ★★★★★
                  </span>{' '}
                  4.9/5 calificación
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
              Corredores y aduanas operados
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
              Seguir en Excel le está <span className="serif grad-text">costando clientes y utilidad a tu operación.</span>
            </h2>
            <p className="reveal d-1">
              Mientras tu mesa de tráfico busca archivos sueltos y contesta estatus por WhatsApp, tus competidores ya
              cotizan en 10 segundos y entregan tracking en vivo desde el primer embarque.
            </p>
          </div>

          <div className="versus">
            <div className="versus__side versus__side--before reveal">
              <span className="versus__label">
                <AlertCircle size={16} aria-hidden="true" />
                El costo oculto de seguir en Excel
              </span>
              <h3>Cada hora manual frena tu crecimiento</h3>
              <div className="chaos">
                <div className="chaos__note">
                  <Copy size={20} aria-hidden="true" />
                  <span>
                    Cotizaciones lentas en hojas de cálculo
                    <small>Pierdes embarques frente a forwarders más ágiles</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <Clock size={20} aria-hidden="true" />
                  <span>
                    Llamadas de “¿dónde viene mi carga?”
                    <small>Horas diarias perdidas dando estatus por teléfono</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <Server size={20} aria-hidden="true" />
                  <span>
                    BLs, días libres y aduanas sin control
                    <small>Errores de captura, demoras y margen oculto</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <DollarSign size={20} aria-hidden="true" />
                  <span>
                    Carta Porte y cobranza desconectadas
                    <small>Recaptura manual entre tráfico y administración</small>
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
                Con WiseShips
              </span>
              <h3>Control logístico multimodal unificado.</h3>
              <p>
                Cotizador de fletes, expedientes Master/House BL, tracking geoespacial, facturación CFDI 4.0 y P&amp;L
                por embarque en un solo centro operativo.
              </p>
              <ul className="auto-list">
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  Marítimo FCL/LCL, aéreo, terrestre e intermodal
                  <span className="auto-tag">tiempo real</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  Cotizaciones y enlaces de tracking live
                  <span className="auto-tag">&lt; 10 seg</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  CFDI 4.0 y Carta Porte automatizados
                  <span className="auto-tag">FacturAPI</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  Márgenes por embarque y bancos USD/MXN
                  <span className="auto-tag">KPIs 360°</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="reveal mt-7 flex flex-col md:flex-row items-center justify-between gap-4 rounded-3xl border border-[#111111]/15 bg-[#F5F5F0] px-6 py-5">
            <div>
              <strong className="block text-base font-bold text-[#111111]">
                ¿Cuántos embarques y horas operativas vas a dejar ir esta semana por seguir en hojas de cálculo?
              </strong>
              <span className="block text-sm text-[#5C5C56] mt-0.5">
                Genera tu acceso inmediato al panel ahora o agenda un diagnóstico para migrar tu operación en días.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() => onNavigate('signup')}
              >
                Acceso Inmediato al Panel
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
              <button
                type="button"
                className="btn-x btn-x--ghost"
                onClick={() => onNavigate('book-call')}
              >
                Agendar Diagnóstico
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
              <span className="eyebrow">Verticales Logísticas y Módulos CRM</span>
              <h2>
                Transporte global y control aduanal <span className="serif">en una sola plataforma</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Cada modalidad de carga cuenta con su flujo operativo, validación documental, seguimiento geoespacial y
              facturación SAT dentro de WiseShips.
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
                      {card.isCustom ? 'A medida' : 'Activo en CRM'}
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
