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
import { useLanguage } from '../../context/LanguageContext';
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

const PER_PAGE = 6;

export function BlogPage({ initialTag = '', onNavigate, onOpenBooking, onOpenDetail }: BlogPageProps) {
  const { tr } = useLanguage();
  const [topic, setTopic] = useState<TopicFilter>('all');
  const [query, setQuery] = useState(initialTag);
  const [page, setPage] = useState(1);
  const [newsEmail, setNewsEmail] = useState('');
  const [newsMsg, setNewsMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const topicTabs: { key: TopicFilter; label: string }[] = [
    { key: 'all', label: tr('Todos', 'All') },
    { key: 'agents', label: tr('Agentes IA', 'AI Agents') },
    { key: 'automation', label: tr('Operación', 'Operations') },
    { key: 'voice', label: tr('Voz Despacho', 'Dispatch Tracking') },
    { key: 'strategy', label: tr('Estrategia', 'Strategy') },
    { key: 'security', label: tr('Seguridad', 'Security') },
  ];

  const popularTags = [
    'Forwarder CRM',
    'Carta Porte',
    tr('Agentes IA', 'AI Agents'),
    'Tracking',
    'Multimodal',
    tr('Cotizaciones', 'Quoting'),
    tr('Cero Excel', 'Zero Excel'),
    tr('Aduanas', 'Customs'),
  ];

  const blogPosts: BlogPostItem[] = [
    {
      id: 'tasks-to-automate',
      tags: ['agents'],
      category: tr('Agentes IA', 'AI Agents'),
      date: tr('12 mar 2026', 'Mar 12, 2026'),
      dateTime: '2026-03-12',
      readTime: '8 min',
      title: tr(
        '10 procesos de tráfico y aduanas que conviene digitalizar hoy',
        '10 dispatch and customs workflows worth digitizing today'
      ),
      excerpt: tr(
        'Las capturas repetitivas que tu mesa de tráfico puede centralizar en el CRM y cómo estructurarlas paso a paso.',
        'The repetitive data-entry steps your dispatch team can centralize inside the CRM and how to roll them out cleanly.'
      ),
      image: IMAGES.dispatchDesk,
      alt: tr(
        'Escritorio operativo de freight forwarder con seguimiento multimodal y BL',
        'Freight forwarder operations desk managing multimodal tracking and BLs'
      ),
      keywords: 'automatizacion automation forwarder trafico dispatch aduanas customs facturas bl carta porte',
      bullets: [
        tr(
          'Cotizaciones marítimas y aéreas con tarifarios centralizados',
          'Ocean and air quotes generated from centralized carrier tariff books'
        ),
        tr(
          'Lectura estructurada de BL, packing list y control de fracciones arancelarias',
          'Structured BL and packing list extraction alongside HS code control'
        ),
        tr(
          'Conciliación de facturas por expediente y reporte ejecutivo de rentabilidad',
          'Per-shipment invoice reconciliation and live job margin summaries'
        ),
      ],
    },
    {
      id: 'agents-vs-chatbots',
      route: 'blog-ai-agents-vs-chatbots',
      tags: ['agents'],
      category: tr('Agentes IA', 'AI Agents'),
      date: tr('8 mar 2026', 'Mar 8, 2026'),
      dateTime: '2026-03-08',
      readTime: '6 min',
      title: tr(
        'Asistentes informativos vs automatización CRM en tu Forwarder',
        'Informational chatbots vs CRM workflow automation in your Forwarder'
      ),
      excerpt: tr(
        'Un bot responde dudas frecuentes. Un flujo operativo conectado actualiza embarques, prepara timbrados y sincroniza tu CRM.',
        'A basic bot answers FAQs. A connected operational workflow updates shipments, stages billing, and syncs your CRM.'
      ),
      image: IMAGES.controlTower,
      alt: tr(
        'Torre de control operativa de comercio exterior con seguimiento digital',
        'International trade control tower with live digital milestone tracking'
      ),
      keywords: 'agentes ia agents chatbots crm logistica logistics seguimiento tracking embarques',
      bullets: [
        tr(
          'Los bots consultan respuestas fijas; la automatización CRM actualiza tus expedientes',
          'Bots return static answers; CRM automation updates live shipment records'
        ),
        tr(
          'Controles de aprobación mantienen las operaciones aduanales y fiscales bajo supervisión',
          'Approval gates keep customs and fiscal filings under human supervision'
        ),
        tr(
          'Empieza ordenando el estatus de contenedores y escala hacia facturación y cobro',
          'Start with container milestones and expand straight into billing and collections'
        ),
      ],
    },
    {
      id: 'roi-formula',
      tags: ['strategy'],
      category: tr('Estrategia', 'Strategy'),
      date: tr('4 mar 2026', 'Mar 4, 2026'),
      dateTime: '2026-03-04',
      readTime: '7 min',
      title: tr(
        'Cómo auditar las horas invertidas en Excel en tu Freight Forwarder',
        'How to audit spreadsheet hours across your Freight Forwarder team'
      ),
      excerpt: tr(
        'Criterios prácticos para identificar cuellos de botella entre hojas de cálculo, trazabilidad de contenedores y reportes de inspección.',
        'Practical benchmarks to expose bottlenecks across workbooks, container free-day logs, and yard inspection reports.'
      ),
      image: IMAGES.customsWarehouse,
      alt: tr(
        'Almacén fiscal 3PL con control de embarques y código de barras',
        'Bonded 3PL warehouse tracking shipments with barcode verification'
      ),
      keywords: 'horas excel spreadsheets estrategia strategy detector productividad forwarder inspecciones',
      bullets: [
        tr(
          'Mapea cuánto tiempo invierte tráfico consolidando versiones duplicadas de Excel',
          'Measure how many hours dispatch spends reconciling duplicate Excel versions'
        ),
        tr(
          'Evalúa la velocidad de respuesta comercial frente a cotizaciones urgentes',
          'Benchmark quoting turnaround times on time-sensitive shipper RFQs'
        ),
        tr(
          'Digitalización progresiva respaldada por nuestro equipo propio de desarrollo',
          'Phased digitization backed directly by our internal engineering team'
        ),
      ],
    },
    {
      id: 'voice-hold-music',
      tags: ['voice'],
      category: 'Tracking',
      date: tr('28 feb 2026', 'Feb 28, 2026'),
      dateTime: '2026-02-28',
      readTime: '5 min',
      title: tr(
        'Cómo los portales públicos reducen las llamadas de “¿dónde viene mi carga?”',
        'How public live links cut down “where is my cargo?” status calls'
      ),
      excerpt: tr(
        'Enlaces compartibles con ubicación, ETA e hitos documentales para que cada importador consulte su estatus sin saturar a tráfico.',
        'Shareable links with container coordinates, ETAs, and document milestones so importers self-serve without flooding dispatch.'
      ),
      image: IMAGES.airFreight,
      alt: tr(
        'Operación de carga aérea internacional en plataforma aeroportuaria',
        'International air freight loading on airport ramp'
      ),
      keywords: 'tracking enlaces links estatus status contenedor container transportistas carriers',
      bullets: [
        tr(
          'Acceso limpio desde navegador móvil sin usuarios ni contraseñas adicionales',
          'Clean mobile browser access with zero extra passwords or logins'
        ),
        tr(
          'Actualización inmediata de citas en patio, almacén y liberación aduanal',
          'Instant milestone updates for yard appointments, warehouse release, and customs'
        ),
        tr(
          'Historial y evidencias adjuntos directamente dentro del expediente',
          'Timestamped milestones and POD evidence tied straight to the job file'
        ),
      ],
    },
    {
      id: 'small-business-7',
      tags: ['automation'],
      category: tr('Operación', 'Operations'),
      date: tr('22 feb 2026', 'Feb 22, 2026'),
      dateTime: '2026-02-22',
      readTime: '6 min',
      title: tr(
        '7 flujos indispensables en un CRM para Freight Forwarders',
        '7 essential workflows in a Freight Forwarder CRM'
      ),
      excerpt: tr(
        'Desde el alta fiscal de importadores hasta el recordatorio de cobranza: siete ordenamientos de alto impacto operativo.',
        'From shipper tax-ID onboarding to overdue invoice reminders: seven structural upgrades with immediate operational impact.'
      ),
      image: IMAGES.intermodalHub,
      alt: tr(
        'Terminal intermodal de ferrocarril y autotransporte con contenedores',
        'Intermodal rail and freight trucking hub with stacked containers'
      ),
      keywords: 'automatizacion automation crm forwarder onboarding cobranza billing tarifas rates',
      bullets: [
        tr(
          'Alta guiada de importadores con validación de RFC SAT y documentos',
          'Guided shipper onboarding with tax ID validation and compliance files'
        ),
        tr(
          'Seguimiento de pagos ligado a facturas CFDI 4.0 y estados de cuenta',
          'Receivables tracking linked directly to stamped invoices and statements'
        ),
        tr(
          'Alertas tempranas de días libres de contenedor antes de generar demoras',
          'Early port free-day alerts before containers accrue demurrage fees'
        ),
      ],
    },
    {
      id: 'freight-dispatch-bookings',
      tags: ['automation', 'strategy'],
      category: tr('Operación', 'Operations'),
      date: tr('18 feb 2026', 'Feb 18, 2026'),
      dateTime: '2026-02-18',
      readTime: '4 min',
      title: tr(
        'Cómo escalar tu operación multimodal sin multiplicar la captura manual',
        'How to scale multimodal freight volume without scaling manual entry'
      ),
      excerpt: tr(
        'Centralizar tracking ISO 6346, bóveda AWS S3 y timbrado Carta Porte 3.1 permite operar más embarques con mayor orden.',
        'Unifying ISO 6346 tracking, AWS S3 document vaults, and automated billing lets your team handle more volume cleanly.'
      ),
      image: IMAGES.portTerminal,
      alt: tr(
        'Terminal portuaria marítima operando contenedores ISO con grúas',
        'Ocean container port terminal operating gantry cranes'
      ),
      keywords: 'freight forwarding carta porte tracking multimodal iso 6346 s3',
      bullets: [
        tr(
          'Enlaces públicos de seguimiento reducen consultas manuales de estatus',
          'Public tracking portals cut repetitive customer status requests'
        ),
        tr(
          'Timbrado de Carta Porte 3.1 y CFDI 4.0 directo desde los datos del expediente',
          'Carta Porte 3.1 and CFDI 4.0 issued straight from shipment records'
        ),
        tr(
          'Mismo equipo de tráfico coordinando más volumen con reglas claras',
          'Same dispatch desk handling higher freight volume with clear accountability'
        ),
      ],
    },
    {
      id: 'data-safety',
      tags: ['security'],
      category: tr('Seguridad', 'Security'),
      date: tr('14 feb 2026', 'Feb 14, 2026'),
      dateTime: '2026-02-14',
      readTime: '9 min',
      title: tr(
        'Seguridad y confidencialidad de tarifas y clientes en la nube logística',
        'Protecting confidential carrier rates and shipper data in freight cloud tools'
      ),
      excerpt: tr(
        'Cómo proteger tus listas de precios, pedimentos y márgenes, y qué arquitectura exigir a tu plataforma logística.',
        'How to safeguard proprietary rate cards, customs entries, and net margins—and what cloud controls to demand.'
      ),
      image: IMAGES.customsWarehouse,
      alt: tr(
        'Bóveda operativa y centro logístico 3PL bajo control digital',
        'Secured 3PL warehouse and digital customs document vault'
      ),
      keywords: 'seguridad security privacidad cifrado encryption tarifas rates clientes forwarder cloud aws s3',
      bullets: [
        tr(
          'Aislamiento por empresa para que tus tarifas nunca se mezclen ni expongan',
          'Strict tenant isolation so your rate sheets and accounts never leak'
        ),
        tr(
          'Cifrado TLS 1.3 en tránsito y bóveda AES-256 para archivos en AWS S3',
          'TLS 1.3 in transit and AES-256 encryption at rest on AWS S3 vaults'
        ),
        tr(
          'Permisos granulares por rol y bitácora de cambios sobre tarifas y egresos',
          'Role-based permissions and audit trails across rates and payables'
        ),
      ],
    },
    {
      id: 'qualify-leads-90s',
      tags: ['agents', 'strategy'],
      category: tr('Comercial', 'Commercial'),
      date: tr('9 feb 2026', 'Feb 9, 2026'),
      dateTime: '2026-02-09',
      readTime: '5 min',
      title: tr(
        'Estandariza cotizaciones complejas desde tu CRM Forwarder',
        'Standardize complex multimodal RFQs inside your Forwarder CRM'
      ),
      excerpt: tr(
        'Califica nuevas solicitudes de flete, consulta tus tarifarios cargados y envía propuestas claras sin armar excels desde cero.',
        'Qualify freight inquiries, pull preloaded carrier tariffs, and issue structured quotes without building fresh spreadsheets.'
      ),
      image: IMAGES.intermodalHub,
      alt: tr(
        'Corredor intermodal de carga marítima, ferroviaria y terrestre',
        'Intermodal ocean, rail, and trucking freight corridor'
      ),
      keywords: 'ventas sales crm forwarder cotizaciones quoting fletes comercial',
      bullets: [
        tr(
          'Estructura de rutas frecuentes, cubicaje e Incoterms desde el CRM',
          'Standardize recurring lanes, CBM calculations, and Incoterms in the CRM'
        ),
        tr(
          'Envío de propuesta corporativa aprobable en línea por el importador',
          'Send interactive branded quotes shippers can approve in one click'
        ),
        tr(
          'Seguimiento programado hasta convertir la cotización en embarque activo',
          'Automated reminders until the quote converts into an active shipment'
        ),
      ],
    },
  ];

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((p) => {
      const matchTopic = topic === 'all' || p.tags.includes(topic);
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q);
      return matchTopic && matchQuery;
    });
  }, [topic, query, blogPosts]);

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
      meta: tr(`${post.date} · Lectura de ${post.readTime}`, `${post.date} · ${post.readTime} read`),
      image: post.image,
      summary: post.excerpt,
      bullets: post.bullets,
    });
  };

  const handleNewsSubmit = (e: FormEvent) => {
    e.preventDefault();
    const val = newsEmail.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setNewsMsg({
        text: tr('Por favor ingresa un correo corporativo válido.', 'Please enter a valid work email address.'),
        type: 'error',
      });
      return;
    }
    setNewsMsg({
      text: tr(
        '¡Suscripción confirmada! Recibirás nuestra próxima guía el jueves.',
        'Subscribed! Look out for our next freight playbook on Thursday.'
      ),
      type: 'success',
    });
    setNewsEmail('');
  };

  return (
    <>
      <PageBanner
        word="BLOG"
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Blog y Guías', 'Blog & Guides') },
        ]}
        titleLead={tr('Blog y', 'Playbooks &')}
        titleScribble={tr('Guías', 'Insights')}
        lead={tr(
          'Estrategias, manuales prácticos y casos reales sobre CRM logístico, automatización de embarques y productividad para Freight Forwarders.',
          'Operational playbooks, workflow guides, and practical strategies on freight CRM systems, dispatch order, and billing precision.'
        )}
        primaryButton={{
          label: tr('Guía Destacada', 'Featured Guide'),
          anchorId: 'featured',
        }}
        secondaryButton={{
          label: tr('Ver Artículos', 'Browse Articles'),
          icon: <ArrowDown size={18} aria-hidden="true" />,
          onClick: () => document.getElementById('all-posts')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        trustHighlight="B2B"
        trustText={tr('guías técnicas enfocadas en comercio exterior y CRM', 'practical guides built for global freight & CRM')}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--read reveal d-2" aria-hidden="true">
            <span className="read__back" />
            <article className="read">
              <span className="read__ribbon" />
              <div className="read__meta">
                <span className="bpost__cat">{tr('Guía', 'Guide')}</span>
                <span>{tr('8 min de lectura', '8 min read')}</span>
              </div>
              <b className="read__title">
                {tr('10 procesos de tráfico para digitalizar hoy', '10 dispatch workflows to digitize now')}
              </b>
              <p className="read__p">
                <span>{tr('Toda agencia tiene capturas manuales', 'Every forwarder has manual entry')}</span>
                <span className="read__hl">
                  {tr('que consumen horas sin sumar margen.', 'that drains hours without adding margin.')}
                </span>
                <span>{tr('Centralízalas desde un solo expediente.', 'Centralize them into a single shipment record.')}</span>
              </p>
              <p className="read__p">
                <span>{tr('Empieza por el cuello de botella mayor,', 'Start with your biggest bottleneck,')}</span>
                <span className="read__hl read__hl--2">
                  {tr('ordena tu equipo y escala al resto.', 'align dispatch and scale outward.')}
                </span>
              </p>
              <div className="read__progress">
                <span>
                  <i />
                </span>
                <small>{tr('Leyendo', 'Reading')}</small>
              </div>
            </article>
            <div className="read__stat">
              <b>Playbooks</b>
              {tr('guías técnicas', 'field guides')}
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
                alt={tr(
                  'Terminal portuaria operando carga multimodal con grúas y contenedores',
                  'Ocean container port terminal operating gantry cranes'
                )}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <span className="bfeat__flag">{tr('Guía destacada', 'Featured guide')}</span>
            </a>

            <div className="bfeat__body">
              <div className="bpost__meta">
                <span className="bpost__cat">{tr('Agentes IA', 'AI Agents')}</span>
                <time dateTime="2026-03-15">{tr('15 mar 2026', 'Mar 15, 2026')}</time>
                <span>{tr('12 min de lectura', '12 min read')}</span>
              </div>
              <h2>
                <a
                  href={ROUTE_TO_PATH['blog-ai-agents-vs-chatbots']}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog-ai-agents-vs-chatbots');
                  }}
                >
                  {tr(
                    'La guía completa de automatización e IA para Freight Forwarders en 2026',
                    'The complete guide to workflow automation & CRM execution for Freight Forwarders in 2026'
                  )}
                </a>
              </h2>
              <p>
                {tr(
                  'Qué tareas conviene delegar hoy en tu mesa de tráfico, cómo conectar tu tarifario con la facturación y cómo medir las horas recuperadas por ejecutivo.',
                  'Which manual steps dispatch should automate first, how to tie rate quotes straight to billing, and how to measure hours reclaimed per desk.'
                )}
              </p>
              <ul className="bfeat__points">
                <li>
                  <span className="ic" aria-hidden="true">
                    <CheckCircle2 size={16} />
                  </span>
                  {tr(
                    'Diferencia clara entre chatbots informativos y agentes operativos',
                    'Clear distinction between FAQ chatbots and operational CRM agents'
                  )}
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <CheckCircle2 size={16} />
                  </span>
                  {tr(
                    'Plan de 4 semanas para digitalizar tu operación multimodal',
                    'Four-week phased blueprint to digitize multimodal operations'
                  )}
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <CheckCircle2 size={16} />
                  </span>
                  {tr(
                    'Plantilla gratuita para calcular tu retorno operativo',
                    'Practical checklist to benchmark operational time saved'
                  )}
                </li>
              </ul>
              <div className="bfeat__foot">
                <span className="bpost__author">
                  <span className="person__av av-a" aria-hidden="true">
                    WS
                  </span>
                  <span>
                    <b>{tr('Equipo Técnico · WiseShips', 'WiseShips Engineering Team')}</b>
                    {tr('Arquitectura y Producto Logístico', 'Logistics Product & Architecture')}
                  </span>
                </span>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('blog-ai-agents-vs-chatbots')}
                >
                  {tr('Leer la Guía', 'Read the Guide')}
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
          <div className="bfilter reveal" role="group" aria-label={tr('Filtrar artículos', 'Filter articles')}>
            {topicTabs.map((t) => {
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
                        {tr('Leer artículo', 'Read article')}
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
                    <b>{tr('No hay artículos que coincidan con tu búsqueda.', 'No articles match your search.')}</b>
                    {tr('Prueba con otra palabra o ', 'Try another term or ')}
                    <button
                      type="button"
                      className="border-0 bg-transparent p-0 underline font-bold cursor-pointer text-inherit"
                      onClick={() => {
                        setTopic('all');
                        setQuery('');
                        setPage(1);
                      }}
                    >
                      {tr('restablece los filtros', 'reset filters')}
                    </button>
                    .
                  </div>
                </div>
              )}

              {totalPages > 1 && (
                <nav className="pager" aria-label={tr('Páginas del blog', 'Blog pagination')}>
                  <button
                    type="button"
                    aria-label={tr('Página anterior', 'Previous page')}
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
                    aria-label={tr('Página siguiente', 'Next page')}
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
                  {tr('Buscar', 'Search')}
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
                    placeholder={tr('Buscar artículos…', 'Search guides…')}
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="bside__box">
                <h3 className="bside__title">{tr('Más leídos', 'Most Read')}</h3>
                <ol className="bside__top">
                  <li>
                    <a
                      href="#post"
                      onClick={(e) => {
                        e.preventDefault();
                        openPost(blogPosts[0]);
                      }}
                    >
                      <span>01</span>
                      {tr(
                        '10 procesos de tráfico y aduanas que debes automatizar en 2026',
                        '10 dispatch and customs workflows worth digitizing in 2026'
                      )}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#post"
                      onClick={(e) => {
                        e.preventDefault();
                        openPost(blogPosts[2]);
                      }}
                    >
                      <span>02</span>
                      {tr(
                        'Cómo medir las horas perdidas en Excel en tu Forwarder',
                        'How to audit spreadsheet hours across your Forwarder'
                      )}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#post"
                      onClick={(e) => {
                        e.preventDefault();
                        openPost(blogPosts[6]);
                      }}
                    >
                      <span>03</span>
                      {tr(
                        'Seguridad y confidencialidad de tarifas en la nube logística',
                        'Rate confidentiality & encryption in freight cloud tools'
                      )}
                    </a>
                  </li>
                </ol>
              </div>

              <div className="bside__box">
                <h3 className="bside__title">{tr('Etiquetas populares', 'Popular Tags')}</h3>
                <div className="bside__tags">
                  {popularTags.map((tag) => (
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
                <h3>{tr('Un consejo logístico práctico en tu bandeja', 'One practical freight playbook in your inbox')}</h3>
                <p>
                  {tr(
                    'Guías operativas sobre CRM Forwarder, Carta Porte 3.1 y bóveda S3. Cero spam.',
                    'Field guides on Forwarder CRM workflows, billing compliance, and AWS S3 vaults. Zero spam.'
                  )}
                </p>
                <form onSubmit={handleNewsSubmit} noValidate>
                  <label className="sr-only" htmlFor="sideNewsEmail">
                    {tr('Correo electrónico', 'Work email')}
                  </label>
                  <input
                    className="form-control"
                    type="email"
                    id="sideNewsEmail"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    placeholder={tr('nombre@tuempresa.com', 'name@company.com')}
                    required
                  />
                  <button className="btn-x btn-x--accent" type="submit">
                    {tr('Suscribirme', 'Subscribe')}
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
        word={tr('REUNIÓN', 'MEETING')}
        kicker={tr('¿Prefieres verlo aplicado a tu operación?', 'Prefer a live walk-through on your routes?')}
        heading={tr(
          'Recibe asesoría directa para tu Forwarder o Inspecciones',
          'Get direct guidance for your Freight Forwarder or Inspection team'
        )}
        description={tr(
          'En una sesión de 45 minutos revisamos tus rutas, archivos de Excel y Carta Porte para mostrarte cómo digitalizarte.',
          'In a 45-minute call we review your lanes, spreadsheets, and document handoffs to map your digital migration.'
        )}
        primaryLabel={tr('Agendar Reunión', 'Book a Meeting')}
        onPrimaryClick={() => onNavigate('book-call')}
        secondaryMode="booking"
        secondaryLabel={tr('Probar Plataforma', 'Activate Account')}
        onSecondaryClick={() => onNavigate('signup')}
        perks={[
          tr('45 minutos en vivo', '45 minutes live'),
          tr('Desarrolladores propios', 'In-house engineering'),
          tr('Módulos a la medida', 'Tailored modules'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Equipo WiseShips · Implementación', 'WiseShips Onboarding Team'),
          status: tr('Lun–Vie · 9:00 AM – 3:00 PM CDMX', 'Mon–Fri · 9:00 AM – 3:00 PM CDMX'),
          msg1: tr(
            '¿Te sirvió la guía? Podemos mostrarte cómo aplicarlo en tus propios expedientes.',
            'Found the guide useful? We can walk through how it applies to your live shipment files.'
          ),
          msgMe: tr(
            'Sí, por favor. Todavía cotizamos y actualizamos estatus en Excel.',
            'Yes please. We still quote and update shipment statuses inside Excel.'
          ),
          msg2: tr(
            'Con migración guiada y tarifarios centralizados lo dejas en orden rápido. Revisémoslo juntos.',
            'With guided onboarding and centralized tariff sheets, we get your desk organized fast.'
          ),
        }}
        badgeText={tr('AGENDAR REUNIÓN • AGENDAR REUNIÓN • ', 'BOOK A MEETING • BOOK A MEETING • ')}
      />

      <BigMarqueeBanner
        items={[
          tr('Guías para Freight Forwarders e Inspecciones', 'Guides for Freight Forwarders & Inspections'),
          tr('Adiós al Excel', 'Leave Excel Behind'),
          tr('Ingeniería propia', 'In-house engineering'),
        ]}
        onClick={() => onOpenBooking(tr('Reunión operativa de 45 minutos', '45-minute technical call'))}
      />
    </>
  );
}
