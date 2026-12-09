import { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Copy,
  Cpu,
  Globe,
  Layers,
  Mail,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Ship,
  Sparkles,
  Users,
} from 'lucide-react';
import { JOBS_EMAIL, type RouteId } from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  BigMarqueeBanner,
  Cta2Banner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface CareersPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

type RoleDepartment = 'all' | 'Ingeniería' | 'Producto' | 'Operaciones';

interface RoleOpening {
  id: string;
  num: string;
  department: Exclude<RoleDepartment, 'all'>;
  title: string;
  modality: string;
  type: string;
  focus: string;
  summary: string;
  stack: string[];
  responsibilities: string[];
  profile: string[];
}

const HERO_TRACKS = [
  {
    icon: Code2,
    title: 'Ingeniería & Conectores API',
    desc: 'React, TypeScript, Node.js, AWS S3, CFDI 4.0 y paqueterías',
    meta: '3 vacantes',
    highlight: true,
  },
  {
    icon: Layers,
    title: 'Producto & Diseño UI/UX',
    desc: 'Tableros operativos, cotizador multimodal y portales B2B',
    meta: '1 vacante',
    highlight: false,
  },
  {
    icon: Ship,
    title: 'Implementación Freight & Éxito',
    desc: 'Onboarding para forwarders, aduanas e inspecciones en puerto',
    meta: '2 vacantes',
    highlight: false,
  },
];

const CULTURE_VALUES = [
  {
    num: '01',
    icon: Rocket,
    icoClass: 'ico--c1',
    title: 'Impacto en operación real',
    desc: 'Cada módulo que lanzamos reemplaza hojas de Excel, pizarrones y captura repetida en forwarders reales.',
  },
  {
    num: '02',
    icon: Code2,
    icoClass: 'ico--c2',
    title: 'Propiedad técnica total',
    desc: 'Diseñamos, construimos y desplegamos en casa sin intermediarios ni juntas interminables.',
  },
  {
    num: '03',
    icon: Ship,
    icoClass: 'ico--c3',
    title: 'Criterio logístico profundo',
    desc: 'Entendemos el día a día de un BL, un pedimento, un previo en puerto, una guía ZPL o un CFDI 4.0.',
  },
  {
    num: '04',
    icon: Layers,
    icoClass: 'ico--c4',
    title: 'Iteración semanal continua',
    desc: 'Escuchamos a usuarios en mesa de tráfico y publicamos mejoras útiles todas las semanas.',
  },
  {
    num: '05',
    icon: Globe,
    icoClass: 'ico--c5',
    title: 'Flexibilidad con enfoque',
    desc: 'Operación remota en LATAM con coordinación cercana en horario CDMX y espacios colaborativos.',
  },
  {
    num: '06',
    icon: Mail,
    icoClass: 'ico--c6',
    title: 'Contacto humano directo',
    desc: `Sin bots ni filtros automáticos: cada perfil enviado a ${JOBS_EMAIL} lo revisa directo el equipo.`,
  },
];

const TEAM_TRACKS = [
  {
    num: '01',
    kicker: 'Ingeniería · Full-Stack & APIs',
    title: 'Arquitectura CRM, Carriers y Cumplimiento SAT',
    desc: 'Construyes los servicios centrales que operan cotizaciones multimodales, expedientes S3, timbrado CFDI 4.0 y generación de guías FedEx, Estafeta y DHL.',
    icon: Code2,
    icoClass: 'ico--c1',
    dark: false,
    points: [
      'TypeScript estricto en frontend React y servicios Node.js',
      'Integración directa con APIs de paqueterías y FacturAPI',
      'Control documental cifrado en AWS S3 y validación ISO 6346',
    ],
  },
  {
    num: '02',
    kicker: 'Producto · Diseño de Sistemas B2B',
    title: 'Flujos Limpios para Operaciones Complejas',
    desc: 'Traducimos procesos densos de tráfico marítimo, aéreo, terrestre y bodega en pantallas claras que reducen clics y errores humanos desde el día uno.',
    icon: Layers,
    icoClass: 'ico--c2',
    dark: false,
    points: [
      'Sistema visual coherente con contraste alto y foco operativo',
      'Calculadoras CBM, cubaje 3D y aprobación de tarifas en línea',
      'Iteración continua junto a mesas de tráfico e importadores',
    ],
  },
  {
    num: '03',
    kicker: 'Operaciones · Freight & Éxito',
    title: 'Acompañamiento Directo a Forwarders e Inspectores',
    desc: 'Guías la transición de agencias de carga que migran de hojas de cálculo hacia una operación digital ordenada y auditable en pocas semanas.',
    icon: Ship,
    icoClass: 'ico--c3',
    dark: true,
    points: [
      'Levantamiento de tarifarios, rutas y reglas comerciales reales',
      'Capacitación práctica por áreas: Comercial, Tráfico y Finanzas',
      'Soporte humano ágil sin guiones rígidos ni tickets eternos',
    ],
  },
];

