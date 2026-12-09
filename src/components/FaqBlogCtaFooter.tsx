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
import { IMAGES, type RouteId } from '../data/assets';
import type { ArticleOrDetail } from './Modals';

interface FaqBlogCtaFooterProps {
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

const DEDICATED_VERTICALS: ArticleOrDetail[] = [
  {
    tag: 'Carga Marítima FCL / LCL',
    meta: 'Torre Portuaria · Master BL & Inspecciones Previas',
    title: 'Control de Contenedores, Zarpes e Inspecciones',
    image: IMAGES.portTerminal,
    summary:
      'Centraliza reservas marítimas con navieras globales, inspecciones previas en origen/puerto y días libres de contenedor en Manzanillo, Veracruz o Lázaro Cárdenas sin hojas de Excel.',
    bullets: [
      'Prorrateo automático de conceptos operativos entre Master BL, House BLs e inspecciones',
      'Alertas tempranas de días libres y reportes fotográficos de carga/descarga',
      'Enlaces públicos de tracking marítimo visibles desde cualquier navegador sin contraseña',
    ],
  },
  {
    tag: 'Carga Aérea y Terrestre',
    meta: 'Despacho Prioritario · Guías AWB & Cross-Border',
    title: 'Cotizador Dinámico AWB y Autotransporte',
    image: IMAGES.airFreight,
    summary:
      'Cotiza fletes aéreos urgentes (DHL Express, aerolíneas de carga) y cruces terrestres con cálculo automático de peso cobrable, recargos fuel/security, divisa bloqueada y conversión a embarque en 1 clic.',
    bullets: [
      'Comparativo inmediato entre tarifas de compra de carriers y tarifa comercial',
      'Confirmación automatizada de citas en andén y registro de prueba de entrega (POD)',
      'Generación directa del Complemento Carta Porte vinculado a operador y unidad',
    ],
  },
  {
    tag: 'Aduanas, Inspecciones y S3',
    meta: 'Cumplimiento SAT · FacturAPI 4.0 y Compresión PDF',
    title: 'Expediente Aduanal, Inspecciones y Bóveda S3',
    image: IMAGES.customsWarehouse,
    summary:
      'Organiza pedimentos, actas de inspección, packing lists y facturas en una bóveda AWS S3 compartida por empresa, con compresión automática optimizada para portales aduanales y timbrado CFDI 4.0.',
    bullets: [
      'Compresor PDF automático ajustado a límites de VUCEM y ventanillas portuarias',
      'Timbrado oficial CFDI 4.0 y Carta Porte alimentado sin recaptura desde el embarque',
      'Módulos a la medida desarrollados por nuestro equipo propio con mejoras cada semana',
    ],
  },
];

const FAQS = [
  {
    num: '01',
    q: '¿WiseShips soporta embarques marítimos, aéreos, terrestres e intermodales?',
    a: 'Sí. Todos los modos —marítimo FCL/LCL, aéreo, autotransporte nacional o cruce fronterizo e intermodal— conviven en un mismo tablero en tiempo real.',
  },
  {
    num: '02',
    q: '¿Cómo funciona el timbrado de CFDI 4.0 y Complemento Carta Porte?',
    a: 'WiseShips se conecta nativamente con FacturAPI 4.0 usando plantillas fiscales alimentadas directamente desde los datos del embarque, RFCs y mercancías.',
  },
  {
    num: '03',
    q: '¿Mis clientes necesitan cuenta o contraseña para ver cotizaciones y tracking?',
    a: 'No. Los enlaces de cotizaciones dinámicas, CFDIs y rastreo geoespacial son públicos, seguros y responsivos desde cualquier navegador móvil o escritorio.',
  },
  {
    num: '04',
    q: '¿Podemos mantener nuestros carriers actuales y sistema contable?',
    a: 'Sí. Gestiona carriers como Maersk Line, DHL Express y Kuehne+Nagel junto con cuentas bancarias, bóvedas AWS S3 y webhooks para tu ERP.',
  },
  {
    num: '05',
    q: '¿Tienen desarrolladores propios y crean módulos a la medida para nuestra empresa?',
    a: 'Sí. Somos la única plataforma con equipo interno de desarrolladores propios, lanzamos mejoras y actualizaciones cada semana y desarrollamos módulos específicos a la medida de tu forwarder o empresa de inspecciones.',
  },
];

const BLOG_POSTS: ArticleOrDetail[] = [
  {
    tag: 'Operación',
    meta: '12 Mar, 2026 · 6 min lectura',
    title: '10 Flujos Logísticos que todo Freight Forwarder debe automatizar en 2026',
    image: IMAGES.intermodalHub,
    summary:
      'Desde la cotización multimodal instantánea hasta el timbrado de Carta Porte y la compresión de PDFs en AWS S3, los operadores modernos eliminan cientos de pasos repetitivos entre tráfico y finanzas.',
    bullets: [
      'Conversión instantánea de cotización aprobada a despacho con tarifas de carriers',
      'Enlaces de rastreo geoespacial que reducen 70% los correos de seguimiento',
      'Facturación CFDI 4.0 automática, conciliación bancaria y alertas de cartera vencida',
    ],
  },
  {
    tag: 'Plataforma CRM',
    meta: '28 Feb, 2026 · 5 min lectura',
    title: 'CRM Especializado vs Hojas de Cálculo y TMS Heredados: ¿Cuál escala?',
    image: IMAGES.airFreight,
    summary:
      'Las hojas de cálculo obligan a recapturar BLs, pedimentos y facturas entre portales desconectados. Un CRM nativo multimodal conecta despacho, aduanas y finanzas en un flujo continuo.',
    bullets: [
      'Línea de tiempo multimodal en vivo en lugar de archivos CSV estáticos',
      'Compresión automática de PDFs optimizada para portales aduanales y VUCEM',
      'Margen de rentabilidad por embarque actualizado en USD, MXN y EUR',
    ],
  },
  {
    tag: 'Finanzas y SAT',
    meta: '14 Feb, 2026 · 7 min lectura',
    title: 'Cómo eliminar cuellos de botella en CFDI 4.0 y Carta Porte',
    image: IMAGES.customsWarehouse,
    summary:
      'Conectar cada hito operativo directo a plantillas de FacturAPI 4.0 evita retrasos en timbrado, reduce rechazos fiscales y da visibilidad total sobre el flujo de efectivo.',
    bullets: [
      'Cero recaptura de RFCs, claves de producto SAT o placas de operadores',
      'Seguimiento automático de cuentas por cobrar vencidas multimoneda',
      'Retorno de inversión promedio en 3 a 6 semanas desde la implementación',
    ],
  },
];

export function FaqBlogCtaFooter({ onOpenBooking, onOpenDetail, onNavigate }: FaqBlogCtaFooterProps) {
  return (
    <>
      {/* ===== Apartado de Tools Logísticas Dedicadas ===== */}
      <section className="sec sec--surface" id="tools">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Wrench size={14} aria-hidden="true" />
                WiseShips Tools · Utilerías para Forwarders
              </span>
              <h2>
                Herramientas logísticas <span className="serif grad-text">listas para tu operación</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Usa nuestras utilerías dedicadas para mesas de tráfico, aduanas y cubicación de carga, o actívalas directo
              dentro de tu CRM sin hojas de cálculo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {[
              {
                route: 'tools-glossary' as RouteId,
                url: '/tools/glossary',
                badge: 'GLOSARIO ADUANAL',
                title: 'Glosario Logístico Forwarder',
                desc: 'Consulta términos de MBL/HBL, Incoterms 2020, Carta Porte 3.1, VUCEM, demoras e inspecciones con ejemplos reales.',
                cta: 'Abrir Glosario',
                icon: BookOpen,
                dark: false,
              },
              {
                route: 'tools-cbm-calculator' as RouteId,
                url: '/tools/cbm-calculator',
                badge: 'CUBICACIÓN EN VIVO',
                title: 'Calculadora CBM y Contenedores',
                desc: 'Calcula metros cúbicos, peso cobrable W/M y ocupación exacta en contenedores 20’, 40’ Dry y 40’ High Cube.',
                cta: 'Abrir Calculadora CBM',
                icon: Box,
                dark: true,
              },
              {
                route: 'tools-pdf-compressor' as RouteId,
                url: '/tools/pdf-compressor',
                badge: '300 DPI · EN VIVO',
                title: 'Compresor PDF VUCEM (300 DPI)',
                desc: 'Comprime pedimentos, BLs y actas fotográficas directo en tu navegador a 300 DPI en escala de grises y descarga tu PDF al instante.',
                cta: 'Abrir Compresor PDF',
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
              <span className="eyebrow">CRM Forwarder e Inspecciones</span>
              <h2>
                Infraestructura diseñada para <span className="serif grad-text">cada modalidad logística</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Operaciones marítimas, aéreas, terrestres, empresas de inspecciones, despacho aduanal y control financiero
              en un mismo expediente digital para dejar atrás el Excel.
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
                  Explorar especificaciones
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
                <span className="eyebrow">Especialización Logística Total</span>
                <h3 className="m-0 text-xl md:text-2xl font-bold tracking-tight text-[#111111]">
                  Lo que todo Freight Forwarder necesita para dejar Excel atrás
                </h3>
              </div>
              <button
                type="button"
                className="btn-x btn-x--accent shrink-0"
                onClick={() => onNavigate('signup')}
              >
                Acceso Inmediato al Panel
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  num: '01 · TORRE PORTUARIA',
                  title: 'Master BL, House BL y Demoras',
                  desc: 'Controla reservas, fechas de arribo, días libres de contenedor y alertas críticas en Manzanillo, Veracruz y Lázaro Cárdenas.',
                },
                {
                  num: '02 · COMERCIAL Y TARIFAS',
                  title: 'Cotizador Multi-Carrier',
                  desc: 'Compara compra de navieras y aerolíneas contra venta en USD, MXN o EUR y envía propuestas con link compartible en segundos.',
                },
                {
                  num: '03 · EXPERIENCIA CLIENTE',
                  title: 'Tracking en Vivo sin Contraseña',
                  desc: 'Elimina los correos y llamadas de “¿dónde viene mi carga?” entregando un mapa geoespacial vivo con la marca de tu empresa.',
                },
                {
                  num: '04 · CUMPLIMIENTO Y P&L',
                  title: 'Bóveda S3, VUCEM y CFDI 4.0',
                  desc: 'Comprime pedimentos automáticamente, timbra Carta Porte desde el expediente y conoce tu rentabilidad real por embarque.',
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
              <span className="eyebrow">Ingeniería Propia · Desarrollo a la Medida</span>
              <h2>
                ¿Requieres un módulo o <span className="serif grad-text">automatización? ¡La hacemos!</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Si tu forwarder o empresa de inspecciones necesita un flujo especial, reporte aduanal o conexión externa,
              nuestro equipo propio de desarrolladores lo construye dentro de tu CRM con entregas semanales.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_0.92fr] gap-5 items-stretch">
            {/* Ejemplos de módulos y automatizaciones a la medida */}
            <div className="min-w-0 reveal rounded-[20px] border border-[rgba(17,17,17,0.12)] bg-[#FAF9F6] p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[rgba(17,17,17,0.08)]">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                    <Layers size={15} aria-hidden="true" />
                    Ejemplos reales construidos para clientes
                  </span>
                  <span className="rounded-full border border-[rgba(17,17,17,0.12)] bg-white px-3 py-1 text-[11px] font-bold text-[#55554F]">
                    Actualizaciones cada semana
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    {
                      tag: 'AUTOMATIZACIÓN PORTUARIA',
                      title: 'Alertas de Días Libres y Previos',
                      desc: 'Dispara avisos automáticos por WhatsApp y correo antes de vencer demoras en Manzanillo, Veracruz o Lázaro Cárdenas.',
                      topic: 'Módulo a la medida: Alertas de Días Libres y Previos',
                    },
                    {
                      tag: 'MÓDULO DE INSPECCIONES',
                      title: 'App Checklist y Actas con Fotos',
                      desc: 'Tus inspectores suben evidencias desde bodega o puerto y el CRM genera el reporte PDF con folio y sello para tu cliente.',
                      topic: 'Módulo a la medida: Portal y Actas de Inspección en Campo',
                    },
                    {
                      tag: 'INTEGRACIÓN CONTABLE / ERP',
                      title: 'Conexión Directa con tu ERP y Bancos',
                      desc: 'Sincroniza pólizas, cuentas por pagar/cobrar y timbrado CFDI 4.0 hacia CONTPAQi, SAP, NetSuite u Odoo sin recaptura.',
                      topic: 'Automatización: Conector ERP y Conciliación Bancaria',
                    },
                    {
                      tag: 'COMISIONES Y TARIFEROS',
                      title: 'Reglas de Márgenes y Reparto BL',
                      desc: 'Calcula comisiones por ejecutivo, prorrateo automático entre Master/House BL y tarifas preferenciales por importador.',
                      topic: 'Módulo a la medida: Reglas de Comisiones y Prorrateo BL',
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
                        Solicitar módulo similar
                        <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(17,17,17,0.08)] flex flex-wrap items-center justify-between gap-2 text-xs text-[#55554F]">
                <span>¿Tu operación tiene una regla distinta o un archivo complejo en Excel?</span>
                <strong className="text-[#111111]">Lo diseñamos directo con tu equipo operativo.</strong>
              </div>
            </div>

            {/* Tarjeta oscura de ingeniería dedicada */}
            <div className="min-w-0 reveal d-1 rounded-[20px] bg-[#111111] text-white p-6 md:p-8 flex flex-col justify-between shadow-[0_24px_60px_-28px_rgba(17,17,17,0.45)]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4FF3F]/40 bg-[#D4FF3F]/15 px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#D4FF3F]">
                  <Code2 size={13} aria-hidden="true" />
                  DESARROLLADORES PROPIOS IN-HOUSE
                </span>

                <h3 className="mt-5 mb-2.5 text-2xl md:text-[1.75rem] font-bold leading-tight text-white">
                  Cuéntanos qué automatización necesitas y la construimos para ti.
                </h3>
                <p className="text-sm leading-relaxed text-white/75 mb-6">
                  Olvídate de esperar meses por un proveedor externo. Contáctanos o agenda una reunión técnica para
                  revisar tu flujo y sumarlo al plan semanal de entregas.
                </p>

                <ol className="m-0 p-0 list-none grid gap-3 mb-7">
                  {[
                    {
                      step: '01',
                      title: 'Sesión Técnica de 45 min',
                      sub: 'Revisamos tu proceso manual en Excel, aduanas o facturación.',
                    },
                    {
                      step: '02',
                      title: 'Diseño del Módulo y Reglas',
                      sub: 'Definimos pantallas, alertas, permisos por rol e integraciones API.',
                    },
                    {
                      step: '03',
                      title: 'Entrega Semanal Continua',
                      sub: 'Liberamos el módulo directo en tu espacio sin detener tu operación.',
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
                  Agendar Diagnóstico
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
                >
                  Contáctanos
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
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
              alt="Equipo de coordinación multimodal en torre de control logística"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <img
              src={IMAGES.customsWarehouse}
              alt="Centro de inspecciones y almacén fiscal para freight forwarders"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="story2__since">
              <b>2019</b>Nacido dentro de operaciones reales de Freight Forwarders
            </div>
            <div className="story2__chip" aria-hidden="true">
              <span className="ico">
                <GitBranch size={18} />
              </span>
              <span>
                <b>52 entregas</b>de mejora al año
              </span>
            </div>
          </div>

          <div className="reveal d-1">
            <span className="eyebrow">
              <Users size={14} aria-hidden="true" />
              Sobre WiseShips · El CRM Logístico #1
            </span>
            <h2>
              WiseShips nació de la necesidad real de los <span className="serif grad-text">Freight Forwarders</span>
            </h2>
            <p className="lead-text">
              Las empresas forwarders y de inspecciones perdían clientes, tiempo y márgenes por operar entre hojas de
              Excel, correos sueltos y seguimientos manuales de contenedores. Creamos un CRM logístico dedicado para
              centralizar embarques, cotizaciones, clientes y CFDI 4.0 desde el día uno.
            </p>
            <p className="mt-3 text-[0.96rem] leading-relaxed text-[#55554F]">
              Mientras otros sistemas genéricos tardan meses y no entienden un Master BL o un previo aduanal, nuestro
              equipo propio de desarrolladores impulsa nuevas funciones cada semana para que tu forwarder crezca sin
              fricción.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() => onNavigate('signup')}
              >
                Generar Acceso Inmediato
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
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 border-0 bg-transparent px-2 py-2 text-xs font-extrabold uppercase tracking-wider text-[#111111] underline decoration-[#D4FF3F] decoration-2 underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                Historia completa
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>

            <div className="story2__stats">
              <div>
                <b>200+</b>Forwarders activos
              </div>
              <div>
                <b>100%</b>Libre de Excel
              </div>
              <div>
                <b>52/año</b>Mejoras propias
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
              <span className="eyebrow">Preguntas Frecuentes</span>
              <h2>
                Resolvemos tus <span className="serif">dudas</span>
              </h2>
              <p>Todo lo que necesitas saber antes de centralizar tu operación en WiseShips.</p>

              <div className="help-card">
                <div className="help-card__top">
                  <span className="help-card__avatars" aria-hidden="true">
                    <span className="person__av av-a">SM</span>
                    <span className="person__av av-b">DC</span>
                    <span className="person__av av-c">ER</span>
                  </span>
                  <span className="help-card__status">
                    <span className="dot" />
                    En línea ahora
                  </span>
                </div>
                <h3>¿Tienes otra pregunta?</h3>
                <p>Habla directo con un especialista en CRM Forwarder. Tiempo promedio de respuesta: 2 horas.</p>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('book-call')}
                >
                  Agendar Diagnóstico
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
              <span className="eyebrow">Desde Nuestro Blog</span>
              <h2>
                Guías prácticas sobre <span className="serif grad-text">carga y automatización</span>
              </h2>
            </div>
            <p className="reveal d-1">Manuales operativos, guías CFDI 4.0 y métricas reales de +200 agencias logísticas.</p>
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
          {/* Bloque de Urgencia Operativa (Neuroventa: Efecto antes/después inmediato) */}
          <div className="mb-8 md:mb-10 grid grid-cols-1 md:grid-cols-3 gap-4 reveal">
            {[
              {
                step: '01 · Hoy en minutos',
                title: 'Registro inmediato al panel',
                desc: 'Creas tu cuenta con tu empresa o RFC y emites tu primera cotización con link compartible en segundos.',
              },
              {
                step: '02 · Primeros 7 días',
                title: 'Cero carpetas y cero recaptura',
                desc: 'Centralizas BLs, alertas de días libres, bóveda AWS S3 y guías FedEx/Estafeta/DHL sin perseguir chats.',
              },
              {
                step: '03 · Cada semana',
                title: 'Tu ventaja competitiva crece',
                desc: 'Nuestro equipo propio libera mejoras semanales y construye módulos a tu medida sin frenar tu tráfico.',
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
              <span className="eyebrow">Decisión Hoy · Registro Inmediato o Diagnóstico 1-a-1</span>
              <h2>
                No regales un cliente más por <span className="serif">seguir en Excel</span>
              </h2>
              <p>
                Tu competencia ya cotiza en 10 segundos y entrega tracking en vivo sin contraseña. Genera tu acceso
                inmediato al panel hoy o agenda tu diagnóstico operativo para dejar atrás las hojas de cálculo esta
                misma semana.
              </p>
              <div className="cta__actions">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('signup')}
                >
                  Generar Acceso Inmediato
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

                <button
                  type="button"
                  aria-label="Generar registro inmediato en WiseShips"
                  className="spin-badge cursor-pointer border-0"
                  onClick={() => onNavigate('signup')}
                >
                  <svg viewBox="0 0 128 128" aria-hidden="true">
                    <defs>
                      <path id="ctaBadge" d="M64,64 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
                    </defs>
                    <text>
                      <textPath href="#ctaBadge">ACCESO INMEDIATO • DEJA EL EXCEL HOY • </textPath>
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
                  Registro inmediato al panel · listo en minutos
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  Desarrolladores propios · mejoras cada semana
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  Migración guiada desde hojas de cálculo
                </li>
              </ul>
            </div>

            <div className="cta__book">
              <div className="cta__book-head">
                <span className="person__av av-b" aria-hidden="true">
                  DC
                </span>
                <span>
                  <b>Diagnóstico en vivo · Ingeniería &amp; CRM</b>Especialista en Freight Forwarders e Inspecciones
                </span>
              </div>
              <span className="cta__label">Qué resolveremos en tu diagnóstico de 45 minutos</span>
              <ol className="cta__agenda">
                <li>
                  <span className="cta__time">15 min</span>
                  <span>
                    <b>Auditoría de fugas en Excel</b>Detectamos dónde pierdes clientes, horas y demoras portuarias
                  </span>
                </li>
                <li>
                  <span className="cta__time">15 min</span>
                  <span>
                    <b>Cotizador, Tracking e Inspecciones</b>Plan en vivo para responder cotizaciones en 10 segundos
                  </span>
                </li>
                <li>
                  <span className="cta__time">15 min</span>
                  <span>
                    <b>Módulos a la Medida y Migración</b>Ruta exacta para activar tu operación sin frenar tus cargas
                  </span>
                </li>
              </ol>
              <div className="cta__gift">
                <span className="ico ico--accent">
                  <FileText size={18} aria-hidden="true" />
                </span>
                <span>
                  <b>Acceso directo incluido</b>Hoja de ruta para dejar Excel + activación de cuenta empresarial
                </span>
              </div>
              <div className="cta__avail">
                <span className="dot" />Horarios abiertos esta semana · Respuesta inmediata
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Marquee Final ===== */}
      <button
        type="button"
        aria-label="Generar registro inmediato al panel WiseShips"
        className="big-marquee w-full border-0 bg-transparent text-left cursor-pointer"
        onClick={() => onNavigate('signup')}
      >
        <span className="marquee" aria-hidden="true">
          {[0, 1].map((loop) => (
            <span className="marquee__track" key={loop}>
              <span>Deja atrás el Excel · Genera tu Acceso Hoy</span>
              <Sparkles size={44} className="big-star" />
              <span>Registro Inmediato al Panel WiseShips</span>
              <Sparkles size={44} className="big-star" />
            </span>
          ))}
        </span>
      </button>
    </>
  );
}
