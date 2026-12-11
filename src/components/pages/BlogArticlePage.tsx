import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Facebook,
  FileSpreadsheet,
  Lightbulb,
  Link2,
  Linkedin,
  MailOpen,
  MessageSquare,
  Twitter,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { IMAGES, ROUTE_TO_PATH, type RouteId } from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import { BigMarqueeBanner } from './SharedPageSections';

interface BlogArticlePageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

interface ArticleComment {
  id: string;
  author: string;
  initials: string;
  date: string;
  text: string;
  isReply?: boolean;
  avatarImg?: string;
}

const TOC_IDS = ['t1', 't2', 't3', 't4', 't5'] as const;

const INITIAL_COMMENTS: ArticleComment[] = [];

export function BlogArticlePage({ onNavigate, onOpenDetail }: BlogArticlePageProps) {
  const { tr } = useLanguage();
  const [activeToc, setActiveToc] = useState('t1');
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<ArticleComment[]>(INITIAL_COMMENTS);
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cMsg, setCMsg] = useState('');
  const [cFeedback, setCFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [newsEmail, setNewsEmail] = useState('');
  const [newsFeedback, setNewsFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const tocItems = [
    { id: 't1', label: tr('Qué hace un chatbot informativo', 'What an informational chatbot does') },
    { id: 't2', label: tr('Qué hace un agente operativo', 'What an operational CRM agent does') },
    { id: 't3', label: tr('Cuándo basta un chatbot', 'When a basic chatbot is enough') },
    { id: 't4', label: tr('Cuándo necesitas un agente CRM', 'When you need a CRM workflow agent') },
    { id: 't5', label: tr('Cómo combinar ambos', 'How to combine both cleanly') },
  ];

  useEffect(() => {
    const headings = TOC_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!('IntersectionObserver' in window) || headings.length === 0) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveToc(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    headings.forEach((h) => spy.observe(h));
    return () => spy.disconnect();
  }, []);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cEmail.trim() || !cMsg.trim()) {
      setCFeedback({
        text: tr('Por favor completa tu nombre, correo y comentario.', 'Please fill in your name, email, and comment.'),
        type: 'error',
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail.trim())) {
      setCFeedback({
        text: tr('Por favor ingresa un correo electrónico válido.', 'Please enter a valid email address.'),
        type: 'error',
      });
      return;
    }
    const initials = cName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');
    setComments((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        author: cName.trim(),
        initials: initials || 'TU',
        date: tr('Justo ahora', 'Just now'),
        text: cMsg.trim(),
      },
    ]);
    setCName('');
    setCEmail('');
    setCMsg('');
    setCFeedback({
      text: tr(
        '¡Comentario publicado! Gracias por participar en la conversación.',
        'Comment posted! Thanks for joining the discussion.'
      ),
      type: 'success',
    });
  };

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    const val = newsEmail.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setNewsFeedback({
        text: tr('Por favor ingresa un correo electrónico válido.', 'Please enter a valid work email address.'),
        type: 'error',
      });
      return;
    }
    setNewsFeedback({
      text: tr('¡Suscrito! La próxima edición llega el jueves.', 'Subscribed! Our next dispatch arrives Thursday.'),
      type: 'success',
    });
    setNewsEmail('');
  };

  const relatedArticles = [
    {
      img: IMAGES.airFreight,
      alt: tr('Carga aérea prioritaria en plataforma internacional', 'Priority air freight handling on international ramp'),
      cat: tr('Voz Despacho', 'Dispatch Tracking'),
      date: tr('26 feb 2026', 'Feb 26, 2026'),
      time: '5 min',
      title: tr(
        'Cómo eliminar las llamadas de “¿dónde viene mi carga?”',
        'How to cut down “where is my cargo?” status calls'
      ),
      summary: tr(
        'Confirmaciones automáticas con transportistas y portales de rastreo que liberan a tráfico.',
        'Automated carrier check-ins and live client portals that free up your dispatch team.'
      ),
    },
    {
      img: IMAGES.intermodalHub,
      alt: tr('Terminal intermodal de contenedores y autotransporte', 'Intermodal rail and trucking transfer hub'),
      cat: tr('Operación', 'Operations'),
      date: tr('22 feb 2026', 'Feb 22, 2026'),
      time: '6 min',
      title: tr(
        '7 automatizaciones indispensables en un CRM Forwarder',
        '7 must-have workflows in a Freight Forwarder CRM'
      ),
      summary: tr(
        'Desde el alta de clientes hasta recordatorios de cobranza: mejoras de retorno inmediato.',
        'From client tax-ID onboarding to automated A/R reminders with immediate payback.'
      ),
    },
    {
      img: IMAGES.portTerminal,
      alt: tr('Terminal marítima de contenedores en puerto internacional', 'International ocean port container terminal'),
      cat: tr('Operación', 'Operations'),
      date: tr('18 feb 2026', 'Feb 18, 2026'),
      time: '5 min',
      title: tr(
        'Cómo escalar tu volumen multimodal sin multiplicar Excel',
        'How to scale multimodal volume without multiplying Excel files'
      ),
      summary: tr(
        'Rastreo geoespacial ISO 6346 y timbrado Carta Porte desde el expediente liberan tiempo operativo al equipo.',
        'ISO 6346 geospatial tracking and direct Carta Porte billing from the job file free up operator capacity.'
      ),
    },
  ];

  return (
    <>
      {/* ===== Article Header ===== */}
      <section className="posthero">
        <div className="posthero__frame">
          <ol className="pbanner__crumbs reveal">
            <li>
              <a
                href={ROUTE_TO_PATH['home-1']}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home-1');
                }}
              >
                {tr('Inicio', 'Home')}
              </a>
            </li>
            <li>
              <a
                href={ROUTE_TO_PATH.blog}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('blog');
                }}
              >
                Blog
              </a>
            </li>
            <li aria-current="page">{tr('Agentes IA vs chatbots', 'AI Agents vs Chatbots')}</li>
          </ol>

          <div className="posthero__meta reveal d-1">
            <span className="bpost__cat">{tr('Agentes IA', 'AI Agents')}</span>
            <span>
              <span className="ic" aria-hidden="true">
                <Calendar size={14} />
              </span>
              {tr('8 de marzo, 2026', 'March 8, 2026')}
            </span>
            <span>
              <span className="ic" aria-hidden="true">
                <Clock size={14} />
              </span>
              {tr('6 min de lectura', '6 min read')}
            </span>
          </div>

          <h1 className="reveal d-1">
            {tr('Agentes IA vs chatbots: ', 'AI Agents vs Chatbots: ')}
            <span className="serif">{tr('¿cuál es la diferencia real?', 'what is the real difference?')}</span>
          </h1>
          <p className="posthero__lead reveal d-2">
            {tr(
              'Ambos conversan con tus importadores y transportistas, pero solo uno puede ejecutar el trabajo dentro de tu operación. Aquí te explicamos cómo distinguirlos y cuál elegir.',
              'Both converse with shippers and carriers, yet only one executes real updates inside your freight operation. Here is how to tell them apart and pick the right layer.'
            )}
          </p>
          <div className="posthero__by reveal d-2">
            <span className="person__av av-a" aria-hidden="true">
              WS
            </span>
            <span>
              <b>{tr('Equipo Técnico · WiseShips', 'WiseShips Engineering Team')}</b>
              {tr('Arquitectura y Producto Logístico', 'Logistics Product & Architecture')}
            </span>
          </div>
        </div>

        <div className="wrap">
          <figure className="posthero__cover reveal">
            <button
              type="button"
              className="post-zoom w-full border-0 bg-transparent p-0"
              onClick={() =>
                onOpenDetail({
                  tag: tr('Gráfico Destacado', 'Featured Diagram'),
                  title: tr('Mesa de Tráfico y Atención Automatizada', 'Dispatch Desk & Automated Coordination'),
                  image: IMAGES.laptop,
                  summary: tr(
                    'La combinación de canales de mensajería y ejecución directa sobre expedientes permite responder dudas y disparar acciones operativas en una sola conversación.',
                    'Combining messaging channels with live execution against shipment records lets teams answer inquiries and trigger operational updates in one flow.'
                  ),
                  bullets: [
                    tr(
                      'Consulta instantánea de estatus marítimo, aéreo o terrestre en milisegundos',
                      'Instant status lookup across ocean, air, and ground loads in milliseconds'
                    ),
                    tr(
                      'Registro autenticado de hitos, documentos y notificaciones en WiseShips',
                      'Authenticated milestone updates, documents, and client alerts inside WiseShips'
                    ),
                  ],
                })
              }
            >
              <img
                src={IMAGES.dispatchDesk}
                alt={tr(
                  'Escritorio operativo de freight forwarder con línea de tiempo de embarques y BL',
                  'Freight forwarder operations desk reviewing shipment timelines and BL records'
                )}
                referrerPolicy="no-referrer"
              />
            </button>
          </figure>
        </div>
      </section>

      {/* ===== Article Body Section ===== */}
      <section className="sec pt-0">
        <div className="wrap">
          <div className="post post--article">
            <div className="post__share" role="group" aria-label={tr('Compartir artículo', 'Share article')}>
              <span>{tr('Compartir', 'Share')}</span>
              <a
                href="https://twitter.com/intent/tweet"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr('Compartir en X', 'Share on X')}
              >
                <Twitter size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/sharing/share-offsite/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr('Compartir en LinkedIn', 'Share on LinkedIn')}
              >
                <Linkedin size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/sharer/sharer.php"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr('Compartir en Facebook', 'Share on Facebook')}
              >
                <Facebook size={16} aria-hidden="true" />
              </a>
              <button type="button" onClick={handleCopyLink} aria-label={tr('Copiar enlace', 'Copy link')}>
                <Link2 size={16} aria-hidden="true" />
              </button>
            </div>

            <article className="prose">
              <p className="prose__lead">
                {tr(
                  '“Chatbot” y “agente de IA” suelen usarse como sinónimos, pero cumplen funciones muy distintas en una agencia de carga. Un chatbot responde dudas; un agente ejecuta tareas dentro de tu CRM. Conocer la diferencia evita invertir en la herramienta equivocada.',
                  '“Chatbot” and “AI agent” are often used interchangeably, yet they serve completely different roles in freight forwarding. A chatbot answers static questions; an operational agent updates records inside your CRM. Understanding the gap prevents buying the wrong tool.'
                )}
              </p>
              <p>
                {tr(
                  'Imagina al chatbot como un mostrador de información ágil, y al agente como un coordinador operativo capaz de entrar al expediente, actualizar fechas de arribo y notificar al cliente.',
                  'Picture a chatbot as a responsive front desk, whereas an agent acts like an operational coordinator logging arrival changes, attaching documents, and notifying the consignee.'
                )}
              </p>

              <div className="prose__stats">
                <div>
                  <b>{tr('Chat', 'Chatbot')}</b>
                  {tr('consultas fijas y horarios', 'static FAQs & business hours')}
                </div>
                <div>
                  <b>{tr('Agente CRM', 'CRM Agent')}</b>
                  {tr('ejecuta hitos en expedientes', 'updates shipment files')}
                </div>
                <div>
                  <b>24/7</b>
                  {tr('trazabilidad en nube AWS', 'cloud auditability on AWS')}
                </div>
              </div>

              <h2 id="t1">
                <span>01</span>
                {tr('Qué hace un chatbot informativo', 'What an informational chatbot does')}
              </h2>
              <p>
                {tr(
                  'Un chatbot lee la pregunta y entrega la respuesta más precisa a partir de tus políticas, requisitos aduanales u horarios de almacén. Es ideal para preguntas frecuentes, pero no modifica registros en tus sistemas.',
                  'A chatbot reads an incoming question and retrieves the closest answer from your policies, customs requirements, or warehouse hours. It excels at FAQs, but never writes back into your core systems.'
                )}
              </p>

              <h2 id="t2">
                <span>02</span>
                {tr('Qué hace un agente operativo', 'What an operational CRM agent does')}
              </h2>
              <p>
                {tr(
                  'Un agente interpreta, decide y actúa. Puede consultar el estado de un contenedor, actualizar un expediente, enviar enlaces de rastreo o registrar comprobantes en tu CRM bajo reglas claras y escalando a un ejecutivo cuando hace falta.',
                  'An operational agent interprets context, checks rules, and executes actions: looking up container milestones, updating ETA fields, issuing live tracking links, or filing documents under human approval thresholds.'
                )}
              </p>

              <blockquote className="prose__quote">
                <p>
                  {tr(
                    '“Un chatbot le dice al cliente qué hacer. Un flujo conectado al CRM resuelve y registra la gestión en el expediente.”',
                    '“A chatbot tells a client what to do. A connected CRM workflow resolves the update and logs it on the shipment file.”'
                  )}
                </p>
                <footer>
                  <span className="person__av av-a" aria-hidden="true">
                    WS
                  </span>
                  <span>
                    <b>{tr('Equipo Técnico · WiseShips', 'WiseShips Engineering Team')}</b>
                    {tr('Arquitectura de Software Logístico', 'Logistics Software Architecture')}
                  </span>
                </footer>
              </blockquote>

              <h3>{tr('Victorias rápidas que puedes activar este mes', 'Quick wins you can activate this month')}</h3>
              <ul className="prose__wins">
                <li>
                  <span className="ic" aria-hidden="true">
                    <MessageSquare size={20} />
                  </span>
                  <span>
                    <b>{tr('Respuestas frecuentes', 'Instant FAQ routing')}</b>
                    {tr(
                      'Atención inmediata sobre requisitos y documentación.',
                      'Immediate guidance on required shipper documentation.'
                    )}
                  </span>
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Calendar size={20} />
                  </span>
                  <span>
                    <b>{tr('Citas en patio', 'Yard appointments')}</b>
                    {tr(
                      'Confirmación automática de entregas y recolecciones.',
                      'Automated scheduling confirmations for pickup and delivery.'
                    )}
                  </span>
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <FileSpreadsheet size={20} />
                  </span>
                  <span>
                    <b>{tr('Captura documental', 'Document parsing')}</b>
                    {tr(
                      'Lectura de BL, facturas y generación de registros.',
                      'Structured BL and commercial invoice intake into files.'
                    )}
                  </span>
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <UserCheck size={20} />
                  </span>
                  <span>
                    <b>{tr('Actualización CRM', 'Live CRM sync')}</b>
                    {tr(
                      'Cada hito queda documentado en el expediente.',
                      'Every operational milestone logged inside the shipment file.'
                    )}
                  </span>
                </li>
              </ul>

              <h2 id="t3">
                <span>03</span>
                {tr('Cuándo basta un chatbot', 'When a basic chatbot is enough')}
              </h2>
              <p>
                {tr(
                  'Si la mayoría de las consultas tienen respuesta fija —horarios de despacho, documentación para alta de importadores o pasos de seguimiento— un asistente informativo resulta más sencillo y económico.',
                  'If most inbound inquiries have fixed answers—receiving dock hours, importer onboarding checklists, or office contacts—a lightweight informational assistant is simpler and more cost-effective.'
                )}
              </p>

              <figure className="prose__fig">
                <button
                  type="button"
                  className="post-zoom w-full border-0 bg-transparent p-0"
                  onClick={() =>
                    onOpenDetail({
                      tag: tr('Consejo Operativo', 'Operational Tip'),
                      title: tr('Auditoría Semanal de Conversaciones', 'Weekly Thread Audit'),
                      image: IMAGES.meeting,
                      summary: tr(
                        'Revisar las interacciones semanales revela qué solicitudes repetitivas de tus clientes pueden convertirse en flujos automáticos dentro del CRM.',
                        'Reviewing weekly dispatch messages quickly shows which recurring requests belong inside structured CRM workflows.'
                      ),
                      bullets: [
                        tr(
                          'Etiqueta consultas que aún requieren intervención manual de tráfico',
                          'Tag inquiries still requiring manual dispatch lookups'
                        ),
                        tr(
                          'Convierte solicitudes frecuentes en acciones directas dentro de WiseShips',
                          'Turn high-frequency requests into direct self-serve links inside WiseShips'
                        ),
                      ],
                    })
                  }
                >
                  <img
                    src={IMAGES.controlTower}
                    alt={tr(
                      'Equipo revisando seguimiento de cargas en torre de control logística',
                      'Dispatch team reviewing freight tracking inside a control tower'
                    )}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </button>
                <figcaption>
                  {tr(
                    'Revisa tus conversaciones reales cada semana para decidir qué automatizar primero.',
                    'Audit real weekly shipper questions to prioritize which workflows to automate first.'
                  )}
                </figcaption>
              </figure>

              <h2 id="t4">
                <span>04</span>
                {tr('Cuándo necesitas un agente CRM', 'When you need a CRM workflow agent')}
              </h2>
              <p>
                {tr(
                  'Cuando cada conversación deriva en trabajo operativo —revisar un ETA, solicitar una tarifa, emitir recordatorios o actualizar expedientes—, un agente conectado a tu CRM multiplica el ahorro al completar todo el flujo.',
                  'Whenever an incoming request triggers real operational updates—checking a container ETA, issuing a rate quote, or updating customs status—connecting automation straight to your CRM closes the entire loop.'
                )}
              </p>

              <h2 id="t5">
                <span>05</span>
                {tr('Cómo combinar ambos', 'How to combine both cleanly')}
              </h2>
              <p>
                {tr(
                  'Muchos Freight Forwarders comienzan respondiendo dudas frecuentes de seguimiento y luego conectan las acciones más repetitivas directamente al expediente. Tus clientes perciben una experiencia continua y profesional.',
                  'Many freight forwarders start by automating routine status lookups and progressively tie high-frequency milestones straight to shipment files—giving shippers one seamless experience.'
                )}
              </p>

              <div className="prose__take">
                <b>
                  <span className="ic" aria-hidden="true">
                    <Lightbulb size={18} />
                  </span>
                  {tr('Conclusión clave', 'Key Takeaway')}
                </b>
                <p>
                  {tr(
                    'Empieza identificando qué preguntan más tus clientes. Si la respuesta es información, basta un chatbot. Si requiere actualizar un embarque o documento, necesitas un agente conectado a tu operación.',
                    'Start by auditing your most common shipper questions. If they only need static info, use a chatbot. If they require reading or updating shipment files, connect them directly to your Freight CRM.'
                  )}
                </p>
              </div>

              <div className="post__foot">
                <div className="post__tags">
                  <b>{tr('Etiquetas', 'Tags')}</b>
                  {[tr('Agentes IA', 'AI Agents'), 'Chatbots', tr('Tráfico y CRM', 'Dispatch & CRM')].map((tag) => (
                    <a
                      key={tag}
                      href={ROUTE_TO_PATH.blog}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('blog');
                      }}
                    >
                      {tag}
                    </a>
                  ))}
                </div>
                <button className="btn-x btn-x--ghost" type="button" onClick={handleCopyLink}>
                  {copied ? tr('¡Enlace copiado!', 'Link copied!') : tr('Copiar enlace', 'Copy link')}
                  <span className="btn-x__icon">
                    <Link2 size={16} aria-hidden="true" />
                  </span>
                </button>
              </div>

              <div className="post__author">
                <span className="person__av av-a" aria-hidden="true" style={{ width: 56, height: 56, fontSize: 18 }}>
                  WS
                </span>
                <div>
                  <span className="post__author-role">{tr('Publicado por', 'Published by')}</span>
                  <h3>{tr('Equipo Técnico · WiseShips', 'WiseShips Engineering Team')}</h3>
                  <p>
                    {tr(
                      'Nuestro equipo propio de ingeniería y producto diseña soluciones B2B especializadas en comercio exterior, despacho multimodal, CFDI 4.0 y bóvedas documentales AWS S3 para Freight Forwarders.',
                      'Our in-house engineering and product team builds vertical B2B tools tailored for international freight, multimodal dispatch, compliant billing, and AWS S3 document vaults.'
                    )}
                  </p>
                  <div className="post__author-social">
                    <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="WiseShips on LinkedIn">
                      <Linkedin size={16} aria-hidden="true" />
                    </a>
                    <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="WiseShips on X">
                      <Twitter size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <nav className="pnav" aria-label={tr('Más artículos', 'More articles')}>
                <a
                  href={ROUTE_TO_PATH.blog}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: tr('Artículo Anterior', 'Previous Article'),
                      title: tr(
                        '10 procesos de tráfico y aduanas que debes automatizar en 2026',
                        '10 dispatch and customs workflows worth digitizing in 2026'
                      ),
                      meta: tr('12 mar 2026 · Lectura de 8 min', 'Mar 12, 2026 · 8 min read'),
                      image: IMAGES.laptop,
                      summary: tr(
                        'Las tareas repetitivas que tu mesa de tráfico puede delegar hoy y cuántas horas devuelve cada una.',
                        'Repetitive manual tasks dispatch teams can centralize today and the operational hours each reclaims.'
                      ),
                      bullets: [
                        tr(
                          'Cotizaciones con tarifas pre-cargadas en segundos',
                          'Quotes built from preloaded carrier rate books in seconds'
                        ),
                        tr(
                          'Lectura OCR de BL, packing list y conciliación contable',
                          'Structured BL and packing list intake tied to job accounting'
                        ),
                        tr(
                          'Seguimiento automático y reportes ejecutivos de rentabilidad',
                          'Automated status links and executive job margin reports'
                        ),
                      ],
                    });
                  }}
                >
                  <img
                    src={IMAGES.laptop}
                    alt={tr(
                      'Laptop mostrando flujos operativos de comercio exterior',
                      'Laptop displaying global freight operations dashboard'
                    )}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <span className="pnav__text">
                    <span>{tr('Artículo anterior', 'Previous article')}</span>
                    <b>{tr('10 procesos por automatizar', '10 workflows to automate')}</b>
                  </span>
                  <span className="ic pnav__arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </a>

                <a
                  href={ROUTE_TO_PATH.blog}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: tr('Siguiente Artículo', 'Next Article'),
                      title: tr(
                        'Cómo medir las horas perdidas en Excel en tu Freight Forwarder',
                        'How to audit spreadsheet hours across your Freight Forwarder'
                      ),
                      meta: tr('4 mar 2026 · Lectura de 7 min', 'Mar 4, 2026 · 7 min read'),
                      image: IMAGES.workspace,
                      summary: tr(
                        'La fórmula práctica de horas liberadas al dejar Excel, trazabilidad de contenedores y control de inspecciones.',
                        'Practical hours-reclaimed framework for moving off spreadsheets to live container and inspection tracking.'
                      ),
                      bullets: [
                        tr(
                          'Fórmula base: horas perdidas en Excel × 52 semanas al año',
                          'Baseline formula: weekly Excel reconciliation hours × 52 weeks'
                        ),
                        tr(
                          'Incremento comercial al responder cotizaciones y reportes en minutos',
                          'Higher quote win rate by replying with live rates in minutes'
                        ),
                        tr(
                          'Actualizaciones semanales y módulos a la medida de tu equipo',
                          'Weekly updates and modules shaped around your desk workflows'
                        ),
                      ],
                    });
                  }}
                >
                  <img
                    src={IMAGES.workspace}
                    alt={tr(
                      'Oficina moderna de coordinación logística',
                      'Modern freight coordination office'
                    )}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <span className="pnav__text">
                    <span>{tr('Siguiente artículo', 'Next article')}</span>
                    <b>{tr('Horas perdidas usando Excel', 'Auditing lost Excel hours')}</b>
                  </span>
                  <span className="ic pnav__arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </a>
              </nav>

              {/* Comments */}
              <div className="comments2" id="comments">
                <h2>
                  {comments.length}{' '}
                  {comments.length === 1 ? tr('comentario', 'comment') : tr('comentarios', 'comments')}
                </h2>
                {comments.length > 0 ? (
                  <ol className="comments2__list">
                    {comments.map((c) => (
                      <li key={c.id} className={c.isReply ? 'is-reply' : undefined}>
                        {c.avatarImg ? (
                          <img src={c.avatarImg} alt={c.author} width={44} height={44} referrerPolicy="no-referrer" />
                        ) : (
                          <span className="person__av av-c" aria-hidden="true">
                            {c.initials}
                          </span>
                        )}
                        <div className="comments2__body">
                          <div className="comments2__head">
                            <b>
                              {c.author}
                              {c.isReply && (
                                <>
                                  {' '}
                                  <span className="comments2__badge">{tr('Equipo', 'Team')}</span>
                                </>
                              )}
                            </b>
                            <time>{c.date}</time>
                          </div>
                          <p>{c.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mb-6 text-sm text-[#55554F]">
                    {tr(
                      'Aún no hay comentarios publicados en esta guía. Comparte tu consulta operativa abajo.',
                      'No comments posted yet on this guide. Share an operational question below.'
                    )}
                  </p>
                )}

                <div className="form-card comments2__form">
                  <h3>{tr('Deja un comentario', 'Leave a comment')}</h3>
                  <p>{tr('Tu correo electrónico no será publicado.', 'Your email address will not be published.')}</p>
                  <form onSubmit={handleCommentSubmit} noValidate>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="commentName">{tr('Nombre *', 'Name *')}</label>
                        <input
                          className="form-control"
                          type="text"
                          id="commentName"
                          value={cName}
                          onChange={(e) => setCName(e.target.value)}
                          placeholder={tr('Tu nombre', 'Your name')}
                          autoComplete="name"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="commentEmail">{tr('Correo *', 'Email *')}</label>
                        <input
                          className="form-control"
                          type="email"
                          id="commentEmail"
                          value={cEmail}
                          onChange={(e) => setCEmail(e.target.value)}
                          placeholder={tr('nombre@tuempresa.com', 'name@company.com')}
                          autoComplete="email"
                          required
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="commentText">{tr('Comentario *', 'Comment *')}</label>
                      <textarea
                        className="form-control"
                        id="commentText"
                        rows={4}
                        value={cMsg}
                        onChange={(e) => setCMsg(e.target.value)}
                        placeholder={tr('Comparte tu experiencia o duda…', 'Share your question or experience…')}
                        required
                      />
                    </div>
                    <button className="btn-x btn-x--accent" type="submit">
                      {tr('Publicar comentario', 'Post comment')}
                      <span className="btn-x__icon">
                        <ArrowRight size={18} aria-hidden="true" />
                      </span>
                    </button>
                    {cFeedback && (
                      <p className={`form-msg is-${cFeedback.type}`} aria-live="polite">
                        {cFeedback.text}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="post__side">
              <nav className="legal__toc" aria-label={tr('En este artículo', 'In this article')}>
                <b>{tr('En este artículo', 'In this article')}</b>
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={activeToc === item.id ? 'is-active' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveToc(item.id);
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="bside__news">
                <span className="bside__news-ico">
                  <MailOpen size={20} aria-hidden="true" />
                </span>
                <h3>{tr('Guías prácticas en tu bandeja', 'Field guides in your inbox')}</h3>
                <p>
                  {tr(
                    'Recibe artículos sobre despacho multimodal, CFDI 4.0 y AWS S3. Cero spam.',
                    'Get guides on multimodal dispatch, fiscal billing, and AWS S3 vaults. Zero spam.'
                  )}
                </p>
                <form onSubmit={handleNewsletter} noValidate>
                  <label className="sr-only" htmlFor="postNewsEmail">
                    {tr('Correo electrónico', 'Email address')}
                  </label>
                  <input
                    className="form-control"
                    type="email"
                    id="postNewsEmail"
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
                  {newsFeedback && (
                    <p className={`form-msg is-${newsFeedback.type}`} aria-live="polite">
                      {newsFeedback.text}
                    </p>
                  )}
                </form>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ===== Related Articles Section ===== */}
      <section className="sec sec--surface" id="related">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Sigue leyendo', 'Keep Reading')}</span>
              <h2>
                {tr('Artículos ', 'Related ')}
                <span className="serif">{tr('relacionados', 'Articles')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              <a
                className="link-x"
                href={ROUTE_TO_PATH.blog}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('blog');
                }}
              >
                {tr('Ver todos los artículos', 'View all articles')}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="bgrid bgrid--3">
            {relatedArticles.map((item, idx) => (
              <article key={item.title} className={`bpost reveal${idx ? ` d-${idx}` : ''}`}>
                <a
                  aria-hidden="true"
                  className="bpost__img"
                  href={ROUTE_TO_PATH.blog}
                  tabIndex={-1}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: item.cat,
                      title: item.title,
                      meta: tr(`${item.date} · Lectura de ${item.time}`, `${item.date} · ${item.time} read`),
                      image: item.img,
                      summary: item.summary,
                      bullets: [
                        tr(
                          'Métricas comparativas antes y después de implementar',
                          'Before/after operational comparison benchmarks'
                        ),
                        tr(
                          'Patrón de integración con CRM, facturación y alertas',
                          'Integration blueprint across CRM, billing, and alerts'
                        ),
                      ],
                    });
                  }}
                >
                  <img src={item.img} alt={item.alt} referrerPolicy="no-referrer" loading="lazy" />
                </a>
                <div className="bpost__meta">
                  <span className="bpost__cat">{item.cat}</span>
                  <time>{item.date}</time>
                  <span>{item.time}</span>
                </div>
                <h3>
                  <a
                    href={ROUTE_TO_PATH.blog}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenDetail({
                        tag: item.cat,
                        title: item.title,
                        meta: tr(`${item.date} · Lectura de ${item.time}`, `${item.date} · ${item.time} read`),
                        image: item.img,
                        summary: item.summary,
                        bullets: [
                          tr(
                            'Métricas comparativas antes y después de implementar',
                            'Before/after operational comparison benchmarks'
                          ),
                          tr(
                            'Patrón de integración con CRM, facturación y alertas',
                            'Integration blueprint across CRM, billing, and alerts'
                          ),
                        ],
                      });
                    }}
                  >
                    {item.title}
                  </a>
                </h3>
                <button
                  type="button"
                  className="bpost__more border-0 bg-transparent p-0 cursor-pointer"
                  onClick={() =>
                    onOpenDetail({
                      tag: item.cat,
                      title: item.title,
                      meta: tr(`${item.date} · Lectura de ${item.time}`, `${item.date} · ${item.time} read`),
                      image: item.img,
                      summary: item.summary,
                      bullets: [
                        tr(
                          'Métricas comparativas antes y después de implementar',
                          'Before/after operational comparison benchmarks'
                        ),
                        tr(
                          'Patrón de integración con CRM, facturación y alertas',
                          'Integration blueprint across CRM, billing, and alerts'
                        ),
                      ],
                    })
                  }
                >
                  {tr('Leer artículo', 'Read article')}
                  <span className="ic" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BigMarqueeBanner
        items={[
          tr('Guías prácticas de logística', 'Practical freight guides'),
          tr('Automatización semanal', 'Weekly automation insights'),
          tr('Escrito por especialistas', 'Written by freight specialists'),
        ]}
        onClick={() => onNavigate('blog')}
      />
    </>
  );
}
