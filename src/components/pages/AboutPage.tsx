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
    stat: '3 especialistas',
    desc: 'Nacimos como estudio de software logístico y comercio exterior',
    icon: Users,
  },
  {
    year: '2021',
    stat: '1er Cotizador',
    desc: 'Lanzamos el motor de cotizaciones multimodales y enlaces públicos',
    icon: MessageSquareMore,
  },
  {
    year: '2023',
    stat: '100 forwarders',
    desc: 'Alcanzamos 100 clientes y sumamos timbrado FacturAPI CFDI 4.0',
    icon: Building2,
  },
  {
    year: '2025',
    stat: 'Carta Porte & S3',
    desc: 'Incorporamos rastreo geoespacial, Carta Porte y compresión PDF en S3',
    icon: Mic,
  },
  {
    year: '2026',
    stat: '200+ empresas',
    desc: 'Más de 200 operadores y 350+ flujos logísticos activos en producción',
    icon: Rocket,
  },
];

const VALUES = [
  { num: '01', title: 'Rentabilidad Primero', desc: 'Medimos cada módulo por horas liberadas y control por carga.', icon: TrendingUp },
  { num: '02', title: 'Mejora Semanal', desc: 'Actualizaciones cada semana hechas por desarrolladores propios.', icon: CheckCheck },
  { num: '03', title: 'Tecnología Logística', desc: 'Arquitectura en tiempo real diseñada para carga e inspecciones.', icon: Lightbulb },
  { num: '04', title: 'Seguridad de Datos', desc: 'Bóvedas aisladas AWS S3 para tus clientes, tarifas y pedimentos.', icon: ShieldCheck },
  { num: '05', title: 'Módulos a la Medida', desc: 'Desarrollamos funciones específicas para tu operación sin fricción.', icon: Users },
  { num: '06', title: 'Cero Excel', desc: 'Hacemos intuitivo lo complejo del despacho, inspecciones y CFDI.', icon: Wand2 },
];

const TEAM = [
  { name: 'David Chen', role: 'Fundador y CEO', img: IMAGES.team1 },
  { name: 'Sofía Martínez', role: 'Directora de Ingeniería Propia', img: IMAGES.team2 },
  { name: 'Ethan Ross', role: 'Líder de Módulos a la Medida', img: IMAGES.team3 },
  { name: 'Emma Rodríguez', role: 'Directora de Éxito al Cliente', img: IMAGES.team4 },
];