const CAREERS_HIGHLIGHTS = [
  {
    num: '01',
    icon: Globe,
    icoClass: 'ico--c1',
    label: 'Remoto LATAM / CDMX',
    title: 'Modalidad flexible alineada a zona horaria centro con espacios para trabajar sin interrupciones.',
  },
  {
    num: '02',
    icon: Cpu,
    icoClass: 'ico--c2',
    label: 'Tecnología Moderna',
    title: 'TypeScript, React, Node.js, AWS S3, Playwright e integraciones reales con paqueterías y SAT.',
  },
  {
    num: '03',
    icon: Users,
    icoClass: 'ico--c4',
    label: 'Trato Sin Capas',
    title: 'Comunicación directa con ingeniería y dirección de producto para tomar decisiones ágiles.',
  },
  {
    num: '04',
    icon: Compass,
    icoClass: 'ico--c3',
    label: 'Desarrollo Real',
    title: 'Crecimiento basado en criterio técnico, ownership de módulos y mejora continua del producto.',
  },
];

const ROLE_OPENINGS: RoleOpening[] = [
  {
    id: 'fullstack-ts',
    num: '01',
    department: 'Ingeniería',
    title: 'Desarrollador(a) Full-Stack TypeScript (React + Node.js)',
    modality: 'Remoto LATAM / Híbrido CDMX',
    type: 'Tiempo completo',
    focus: 'Módulos CRM & Tarifarios',
    summary:
      'Construye nuevos módulos del CRM multimodal: tarifarios, tableros de embarques, integración de carriers y flujos en tiempo real.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST / Webhooks'],
    responsibilities: [
      'Diseñar e implementar interfaces operativas de alta legibilidad para mesas de tráfico y almacén',
      'Construir servicios backend confiables para sincronización de estatus, cotizaciones y expedientes',
      'Colaborar semanalmente en despliegues incrementales junto a producto y operaciones',
    ],
    profile: [
      'Experiencia sólida construyendo aplicaciones web en producción con TypeScript y React',
      'Criterio limpio en arquitectura de datos, validaciones y rendimiento de UI',
      'Interés genuino en software B2B, logística internacional o automatización operativa',
    ],
  },
  {
    id: 'integrations-api',
    num: '02',
    department: 'Ingeniería',
    title: 'Ingeniero(a) de Integraciones Logísticas y Fiscales (Carriers & SAT)',
    modality: 'Remoto LATAM / CDMX',
    type: 'Tiempo completo',
    focus: 'Carriers, CFDI 4.0 & S3',
    summary:
      'Conecta WiseShips con APIs de paqueterías (FedEx, Estafeta, DHL), timbrado FacturAPI CFDI 4.0, Carta Porte y bóveda AWS S3.',
    stack: ['Node.js', 'TypeScript', 'AWS S3', 'CFDI 4.0 / XML', 'APIs Carriers'],
    responsibilities: [
      'Mantener y expandir conectores hacia paqueterías nacionales e internacionales (guías ZPL/PDF y recolecciones)',
      'Asegurar trazabilidad documental y cumplimiento técnico en CFDI 4.0 y Complemento Carta Porte',
      'Monitorear reintentos, colas de trabajo y resiliencia ante respuestas de APIs externas',
    ],
    profile: [
      'Experiencia integrando APIs de terceros, webhooks, generación PDF/ZPL o facturación electrónica MX',
      'Enfoque meticuloso en manejo de errores, seguridad de credenciales e idempotencia',
      'Comunicación clara para documentar flujos técnicos junto a producto y soporte',
    ],
  },
  {
    id: 'qa-automation',
    num: '03',
    department: 'Ingeniería',
    title: 'QA Engineer & Automatización de Flujos Operativos',
    modality: 'Remoto LATAM',
    type: 'Tiempo completo',
    focus: 'Playwright & Regresión B2B',
    summary:
      'Garantiza la confiabilidad semanal de cotizadores, cálculos CBM/volumétricos, timbrado fiscal y portales de clientes.',
    stack: ['Playwright', 'TypeScript', 'Pruebas E2E', 'Validación API'],
    responsibilities: [
      'Diseñar suites automatizadas para flujos críticos de embarques, guías y facturación',
      'Detectar casos borde de cálculo en divisas, pesos volumétricos y validaciones fiscales',
      'Trabajar en conjunto con ingeniería antes de cada liberación semanal a producción',
    ],
    profile: [
      'Experiencia comprobable en QA funcional y automatización web',
      'Atención precisa al detalle visual, responsivo y de lógica de negocio',
      'Capacidad para documentar hallazgos reproducibles con contexto técnico claro',
    ],
  },
  {
    id: 'product-designer',
    num: '04',
    department: 'Producto',
    title: 'Product Designer UI/UX (Sistemas Operativos B2B)',
    modality: 'Remoto / Híbrido CDMX',
    type: 'Tiempo completo',
    focus: 'Design System & Tableros',
    summary:
      'Transforma procesos complejos de tráfico aduanal, inspecciones y rastreo en pantallas limpias y rápidas de usar.',
    stack: ['Figma', 'Design Systems', 'UX B2B', 'Prototipado'],
    responsibilities: [
      'Diseñar flujos de cotización, tableros operativos y herramientas visuales para forwarders',
      'Mantener la coherencia tipográfica, jerarquía y accesibilidad del sistema visual WiseShips',
      'Validar propuestas directamente con usuarios reales de tráfico, comercial y almacén',
    ],
    profile: [
      'Portafolio enfocado en plataformas web complejas, dashboards o herramientas operativas',
      'Criterio estético limpio, funcional y orientado a reducir pasos manuales',
      'Colaboración fluida con desarrollo frontend desde Figma hasta producción',
    ],
  },
  {
    id: 'logistics-impl',
    num: '05',
    department: 'Operaciones',
    title: 'Especialista de Implementación Freight Forwarder & Onboarding',
    modality: 'CDMX / Híbrido',
    type: 'Tiempo completo',
    focus: 'Onboarding & Procesos Freight',
    summary:
      'Acompaña a nuevas agencias de carga e inspecciones a migrar sus hojas de Excel hacia WiseShips CRM en pocas semanas.',
    stack: ['Freight Forwarding', 'Aduanas MX', 'Onboarding', 'CRM'],
    responsibilities: [
      'Mapear los flujos de cotización, embarques e inspecciones de clientes nuevos',
      'Capacitar a mesas de tráfico, bodegas y equipos comerciales en sesiones prácticas',
      'Traducir necesidades reales del gremio en mejoras concretas para el equipo de producto',
    ],
    profile: [
      'Experiencia previa en freight forwarder, agencia aduanal o empresa de inspecciones',
      'Dominio del flujo operativo marítimo, aéreo, terrestre e Incoterms',
      'Excelente trato al cliente, orden documental y capacidad didáctica',
    ],
  },
  {
    id: 'technical-support',
    num: '06',
    department: 'Operaciones',
    title: 'Soporte Técnico Operativo y Éxito del Cliente',
    modality: 'CDMX / Remoto',
    type: 'Tiempo completo',
    focus: 'Atención B2B & Seguimiento',
    summary:
      'Atiende dudas operativas por portal y WhatsApp corporativo con respuestas rápidas, humanas y sin guiones rígidos.',
    stack: ['Atención B2B', 'Logística', 'Resolución de Casos', 'CFDI / Guías'],
    responsibilities: [
      'Resolver dudas diarias de usuarios sobre guías de paquetería, expedientes S3 y seguimiento',
      'Escalar incidentes reproducidos con contexto completo hacia ingeniería',
      'Mantener actualizada la base de guías prácticas y documentación operativa',
    ],
    profile: [
      'Experiencia en soporte B2B o atención operativa en empresas de logística',
      'Comunicación clara por escrito, empatía y seguimiento puntual hasta el cierre',
      'Curiosidad técnica para entender plataformas web y flujos fiscales',
    ],
  },
];

