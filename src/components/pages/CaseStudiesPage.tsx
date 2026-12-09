import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  MessageCircle,
  Mic,
  Trophy,
} from 'lucide-react';
import {
  IMAGES,
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  AnimatedCounter,
  BigMarqueeBanner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface CaseStudiesPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

type CategoryKey = 'all' | 'agents' | 'chatbots' | 'voice' | 'workflow' | 'crm';

const FILTERS: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'agents', label: 'Despacho' },
  { key: 'chatbots', label: 'Tracking' },
  { key: 'voice', label: 'Voz Carriers' },
  { key: 'workflow', label: 'CFDI y Docs' },
  { key: 'crm', label: 'CRM y Tarifas' },
];

interface PortfolioCard {
  id: string;
  tags: CategoryKey[];
  layout: 'tall' | 'num' | 'default' | 'quote' | 'wide' | 'num-dark' | 'more';
  badge: string;
  metric: string;
  what: string;
  client: string;
  service: string;
  image?: string;
  alt?: string;
  icon?: 'mic' | 'doc';
  quote?: string;
  quoteAuthor?: string;
  quoteRole?: string;
  quoteResult?: string;
  summary: string;
  bullets: string[];
}

const PORTFOLIO_CARDS: PortfolioCard[] = [
  {
    id: 'navis-cargo',
    tags: ['chatbots'],
    layout: 'tall',
    badge: 'Tracking en Vivo',
    metric: '70%',
    what: 'menos llamadas de estatus',
    client: 'Navis Cargo',
    service: 'Enlaces geoespaciales live',
    image: IMAGES.portTerminal,
    alt: 'Terminal portuaria internacional con buque y contenedores de Navis Cargo',
    summary:
      'Navis Cargo reemplazó correos manuales de ETA con enlaces compartibles de rastreo geoespacial de WiseShips y alertas automáticas, reduciendo 70% las consultas de estatus.',
    bullets: [
      'Enlaces públicos de tracking funcionales en cualquier teléfono sin contraseña',
      'Alertas automáticas de puerto y frontera enviadas directo al importador',
      '42 horas semanales ahorradas en coordinación de mesa de tráfico al dejar Excel',
    ],
  },
  {
    id: 'altamar-express',
    tags: ['voice'],
    layout: 'num',
    badge: 'Voz Despacho',
    metric: '+45%',
    what: 'citas en andén confirmadas',
    client: 'Altamar Freight',
    service: 'Seguimiento automatizado a carriers',
    icon: 'mic',
    summary:
      'Altamar automatizó llamadas de verificación de ETA y citas en almacén con coordinación inteligente conectada directo a su tablero multimodal.',
    bullets: [
      'Validación inmediata de número de contenedor y placas 24/7',
      'Confirmación automática de ventana en andén y registro de POD',
      '+45% en cumplimiento de entregas puntuales en corredor fronterizo en 30 días',
    ],
  },
  {
    id: 'nordic-3pl',
    tags: ['workflow'],
    layout: 'default',
    badge: 'Operación Multimodal',
    metric: '−60%',
    what: 'captura en Excel',
    client: 'Nordic 3PL',
    service: 'Consolidación multimodal',
    image: IMAGES.customsWarehouse,
    alt: 'Centro de distribución y almacén fiscal 3PL de Nordic 3PL',
    summary:
      'Unificaron despacho marítimo, aéreo y terrestre junto con conciliación de facturas de proveedores, eliminando hojas de cálculo en 4 centros de distribución.',
    bullets: [
      'Visibilidad en tiempo real de FCL marítimo, aéreo y autotransporte',
      'Cruce automático multimoneda de cuentas por pagar por embarque',
      'Redujeron a la mitad el tiempo de alta de nuevos importadores y tarifas',
    ],
  },
  {
    id: 'praxis-quote',
    tags: ['crm'],
    layout: 'quote',
    badge: 'CRM Forwarder',
    metric: '2x',
    what: 'velocidad de cotización',
    client: 'Praxis Aduanas',
    service: 'Tarifario dinámico de carriers',
    quote: 'Las cotizaciones antes esperaban horas en correo. Hoy salen en segundos con márgenes protegidos.',
    quoteAuthor: 'León Granados',
    quoteRole: 'Director, Praxis Aduanas',
    quoteResult: '2x más rápido al cotizar',
    summary: 'Consulta automática de tarifas de carriers y cotizaciones compartibles.',
    bullets: [],
  },
  {
    id: 'meridian-port',
    tags: ['agents', 'voice'],
    layout: 'wide',
    badge: 'Torre Multimodal',
    metric: '+55%',
    what: 'embarques activos',
    client: 'Meridian Port',
    service: 'Control intermodal automatizado',
    image: IMAGES.intermodalHub,
    alt: 'Terminal intermodal ferroviaria y autotransporte de Meridian Port',
    summary:
      'Meridian Port conectó su cotizador de RFQ con programación de carriers entre Maersk Line, DHL Express y Kuehne+Nagel.',
    bullets: [
      'Tablas tarifarias dinámicas en USD, MXN y EUR',
      'Conversión en un clic de cotización aprobada a despacho y CFDI',
      'Aumentaron 55% el volumen mensual operado sin contratar personal adicional',
    ],
  },
  {
    id: 'finexa-cfdi',
    tags: ['workflow'],
    layout: 'num-dark',
    badge: 'CFDI y Aduanas',
    metric: '90%',
    what: 'más ágil Carta Porte',
    client: 'TransPacífico',
    service: 'CFDI 4.0 y compresión PDF',
    icon: 'doc',
    summary:
      'Timbrado automático de Carta Porte con FacturAPI 4.0 y compresión PDF en S3 para portales aduanales eliminaron recaptura manual.',
    bullets: [
      'Comprime BLs y pedimentos pesados para VUCEM y aduanas al instante',
      'CFDI 4.0 timbrado directo desde los hitos del embarque',
      'Cierre mensual de facturación y conciliación bancaria de 10 días a 3',
    ],
  },
  {
    id: 'lumencraft-export',
    tags: ['workflow'],
    layout: 'default',
    badge: 'Cobranza',
    metric: '+80%',
    what: 'cobranza más rápida',
    client: 'Valora Exports',
    service: 'Bancos y cartera vencida',
    image: IMAGES.airFreight,
    alt: 'Carga aérea prioritaria de Valora Exports en plataforma',
    summary:
      'Valora Exports conectó el P&L por embarque, FacturAPI 4.0 y alertas automáticas de facturas vencidas en una vista financiera 360°.',
    bullets: [
      'Ahorro de más de 10 horas semanales por coordinador financiero',
      'Avisos automáticos de cartera vencida con enlace de pago',
      'Cuentas por cobrar multimoneda sincronizadas por cada operación',
    ],
  },
  {
    id: 'pacific-customs',
    tags: ['chatbots'],
    layout: 'wide',
    badge: 'Bóveda Aduanal',
    metric: '24/7',
    what: 'acceso documental S3',
    client: 'Pacific Customs',
    service: 'Historial compartido en S3',
    image: IMAGES.dispatchDesk,
    alt: 'Escritorio de cumplimiento aduanal con Bill of Lading y plataforma digital',
    summary:
      'Pacific Customs centralizó pedimentos, packing lists, facturas comerciales y expedientes comprimidos en el historial AWS S3 de WiseShips.',
    bullets: [
      'Cero documentos extraviados durante reconocimientos aduaneros',
      'Compresión automática ajustada a los límites de portales oficiales',
      'Búsqueda instantánea por contenedor, cliente, ruta o ejecutivo',
    ],
  },
  {
    id: 'your-turn',
    tags: ['agents', 'chatbots', 'voice', 'workflow', 'crm'],
    layout: 'more',
    badge: 'Tu turno',
    metric: '+190',
    what: 'forwarders, importadores y aduanas',
    client: 'Siguiente caso',
    service: '¿Tu operación?',
    summary: 'Agenda una demo gratuita y adaptamos WiseShips a tus rutas.',
    bullets: [],
  },
];

