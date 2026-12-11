import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Calculator,
  Check,
  CheckCircle2,
  Container,
  Copy,
  Layers,
  Plus,
  Printer,
  RotateCcw,
  RotateCw,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ROUTE_TO_PATH, type RouteId } from '../../data/assets';
import {
  CbmContainer3D,
  CONTAINER_SPECS,
  type CargoPackInput,
  type ContainerTypeId,
} from '../tools/CbmContainer3D';
import { BigMarqueeBanner, Cta2Banner } from './SharedPageSections';

interface ToolsCbmCalculatorPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
}

type DimUnit = 'cm' | 'mm' | 'm' | 'in';
type WeightUnit = 'kg' | 'lb';

interface CargoRow {
  id: string;
  label: string;
  unit: DimUnit;
  length: number;
  width: number;
  height: number;
  qty: number;
  weightUnit: WeightUnit;
  unitWeight: number;
  stackable: boolean;
  allowRotate: boolean;
}

const ROW_PALETTE = ['#D4FF3F', '#38BDF8', '#F5A524', '#34D399', '#A78BFA', '#FB7185'];

function buildInitialRows(tr: (es: string, en: string) => string): CargoRow[] {
  return [
    {
      id: 'row-1',
      label: tr('Tarima GMA Estándar (120×100)', 'Standard GMA Pallet (120×100)'),
      unit: 'cm',
      length: 120,
      width: 100,
      height: 135,
      qty: 8,
      weightUnit: 'kg',
      unitWeight: 420,
      stackable: true,
      allowRotate: true,
    },
    {
      id: 'row-2',
      label: tr('Caja Cartón Corrugado', 'Corrugated Master Carton'),
      unit: 'cm',
      length: 60,
      width: 40,
      height: 50,
      qty: 32,
      weightUnit: 'kg',
      unitWeight: 20,
      stackable: true,
      allowRotate: true,
    },
  ];
}

function toMeters(val: number, unit: DimUnit): number {
  if (!Number.isFinite(val) || val <= 0) return 0;
  switch (unit) {
    case 'mm':
      return val / 1000;
    case 'cm':
      return val / 100;
    case 'in':
      return val * 0.0254;
    case 'm':
    default:
      return val;
  }
}

function toKg(val: number, unit: WeightUnit): number {
  if (!Number.isFinite(val) || val <= 0) return 0;
  return unit === 'lb' ? val * 0.453592 : val;
}