const HIRING_STEPS = [
  {
    num: '01',
    icon: Mail,
    title: 'Envía tu perfil',
    desc: `Manda tu CV, portafolio o GitHub a ${JOBS_EMAIL} indicando en el asunto el área o vacante de interés.`,
  },
  {
    num: '02',
    icon: MessageSquare,
    title: 'Charla inicial',
    desc: 'Conversación breve (25 min) sobre tu recorrido, intereses y el contexto real de los módulos en WiseShips.',
  },
  {
    num: '03',
    icon: Code2,
    title: 'Caso práctico',
    desc: 'Revisión técnica o caso operativo realista alineado directamente al área donde colaborarías.',
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Bienvenida al equipo',
    desc: 'Integración directa con ingeniería, producto u operaciones desde la primera semana.',
  },
];

const CAREERS_FAQS = [
  {
    num: '01',
    q: '¿Cómo puedo postular a una vacante o enviar mi perfil?',
    a: `Envía tu CV, portafolio o enlace a GitHub/LinkedIn directamente a ${JOBS_EMAIL} indicando en el asunto el área o puesto de tu interés. No utilizamos formularios largos ni filtros automáticos impersonales.`,
  },
  {
    num: '02',
    q: '¿Trabajan de forma presencial, híbrida o remota?',
    a: 'La mayoría de nuestros roles de ingeniería y producto operan en esquema remoto en LATAM o híbrido en Ciudad de México, coordinándonos bajo horario centro (CDMX) para mantener comunicación ágil.',
  },
  {
    num: '03',
    q: '¿Necesito experiencia previa en Freight Forwarding para postular en ingeniería o diseño?',
    a: 'No es obligatorio para roles técnicos o de diseño; nuestro equipo de operaciones e implementación te ayuda a entender rápido cómo funciona el comercio exterior, mientras tú aportas criterio sólido en software o UX.',
  },
  {
    num: '04',
    q: '¿Qué pasa si mi perfil no encaja exacto en las vacantes listadas?',
    a: `Escríbenos de todos modos a ${JOBS_EMAIL} contándonos qué construyes mejor y en qué área logística o técnica te gustaría aportar. Siempre estamos abiertos a conocer talento con iniciativa real.`,
  },
];

