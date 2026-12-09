import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  CheckCheck,
  Clock,
  Handshake,
  Headphones,
  Mail,
  MessageCircle,
  Mic,
  Paperclip,
  PhoneCall,
  Send,
  Video,
  Wand2,
} from 'lucide-react';
import {
  IMAGES,
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import { BigMarqueeBanner, Cta2Banner, PageBanner } from './SharedPageSections';

interface ContactPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

interface OfficeSpec {
  city: string;
  tag: string;
  tz: string;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  telHref: string;
  image: string;
  alt: string;
}

const OFFICES: OfficeSpec[] = [
  {
    city: 'Ciudad de México',
    tag: 'Sede LATAM',
    tz: 'America/Mexico_City',
    addressLine1: 'Av. Paseo de la Reforma 296, Piso 14',
    addressLine2: 'Col. Juárez, 06600 CDMX, México',
    phone: '+52 55 4162 8890',
    telHref: 'tel:+525541628890',
    image: IMAGES.workspace,
    alt: 'Oficina operativa de WiseShips en Ciudad de México',
  },
  {
    city: 'Monterrey / Laredo',
    tag: 'Corredor Norte',
    tz: 'America/Monterrey',
    addressLine1: 'Av. Lázaro Cárdenas 2400, Torre B',
    addressLine2: 'San Pedro Garza García, NL, México',
    phone: '+52 81 8421 9040',
    telHref: 'tel:+528184219040',
    image: IMAGES.caseOffice,
    alt: 'Sala de juntas operativa en Monterrey',
  },
  {
    city: 'Manzanillo / Pacífico',
    tag: 'Hub Portuario',
    tz: 'America/Mexico_City',
    addressLine1: 'Blvd. Miguel de la Madrid 420',
    addressLine2: 'Manzanillo, Colima, México',
    phone: '+52 314 331 0910',
    telHref: 'tel:+523143310910',
    image: IMAGES.meeting,
    alt: 'Equipo portuario revisando despacho marítimo',
  },
];

const QUICK_FAQS = [
  {
    num: '01',
    q: '¿En cuánto tiempo responden mi mensaje?',
    a: 'Siempre dentro del mismo día hábil; nuestro promedio real de primera respuesta este trimestre es de 2 horas 14 minutos.',
  },
  {
    num: '02',
    q: '¿Podemos firmar un NDA antes de compartir tarifarios?',
    a: 'Por supuesto. Indícalo en el formulario y enviamos nuestro convenio de confidencialidad mutua antes de revisar tus rutas o plantillas.',
  },
  {
    num: '03',
    q: '¿Podemos probar con nuestras rutas reales antes de migrar todo?',
    a: 'Sí. En un piloto guiado de 2 semanas activamos tu flujo principal (cotizador, tracking o CFDI 4.0) para medir ahorros concretos.',
  },
  {
    num: '04',
    q: '¿Trabajan con forwarders medianos o pequeños?',
    a: 'Claro. Más de la mitad de nuestros clientes son equipos de 5 a 35 personas que buscan operar con control de corporativo desde el día uno.',
  },
];

function getOfficeTimeStatus(tz: string, now: Date) {
  try {
    const timeStr = new Intl.DateTimeFormat('es-MX', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'short',
      hour: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = parseInt(parts.find((p) => p.type === 'hour')?.value ?? '12', 10);
    const isWeekday = !['Sat', 'Sun'].includes(weekday);
    const isOpen = isWeekday && hour >= 9 && hour < 18;
    return { timeStr, isOpen };
  } catch {
    return { timeStr: '09:00', isOpen: true };
  }
}

export function ContactPage({ onNavigate, onOpenBooking, onOpenDetail }: ContactPageProps) {
  const [topic, setTopic] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAgree, setPrivacyAgree] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!topic) {
      setFormFeedback({ text: 'Selecciona en qué podemos ayudarte.', type: 'error' });
      return;
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormFeedback({ text: 'Completa tu nombre, correo corporativo y detalles de tu operación.', type: 'error' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormFeedback({ text: 'Ingresa un correo corporativo válido.', type: 'error' });
      return;
    }
    if (!privacyAgree) {
      setFormFeedback({ text: 'Acepta el Aviso de Privacidad antes de enviar tu mensaje.', type: 'error' });
      return;
    }
    setFormFeedback({
      text: `¡Mensaje recibido, ${name.trim()}! Un especialista de WiseShips te responderá a ${email.trim()} en menos de 4 horas hábiles.`,
      type: 'success',
    });
    setTopic('');
    setName('');
    setEmail('');
    setCompany('');
    setTeamSize('');
    setBudget('');
    setMessage('');
    setPrivacyAgree(false);
  };

  return (
    <>
      <PageBanner
        word="HABLEMOS"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Contacto' }]}
        titleLead="Hablemos de tu"
        titleScribble="operación"
        lead="Cuéntanos qué consume más tiempo de tu equipo logístico. Un especialista real (sin bots) revisa cada mensaje y responde en menos de un día hábil."
        primaryButton={{
          label: 'Enviar Mensaje',
          anchorId: 'contact-form',
          icon: <ArrowDown size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: 'Agendar Reunión',
          icon: <Calendar size={18} aria-hidden="true" />,
          onClick: () => onOpenBooking('Reunión operativa de 45 minutos'),
        }}
        trustHighlight="2h 14m"
        trustText="respuesta promedio"
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--mail reveal d-2" aria-hidden="true">
            <div className="mail">
              <div className="mail__bar">
                <span className="mail__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <b>Nuevo mensaje</b>
              </div>
              <div className="mail__row">
                <span>Para</span>
                <b>hola@wiseships.com</b>
              </div>
              <div className="mail__row">
                <span>Asunto</span>
                <b>¿Cómo automatizamos Carta Porte y tracking?</b>
              </div>
              <div className="mail__body">
                <span className="mail__line mail__line--1">Hola equipo, operamos 180 cargas al mes</span>
                <span className="mail__line mail__line--2">y seguimos cotizando en Excel y timbrando</span>
                <span className="mail__line mail__line--3">por fuera. ¿Podemos ver una demo?</span>
              </div>
              <div className="mail__foot">
                <span className="mail__send">
                  Enviar
                  <Send size={13} />
                </span>
                <Paperclip size={16} />
              </div>
            </div>
            <span className="mail__plane">
              <Send size={22} />
            </span>
            <div className="mail__reply">
              <span className="person__av av-c">SL</span>
              <span>
                <b>Sofía respondió</b>en 1h 52m
              </span>
              <span className="ic">
                <CheckCheck size={16} />
              </span>
            </div>
          </div>
        }
      />

      {/* ===== Formulario de Contacto ===== */}
      <section className="sec" id="contact-form">
        <div className="wrap">
          <div className="reach">
            <aside className="reach__side reveal">
              <span className="eyebrow">Atención Directa</span>
              <h2>
                Elige el canal que te resulte <span className="serif">más cómodo</span>
              </h2>
              <p>
                Sin tickets eternos ni call centers genéricos. Cada canal te conecta con especialistas de WiseShips.
              </p>

              <ul className="reach__ways">
                <li>
                  <a href="mailto:hola@wiseships.com">
                    <span className="reach__ico">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>Escríbenos</small>
                      <b>hola@wiseships.com</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                    <span className="reach__ico">
                      <MessageCircle size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>Soporte WhatsApp · Atención directa</small>
                      <b>{WHATSAPP_SUPPORT_DISPLAY}</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href="tel:+525541628890">
                    <span className="reach__ico">
                      <PhoneCall size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>Llámanos, Lun–Vie</small>
                      <b>+52 55 4162 8890</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="w-full text-left cursor-pointer border-0"
                    onClick={() => onOpenBooking('Videollamada operativa de 45 min')}
                  >
                    <span className="reach__ico">
                      <Video size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>Videollamada, 45 min · Lun–Vie CDMX</small>
                      <b>Agendar reunión operativa</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </button>
                </li>
              </ul>

              <div className="reach__reply">
                <div className="reach__reply-top">
                  <span>Primera respuesta promedio</span>
                  <b>2h 14m</b>
                </div>
                <div className="reach__days" aria-hidden="true">
                  <span>
                    <i className="h-60" />
                    Lun
                  </span>
                  <span>
                    <i className="h-40" />
                    Mar
                  </span>
                  <span>
                    <i className="h-50" />
                    Mié
                  </span>
                  <span>
                    <i className="h-30" />
                    Jue
                  </span>
                  <span className="is-now">
                    <i className="h-20" />
                    Vie
                  </span>
                </div>
                <p className="reach__team">
                  <span className="hero-s__faces" aria-hidden="true">
                    <img src={IMAGES.team2} alt="Sofía Martínez" referrerPolicy="no-referrer" />
                    <img src={IMAGES.team1} alt="David Chen" referrerPolicy="no-referrer" />
                    <img src={IMAGES.team5} alt="Emma Rodríguez" referrerPolicy="no-referrer" />
                  </span>
                  <span>
                    <span className="dot" aria-hidden="true" />
                    Sofía, David y Emma en línea
                  </span>
                </p>
              </div>
            </aside>

            <div className="form-card reach__form reveal d-1">
              <div className="reach__head">
                <h2>Envíanos un mensaje</h2>
                <span className="reach__note" aria-hidden="true">
                  leemos cada mensaje
                  <svg viewBox="0 0 60 40">
                    <path d="M4 30 C 20 34, 40 26, 52 8" />
                    <path d="M42 10 L52 7 L54 18" />
                  </svg>
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <fieldset className="choice">
                  <legend>¿Cómo podemos ayudarte? *</legend>
                  <div className="choice__list">
                    {[
                      { value: 'CRM Forwarder', label: 'CRM Multimodal', icon: Wand2 },
                      { value: 'CFDI y Carta Porte', label: 'CFDI / Aduanas', icon: Mic },
                      { value: 'Alianza o Carriers', label: 'Alianza / Red', icon: Handshake },
                      { value: 'Soporte Técnico', label: 'Soporte Clientes', icon: Headphones },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <label key={opt.value}>
                          <input
                            type="radio"
                            name="topic"
                            value={opt.value}
                            checked={topic === opt.value}
                            onChange={(e) => setTopic(e.target.value)}
                          />
                          <span>
                            <span className="ic" aria-hidden="true">
                              <Icon size={16} />
                            </span>
                            {opt.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contactName">Nombre completo *</label>
                    <input
                      className="form-control"
                      type="text"
                      id="contactName"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alejandro Mendoza"
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contactEmail">Correo corporativo *</label>
                    <input
                      className="form-control"
                      type="email"
                      id="contactEmail"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alejandro@forwarder.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contactCompany">Empresa</label>
                    <input
                      className="form-control"
                      type="text"
                      id="contactCompany"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Vektor Cargo S.A."
                      autoComplete="organization"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contactSize">Tamaño del equipo</label>
                    <select
                      className="form-select"
                      id="contactSize"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                    >
                      <option value="" disabled>
                        Selecciona tamaño
                      </option>
                      <option value="1-10">1–10 personas</option>
                      <option value="11-50">11–50 personas</option>
                      <option value="51-200">51–200 personas</option>
                      <option value="200+">200+ personas</option>
                    </select>
                  </div>
                </div>

                <fieldset className="choice choice--sm">
                  <legend>Embarques mensuales aprox.</legend>
                  <div className="choice__list">
                    {['1–50 cargas', '50–200 cargas', '200–1,000', '1,000+ cargas'].map((b) => (
                      <label key={b}>
                        <input
                          type="radio"
                          name="budget"
                          value={b}
                          checked={budget === b}
                          onChange={(e) => setBudget(e.target.value)}
                        />
                        <span>{b}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="form-group">
                  <label htmlFor="contactMessage">Cuéntanos qué deseas automatizar *</label>
                  <textarea
                    className="form-control"
                    id="contactMessage"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Por ejemplo: manejamos importación marítima en Manzanillo y queremos centralizar cotizaciones, tracking y timbrado Carta Porte."
                    required
                  />
                </div>

                <div className="form-check">
                  <input
                    type="checkbox"
                    id="contactPrivacy"
                    checked={privacyAgree}
                    onChange={(e) => setPrivacyAgree(e.target.checked)}
                    required
                  />
                  <label htmlFor="contactPrivacy">
                    Acepto el{' '}
                    <a
                      href="#privacy"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenDetail({
                          tag: 'Legal',
                          title: 'Aviso de Privacidad',
                          summary:
                            'WiseShips protege tu información operativa y tarifarios bajo estricta confidencialidad. Nunca compartimos datos de clientes ni tarifas con terceros.',
                          bullets: [
                            'Almacenamiento y transmisión cifrada (TLS 1.3 / AES-256)',
                            'Firma de NDA mutuo disponible antes de revisar flujos internos',
                            'Control total y eliminación inmediata bajo solicitud',
                          ],
                        });
                      }}
                    >
                      Aviso de Privacidad
                    </a>
                    .
                  </label>
                </div>

                <button className="btn-x btn-x--accent" type="submit">
                  Enviar Mensaje
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>

                {formFeedback && (
                  <p className={`form-msg is-${formFeedback.type}`} aria-live="polite">
                    {formFeedback.text}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Oficinas ===== */}
      <section className="sec sec--surface" id="offices">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Nuestras Sedes</span>
              <h2>
                Tres nodos, <span className="serif">un solo equipo</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Operamos junto a los principales corredores logísticos, puertos marítimos y aduanas fronterizas.
            </p>
          </div>

          <div className="offices">
            {OFFICES.map((office, idx) => {
              const { timeStr, isOpen } = getOfficeTimeStatus(office.tz, now);
              return (
                <article key={office.city} className={`office reveal${idx ? ` d-${idx}` : ''}`}>
                  <div className="office__img">
                    <img src={office.image} alt={office.alt} referrerPolicy="no-referrer" loading="lazy" />
                    <span className="office__time">
                      <span className="ic" aria-hidden="true">
                        <Clock size={14} />
                      </span>
                      <b>{timeStr}</b>hora local
                    </span>
                    <span className="office__tag">{office.tag}</span>
                  </div>
                  <div className="office__body">
                    <h3>{office.city}</h3>
                    <p>
                      {office.addressLine1}
                      <br />
                      {office.addressLine2}
                    </p>
                    <div className="office__foot">
                      <a href={office.telHref}>
                        <span className="ic" aria-hidden="true">
                          <PhoneCall size={14} />
                        </span>
                        {office.phone}
                      </a>
                      <span className={`office__status${isOpen ? '' : ' is-closed'}`}>
                        {isOpen ? 'Abierto ahora' : 'Cerrado'}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Respuestas Rápidas ===== */}
      <section className="sec" id="faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="reveal">
              <span className="eyebrow">Antes de escribir</span>
              <h2>
                Respuestas <span className="serif">rápidas</span>
              </h2>
              <p>Las dudas más frecuentes antes de agendar un recorrido personalizado.</p>
              <div className="help-card">
                <div className="help-card__top">
                  <span className="help-card__avatars" aria-hidden="true">
                    <span className="person__av av-a">SM</span>
                    <span className="person__av av-b">DC</span>
                    <span className="person__av av-c">SL</span>
                  </span>
                  <span className="help-card__status">
                    <span className="dot" />
                    En línea ahora
                  </span>
                </div>
                <h3>¿Más preguntas?</h3>
                <p>Nuestra sección FAQ cubre seguridad S3, FacturAPI, implementación y soporte.</p>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('home-1', 'faq')}
                >
                  Ir a Preguntas Frecuentes
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="faq faq--cards reveal d-1">
              {QUICK_FAQS.map((item, idx) => (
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
        </div>
      </section>

      <Cta2Banner
        pt0
        word="HABLEMOS"
        kicker="¿Prefieres verlo en vivo?"
        heading="Agenda una reunión de 45 minutos"
        description="Elige el día que te convenga (Lun–Vie 9:00 AM – 3:00 PM CDMX). Revisamos juntos tu flujo actual y configuramos una prueba para que dejes atrás Excel."
        primaryLabel="Agendar Reunión"
        onPrimaryClick={() => onOpenBooking('Reunión operativa de 45 minutos')}
        secondaryMode="booking"
        secondaryLabel="Probar Plataforma"
        onSecondaryClick={() => onNavigate('signup')}
        perks={['Videollamada 45 min', 'Diagnóstico de horas en Excel', 'Módulos a la medida']}
        chat={{
          avatar: 'SL',
          name: 'Sofía Martínez · Especialista WiseShips',
          status: 'En línea · Equipo WiseShips',
          msg1: '¡Hola! ¿Qué módulo te gustaría ver primero?',
          msgMe: 'Control de embarques, inspecciones y timbrado Carta Porte.',
          msg2: 'Excelente. Lo vemos funcionando paso a paso con desarrolladores propios en nuestra reunión.',
        }}
        badgeText="AGENDA REUNIÓN • AGENDA REUNIÓN • "
      />

      <BigMarqueeBanner
        items={['Centraliza tu Freight Forwarder e Inspecciones', 'CDMX · Monterrey · Manzanillo', 'Actualizaciones cada semana']}
        onClick={() => onOpenBooking('Reunión operativa de 45 minutos')}
      />
    </>
  );
}
