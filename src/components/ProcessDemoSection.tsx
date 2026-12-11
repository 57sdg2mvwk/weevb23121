import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Cloud,
  Code2,
  Container,
  Cpu,
  CreditCard,
  Database,
  Mail,
  MailOpen,
  MessageCircle,
  PhoneCall,
  Plane,
  Play,
  Send,
  Server,
  Truck,
  Zap,
} from 'lucide-react';
import type { RouteId } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';

interface ProcessDemoProps {
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  doneIndices?: number[];
}

export function ProcessDemoSection({ onNavigate }: ProcessDemoProps) {
  const { lang, tr } = useLanguage();
  const demoRef = useRef<HTMLDivElement>(null);

  const INITIAL_MESSAGES: ChatMessage[] =
    lang === 'en'
      ? [
          { sender: 'user', text: 'FCL Example: Importer requests 40HC Shanghai → Manzanillo + live tracking & inspection.' },
          {
            sender: 'ai',
            text: 'Sample Quote #COT-DEMO built with loaded FCL rate cards & pre-set markups. Zero-login tracking link ready.',
            doneIndices: [0],
          },
          { sender: 'user', text: 'Client approves proposal. Open shipment file and prepare tax billing.' },
          {
            sender: 'ai',
            text: 'Shipment #WS-DEMO open ✓ Live map tracking active, AWS S3 vault assigned & CFDI 4.0 + Carta Porte prepared.',
            doneIndices: [1, 2],
          },
        ]
      : [
          { sender: 'user', text: 'Ejemplo FCL: Importador solicita 40HC Shanghái → Manzanillo + seguimiento e inspección.' },
          {
            sender: 'ai',
            text: 'Cotización de ejemplo #COT-DEMO armada con tarifario FCL y márgenes preconfigurados. Enlace de seguimiento preparado sin contraseña.',
            doneIndices: [0],
          },
          { sender: 'user', text: 'El cliente aprueba la propuesta. Abrir expediente y preparar timbrado.' },
          {
            sender: 'ai',
            text: 'Expediente #WS-DEMO abierto ✓ Enlace de tracking activo, bóveda AWS S3 asignada y plantilla CFDI 4.0 + Carta Porte preparada.',
            doneIndices: [1, 2],
          },
        ];

  // Estado del simulador interactivo
  const [visibleCount, setVisibleCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [doneActions, setDoneActions] = useState<number[]>([]);
  const [customMessages, setCustomMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const timersRef = useRef<number[]>([]);

  const replayDemo = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    setCustomMessages([]);
    setVisibleCount(0);
    setDoneActions([]);
    setIsTyping(false);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stepMs = prefersReduced ? 0 : 1200;

    INITIAL_MESSAGES.forEach((msg, idx) => {
      const id = window.setTimeout(() => {
        setIsTyping(false);
        setVisibleCount(idx + 1);
        if (msg.doneIndices) {
          setDoneActions((prev) => Array.from(new Set([...prev, ...msg.doneIndices!])));
        }
        const next = INITIAL_MESSAGES[idx + 1];
        if (next && next.sender === 'ai') {
          setIsTyping(true);
        }
      }, stepMs * (idx + 1));
      timersRef.current.push(id);
    });
  };

  useEffect(() => {
    const el = demoRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          replayDemo();
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleSendCustom = (e: FormEvent) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q) return;
    setChatInput('');
    setCustomMessages((prev) => [...prev, { sender: 'user', text: q }]);
    setIsTyping(true);
    const id = window.setTimeout(() => {
      setIsTyping(false);
      setCustomMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: tr(
            `Listo: dentro de WiseShips CRM puedes operar "${q}" con expediente propio, enlace de tracking para tu cliente y soporte de ingeniería propio. Crea tu cuenta para configurarlo con tu operación.`,
            `Ready: inside WiseShips CRM you can run "${q}" with its own shipment dossier, zero-login client tracking link, and direct engineering support. Create your workspace to configure it for your routes.`
          ),
        },
      ]);
      setDoneActions([0, 1, 2]);
    }, 650);
    timersRef.current.push(id);
  };

  const allShownMessages = [...INITIAL_MESSAGES.slice(0, visibleCount), ...customMessages];

  return (
    <>
      {/* ===== Proceso de Implementación ===== */}
      <section className="sec" id="process">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Velocidad de Implementación', 'Deployment Speed')}</span>
              <h2>
                {tr('De hojas sueltas a control rentable en', 'From scattered spreadsheets to full control in')}{' '}
                <span className="serif grad-text">{tr('días, no trimestres', 'days, not quarters')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Sin proyectos eternos de TI. Activa tu panel hoy mismo y empieza a cotizar y controlar embarques en días.',
                'No drawn-out IT migrations. Launch your workspace today and start quoting and tracking freight in days.'
              )}
            </p>
          </div>

          <div className="journey">
            <article className="journey__step journey__step--1 reveal">
              <div className="journey__top">
                <span className="journey__num">01</span>
                <span className="pill">{tr('Día 1', 'Day 1')}</span>
              </div>
              <div className="journey__ui" aria-hidden="true">
                <div className="jv-call">
                  <span className="ico ico--accent">
                    <PhoneCall size={18} />
                  </span>
                  <span>
                    <b>{tr('Diagnóstico', 'Discovery')}</b>{tr('Lun–Vie · 45 min', 'Mon–Fri · 45 min')}
                  </span>
                  <span className="wave">
                    <span className="h-35" />
                    <span className="h-80" />
                    <span className="h-50" />
                    <span className="h-full" />
                    <span className="h-35" />
                  </span>
                </div>
              </div>
              <h3>{tr('Diagnóstico Operativo', 'Workflow Discovery')}</h3>
              <p>
                {tr(
                  'Analizamos tus rutas, aduanas, carriers y dónde pierde más tiempo tu equipo de tráfico.',
                  'We map your trade lanes, customs workflows, carriers, and where dispatch loses manual hours.'
                )}
              </p>
            </article>

            <article className="journey__step journey__step--2 reveal d-1">
              <div className="journey__top">
                <span className="journey__num">02</span>
                <span className="pill">{tr('Etapa 2', 'Stage 2')}</span>
              </div>
              <div className="journey__ui" aria-hidden="true">
                <ul className="jv-bars">
                  <li>
                    <span>{tr('Tarifas FCL / Aéreo', 'FCL / Air Tariffs')}</span>
                    <i className="w-92" />
                    <b>CSV</b>
                  </li>
                  <li>
                    <span>{tr('RFC y Carta Porte', 'Tax ID & Carta Porte')}</span>
                    <i className="w-74" />
                    <b>SAT</b>
                  </li>
                  <li>
                    <span>{tr('Permisos por rol', 'Role permissions')}</span>
                    <i className="w-48" />
                    <b>RBAC</b>
                  </li>
                </ul>
              </div>
              <h3>{tr('Tarifas y Plantillas SAT', 'Rate Cards & Tax Rules')}</h3>
              <p>
                {tr(
                  'Cargamos tus tarifarios de carriers, divisas USD/MXN/EUR y plantillas CFDI 4.0.',
                  'Load your carrier rate tables, USD/MXN/EUR currency rules, and billing templates.'
                )}
              </p>
            </article>

            <article className="journey__step journey__step--3 reveal d-2">
              <div className="journey__top">
                <span className="journey__num">03</span>
                <span className="pill">{tr('Etapa 3', 'Stage 3')}</span>
              </div>
              <div className="journey__ui" aria-hidden="true">
                <ul className="jv-checks">
                  <li>
                    <CheckCircle2 size={16} className="ic-ok" />
                    {tr('Carriers conectados', 'Carriers connected')}
                  </li>
                  <li>
                    <CheckCircle2 size={16} className="ic-ok" />
                    {tr('FacturAPI 4.0 listo', 'FacturAPI 4.0 ready')}
                  </li>
                  <li>
                    <CheckCircle2 size={16} className="ic-ok" />
                    {tr('Bóveda AWS S3 aislada', 'Isolated AWS S3 vault')}
                  </li>
                </ul>
              </div>
              <h3>{tr('Conexión Carriers y SAT', 'Carriers & Compliance Sync')}</h3>
              <p>
                {tr(
                  'Configuramos integraciones de paquetería, FacturAPI, almacenamiento S3 y conciliación bancaria.',
                  'Enable parcel couriers, FacturAPI invoicing, S3 document storage, and bank reconciliation.'
                )}
              </p>
            </article>

            <article className="journey__step journey__step--4 reveal d-3">
              <div className="journey__top">
                <span className="journey__num">04</span>
                <span className="pill">{tr('Etapa 4', 'Stage 4')}</span>
              </div>
              <div className="journey__ui" aria-hidden="true">
                <div className="jv-growth">
                  <b>{tr('1 Panel', '1 Hub')}</b>
                  <span>{tr('flujo operativo unificado', 'unified operating flow')}</span>
                  <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                    <path vectorEffect="non-scaling-stroke" d="M0 55 L40 48 L80 50 L120 32 L160 22 L200 4" />
                  </svg>
                </div>
              </div>
              <h3>{tr('Operación a Escala', 'Scale Operations')}</h3>
              <p>
                {tr(
                  'Controla cada embarque multimodal, margen por operación y cobranza desde el tablero central.',
                  'Manage every multimodal file, unit-level P&L margin, and accounts receivable from your control tower.'
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Banda de Capacidades Técnicas Reales ===== */}
      <section aria-label={tr('Especificaciones técnicas de la plataforma WiseShips', 'WiseShips platform technical specifications')}>
        <div className="wrap">
          <div className="stats-band">
            <div className="stat">
              <span className="stat__num">4</span>
              {tr('Modos logísticos integrados', 'Integrated shipping modes')}
            </div>
            <div className="stat">
              <span className="stat__num">CFDI 4.0</span>
              {tr('Con Carta Porte 3.1 vía FacturAPI', 'With Carta Porte 3.1 via FacturAPI')}
            </div>
            <div className="stat">
              <span className="stat__num">&lt; 3 MB</span>
              {tr('Compresión PDF 300 DPI VUCEM', '300 DPI VUCEM PDF compression')}
            </div>
            <div className="stat">
              <span className="stat__num">AWS S3</span>
              {tr('Bóveda documental por empresa', 'Tenant-isolated document vault')}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Simulador del Flujo CRM Forwarder ===== */}
      <section className="sec" id="demo" ref={demoRef}>
        <div className="wrap">
          <div className="demo">
            <div className="reveal">
              <span className="eyebrow">{tr('Flujo Real dentro del CRM', 'Real End-to-End CRM Flow')}</span>
              <h2>
                {tr('Mira cómo opera tu Forwarder', 'See how your Forwarder runs')}{' '}
                <span className="serif grad-text">{tr('sin hojas de Excel', 'without spreadsheets')}</span>
              </h2>
              <p className="lead-text">
                {tr(
                  'Desde que tu cliente pide un flete hasta que sigue su contenedor en vivo y recibe su CFDI 4.0: así fluye toda la operación dentro de WiseShips CRM.',
                  'From initial RFQ quote to live container tracking and tax invoicing: watch the entire freight lifecycle connect natively inside WiseShips CRM.'
                )}
              </p>
              <ul className="demo__points">
                <li>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  {tr('Cotiza rutas marítimas, aéreas y terrestres en segundos', 'Quote ocean, air, and trucking routes in seconds')}
                </li>
                <li>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  {tr('Convierte la cotización aprobada en embarque e inspección en 1 clic', 'Convert approved quotes into shipment & inspection files in 1 click')}
                </li>
                <li>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  {tr('Entrega tracking en vivo y bóveda S3 sin contraseñas', 'Deliver zero-login live tracking links and S3 portals')}
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-3">
                <button className="btn-x btn-x--accent" type="button" onClick={() => onNavigate('signup')}>
                  {tr('Generar Acceso Inmediato', 'Create Workspace Access')}
                  <span className="btn-x__icon">
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>
                <button className="btn-x btn-x--ghost" type="button" onClick={replayDemo}>
                  {tr('Repetir Flujo', 'Replay Workflow')}
                  <span className="btn-x__icon">
                    <Play size={16} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="demo__app reveal d-2">
              <div className="chat" aria-live="polite">
                <div className="chat__head">
                  <span className="ico ico--grad">
                    <Cpu size={20} aria-hidden="true" />
                  </span>
                  <span>
                    {tr('Simulador de Flujo · WiseShips CRM', 'Workflow Simulator · WiseShips CRM')}
                    <small>
                      {tr('Escenario demostrativo · Cotizador + Embarques', 'Interactive scenario · Quoting + Dispatch')}
                    </small>
                  </span>
                </div>

                <div className="chat__body">
                  {allShownMessages.map((msg, i) => (
                    <p key={i} className={`chat__msg chat__msg--${msg.sender} is-shown`}>
                      {msg.text}
                    </p>
                  ))}
                  {isTyping && (
                    <div className="chat__typing" aria-label={tr('Procesando simulación en WiseShips', 'Running WiseShips simulation')}>
                      <span />
                      <span />
                      <span />
                    </div>
                  )}
                </div>

                <form className="chat__input" onSubmit={handleSendCustom}>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={tr('Escribe una ruta o módulo que necesite tu empresa...', 'Type a lane or custom module your team needs...')}
                    aria-label={tr('Probar flujo operativo en WiseShips CRM', 'Test operational workflow in WiseShips CRM')}
                  />
                  <button type="submit" aria-label={tr('Probar flujo', 'Run workflow')}>
                    <Send size={15} aria-hidden="true" />
                  </button>
                </form>
              </div>

              <div className="actions" role="group" aria-label={tr('Módulos enlazados en el flujo', 'Linked CRM workflow modules')}>
                <span className="console__label">{tr('Qué se actualiza en el CRM', 'What updates across CRM')}</span>
                <div className={`action${doneActions.includes(0) ? ' is-done' : ''}`}>
                  <span className="ico">
                    <Container size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Cotización #COT-DEMO', 'Quote #COT-DEMO')}</b>
                    {tr('FCL 40HC · Tarifario y enlace cliente', 'FCL 40HC · Rate sheet & client link')}
                  </span>
                </div>
                <div className={`action${doneActions.includes(1) ? ' is-done' : ''}`}>
                  <span className="ico">
                    <Calendar size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Expediente #WS-DEMO activo', 'File #WS-DEMO active')}</b>
                    {tr('Tracking mapa + Bóveda AWS S3', 'Live map tracking + AWS S3 Vault')}
                  </span>
                </div>
                <div className={`action${doneActions.includes(2) ? ' is-done' : ''}`}>
                  <span className="ico">
                    <MailOpen size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('CFDI 4.0 y Carta Porte', 'CFDI 4.0 & Carta Porte')}</b>
                    {tr('Listo para timbrar sin recaptura', 'Ready to stamp with zero re-entry')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('book-call')}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                >
                  {tr('Agendar Diagnóstico con tus Rutas', 'Book Demo With Your Lanes')}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Integraciones y Ecosistema ===== */}
      <section className="sec sec--surface" id="integrations">
        <div className="wrap integ">
          <div className="integ__content reveal">
            <span className="eyebrow">{tr('Ecosistema y APIs', 'Ecosystem & APIs')}</span>
            <h2>
              {tr('Conectado a carriers, bancos', 'Connected to carriers, banks')}{' '}
              <span className="serif">{tr('y portales aduanales', '& customs portals')}</span>
            </h2>
            <p className="lead-text">
              {tr(
                'Centraliza flujos con navieras, FedEx, Estafeta, DHL Express, FacturAPI 4.0, bóvedas AWS S3 y conectividad hacia tu ERP contable.',
                'Centralize ocean lines, FedEx, Estafeta, DHL Express, FacturAPI 4.0, isolated AWS S3 vaults, and REST connectivity with your accounting ERP.'
              )}
            </p>
            <ul className="integ__cats">
              <li>
                <span className="ico ico--c1">
                  <Anchor size={18} aria-hidden="true" />
                </span>
                {tr('Navieras y GPS', 'Ocean & GPS')}<b>{tr('BL e ISO 6346', 'BL & ISO 6346')}</b>
              </li>
              <li>
                <span className="ico ico--c4">
                  <Plane size={18} aria-hidden="true" />
                </span>
                {tr('Aéreo y Paquetería', 'Air & Parcel')}<b>FedEx · DHL · Estafeta</b>
              </li>
              <li>
                <span className="ico ico--c2">
                  <CreditCard size={18} aria-hidden="true" />
                </span>
                {tr('CFDI 4.0 y Bancos', 'Invoicing & Banks')}<b>FacturAPI + Carta Porte</b>
              </li>
              <li>
                <span className="ico ico--c3">
                  <Database size={18} aria-hidden="true" />
                </span>
                {tr('Aduanas, S3 y ERPs', 'Customs, S3 & ERPs')}<b>VUCEM + REST / Webhooks</b>
              </li>
            </ul>
            <a className="btn-x btn-x--accent" href="#services">
              {tr('Ver Todas las Integraciones', 'View All Integrations')}
              <span className="btn-x__icon">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </a>
          </div>

          <div
            className="orbit reveal d-2"
            role="img"
            aria-label={tr(
              'Núcleo WiseShips conectado con navieras, aerolíneas, transporte terrestre, facturación, bóveda S3 y APIs',
              'WiseShips core connected to ocean lines, airlines, road carriers, invoicing, S3 vault, and APIs'
            )}
          >
            <span className="orbit__ring orbit__ring--outer" aria-hidden="true" />
            <span className="orbit__ring orbit__ring--inner" aria-hidden="true" />

            <div className="orbit__spin orbit__spin--outer" aria-hidden="true">
              <span className="orbit__app ico--c1">
                <span><Anchor size={22} /></span>
              </span>
              <span className="orbit__app ico--c4">
                <span><Plane size={22} /></span>
              </span>
              <span className="orbit__app ico--c2">
                <span><CreditCard size={22} /></span>
              </span>
              <span className="orbit__app ico--c5">
                <span><Truck size={22} /></span>
              </span>
              <span className="orbit__app ico--c6">
                <span><Server size={22} /></span>
              </span>
              <span className="orbit__app ico--c3">
                <span><Code2 size={22} /></span>
              </span>
            </div>

            <div className="orbit__spin orbit__spin--inner" aria-hidden="true">
              <span className="orbit__app orbit__app--sm">
                <span><Calendar size={18} /></span>
              </span>
              <span className="orbit__app orbit__app--sm">
                <span><MessageCircle size={18} /></span>
              </span>
              <span className="orbit__app orbit__app--sm">
                <span><Cloud size={18} /></span>
              </span>
            </div>

            <div className="orbit__core" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="5" cy="12" r="2.5" />
                <circle cx="19" cy="5" r="2.5" />
                <circle cx="19" cy="19" r="2.5" />
                <path d="M7.5 12h4l5-5.5M11.5 12l5 5.5" />
              </svg>
            </div>

            <div className="orbit__toast orbit__toast--a hero-s__float" aria-hidden="true">
              <CheckCircle2 size={20} />
              <span>
                <b>{tr('Trazabilidad ISO 6346', 'ISO 6346 Traceability')}</b>
                {tr('Hitos BL → Enlace cliente', 'BL Milestones → Client link')}
              </span>
            </div>
            <div className="orbit__toast orbit__toast--b hero-s__float" aria-hidden="true">
              <Zap size={20} />
              <span>
                <b>CFDI 4.0 + Carta Porte 3.1</b>
                {tr('Timbrado vía FacturAPI', 'Automated via FacturAPI')}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
