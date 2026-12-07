import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, TrendingUp } from 'lucide-react';
import { IMAGES, type RouteId } from '../data/assets';

interface WhyTestimonialsPricingProps {
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

const TESTIMONIALS = [
  {
    av: 'SM',
    avClass: 'av-a',
    quote: '“WiseShips reemplazó 6 hojas de Excel. Ahora nuestro equipo cotiza y timbra Carta Porte en minutos.”',
    name: 'Sofía Martínez',
    role: 'Directora de Ops, Navis Cargo',
  },
  {
    av: 'DC',
    avClass: 'av-b',
    quote: '“Los links de rastreo de contenedores redujeron a la mitad las llamadas de estatus en tráfico.”',
    name: 'David Chen',
    role: 'COO, Altamar Forwarders',
  },
  {
    av: 'ER',
    avClass: 'av-c',
    quote: '“Márgenes por embarque, actas de inspección y timbrado FacturAPI 4.0 por fin conviven en una pantalla.”',
    name: 'Elena Rodríguez',
    role: 'VP Logística, Praxis Aduanas',
  },
  {
    av: 'MW',
    avClass: 'av-d',
    quote: '“Su equipo propio de desarrolladores nos entrega mejoras cada semana según lo que pide nuestra operación.”',
    name: 'Marcos Webber',
    role: 'Operaciones, Meridian Port',
  },
  {
    av: 'PP',
    avClass: 'av-a',
    quote: '“Sin Excel desactualizados ni fricción: nuestros clientes siguen cada contenedor desde el día uno.”',
    name: 'Paula Prieto',
    role: 'Directora, Nordic 3PL',
  },
];

export function WhyTestimonialsPricingSection({ onOpenBooking, onNavigate }: WhyTestimonialsPricingProps) {
  return (
    <>
      {/* ===== Beneficios de usar WiseShips ===== */}
      <section className="sec sec--surface" id="why">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Beneficios de usar WiseShips</span>
              <h2>
                El CRM diseñado para <span className="serif">tu forwarder e inspecciones</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Somos la única plataforma con desarrolladores propios, actualizaciones cada semana y desarrollo de módulos
              a la medida para gestionar tus embarques y contenedores sin depender de Excel.
            </p>
          </div>

          <div className="why3">
            <div className="why3__media reveal">
              <img
                src={IMAGES.controlTower}
                alt="Centro de control de operaciones logísticas y monitoreo marítimo en vivo"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="why3__badge">
                <span className="why3__faces" aria-hidden="true">
                  <span className="av-a">SM</span>
                  <span className="av-b">DC</span>
                  <span className="av-c">HL</span>
                </span>
                <span>
                  <strong>200+</strong>
                  equipos operando sin Excel
                </span>
              </div>
              <figure className="why3__quote">
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
                <blockquote>“Dejamos el Excel atrás y cada semana recibimos nuevas funciones directas del equipo.”</blockquote>
                <figcaption>Sofía Martínez · Navis Cargo</figcaption>
              </figure>
            </div>

            <article className="why3__card why3__card--roi reveal">
              <div className="why3__body">
                <span className="why3__num">01</span>
                <span className="why3__metric">
                  52<small>sem/año</small>
                </span>
                <h3>Desarrolladores Propios y Mejoras Semanales</h3>
                <p>
                  No te estancas con software rígido: liberamos actualizaciones cada semana y construimos los módulos a
                  la medida que tu operación necesita.
                </p>
              </div>
              <div className="why3__chart" aria-hidden="true">
                <div className="why3__chart-head">
                  <span>Velocidad operativa sin Excel</span>
                  <span className="why3__tag">
                    <TrendingUp size={12} />
                    +250%
                  </span>
                </div>
                <div className="why3__bars">
                  <span className="why3__bar">
                    <span />
                    S1
                  </span>
                  <span className="why3__bar">
                    <span />
                    S2
                  </span>
                  <span className="why3__bar">
                    <span />
                    S3
                  </span>
                  <span className="why3__bar">
                    <span />
                    S4
                  </span>
                  <span className="why3__bar">
                    <span />
                    S5
                  </span>
                  <span className="why3__bar why3__bar--hl">
                    <span>
                      <em>3.5x</em>
                    </span>
                    S6
                  </span>
                </div>
              </div>
            </article>

            <article className="why3__card why3__card--fast reveal d-1">
              <div className="why3__top">
                <span className="why3__metric">
                  100<small>%</small>
                </span>
                <span className="why3__num">02</span>
              </div>
              <ol className="why3__steps" aria-label="Etapas de digitalización">
                <li>
                  <b>Día 1</b>Adiós Excel
                </li>
                <li>
                  <b>Sem 1</b>Embarques
                </li>
                <li>
                  <b>Sem 2</b>ISO 6346
                </li>
                <li className="is-live">
                  <b>Sem 3</b>A medida
                </li>
              </ol>
              <h3>Gestión Completa de Embarques</h3>
              <p>Controla contenedores, inspecciones, BLs, aduanas y estatus de clientes desde un CRM vivo.</p>
            </article>

            <article className="why3__card why3__card--dark reveal d-2">
              <div className="why3__top">
                <span className="why3__metric">
                  API<small>+S3</small>
                </span>
                <span className="why3__num">03</span>
              </div>
              <ul className="why3__chips">
                <li>
                  <ShieldCheck size={14} aria-hidden="true" />
                  Bóveda aislada AWS S3
                </li>
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Módulos hechos a tu medida
                </li>
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Tarifas y clientes privados
                </li>
              </ul>
              <h3>Módulos a la Medida</h3>
              <p>Diseñamos flujos dedicados para tu mesa de tráfico, inspectores en campo y finanzas.</p>
            </article>

            <article className="why3__card why3__card--care reveal">
              <div className="why3__top">
                <span className="why3__metric">24/7</span>
                <span className="why3__num">04</span>
              </div>
              <div className="why3__status">
                <span className="why3__live" aria-hidden="true" />
                Equipo propio en línea
              </div>
              <div className="why3__uptime" aria-hidden="true">
                {Array.from({ length: 24 }).map((_, idx) => (
                  <span key={idx} className={idx === 14 ? 'is-warn' : ''} />
                ))}
              </div>
              <div className="why3__uptime-meta">
                <span>Últimas 24 horas</span>
                <span>99.9% disponibilidad</span>
              </div>
              <h3>Soporte de Ingeniería</h3>
              <p>Acompañamiento directo de nuestros desarrolladores para evolucionar tu CRM cada semana.</p>
            </article>

            <article className="why3__promise reveal d-1">
              <div className="why3__stamp" aria-hidden="true">
                <b>0</b>
                <span>hojas Excel</span>
              </div>
              <div className="why3__promise-text">
                <span className="why3__note" aria-hidden="true">
                  digitaliza hoy
                  <svg viewBox="0 0 60 40">
                    <path d="M4 8 C 24 4, 44 12, 52 32" />
                    <path d="M42 28 L52 33 L56 22" />
                  </svg>
                </span>
                <h3>Deja de perder clientes y horas en Excel: profesionaliza tu forwarder.</h3>
                <p>
                  Activa tu plataforma operativa hoy mismo para controlar cada embarque, o agenda una sesión para diseñar
                  módulos a la medida con nuestros desarrolladores.
                </p>
                <ul className="why3__terms">
                  <li>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Desarrolladores propios
                  </li>
                  <li>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Actualizaciones cada semana
                  </li>
                  <li>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Módulos a la medida
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('signup')}
                >
                  Activar Plataforma Hoy
                  <span className="btn-x__icon">
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </button>
                <button
                  type="button"
                  className="btn-x btn-x--ghost"
                  onClick={() => onOpenBooking('Reunión: Digitalizar empresa y módulos a medida')}
                >
                  Agendar Diagnóstico
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Testimonios ===== */}
      <section className="sec" id="testimonials">
        <div className="wrap">
          <div className="sec-head sec-head--center reveal">
            <span className="eyebrow">Testimonios</span>
            <h2>
              Lo que opinan <span className="serif grad-text">nuestros clientes</span>
            </h2>
          </div>
        </div>

        <div className="marquee">
          {[0, 1].map((loop) => (
            <div className="marquee__track" key={loop} aria-hidden={loop === 1}>
              {TESTIMONIALS.map((t) => (
                <figure className="quote m-0" key={`${loop}-${t.name}`}>
                  <div className="quote__stars" role="img" aria-label="5 de 5 estrellas">
                    ★★★★★
                  </div>
                  <blockquote className="quote__text">{t.quote}</blockquote>
                  <figcaption className="person">
                    <span className={`person__av ${t.avClass}`} aria-hidden="true">
                      {t.av}
                    </span>
                    <span>
                      <span className="person__name">{t.name}</span>
                      <span className="person__role">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
