import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, Compass, Layers, MessageCircle, ShieldCheck } from 'lucide-react';
import { IMAGES, WHATSAPP_SUPPORT_DISPLAY, type RouteId } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';

interface WhyTestimonialsPricingProps {
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

export function WhyTestimonialsPricingSection({ onNavigate }: WhyTestimonialsPricingProps) {
  const { tr } = useLanguage();

  const OPERATIONAL_AREAS = [
    {
      code: tr('01 · DIRECCIÓN Y FINANZAS', '01 · LEADERSHIP & FINANCE'),
      title: tr('Control de Utilidad y Cobranza', 'Margin & Collections Control'),
      desc: tr(
        'Visibilidad de ingresos vs costos por cada BL o guía, conciliación USD/MXN/EUR, cartera vencida y timbrado CFDI 4.0 ligado al expediente.',
        'Per-BL or AWB revenue vs cost visibility, USD/MXN/EUR reconciliation, AR aging, and automated tax invoicing tied to each file.'
      ),
      tag: tr('FacturAPI 4.0 + Bancos', 'FacturAPI 4.0 + Banking'),
    },
    {
      code: tr('02 · MESA DE TRÁFICO MULTIMODAL', '02 · MULTIMODAL TRAFFIC DESK'),
      title: tr('Tablero Master / House BL e ISO 6346', 'Master / House BL & ISO 6346 Board'),
      desc: tr(
        'Monitorea zarpes, arribos, días libres de contenedor, citas en andén y cruces fronterizos desde una sola vista operativa.',
        'Monitor sailings, arrivals, container free-time days, dock appointments, and border crossings from one operational workspace.'
      ),
      tag: tr('Marítimo · Aéreo · Terrestre', 'Ocean · Air · Road'),
    },
    {
      code: tr('03 · INSPECCIONES Y ADUANAS', '03 · INSPECTIONS & CUSTOMS'),
      title: tr('Previos, Evidencia y Bóveda VUCEM', 'Pre-Clearance, Photos & S3 Vault'),
      desc: tr(
        'Resguarda pedimentos comprimidos a 300 DPI bajo 3 MB, actas fotográficas de patio y permisos auditables en AWS S3 por patente.',
        'Store 300 DPI PDF entries under 3 MB, yard photo logs, and auditable permissions inside isolated AWS S3 vaults.'
      ),
      tag: tr('AWS S3 + Compresor < 3 MB', 'AWS S3 + < 3 MB PDF Tool'),
    },
    {
      code: tr('04 · COMERCIAL Y CLIENTE FINAL', '04 · SALES & END CLIENT'),
      title: tr('Cotizador y Tracking Sin Contraseña', 'Quoting & Zero-Login Tracking'),
      desc: tr(
        'Genera propuestas desde tus tarifarios con margen calculado y entrega enlaces de seguimiento geoespacial para reducir llamadas de estatus.',
        'Generate proposals directly from rate cards with built-in markup and deliver live geospatial links to cut status inquiries.'
      ),
      tag: tr('Tarifarios + Enlace Web', 'Rate Cards + Web Link'),
    },
  ];

  return (
    <>
      {/* ===== Beneficios de usar WiseShips ===== */}
      <section className="sec sec--surface" id="why">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Por qué elegir WiseShips', 'Why Choose WiseShips')}</span>
              <h2>
                {tr('El CRM diseñado para', 'The CRM built for')}{' '}
                <span className="serif">{tr('tu forwarder e inspecciones', 'your forwarder & inspection ops')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Plataforma vertical en la nube con equipo interno de ingeniería, soporte directo en horario operativo y módulos adaptables para gestionar embarques y contenedores sin depender de Excel.',
                'Cloud vertical platform with in-house engineering, direct operational support, and adaptable workflows to manage shipments and containers without Excel dependency.'
              )}
            </p>
          </div>

          <div className="why3">
            <div className="why3__media reveal">
              <img
                src={IMAGES.controlTower}
                alt={tr('Centro de control de operaciones logísticas y monitoreo multimodal', 'Logistics operations control tower and multimodal monitoring')}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="why3__badge">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D4FF3F] text-[#111111]" aria-hidden="true">
                  <ShieldCheck size={16} />
                </span>
                <span>
                  <strong>{tr('4 Modos', '4 Modes')}</strong>
                  {tr('Arquitectura SaaS Logística · AWS S3', 'Logistics SaaS Architecture · AWS S3')}
                </span>
              </div>
              <figure className="why3__quote">
                <blockquote>
                  {tr(
                    '“Centraliza cotizaciones, Master/House BL, evidencia en AWS S3 y timbrado CFDI 4.0 + Carta Porte 3.1 en un mismo expediente.”',
                    '“Centralize freight quotes, Master/House BLs, AWS S3 evidence, and automated CFDI 4.0 + Carta Porte billing in a single file.”'
                  )}
                </blockquote>
                <figcaption>{tr('Estándar Operativo WiseShips CRM', 'WiseShips CRM Operational Standard')}</figcaption>
              </figure>
            </div>

            <article className="why3__card why3__card--roi reveal">
              <div className="why3__body">
                <span className="why3__num">01</span>
                <span className="why3__metric">
                  In-House<small>{tr('Ingeniería', 'Engineering')}</small>
                </span>
                <h3>{tr('Desarrolladores Propios y Evolución Continua', 'In-House Developers & Weekly Releases')}</h3>
                <p>
                  {tr(
                    'No te estancas con software genérico: nuestro equipo de desarrollo interno lanza mejoras continuas y construye módulos específicos según la lógica de tu empresa.',
                    'Never get stuck with generic software: our internal engineering team ships weekly improvements and custom modules built around your workflows.'
                  )}
                </p>
              </div>
              <div className="why3__chart" aria-hidden="true">
                <div className="why3__chart-head">
                  <span>{tr('Módulos nativos integrados', 'Integrated native modules')}</span>
                  <span className="why3__tag">
                    <Code2 size={12} />
                    API REST
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-bold text-[#111111]">
                  <span className="rounded-lg border border-[#E5E5E0] bg-white px-2.5 py-1.5">{tr('Cotizador RFQs', 'RFQ Quoting')}</span>
                  <span className="rounded-lg border border-[#E5E5E0] bg-white px-2.5 py-1.5">{tr('Contenedores ISO', 'ISO Containers')}</span>
                  <span className="rounded-lg border border-[#E5E5E0] bg-white px-2.5 py-1.5">{tr('Bóveda AWS S3', 'AWS S3 Vault')}</span>
                  <span className="rounded-lg border border-[#E5E5E0] bg-white px-2.5 py-1.5">FacturAPI 4.0</span>
                </div>
              </div>
            </article>

            <article className="why3__card why3__card--fast reveal d-1">
              <div className="why3__top">
                <span className="why3__metric">
                  4<small>{tr('Modos', 'Modes')}</small>
                </span>
                <span className="why3__num">02</span>
              </div>
              <ol className="why3__steps" aria-label={tr('Etapas de puesta en marcha', 'Onboarding stages')}>
                <li>
                  <b>{tr('Etapa 1', 'Stage 1')}</b>{tr('Diagnóstico', 'Discovery')}
                </li>
                <li>
                  <b>{tr('Etapa 2', 'Stage 2')}</b>{tr('Tarifas', 'Rate Cards')}
                </li>
                <li>
                  <b>{tr('Etapa 3', 'Stage 3')}</b>S3 &amp; SAT
                </li>
                <li className="is-live">
                  <b>{tr('Etapa 4', 'Stage 4')}</b>{tr('En marcha', 'Go Live')}
                </li>
              </ol>
              <h3>{tr('Gestión Completa de Embarques', 'End-to-End Shipment Control')}</h3>
              <p>
                {tr(
                  'Controla contenedores, inspecciones, BLs, aduanas y enlaces para clientes desde un CRM unificado.',
                  'Control containers, cargo inspections, BLs, customs, and shareable client portals from one unified CRM.'
                )}
              </p>
            </article>

            <article className="why3__card why3__card--dark reveal d-2">
              <div className="why3__top">
                <span className="why3__metric">
                  API<small>+S3</small>
                </span>
                <span className="why3__num">03</span>
              </div>
              <ul className="why3__chips">
                <li>
                  <ShieldCheck size={14} aria-hidden="true" />
                  {tr('Bóveda aislada AWS S3', 'Isolated AWS S3 Vault')}
                </li>
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {tr('Módulos hechos a tu medida', 'Custom-engineered modules')}
                </li>
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {tr('Tarifas y clientes privados', 'Private rate sheets & data')}
                </li>
              </ul>
              <h3>{tr('Módulos a la Medida', 'Custom Engineering')}</h3>
              <p>
                {tr(
                  'Diseñamos flujos dedicados para tu mesa de tráfico, inspectores en campo y área financiera.',
                  'We build dedicated workflows for your traffic desk, field inspectors, and finance teams.'
                )}
              </p>
            </article>

            <article className="why3__card why3__card--care reveal">
              <div className="why3__top">
                <span className="why3__metric">{tr('Lun–Vie', 'Mon–Fri')}</span>
                <span className="why3__num">04</span>
              </div>
              <div className="rounded-xl border border-[#E5E5E0] bg-[#FAF9F6] p-3 text-xs text-[#111111] space-y-2 mb-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5C5C56] font-medium">{tr('Horario CDMX', 'CDMX Hours')}</span>
                  <strong className="tabular-nums">9:00 AM – 3:00 PM</strong>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E5E0]">
                  <span className="inline-flex items-center gap-1 text-[#5C5C56] font-medium">
                    <MessageCircle size={12} aria-hidden="true" /> WhatsApp
                  </span>
                  <strong className="tabular-nums">{WHATSAPP_SUPPORT_DISPLAY}</strong>
                </div>
              </div>
              <h3>{tr('Soporte Directo de Ingeniería', 'Direct Engineering Support')}</h3>
              <p>
                {tr(
                  'Acompañamiento técnico con ingenieros en español para configurar tus rutas, plantillas SAT y reportes.',
                  'Bilingual technical onboarding with engineers to configure your trade lanes, billing templates, and custom reports.'
                )}
              </p>
            </article>

            <article className="why3__promise reveal d-1">
              <div className="why3__stamp" aria-hidden="true">
                <b>0</b>
                <span>{tr('hojas Excel', 'Excel sheets')}</span>
              </div>
              <div className="why3__promise-text">
                <span className="why3__note" aria-hidden="true">
                  {tr('empieza hoy', 'start today')}
                  <svg viewBox="0 0 60 40">
                    <path d="M4 8 C 24 4, 44 12, 52 32" />
                    <path d="M42 28 L52 33 L56 22" />
                  </svg>
                </span>
                <h3>{tr('Centraliza cotizaciones, embarques y Carta Porte en una sola plataforma hoy.', 'Centralize quoting, shipments, and compliance billing on one platform today.')}</h3>
                <p>
                  {tr(
                    'Genera tu registro inmediato al panel para explorar la torre de control con tus rutas, o agenda una sesión técnica de 45 minutos para diseñar tu migración desde Excel.',
                    'Create your workspace right now to explore the control tower with your routes, or book a 45-minute technical session to plan your Excel migration.'
                  )}
                </p>
                <ul className="why3__terms">
                  <li>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    {tr('Alta directa al panel', 'Instant workspace signup')}
                  </li>
                  <li>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    {tr('Ingeniería propia bilingüe', 'In-house bilingual engineers')}
                  </li>
                  <li>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    {tr('Módulos a la medida', 'Tailored custom modules')}
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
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
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Soluciones por Área Operativa ===== */}
      <section className="sec" id="testimonials">
        <div className="wrap">
          <div className="sec-head sec-head--center reveal">
            <span className="eyebrow">
              <Compass size={14} aria-hidden="true" />
              {tr('Roles y Permisos por Área', 'Department Roles & Permissions')}
            </span>
            <h2>
              {tr('Diseñado para cada', 'Built for every')}{' '}
              <span className="serif grad-text">{tr('equipo dentro de tu operación', 'team across your operation')}</span>
            </h2>
            <p>
              {tr(
                'Cada área consulta exactamente lo que necesita —sin duplicar archivos de Excel ni compartir contraseñas.',
                'Every department accesses only what it needs — without duplicating spreadsheets or sharing account passwords.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 reveal">
            {OPERATIONAL_AREAS.map((area) => (
              <article
                key={area.code}
                className="rounded-3xl border border-[#E5E5E0] bg-white p-6 flex flex-col justify-between shadow-[0_8px_28px_-20px_rgba(17,17,17,0.12)]"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold tracking-wider text-[#6A8F00] mb-2">
                    <Layers size={12} aria-hidden="true" />
                    {area.code}
                  </span>
                  <h3 className="m-0 text-lg font-bold text-[#111111] tracking-tight mb-2">{area.title}</h3>
                  <p className="m-0 text-[13.5px] leading-relaxed text-[#5C5C56]">{area.desc}</p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#ECECE7] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#111111]">{area.tag}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('use-cases')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#111111] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    {tr('Explorar', 'Explore')} <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
