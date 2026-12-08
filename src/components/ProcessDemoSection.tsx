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
  RefreshCw,
  Send,
  Server,
  Truck,
  Zap,
} from 'lucide-react';
import type { RouteId } from '../data/assets';

interface ProcessDemoProps {
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  doneIndices?: number[];
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { sender: 'user', text: 'Cliente Navis Cargo solicita FCL 40HC Shanghái → Manzanillo + seguimiento e inspección.' },
  {
    sender: 'ai',
    text: 'Cotización #COT-4812 generada en 8 seg con tarifas Maersk y margen 24.5%. Link compartible enviado al cliente sin contraseña.',
    doneIndices: [0],
  },
  { sender: 'user', text: 'El cliente aprobó la cotización. Abrir embarque y activar tracking.' },
  {
    sender: 'ai',
    text: 'Embarque #WS-0158 creado ✓ Enlace de tracking en vivo activo, bóveda AWS S3 lista y plantilla CFDI 4.0 + Carta Porte preparada.',
    doneIndices: [1, 2],
  },
];

export function ProcessDemoSection({ onOpenBooking, onNavigate }: ProcessDemoProps) {
  const statsRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState({ hours: 0, workflows: 0, updates: 0, retention: 0 });
  const [statsStarted, setStatsStarted] = useState(false);

  // Estado del chat interactivo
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
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsStarted) {
          setStatsStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [statsStarted]);

  useEffect(() => {
    if (!statsStarted) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCounts({ hours: 25000, workflows: 350, updates: 52, retention: 98 });
      return;
    }
    const start = performance.now();
    const duration = 1800;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCounts({
        hours: Math.round(25000 * eased),
        workflows: Math.round(350 * eased),
        updates: Math.round(52 * eased),
        retention: Math.round(98 * eased),
      });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [statsStarted]);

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
          text: `Listo: dentro de WiseShips CRM puedes operar "${q}" con expediente propio, tracking para cliente y mejoras semanales de nuestros desarrolladores. Crea tu cuenta de prueba para probarlo en vivo.`,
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
              <span className="eyebrow">Nuestro Proceso</span>
              <h2>
                De hojas sueltas a control total en <span className="serif grad-text">4 pasos simples</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Una puesta en marcha clara y sin sorpresas. Verás resultados operativos en semanas, no en trimestres.
            </p>
          </div>

          <div className="journey">
            <article className="journey__step journey__step--1 reveal">
              <div className="journey__top">
                <span className="journey__num">01</span>
                <span className="pill">Día 1</span>
              </div>
              <div className="journey__ui" aria-hidden="true">
                <div className="jv-call">
                  <span className="ico ico--accent">
                    <PhoneCall size={18} />
                  </span>
                  <span>
                    <b>Diagnóstico</b>Lun–Vie · 45 min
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
              <h3>Diagnóstico Operativo</h3>
              <p>Analizamos tus rutas, aduanas, carriers y dónde pierde más tiempo tu equipo de tráfico.</p>
            </article>

            <article className="journey__step journey__step--2 reveal d-1">
              <div className="journey__top">
                <span className="journey__num">02</span>
                <span className="pill">Semana 1</span>
              </div>
              <div className="journey__ui" aria-hidden="true">
                <ul className="jv-bars">
                  <li>
                    <span>Rastreo</span>
                    <i className="w-92" />
                    <b>41h</b>
                  </li>
                  <li>
                    <span>Cotizar</span>
                    <i className="w-74" />
                    <b>32h</b>
                  </li>
                  <li>
                    <span>CFDI / Docs</span>
                    <i className="w-48" />
                    <b>18h</b>
                  </li>
                </ul>
              </div>
              <h3>Tarifas y Plantillas SAT</h3>
              <p>Cargamos tus tarifarios de carriers, divisas USD/MXN/EUR y plantillas CFDI 4.0.</p>
            </article>

            <article className="journey__step journey__step--3 reveal d-2">
              <div className="journey__top">
                <span className="journey__num">03</span>
                <span className="pill">Semana 2–3</span>
              </div>
              <div className="journey__ui" aria-hidden="true">
                <ul className="jv-checks">
                  <li>
                    <CheckCircle2 size={16} className="ic-ok" />
                    Carriers conectados
                  </li>
                  <li>
                    <CheckCircle2 size={16} className="ic-ok" />
                    FacturAPI 4.0 listo
                  </li>
                  <li className="is-run">
                    <RefreshCw size={16} className="ic-spin" />
                    Sincronizando bóveda S3
                  </li>
                </ul>
              </div>
              <h3>Conexión Carriers y SAT</h3>
              <p>Conectamos Maersk, DHL, FacturAPI, almacenamiento S3 y conciliación bancaria.</p>
            </article>

            <article className="journey__step journey__step--4 reveal d-3">
              <div className="journey__top">
                <span className="journey__num">04</span>
                <span className="pill">Semana 4+</span>
              </div>
              <div className="journey__ui" aria-hidden="true">
                <div className="jv-growth">
                  <b>+62%</b>
                  <span>embarques operados</span>
                  <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                    <path vectorEffect="non-scaling-stroke" d="M0 55 L40 48 L80 50 L120 32 L160 22 L200 4" />
                  </svg>
                </div>
              </div>
              <h3>Operación a Escala</h3>
              <p>Controla cada embarque multimodal, margen por operación y cobranza en vivo.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Banda de Métricas ===== */}
      <section aria-label="Resultados en cifras" ref={statsRef}>
        <div className="wrap">
          <div className="stats-band">
            <div className="stat">
              <span className="stat__num">
                {counts.hours.toLocaleString('es-MX')}
                <em>+</em>
              </span>
              Horas Ahorradas
            </div>
            <div className="stat">
              <span className="stat__num">
                {counts.workflows}
                <em>+</em>
              </span>
              Flujos Logísticos
            </div>
            <div className="stat">
              <span className="stat__num">
                {counts.updates}
                <em>/año</em>
              </span>
              Mejoras Semanales
            </div>
            <div className="stat">
              <span className="stat__num">
                {counts.retention}
                <em>%</em>
              </span>
              Retención de Clientes
            </div>
          </div>
        </div>
      </section>

      {/* ===== Simulador del Flujo CRM Forwarder ===== */}
      <section className="sec" id="demo" ref={demoRef}>
        <div className="wrap">
          <div className="demo">
            <div className="reveal">
              <span className="eyebrow">Flujo Real dentro del CRM</span>
              <h2>
                Mira cómo opera tu Forwarder <span className="serif grad-text">sin hojas de Excel</span>
              </h2>
              <p className="lead-text">
                Desde que tu cliente pide un flete hasta que sigue su contenedor en vivo y recibe su CFDI 4.0: así
                fluye toda la operación dentro de WiseShips CRM.
              </p>
              <ul className="demo__points">
                <li>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  Cotiza rutas marítimas, aéreas y terrestres en segundos
                </li>
                <li>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  Convierte la cotización aprobada en embarque e inspección en 1 clic
                </li>
                <li>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  Entrega tracking en vivo y bóveda S3 sin contraseñas
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-3">
                <button className="btn-x btn-x--accent" type="button" onClick={() => onNavigate('signup')}>
                  Digitalizar mi Forwarder
                  <span className="btn-x__icon">
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>
                <button className="btn-x btn-x--ghost" type="button" onClick={replayDemo}>
                  Repetir Flujo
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
                    Flujo Operativo · WiseShips CRM
                    <small>
                      <span className="dot" />
                      Cotizador + Embarques activo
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
                    <div className="chat__typing" aria-label="Procesando operación en WiseShips">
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
                    placeholder="Escribe una ruta o módulo que necesite tu empresa..."
                    aria-label="Probar flujo operativo en WiseShips CRM"
                  />
                  <button type="submit" aria-label="Probar flujo">
                    <Send size={15} aria-hidden="true" />
                  </button>
                </form>
              </div>

              <div className="actions" role="group" aria-label="Acciones ejecutadas en el CRM">
                <span className="console__label">Qué se actualiza en el CRM</span>
                <div className={`action${doneActions.includes(0) ? ' is-done' : ''}`}>
                  <span className="ico">
                    <Container size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Cotización #COT-4812</b>FCL 40HC · Link enviado en 8 seg
                  </span>
                </div>
                <div className={`action${doneActions.includes(1) ? ' is-done' : ''}`}>
                  <span className="ico">
                    <Calendar size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Embarque #WS-0158 activo</b>Tracking GPS + Bóveda AWS S3
                  </span>
                </div>
                <div className={`action${doneActions.includes(2) ? ' is-done' : ''}`}>
                  <span className="ico">
                    <MailOpen size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>CFDI 4.0 y Carta Porte</b>Listo para timbrar sin recaptura
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking('Demo guiada del flujo Forwarder en WiseShips')}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                >
                  Agendar recorrido con tus rutas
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
            <span className="eyebrow">Ecosistema y APIs</span>
            <h2>
              Conectado a carriers, bancos <span className="serif">y portales aduanales</span>
            </h2>
            <p className="lead-text">
              Sincroniza Maersk Line, DHL Express, Kuehne+Nagel, FacturAPI 4.0, bóvedas AWS S3, GPS satelitales y tu
              ERP contable.
            </p>
            <ul className="integ__cats">
              <li>
                <span className="ico ico--c1">
                  <Anchor size={18} aria-hidden="true" />
                </span>
                Navieras y GPS<b>18 líneas</b>
              </li>
              <li>
                <span className="ico ico--c4">
                  <Plane size={18} aria-hidden="true" />
                </span>
                Aéreo y Tracking<b>24 canales</b>
              </li>
              <li>
                <span className="ico ico--c2">
                  <CreditCard size={18} aria-hidden="true" />
                </span>
                CFDI 4.0 y Bancos<b>12 pasarelas</b>
              </li>
              <li>
                <span className="ico ico--c3">
                  <Database size={18} aria-hidden="true" />
                </span>
                Aduanas, S3 y ERPs<b>40+ APIs</b>
              </li>
            </ul>
            <a className="btn-x btn-x--accent" href="#services">
              Ver Todas las Integraciones
              <span className="btn-x__icon">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </a>
          </div>

          <div
            className="orbit reveal d-2"
            role="img"
            aria-label="Núcleo WiseShips conectado con navieras, aerolíneas, transporte terrestre, facturación, bóveda S3 y APIs"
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
                <b>2,481 hitos sincronizados</b>GPS → Tracking · ahora
              </span>
            </div>
            <div className="orbit__toast orbit__toast--b hero-s__float" aria-hidden="true">
              <Zap size={20} />
              <span>
                <b>CFDI #409 timbrado</b>Carta Porte 4.0 · Timbrado en vivo
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