export function AboutPage({ onNavigate, onOpenBooking, onOpenDetail }: AboutPageProps) {
  return (
    <>
      <PageBanner
        word="NOSOTROS"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Sobre WiseShips' }]}
        titleLead="Sobre"
        titleScribble="WiseShips"
        lead="Ayudamos a freight forwarders, empresas de inspecciones, importadores y agentes aduanales a dejar atrás Excel con un CRM propio y vivo."
        primaryButton={{
          label: 'Agendar Reunión',
          onClick: () => onOpenBooking('Reunión operativa sobre WiseShips CRM'),
        }}
        secondaryButton={{
          label: 'Ver Casos de Éxito',
          route: 'case-studies',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--album reveal d-2" aria-hidden="true">
            <figure className="album__pic album__pic--a">
              <img src={IMAGES.portTerminal} alt="Terminal marítima internacional operando buques portacontenedores" referrerPolicy="no-referrer" />
              <figcaption>Carga Marítima · 2019</figcaption>
            </figure>
            <figure className="album__pic album__pic--b">
              <img src={IMAGES.controlTower} alt="Torre de control de tráfico logístico en tiempo real" referrerPolicy="no-referrer" />
              <figcaption>Cliente #100 · 2022</figcaption>
            </figure>
            <figure className="album__pic album__pic--c">
              <img src={IMAGES.airFreight} alt="Operación de carga aérea internacional en pista" referrerPolicy="no-referrer" />
              <figcaption>Multimodal · 2026</figcaption>
            </figure>
            <span className="album__stamp">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="albumRing" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text>
                  <textPath href="#albumRing">DESDE 2019 • +200 CLIENTES • </textPath>
                </text>
              </svg>
              <b>7</b>
              <small>años</small>
            </span>
            <div className="album__note">
              <b>+25,000</b>horas devueltas a equipos de tráfico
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
              <b>2019</b>Fundada por especialistas en comercio exterior y software
            </div>
            <div className="story2__chip" aria-hidden="true">
              <span className="ico">
                <GitBranch size={18} />
              </span>
              <span>
                <b>350+ flujos</b>activos en tiempo real
              </span>
            </div>
          </div>

          <div className="reveal d-1">
            <span className="eyebrow">
              <Users size={14} aria-hidden="true" />
              Quiénes Somos
            </span>
            <h2>
              Creado para que el forwarder <span className="serif">opere sin fricción</span>
              <HeadNote text="desde el día uno" />
            </h2>
            <p className="lead-text">
              WiseShips nació en 2019 con una convicción clara: ningún coordinador de tráfico debería perder horas
              copiando BLs, persiguiendo navieras o recapturando facturas CFDI a mano. Hoy acompañamos a más de 200
              empresas logísticas en 15 países.
            </p>
            <div className="story2__stats">
              <div>
                <span className="ic" aria-hidden="true">
                  <Calendar size={20} />
                </span>
                <b>7+</b>Años de experiencia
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
            <p className="reveal d-1">Siete años construyendo tecnología dedicada al comercio exterior y carga multimodal.</p>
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
                Las personas detrás de <span className="serif">tu plataforma</span>
              </h2>
            </div>
            <div className="reveal d-1">
              <button
                type="button"
                className="btn-x btn-x--ghost"
                onClick={() =>
                  onOpenDetail({
                    tag: 'Equipo de Ingeniería y Logística',
                    title: '18 ingenieros, arquitectos fiscales y especialistas Forwarder',
                    meta: 'CDMX · San Francisco · Londres',
                    summary:
                      'Cada implementación en WiseShips cuenta con un líder operativo y un ingeniero dedicado para migrar tarifas, configurar FacturAPI 4.0 y conectar tus carriers.',
                    bullets: [
                      'Especialistas senior con más de 6 años en TMS, comercio exterior y APIs bancarias',
                      'Cobertura operativa y soporte continuo en horarios clave de aduana y puerto',
                      'Canal directo con el equipo técnico que configura tu instancia',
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

      {/* ===== Reconocimientos ===== */}
      <section className="sec pt-0" id="awards">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Trophy size={14} aria-hidden="true" />
                Reconocimientos
              </span>
              <h2>
                Reconocidos por <span className="serif">resultados medibles</span>
              </h2>
            </div>
            <p className="reveal d-1">Premios de la industria y calificaciones reales de operadores logísticos.</p>
          </div>

          <div className="seals">
            <article className="seal reveal">
              <span className="seal__ribbon" aria-hidden="true">
                Ganador
              </span>
              <div className="seal__badge" aria-hidden="true">
                <span className="seal__inner">
                  <span className="ic">
                    <Trophy size={26} />
                  </span>
                  <b>2025</b>
                </span>
              </div>
              <h3>Top LogiTech CRM 2025</h3>
              <p>Premios de Supply Chain</p>
              <span className="seal__meta">Plataforma del año</span>
            </article>

            <article className="seal reveal d-1">
              <span className="seal__ribbon" aria-hidden="true">
                Ganador
              </span>
              <div className="seal__badge" aria-hidden="true">
                <span className="seal__inner">
                  <span className="ic">
                    <Award size={26} />
                  </span>
                  <b>2025</b>
                </span>
              </div>
              <h3>Mejor Partner Aduanal</h3>
              <p>Red de Comercio Exterior</p>
              <span className="seal__meta">Integración FacturAPI</span>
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
              <h3>Calificación 5 Estrellas</h3>
              <p>Evaluado por clientes</p>
              <span className="seal__meta">
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
                +200 reseñas
              </span>
            </article>
          </div>
        </div>
      </section>

      <Cta2Banner
        pt0
        word="JUNTOS"
        kicker="Equipo propio de ingeniería disponible esta semana"
        heading="Construyamos tu operación ideal juntos"
        description="Cuéntanos dónde pierde más horas tu equipo con Excel y te mostraremos el CRM y los módulos a la medida que podemos activar."
        primaryLabel="Agendar Reunión"
        onPrimaryClick={() => onOpenBooking('Reunión estratégica sobre WiseShips')}
        secondaryMode="booking"
        secondaryLabel="Probar Plataforma"
        onSecondaryClick={() => onNavigate('signup')}
        perks={['Desarrolladores propios', 'Actualizaciones semanales', 'Módulos a la medida']}
        chat={{
          avatar: 'DC',
          name: 'David · Especialista Logístico',
          status: 'En línea · responde en 2 h',
          msg1: '¡Hola! ¿En qué parte de tus embarques o inspecciones pierdes más tiempo en Excel hoy?',
          msgMe: 'Cotizando FCL, siguiendo contenedores y timbrando Carta Porte a mano 😩',
          msg2: 'Podemos automatizar ambos y adaptar módulos a tu medida. Lo revisamos en una reunión de 30 min.',
        }}
        badgeText="AGENDA REUNIÓN • AGENDA REUNIÓN • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Reunión operativa de 30 minutos')} />
    </>
  );
}
