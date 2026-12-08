import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MailOpen,
  Search,
} from 'lucide-react';
import { IMAGES, ROUTE_TO_PATH, type RouteId } from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import { BigMarqueeBanner, Cta2Banner, PageBanner } from './SharedPageSections';

interface BlogPageProps {
  initialTag?: string;
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

type TopicFilter = 'all' | 'agents' | 'automation' | 'voice' | 'strategy' | 'security';

const TOPIC_TABS: { key: TopicFilter; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'agents', label: 'Agentes IA' },
  { key: 'automation', label: 'Operación' },
  { key: 'voice', label: 'Voz Despacho' },
  { key: 'strategy', label: 'Estrategia' },
  { key: 'security', label: 'Seguridad' },
];

interface BlogPostItem {
  id: string;
  route?: RouteId;
  tags: TopicFilter[];
  category: string;
  date: string;
  dateTime: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  bullets: string[];
  keywords: string;
}

const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'tasks-to-automate',
    tags: ['agents'],
    category: 'Agentes IA',
    date: '12 mar 2026',
    dateTime: '2026-03-12',
    readTime: '8 min',
    title: '10 procesos de tráfico y aduanas que debes automatizar en 2026',
    excerpt: 'Las tareas repetitivas que tu mesa de tráfico puede delegar hoy y cuántas horas devuelve cada una a tus ejecutivos.',
    image: IMAGES.dispatchDesk,
    alt: 'Escritorio operativo de freight forwarder con seguimiento multimodal y BL',
    keywords: 'automatizacion forwarder trafico aduanas facturas bl carta porte',
    bullets: [
      'Cotizaciones marítimas y aéreas con tarifas pre-cargadas en menos de 45 segundos',
      'Lectura OCR de BL, packing list y validación automática de fracciones arancelarias',
      'Conciliación de facturas por expediente y reporte ejecutivo semanal de rentabilidad',
    ],
  },
  {
    id: 'agents-vs-chatbots',
    route: 'blog-ai-agents-vs-chatbots',
    tags: ['agents'],
    category: 'Agentes IA',
    date: '8 mar 2026',
    dateTime: '2026-03-08',
    readTime: '6 min',
    title: 'Agentes IA vs chatbots: ¿cuál necesita tu operación forwarder?',
    excerpt: 'Un chatbot responde dudas frecuentes. Un agente operativo actualiza embarques, timbra documentos y coordina con tu CRM.',
    image: IMAGES.controlTower,
    alt: 'Torre de control operativa de comercio exterior con monitoreo en tiempo real',
    keywords: 'agentes ia chatbots crm logistica seguimiento embarques',
    bullets: [
      'Los chatbots consultan manuales; los agentes ejecutan acciones en tu CRM y ERP',
      'Controles de aprobación mantienen las operaciones aduanales y fiscales bajo supervisión',
      'Empieza automatizando estatus de contenedores y escala a facturación y cobro',
    ],
  },
  {
    id: 'roi-formula',
    tags: ['strategy'],
    category: 'Estrategia',
    date: '4 mar 2026',
    dateTime: '2026-03-04',
    readTime: '7 min',
    title: 'Cómo medir las horas perdidas en Excel en tu Freight Forwarder',
    excerpt: 'La fórmula práctica de horas liberadas al dejar Excel, trazabilidad de contenedores y control de inspecciones.',
    image: IMAGES.customsWarehouse,
    alt: 'Almacén fiscal 3PL con control de embarques y código de barras',
    keywords: 'horas excel estrategia detector productividad forwarder inspecciones',
    bullets: [
      'Cálculo base: horas semanales perdidas en Excel y correos × 52 semanas al año',
      'Impacto en capacidad operativa al entregar cotizaciones y reportes antes que nadie',
      'Digitalización progresiva con actualizaciones cada semana de nuestro equipo propio',
    ],
  },
  {
    id: 'voice-hold-music',
    tags: ['voice'],
    category: 'Voz Despacho',
    date: '28 feb 2026',
    dateTime: '2026-02-28',
    readTime: '5 min',
    title: 'Cómo los portales y agentes de voz eliminan las llamadas de “¿dónde viene mi carga?”',
    excerpt: 'Confirmaciones proactivas con transportistas y enlaces en vivo para importadores que reducen llamadas de estatus.',
    image: IMAGES.airFreight,
    alt: 'Operación de carga aérea internacional en plataforma aeroportuaria',
    keywords: 'voz ia despacho transportistas tracking llamadas estatus contenedor',
    bullets: [
      'Cero llamadas sin contestar en arribos fuera de horario o picos portuarios',
      'Conversación natural con registro inmediato de citas en patio y almacén',
      'Resúmenes y evidencias adjuntos automáticamente en el expediente del embarque',
    ],
  },
  {
    id: 'small-business-7',
    tags: ['automation'],
    category: 'Operación',
    date: '22 feb 2026',
    dateTime: '2026-02-22',
    readTime: '6 min',
    title: '7 automatizaciones indispensables en un CRM para Freight Forwarders',
    excerpt: 'Desde el alta de importadores hasta el recordatorio de cobranza: siete mejoras de retorno inmediato.',
    image: IMAGES.intermodalHub,
    alt: 'Terminal intermodal de ferrocarril y autotransporte con contenedores',
    keywords: 'automatizacion crm forwarder onboarding cobranza tarifas',
    bullets: [
      'Alta guiada de importadores con validación de constancia fiscal y documentos',
      'Recordatorios automáticos de pago ligados a facturas CFDI y estados de cuenta',
      'Alertas tempranas de días libres de contenedor antes de generar demoras',
    ],
  },
  {
    id: 'freight-dispatch-bookings',
    tags: ['automation', 'strategy'],
    category: 'Caso de Éxito',
    date: '18 feb 2026',
    dateTime: '2026-02-18',
    readTime: '4 min',
    title: 'Cómo un forwarder escaló 45% su volumen multimodal sin ampliar plantilla',
    excerpt: 'Enlaces de rastreo geoespacial y timbrado Carta Porte automatizado ahorraron 25 horas semanales a tráfico.',
    image: IMAGES.portTerminal,
    alt: 'Terminal portuaria marítima operando contenedores ISO con grúas',
    keywords: 'caso exito freight forwarding carta porte tracking multimodal',
    bullets: [
      'Los links de rastreo redujeron en 70% las consultas telefónicas y correos de estatus',
      'Timbrado automático de Carta Porte 3.1 y CFDI 4.0 directo desde el expediente',
      'Capacidad para operar +45% más cargas con el mismo equipo de coordinación',
    ],
  },
  {
    id: 'data-safety',
    tags: ['security'],
    category: 'Seguridad',
    date: '14 feb 2026',
    dateTime: '2026-02-14',
    readTime: '9 min',
    title: 'Seguridad y confidencialidad de tarifas y clientes en la nube logística',
    excerpt: 'Qué ocurre con tus listas de precios, pedimentos y márgenes, y qué exigir a cualquier plataforma logística en la nube.',
    image: IMAGES.customsWarehouse,
    alt: 'Bóveda operativa y centro logístico 3PL bajo control digital',
    keywords: 'seguridad privacidad cifrado tarifas clientes forwarder cloud',
    bullets: [
      'Contratos de cero retención que garantizan que tus datos no entrenan modelos públicos',
      'Cifrado TLS 1.3 en tránsito y bóvedas AES-256 para sellos digitales e integraciones',
      'Permisos granulares por rol y bitácora completa de cambios sobre tarifas y egresos',
    ],
  },
  {
    id: 'qualify-leads-90s',
    tags: ['agents', 'strategy'],
    category: 'Comercial',
    date: '9 feb 2026',
    dateTime: '2026-02-09',
    readTime: '5 min',
    title: 'Cotiza rutas complejas y responde prospectos de importación en 90 segundos',
    excerpt: 'Califica nuevas solicitudes de flete, consulta tu tarifario histórico y envía la propuesta antes que tu competencia.',
    image: IMAGES.intermodalHub,
    alt: 'Corredor intermodal de carga marítima, ferroviaria y terrestre',
    keywords: 'ventas crm forwarder cotizaciones fletes rapidez comercial',
    bullets: [
      'Enriquecimiento instantáneo de rutas frecuentes, volumen mensual e Incoterms',
      'Envío de propuesta PDF corporativa en menos de 90 segundos desde el CRM',
      'Seguimiento automático hasta la aprobación y conversión directa en embarque',
    ],
  },
];

