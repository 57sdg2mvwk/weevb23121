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

const TIMELINE = [
  {
    year: '2019',
    stat: 'Origen en puerto',
    desc: 'Detectamos el desgaste real de mesas de tráfico atrapadas entre hojas de Excel y correos sin trazabilidad.',
    icon: Anchor,
  },
  {
    year: '2021',
    stat: 'Cotizador Multimodal',
    desc: 'Lanzamos el motor comercial de tarifas FCL, LCL, Aéreo y Terrestre con conversión directa a embarque.',
    icon: Layers,
  },
  {
    year: '2023',
    stat: 'CFDI 4.0 Nativo',
    desc: 'Conectamos prefacturación y timbrado CFDI 4.0 con complemento Carta Porte directamente desde cada expediente.',
    icon: Receipt,
  },
  {
    year: '2025',
    stat: 'Tracking & AWS S3',
    desc: 'Integramos seguimiento de contenedores ISO 6346, actas de inspección en campo y bóveda documental VUCEM.',
    icon: Container,
  },
  {
    year: '2026',
    stat: 'Ingeniería Dedicada',
    desc: 'Plataforma consolidada para forwarders e inspectores con mejoras semanales y módulos a la medida.',
    icon: Rocket,
  },
];

const VALUES = [
  {
    num: '01',
    title: 'Diseñado para Tráfico Real',
    desc: 'Cada vista responde a flujos de Master BL, House BL, contenedores, demoras e inspecciones en patio.',
    icon: TrendingUp,
  },
  {
    num: '02',
    title: 'Ingeniería Propia Semanal',
    desc: 'Equipo de desarrollo interno dedicado exclusivamente a comercio exterior con entregas cada semana.',
    icon: CheckCheck,
  },
  {
    num: '03',
    title: 'Velocidad Comercial',
    desc: 'Cotiza con márgenes bloqueados antes que la competencia y evita que el importador enfríe la carga.',
    icon: Lightbulb,
  },
  {
    num: '04',
    title: 'Aislamiento y Cifrado S3',
    desc: 'Tarifarios confidenciales, pedimentos y comprobantes fiscales aislados por razón social y RFC.',
    icon: ShieldCheck,
  },
  {
    num: '05',
    title: 'Módulos a la Medida',
    desc: 'Adaptamos reglas de aprobación, reportes financieros o actas de inspección según tu operación exacta.',
    icon: Code2,
  },
  {
    num: '06',
    title: 'Cero Recaptura en Excel',
    desc: 'De la cotización aprobada al expediente operativo y la factura timbrada sin volver a capturar datos.',
    icon: Wand2,
  },
];

const ARCHITECTURE_PILLARS = [
  {
    num: '01',
    tag: 'Comercial · FCL / LCL / AIR / FTL',
    title: 'Mesa Comercial y Cotizador Multimodal',
    summary:
      'Centraliza costos de navieras, aerolíneas, autotransporte y despacho aduanal para emitir cotizaciones con margen protegido en segundos.',
    specs: [
      'Tarifarios vigentes por puerto, ruta y naviera',
      'Link interactivo de aprobación para el importador',
      'Conversión inmediata de cotización a expediente activo',
    ],
    icon: Layers,
  },
  {
    num: '02',
    tag: 'Tráfico · ISO 6346 & Inspecciones',
    title: 'Torre de Control de Embarques y Patio',
    summary:
      'Visibilidad puntual por contenedor, BL o guía aérea con alertas tempranas de días libres, demoras, almacenajes y actas de inspección.',
    specs: [
      'Validación de contenedores ISO 6346 y tracking público',
      'Control de días libres en puerto y semáforo crítico',
      'Checklist y evidencia fotográfica de inspecciones en vivo',
    ],
    icon: Container,
  },
  {
    num: '03',
    tag: 'Documental · AWS S3 & VUCEM',
    title: 'Bóveda Aduanal y Expediente Único',
    summary:
      'Adiós carpetas regadas en escritorios o chats. Cada embarque resguarda Master/House BL, pedimentos, packing lists y actas comprimidas.',
    specs: [
      'Compresión automática lista para portal VUCEM',
      'Permisos granulares por rol (Comercial, Tráfico, Finanzas)',
      'Bitácora de auditoría sobre cada carga y descarga',
    ],
    icon: FileCheck2,
  },
  {
    num: '04',
    tag: 'Fiscal · SAT CFDI 4.0',
    title: 'Rentabilidad Real y Facturación Carta Porte',
    summary:
      'Controla ingresos, costos por proveedor y utilidad neta por operación sin conciliar múltiples libros de cálculo al cierre de mes.',
    specs: [
      'Prefacturación automática desde el cierre de embarque',
      'Timbrado CFDI 4.0 y Complemento Carta Porte',
      'Control de cuentas por cobrar, anticipos y saldos',
    ],
    icon: Receipt,
  },
];

