import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  FileSpreadsheet,
  Package,
  ShieldCheck,
  Sun,
  Users,
} from 'lucide-react';
import { IMAGES, type RouteId } from '../data/assets';
import type { ArticleOrDetail } from './Modals';

interface CaseStudyRoiProps {
  onOpenDetail: (detail: ArticleOrDetail) => void;
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

const VEKTOR_CASE_STUDY: ArticleOrDetail = {
  tag: 'Caso de Éxito · Freight Forwarder',
  title: 'Cómo Vektor Cargo dejó el Excel y ahorró 40 horas semanales',
  meta: 'Hannah Lee · Directora de Operaciones, Vektor Cargo',
  image: IMAGES.portTerminal,
  summary:
    'La mesa de tráfico de Vektor Cargo dedicaba más de 40 horas semanales capturando BLs en hojas de cálculo, cotizando rutas marítimas manualmente y timbrando Carta Porte por separado. WiseShips digitalizó su operación completa y desarrolló módulos a la medida con actualizaciones semanales.',
  bullets: [
    'El tiempo de respuesta en cotizaciones bajó de 9 horas a menos de 10 segundos',
    'Los embarques activos mensuales crecieron de 120 a 194 (+62%) sin ampliar plantilla',
    '40 horas semanales perdidas en hojas de Excel y conciliación manual eliminadas',
  ],
};

type PresetKey = 'small' | 'inspection' | 'enterprise';

const PRESETS: Record<PresetKey, { label: string; coordinators: number; weeklyExcelHours: number; monthlyOps: number }> = {
  small: { label: 'Forwarder Boutique', coordinators: 6, weeklyExcelHours: 6, monthlyOps: 90 },
  inspection: { label: 'Empresa de Inspecciones', coordinators: 15, weeklyExcelHours: 8, monthlyOps: 240 },
  enterprise: { label: 'Operador Multimodal', coordinators: 45, weeklyExcelHours: 11, monthlyOps: 850 },
};

export function CaseStudyRoiSection({ onOpenDetail, onOpenBooking, onNavigate }: CaseStudyRoiProps) {
  const [activePreset, setActivePreset] = useState<PresetKey | null>('inspection');
  const [coordinators, setCoordinators] = useState(15);
  const [weeklyExcelHours, setWeeklyExcelHours] = useState(8);
  const [monthlyOps, setMonthlyOps] = useState(240);

  const automationReduction = 0.6;
  const weeksPerYear = 52;
  const opsComplexityFactor = 1 + Math.min(0.25, (monthlyOps / 1500) * 0.25);

  const lostHoursYear = Math.round(coordinators * weeklyExcelHours * weeksPerYear * opsComplexityFactor);
  const recoveredHoursYear = Math.round(lostHoursYear * automationReduction);
  const afterDigitalHours = Math.max(lostHoursYear - recoveredHoursYear, 0);
  const recoveredShiftsYear = Math.round(recoveredHoursYear / 8);
  const recoveredHoursWeek = Math.round(recoveredHoursYear / weeksPerYear);

  const coordPct = ((coordinators - 1) / (100 - 1)) * 100;
  const hrsPct = ((weeklyExcelHours - 1) / (25 - 1)) * 100;
  const opsPct = ((monthlyOps - 10) / (1500 - 10)) * 100;

  const applyPreset = (key: PresetKey) => {
    const p = PRESETS[key];
    setActivePreset(key);
    setCoordinators(p.coordinators);
    setWeeklyExcelHours(p.weeklyExcelHours);
    setMonthlyOps(p.monthlyOps);
  };

  return (
    <>
      {/* ===== Caso de Éxito Destacado ===== */}
      <section className="sec" id="case-study">
        <div className="wrap">
          <div className="story reveal">
            <div className="story__content">
              <div className="story__brand">
                <span className="logo-mark logo-mark--b">
                  <Sun size={20} aria-hidden="true" />
                  Vektor Cargo
                </span>
                <span className="pill">Caso de Éxito · Forwarder e Inspecciones</span>
              </div>
              <h2>
                Cómo Vektor Cargo ahorró{' '}
                <span className="serif scribble">
                  40 horas
                  <svg viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      vectorEffect="non-scaling-stroke"
                      d="M14 42 C 8 14, 186 4, 192 34 C 198 62, 36 72, 12 46 C 2 34, 44 12, 124 10"
                    />
                  </svg>
                </span>{' '}
                cada semana
              </h2>
              <p>
                El equipo de tráfico de Vektor Cargo perdía jornadas enteras llenando archivos de Excel y recapturando
                Carta Porte a mano. Con WiseShips digitalizaron cotizaciones, seguimiento de contenedores e inspecciones.
              </p>
              <figure className="story__quote">
                <blockquote>
                  “Dejamos atrás el Excel y las llamadas de seguimiento. Cada semana recibimos mejoras directas de
                  desarrolladores y controlamos todo desde un solo CRM.”
                </blockquote>
                <figcaption className="person">
                  <span className="person__av av-c" aria-hidden="true">
                    HL
                  </span>
                  <span>
                    <span className="person__name">Hannah Lee</span>
                    <span className="person__role">Directora de Operaciones, Vektor Cargo</span>
                  </span>
                </figcaption>
              </figure>
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() => onOpenDetail(VEKTOR_CASE_STUDY)}
              >
                Leer Caso Completo
                <span className="btn-x__icon">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>

            <div className="story__media">
              <img
                src={IMAGES.portTerminal}
                alt="Terminal portuaria de contenedores con grúas operando buque de carga de Vektor Cargo"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="story__compare">
                <div className="story__compare-head">
                  <span>Métrica</span>
                  <span>Con Excel</span>
                  <span />
                  <span>Con WiseShips</span>
                </div>
                <div className="story__row">
                  <span>Entrega de cotización</span>
                  <s>9 hrs</s>
                  <ArrowRight size={14} aria-hidden="true" />
                  <b>10 seg</b>
                </div>
                <div className="story__row">
                  <span>Embarques / mes</span>
                  <s>120</s>
                  <ArrowRight size={14} aria-hidden="true" />
                  <b>194</b>
                </div>
                <div className="story__row">
                  <span>Captura en Excel y BL</span>
                  <s>40 hrs/sem</s>
                  <ArrowRight size={14} aria-hidden="true" />
                  <b>0 hrs</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Detector de Horas Perdidas en Excel vs Gestión Digital ===== */}
      <section className="sec pt-0" style={{ paddingTop: 0 }} id="roi">
        <div className="wrap">
          <div className="sec-head sec-head--center reveal">
            <span className="eyebrow">Impacto Real de Seguir en Excel</span>
            <h2>
              Detecta cuántas <span className="serif">horas y clientes pierdes</span> en Excel
            </h2>
            <p>
              Cada hora que tu equipo dedica a copiar BLs y estatus en hojas de cálculo es tiempo perdido frente a
              forwarders que ya operan de forma digital en WiseShips.
            </p>
          </div>