const POPULAR_TAGS = [
  'Forwarder CRM',
  'Carta Porte',
  'Agentes IA',
  'Tracking',
  'Multimodal',
  'Cotizaciones',
  'Cero Excel',
  'Aduanas',
];
const PER_PAGE = 6;

export function BlogPage({ initialTag = '', onNavigate, onOpenBooking, onOpenDetail }: BlogPageProps) {
  const [topic, setTopic] = useState<TopicFilter>('all');
  const [query, setQuery] = useState(initialTag);
  const [page, setPage] = useState(1);
  const [newsEmail, setNewsEmail] = useState('');
  const [newsMsg, setNewsMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const matchTopic = topic === 'all' || p.tags.includes(topic);
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q);
      return matchTopic && matchQuery;
    });
  }, [topic, query]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visiblePosts = filteredPosts.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const openPost = (post: BlogPostItem) => {
    if (post.route) {
      onNavigate(post.route);
      return;
    }
    onOpenDetail({
      tag: post.category,
      title: post.title,
      meta: `${post.date} · Lectura de ${post.readTime}`,
      image: post.image,
      summary: post.excerpt,
      bullets: post.bullets,
    });
  };

  const handleNewsSubmit = (e: FormEvent) => {
    e.preventDefault();
    const val = newsEmail.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setNewsMsg({ text: 'Por favor ingresa un correo corporativo válido.', type: 'error' });
      return;
    }
    setNewsMsg({ text: '¡Suscripción confirmada! Recibirás nuestra próxima guía el jueves.', type: 'success' });
    setNewsEmail('');
  };

  return (
    <>
      <PageBanner
        word="BLOG"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Blog y Guías' }]}
        titleLead="Blog y"
        titleScribble="Guías"
        lead="Estrategias, manuales prácticos y casos reales sobre CRM logístico, automatización de embarques y productividad para Freight Forwarders."
        primaryButton={{
          label: 'Guía Destacada',
          anchorId: 'featured',
        }}
        secondaryButton={{
          label: 'Ver Artículos',
          icon: <ArrowDown size={18} aria-hidden="true" />,
          onClick: () => document.getElementById('all-posts')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        trustHighlight="14,000+"
        trustText="líderes logísticos leen nuestras guías semanales"
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--read reveal d-2" aria-hidden="true">
            <span className="read__back" />
            <article className="read">
              <span className="read__ribbon" />
              <div className="read__meta">
                <span className="bpost__cat">Guía</span>
                <span>8 min de lectura</span>
              </div>
              <b className="read__title">10 procesos de tráfico para delegar este año</b>
              <p className="read__p">
                <span>Toda agencia tiene capturas manuales</span>
                <span className="read__hl">que consumen horas sin sumar margen.</span>
                <span>Automatízalas desde un solo expediente.</span>
              </p>
              <p className="read__p">
                <span>Empieza por el cuello de botella mayor,</span>
                <span className="read__hl read__hl--2">mide el tiempo ahorrado y escala al resto.</span>
              </p>
              <div className="read__progress">
                <span>
                  <i />
                </span>
                <small>Leyendo</small>
              </div>
            </article>
            <div className="read__stat">
              <b>50+</b>guías operativas
            </div>
          </div>
        }
      />

      {/* ===== Featured Post Section ===== */}
      <section className="sec pb-0" id="featured">
        <div className="wrap">
          <article className="bfeat reveal">
            <a
              aria-hidden="true"
              className="bfeat__img"
              href={ROUTE_TO_PATH['blog-ai-agents-vs-chatbots']}
              tabIndex={-1}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog-ai-agents-vs-chatbots');
              }}
            >
              <img
                src={IMAGES.portTerminal}
                alt="Terminal portuaria operando carga multimodal con grúas y contenedores"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <span className="bfeat__flag">Guía destacada</span>
            </a>

            <div className="bfeat__body">
              <div className="bpost__meta">
                <span className="bpost__cat">Agentes IA</span>
                <time dateTime="2026-03-15">15 mar 2026</time>
                <span>12 min de lectura</span>
              </div>
              <h2>
                <a
                  href={ROUTE_TO_PATH['blog-ai-agents-vs-chatbots']}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog-ai-agents-vs-chatbots');
                  }}
                >
                  La guía completa de automatización e IA para Freight Forwarders en 2026
                </a>
              </h2>
              <p>
                Qué tareas conviene delegar hoy en tu mesa de tráfico, cómo conectar tu tarifario con la facturación y
                cómo medir las horas recuperadas por ejecutivo.
              </p>
              <ul className="bfeat__points">
                <li>
                  <span className="ic" aria-hidden="true">
                    <CheckCircle2 size={16} />
                  </span>
                  Diferencia clara entre chatbots informativos y agentes operativos
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <CheckCircle2 size={16} />
                  </span>
                  Plan de 4 semanas para digitalizar tu operación multimodal
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <CheckCircle2 size={16} />
                  </span>
                  Plantilla gratuita para calcular tu retorno operativo
                </li>
              </ul>
              <div className="bfeat__foot">
                <span className="bpost__author">
                  <img src={IMAGES.team2} alt="Sofía Mendoza" width={40} height={40} referrerPolicy="no-referrer" />
                  <span>
                    <b>Sofía Mendoza</b>Directora de Ingeniería en Automatización
                  </span>
                </span>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('blog-ai-agents-vs-chatbots')}
                >
                  Leer la Guía
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ===== Blog Filter & Grid Layout ===== */}
      <section className="sec" id="all-posts">
        <div className="wrap">
          <div className="bfilter reveal" role="group" aria-label="Filtrar artículos">
            {TOPIC_TABS.map((t) => {
              const active = topic === t.key;
              return (
                <button
                  key={t.key}
                  className={`cat-tab${active ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setTopic(t.key);
                    setPage(1);
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="blayout">
            <div>
              {visiblePosts.length > 0 ? (
                <div className="bgrid" id="postGrid">
                  {visiblePosts.map((post, idx) => (
                    <article key={post.id} className={`bpost reveal is-visible${idx % 2 === 1 ? ' d-1' : ''}`}>
                      <a
                        aria-hidden="true"
                        className="bpost__img"
                        href={post.route ? ROUTE_TO_PATH[post.route] : '#post'}
                        tabIndex={-1}
                        onClick={(e) => {
                          e.preventDefault();
                          openPost(post);
                        }}
                      >
                        <img src={post.image} alt={post.alt} referrerPolicy="no-referrer" loading="lazy" />
                      </a>
                      <div className="bpost__meta">
                        <span className="bpost__cat">{post.category}</span>
                        <time dateTime={post.dateTime}>{post.date}</time>
                        <span>{post.readTime}</span>
                      </div>
                      <h3>
                        <a
                          href={post.route ? ROUTE_TO_PATH[post.route] : '#post'}
                          onClick={(e) => {
                            e.preventDefault();
                            openPost(post);
                          }}
                        >
                          {post.title}
                        </a>
                      </h3>
                      <p>{post.excerpt}</p>
                      <button
                        type="button"
                        className="bpost__more border-0 bg-transparent p-0 cursor-pointer"
                        onClick={() => openPost(post)}
                      >
                        Leer artículo
                        <span className="ic" aria-hidden="true">
                          <ArrowUpRight size={15} />
                        </span>
                      </button>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="faqx__empty bgrid__empty">
                  <span className="faqx__ico">
                    <Search size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <b>No hay artículos que coincidan con tu búsqueda.</b>
                    Prueba con otra palabra o{' '}
                    <button
                      type="button"
                      className="border-0 bg-transparent p-0 underline font-bold cursor-pointer text-inherit"
                      onClick={() => {
                        setTopic('all');
                        setQuery('');
                        setPage(1);
                      }}
                    >
                      restablece los filtros
                    </button>
                    .
                  </div>
                </div>
              )}

              {totalPages > 1 && (
                <nav className="pager" aria-label="Páginas del blog">
                  <button
                    type="button"
                    aria-label="Página anterior"
                    disabled={currentPage === 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1));
                      document.getElementById('all-posts')?.scrollIntoView({ behavior: 'smooth' });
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
                        document.getElementById('all-posts')?.scrollIntoView({ behavior: 'smooth' });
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
                      document.getElementById('all-posts')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </nav>
              )}
            </div>

            <aside className="bside">
              <div className="bside__box">
                <label className="bside__title" htmlFor="blogSearch">
                  Buscar
                </label>
                <div className="faqx__search">
                  <span className="ic" aria-hidden="true">
                    <Search size={18} />
                  </span>
                  <input
                    type="search"
                    id="blogSearch"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Buscar artículos…"
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="bside__box">
                <h3 className="bside__title">Más leídos</h3>
                <ol className="bside__top">
                  <li>
                    <a
                      href="#post"
                      onClick={(e) => {
                        e.preventDefault();
                        openPost(BLOG_POSTS[0]);
                      }}
                    >
                      <span>01</span>10 procesos de tráfico y aduanas que debes automatizar en 2026
                    </a>
                  </li>
                  <li>
                    <a
                      href="#post"
                      onClick={(e) => {
                        e.preventDefault();
                        openPost(BLOG_POSTS[2]);
                      }}
                    >
                      <span>02</span>Cómo medir las horas perdidas en Excel en tu Forwarder
                    </a>
                  </li>
                  <li>
                    <a
                      href="#post"
                      onClick={(e) => {
                        e.preventDefault();
                        openPost(BLOG_POSTS[6]);
                      }}
                    >
                      <span>03</span>Seguridad y confidencialidad de tarifas en la nube logística
                    </a>
                  </li>
                </ol>
              </div>

              <div className="bside__box">
                <h3 className="bside__title">Etiquetas populares</h3>
                <div className="bside__tags">
                  {POPULAR_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`border-0 cursor-pointer${query.toLowerCase() === tag.toLowerCase() ? ' is-active' : ''}`}
                      onClick={() => {
                        setQuery((prev) => (prev.toLowerCase() === tag.toLowerCase() ? '' : tag));
                        setPage(1);
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bside__news">
                <span className="bside__news-ico">
                  <MailOpen size={20} aria-hidden="true" />
                </span>
                <h3>Un consejo logístico práctico cada jueves</h3>
                <p>Únete a más de 14,000 directores operativos. Cinco minutos de lectura, cero spam.</p>
                <form onSubmit={handleNewsSubmit} noValidate>
                  <label className="sr-only" htmlFor="sideNewsEmail">
                    Correo electrónico
                  </label>
                  <input
                    className="form-control"
                    type="email"
                    id="sideNewsEmail"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    placeholder="nombre@tuempresa.com"
                    required
                  />
                  <button className="btn-x btn-x--accent" type="submit">
                    Suscribirme
                    <span className="btn-x__icon">
                      <ArrowRight size={18} aria-hidden="true" />
                    </span>
                  </button>
                  {newsMsg && (
                    <p className={`form-msg is-${newsMsg.type}`} aria-live="polite">
                      {newsMsg.text}
                    </p>
                  )}
                </form>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Cta2Banner
        pt0
        word="REUNIÓN"
        kicker="¿Prefieres verlo aplicado a tu operación?"
        heading="Recibe asesoría directa para tu Forwarder o Inspecciones"
        description="En una reunión de 45 minutos revisamos tus rutas, archivos de Excel y Carta Porte para mostrarte cómo digitalizarte."
        primaryLabel="Agendar Reunión"
        onPrimaryClick={() => onNavigate('book-call')}
        secondaryMode="booking"
        secondaryLabel="Probar Plataforma"
        onSecondaryClick={() => onNavigate('signup')}
        perks={['45 minutos en vivo', 'Desarrolladores propios', 'Módulos a la medida']}
        chat={{
          avatar: 'SM',
          name: 'Sofía Mendoza · Implementación',
          status: 'En línea · Equipo WiseShips',
          msg1: '¿Te sirvió la guía? Puedo mostrarte cómo aplicarlo en tus expedientes.',
          msgMe: 'Sí, por favor. Todavía cotizamos y actualizamos estatus en Excel.',
          msg2: 'Con actualizaciones semanales y migración guiada lo dejas en automático. Revisémoslo juntos.',
        }}
        badgeText="AGENDAR REUNIÓN • AGENDAR REUNIÓN • "
      />

      <BigMarqueeBanner
        items={['Guías para Freight Forwarders e Inspecciones', 'Adiós al Excel', 'Actualizaciones cada semana']}
        onClick={() => onOpenBooking('Reunión operativa de 45 minutos')}
      />
    </>
  );
}