export function CareersPage({ onNavigate, onOpenDetail }: CareersPageProps) {
  const [departmentFilter, setDepartmentFilter] = useState<RoleDepartment>('all');
  const [selectedRoleId, setSelectedRoleId] = useState<string>(ROLE_OPENINGS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const dossierRef = useRef<HTMLElement | null>(null);

  const visibleRoles =
    departmentFilter === 'all'
      ? ROLE_OPENINGS
      : ROLE_OPENINGS.filter((role) => role.department === departmentFilter);

  const activeRole =
    visibleRoles.find((role) => role.id === selectedRoleId) ?? visibleRoles[0] ?? ROLE_OPENINGS[0];

  const handleSelectRole = (id: string) => {
    setSelectedRoleId(id);
    if (window.innerWidth < 1200) {
      window.setTimeout(() => {
        dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 40);
    }
  };

  const handleSelectDepartment = (dept: RoleDepartment) => {
    setDepartmentFilter(dept);
    const nextList =
      dept === 'all' ? ROLE_OPENINGS : ROLE_OPENINGS.filter((role) => role.department === dept);
    if (nextList.length > 0 && !nextList.some((r) => r.id === selectedRoleId)) {
      setSelectedRoleId(nextList[0].id);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(JOBS_EMAIL).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const buildMailtoHref = (roleTitle?: string) => {
    const subject = roleTitle
      ? `Postulación WiseShips · ${roleTitle}`
      : 'Postulación Espontánea · WiseShips Careers';
    return `mailto:${JOBS_EMAIL}?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <>
      <PageBanner
        word="TALENTO"
        crumbs={[
          { label: 'Inicio', route: 'home-1' },
          { label: 'Nosotros', route: 'about' },
          { label: 'Empleo' },
        ]}
        titleLead="Construye el software del"
        titleScribble="Freight Forwarder"
        lead="Buscamos personas curiosas en ingeniería, producto y operaciones logísticas para seguir reemplazando el Excel en agencias de carga e inspecciones de toda la región."
        primaryButton={{
          label: 'Explorar Vacantes Abiertas',
          anchorId: 'open-roles',
          icon: <ArrowRight size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: `Postular a ${JOBS_EMAIL}`,
          onClick: () => {
            window.location.href = buildMailtoHref();
          },
          icon: <Mail size={18} aria-hidden="true" />,
        }}
        trustHighlight="100% propio"
        trustText={`equipo directo · recepción en ${JOBS_EMAIL}`}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--careers reveal d-2" aria-hidden="true">
            <div className="careers-hero-card">
              <div className="careers-hero-card__head">
                <b>Áreas de Contratación Activa</b>
                <span>{JOBS_EMAIL}</span>
              </div>

              <ul className="careers-hero-card__list">
                {HERO_TRACKS.map((track) => {
                  const Icon = track.icon;
                  return (
                    <li
                      key={track.title}
                      className={`careers-hero-card__item${track.highlight ? ' careers-hero-card__item--hl' : ''}`}
                    >
                      <span className="careers-hero-card__ico">
                        <Icon size={18} />
                      </span>
                      <span className="careers-hero-card__copy">
                        <b>{track.title}</b>
                        <span>{track.desc}</span>
                      </span>
                      <span className="careers-hero-card__meta">{track.meta}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="careers-hero-card__foot">
                <span>Esquema Remoto LATAM / CDMX</span>
                <strong>Proceso directo sin bots</strong>
              </div>
            </div>

            <span className="pbv__note pbv__note--reel">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              sin burocracia,
              <br />
              impacto real
            </span>
          </div>
        }
      />

      {/* ===== Principios de Trabajo ===== */}
      <section className="sec sec--surface">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                Cómo Trabajamos
              </span>
              <h2>
                Software útil construido por un equipo <span className="serif">enfocado y directo</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Sin capas corporativas ni burocracia: cada integrante conoce el impacto real de su trabajo en embarques,
              aduanas e inspecciones diarias.
            </p>
          </div>

          <div className="values">
            {CULTURE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              const delay = idx % 3 === 1 ? ' d-1' : idx % 3 === 2 ? ' d-2' : '';
              return (
                <article className={`value reveal${delay}`} data-num={val.num} key={val.num}>
                  <div className="value__top">
                    <span className={`ico ${val.icoClass}`}>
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

      {/* ===== Equipos y Retos Técnicos Reales ===== */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <ShieldCheck size={14} aria-hidden="true" />
                Equipos Dedicados
              </span>
              <h2>
                Qué construirás dentro de <span className="serif">WiseShips</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Cada especialidad colabora directamente sobre módulos vivos en producción utilizados por mesas de tráfico,
              almacenes e importadores.
            </p>
          </div>

          <div className="careers-tracks">
            {TEAM_TRACKS.map((track, idx) => {
              const Icon = track.icon;
              const delay = idx === 1 ? ' d-1' : idx === 2 ? ' d-2' : '';
              return (
                <article
                  key={track.num}
                  className={`careers-track reveal${delay}${track.dark ? ' careers-track--dark' : ''}`}
                >
                  <div>
                    <div className="careers-track__top">
                      <span className={`ico ${track.icoClass}`}>
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="careers-track__num">{track.num}</span>
                    </div>
                    <p className="careers-track__kicker">{track.kicker}</p>
                    <h3>{track.title}</h3>
                    <p className="careers-track__desc">{track.desc}</p>
                  </div>

                  <ul className="careers-track__points">
                    {track.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Directorio Dedicado de Vacantes (Split Workspace) ===== */}
      <section className="sec sec--surface" id="open-roles">
        <div className="wrap min-w-0">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Briefcase size={14} aria-hidden="true" />
                Posiciones Abiertas
              </span>
              <h2>
                Explora cada vacante y <span className="serif">postula directo</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Selecciona cualquier posición para consultar su alcance, perfil y responsabilidades. Todas las postulaciones
              se reciben directamente en{' '}
              <a href={buildMailtoHref()} style={{ fontWeight: 700, color: 'var(--heading)', textDecoration: 'underline' }}>
                {JOBS_EMAIL}
              </a>
              .
            </p>
          </div>

          {/* Barra superior de áreas y correo directo */}
          <div className="careers-toolbar">
            <div className="careers-tabs" role="group" aria-label="Filtrar vacantes por área">
              {(
                [
                  { id: 'all', label: 'Todas', count: ROLE_OPENINGS.length },
                  {
                    id: 'Ingeniería',
                    label: 'Ingeniería',
                    count: ROLE_OPENINGS.filter((r) => r.department === 'Ingeniería').length,
                  },
                  {
                    id: 'Producto',
                    label: 'Producto',
                    count: ROLE_OPENINGS.filter((r) => r.department === 'Producto').length,
                  },
                  {
                    id: 'Operaciones',
                    label: 'Operaciones',
                    count: ROLE_OPENINGS.filter((r) => r.department === 'Operaciones').length,
                  },
                ] as const
              ).map((tab) => {
                const active = departmentFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectDepartment(tab.id)}
                    className={`careers-tab${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                  >
                    <span>{tab.label}</span>
                    <span className="careers-tab__count">{tab.count}</span>
                  </button>
                );
              })}
            </div>

            <button type="button" onClick={handleCopyEmail} className="careers-copy-btn">
              {copiedEmail ? (
                <>
                  <CheckCircle2 size={15} style={{ color: 'var(--success)' }} aria-hidden="true" />
                  Copiado: {JOBS_EMAIL}
                </>
              ) : (
                <>
                  <Copy size={15} aria-hidden="true" />
                  Copiar {JOBS_EMAIL}
                </>
              )}
            </button>
          </div>

          {/* Explorador Split: Lista izquierda + Dossier dedicado derecha */}
          <div className="careers-board">
            <div className="careers-list" role="listbox" aria-label="Vacantes disponibles">
              {visibleRoles.map((role) => {
                const isSelected = activeRole.id === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectRole(role.id)}
                    className={`careers-role-row${isSelected ? ' is-selected' : ''}`}
                  >
                    <div className="careers-role-row__meta">
                      <span>{role.num}</span>
                      <span className="careers-role-row__sep" aria-hidden="true">·</span>
                      <span>{role.department}</span>
                      <span className="careers-role-row__sep" aria-hidden="true">·</span>
                      <span>{role.modality}</span>
                    </div>

                    <div className="careers-role-row__head">
                      <h3 className="careers-role-row__title">{role.title}</h3>
                      <ArrowRight size={17} className="careers-role-row__arrow" aria-hidden="true" />
                    </div>

                    <p className="careers-role-row__summary">{role.summary}</p>
                    <span className="careers-role-row__stack">{role.stack.join(' · ')}</span>
                  </button>
                );
              })}
            </div>

            {/* Panel de Dossier Dedicado de la Vacante */}
            <aside ref={dossierRef} className="careers-dossier" aria-live="polite">
              <div className="careers-dossier__meta">
                <span>Vacante {activeRole.num}</span>
                <span aria-hidden="true">·</span>
                <span>{activeRole.department}</span>
                <span aria-hidden="true">·</span>
                <span>{activeRole.focus}</span>
              </div>

              <h3 className="careers-dossier__title">{activeRole.title}</h3>
              <p className="careers-dossier__lead">{activeRole.summary}</p>

              <div className="careers-dossier__meta-bar">
                <div>
                  <small>Modalidad</small>
                  <b>{activeRole.modality}</b>
                </div>
                <div>
                  <small>Dedicación</small>
                  <b>{activeRole.type}</b>
                </div>
                <div>
                  <small>Recepción directa</small>
                  <b>{JOBS_EMAIL}</b>
                </div>
              </div>

              <div className="careers-dossier__block">
                <h4>Qué construirás y responsabilidades</h4>
                <ul className="careers-dossier__list">
                  {activeRole.responsibilities.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="careers-dossier__block">
                <h4>Perfil que buscamos</h4>
                <ul className="careers-dossier__list">
                  {activeRole.profile.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="careers-dossier__block">
                <h4>Entorno y herramientas</h4>
                <p className="careers-dossier__stack">{activeRole.stack.join(' · ')}</p>
              </div>

              <div className="careers-dossier__notice">
                Publicación informativa sin tabuladores ni montos públicos. Envíanos tu CV, portafolio o enlace a
                GitHub/LinkedIn indicando este puesto para conversar directo con el equipo.
              </div>

              <div className="careers-dossier__actions">
                <a href={buildMailtoHref(activeRole.title)} className="btn-x btn-x--accent">
                  Postular a esta vacante
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: `${activeRole.department} · ${activeRole.modality}`,
                      title: activeRole.title,
                      summary: `${activeRole.summary} Para postular, envía tu CV o portafolio directamente a ${JOBS_EMAIL}.`,
                      bullets: [
                        ...activeRole.responsibilities.map((r) => `Alcance: ${r}`),
                        ...activeRole.profile.map((p) => `Perfil buscado: ${p}`),
                        `Herramientas principales: ${activeRole.stack.join(', ')}`,
                      ],
                    })
                  }
                  className="btn-x btn-x--ghost"
                >
                  Ampliar ficha
                  <span className="btn-x__icon">
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </aside>
          </div>

          {/* Bloque Candidatura Espontánea */}
          <div className="careers-spontaneous">
            <div className="careers-spontaneous__copy">
              <span className="careers-spontaneous__kicker">Candidatura Espontánea</span>
              <h3>¿Tu especialidad no aparece arriba pero quieres aportar en WiseShips?</h3>
              <p>
                Siempre nos interesa conversar con personas talentosas en ingeniería, producto, QA, datos y operación
                logística. Escríbenos directo con tu CV, GitHub o portafolio.
              </p>
            </div>

            <div className="careers-spontaneous__actions">
              <a href={buildMailtoHref('Candidatura Espontánea')} className="btn-x btn-x--accent">
                Escribir a {JOBS_EMAIL}
                <span className="btn-x__icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Entorno y Condiciones (Informativo, sin montos) ===== */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Entorno WiseShips</span>
              <h2>
                Condiciones pensadas para <span className="serif">construir con foco</span>
                <HeadNote text="trabajo real" />
              </h2>
            </div>
            <p className="reveal d-1">
              Priorizamos autonomía responsable, comunicación clara, herramientas modernas y aprendizaje constante dentro
              de la industria logística.
            </p>
          </div>

          <div className="benefits">
            {CAREERS_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              const delay = idx > 0 ? ` d-${idx}` : '';
              return (
                <article className={`benefit reveal${delay}`} key={item.num}>
                  <span className={`ico ${item.icoClass}`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="benefit__num">{item.num}</span>
                  <h3>{item.label}</h3>
                  <p>{item.title}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Proceso de Selección ===== */}
      <section className="sec sec--surface">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Proceso Claro y Directo</span>
              <h2>
                Cómo es postular en <span className="serif">cuatro pasos</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Respetamos tu tiempo con un proceso transparente, breve y enfocado en tu experiencia real.
            </p>
          </div>

          <ol className="careers-steps">
            {HIRING_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const delay = idx > 0 ? ` d-${idx}` : '';
              return (
                <li className={`careers-step reveal${delay}`} key={step.num}>
                  <div className="careers-step__top">
                    <span className="careers-step__ico">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="careers-step__num">{step.num}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ===== Preguntas Frecuentes ===== */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Dudas Frecuentes</span>
              <h2>
                Preguntas sobre trabajar en <span className="serif">WiseShips</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Respuestas claras sobre postulaciones, modalidad de trabajo y contacto directo con el equipo.
            </p>
          </div>

          <div className="faq faq--cards">
            {CAREERS_FAQS.map((item, idx) => (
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
      </section>

      <Cta2Banner
        word="EQUIPO"
        kicker="Carreras en WiseShips"
        heading="Construyamos juntos la nueva infraestructura logística"
        description={`Envíanos tu perfil directamente a ${JOBS_EMAIL}. Leemos cada correo personalmente y respondemos con claridad.`}
        primaryLabel={`Enviar correo a ${JOBS_EMAIL}`}
        onPrimaryClick={() => {
          window.location.href = buildMailtoHref();
        }}
        secondaryMode="booking"
        secondaryLabel="Conocer Sobre WiseShips"
        onSecondaryClick={() => onNavigate('about')}
        perks={['100% desarrollo propio', 'Esquema remoto / CDMX', `Contacto directo ${JOBS_EMAIL}`]}
        chat={{
          avatar: 'WS',
          name: 'Talento · WiseShips',
          status: JOBS_EMAIL,
          msg1: '¡Hola! ¿En qué área te gustaría colaborar dentro de WiseShips?',
          msgMe: 'Desarrollo TypeScript / producto o especialidad en operaciones Freight.',
          msg2: `Excelente. Escríbenos directo a ${JOBS_EMAIL} con tu CV o portafolio y lo revisamos juntos.`,
        }}
        badgeText="ÚNETE • JOBS@WISESHIPS.COM • "
      />

      <BigMarqueeBanner
        items={['Carreras WiseShips', JOBS_EMAIL, 'Ingeniería · Producto · Freight']}
        onClick={() => {
          window.location.href = buildMailtoHref();
        }}
      />
    </>
  );
}