const OPERATIONAL_STANDARDS = [
  {
    kicker: 'Desarrollo In-House',
    title: 'Ingeniería propia sin intermediarios',
    desc: 'No dependemos de proveedores externos ni consultoras genéricas. Nuestro equipo técnico desarrolla mejoras semanales y responde directo a las necesidades del forwarder.',
    points: ['52 ciclos de mejora al año', 'Soporte técnico directo con ingeniería'],
    icon: Code2,
  },
  {
    kicker: 'Implementación Controlada',
    title: 'Migración desde Excel sin detener cargas',
    desc: 'Importamos clientes, tarifarios y embarques abiertos en fases claras para que tráfico, inspecciones y administración adopten el CRM sin frenar despachos diarios.',
    points: ['Acompañamiento de onboarding incluido', 'Módulos adaptables a tu flujo'],
    icon: Building2,
  },
  {
    kicker: 'Seguridad Empresarial',
    title: 'Confidencialidad absoluta de tus tarifas y clientes',
    desc: 'Infraestructura aislada por RFC y razón social con cifrado TLS 1.3 en tránsito y AES-256 en reposo sobre AWS S3, con respaldos automáticos continuos.',
    points: ['Aislamiento lógico por empresa', 'Bitácora de accesos y permisos'],
    icon: Lock,
  },
];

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
  return (
    <>
      <PageBanner
        word="NOSOTROS"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Sobre WiseShips' }]}
        titleLead="Nacimos para el"
        titleScribble="Freight Forwarder"
        lead="WiseShips nació dentro de operaciones de carga internacional para darle a forwarders y empresas de inspecciones control total de embarques, contenedores, expedientes y rentabilidad sin depender de Excel."
        primaryButton={{
          label: 'Agendar Llamada',
          onClick: () => onOpenBooking('Agendar llamada estratégica: Conocer WiseShips CRM'),
        }}
        secondaryButton={{
          label: 'Activar Plataforma',
          route: 'signup',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--album reveal d-2" aria-hidden="true">
            <figure className="album__pic album__pic--a">
              <img
                src={IMAGES.portTerminal}
                alt="Terminal marítima internacional operando buques portacontenedores"
                referrerPolicy="no-referrer"
              />
              <figcaption>Manzanillo · 2019</figcaption>
            </figure>
            <figure className="album__pic album__pic--b">
              <img
                src={IMAGES.controlTower}
                alt="Torre de control de tráfico logístico en tiempo real"
                referrerPolicy="no-referrer"
              />
              <figcaption>Tracking + S3 · 2023</figcaption>
            </figure>
            <figure className="album__pic album__pic--c">
              <img
                src={IMAGES.airFreight}
                alt="Operación de carga aérea internacional en pista"
                referrerPolicy="no-referrer"
              />
              <figcaption>Forwarder CRM · 2026</figcaption>
            </figure>
            <span className="album__stamp">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="albumRing" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text>
                  <textPath href="#albumRing">DESDE 2019 • WISESHIPS CRM • FORWARDERS • </textPath>
                </text>
              </svg>
              <b>7</b>
              <small>años</small>
            </span>
            <div className="album__note">
              <b>100%</b>enfocados en operación forwarder e inspecciones
            </div>
            <span className="pbv__note pbv__note--album">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              origen logístico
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
              alt="Centro de coordinación multimodal en torre de control"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <img
              src={IMAGES.customsWarehouse}
              alt="Almacén fiscal y centro de inspección logística"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="story2__since">
              <b>2019</b>Diseñado desde operaciones reales de carga y aduana
            </div>
            <div className="story2__chip" aria-hidden="true">
              <span className="ico">
                <GitBranch size={18} />
              </span>
              <span>
                <b>52 ciclos</b>de mejora al año
              </span>
            </div>
          </div>

          <div className="reveal d-1">
            <span className="eyebrow">
              <Anchor size={14} aria-hidden="true" />
              Por qué existe WiseShips
            </span>
            <h2>
              Un CRM construido para la <span className="serif">realidad del forwarder</span>
              <HeadNote text="cero excel" />
            </h2>
            <p className="lead-text">
              Los ERP genéricos no entienden días libres en puerto, contenedores ISO 6346, House BL, inspecciones en
              patio ni Carta Porte. Y operar con hojas de Excel y chats desconectados cuesta clientes y margen cada día.
            </p>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[#5C5C56]">
              Construimos una plataforma vertical dedicada al 100% a agencias de carga y empresas de inspección:
              cotizador multimodal con link compartible, seguimiento de contenedores en vivo, expediente aislado en AWS S3
              y facturación CFDI 4.0 bajo un mismo tablero.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() => onOpenBooking('Agendar llamada: Diagnóstico para dejar Excel en mi Forwarder')}
              >
                Agendar Llamada
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
              <button
                type="button"
                className="btn-x btn-x--ghost"
                onClick={() => onNavigate('signup')}
              >
                Registrar mi Forwarder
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
                <b>7+</b>Años en logística
              </div>
              <div>
                <span className="ic" aria-hidden="true">
                  <Users size={20} />
                </span>
                <b>200+</b>Empresas activas
              </div>
              <div>
                <span className="ic" aria-hidden="true">
                  <Globe size={20} />
                </span>
                <b>4 modos</b>Mar · Air · Ter · Insp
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
              Propósito Operativo
            </span>
            <h2>
              Misión y <span className="serif">visión</span>
            </h2>
          </div>

          <div className="mvx">
            <article className="mvx__card reveal">
              <div className="mvx__top">
                <span className="tag-num">01</span>
                <h3 className="mvx__label m-0">Nuestra Misión</h3>
              </div>
              <p className="mvx__text">
                Convertir la operación multimodal en un flujo <span className="serif">claro, rentable y auditable</span>{' '}
                para cada equipo forwarder.
              </p>
              <ul className="mvx__pillars">
                <li>
                  <span className="ico">
                    <Wand2 size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Adopción directa</b>Operando en semanas sin proyectos interminables de consultoría.
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <Tag size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Desarrollo propio</b>Mejoras continuas cada semana y módulos diseñados a tu medida.
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <TrendingUp size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Rentabilidad visible</b>Utilidad real por embarque, proveedor e inspección sin Excel.
                  </span>
                </li>
              </ul>
            </article>

            <div className="mvx__media reveal d-1">
              <img
                src={IMAGES.dispatchDesk}
                alt="Mesa de tráfico forwarder gestionando embarques multimodales y documentos"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <span className="mvx__est" aria-hidden="true">
                <b>2019</b>Fund.
              </span>
              <p className="mvx__quote">
                “El sistema absorbe el seguimiento repetitivo para que tu mesa de tráfico cierre más carga y evite
                demoras.”
                <span>Arquitectura de Producto · WiseShips</span>
              </p>
            </div>

            <article className="mvx__card mvx__card--dark reveal d-2">
              <div className="mvx__top">
                <span className="tag-num">02</span>
                <h3 className="mvx__label m-0">Nuestra Visión</h3>
              </div>
              <p className="mvx__text">
                Que tus coordinadores dediquen su jornada a <span className="serif">clientes y estrategia</span>, no a
                perseguir archivos en correos.
              </p>
              <div className="mvx__donuts">
                <div className="mvx__donut">
                  <span className="mvx__ring mvx__ring--before">
                    <b>60%</b>
                  </span>
                  <span>
                    tiempo en captura manual
                    <br />
                    <em>Con Excel</em>
                  </span>
                </div>
                <div className="mvx__donut">
                  <span className="mvx__ring mvx__ring--after">
                    <b>15%</b>
                  </span>
                  <span>
                    tiempo en captura manual
                    <br />
                    <em>Con WiseShips</em>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Arquitectura Operativa para Forwarders (Sin Equipo Ficticio) ===== */}
      <section className="sec sec--surface" id="architecture">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Layers size={14} aria-hidden="true" />
                Plataforma Especializada
              </span>
              <h2>
                Cuatro pilares diseñados para <span className="serif">operaciones forwarder</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Cada módulo resuelve un cuello de botella concreto entre mesa comercial, tráfico, inspecciones, bóveda
              documental y administración fiscal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ARCHITECTURE_PILLARS.map((pillar, idx) => {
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
                    <span className="text-[12px] font-semibold text-[#6B6B65]">Incluido en el CRM</span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDetail({
                          tag: pillar.tag,
                          title: pillar.title,
                          meta: 'Arquitectura WiseShips Forwarder CRM',
                          summary: pillar.summary,
                          bullets: pillar.specs,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#111111] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                    >
                      Ver alcance operativo
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Trayectoria ===== */}
      <section className="sec" id="journey">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <GitBranch size={14} aria-hidden="true" />
                Evolución del Producto
              </span>
              <h2>
                Siete años iterando sobre <span className="serif">flujos reales</span>
                <HeadNote text="y creciendo" />
              </h2>
            </div>
            <p className="reveal d-1">
              Cada etapa sumó capacidades exigidas por operadores marítimos, aéreos, terrestres y de inspección.
            </p>
          </div>

          <ol className="growth reveal">
            {TIMELINE.map((item) => {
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
              Criterios de Diseño
            </span>
            <h2>
              Principios que <span className="serif">nos definen</span>
            </h2>
            <HeadNote text="sin rodeos" />
          </div>

          <div className="values">
            {VALUES.map((val, idx) => {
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

      {/* ===== Indicadores Operativos ===== */}
      <section className="sec--tight" aria-label="Indicadores operativos de WiseShips">
        <div className="wrap">
          <div className="stats-band">
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={25000} />
                <em>+</em>
              </span>
              Horas Ahorradas en Tráfico
            </div>
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={200} />
                <em>+</em>
              </span>
              Forwarders e Inspecciones
            </div>
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={52} />
              </span>
              Actualizaciones al Año
            </div>
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={99.9} />
                <em>%</em>
              </span>
              Disponibilidad S3 y CRM
            </div>
          </div>
        </div>
      </section>

      {/* ===== Garantías Técnicas y Cobertura Corredores (Sin Premios Falsos) ===== */}
      <section className="sec" id="standards">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <ShieldCheck size={14} aria-hidden="true" />
                Respaldo Tecnológico
              </span>
              <h2>
                Compromiso técnico con tu <span className="serif">operación diaria</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Sin adornos comerciales: ingeniería propia, migración ordenada desde Excel y resguardo confidencial de tus
              tarifas y expedientes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {OPERATIONAL_STANDARDS.map((std, idx) => {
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
                Corredores y Aduanas Compatibles
              </span>
              <p className="m-0 text-[0.92rem] text-slate-300">
                Configurado para flujos de importación y exportación marítima, aérea, fronteriza e inspección.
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
        kicker="Control total para tu forwarder o empresa de inspecciones"
        heading="Agenda una sesión de 45 minutos y deja atrás el Excel"
        description="Te mostramos en vivo cómo operar cotizaciones, embarques, contenedores, bóveda S3 y CFDI 4.0 con tus flujos reales."
        primaryLabel="Agendar Llamada"
        onPrimaryClick={() => onOpenBooking('Agendar llamada estratégica: WiseShips CRM')}
        secondaryMode="booking"
        secondaryLabel="Registrar mi Empresa"
        onSecondaryClick={() => onNavigate('signup')}
        perks={['Desarrolladores propios', 'Actualizaciones cada semana', 'Módulos a la medida']}
        chat={{
          avatar: 'WS',
          name: 'Arquitectura Forwarder · WiseShips',
          status: 'Lun–Vie 9:00 AM – 3:00 PM CDMX',
          msg1: '¿Qué parte de tus embarques o inspecciones sigue dependiendo de hojas de cálculo?',
          msgMe: 'Cotizaciones FCL/Aéreas, control de demoras y el timbrado Carta Porte.',
          msg2: 'En 45 minutos revisamos tu flujo actual y cómo migrarlo paso a paso sin frenar tráfico.',
        }}
        badgeText="AGENDAR LLAMADA • DEJAR EXCEL • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Agendar llamada operativa de 45 minutos')} />
    </>
  );
}