          <div className="roi3 reveal">
            <div className="roi3__inputs">
              <div className="roi3__presets" role="group" aria-label="Perfiles rápidos">
                <span>Elige un perfil</span>
                {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`roi3__preset${activePreset === key ? ' is-active' : ''}`}
                    onClick={() => applyPreset(key)}
                  >
                    {PRESETS[key].label}
                  </button>
                ))}
              </div>

              <div className="roi3__field">
                <div className="roi3__top">
                  <label htmlFor="roiCoordinators">
                    <Users size={16} aria-hidden="true" />
                    Coordinadores de tráfico e inspecciones
                  </label>
                  <span className="roi3__value">
                    <output htmlFor="roiCoordinators">{coordinators}</output>
                    <small>personas</small>
                  </span>
                </div>
                <input
                  className="range"
                  type="range"
                  id="roiCoordinators"
                  min={1}
                  max={100}
                  step={1}
                  value={coordinators}
                  style={{ ['--fill' as string]: `${coordPct}%` }}
                  onChange={(e) => {
                    setActivePreset(null);
                    setCoordinators(Number(e.target.value));
                  }}
                />
                <div className="roi3__scale" aria-hidden="true">
                  <span>1</span>
                  <span>25</span>
                  <span>50</span>
                  <span>75</span>
                  <span>100</span>
                </div>
              </div>

              <div className="roi3__field">
                <div className="roi3__top">
                  <label htmlFor="roiHours">
                    <FileSpreadsheet size={16} aria-hidden="true" />
                    Horas semanales por persona en Excel, correos y recaptura
                  </label>
                  <span className="roi3__value">
                    <output htmlFor="roiHours">{weeklyExcelHours}</output>
                    <small>hrs / semana</small>
                  </span>
                </div>
                <input
                  className="range"
                  type="range"
                  id="roiHours"
                  min={1}
                  max={25}
                  step={0.5}
                  value={weeklyExcelHours}
                  style={{ ['--fill' as string]: `${hrsPct}%` }}
                  onChange={(e) => {
                    setActivePreset(null);
                    setWeeklyExcelHours(Number(e.target.value));
                  }}
                />
                <div className="roi3__scale" aria-hidden="true">
                  <span>1h</span>
                  <span>6h</span>
                  <span>12h</span>
                  <span>18h</span>
                  <span>25h</span>
                </div>
              </div>

              <div className="roi3__field">
                <div className="roi3__top">
                  <label htmlFor="roiOps">
                    <Package size={16} aria-hidden="true" />
                    Embarques o inspecciones operadas al mes
                  </label>
                  <span className="roi3__value">
                    <output htmlFor="roiOps">{monthlyOps}</output>
                    <small>operaciones / mes</small>
                  </span>
                </div>
                <input
                  className="range"
                  type="range"
                  id="roiOps"
                  min={10}
                  max={1500}
                  step={10}
                  value={monthlyOps}
                  style={{ ['--fill' as string]: `${opsPct}%` }}
                  onChange={(e) => {
                    setActivePreset(null);
                    setMonthlyOps(Number(e.target.value));
                  }}
                />
                <div className="roi3__scale" aria-hidden="true">
                  <span>10</span>
                  <span>350</span>
                  <span>750</span>
                  <span>1,100</span>
                  <span>1,500</span>
                </div>
              </div>

              <p className="roi3__note">
                <Clock size={16} aria-hidden="true" />
                Diagnóstico operativo basado en migración real de Excel a gestión digital centralizada.
              </p>
            </div>

            <div className="roi3__result" aria-live="polite">
              <div className="roi3__head">
                <span className="pill">Tiempo perdido al año usando Excel</span>
                <span className="roi3__doodle" aria-hidden="true">
                  recupera tu tiempo
                  <svg viewBox="0 0 60 40">
                    <path d="M4 6 C 22 6, 40 14, 50 32" />
                    <path d="M40 28 L50 33 L54 22" />
                  </svg>
                </span>
              </div>

              <span className="roi__money">{lostHoursYear.toLocaleString('es-MX')} hrs</span>

              <div className="roi3__bars">
                <div className="roi3__bar">
                  <div className="roi3__bar-label">
                    <span>Con hojas de Excel manuales</span>
                    <b>{lostHoursYear.toLocaleString('es-MX')} hrs/año</b>
                  </div>
                  <span className="roi3__track" aria-hidden="true">
                    <span className="roi3__fill" />
                  </span>
                </div>

                <div className="roi3__bar roi3__bar--after">
                  <div className="roi3__bar-label">
                    <span>Con gestión digital WiseShips</span>
                    <b>{afterDigitalHours.toLocaleString('es-MX')} hrs/año</b>
                  </div>
                  <span className="roi3__track" aria-hidden="true">
                    <span className="roi3__fill" />
                    <span className="roi3__saved">−60%</span>
                  </span>
                </div>
              </div>

              <dl className="roi3__stats">
                <div>
                  <dt>Horas recuperadas / año</dt>
                  <dd>{recoveredHoursYear.toLocaleString('es-MX')} h</dd>
                </div>
                <div>
                  <dt>Jornadas de 8h libres</dt>
                  <dd>{recoveredShiftsYear.toLocaleString('es-MX')}</dd>
                </div>
                <div>
                  <dt>Horas ahorradas / sem</dt>
                  <dd>{recoveredHoursWeek} h</dd>
                </div>
              </dl>

              <div className="roi3__foot">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('signup')}
                >
                  Deja el Excel — Activar Hoy
                  <span className="btn-x__icon">
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </button>
                <button
                  type="button"
                  className="border-0 bg-transparent p-0 text-left font-bold underline cursor-pointer text-inherit"
                  onClick={() =>
                    onOpenBooking(
                      `Diagnóstico para recuperar ${recoveredHoursYear.toLocaleString('es-MX')} horas anuales al dejar Excel`
                    )
                  }
                >
                  Agendar Diagnóstico
                  <br />
                  <small className="font-medium opacity-80">Recupera {recoveredHoursWeek} hrs/sem</small>
                </button>
              </div>
              <p className="mt-4 mb-0 flex items-center gap-2 text-xs font-medium opacity-85">
                <ShieldCheck size={14} aria-hidden="true" />
                Cada semana en Excel son {recoveredHoursWeek} hrs que tu forwarder pierde frente a la competencia.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
