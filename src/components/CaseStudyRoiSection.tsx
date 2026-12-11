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
import { useLanguage } from '../context/LanguageContext';
import type { ArticleOrDetail } from './Modals';

interface CaseStudyRoiProps {
  onOpenDetail: (detail: ArticleOrDetail) => void;
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

type PresetKey = 'small' | 'inspection' | 'enterprise';

export function CaseStudyRoiSection({ onOpenDetail, onNavigate }: CaseStudyRoiProps) {
  const { lang, tr } = useLanguage();
  const numLocale = lang === 'en' ? 'en-US' : 'es-MX';

  const WORKFLOW_DETAIL: ArticleOrDetail = {
    tag: tr('Arquitectura Operativa · Vertical Forwarder', 'Operational Architecture · Forwarder Vertical'),
    title: tr(
      'Por qué un CRM genérico (Zoho, Kommo, Pipedrive, GoHighLevel) no reemplaza a WiseShips',
      'Why generic CRMs (Zoho, Kommo, Pipedrive, GoHighLevel) cannot replace WiseShips'
    ),
    meta: tr(
      'Flujo unificado: Cotizador · Contenedores ISO 6346 · AWS S3 · FacturAPI 4.0',
      'Unified flow: Freight Quoting · ISO 6346 Containers · AWS S3 · Automated Billing'
    ),
    image: IMAGES.portTerminal,
    summary: tr(
      'Los CRMs horizontales gestionan oportunidades comerciales y chats, pero obligan al forwarder a operar embarques en Excel, comprimir PDFs por fuera y timbrar Carta Porte en otro sistema. WiseShips unifica todo desde la cotización hasta la utilidad real por BL.',
      'Horizontal CRMs handle sales pipelines and chats, yet force forwarders to run shipments in Excel, compress PDFs elsewhere, and bill in another portal. WiseShips unifies quoting through net profit per BL.'
    ),
    bullets: [
      tr(
        'Cotizaciones multimodales con tarifas compra/venta en USD/MXN/EUR convertibles a embarque con un clic',
        'Multimodal quotes with USD/MXN/EUR buy-sell margins convertible to live shipments in 1 click'
      ),
      tr(
        'Tablero central de Master/House BL, contenedores ISO 6346, previos aduanales e inspecciones en patio',
        'Centralized Master/House BL board, ISO 6346 containers, customs exams, and field inspections'
      ),
      tr(
        'Herramientas nativas incluidas: Calculadora CBM 3D, Compresor PDF VUCEM (< 3 MB / 300 DPI) y Carta Porte via FacturAPI',
        'Built-in tools included: 3D CBM Calculator, <3 MB / 300 DPI PDF Compressor, and Carta Porte billing'
      ),
    ],
  };

  const PRESETS: Record<PresetKey, { label: string; coordinators: number; weeklyExcelHours: number; monthlyOps: number }> = {
    small: { label: tr('Forwarder Boutique', 'Boutique Forwarder'), coordinators: 6, weeklyExcelHours: 6, monthlyOps: 90 },
    inspection: { label: tr('Empresa de Inspecciones', 'Inspection Agency'), coordinators: 15, weeklyExcelHours: 8, monthlyOps: 240 },
    enterprise: { label: tr('Operador Multimodal', 'Multimodal Operator'), coordinators: 45, weeklyExcelHours: 11, monthlyOps: 850 },
  };

  const [activePreset, setActivePreset] = useState<PresetKey | null>('inspection');
  const [coordinators, setCoordinators] = useState(15);
  const [weeklyExcelHours, setWeeklyExcelHours] = useState(8);
  const [monthlyOps, setMonthlyOps] = useState(240);
  const [reductionPct, setReductionPct] = useState<30 | 50 | 60>(50);

  const automationReduction = reductionPct / 100;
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
      {/* ===== Resumen Ligero en Home con Enlace a Página Comparativa Dedicada ===== */}
      <section className="sec" id="case-study">
        <div className="wrap">
          <div className="story reveal">
            <div className="story__content">
              <div className="story__brand">
                <span className="logo-mark logo-mark--b">
                  <Sun size={20} aria-hidden="true" />
                  {tr('Comparativa SaaS', 'SaaS Benchmark')}
                </span>
                <span className="pill">WiseShips vs. Zoho, Kommo, Pipedrive &amp; HighLevel</span>
              </div>
              <h2>
                {tr('¿Ya usas un CRM genérico?', 'Already using a generic CRM?')}{' '}
                <span className="serif scribble">
                  {tr('No opera un Forwarder.', "It can't run freight ops.")}
                  <svg viewBox="0 0 220 26" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      vectorEffect="non-scaling-stroke"
                      d="M4 18 Q 62 7, 118 14 T 216 10"
                    />
                  </svg>
                </span>
              </h2>
              <p>
                {tr(
                  'Zoho CRM, Kommo, Pipedrive o GoHighLevel funcionan bien para ventas y chats genéricos, pero no incluyen Master/House BL, control ISO 6346, VUCEM ni Carta Porte 4.0. Por eso en nuestra página comparativa dedicada contrastamos función por función qué resuelve cada herramienta.',
                  'Zoho CRM, Kommo, Pipedrive, and GoHighLevel work well for generic pipelines or B2C chats, yet lack Master/House BL control, ISO 6346 tracking, VUCEM PDF workflows, or Carta Porte 4.0. Explore our dedicated side-by-side comparison.'
                )}
              </p>
              <figure className="story__quote">
                <blockquote>
                  {tr(
                    '“Dejas de pagar un CRM comercial genérico más Excel aparte: todo nace ligado desde tu cotizador de tarifas hasta tu bóveda AWS S3 y timbrado SAT.”',
                    '“Stop paying for a horizontal sales CRM plus Excel sheets: every shipment stays connected from carrier quoting through AWS S3 vaults and invoicing.”'
                  )}
                </blockquote>
                <figcaption className="person">
                  <span className="person__av av-c" aria-hidden="true">
                    WS
                  </span>
                  <span>
                    <span className="person__name">{tr('Arquitectura Vertical WiseShips', 'WiseShips Vertical Architecture')}</span>
                    <span className="person__role">{tr('Comparativa técnica vs. CRMs horizontales', 'Technical comparison vs. horizontal CRMs')}</span>
                  </span>
                </figcaption>
              </figure>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('compare')}
                >
                  {tr('Ver Comparativa Completa (/compare)', 'Open Full Comparison (/compare)')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
                <button
                  type="button"
                  className="btn-x btn-x--ghost"
                  onClick={() => onOpenDetail(WORKFLOW_DETAIL)}
                >
                  {tr('Resumen Rápido', 'Quick Summary')}
                  <span className="btn-x__icon">
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="story__media">
              <img
                src={IMAGES.portTerminal}
                alt={tr('Terminal portuaria de contenedores con grúas operando buque de carga', 'Container port terminal operating cargo vessel')}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="story__compare">
                <div className="story__compare-head">
                  <span>{tr('Capacidad', 'Capability')}</span>
                  <span>Zoho / Kommo / GHL</span>
                  <span />
                  <span>WiseShips CRM</span>
                </div>
                <div className="story__row">
                  <span>BL &amp; ISO 6346</span>
                  <s>{tr('Excel / Notas', 'Excel / Notes')}</s>
                  <ArrowRight size={14} aria-hidden="true" />
                  <b>{tr('Tablero nativo', 'Native workspace')}</b>
                </div>
                <div className="story__row">
                  <span>{tr('Tracking al cliente', 'Client tracking')}</span>
                  <s>{tr('WhatsApp manual', 'Manual messages')}</s>
                  <ArrowRight size={14} aria-hidden="true" />
                  <b>{tr('Mapa web en vivo', 'Live map link')}</b>
                </div>
                <div className="story__row">
                  <span>{tr('VUCEM y Carta Porte', 'Customs & Billing')}</span>
                  <s>{tr('Portales externos', 'Separate portals')}</s>
                  <ArrowRight size={14} aria-hidden="true" />
                  <b>S3 + FacturAPI 4.0</b>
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
            <span className="eyebrow">{tr('El Precio Real de Postergar el Cambio', 'The Real Cost of Delaying Digitalization')}</span>
            <h2>
              {tr('Calcula cuántas', 'Calculate how many')}{' '}
              <span className="serif">{tr('horas y ventas pierdes', 'hours and bookings you lose')}</span>{' '}
              {tr('hoy en Excel', 'every year in Excel')}
            </h2>
            <p>
              {tr(
                'Cada hora que tu equipo copia BLs y estatus en hojas de cálculo es un embarque que tu competencia cotiza primero. Mira cuánto tiempo recuperas desde la primera semana.',
                'Every hour spent copy-pasting BLs and status updates in spreadsheets is a shipment a faster forwarder quotes first. Estimate recoverable operational hours below.'
              )}
            </p>
          </div>

          <div className="roi3 reveal">
            <div className="roi3__inputs">
              <div className="roi3__presets" role="group" aria-label={tr('Perfiles rápidos', 'Quick profiles')}>
                <span>{tr('Elige un perfil', 'Select profile')}</span>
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
                    {tr('Coordinadores de tráfico e inspecciones', 'Traffic & inspection coordinators')}
                  </label>
                  <span className="roi3__value">
                    <output htmlFor="roiCoordinators">{coordinators}</output>
                    <small>{tr('personas', 'people')}</small>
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
                    {tr('Horas semanales por persona en Excel, correos y recaptura', 'Weekly hours per person in Excel, emails, and re-entry')}
                  </label>
                  <span className="roi3__value">
                    <output htmlFor="roiHours">{weeklyExcelHours}</output>
                    <small>{tr('hrs / semana', 'hrs / week')}</small>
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
                    {tr('Embarques o inspecciones operadas al mes', 'Shipments or inspections handled per month')}
                  </label>
                  <span className="roi3__value">
                    <output htmlFor="roiOps">{monthlyOps}</output>
                    <small>{tr('operaciones / mes', 'files / mo')}</small>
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

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E5E0] bg-[#FAF9F6] px-3.5 py-2.5">
                <span className="text-xs font-bold text-[#111111]">{tr('Escenario de automatización elegido:', 'Selected automation scenario:')}</span>
                <div className="flex items-center gap-1.5" role="group" aria-label={tr('Porcentaje estimado de reducción manual', 'Estimated manual workload reduction')}>
                  {([30, 50, 60] as const).map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setReductionPct(pct)}
                      className={`rounded-full px-2.5 py-1 text-xs font-bold transition cursor-pointer border ${
                        reductionPct === pct
                          ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                          : 'border-[#DCDCD4] bg-white text-[#5C5C56] hover:border-[#111111]'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              <p className="roi3__note">
                <Clock size={16} aria-hidden="true" />
                {tr('Estimador ilustrativo calculado con las horas ingresadas y el escenario de digitalización seleccionado.', 'Illustrative estimate calculated from your inputs and selected workflow automation rate.')}
              </p>
            </div>

            <div className="roi3__result" aria-live="polite">
              <div className="roi3__head">
                <span className="pill">{tr('Horas anuales estimadas en captura manual', 'Estimated annual hours on manual entry')}</span>
                <span className="roi3__doodle" aria-hidden="true">
                  {tr('simulación directa', 'live model')}
                  <svg viewBox="0 0 60 40">
                    <path d="M4 6 C 22 6, 40 14, 50 32" />
                    <path d="M40 28 L50 33 L54 22" />
                  </svg>
                </span>
              </div>

              <span className="roi__money">{lostHoursYear.toLocaleString(numLocale)} hrs</span>

              <div className="roi3__bars">
                <div className="roi3__bar">
                  <div className="roi3__bar-label">
                    <span>{tr('Carga manual estimada (Excel / correos)', 'Estimated manual load (Excel / email)')}</span>
                    <b>{lostHoursYear.toLocaleString(numLocale)} {tr('hrs/año', 'hrs/yr')}</b>
                  </div>
                  <span className="roi3__track" aria-hidden="true">
                    <span className="roi3__fill" />
                  </span>
                </div>

                <div className="roi3__bar roi3__bar--after">
                  <div className="roi3__bar-label">
                    <span>{tr('Escenario digital seleccionado', 'Selected digital scenario')}</span>
                    <b>{afterDigitalHours.toLocaleString(numLocale)} {tr('hrs/año', 'hrs/yr')}</b>
                  </div>
                  <span className="roi3__track" aria-hidden="true">
                    <span className="roi3__fill" />
                    <span className="roi3__saved">−{reductionPct}%</span>
                  </span>
                </div>
              </div>

              <dl className="roi3__stats">
                <div>
                  <dt>{tr('Horas estimadas / año', 'Reclaimed hrs / year')}</dt>
                  <dd>{recoveredHoursYear.toLocaleString(numLocale)} h</dd>
                </div>
                <div>
                  <dt>{tr('Jornadas de 8h equiv.', '8h shifts equiv.')}</dt>
                  <dd>{recoveredShiftsYear.toLocaleString(numLocale)}</dd>
                </div>
                <div>
                  <dt>{tr('Horas / semana', 'Hours / week')}</dt>
                  <dd>{recoveredHoursWeek} h</dd>
                </div>
              </dl>

              <div className="roi3__foot">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('signup')}
                >
                  {tr('Generar Acceso Inmediato', 'Create Workspace Access')}
                  <span className="btn-x__icon">
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </button>
                <button
                  type="button"
                  className="border-0 bg-transparent p-0 text-left font-bold underline cursor-pointer text-inherit"
                  onClick={() => onNavigate('book-call')}
                >
                  {tr('Agendar Diagnóstico', 'Book Engineering Call')}
                  <br />
                  <small className="font-medium opacity-80">
                    {tr(`Revisar flujo de ${coordinators} coord.`, `Review workflow for ${coordinators} staff`)}
                  </small>
                </button>
              </div>
              <p className="mt-4 mb-0 flex items-center gap-2 text-xs font-medium opacity-85">
                <ShieldCheck size={14} aria-hidden="true" />
                {tr(
                  'Proyección basada únicamente en tus sliders; valida el alcance real con tu equipo en sesión técnica.',
                  'Projection calculated solely from your slider inputs; validate technical scope with our engineers.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
