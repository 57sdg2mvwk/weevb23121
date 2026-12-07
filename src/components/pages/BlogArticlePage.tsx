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

const TOC_ITEMS = [
  { id: 't1', label: 'Qué hace un chatbot informativo' },
  { id: 't2', label: 'Qué hace un agente operativo' },
  { id: 't3', label: 'Cuándo basta un chatbot' },
  { id: 't4', label: 'Cuándo necesitas un agente CRM' },
  { id: 't5', label: 'Cómo combinar ambos' },
];

const INITIAL_COMMENTS: ArticleComment[] = [
  {
    id: 'c1',
    author: 'Jorge Leal',
    initials: 'JL',
    date: '9 mar 2026',
    text: 'Muy claro y aplicable. En nuestra agencia arrancaremos el próximo mes automatizando consultas de estatus y les compartimos métricas.',
  },
  {
    id: 'c2',
    author: 'Sofía Mendoza',
    initials: 'SM',
    date: '9 mar 2026',
    isReply: true,
    avatarImg: IMAGES.team2,
    text: 'Excelente decisión, Jorge. Te recomiendo medir cuántas llamadas atiende tráfico hoy para visualizar rápido el ahorro desde la primera semana.',
  },
];

export function BlogArticlePage({ onNavigate, onOpenDetail }: BlogArticlePageProps) {
  const [activeToc, setActiveToc] = useState('t1');
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<ArticleComment[]>(INITIAL_COMMENTS);
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cMsg, setCMsg] = useState('');
  const [cFeedback, setCFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [newsEmail, setNewsEmail] = useState('');
  const [newsFeedback, setNewsFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    const headings = TOC_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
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
      setCFeedback({ text: 'Por favor completa tu nombre, correo y comentario.', type: 'error' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail.trim())) {
      setCFeedback({ text: 'Por favor ingresa un correo electrónico válido.', type: 'error' });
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
        date: 'Justo ahora',
        text: cMsg.trim(),
      },
    ]);
    setCName('');
    setCEmail('');
    setCMsg('');
    setCFeedback({ text: '¡Comentario publicado! Gracias por participar en la conversación.', type: 'success' });
  };

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    const val = newsEmail.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setNewsFeedback({ text: 'Por favor ingresa un correo electrónico válido.', type: 'error' });
      return;
    }
    setNewsFeedback({ text: '¡Suscrito! La próxima edición llega el jueves.', type: 'success' });
    setNewsEmail('');
  };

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
                Inicio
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
            <li aria-current="page">Agentes IA vs chatbots</li>
          </ol>

          <div className="posthero__meta reveal d-1">
            <span className="bpost__cat">Agentes IA</span>
            <span>
              <span className="ic" aria-hidden="true">
                <Calendar size={14} />
              </span>
              8 de marzo, 2026
            </span>
            <span>
              <span className="ic" aria-hidden="true">
                <Clock size={14} />
              </span>
              6 min de lectura
            </span>
          </div>

          <h1 className="reveal d-1">
            Agentes IA vs chatbots: <span className="serif">¿cuál es la diferencia real?</span>
          </h1>
          <p className="posthero__lead reveal d-2">
            Ambos conversan con tus importadores y transportistas, pero solo uno puede ejecutar el trabajo dentro de tu
            operación. Aquí te explicamos cómo distinguirlos y cuál elegir.
          </p>
          <div className="posthero__by reveal d-2">
            <img src={IMAGES.team2} alt="Sofía Mendoza" width={48} height={48} referrerPolicy="no-referrer" />
            <span>
              <b>Sofía Mendoza</b>Directora de Ingeniería en Automatización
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
                  tag: 'Gráfico Destacado',
                  title: 'Mesa de Tráfico y Atención Automatizada',
                  image: IMAGES.laptop,
                  summary:
                    'La combinación de canales de mensajería y ejecución directa sobre expedientes permite responder dudas y disparar acciones operativas en una sola conversación.',
                  bullets: [
                    'Consulta instantánea de estatus marítimo, aéreo o terrestre en milisegundos',
                    'Registro autenticado de hitos, documentos y notificaciones en WiseShips',
                  ],
                })
              }
            >
              <img
                src={IMAGES.dispatchDesk}
                alt="Escritorio operativo de freight forwarder con línea de tiempo de embarques y BL"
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
            <div className="post__share" role="group" aria-label="Compartir artículo">
              <span>Compartir</span>
              <a href="https://twitter.com/intent/tweet" target="_blank" rel="noopener noreferrer" aria-label="Compartir en X">
                <Twitter size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/sharing/share-offsite/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Compartir en LinkedIn"
              >
                <Linkedin size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/sharer/sharer.php"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Compartir en Facebook"
              >
                <Facebook size={16} aria-hidden="true" />
              </a>
              <button type="button" onClick={handleCopyLink} aria-label="Copiar enlace">
                <Link2 size={16} aria-hidden="true" />
              </button>
            </div>

            <article className="prose">
              <p className="prose__lead">
                “Chatbot” y “agente de IA” suelen usarse como sinónimos, pero cumplen funciones muy distintas en una
                agencia de carga. Un chatbot responde dudas; un agente ejecuta tareas dentro de tu CRM. Conocer la
                diferencia evita invertir en la herramienta equivocada.
              </p>
              <p>
                Imagina al chatbot como un mostrador de información ágil, y al agente como un coordinador operativo capaz
                de entrar al expediente, actualizar fechas de arribo y notificar al cliente.
              </p>

              <div className="prose__stats">
                <div>
                  <b>70%</b>de consultas resueltas con chatbot
                </div>
                <div>
                  <b>5x</b>más gestiones completadas por un agente
                </div>
                <div>
                  <b>2 sem</b>para implementar cualquiera
                </div>
              </div>

              <h2 id="t1">
                <span>01</span>Qué hace un chatbot informativo
              </h2>
              <p>
                Un chatbot lee la pregunta y entrega la respuesta más precisa a partir de tus políticas, requisitos
                aduanales u horarios de almacén. Es ideal para preguntas frecuentes, pero no modifica registros en tus
                sistemas.
              </p>

              <h2 id="t2">
                <span>02</span>Qué hace un agente operativo
              </h2>
              <p>
                Un agente interpreta, decide y actúa. Puede consultar el estado de un contenedor, actualizar un
                expediente, enviar enlaces de rastreo o registrar comprobantes en tu CRM bajo reglas claras y escalando a
                un ejecutivo cuando hace falta.
              </p>

              <blockquote className="prose__quote">
                <p>“Un chatbot le dice al cliente qué hacer. Un agente resuelve la gestión por él.”</p>
                <footer>
                  <span className="person__av av-a" aria-hidden="true">
                    SM
                  </span>
                  <span>
                    <b>Sofía Mendoza</b>Directora de Ingeniería en Automatización, WiseShips
                  </span>
                </footer>
              </blockquote>

              <h3>Victorias rápidas que puedes activar este mes</h3>
              <ul className="prose__wins">
                <li>
                  <span className="ic" aria-hidden="true">
                    <MessageSquare size={20} />
                  </span>
                  <span>
                    <b>Respuestas frecuentes</b>Atención inmediata sobre requisitos y documentación.
                  </span>
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Calendar size={20} />
                  </span>
                  <span>
                    <b>Citas en patio</b>Confirmación automática de entregas y recolecciones.
                  </span>
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <FileSpreadsheet size={20} />
                  </span>
                  <span>
                    <b>Captura documental</b>Lectura de BL, facturas y generación de registros.
                  </span>
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <UserCheck size={20} />
                  </span>
                  <span>
                    <b>Actualización CRM</b>Cada hito queda documentado en el expediente.
                  </span>
                </li>
              </ul>

              <h2 id="t3">
                <span>03</span>Cuándo basta un chatbot
              </h2>
              <p>
                Si la mayoría de las consultas tienen respuesta fija —horarios de despacho, documentación para alta de
                importadores o pasos de seguimiento— un asistente informativo resulta más sencillo y económico.
              </p>

              <figure className="prose__fig">
                <button
                  type="button"
                  className="post-zoom w-full border-0 bg-transparent p-0"
                  onClick={() =>
                    onOpenDetail({
                      tag: 'Consejo Operativo',
                      title: 'Auditoría Semanal de Conversaciones',
                      image: IMAGES.meeting,
                      summary:
                        'Revisar las interacciones semanales revela qué solicitudes repetitivas de tus clientes pueden convertirse en flujos automáticos dentro del CRM.',
                      bullets: [
                        'Etiqueta consultas que aún requieren intervención manual de tráfico',
                        'Convierte solicitudes frecuentes en acciones directas dentro de WiseShips',
                      ],
                    })
                  }
                >
                  <img
                    src={IMAGES.controlTower}
                    alt="Equipo revisando seguimiento de cargas en torre de control logística"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </button>
                <figcaption>Revisa tus conversaciones reales cada semana para decidir qué automatizar primero.</figcaption>
              </figure>

              <h2 id="t4">
                <span>04</span>Cuándo necesitas un agente CRM
              </h2>
              <p>
                Cuando cada conversación deriva en trabajo operativo —revisar un ETA, solicitar una tarifa, emitir
                recordatorios o actualizar expedientes—, un agente conectado a tu CRM multiplica el ahorro al completar
                todo el flujo.
              </p>

              <h2 id="t5">
                <span>05</span>Cómo combinar ambos
              </h2>
              <p>
                Muchos Freight Forwarders comienzan respondiendo dudas frecuentes de seguimiento y luego conectan las
                acciones más repetitivas directamente al expediente. Tus clientes perciben una experiencia continua y
                profesional.
              </p>

              <div className="prose__take">
                <b>
                  <span className="ic" aria-hidden="true">
                    <Lightbulb size={18} />
                  </span>
                  Conclusión clave
                </b>
                <p>
                  Empieza identificando qué preguntan más tus clientes. Si la respuesta es información, basta un chatbot.
                  Si requiere actualizar un embarque o documento, necesitas un agente conectado a tu operación.
                </p>
              </div>

              <div className="post__foot">
                <div className="post__tags">
                  <b>Etiquetas</b>
                  {['Agentes IA', 'Chatbots', 'Tráfico y CRM'].map((tag) => (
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
                  {copied ? '¡Enlace copiado!' : 'Copiar enlace'}
                  <span className="btn-x__icon">
                    <Link2 size={16} aria-hidden="true" />
                  </span>
                </button>
              </div>

              <div className="post__author">
                <img src={IMAGES.team2} alt="Sofía Mendoza" referrerPolicy="no-referrer" loading="lazy" />
                <div>
                  <span className="post__author-role">Escrito por</span>
                  <h3>Sofía Mendoza</h3>
                  <p>
                    Sofía lidera el equipo de ingeniería en automatización de WiseShips. Con diez años diseñando
                    plataformas B2B, acompaña a agencias de carga en la adopción práctica de tecnología operativa.
                  </p>
                  <div className="post__author-social">
                    <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="Sofía Mendoza en LinkedIn">
                      <Linkedin size={16} aria-hidden="true" />
                    </a>
                    <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="Sofía Mendoza en X">
                      <Twitter size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <nav className="pnav" aria-label="Más artículos">
                <a
                  href={ROUTE_TO_PATH.blog}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: 'Artículo Anterior',
                      title: '10 procesos de tráfico y aduanas que debes automatizar en 2026',
                      meta: '12 mar 2026 · Lectura de 8 min',
                      image: IMAGES.laptop,
                      summary:
                        'Las tareas repetitivas que tu mesa de tráfico puede delegar hoy y cuántas horas devuelve cada una.',
                      bullets: [
                        'Cotizaciones con tarifas pre-cargadas en segundos',
                        'Lectura OCR de BL, packing list y conciliación contable',
                        'Seguimiento automático y reportes ejecutivos de rentabilidad',
                      ],
                    });
                  }}
                >
                  <img
                    src={IMAGES.laptop}
                    alt="Laptop mostrando flujos operativos de comercio exterior"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <span className="pnav__text">
                    <span>Artículo anterior</span>
                    <b>10 procesos por automatizar</b>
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
                      tag: 'Siguiente Artículo',
                      title: 'Cómo medir las horas perdidas en Excel en tu Freight Forwarder',
                      meta: '4 mar 2026 · Lectura de 7 min',
                      image: IMAGES.workspace,
                      summary:
                        'La fórmula práctica de horas liberadas al dejar Excel, trazabilidad de contenedores y control de inspecciones.',
                      bullets: [
                        'Fórmula base: horas perdidas en Excel × 52 semanas al año',
                        'Incremento comercial al responder cotizaciones y reportes en minutos',
                        'Actualizaciones semanales y módulos a la medida de tu equipo',
                      ],
                    });
                  }}
                >
                  <img
                    src={IMAGES.workspace}
                    alt="Oficina moderna de coordinación logística"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <span className="pnav__text">
                    <span>Siguiente artículo</span>
                    <b>Horas perdidas usando Excel</b>
                  </span>
                  <span className="ic pnav__arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </a>
              </nav>

              {/* Comments */}
              <div className="comments2" id="comments">
                <h2>
                  {comments.length} {comments.length === 1 ? 'comentario' : 'comentarios'}
                </h2>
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
                                <span className="comments2__badge">Autora</span>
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

                <div className="form-card comments2__form">
                  <h3>Deja un comentario</h3>
                  <p>Tu correo electrónico no será publicado.</p>
                  <form onSubmit={handleCommentSubmit} noValidate>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="commentName">Nombre *</label>
                        <input
                          className="form-control"
                          type="text"
                          id="commentName"
                          value={cName}
                          onChange={(e) => setCName(e.target.value)}
                          placeholder="Jorge Leal"
                          autoComplete="name"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="commentEmail">Correo *</label>
                        <input
                          className="form-control"
                          type="email"
                          id="commentEmail"
                          value={cEmail}
                          onChange={(e) => setCEmail(e.target.value)}
                          placeholder="jorge@empresa.com"
                          autoComplete="email"
                          required
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="commentText">Comentario *</label>
                      <textarea
                        className="form-control"
                        id="commentText"
                        rows={4}
                        value={cMsg}
                        onChange={(e) => setCMsg(e.target.value)}
                        placeholder="Comparte tu experiencia o duda…"
                        required
                      />
                    </div>
                    <button className="btn-x btn-x--accent" type="submit">
                      Publicar comentario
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
              <nav className="legal__toc" aria-label="En este artículo">
                <b>En este artículo</b>
                {TOC_ITEMS.map((item) => (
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
                <h3>Un consejo práctico cada jueves</h3>
                <p>Únete a más de 14,000 profesionales logísticos. Cero spam.</p>
                <form onSubmit={handleNewsletter} noValidate>
                  <label className="sr-only" htmlFor="postNewsEmail">
                    Correo electrónico
                  </label>
                  <input
                    className="form-control"
                    type="email"
                    id="postNewsEmail"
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
              <span className="eyebrow">Sigue leyendo</span>
              <h2>
                Artículos <span className="serif">relacionados</span>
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
                Ver todos los artículos
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="bgrid bgrid--3">
            {[
              {
                img: IMAGES.airFreight,
                alt: 'Carga aérea prioritaria en plataforma internacional',
                cat: 'Voz Despacho',
                date: '26 feb 2026',
                time: '5 min',
                title: 'Cómo eliminar las llamadas de “¿dónde viene mi carga?”',
                summary:
                  'Confirmaciones automáticas con transportistas y portales de rastreo que liberan a tráfico.',
              },
              {
                img: IMAGES.intermodalHub,
                alt: 'Terminal intermodal de contenedores y autotransporte',
                cat: 'Operación',
                date: '22 feb 2026',
                time: '6 min',
                title: '7 automatizaciones indispensables en un CRM Forwarder',
                summary:
                  'Desde el alta de clientes hasta recordatorios de cobranza: mejoras de retorno inmediato.',
              },
              {
                img: IMAGES.portTerminal,
                alt: 'Terminal marítima de contenedores en puerto internacional',
                cat: 'Caso de Éxito',
                date: '18 feb 2026',
                time: '5 min',
                title: 'Cómo un forwarder escaló 45% su volumen multimodal',
                summary:
                  'Rastreo geoespacial y Carta Porte automática ahorraron 25 horas semanales al equipo.',
              },
            ].map((item, idx) => (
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
                      meta: `${item.date} · Lectura de ${item.time}`,
                      image: item.img,
                      summary: item.summary,
                      bullets: [
                        'Métricas comparativas antes y después de implementar',
                        'Patrón de integración con CRM, facturación y alertas',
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
                        meta: `${item.date} · Lectura de ${item.time}`,
                        image: item.img,
                        summary: item.summary,
                        bullets: [
                          'Métricas comparativas antes y después de implementar',
                          'Patrón de integración con CRM, facturación y alertas',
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
                      meta: `${item.date} · Lectura de ${item.time}`,
                      image: item.img,
                      summary: item.summary,
                      bullets: [
                        'Métricas comparativas antes y después de implementar',
                        'Patrón de integración con CRM, facturación y alertas',
                      ],
                    })
                  }
                >
                  Leer artículo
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
        items={['Guías prácticas de logística', 'Automatización semanal', 'Escrito por especialistas']}
        onClick={() => onNavigate('blog')}
      />
    </>
  );
}
