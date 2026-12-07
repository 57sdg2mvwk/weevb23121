import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCheck,
  CheckCircle2,
  Clock,
  Globe,
  Headphones,
  ShieldCheck,
  UserPlus,
  Video,
  Wallet,
} from 'lucide-react';
import { IMAGES, type RouteId } from '../../data/assets';
import { BigMarqueeBanner, PageBanner } from './SharedPageSections';

interface BookCallPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
}

const TIME_SLOTS = ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '04:30 PM'];

const BOOK_FAQS = [
  {
    num: '01',
    q: '¿Cómo funciona la reunión operativa de 30 minutos?',
    a: 'Revisamos en vivo tus flujos actuales en Excel (embarques, contenedores, inspecciones o facturación) y te activamos acceso de prueba a WiseShips.',
  },
  {
    num: '02',
    q: '¿Con quién conversaré durante la sesión?',
    a: 'Con un especialista y parte de nuestro equipo propio de desarrollo que configura operaciones de Freight Forwarders e Inspecciones cada semana.',
  },
  {
    num: '03',
    q: '¿Pueden desarrollar módulos específicos para nuestra empresa?',
    a: 'Sí. Al contar con desarrolladores propios en casa y liberar actualizaciones cada semana, adaptamos y construimos módulos a la medida de tu flujo.',
  },
  {
    num: '04',
    q: '¿Puedo reagendar si surge una urgencia portuaria o de despacho?',
    a: 'Por supuesto. Cada invitación de calendario incluye enlace directo para mover el horario sin fricción hasta una hora antes.',
  },
];

interface CalDay {
  iso: string;
  dayNum: number;
  label: string;
  shortLabel: string;
  disabled: boolean;
}