const PER_PAGE = 6;

export function CaseStudiesPage({ onNavigate, onOpenBooking, onOpenDetail }: CaseStudiesPageProps) {
  const [filter, setFilter] = useState<CategoryKey>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (filter === 'all' ? PORTFOLIO_CARDS : PORTFOLIO_CARDS.filter((c) => c.tags.includes(filter))),
    [filter]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const openVektorCase = () =>
    onOpenDetail({
      tag: 'Caso de Éxito · Freight Forwarder',
      title: 'Vektor Cargo: de Excel a embarque vivo y Carta Porte en 45 segundos',
      meta: '40h ahorradas por semana · Implementación rápida · Sin Excel',
      image: IMAGES.caseOffice,
      summary:
        'Vektor Cargo integró sus tarifas marítimas y terrestres, rastreo geoespacial en vivo y facturación Carta Porte 4.0 con FacturAPI dentro de WiseShips, pasando de 120 a 194 embarques mensuales sin duplicar trabajo administrativo.',
      bullets: [
        '194 embarques multimodales al mes (antes 120)',
        'Cotizaciones entregadas en 45 segundos (antes 6 horas)',
        '“Duplicamos nuestro volumen mensual de embarques sin sumar más captura manual.” — Ana Soto, VP de Operaciones',
      ],
    });

  const handleFilterClick = (key: CategoryKey) => {
    setFilter(key);
    setPage(1);
  };

  return (
    <>
      <PageBanner
        word="ÉXITOS"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Casos de Éxito' }]}
        titleLead="Casos de"
        titleScribble="Éxito"
        lead="Resultados reales de freight forwarders, empresas de inspecciones y operadores logísticos que dejaron atrás el Excel con WiseShips."
        primaryButton={{
          label: 'Agendar Reunión',
          onClick: () => onOpenBooking('Reunión enfocada en Casos de Éxito'),
        }}
        secondaryButton={{
          label: 'Ver Caso Destacado',
          onClick: () => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--deck reveal d-2" aria-hidden="true">
            <div className="deck">
              <article className="deck__card deck__card--a">
                <span className="deck__brand">
                  <i>V</i>Vektor Cargo
                </span>
                <b>+62%</b>
                <span className="deck__what">cargas multimodales</span>
                <span className="deck__bar">
                  <i />
                </span>
                <small>Despacho y CFDI · en 2 semanas</small>
              </article>
              <article className="deck__card deck__card--b">
                <span className="deck__brand">
                  <i>N</i>Navis Cargo
                </span>
                <b>70%</b>
                <span className="deck__what">menos llamadas de ETA</span>
                <span className="deck__bar">
                  <i />
                </span>
                <small>Links geoespaciales · 1 semana</small>
              </article>
              <article className="deck__card deck__card--c">
                <span className="deck__brand">
                  <i>N</i>Nordic 3PL
                </span>
                <b>−50%</b>
                <span className="deck__what">tiempo alta de tarifas</span>
                <span className="deck__bar">
                  <i />
                </span>
                <small>CRM y carriers · 2 semanas</small>
              </article>
            </div>
            <div className="deck__total">
              <span>Capacidad operativa</span>
              <b>3.5x</b>
            </div>
            <span className="pbv__note pbv__note--deck">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              cifras reales,
              <br />
              equipos de tráfico reales
            </span>
          </div>
        }
      />

      {/* ===== Caso Destacado ===== */}
      <section className="sec pb-0" id="featured">
        <div className="wrap">
          <article className="cspot reveal">
            <button
              type="button"
              className="cspot__media border-0 p-0 cursor-pointer text-left"
              onClick={openVektorCase}
              aria-label="Leer caso de éxito de Vektor Cargo"
            >
              <img src={IMAGES.caseOffice} alt="Coordinadores logísticos supervisando operaciones" referrerPolicy="no-referrer" loading="lazy" />
              <span className="cspot__flag">
                <Trophy size={14} aria-hidden="true" />
                Caso del mes
              </span>
              <span className="cspot__big">
                <b>40h</b>ahorradas por semana
              </span>
            </button>

            <div className="cspot__body">
              <span className="cspot__client">
                <span className="cspot__logo">V</span>Vektor Cargo · Freight Forwarder
              </span>
              <h2>
                <button
                  type="button"
                  className="border-0 bg-transparent p-0 text-left font-inherit text-inherit cursor-pointer hover:underline"
                  onClick={openVektorCase}
                >
                  Despacho multimodal, cotizador y Carta Porte en 45 segundos
                </button>
              </h2>
              <div className="cspot__ba">
                <div>
                  <span>Embarques / mes</span>
                  <s>120</s>
                  <span className="ic" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                  <b>194</b>
                </div>
                <div>
                  <span>Tiempo cotización</span>
                  <s>6h</s>
                  <span className="ic" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                  <b>45s</b>
                </div>
                <div>
                  <span>Velocidad</span>
                  <s>—</s>
                  <span className="ic" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                  <b>3.8x</b>
                </div>
              </div>
              <blockquote>
                “Duplicamos nuestro volumen mensual de embarques sin tener que sumar más captura manual.”
                <span>Ana Soto, VP de Operaciones</span>
              </blockquote>
              <button type="button" className="btn-x btn-x--accent cspot__btn" onClick={openVektorCase}>
                Leer Caso Completo
                <span className="btn-x__icon">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* ===== Portafolio de Resultados ===== */}
      <section className="sec" id="work">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Todos los proyectos</span>
              <h2>
                Resultados, <span className="serif">no promesas</span>
                <HeadNote text="filtra por módulo" />
              </h2>
            </div>
          </div>

          <div className="cfilter reveal" role="group" aria-label="Filtrar casos de éxito">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  className={`cat-tab${active ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterClick(f.key)}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="cwork" id="portfolio">
            {visible.map((card) => {
              if (card.layout === 'quote') {
                return (
                  <figure key={card.id} className="cwork__card cwork__card--quote">
                    <span className="cwork__mark" aria-hidden="true">
                      “
                    </span>
                    <blockquote>{card.quote}</blockquote>
                    <figcaption>
                      <span className="person__av av-c" aria-hidden="true">
                        LG
                      </span>
                      <span>
                        <b>{card.quoteAuthor}</b>
                        {card.quoteRole}
                      </span>
                      <em>{card.quoteResult}</em>
                    </figcaption>
                  </figure>
                );
              }

              if (card.layout === 'more') {
                return (
                  <button
                    key={card.id}
                    type="button"
                    className="cwork__card cwork__card--more text-left cursor-pointer"
                    onClick={() => onOpenBooking('Siguiente caso de éxito — Reunión operativa')}
                  >
                    <span className="cwork__tag">{card.badge}</span>
                    <b>{card.metric}</b>
                    <span className="cwork__what">{card.what}</span>
                    <span className="cwork__meta">
                      <i>{card.client}</i>
                      {card.service}
                    </span>
                    <span className="cwork__go" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </button>
                );
              }

              if (card.layout === 'num' || card.layout === 'num-dark') {
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`cwork__card cwork__card--num${card.layout === 'num-dark' ? ' cwork__card--dark' : ''} text-left cursor-pointer`}
                    onClick={() =>
                      onOpenDetail({
                        tag: `${card.badge} · ${card.client}`,
                        title: `${card.client}: ${card.metric} ${card.what}`,
                        meta: card.service,
                        summary: card.summary,
                        bullets: card.bullets,
                      })
                    }
                  >
                    <span className="cwork__tag">{card.badge}</span>
                    <span className="cwork__ico">
                      {card.icon === 'mic' ? <Mic size={22} aria-hidden="true" /> : <FileText size={22} aria-hidden="true" />}
                    </span>
                    <b>{card.metric}</b>
                    <span className="cwork__what">{card.what}</span>
                    <span className="cwork__meta">
                      <i>{card.client}</i>
                      {card.service}
                    </span>
                    <span className="cwork__go" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </button>
                );
              }

              const layoutMod =
                card.layout === 'tall'
                  ? ' cwork__card--tall'
                  : card.layout === 'wide'
                    ? ' cwork__card--wide'
                    : '';

              return (
                <button
                  key={card.id}
                  type="button"
                  className={`cwork__card${layoutMod} text-left cursor-pointer`}
                  onClick={() =>
                    onOpenDetail({
                      tag: `${card.badge} · ${card.client}`,
                      title: `${card.client}: ${card.metric} ${card.what}`,
                      meta: card.service,
                      image: card.image,
                      summary: card.summary,
                      bullets: card.bullets,
                    })
                  }
                >
                  {card.image && (
                    <img src={card.image} alt={card.alt || card.client} referrerPolicy="no-referrer" loading="lazy" />
                  )}
                  <span className="cwork__tag">{card.badge}</span>
                  <span className="cwork__over">
                    <b>{card.metric}</b>
                    <span className="cwork__what">{card.what}</span>
                    <span className="cwork__meta">
                      <i>{card.client}</i>
                      {card.service}
                    </span>
                  </span>
                  <span className="cwork__go" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav className="pager" aria-label="Páginas de casos de éxito">
              <button
                type="button"
                aria-label="Página anterior"
                disabled={currentPage === 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={p === currentPage ? 'is-active' : ''}
                  aria-current={p === currentPage ? 'page' : undefined}
                  onClick={() => {
                    setPage(p);
                    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {p}
                </button>
              ))}

              <button
                type="button"
                aria-label="Página siguiente"
                disabled={currentPage === totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* ===== Marcador en Vivo ===== */}
      <section className="sec pt-0" aria-label="Resultados acumulados">
        <div className="wrap">
          <div className="score reveal">
            <div className="score__head">
              <span className="score__live">
                <span className="dot" aria-hidden="true" />
                Marcador de resultados
              </span>
              <span>Actualizado mensualmente</span>
            </div>
            <div className="score__grid">
              <div className="score__cell">
                <span className="score__tile">
                  <AnimatedCounter target={200} />
                  <em>+</em>
                </span>
                <b>Implementaciones activas</b>
              </div>
              <div className="score__cell">
                <span className="score__tile">
                  <AnimatedCounter target={25000} />
                  <em>+</em>
                </span>
                <b>Horas recuperadas</b>
              </div>
              <div className="score__cell">
                <span className="score__tile">
                  <AnimatedCounter target={52} />
                  <em>/año</em>
                </span>
                <b>Actualizaciones semanales</b>
              </div>
              <div className="score__cell score__cell--hl">
                <span className="score__tile">
                  <AnimatedCounter target={98} />
                  <em>%</em>
                </span>
                <b>Clientes que permanecen</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA Carpetas ===== */}
      <section className="sec pt-0">
        <div className="wrap">
          <div className="ccta reveal">
            <div className="ccta__text">
              <span className="cta2__kicker">
                <span className="dot" aria-hidden="true" />2 especialistas disponibles esta semana
              </span>
              <h2>Tu empresa puede ser nuestro caso #201</h2>
              <p>
                Agenda una reunión de 45 minutos. Identificamos cuántas horas pierde tu equipo usando Excel y te
                mostramos cómo digitalizar tu forwarder o empresa de inspecciones.
              </p>
              <div className="cta2__actions">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onOpenBooking('Caso #201 — Reunión operativa')}
                >
                  Agendar Reunión
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
                <a
                  className="cta2__link"
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="ic" aria-hidden="true">
                    <MessageCircle size={16} />
                  </span>
                  WhatsApp {WHATSAPP_SUPPORT_DISPLAY}
                </a>
              </div>
            </div>

            <div className="ccta__art" aria-hidden="true">
              <div className="ccta__folder ccta__folder--back">
                <span className="ccta__tab">#199</span>
              </div>
              <div className="ccta__folder ccta__folder--mid">
                <span className="ccta__tab">#200</span>
              </div>
              <div className="ccta__folder ccta__folder--front">
                <span className="ccta__tab">#201</span>
                <span className="ccta__label">Caso de éxito</span>
                <b>Tu empresa</b>
                <ul>
                  <li className="is-done">
                    <CheckCircle2 size={14} />
                    Reunión operativa 45 min
                  </li>
                  <li className="is-done">
                    <CheckCircle2 size={14} />
                    Adiós a hojas de Excel
                  </li>
                  <li>
                    <Clock size={14} />
                    Módulos a tu medida
                  </li>
                </ul>
                <span className="ccta__stamp">
                  Sigue<b>tú</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BigMarqueeBanner onClick={() => onOpenBooking('Reunión operativa de 45 minutos')} />
    </>
  );
}
