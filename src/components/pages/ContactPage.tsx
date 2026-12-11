import { FormEvent, useEffect, useMemo, useState } from 'react';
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
import { useLanguage } from '../../context/LanguageContext';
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

interface CorridorSpec {
  city: string;
  tag: string;
  tz: string;
  focusLine1: string;
  focusLine2: string;
  channelLabel: string;
  image: string;
  alt: string;
}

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
    const isOpen = isWeekday && hour >= 9 && hour < 15;
    return { timeStr, isOpen };
  } catch {
    return { timeStr: '09:00', isOpen: true };
  }
}

export function ContactPage({ onNavigate, onOpenDetail }: ContactPageProps) {
  const { tr } = useLanguage();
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

  const corridorCoverage: CorridorSpec[] = useMemo(
    () => [
      {
        city: tr('Centro y Bajío · CDMX / AIFA', 'Central & Bajio · CDMX / AIFA'),
        tag: tr('Carga Aérea y Terrestre', 'Air & Ground Freight'),
        tz: 'America/Mexico_City',
        focusLine1: tr(
          'Cobertura operativa remota e implementación guiada',
          'Remote operational support & guided onboarding'
        ),
        focusLine2: tr(
          'Aduana AICM, AIFA, Querétaro y corredores industriales',
          'AICM, AIFA, Queretaro customs & industrial corridors'
        ),
        channelLabel: tr('Lun–Vie 9:00 AM–3:00 PM CDMX', 'Mon–Fri 9:00 AM–3:00 PM CDMX'),
        image: IMAGES.workspace,
        alt: tr(
          'Planeación operativa de carga aérea y terrestre en centro logístico',
          'Air and ground freight operational planning inside logistics hub'
        ),
      },
      {
        city: tr('Corredor Norte · Monterrey / Laredo', 'North Corridor · Monterrey / Laredo'),
        tag: tr('Cruce Fronterizo', 'Cross-Border'),
        tz: 'America/Monterrey',
        focusLine1: tr(
          'Operación de autotransporte FTL/LTL y transfer fronterizo',
          'FTL/LTL trucking and cross-border drayage coordination'
        ),
        focusLine2: tr(
          'Nuevo Laredo, Colombia, Reynosa y parques industriales NL',
          'Nuevo Laredo, Colombia, Reynosa & Monterrey industrial parks'
        ),
        channelLabel: tr('Carta Porte 3.1 y GPS', 'Carta Porte 3.1 & GPS'),
        image: IMAGES.caseOffice,
        alt: tr(
          'Coordinación logística para cruce fronterizo y autotransporte',
          'Cross-border trucking and freight dispatch coordination'
        ),
      },
      {
        city: tr('Pacífico · Manzanillo / L. Cárdenas', 'Pacific Ports · Manzanillo / L. Cardenas'),
        tag: tr('Marítimo FCL / LCL', 'Ocean FCL / LCL'),
        tz: 'America/Mexico_City',
        focusLine1: tr(
          'Control de Master/House BL, previos e inspecciones portuarias',
          'Master/House BL control, customs pre-checks & port inspections'
        ),
        focusLine2: tr(
          'Manzanillo, Lázaro Cárdenas, Veracruz y Altamira',
          'Manzanillo, Lazaro Cardenas, Veracruz & Altamira'
        ),
        channelLabel: tr('Contenedores ISO 6346', 'ISO 6346 Containers'),
        image: IMAGES.meeting,
        alt: tr(
          'Supervisión marítima y coordinación portuaria de contenedores',
          'Maritime supervision and port container coordination'
        ),
      },
    ],
    [tr]
  );

  const quickFaqs = useMemo(
    () => [
      {
        num: '01',
        q: tr('¿En qué horario atienden consultas y demos?', 'What hours do you host consultations and demos?'),
        a: tr(
          `Nuestro equipo de atención e ingeniería atiende sesiones en vivo de lunes a viernes de 9:00 AM a 3:00 PM (Hora CDMX), y vía WhatsApp en ${WHATSAPP_SUPPORT_DISPLAY}.`,
          `Our support and engineering team hosts live sessions Monday–Friday, 9:00 AM–3:00 PM (CDMX Time), plus direct WhatsApp support at ${WHATSAPP_SUPPORT_DISPLAY}.`
        ),
      },
      {
        num: '02',
        q: tr('¿Podemos firmar un NDA antes de compartir tarifarios?', 'Can we sign an NDA before sharing rate sheets?'),
        a: tr(
          'Por supuesto. Indícalo en el formulario o en tu sesión agendada para formalizar confidencialidad mutua antes de revisar rutas o plantillas.',
          'Yes. Just note it on the form or during your booked session to formalize a mutual NDA before reviewing lanes or rate templates.'
        ),
      },
      {
        num: '03',
        q: tr(
          '¿Podemos probar con nuestras rutas antes de migrar toda la operación?',
          'Can we test with our active lanes before migrating everything?'
        ),
        a: tr(
          'Sí. Generas tu cuenta en el panel web o agendas una sesión 1-a-1 para validar cotizador, seguimiento e integración CFDI 4.0 con tus flujos reales.',
          'Yes. You can activate a workspace or book a 1-on-1 walkthrough to validate quoting, container tracking, and CFDI 4.0 invoicing on live lanes.'
        ),
      },
      {
        num: '04',
        q: tr('¿Trabajan con forwarders medianos o pequeños?', 'Do you support small and mid-sized forwarders?'),
        a: tr(
          'Claro. La plataforma escala tanto para mesas operativas boutique como para forwarders y empresas de inspección con múltiples áreas y patentes.',
          'Definitely. WiseShips scales from lean dispatch desks up to multi-branch forwarders and cargo inspection firms.'
        ),
      },
    ],
    [tr]
  );

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!topic) {
      setFormFeedback({
        text: tr('Selecciona en qué podemos ayudarte.', 'Please choose how we can help you.'),
        type: 'error',
      });
      return;
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormFeedback({
        text: tr(
          'Completa tu nombre, correo corporativo y detalles de tu operación.',
          'Please fill in your name, work email, and operation details.'
        ),
        type: 'error',
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormFeedback({
        text: tr('Ingresa un correo corporativo válido.', 'Enter a valid corporate email address.'),
        type: 'error',
      });
      return;
    }
    if (!privacyAgree) {
      setFormFeedback({
        text: tr(
          'Acepta el Aviso de Privacidad antes de enviar tu mensaje.',
          'Accept the Privacy Notice before submitting your inquiry.'
        ),
        type: 'error',
      });
      return;
    }
    setFormFeedback({
      text: tr(
        `¡Solicitud recibida, ${name.trim()}! El equipo WiseShips dará seguimiento a ${email.trim()} en horario hábil (Lun–Vie 9:00 AM–3:00 PM CDMX).`,
        `Request received, ${name.trim()}! The WiseShips team will follow up at ${email.trim()} during business hours (Mon–Fri 9:00 AM–3:00 PM CDMX).`
      ),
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
        word={tr('HABLEMOS', 'CONTACT')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Contacto', 'Contact') },
        ]}
        titleLead={tr('Agenda tu sesión', 'Book your operational')}
        titleScribble={tr('operativa', 'session')}
        lead={tr(
          'La vía más rápida es agendar una videollamada de ~45 min en /book-call para revisar tus rutas, tarifas y CFDI 4.0 en vivo. Si prefieres, también puedes enviarnos un mensaje escrito o escribirnos por WhatsApp.',
          'The fastest path is booking a ~45-minute live video walkthrough on /book-call to review your lanes, rate sheets, and CFDI 4.0. Or send us a written inquiry or message via WhatsApp.'
        )}
        primaryButton={{
          label: tr('Agendar Reunión (/book-call)', 'Book a Session (/book-call)'),
          route: 'book-call',
          icon: <Calendar size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: tr('Enviar Mensaje Escrito', 'Send Written Inquiry'),
          icon: <ArrowDown size={18} aria-hidden="true" />,
          onClick: () => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        trustHighlight={tr('Atención Lun–Vie', 'Support Mon–Fri')}
        trustText={tr('9:00 AM – 3:00 PM (CDMX) · WhatsApp directo', '9:00 AM – 3:00 PM (CDMX) · Direct WhatsApp')}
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
                <b>{tr('Solicitud de contacto', 'Contact request')}</b>
              </div>
              <div className="mail__row">
                <span>{tr('Canal', 'Channel')}</span>
                <b>{tr('Agenda / WhatsApp Directo', 'Booking / Direct WhatsApp')}</b>
              </div>
              <div className="mail__row">
                <span>{tr('Asunto', 'Subject')}</span>
                <b>{tr('¿Cómo automatizamos Carta Porte y tracking?', 'How do we automate Carta Porte & tracking?')}</b>
              </div>
              <div className="mail__body">
                <span className="mail__line mail__line--1">
                  {tr('Hola equipo, operamos embarques multimodales', 'Hi team, we manage multimodal shipments')}
                </span>
                <span className="mail__line mail__line--2">
                  {tr('y seguimos cotizando en Excel y timbrando', 'and still quote in spreadsheets and bill')}
                </span>
                <span className="mail__line mail__line--3">
                  {tr('por fuera. ¿Podemos agendar diagnóstico?', 'externally. Can we book a diagnostic?')}
                </span>
              </div>
              <div className="mail__foot">
                <span className="mail__send">
                  {tr('Enviar', 'Send')}
                  <Send size={13} />
                </span>
                <Paperclip size={16} />
              </div>
            </div>
            <span className="mail__plane">
              <Send size={22} />
            </span>
            <div className="mail__reply">
              <span className="person__av av-c">WS</span>
              <span>
                <b>{tr('Ingeniería WiseShips', 'WiseShips Engineering')}</b>
                {tr('Lun–Vie · 9 AM – 3 PM CDMX', 'Mon–Fri · 9 AM – 3 PM CDMX')}
              </span>
              <span className="ic">
                <CheckCheck size={16} />
              </span>
            </div>
          </div>
        }
      />

      <section className="sec" id="contact-form">
        <div className="wrap">
          <div className="reach">
            <aside className="reach__side reveal">
              <span className="eyebrow">{tr('Atención Directa', 'Direct Channels')}</span>
              <h2>
                {tr('Elige el canal que te resulte', 'Pick the channel that fits')}{' '}
                <span className="serif">{tr('más cómodo', 'your team best')}</span>
              </h2>
              <p>
                {tr(
                  'Sin tickets eternos ni call centers genéricos. Cada canal te conecta con especialistas de WiseShips.',
                  'No endless ticket queues or generic call centers. Every channel connects directly with WiseShips specialists.'
                )}
              </p>

              <ul className="reach__ways">
                <li>
                  <button
                    type="button"
                    className="w-full text-left cursor-pointer border-0"
                    onClick={() => onNavigate('book-call')}
                  >
                    <span className="reach__ico">
                      <Video size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{tr('Recomendado · ~45 min Lun–Vie CDMX', 'Recommended · ~45 min Mon–Fri CDMX')}</small>
                      <b>{tr('Agendar reunión en /book-call', 'Book a call on /book-call')}</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </button>
                </li>
                <li>
                  <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                    <span className="reach__ico">
                      <MessageCircle size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{tr('Soporte WhatsApp · Canal verificado', 'WhatsApp Support · Verified channel')}</small>
                      <b>{WHATSAPP_SUPPORT_DISPLAY}</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href="mailto:jobs@wiseships.com">
                    <span className="reach__ico">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{tr('Talento y Vacantes (Careers)', 'Talent & Openings (Careers)')}</small>
                      <b>jobs@wiseships.com</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="w-full text-left cursor-pointer border-0"
                    onClick={() => onNavigate('signup')}
                  >
                    <span className="reach__ico">
                      <PhoneCall size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{tr('Acceso directo al CRM en la nube', 'Direct access to cloud CRM')}</small>
                      <b>{tr('Crear cuenta empresarial', 'Create company account')}</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </button>
                </li>
              </ul>

              <div className="reach__reply">
                <div className="reach__reply-top">
                  <span>{tr('Ventana de atención en vivo', 'Live support hours')}</span>
                  <b>9:00 AM – 3:00 PM</b>
                </div>
                <p className="m-0 text-xs text-[#5C5C56] leading-relaxed">
                  {tr(
                    'Sesiones técnicas de lunes a viernes (Hora Centro de México · CDMX) con el equipo de ingeniería WiseShips.',
                    'Technical sessions Monday–Friday (Mexico City Time · CDMX) directly with WiseShips engineering.'
                  )}
                </p>
              </div>
            </aside>

            <div className="form-card reach__form reveal d-1">
              <div className="reach__head">
                <h2>{tr('Envíanos un mensaje', 'Send us a message')}</h2>
                <span className="reach__note" aria-hidden="true">
                  {tr('leemos cada mensaje', 'we read every note')}
                  <svg viewBox="0 0 60 40">
                    <path d="M4 30 C 20 34, 40 26, 52 8" />
                    <path d="M42 10 L52 7 L54 18" />
                  </svg>
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <fieldset className="choice">
                  <legend>{tr('¿Cómo podemos ayudarte? *', 'How can we help? *')}</legend>
                  <div className="choice__list">
                    {[
                      { value: 'CRM Forwarder', label: tr('CRM Multimodal', 'Multimodal CRM'), icon: Wand2 },
                      { value: 'CFDI y Carta Porte', label: tr('CFDI / Aduanas', 'CFDI / Customs'), icon: Mic },
                      { value: 'Alianza o Carriers', label: tr('Alianza / Red', 'Carrier Alliance'), icon: Handshake },
                      { value: 'Soporte Técnico', label: tr('Soporte Clientes', 'Client Support'), icon: Headphones },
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
                    <label htmlFor="contactName">{tr('Nombre completo *', 'Full name *')}</label>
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
                    <label htmlFor="contactEmail">{tr('Correo corporativo *', 'Corporate email *')}</label>
                    <input
                      className="form-control"
                      type="email"
                      id="contactEmail"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tr('alejandro@forwarder.com', 'alex@forwarder.com')}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contactCompany">{tr('Empresa', 'Company')}</label>
                    <input
                      className="form-control"
                      type="text"
                      id="contactCompany"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={tr('Operadora Logística Ejemplo S.A. de C.V.', 'Logistics Example Corp.')}
                      autoComplete="organization"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contactSize">{tr('Tamaño del equipo', 'Team size')}</label>
                    <select
                      className="form-select"
                      id="contactSize"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                    >
                      <option value="" disabled>
                        {tr('Selecciona tamaño', 'Select team size')}
                      </option>
                      <option value="1-10">{tr('1–10 personas', '1–10 people')}</option>
                      <option value="11-50">{tr('11–50 personas', '11–50 people')}</option>
                      <option value="51-200">{tr('51–200 personas', '51–200 people')}</option>
                      <option value="200+">{tr('200+ personas', '200+ people')}</option>
                    </select>
                  </div>
                </div>

                <fieldset className="choice choice--sm">
                  <legend>{tr('Embarques mensuales aprox.', 'Approx. monthly shipments')}</legend>
                  <div className="choice__list">
                    {[
                      { val: '1–50 cargas', label: tr('1–50 cargas', '1–50 loads') },
                      { val: '50–200 cargas', label: tr('50–200 cargas', '50–200 loads') },
                      { val: '200–1,000', label: tr('200–1,000', '200–1,000') },
                      { val: '1,000+ cargas', label: tr('1,000+ cargas', '1,000+ loads') },
                    ].map((b) => (
                      <label key={b.val}>
                        <input
                          type="radio"
                          name="budget"
                          value={b.val}
                          checked={budget === b.val}
                          onChange={(e) => setBudget(e.target.value)}
                        />
                        <span>{b.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="form-group">
                  <label htmlFor="contactMessage">
                    {tr('Cuéntanos qué deseas automatizar *', 'Tell us what you want to automate *')}
                  </label>
                  <textarea
                    className="form-control"
                    id="contactMessage"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={tr(
                      'Por ejemplo: manejamos importación marítima en Manzanillo y queremos centralizar cotizaciones, tracking y timbrado Carta Porte.',
                      'For example: we run ocean imports through Pacific ports and want to centralize quoting, live tracking, and Carta Porte billing.'
                    )}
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
                    {tr('Acepto el', 'I accept the')}{' '}
                    <a
                      href="#privacy"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenDetail({
                          tag: 'Legal',
                          title: tr('Aviso de Privacidad', 'Privacy Notice'),
                          summary: tr(
                            'WiseShips protege tu información operativa y tarifarios bajo estricta confidencialidad. Nunca compartimos datos de clientes ni tarifas con terceros.',
                            'WiseShips protects your operational files and rate sheets under strict confidentiality. We never share client data or carrier rates with third parties.'
                          ),
                          bullets: [
                            tr('Almacenamiento y transmisión cifrada (TLS 1.3 / AES-256)', 'Encrypted storage & transit (TLS 1.3 / AES-256)'),
                            tr('Firma de NDA mutuo disponible antes de revisar flujos internos', 'Mutual NDA available prior to reviewing internal workflows'),
                            tr('Control total y eliminación inmediata bajo solicitud', 'Full tenant ownership and immediate deletion upon request'),
                          ],
                        });
                      }}
                    >
                      {tr('Aviso de Privacidad', 'Privacy Notice')}
                    </a>
                    .
                  </label>
                </div>

                <button className="btn-x btn-x--accent" type="submit">
                  {tr('Enviar Mensaje', 'Send Inquiry')}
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

      <section className="sec sec--surface" id="offices">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Cobertura Operativa', 'Operational Coverage')}</span>
              <h2>
                {tr('Tres corredores,', 'Three corridors,')}{' '}
                <span className="serif">{tr('misma torre de control', 'one unified control tower')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Implementación remota y soporte técnico alineado a los principales puertos marítimos, aeropuertos y aduanas fronterizas.',
                'Remote implementation and live engineering support aligned with major ocean ports, air hubs, and border gateways.'
              )}
            </p>
          </div>

          <div className="offices">
            {corridorCoverage.map((corridor, idx) => {
              const { timeStr, isOpen } = getOfficeTimeStatus(corridor.tz, now);
              return (
                <article key={corridor.city} className={`office reveal${idx ? ` d-${idx}` : ''}`}>
                  <div className="office__img">
                    <img src={corridor.image} alt={corridor.alt} referrerPolicy="no-referrer" loading="lazy" />
                    <span className="office__time">
                      <span className="ic" aria-hidden="true">
                        <Clock size={14} />
                      </span>
                      <b>{timeStr}</b>
                      {tr('hora local', 'local time')}
                    </span>
                    <span className="office__tag">{corridor.tag}</span>
                  </div>
                  <div className="office__body">
                    <h3>{corridor.city}</h3>
                    <p>
                      {corridor.focusLine1}
                      <br />
                      {corridor.focusLine2}
                    </p>
                    <div className="office__foot">
                      <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                        <span className="ic" aria-hidden="true">
                          <MessageCircle size={14} />
                        </span>
                        {corridor.channelLabel}
                      </a>
                      <span className={`office__status${isOpen ? '' : ' is-closed'}`}>
                        {isOpen ? tr('En horario CDMX', 'CDMX Hours Live') : tr('Fuera de horario', 'After Hours')}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="reveal">
              <span className="eyebrow">{tr('Antes de escribir', 'Before reaching out')}</span>
              <h2>
                {tr('Respuestas', 'Quick')} <span className="serif">{tr('rápidas', 'answers')}</span>
              </h2>
              <p>
                {tr(
                  'Las dudas más frecuentes antes de agendar un recorrido personalizado.',
                  'Most common questions before scheduling a tailored walkthrough.'
                )}
              </p>
              <div className="help-card">
                <div className="help-card__top">
                  <span className="help-card__avatars" aria-hidden="true">
                    <span className="person__av av-a">WS</span>
                  </span>
                  <span className="help-card__status">
                    {tr('Lun–Vie · 9:00 AM–3:00 PM CDMX', 'Mon–Fri · 9:00 AM–3:00 PM CDMX')}
                  </span>
                </div>
                <h3>{tr('¿Más preguntas?', 'More questions?')}</h3>
                <p>
                  {tr(
                    'Nuestra sección FAQ cubre seguridad S3, FacturAPI, implementación y soporte.',
                    'Our main FAQ covers AWS S3 security, FacturAPI billing, onboarding, and custom modules.'
                  )}
                </p>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('home-1', 'faq')}
                >
                  {tr('Ir a Preguntas Frecuentes', 'Go to FAQ')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="faq faq--cards reveal d-1">
              {quickFaqs.map((item, idx) => (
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
        word={tr('HABLEMOS', 'LET’S TALK')}
        kicker={tr('¿Prefieres verlo en vivo?', 'Prefer seeing it live?')}
        heading={tr('Agenda una reunión de ~45 minutos', 'Book a ~45-minute walkthrough')}
        description={tr(
          'Elige el día que te convenga (Lun–Vie 9:00 AM – 3:00 PM CDMX). Revisamos juntos tu flujo actual y configuramos tu acceso para dejar atrás Excel.',
          'Pick any day that suits your schedule (Mon–Fri 9:00 AM – 3:00 PM CDMX). We review your current spreadsheets and configure access to retire manual sheets.'
        )}
        primaryLabel={tr('Agendar Reunión', 'Book a Session')}
        onPrimaryClick={() => onNavigate('book-call')}
        secondaryMode="booking"
        secondaryLabel={tr('Probar Plataforma', 'Launch Platform')}
        onSecondaryClick={() => onNavigate('signup')}
        perks={[
          tr('Videollamada ~45 min', '~45 min Video Call'),
          tr('Diagnóstico de flujo en Excel', 'Spreadsheet workflow audit'),
          tr('Módulos a la medida', 'Custom modules'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Ingeniería WiseShips', 'WiseShips Engineering'),
          status: tr('Lun–Vie 9:00 AM–3:00 PM CDMX', 'Mon–Fri 9:00 AM–3:00 PM CDMX'),
          msg1: tr('¡Hola! ¿Qué módulo te gustaría ver primero?', 'Hi! Which module would you like to review first?'),
          msgMe: tr(
            'Control de embarques, inspecciones y timbrado Carta Porte.',
            'Shipment control, pre-inspections, and Carta Porte billing.'
          ),
          msg2: tr(
            'Con gusto. Lo revisamos paso a paso con el equipo técnico en nuestra sesión.',
            'Gladly. We will walk through it step by step with our engineering team on the call.'
          ),
        }}
        badgeText={tr('AGENDA REUNIÓN • AGENDA REUNIÓN • ', 'BOOK SESSION • BOOK SESSION • ')}
      />

      <BigMarqueeBanner
        items={[
          tr('Centraliza tu Freight Forwarder e Inspecciones', 'Centralize Your Forwarder & Inspections'),
          tr('Marítimo · Aéreo · Terrestre · CFDI 4.0', 'Ocean · Air · Ground · CFDI 4.0'),
          tr('Ingeniería propia en español e inglés', 'In-house engineering · ES & EN'),
        ]}
        onClick={() => onNavigate('book-call')}
      />
    </>
  );
}