export function ToolsCbmCalculatorPage({ onNavigate, onOpenBooking }: ToolsCbmCalculatorPageProps) {
  const { lang, tr } = useLanguage();
  const locale = lang === 'en' ? 'en-US' : 'es-MX';

  const [rows, setRows] = useState<CargoRow[]>(() => buildInitialRows(tr));
  const [selectedContainer, setSelectedContainer] = useState<ContainerTypeId>('20dry');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const metrics = useMemo(() => {
    let totalCbm = 0;
    let totalKg = 0;
    let totalPieces = 0;
    let floorAreaSqm = 0;

    rows.forEach((r) => {
      const q = Math.max(0, Number(r.qty) || 0);
      const l = toMeters(r.length, r.unit);
      const w = toMeters(r.width, r.unit);
      const h = toMeters(r.height, r.unit);
      const cbmOne = l * w * h;
      const kgOne = toKg(r.unitWeight, r.weightUnit);
      totalCbm += cbmOne * q;
      totalKg += kgOne * q;
      totalPieces += q;
      floorAreaSqm += l * w * q;
    });

    const totalCft = totalCbm * 35.3147;
    const airVolKg = totalCbm * 166.6667;
    const airChargeableKg = Math.max(totalKg, airVolKg);
    const courierVolKg = totalCbm * 200; // Divisor ÷ 5,000 cm³/kg
    const lclFreightTons = Math.max(totalCbm, totalKg / 1000);

    let verdict = tr('Consolidado LCL recomendado', 'LCL Consolidation recommended');
    let verdictDetail = tr(
      'Por debajo de 15 CBM suele resultar más eficiente operar en servicio consolidado LCL (W/M).',
      'Under 15 CBM, consolidated LCL ocean freight (W/M) is typically more cost-effective than a full container.'
    );
    let suggestedContainer: ContainerTypeId = '20dry';

    if (totalCbm > 76) {
      verdict = tr(
        `Requiere ${Math.ceil(totalCbm / 68)}× contenedores 40' HC`,
        `Requires ${Math.ceil(totalCbm / 68)}× 40' HC containers`
      );
      verdictDetail = tr(
        'El volumen supera la capacidad útil de un solo 45’ HC; divide la carga en múltiples equipos.',
        'Total volume exceeds a single 45’ HC usable capacity; split cargo across multiple containers.'
      );
      suggestedContainer = '40hc';
    } else if (totalCbm > 68) {
      verdict = tr("Óptimo para 1× 45' High Cube (45HC)", "Optimal for 1× 45' High Cube (45HC)");
      verdictDetail = tr(
        'Aprovecha 13.56 m de largo interno y 76 m³ útiles antes de contratar un segundo contenedor.',
        'Uses 13.56 m internal length and 76 m³ usable capacity before booking a second container.'
      );
      suggestedContainer = '45hc';
    } else if (totalCbm > 58) {
      verdict = tr("Óptimo para 1× 40' High Cube (40HC)", "Optimal for 1× 40' High Cube (40HC)");
      verdictDetail = tr(
        'La altura útil de 2.69 m permite estibar tarimas altas sin pasar a 45’ HC.',
        '2.69 m internal height accommodates tall pallets without stepping up to a 45’ HC.'
      );
      suggestedContainer = '40hc';
    } else if (totalCbm > 28) {
      verdict = tr("Óptimo para 1× 40' Dry Standard", "Optimal for 1× 40' Dry Standard");
      verdictDetail = tr(
        'Excede la capacidad útil de un 20’ Dry; consolida en equipo de 40 pies estándar.',
        'Exceeds a 20’ Dry usable volume; step up to a 40-foot Standard container.'
      );
      suggestedContainer = '40dry';
    } else if (totalCbm >= 15) {
      verdict = tr("Óptimo para 1× 20' Dry Standard", "Optimal for 1× 20' Dry Standard");
      verdictDetail = tr(
        'Desde 15 CBM normalmente conviene contratar contenedor exclusivo FCL de 20 pies.',
        'Above 15 CBM, booking an exclusive 20’ Dry FCL container typically beats LCL rates.'
      );
      suggestedContainer = '20dry';
    }

    return {
      totalCbm,
      totalCft,
      totalKg,
      totalPieces,
      floorAreaSqm,
      airVolKg,
      airChargeableKg,
      courierVolKg,
      lclFreightTons,
      verdict,
      verdictDetail,
      suggestedContainer,
    };
  }, [rows, tr]);

  const packInputs: CargoPackInput[] = useMemo(
    () =>
      rows.map((r, idx) => ({
        id: r.id,
        label: r.label,
        lengthM: toMeters(r.length, r.unit),
        widthM: toMeters(r.width, r.unit),
        heightM: toMeters(r.height, r.unit),
        qty: Math.max(0, Math.floor(r.qty || 0)),
        color: ROW_PALETTE[idx % ROW_PALETTE.length],
        stackable: r.stackable,
        allowRotate: r.allowRotate,
      })),
    [rows]
  );

  const updateRow = <K extends keyof CargoRow>(id: string, field: K, value: CargoRow[K]) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const addTemplateRow = (template: 'custom' | 'gma' | 'euro' | 'box60' | 'drum') => {
    const id = `row-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    if (template === 'gma') {
      setRows((prev) => [
        ...prev,
        {
          id,
          label: tr('Tarima GMA (120×100 cm)', 'GMA Pallet (120×100 cm)'),
          unit: 'cm',
          length: 120,
          width: 100,
          height: 150,
          qty: 4,
          weightUnit: 'kg',
          unitWeight: 480,
          stackable: false,
          allowRotate: true,
        },
      ]);
      return;
    }
    if (template === 'euro') {
      setRows((prev) => [
        ...prev,
        {
          id,
          label: 'Euro Pallet EPAL (120×80 cm)',
          unit: 'cm',
          length: 120,
          width: 80,
          height: 145,
          qty: 5,
          weightUnit: 'kg',
          unitWeight: 390,
          stackable: false,
          allowRotate: true,
        },
      ]);
      return;
    }
    if (template === 'box60') {
      setRows((prev) => [
        ...prev,
        {
          id,
          label: tr('Caja Master (60×40×40 cm)', 'Master Carton (60×40×40 cm)'),
          unit: 'cm',
          length: 60,
          width: 40,
          height: 40,
          qty: 24,
          weightUnit: 'kg',
          unitWeight: 18,
          stackable: true,
          allowRotate: true,
        },
      ]);
      return;
    }
    if (template === 'drum') {
      setRows((prev) => [
        ...prev,
        {
          id,
          label: tr('Tambor Industrial 200L', '200L Industrial Drum'),
          unit: 'cm',
          length: 58,
          width: 58,
          height: 90,
          qty: 8,
          weightUnit: 'kg',
          unitWeight: 215,
          stackable: true,
          allowRotate: false,
        },
      ]);
      return;
    }
    setRows((prev) => [
      ...prev,
      {
        id,
        label: tr(`Partida ${prev.length + 1}`, `Line Item ${prev.length + 1}`),
        unit: 'cm',
        length: 100,
        width: 80,
        height: 100,
        qty: 6,
        weightUnit: 'kg',
        unitWeight: 140,
        stackable: true,
        allowRotate: true,
      },
    ]);
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const loadPreset = (type: 'lcl' | 'fcl20' | 'fcl40hc') => {
    if (type === 'lcl') {
      setSelectedContainer('20dry');
      setRows([
        {
          id: 'p1',
          label: tr('Tarimas LCL Consolidadas', 'Consolidated LCL Pallets'),
          unit: 'cm',
          length: 120,
          width: 100,
          height: 130,
          qty: 4,
          weightUnit: 'kg',
          unitWeight: 360,
          stackable: false,
          allowRotate: true,
        },
        {
          id: 'p2',
          label: tr('Cajas Cartón Complemento', 'Filler Cartons'),
          unit: 'cm',
          length: 50,
          width: 40,
          height: 45,
          qty: 16,
          weightUnit: 'kg',
          unitWeight: 15,
          stackable: true,
          allowRotate: true,
        },
      ]);
    } else if (type === 'fcl20') {
      setSelectedContainer('20dry');
      setRows([
        {
          id: 'p1',
          label: tr('Tarimas Exportación 20’', '20’ Export Pallets'),
          unit: 'cm',
          length: 120,
          width: 100,
          height: 175,
          qty: 8,
          weightUnit: 'kg',
          unitWeight: 1100,
          stackable: false,
          allowRotate: true,
        },
        {
          id: 'p2',
          label: tr('Cajas Cartón Relleno', 'Side-Fill Cartons'),
          unit: 'cm',
          length: 60,
          width: 40,
          height: 45,
          qty: 24,
          weightUnit: 'kg',
          unitWeight: 22,
          stackable: true,
          allowRotate: true,
        },
      ]);
    } else {
      setSelectedContainer('40hc');
      setRows([
        {
          id: 'p1',
          label: tr('Tarimas Base Nivel 1', 'Tier-1 Base Pallets'),
          unit: 'cm',
          length: 120,
          width: 100,
          height: 145,
          qty: 20,
          weightUnit: 'kg',
          unitWeight: 720,
          stackable: true,
          allowRotate: true,
        },
        {
          id: 'p2',
          label: tr('Tarimas Apiladas Nivel 2', 'Tier-2 Top Pallets'),
          unit: 'cm',
          length: 120,
          width: 100,
          height: 105,
          qty: 20,
          weightUnit: 'kg',
          unitWeight: 340,
          stackable: false,
          allowRotate: true,
        },
      ]);
    }
  };

  const handleCopySummary = async () => {
    const lines = [
      tr('WISESHIPS — RESUMEN DE CUBICACIÓN CBM 3D', 'WISESHIPS — 3D CBM LOAD PLAN SUMMARY'),
      `${tr('Equipo visualizado', 'Container viewed')}: ${CONTAINER_SPECS[selectedContainer].name}`,
      `${tr('Volumen total', 'Total volume')}: ${metrics.totalCbm.toFixed(2)} m³ (${metrics.totalCft.toFixed(1)} ft³)`,
      `${tr('Peso bruto total', 'Total gross weight')}: ${Math.round(metrics.totalKg).toLocaleString(locale)} kg (${(metrics.totalKg / 1000).toFixed(2)} t)`,
      `${tr('Tonelada flete LCL (W/M)', 'LCL Freight Ton (W/M)')}: ${metrics.lclFreightTons.toFixed(2)} W/M`,
      `${tr('Peso cobrable aéreo (1:6)', 'Air chargeable weight (1:6)')}: ${Math.round(metrics.airChargeableKg).toLocaleString(locale)} kg`,
      `${tr('Recomendación', 'Recommendation')}: ${metrics.verdict}`,
      tr('--- Partidas ---', '--- Cargo Items ---'),
      ...rows.map((r, i) => {
        const cbm =
          toMeters(r.length, r.unit) *
          toMeters(r.width, r.unit) *
          toMeters(r.height, r.unit) *
          Math.max(0, r.qty || 0);
        const kg = toKg(r.unitWeight, r.weightUnit) * Math.max(0, r.qty || 0);
        const stackLabel = r.stackable
          ? tr('Apilable', 'Stackable')
          : tr('No apilable', 'Non-stackable');
        return `${i + 1}. ${r.label} · ${r.qty} ${tr('pzs', 'pcs')} (${r.length}×${r.width}×${r.height} ${r.unit}) = ${cbm.toFixed(2)} m³ · ${Math.round(kg)} kg · ${stackLabel}`;
      }),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  };

  const activeSpec = CONTAINER_SPECS[selectedContainer];

  return (
    <>
      {/* ===== 1. ENCABEZADO DE INGENIERÍA DE CUBICACIÓN ===== */}
      <section className="border-b border-[#E2E2DA] bg-white pt-28 pb-10 lg:pt-34 lg:pb-12">
        <div className="wrap min-w-0">
          <nav aria-label={tr('Ruta de navegación', 'Breadcrumb')} className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#55554F]">
              <li>
                <a
                  href={ROUTE_TO_PATH['home-1']}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home-1');
                  }}
                  className="hover:text-[#111111]"
                >
                  {tr('Inicio', 'Home')}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a
                  href={ROUTE_TO_PATH.tools}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tools');
                  }}
                  className="hover:text-[#111111]"
                >
                  Tools
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#111111]">
                {tr('Calculadora CBM 3D', '3D CBM Calculator')}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="min-w-0 max-w-[700px]">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#6A8F00]">
                {tr('WiseShips Load Planner · Ingeniería ISO 6346', 'WiseShips Load Planner · ISO 6346 Engineering')}
              </p>
              <h1
                className="font-bold tracking-tight text-[#111111] mb-3"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.12, textWrap: 'balance' }}
              >
                {tr(
                  'Calculadora CBM 3D y Simulador de Estiba en Contenedor',
                  '3D CBM Calculator & Container Load Planner'
                )}
              </h1>
              <p className="text-sm md:text-base text-[#55554F] leading-relaxed m-0">
                {tr('Calcula volumen en m³ y ft³, peso cobrable marítimo', 'Compute cargo volume in m³ & ft³, ocean')}{' '}
                <strong className="text-[#111111]">W/M</strong>{' '}
                {tr('y aéreo', 'and IATA air')}{' '}
                <strong className="text-[#111111]">1:6</strong>{' '}
                {tr(
                  'mientras visualizas la estiba física real dentro de contenedores',
                  'chargeable weight while previewing live physical 3D stowage inside'
                )}{' '}
                <strong className="text-[#111111]">20&apos; DC, 40&apos; DC, 40&apos; HC &amp; 45&apos; HC</strong>{' '}
                {tr(
                  'respetando tarimas no apilables y giros de 90°.',
                  'containers—enforcing non-stackable pallets and 90° rotation.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DCDCD4] bg-[#FAF9F6] px-4 py-3 text-xs font-bold text-[#111111] hover:border-[#111111] transition cursor-pointer whitespace-nowrap"
              >
                {copiedSummary ? <Check size={15} className="text-[#12A150]" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copiedSummary ? tr('Resumen copiado', 'Summary copied') : tr('Copiar Resumen', 'Copy Summary')}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DCDCD4] bg-white px-4 py-3 text-xs font-bold text-[#111111] hover:border-[#111111] transition cursor-pointer whitespace-nowrap"
              >
                <Printer size={15} aria-hidden="true" />
                {tr('Imprimir Plan', 'Print Plan')}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('signup')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FF3F] px-5 py-3 text-xs font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0 whitespace-nowrap"
              >
                {tr('Cotizar en WiseShips', 'Quote in WiseShips')}
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. BARRA DE TELEMETRÍA EN TIEMPO REAL + ESTACIÓN 3D ===== */}
      <section className="bg-[#FAF9F6] py-10 lg:py-12 overflow-x-clip" id="cbm-workspace">
        <div className="wrap min-w-0">
          <div className="mb-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5 min-w-0">
            <div className="rounded-2xl border border-[#111111] bg-[#111111] p-4 text-white">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-white/65">
                {tr('Volumen Total (CBM)', 'Total Volume (CBM)')}
              </span>
              <strong className="block text-2xl md:text-3xl font-extrabold text-[#D4FF3F] tabular-nums mt-1">
                {metrics.totalCbm.toFixed(2)} m³
              </strong>
              <span className="block text-xs text-white/70 tabular-nums mt-0.5">
                {metrics.totalCft.toFixed(1)} ft³ · {metrics.totalPieces} {tr('bultos', 'pkgs')}
              </span>
            </div>

            <div className="rounded-2xl border border-[#DCDCD4] bg-white p-4">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#55554F]">
                {tr('Peso Bruto y Superficie', 'Gross Weight & Floor')}
              </span>
              <strong className="block text-2xl md:text-3xl font-extrabold text-[#111111] tabular-nums mt-1">
                {Math.round(metrics.totalKg).toLocaleString(locale)} kg
              </strong>
              <span className="block text-xs text-[#55554F] tabular-nums mt-0.5">
                {(metrics.totalKg / 1000).toFixed(2)} t · {tr('piso', 'deck')} {metrics.floorAreaSqm.toFixed(1)} m²
              </span>
            </div>

            <div className="rounded-2xl border border-[#DCDCD4] bg-white p-4">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#55554F]">
                {tr('Tonelada Flete W/M y Aéreo', 'Ocean W/M & Air Chargeable')}
              </span>
              <strong className="block text-2xl md:text-3xl font-extrabold text-[#111111] tabular-nums mt-1">
                {metrics.lclFreightTons.toFixed(2)} W/M
              </strong>
              <span className="block text-xs text-[#55554F] tabular-nums mt-0.5">
                {tr('Aéreo IATA:', 'IATA Air:')} {Math.round(metrics.airChargeableKg).toLocaleString(locale)} kg ·{' '}
                {tr('Paq.', 'Parcel')} {Math.round(metrics.courierVolKg).toLocaleString(locale)} kg
              </span>
            </div>

            <div className="rounded-2xl border border-[#111111] bg-[#D4FF3F] p-4 text-[#111111]">
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#111111]/75">
                {tr('Recomendación ISO', 'ISO Recommendation')}
              </span>
              <strong className="block text-base md:text-lg font-extrabold leading-snug mt-1">
                {metrics.verdict}
              </strong>
              <button
                type="button"
                onClick={() => setSelectedContainer(metrics.suggestedContainer)}
                className="mt-1.5 inline-flex items-center gap-1 border-0 bg-transparent p-0 text-xs font-extrabold underline cursor-pointer text-[#111111]"
              >
                {tr('Enfocar', 'Focus')} {CONTAINER_SPECS[metrics.suggestedContainer].shortName}{' '}
                {tr('en 3D →', 'in 3D →')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.95fr] gap-6 items-start min-w-0">
            <div className="min-w-0 xl:sticky xl:top-24 space-y-5">
              <CbmContainer3D
                containerType={selectedContainer}
                onSelectContainer={setSelectedContainer}
                cargoItems={packInputs}
                totalCbm={metrics.totalCbm}
                totalKg={metrics.totalKg}
              />

              <div className="rounded-2xl border border-[#DCDCD4] bg-white p-5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#ECECE6]">
                  <div>
                    <h2 className="text-sm font-extrabold text-[#111111] m-0">
                      {tr('Comparativa de Ajuste por Contenedor ISO 6346', 'ISO 6346 Container Fit Comparison')}
                    </h2>
                    <p className="m-0 text-xs text-[#55554F]">
                      {tr(
                        'Haz clic en cualquier equipo para cambiar inmediatamente el simulador 3D.',
                        'Click any container row to immediately switch the 3D load planner.'
                      )}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#6A8F00]">
                    {tr('Activo:', 'Active:')} {activeSpec.shortName}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#ECECE6] text-[#55554F]">
                        <th className="py-2 pr-3 font-bold">{tr('Equipo', 'Container')}</th>
                        <th className="py-2 px-2 font-bold">{tr('Internas', 'Internal')}</th>
                        <th className="py-2 px-2 font-bold text-right">{tr('Útil m³', 'Usable m³')}</th>
                        <th className="py-2 px-2 font-bold text-right">{tr('Uso %', 'Fill %')}</th>
                        <th className="py-2 pl-2 font-bold text-right">{tr('Estado', 'Status')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECECE6] tabular-nums">
                      {(Object.keys(CONTAINER_SPECS) as ContainerTypeId[]).map((id) => {
                        const c = CONTAINER_SPECS[id];
                        const isActive = selectedContainer === id;
                        const pct = Math.min(100, Math.round((metrics.totalCbm / c.usableCbm) * 100));
                        const fitsDims = packInputs.every(
                          (p) =>
                            p.qty === 0 ||
                            (p.heightM <= c.heightM - 0.025 &&
                              ((p.lengthM <= c.lengthM && p.widthM <= c.widthM) ||
                                (p.allowRotate !== false && p.widthM <= c.lengthM && p.lengthM <= c.widthM)))
                        );

                        return (
                          <tr
                            key={id}
                            onClick={() => setSelectedContainer(id)}
                            className={`cursor-pointer transition ${
                              isActive ? 'bg-[#111111] text-white' : 'hover:bg-[#FAF9F6] text-[#111111]'
                            }`}
                          >
                            <td className="py-2.5 pr-3 pl-2 font-extrabold whitespace-nowrap rounded-l-lg">
                              {c.name}
                            </td>
                            <td
                              className={`py-2.5 px-2 font-mono whitespace-nowrap ${
                                isActive ? 'text-white/80' : 'text-[#55554F]'
                              }`}
                            >
                              {c.lengthM.toFixed(2)}×{c.widthM.toFixed(2)}×{c.heightM.toFixed(2)}m
                            </td>
                            <td className="py-2.5 px-2 text-right font-semibold">{c.usableCbm} m³</td>
                            <td className="py-2.5 px-2 text-right font-extrabold">{pct}%</td>
                            <td className="py-2.5 pl-2 pr-2 text-right font-bold whitespace-nowrap rounded-r-lg">
                              {!fitsDims ? (
                                <span className={isActive ? 'text-[#FF9E9E]' : 'text-[#D92D20]'}>
                                  {tr('Excede medida', 'Exceeds dims')}
                                </span>
                              ) : metrics.totalKg > c.maxKg ? (
                                <span className={isActive ? 'text-[#FF9E9E]' : 'text-[#D92D20]'}>
                                  {tr('Excede peso', 'Overweight')}
                                </span>
                              ) : metrics.totalCbm > c.usableCbm ? (
                                <span className={isActive ? 'text-[#FDE68A]' : 'text-[#B45309]'}>
                                  {tr('Excede volumen', 'Over volume')}
                                </span>
                              ) : (
                                <span className={isActive ? 'text-[#D4FF3F]' : 'text-[#12A150]'}>
                                  {tr('Disponible', 'Fits clean')}
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-[#DCDCD4] bg-white p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#ECECE6]">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                    <Calculator size={14} aria-hidden="true" />
                    {tr('Manifiesto de Partidas y Tarimas', 'Cargo & Pallet Manifest')}
                  </span>
                  <p className="m-0 mt-1 text-xs text-[#55554F]">
                    {tr(
                      'Ajusta medidas, peso, apilabilidad o rotación para recalcular y reacomodar en 3D al instante.',
                      'Adjust dimensions, weights, stackability, or rotation to recalculate and re-pack in 3D live.'
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => loadPreset('lcl')}
                    className="rounded-lg border border-[#DCDCD4] bg-[#FAF9F6] px-2.5 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    {tr('Escenario LCL', 'LCL Preset')}
                  </button>
                  <button
                    type="button"
                    onClick={() => loadPreset('fcl20')}
                    className="rounded-lg border border-[#DCDCD4] bg-[#FAF9F6] px-2.5 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    {tr("Carga 20'", "20' Load")}
                  </button>
                  <button
                    type="button"
                    onClick={() => loadPreset('fcl40hc')}
                    className="rounded-lg border border-[#DCDCD4] bg-[#FAF9F6] px-2.5 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    {tr('Estiba 40HC', '40HC Stow')}
                  </button>
                </div>
              </div>

              <div className="mb-4 rounded-xl border border-[#ECECE6] bg-[#FAF9F6] p-3">
                <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#55554F] mb-2">
                  {tr('Agregar rápido por estándar logístico', 'Quick-add industry packaging standards')}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => addTemplateRow('gma')}
                    className="rounded-lg border border-[#DCDCD4] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    {tr('+ Tarima GMA (120×100)', '+ GMA Pallet (120×100)')}
                  </button>
                  <button
                    type="button"
                    onClick={() => addTemplateRow('euro')}
                    className="rounded-lg border border-[#DCDCD4] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    + Euro Pallet (120×80)
                  </button>
                  <button
                    type="button"
                    onClick={() => addTemplateRow('box60')}
                    className="rounded-lg border border-[#DCDCD4] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    {tr('+ Caja Master (60×40×40)', '+ Master Carton (60×40×40)')}
                  </button>
                  <button
                    type="button"
                    onClick={() => addTemplateRow('drum')}
                    className="rounded-lg border border-[#DCDCD4] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    {tr('+ Tambor 200L', '+ 200L Drum')}
                  </button>
                </div>
              </div>

              <div className="grid gap-3.5">
                {rows.map((row, idx) => {
                  const rowColor = ROW_PALETTE[idx % ROW_PALETTE.length];
                  const rowCbm =
                    toMeters(row.length, row.unit) *
                    toMeters(row.width, row.unit) *
                    toMeters(row.height, row.unit) *
                    Math.max(0, row.qty || 0);
                  const rowKg = toKg(row.unitWeight, row.weightUnit) * Math.max(0, row.qty || 0);

                  return (
                    <div
                      key={row.id}
                      className="rounded-xl border border-[#E2E2DA] bg-[#FAF9F6] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
                          <span
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#111111]/20 text-[11px] font-extrabold text-[#111111]"
                            style={{ backgroundColor: rowColor }}
                          >
                            {idx + 1}
                          </span>
                          <input
                            type="text"
                            value={row.label}
                            onChange={(e) => updateRow(row.id, 'label', e.target.value)}
                            aria-label={`${tr('Nombre de partida', 'Line item label')} ${idx + 1}`}
                            className="w-full rounded-lg border border-[#DCDCD4] bg-white px-2.5 py-1.5 text-xs font-bold text-[#111111] focus:border-[#111111] focus:outline-none"
                          />
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-extrabold text-[#111111] tabular-nums">
                            {rowCbm.toFixed(2)} m³ · {Math.round(rowKg).toLocaleString(locale)} kg
                          </span>
                          {rows.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeRow(row.id)}
                              aria-label={`${tr('Eliminar partida', 'Remove item')} ${idx + 1}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DCDCD4] bg-white text-[#55554F] hover:text-[#D92D20] hover:border-[#D92D20] cursor-pointer"
                            >
                              <Trash2 size={13} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#55554F] mb-1">
                            {tr('Unidad', 'Unit')}
                          </label>
                          <select
                            value={row.unit}
                            onChange={(e) => updateRow(row.id, 'unit', e.target.value as DimUnit)}
                            className="w-full rounded-lg border border-[#DCDCD4] bg-white px-2 py-2 text-xs font-bold text-[#111111]"
                          >
                            <option value="cm">cm</option>
                            <option value="m">m</option>
                            <option value="mm">mm</option>
                            <option value="in">in</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#55554F] mb-1">
                            {tr('Largo', 'Length')}
                          </label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={row.length}
                            onChange={(e) => updateRow(row.id, 'length', Number(e.target.value))}
                            className="w-full rounded-lg border border-[#DCDCD4] bg-white px-2 py-2 text-xs font-bold text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#55554F] mb-1">
                            {tr('Ancho', 'Width')}
                          </label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={row.width}
                            onChange={(e) => updateRow(row.id, 'width', Number(e.target.value))}
                            className="w-full rounded-lg border border-[#DCDCD4] bg-white px-2 py-2 text-xs font-bold text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#55554F] mb-1">
                            {tr('Alto', 'Height')}
                          </label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={row.height}
                            onChange={(e) => updateRow(row.id, 'height', Number(e.target.value))}
                            className="w-full rounded-lg border border-[#DCDCD4] bg-white px-2 py-2 text-xs font-bold text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#55554F] mb-1">
                            {tr('Cantidad', 'Qty')}
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={row.qty}
                            onChange={(e) => updateRow(row.id, 'qty', Number(e.target.value))}
                            className="w-full rounded-lg border border-[#DCDCD4] bg-white px-2 py-2 text-xs font-bold text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#55554F] mb-1">
                            {tr('Peso', 'Weight')} ({row.weightUnit})
                          </label>
                          <div className="flex">
                            <input
                              type="number"
                              min={0}
                              step="any"
                              value={row.unitWeight}
                              onChange={(e) => updateRow(row.id, 'unitWeight', Number(e.target.value))}
                              className="w-full min-w-0 rounded-l-lg border border-r-0 border-[#DCDCD4] bg-white px-2 py-2 text-xs font-bold text-[#111111] tabular-nums"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateRow(row.id, 'weightUnit', row.weightUnit === 'kg' ? 'lb' : 'kg')
                              }
                              className="rounded-r-lg border border-[#DCDCD4] bg-white px-2 text-[10px] font-extrabold uppercase text-[#111111] hover:bg-[#111111] hover:text-[#D4FF3F] cursor-pointer"
                            >
                              {row.weightUnit}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-[#E6E6DE] flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateRow(row.id, 'stackable', !row.stackable)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold cursor-pointer transition ${
                            row.stackable
                              ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                              : 'border-[#FCA5A5] bg-white text-[#991B1B]'
                          }`}
                        >
                          <Layers size={12} aria-hidden="true" />
                          {row.stackable
                            ? tr('Apilable en 3D', 'Stackable in 3D')
                            : tr('No apilable (techo libre)', 'Non-stackable (top clear)')}
                        </button>

                        <button
                          type="button"
                          onClick={() => updateRow(row.id, 'allowRotate', !row.allowRotate)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold cursor-pointer transition ${
                            row.allowRotate
                              ? 'border-[#DCDCD4] bg-white text-[#111111]'
                              : 'border-[#111111] bg-[#EAEAE2] text-[#111111]'
                          }`}
                        >
                          <RotateCw size={12} aria-hidden="true" />
                          {row.allowRotate
                            ? tr('Giro 90° permitido', '90° Rotation allowed')
                            : tr('Orientación fija', 'Fixed orientation')}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#ECECE6]">
                <button
                  type="button"
                  onClick={() => addTemplateRow('custom')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2.5 text-xs font-extrabold text-[#D4FF3F] hover:brightness-110 transition cursor-pointer border-0"
                >
                  <Plus size={15} aria-hidden="true" />
                  {tr('Agregar Partida Personalizada', 'Add Custom Line Item')}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRows(buildInitialRows(tr));
                    setSelectedContainer('20dry');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDCD4] bg-white px-3.5 py-2 text-xs font-bold text-[#55554F] hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  {tr('Reiniciar Valores', 'Reset Values')}
                </button>
              </div>

              <div className="mt-5 rounded-2xl bg-[#111111] p-5 text-white">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#D4FF3F]">
                      {tr('Diagnóstico de Cubicación', 'Load Fit Verdict')}
                    </span>
                    <strong className="flex items-center gap-1.5 text-base font-extrabold text-white mt-0.5">
                      <CheckCircle2 size={16} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                      {metrics.verdict}
                    </strong>
                  </div>
                  <Container size={20} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                </div>
                <p className="m-0 text-xs text-white/80 leading-relaxed mb-4">{metrics.verdictDetail}</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('signup')}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FF3F] px-4 py-2.5 text-xs font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0 whitespace-nowrap"
                  >
                    {tr('Cotizar en WiseShips', 'Quote in WiseShips')}
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(
                        `${tr('Simulación CBM 3D', '3D CBM Load Simulation')} (${metrics.totalCbm.toFixed(2)} m³ · ${activeSpec.shortName})`
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-transparent px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
                  >
                    {tr('Revisar Operación (45 min)', 'Review With Ops (45 min)')}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. REFERENCIA TÉCNICA DE FÓRMULAS Y ESTÁNDARES LOGÍSTICOS ===== */}
      <section className="bg-white border-t border-[#E2E2DA] py-12 lg:py-14">
        <div className="wrap min-w-0">
          <div className="mb-7 max-w-[660px]">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6A8F00] mb-2">
              {tr('Fórmulas Estándar de la Industria', 'Industry Freight Formulas')}
            </p>
            <h2 className="text-2xl font-bold text-[#111111] m-0">
              {tr('Criterios matemáticos aplicados en cada cotización', 'Chargeable calculation standards behind every quote')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
            <div className="rounded-2xl border border-[#DCDCD4] bg-[#FAF9F6] p-5">
              <div className="flex items-center justify-between mb-2">
                <strong className="text-sm font-extrabold text-[#111111]">
                  {tr('Marítimo LCL (W/M)', 'Ocean LCL (W/M)')}
                </strong>
                <Box size={16} className="text-[#6A8F00]" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-bold text-[#111111] mb-2">
                {tr('máx(m³, Peso kg ÷ 1,000)', 'max(m³, Weight kg ÷ 1,000)')}
              </p>
              <p className="m-0 text-xs text-[#55554F] leading-relaxed">
                {tr(
                  'Las navieras y consolidadores cobran por tonelada flete (Freight Ton), tomando el valor mayor entre 1 CBM y 1,000 kg.',
                  'Ocean carriers and consolidators bill per Freight Ton (W/M), taking the greater of 1 CBM or 1,000 kg.'
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCDCD4] bg-[#FAF9F6] p-5">
              <div className="flex items-center justify-between mb-2">
                <strong className="text-sm font-extrabold text-[#111111]">
                  {tr('Carga Aérea IATA (1:6)', 'IATA Air Freight (1:6)')}
                </strong>
                <Layers size={16} className="text-[#6A8F00]" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-bold text-[#111111] mb-2">
                {tr('(L × A × H cm) ÷ 6,000', '(L × W × H cm) ÷ 6,000')}
              </p>
              <p className="m-0 text-xs text-[#55554F] leading-relaxed">
                {tr(
                  'Equivalente a 166.67 kg por metro cúbico. El peso cobrable aéreo compara el peso báscula contra este volumétrico.',
                  'Equals 166.67 kg per cubic meter. Airlines compare gross scale weight against this volumetric weight.'
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCDCD4] bg-[#FAF9F6] p-5">
              <div className="flex items-center justify-between mb-2">
                <strong className="text-sm font-extrabold text-[#111111]">
                  {tr('Paquetería Express (1:5)', 'Express Parcel (1:5)')}
                </strong>
                <Calculator size={16} className="text-[#6A8F00]" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-bold text-[#111111] mb-2">
                {tr('(L × A × H cm) ÷ 5,000', '(L × W × H cm) ÷ 5,000')}
              </p>
              <p className="m-0 text-xs text-[#55554F] leading-relaxed">
                {tr(
                  'Estándar utilizado por FedEx, Estafeta y DHL (200 kg/m³) para determinar tarifa sin ajustes por cubicación.',
                  'Standard divisor used by FedEx, Estafeta, and DHL (200 kg/m³) to avoid dimensional surcharge disputes.'
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCDCD4] bg-[#FAF9F6] p-5">
              <div className="flex items-center justify-between mb-2">
                <strong className="text-sm font-extrabold text-[#111111]">
                  {tr('Altura Libre de Puerta', 'Door Clearance Height')}
                </strong>
                <Container size={16} className="text-[#6A8F00]" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-bold text-[#111111] mb-2">2.28 m Dry · 2.58 m HC</p>
              <p className="m-0 text-xs text-[#55554F] leading-relaxed">
                {tr(
                  'Considera que la puerta del contenedor es ~11 cm más baja que el techo interior al cargar tarimas altas con montacargas.',
                  'Remember container door headers sit ~11 cm lower than interior roof clearance when loading tall pallets by forklift.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word={tr('COTIZAR', 'QUOTES')}
        kicker={tr(
          'Olvida calcular CBM y tarifas en hojas de cálculo rotas',
          'Stop calculating CBM and carrier margins in broken spreadsheets'
        )}
        heading={tr(
          'Cotiza FCL, LCL, Aéreo y Pallets con márgenes protegidos en segundos',
          'Quote FCL, LCL, Air & Pallets with protected margins in seconds'
        )}
        description={tr(
          'Dentro de WiseShips cada cubicación se convierte directamente en una propuesta con enlace público para tu cliente y orden de embarque en 1 clic.',
          'Inside WiseShips, every load calculation converts directly into a shareable client quote link and a 1-click active shipment file.'
        )}
        primaryLabel={tr('Activar Plataforma Hoy', 'Activate Platform Today')}
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel={tr('Agendar Llamada', 'Book a Call')}
        onSecondaryClick={() =>
          onOpenBooking(tr('Demo del Cotizador Multimodal WiseShips', 'WiseShips Multimodal Quoting Demo'))
        }
        perks={[
          tr('Tarifarios Multi-Carrier', 'Multi-Carrier Rate Engine'),
          tr('Tracking ISO 6346', 'ISO 6346 Live Tracking'),
          tr('Actualizaciones cada semana', 'Weekly feature releases'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Ingeniería WiseShips · Cotizador', 'WiseShips Engineering · Quoter'),
          status: tr('Lun–Vie · 9:00 AM – 3:00 PM CDMX', 'Mon–Fri · 9:00 AM – 3:00 PM CDMX'),
          msg1: tr(
            '¿Cuánto tarda tu mesa comercial en calcular LCL vs FCL y enviar cotización formal?',
            'How long does your sales desk take to compare LCL vs FCL and send a formal quote?'
          ),
          msgMe: tr(
            'Entre hojas sueltas y búsqueda de tarifas perdemos demasiado tiempo.',
            'Jumping across Excel rate sheets wastes hours on every RFQ.'
          ),
          msg2: tr(
            'Con WiseShips comparas carriers, calculas CBM y envías el enlace vivo desde el mismo panel.',
            'With WiseShips you compare carriers, check CBM, and send the live quote link from one screen.'
          ),
        }}
        badgeText={tr('PROBAR WISESHIPS • COTIZADOR • ', 'TRY WISESHIPS • QUOTING • ')}
      />

      <BigMarqueeBanner
        onClick={() =>
          onOpenBooking(tr('Agendar llamada operativa de 45 minutos', 'Schedule a 45-minute operations call'))
        }
      />
    </>
  );
}