export function BookCallPage({ onNavigate }: BookCallPageProps) {
  const calendarDays = useMemo<CalDay[]>(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    const fmtLong = new Intl.DateTimeFormat('es-MX', { weekday: 'short', month: 'short', day: 'numeric' });
    const fmtShort = new Intl.DateTimeFormat('es-MX', { month: 'short', day: 'numeric' });
    const list: CalDay[] = [];

    for (let d = 0; d < 14; d++) {
      const date = new Date(start);
      date.setDate(start.getDate() + d);
      const dayOfWeek = date.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isPast = date.getTime() < today.getTime();
      const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      list.push({
        iso,
        dayNum: date.getDate(),
        label: fmtLong.format(date),
        shortLabel: fmtShort.format(date),
        disabled: isPast || isWeekend,
      });
    }
    return list;
  }, []);

  const firstAvailable = useMemo(
    () => calendarDays.find((d) => !d.disabled)?.iso || calendarDays[0]?.iso || '',
    [calendarDays]
  );

  const calRangeLabel = useMemo(() => {
    if (calendarDays.length < 14) return 'Próximas dos semanas';
    return `${calendarDays[0].shortLabel} – ${calendarDays[13].shortLabel}`;
  }, [calendarDays]);

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [industry, setIndustry] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [budget, setBudget] = useState('');
  const [goals, setGoals] = useState<string[]>([]);
  const [challenge, setChallenge] = useState('');
  const [selectedDate, setSelectedDate] = useState(firstAvailable);
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [errorMsg, setErrorMsg] = useState('');
  const [booked, setBooked] = useState(false);

  const selectedDayObj = calendarDays.find((d) => d.iso === selectedDate);

  const toggleGoal = (val: string) => {
    setGoals((prev) => (prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]));
  };

  const handleNext = () => {
    if (step === 0) {
      if (!name.trim() || !email.trim() || !company.trim()) {
        setErrorMsg('Por favor ingresa tu nombre, correo corporativo y empresa.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMsg('Por favor ingresa un correo corporativo válido.');
        return;
      }
    } else if (step === 1) {
      if (!industry || !teamSize) {
        setErrorMsg('Por favor selecciona tu giro operativo y tamaño de equipo.');
        return;
      }
    } else if (step === 2) {
      if (!challenge.trim()) {
        setErrorMsg('Describe brevemente el proceso manual que más tiempo consume hoy.');
        return;
      }
    }
    setErrorMsg('');
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      setErrorMsg('Por favor selecciona un día hábil y un horario disponible.');
      return;
    }
    setErrorMsg('');
    setBooked(true);
  };

  return (
    <>
      <PageBanner
        word="REUNIÓN"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Agendar Reunión' }]}
        titleLead="Agenda tu"
        titleScribble="reunión"
        lead="30 minutos en vivo con nuestro equipo propio. Te mostramos cómo dejar atrás Excel, gestionar embarques e inspecciones y activar módulos a la medida."
        primaryButton={{
          label: 'Elegir Horario',
          anchorId: 'booking',
          icon: <ArrowDown size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: 'Probar Plataforma',
          onClick: () => onNavigate('signup'),
        }}
        trustHighlight="1,200+"
        trustText="reuniones realizadas · calificación 4.9/5"
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--cal reveal d-2" aria-hidden="true">
            <div className="dcal">
              <div className="dcal__rings">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="dcal__head">
                <span>Tu reunión operativa</span>
                <b>30 min · Video</b>
              </div>
              <div className="dcal__day">
                <b>14</b>
                <span>
                  Jueves
                  <small>Próxima semana</small>
                </span>
              </div>
              <ul className="dcal__slots">
                <li>9:00</li>
                <li className="is-pick">10:00</li>
                <li>11:30</li>
                <li>14:00</li>
                <li className="is-taken">15:30</li>
                <li>16:30</li>
              </ul>
              <div className="dcal__who">
                <span className="hero-s__faces">
                  <img src={IMAGES.team1} alt="David Chávez" referrerPolicy="no-referrer" />
                  <img src={IMAGES.team5} alt="Especialista WiseShips" referrerPolicy="no-referrer" />
                </span>
                <span>Tú + David Chávez</span>
              </div>
            </div>
            <div className="clock">
              <span className="clock__h" />
              <span className="clock__m" />
            </div>
            <span className="dcal__ok">
              <span className="ic">
                <CheckCircle2 size={14} />
              </span>
              Confirmada
            </span>
          </div>
        }
      />

      {/* ===== Booking Section ===== */}
      <section className="sec" id="booking">
        <div className="wrap">
          <div className="booker">
            <aside className="booker__agenda reveal">
              <div className="booker__host">
                <img
                  src={IMAGES.team1}
                  alt="David Chávez, Director de Implementación WiseShips"
                  width={64}
                  height={64}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <b>Tu sesión con David</b>
                  <span>Director de Producto &amp; Logística</span>
                </div>
                <span className="booker__live">
                  <span className="dot" aria-hidden="true" />
                  En vivo
                </span>
              </div>

              <ul className="booker__facts">
                <li>
                  <span className="ic" aria-hidden="true">
                    <Clock size={16} />
                  </span>
                  30 minutos
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Video size={16} />
                  </span>
                  Videollamada
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <ShieldCheck size={16} />
                  </span>
                  NDA bajo solicitud
                </li>
              </ul>

              <h2>Qué revisaremos en la reunión</h2>
              <ol className="booker__steps">
                <li>
                  <span>
                    0–5<small>min</small>
                  </span>
                  <div>
                    <b>Tus hojas de Excel actuales</b>Dónde se escapan horas hoy entre embarques, contenedores e inspecciones.
                  </div>
                </li>
                <li>
                  <span>
                    5–20<small>min</small>
                  </span>
                  <div>
                    <b>Recorrido en vivo del CRM</b>Tracking ISO 6346, expedientes multimodales, inspecciones y Carta Porte.
                  </div>
                </li>
                <li>
                  <span>
                    20–30<small>min</small>
                  </span>
                  <div>
                    <b>Módulos a la medida</b>Alcance con nuestros desarrolladores propios y acceso de prueba inmediato.
                  </div>
                </li>
              </ol>

              <div className="booker__take">
                <b>Qué te llevas al terminar</b>
                <ul>
                  <li>
                    <span className="ic" aria-hidden="true">
                      <CheckCircle2 size={16} />
                    </span>
                    Mapa de ruta para dejar Excel en tu operación
                  </li>
                  <li>
                    <span className="ic" aria-hidden="true">
                      <CheckCircle2 size={16} />
                    </span>
                    Diagnóstico de horas recuperadas al año
                  </li>
                  <li>
                    <span className="ic" aria-hidden="true">
                      <CheckCircle2 size={16} />
                    </span>
                    Hoja de ruta y módulos a tu medida
                  </li>
                </ul>
              </div>

              <figure className="booker__quote">
                <blockquote>
                  “Detectamos 18 horas semanales perdidas desde la primera llamada. Dos semanas después ya timbrábamos
                  Carta Porte y cotizábamos dentro del CRM.”
                </blockquote>
                <figcaption>
                  <span className="person__av av-a" aria-hidden="true">
                    SJ
                  </span>
                  <span>
                    <b>Sara Jiménez</b>COO, Praxis Aduanas
                  </span>
                </figcaption>
              </figure>
            </aside>

            <div className="wizard-card booker__card reveal d-1">
              <ol className="booker__track">
                {['Tus datos', 'Tu empresa', 'Objetivos', 'Fecha y hora'].map((label, idx) => (
                  <li
                    key={label}
                    className={
                      booked || idx < step
                        ? 'is-done'
                        : idx === step
                          ? 'is-active'
                          : undefined
                    }
                  >
                    <span>{idx + 1}</span>
                    {label}
                  </li>
                ))}
              </ol>

              {!booked ? (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Step 1 */}
                  <fieldset className={`wizard-step${step === 0 ? ' is-active' : ''}`}>
                    <legend className="booker__legend">Cuéntanos quién eres</legend>
                    <p className="booker__hint">Usaremos estos datos para enviarte la invitación de calendario.</p>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="wizName">Nombre completo *</label>
                        <input
                          className="form-control"
                          type="text"
                          id="wizName"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alejandro Morales"
                          autoComplete="name"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="wizEmail">Correo corporativo *</label>
                        <input
                          className="form-control"
                          type="email"
                          id="wizEmail"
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
                        <label htmlFor="wizCompany">Empresa *</label>
                        <input
                          className="form-control"
                          type="text"
                          id="wizCompany"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Logística Global S.A."
                          autoComplete="organization"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="wizWebsite">Sitio web</label>
                        <input
                          className="form-control"
                          type="url"
                          id="wizWebsite"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          placeholder="https://tuempresa.com"
                        />
                      </div>
                    </div>

                    <div className="booker__nav">
                      <button className="btn-x btn-x--accent" type="button" onClick={handleNext}>
                        Siguiente: Tu Empresa
                        <span className="btn-x__icon">
                          <ArrowRight size={18} aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </fieldset>

                  {/* Step 2 */}
                  <fieldset className={`wizard-step${step === 1 ? ' is-active' : ''}`}>
                    <legend className="booker__legend">Sobre tu operación</legend>
                    <p className="booker__hint">Así preparamos ejemplos reales de tu segmento logístico.</p>

                    <div className="form-group">
                      <label htmlFor="wizIndustry">Giro operativo *</label>
                      <select
                        className="form-select"
                        id="wizIndustry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        required
                      >
                        <option value="" disabled>
                          Selecciona tu giro
                        </option>
                        <option value="Freight Forwarder">Freight Forwarder / Agente de Carga</option>
                        <option value="Empresa de Inspecciones">Empresa de Inspecciones y Previos</option>
                        <option value="Importador / Exportador">Importador / Exportador</option>
                        <option value="Agente Aduanal">Agencia Aduanal</option>
                        <option value="Operador 3PL">Operador 3PL / Almacén Fiscal</option>
                        <option value="Autotransporte">Autotransporte Nacional e Internacional</option>
                        <option value="E-commerce y Cadena de Suministro">E-commerce y Cadena de Suministro</option>
                        <option value="Otro">Otro</option>
                      </select>
                    </div>

                    <fieldset className="choice choice--sm">
                      <legend>Tamaño del equipo *</legend>
                      <div className="choice__list">
                        {['1–10', '11–50', '51–200', '200+'].map((sz) => (
                          <label key={sz}>
                            <input
                              type="radio"
                              name="team_size"
                              value={sz}
                              checked={teamSize === sz}
                              onChange={(e) => setTeamSize(e.target.value)}
                            />
                            <span>{sz}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="choice choice--sm">
                      <legend>Volumen mensual de embarques</legend>
                      <div className="choice__list">
                        {['1–50 / mes', '51–200 / mes', '201–500 / mes', '500+ / mes'].map((b) => (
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

                    <div className="booker__nav">
                      <button
                        className="btn-x btn-x--ghost booker__back"
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          setStep(0);
                        }}
                      >
                        <span className="btn-x__icon">
                          <ArrowLeft size={18} aria-hidden="true" />
                        </span>
                        Atrás
                      </button>
                      <button className="btn-x btn-x--accent" type="button" onClick={handleNext}>
                        Siguiente: Objetivos
                        <span className="btn-x__icon">
                          <ArrowRight size={18} aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </fieldset>

                  {/* Step 3 */}
                  <fieldset className={`wizard-step${step === 2 ? ' is-active' : ''}`}>
                    <legend className="booker__legend">¿Qué deseas resolver primero?</legend>
                    <p className="booker__hint">Selecciona todas las prioridades que apliquen.</p>

                    <fieldset className="choice">
                      <legend>Objetivos principales</legend>
                      <div className="choice__list">
                        {[
                          { value: 'Ahorrar tiempo en tráfico', label: 'Ahorrar horas en tráfico', icon: Clock },
                          { value: 'Control financiero y rentabilidad', label: 'Control de márgenes', icon: Wallet },
                          { value: 'Portal de tracking para clientes', label: 'Tracking en vivo 24/7', icon: Headphones },
                          { value: 'Cotizar más rápido', label: 'Cotizar en minutos', icon: UserPlus },
                        ].map((g) => {
                          const Icon = g.icon;
                          return (
                            <label key={g.value}>
                              <input
                                type="checkbox"
                                checked={goals.includes(g.value)}
                                onChange={() => toggleGoal(g.value)}
                              />
                              <span>
                                <span className="ic" aria-hidden="true">
                                  <Icon size={16} />
                                </span>
                                {g.label}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="form-group">
                      <label htmlFor="wizChallenge">Tu tarea manual más pesada actualmente *</label>
                      <textarea
                        className="form-control"
                        id="wizChallenge"
                        rows={3}
                        value={challenge}
                        onChange={(e) => setChallenge(e.target.value)}
                        placeholder="Por ejemplo: actualizar estatus de contenedores en Excel y timbrar Carta Porte toma 6 horas al día."
                        required
                      />
                    </div>

                    <div className="booker__nav">
                      <button
                        className="btn-x btn-x--ghost booker__back"
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          setStep(1);
                        }}
                      >
                        <span className="btn-x__icon">
                          <ArrowLeft size={18} aria-hidden="true" />
                        </span>
                        Atrás
                      </button>
                      <button className="btn-x btn-x--accent" type="button" onClick={handleNext}>
                        Siguiente: Fecha y Hora
                        <span className="btn-x__icon">
                          <ArrowRight size={18} aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </fieldset>

                  {/* Step 4 */}
                  <fieldset className={`wizard-step${step === 3 ? ' is-active' : ''}`}>
                    <legend className="booker__legend">Elige fecha y horario</legend>
                    <p className="booker__hint">
                      <span className="ic" aria-hidden="true">
                        <Globe size={15} />
                      </span>{' '}
                      Horarios en Hora del Centro (CDMX / CST).
                    </p>

                    <div className="booker__cal">
                      <div className="booker__cal-head">
                        <b>{calRangeLabel}</b>
                        <span>Solo días hábiles</span>
                      </div>
                      <div className="booker__days" aria-hidden="true">
                        <span>Lun</span>
                        <span>Mar</span>
                        <span>Mié</span>
                        <span>Jue</span>
                        <span>Vie</span>
                        <span>Sáb</span>
                        <span>Dom</span>
                      </div>
                      <div className="booker__dates" role="group" aria-label="Fechas disponibles">
                        {calendarDays.map((d) => {
                          const active = selectedDate === d.iso;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              disabled={d.disabled}
                              className={`cal-date${d.disabled ? ' is-disabled' : ''}${active ? ' is-active' : ''}`}
                              aria-label={d.label}
                              aria-pressed={active}
                              onClick={() => setSelectedDate(d.iso)}
                            >
                              {d.dayNum}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="booker__slots" role="group" aria-label="Horarios disponibles">
                      {TIME_SLOTS.map((t) => {
                        const active = selectedTime === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            className={`time-slot${active ? ' is-active' : ''}`}
                            aria-pressed={active}
                            onClick={() => setSelectedTime(t)}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>

                    <p className="booker__summary">
                      <span className="ic" aria-hidden="true">
                        <Calendar size={16} />
                      </span>
                      <span>
                        Tu sesión:{' '}
                        <b>
                          {selectedDayObj ? `${selectedDayObj.label} · ${selectedTime}` : 'Elige una fecha'}
                        </b>{' '}
                        CST
                      </span>
                    </p>

                    <div className="booker__nav">
                      <button
                        className="btn-x btn-x--ghost booker__back"
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          setStep(2);
                        }}
                      >
                        <span className="btn-x__icon">
                          <ArrowLeft size={18} aria-hidden="true" />
                        </span>
                        Atrás
                      </button>
                      <button className="btn-x btn-x--accent" type="submit">
                        Confirmar Reunión
                        <span className="btn-x__icon">
                          <CheckCheck size={18} aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </fieldset>

                  {errorMsg && (
                    <p className="form-msg is-error" aria-live="polite">
                      {errorMsg}
                    </p>
                  )}
                </form>
              ) : (
                <div className="booking-success-box booker__done is-active" aria-live="polite">
                  <span className="booker__done-ico">
                    <CheckCheck size={28} aria-hidden="true" />
                  </span>
                  <h3>¡Tu reunión quedó agendada!</h3>
                  <p>
                    Enviamos tu invitación de calendario y enlace de videollamada para el{' '}
                    <strong>
                      {selectedDayObj?.label} a las {selectedTime} CST
                    </strong>{' '}
                    a <strong>{email}</strong>. Nuestro equipo revisará los detalles de <em>{company}</em> antes de
                    conectarnos.
                  </p>
                  <button
                    type="button"
                    className="btn-x btn-x--ghost"
                    onClick={() => onNavigate('home-1')}
                  >
                    Volver al Inicio
                    <span className="btn-x__icon">
                      <ArrowRight size={18} aria-hidden="true" />
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Results Section ===== */}
      <section className="sec sec--surface" id="results">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Después de la sesión</span>
              <h2>
                Una reunión, <span className="serif">resultados medibles</span>
              </h2>
            </div>
            <p className="reveal d-1">
              La mayoría de los Freight Forwarders y Empresas de Inspecciones pasa de la reunión inicial a dejar atrás
              Excel en menos de dos semanas.
            </p>
          </div>

          <div className="callwins">
            <figure className="callwin reveal">
              <span className="callwin__num">
                <s>3 días</s>
                <span className="ic" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
                <b>45 min</b>
              </span>
              <span className="callwin__what">Alta de importadores y tarifas</span>
              <blockquote>
                “La reunión nos dio la ruta exacta que necesitábamos. Cargar tarifas y configurar cuentas ahora toma
                minutos.”
              </blockquote>
              <figcaption>
                <span className="person__av av-b" aria-hidden="true">
                  TW
                </span>
                <span>
                  <b>Tomás Vega</b>Director, Navis Cargo
                </span>
              </figcaption>
            </figure>

            <figure className="callwin callwin--dark reveal d-1">
              <span className="callwin__num">
                <s>0%</s>
                <span className="ic" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
                <b>40%</b>
              </span>
              <span className="callwin__what">Seguimiento automatizado a clientes</span>
              <blockquote>
                “Dos semanas después del recorrido ya teníamos enlaces geoespaciales y alertas automáticas en cada carga.”
              </blockquote>
              <figcaption>
                <span className="person__av av-a" aria-hidden="true">
                  RM
                </span>
                <span>
                  <b>Raquel Mora</b>VP Operaciones, Nordic 3PL
                </span>
              </figcaption>
            </figure>

            <figure className="callwin reveal d-2">
              <span className="callwin__num">
                <s>6h</s>
                <span className="ic" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
                <b>20 min</b>
              </span>
              <span className="callwin__what">Timbrado CFDI y conciliación</span>
              <blockquote>
                “Llegamos buscando resolver retrasos de Carta Porte y salimos con un módulo hecho a nuestra medida.”
              </blockquote>
              <figcaption>
                <span className="person__av av-c" aria-hidden="true">
                  NP
                </span>
                <span>
                  <b>Nadia Paredes</b>Líder Financiera, Vektor Cargo
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ===== Call FAQ Section ===== */}
      <section className="sec" id="faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="reveal">
              <span className="eyebrow">Antes de agendar</span>
              <h2>
                Sobre la <span className="serif">reunión</span>
              </h2>
              <p>¿Tienes alguna duda previa? Estas son las preguntas más frecuentes antes de apartar horario.</p>

              <div className="help-card">
                <div className="help-card__top">
                  <span className="help-card__avatars" aria-hidden="true">
                    <span className="person__av av-a">DC</span>
                    <span className="person__av av-b">SM</span>
                    <span className="person__av av-c">SL</span>
                  </span>
                  <span className="help-card__status">
                    <span className="dot" />
                    En línea ahora
                  </span>
                </div>
                <h3>¿Prefieres escribirnos?</h3>
                <p>Envíanos un mensaje y te responderemos en menos de un día hábil.</p>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('contact')}
                >
                  Contáctanos
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="faq faq--cards reveal d-1">
              {BOOK_FAQS.map((item, idx) => (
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

      <BigMarqueeBanner
        items={['Reunión operativa de 30 min', 'Adiós a hojas de Excel', 'Módulos a tu medida']}
        onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
      />
    </>
  );
}
