import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCheck,
  GitBranch,
  Globe,
  Lightbulb,
  Linkedin,
  MessageSquareMore,
  Mic,
  Rocket,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  Trophy,
  UserCheck,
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
    desc: 'Nacimos dentro de operaciones forwarders viendo equipos perder horas valiosas en hojas de Excel',
    icon: Users,
  },
  {
    year: '2021',
    stat: '1er Cotizador CRM',
    desc: 'Lanzamos el motor de cotizaciones multimodales y conversión directa a embarque en 1 clic',
    icon: MessageSquareMore,
  },
  {
    year: '2023',
    stat: '100 forwarders',
    desc: 'Alcanzamos 100 agencias activas y conectamos timbrado nativo FacturAPI CFDI 4.0',
    icon: Building2,
  },
  {
    year: '2025',
    stat: 'Carta Porte & S3',
    desc: 'Sumamos tracking ISO 6346 en vivo, actas de inspección, Carta Porte y compresión VUCEM en S3',
    icon: Mic,
  },
  {
    year: '2026',
    stat: 'CRM #1 Forwarders',
    desc: 'Más de 200 forwarders y empresas de inspecciones operando con mejoras semanales propias',
    icon: Rocket,
  },
];

const VALUES = [
  { num: '01', title: 'Creado para Forwarders', desc: 'Cada pantalla responde a embarques, contenedores, BLs e inspecciones reales.', icon: TrendingUp },
  { num: '02', title: 'Mejora Semanal Propia', desc: 'Actualizaciones cada semana escritas por nuestros desarrolladores in-house.', icon: CheckCheck },
  { num: '03', title: 'Velocidad Comercial', desc: 'Cotiza en segundos con tarifa bloqueada para no perder clientes frente a otros forwarders.', icon: Lightbulb },
  { num: '04', title: 'Seguridad en AWS S3', desc: 'Bóvedas aisladas para tarifas confidenciales, pedimentos, BLs y facturas.', icon: ShieldCheck },
  { num: '05', title: 'Módulos a la Medida', desc: '¿Tu operación requiere una regla única o reporte? Nuestro equipo lo construye.', icon: Users },
  { num: '06', title: 'Cero Dependencia de Excel', desc: 'Eliminamos la recaptura manual entre tráfico, aduanas, inspecciones y finanzas.', icon: Wand2 },
];

const TEAM = [
  { name: 'David Chen', role: 'Fundador y Arquitecto Logístico', img: IMAGES.team1 },
  { name: 'Sofía Martínez', role: 'Directora de Ingeniería Propia', img: IMAGES.team2 },
  { name: 'Ethan Ross', role: 'Líder de Módulos a la Medida', img: IMAGES.team3 },
  { name: 'Emma Rodríguez', role: 'Directora de Éxito Forwarder', img: IMAGES.team4 },
];

export function AboutPage({ onNavigate, onOpenBooking, onOpenDetail }: AboutPageProps) {
  return (
    <>
      <PageBanner
        word="NOSOTROS"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Sobre WiseShips' }]}
        titleLead="Nacimos para el"
        titleScribble="Freight Forwarder"
        lead="WiseShips nació de la necesidad urgente de las empresas forwarders y de inspecciones por controlar sus operaciones, contenedores, clientes y rentabilidad sin vivir atrapados en Excel."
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
              <img src={IMAGES.portTerminal} alt="Terminal marítima internacional operando buques portacontenedores" referrerPolicy="no-referrer" />
              <figcaption>Manzanillo · 2019</figcaption>
            </figure>
            <figure className="album__pic album__pic--b">
              <img src={IMAGES.controlTower} alt="Torre de control de tráfico logístico en tiempo real" referrerPolicy="no-referrer" />
              <figcaption>100 Forwarders · 2023</figcaption>
            </figure>
            <figure className="album__pic album__pic--c">
              <img src={IMAGES.airFreight} alt="Operación de carga aérea internacional en pista" referrerPolicy="no-referrer" />
              <figcaption>CRM #1 · 2026</figcaption>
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
              <b>+25,000</b>horas devueltas a mesas de tráfico
            </div>
            <span className="pbv__note pbv__note--album">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              nuestra historia
            </span>
          </div>
        }
      />

      {/* ===== Nuestra Historia ===== */}
      <section className="sec" id="story">
        <div className="wrap story2">
          <div className="story2__media reveal">
            <img src={IMAGES.controlTower} alt="Equipo de coordinación multimodal en torre de control" referrerPolicy="no-referrer" loading="lazy" />
            <img src={IMAGES.customsWarehouse} alt="Almacén fiscal y centro de distribución 3PL" referrerPolicy="no-referrer" loading="lazy" />
            <div className="story2__since">
              <b>2019</b>Nacido dentro de operaciones reales de carga y aduana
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
              Por qué nació WiseShips
            </span>
            <h2>
              El mejor CRM logístico nacido de la <span className="serif">necesidad del forwarder</span>
              <HeadNote text="cero excel" />
            </h2>
            <p className="lead-text">
              WiseShips nació al observar cómo las empresas freight forwarders perdían clientes valiosos, margen por
              demoras y decenas de horas cada semana operando entre hojas de Excel desconectadas, correos interminables
              y WhatsApp sin trazabilidad.
            </p>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[#5C5C56]">
              Decidimos crear un CRM 100% dedicado al negocio forwarder e inspecciones: cotizaciones multimodales con
              link compartible, seguimiento de contenedores ISO 6346 en vivo, expediente en AWS S3 y timbrado CFDI 4.0,
              respaldado por desarrolladores propios que mejoran la plataforma cada semana.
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
                <b>200+</b>Forwarders activos
              </div>
              <div>
                <span className="ic" aria-hidden="true">
                  <Globe size={20} />
                </span>
                <b>15</b>Países conectados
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
              Nuestro Propósito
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
                Hacer que la operación multimodal sea <span className="serif">simple, rentable y trazable</span> para
                cada forwarder.
              </p>
              <ul className="mvx__pillars">
                <li>
                  <span className="ico">
                    <Wand2 size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Simple</b>Sin implementaciones eternas: te dejamos operando en semanas.
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <Tag size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Evolución semanal</b>Desarrolladores propios con mejoras continuas y módulos a tu medida.
                  </span>
                </li>
                <li>
                  <span className="ico">
                    <TrendingUp size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Medible</b>Control exacto de cada embarque, contenedor e inspección sin Excel.
                  </span>
                </li>
              </ul>
            </article>

            <div className="mvx__media reveal d-1">
              <img
                src={IMAGES.dispatchDesk}
                alt="Escritorio de coordinación forwarder con línea de tiempo de embarques y BL"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <span className="mvx__est" aria-hidden="true">
                <b>2019</b>Fund.
              </span>
              <p className="mvx__quote">
                “El software para lo repetitivo. Las personas para cerrar mejores rutas.”
                <span>David Chen, Fundador</span>
              </p>
            </div>

            <article className="mvx__card mvx__card--dark reveal d-2">
              <div className="mvx__top">
                <span className="tag-num">02</span>
                <h3 className="mvx__label m-0">Nuestra Visión</h3>
              </div>
              <p className="mvx__text">
                Un comercio exterior donde tu equipo atienda <span className="serif">estrategia y clientes</span>{' '}
                mientras WiseShips coordina los datos.
              </p>
              <div className="mvx__donuts">
                <div className="mvx__donut">
                  <span className="mvx__ring mvx__ring--before">
                    <b>60%</b>
                  </span>
                  <span>
                    de la semana en captura
                    <br />
                    <em>Sin WiseShips</em>
                  </span>
                </div>
                <div className="mvx__donut">
                  <span className="mvx__ring mvx__ring--after">
                    <b>15%</b>
                  </span>
                  <span>
                    de la semana en captura
                    <br />
                    <em>Con WiseShips</em>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Trayectoria ===== */}
      <section className="sec sec--surface" id="journey">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <GitBranch size={14} aria-hidden="true" />
                Trayectoria
              </span>
              <h2>
                De 3 especialistas a <span className="serif">+200 empresas</span>
                <HeadNote text="y creciendo" />
              </h2>
            </div>
            <p className="reveal d-1">Siete años resolviendo los cuellos de botella reales del Freight Forwarder y empresas de inspecciones.</p>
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

      {/* ===== Valores ===== */}
      <section className="sec" id="values">
        <div className="wrap">
          <div className="sec-head sec-head--center reveal">
            <span className="eyebrow">
              <Award size={14} aria-hidden="true" />
              Nuestros Valores
            </span>
            <h2>
              Principios que <span className="serif">nos guían</span>
            </h2>
            <HeadNote text="sin letras chicas" />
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

      {/* ===== Métricas ===== */}
      <section className="sec--tight" aria-label="WiseShips en cifras">
        <div className="wrap">
          <div className="stats-band">
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={25000} />
                <em>+</em>
              </span>
              Horas Ahorradas
            </div>
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={350} />
                <em>+</em>
              </span>
              Flujos Activos
            </div>
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={98} />
                <em>%</em>
              </span>
              Retención
            </div>
            <div className="stat">
              <span className="stat__num">
                <AnimatedCounter target={4.9} />
                <em>/5</em>
              </span>
              Calificación
            </div>
          </div>
        </div>
      </section>

      {/* ===== Equipo ===== */}
      <section className="sec" id="team">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <UserCheck size={14} aria-hidden="true" />
                Nuestro Equipo
              </span>
              <h2>
                Desarrolladores propios y <span className="serif">expertos en tráfico</span>
              </h2>
            </div>
            <div className="reveal d-1">
              <button
                type="button"
                className="btn-x btn-x--ghost"
                onClick={() =>
                  onOpenDetail({
                    tag: 'Ingeniería Propia y Comercio Exterior',
                    title: 'Equipo in-house dedicado 100% a Freight Forwarders',
                    meta: 'CDMX · Manzanillo · Veracruz · Monterrey',
                    summary:
                      'Cada implementación en WiseShips cuenta con un líder operativo y desarrolladores propios para migrar tus hojas de Excel, configurar FacturAPI 4.0 y adaptar módulos a tu medida.',
                    bullets: [
                      'Actualizaciones semanales construidas por ingenieros propios sin terceros',
                      'Cobertura operativa alineada a horarios clave de aduana, puerto y despacho',
                      'Canal directo con el equipo técnico que construye e impulsa tu CRM',
                    ],
                  })
                }
              >
                Conocer al Equipo
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>

          <div className="team">
            {TEAM.map((m, idx) => (
              <article key={m.name} className={`member reveal${idx ? ` d-${idx}` : ''}`}>
                <div className="member__photo">
                  <img src={m.img} alt={`Retrato de ${m.name}`} referrerPolicy="no-referrer" loading="lazy" />
                  <a
                    className="member__social"
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} en LinkedIn`}
                  >
                    <Linkedin size={16} aria-hidden="true" />
                  </a>
                </div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Estándar Operativo ===== */}
      <section className="sec pt-0" id="awards">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Trophy size={14} aria-hidden="true" />
                Por qué nos eligen
              </span>
              <h2>
                El CRM #1 elegido por <span className="serif">mesas de tráfico</span>
              </h2>
            </div>
            <p className="reveal d-1">Resultados comprobados en agencias marítimas, aéreas, terrestres y de inspecciones.</p>
          </div>

          <div className="seals">
            <article className="seal reveal">
              <span className="seal__ribbon" aria-hidden="true">
                #1 CRM
              </span>
              <div className="seal__badge" aria-hidden="true">
                <span className="seal__inner">
                  <span className="ic">
                    <Trophy size={26} />
                  </span>
                  <b>2026</b>
                </span>
              </div>
              <h3>Especializado en Forwarders</h3>
              <p>Arquitectura Multimodal</p>
              <span className="seal__meta">Master BL · House BL · Inspecciones</span>
            </article>

            <article className="seal reveal d-1">
              <span className="seal__ribbon" aria-hidden="true">
                Nativo
              </span>
              <div className="seal__badge" aria-hidden="true">
                <span className="seal__inner">
                  <span className="ic">
                    <Award size={26} />
                  </span>
                  <b>CFDI 4.0</b>
                </span>
              </div>
              <h3>Carta Porte y FacturAPI</h3>
              <p>Cumplimiento SAT y VUCEM</p>
              <span className="seal__meta">Compresión PDF + AWS S3</span>
            </article>

            <article className="seal reveal d-2">
              <span className="seal__ribbon" aria-hidden="true">
                Top Rated
              </span>
              <div className="seal__badge" aria-hidden="true">
                <span className="seal__inner">
                  <span className="ic">
                    <Sparkles size={26} />
                  </span>
                  <b>4.9/5</b>
                </span>
              </div>
              <h3>52 Mejoras Semanales</h3>
              <p>Evaluado por operadores</p>
              <span className="seal__meta">
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
                +200 empresas activas
              </span>
            </article>
          </div>
        </div>
      </section>

      <Cta2Banner
        pt0
        word="WISESHIPS"
        kicker="No pierdas más clientes ni horas operando en Excel"
        heading="Agenda tu llamada y digitaliza tu forwarder esta semana"
        description="Revisa en vivo cómo gestionar embarques, contenedores, cotizaciones y CFDI 4.0 en un solo CRM, o solicita tus módulos a la medida."
        primaryLabel="Agendar Llamada"
        onPrimaryClick={() => onOpenBooking('Agendar llamada estratégica: WiseShips CRM')}
        secondaryMode="booking"
        secondaryLabel="Registrar mi Empresa"
        onSecondaryClick={() => onNavigate('signup')}
        perks={['Desarrolladores propios', 'Actualizaciones cada semana', 'Módulos a la medida']}
        chat={{
          avatar: 'DC',
          name: 'David · Especialista Logístico',
          status: 'En línea · responde en 2 h',
          msg1: '¡Hola! ¿En qué parte de tus embarques o inspecciones pierdes más tiempo en Excel hoy?',
          msgMe: 'Cotizando FCL, siguiendo contenedores y timbrando Carta Porte a mano 😩',
          msg2: 'En 45 minutos te mostramos cómo automatizar todo y qué módulos adaptar a tu operación.',
        }}
        badgeText="AGENDAR LLAMADA • DEJAR EXCEL • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Agendar llamada operativa de 45 minutos')} />
    </>
  );
}
