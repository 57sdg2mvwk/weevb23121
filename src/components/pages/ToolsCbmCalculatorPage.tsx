import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Calculator,
  CheckCircle2,
  Container,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { type RouteId } from '../../data/assets';
import {
  CbmContainer3D,
  CONTAINER_SPECS,
  type CargoPackInput,
  type ContainerTypeId,
} from '../tools/CbmContainer3D';
import { BigMarqueeBanner, Cta2Banner, PageBanner } from './SharedPageSections';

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
}

const ROW_PALETTE = ['#D4FF3F', '#38BDF8', '#F5A524', '#34D399', '#A78BFA', '#FB7185'];

const INITIAL_ROWS: CargoRow[] = [
  {
    id: 'row-1',
    label: 'Tarimas Estándar (Pallet GMA)',
    unit: 'cm',
    length: 120,
    width: 100,
    height: 135,
    qty: 8,
    weightUnit: 'kg',
    unitWeight: 420,
  },
  {
    id: 'row-2',
    label: 'Cajas Cartón Corrugado',
    unit: 'cm',
    length: 60,
    width: 40,
    height: 50,
    qty: 32,
    weightUnit: 'kg',
    unitWeight: 20,
  },
];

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
  const [rows, setRows] = useState<CargoRow[]>(INITIAL_ROWS);
  const [selectedContainer, setSelectedContainer] = useState<ContainerTypeId>('20dry');

  const metrics = useMemo(() => {
    let totalCbm = 0;
    let totalKg = 0;
    let totalPieces = 0;

    rows.forEach((r) => {
      const q = Math.max(0, Number(r.qty) || 0);
      const cbmOne =
        toMeters(r.length, r.unit) * toMeters(r.width, r.unit) * toMeters(r.height, r.unit);
      const kgOne = toKg(r.unitWeight, r.weightUnit);
      totalCbm += cbmOne * q;
      totalKg += kgOne * q;
      totalPieces += q;
    });

    const totalCft = totalCbm * 35.3147;
    const airVolKg = totalCbm * 166.6667;
    const airChargeableKg = Math.max(totalKg, airVolKg);
    const lclFreightTons = Math.max(totalCbm, totalKg / 1000);

    let verdict = 'Consolidado LCL recomendado';
    let verdictDetail = 'Por debajo de 15 CBM suele ser más rentable embarcar en servicio consolidado LCL.';
    let suggestedContainer: ContainerTypeId = '20dry';

    if (totalCbm > 68) {
      verdict = `Requiere ${Math.ceil(totalCbm / 68)}× contenedores 40' High Cube`;
      verdictDetail = 'El volumen supera un equipo 40HC estándar; divide la reserva o optimiza estiba.';
      suggestedContainer = '40hc';
    } else if (totalCbm > 58) {
      verdict = "Óptimo para 1× 40' High Cube (40HC)";
      verdictDetail = 'Aprovecha la altura extra de 2.69 m antes de pasar a un segundo equipo.';
      suggestedContainer = '40hc';
    } else if (totalCbm > 28) {
      verdict = "Óptimo para 1× 40' Dry Standard";
      verdictDetail = 'Excede la capacidad útil de un 20’ Dry; te conviene consolidar en equipo de 40 pies.';
      suggestedContainer = '40dry';
    } else if (totalCbm >= 15) {
      verdict = "Óptimo para 1× 20' Dry Standard";
      verdictDetail = 'A partir de 15 CBM normalmente conviene contratar contenedor exclusivo FCL 20’.';
      suggestedContainer = '20dry';
    }

    return {
      totalCbm,
      totalCft,
      totalKg,
      totalPieces,
      airVolKg,
      airChargeableKg,
      lclFreightTons,
      verdict,
      verdictDetail,
      suggestedContainer,
    };
  }, [rows]);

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
      })),
    [rows]
  );

  const updateRow = <K extends keyof CargoRow>(id: string, field: K, value: CargoRow[K]) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}`,
        label: `Partida ${prev.length + 1}`,
        unit: 'cm',
        length: 100,
        width: 80,
        height: 100,
        qty: 6,
        weightUnit: 'kg',
        unitWeight: 140,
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
          label: 'Pallets Carga Consolidada',
          unit: 'cm',
          length: 120,
          width: 100,
          height: 130,
          qty: 4,
          weightUnit: 'kg',
          unitWeight: 360,
        },
        {
          id: 'p2',
          label: 'Cajas Estibadas LCL',
          unit: 'cm',
          length: 50,
          width: 40,
          height: 45,
          qty: 16,
          weightUnit: 'kg',
          unitWeight: 15,
        },
      ]);
    } else if (type === 'fcl20') {
      setSelectedContainer('20dry');
      setRows([
        {
          id: 'p1',
          label: 'Tarimas Exportación 20’',
          unit: 'cm',
          length: 120,
          width: 100,
          height: 175,
          qty: 8,
          weightUnit: 'kg',
          unitWeight: 1100,
        },
        {
          id: 'p2',
          label: 'Cajas Cartón Complemento',
          unit: 'cm',
          length: 60,
          width: 40,
          height: 45,
          qty: 24,
          weightUnit: 'kg',
          unitWeight: 22,
        },
      ]);
    } else {
      setSelectedContainer('40hc');
      setRows([
        {
          id: 'p1',
          label: 'Tarimas Base Piso 40HC',
          unit: 'cm',
          length: 120,
          width: 100,
          height: 150,
          qty: 20,
          weightUnit: 'kg',
          unitWeight: 720,
        },
        {
          id: 'p2',
          label: 'Tarimas Apilables Nivel 2',
          unit: 'cm',
          length: 120,
          width: 100,
          height: 110,
          qty: 20,
          weightUnit: 'kg',
          unitWeight: 340,
        },
      ]);
    }
  };

  const activeSpec = CONTAINER_SPECS[selectedContainer];

  return (
    <>
      <PageBanner
        word="CBM 3D"
        crumbs={[
          { label: 'Inicio', route: 'home-1' },
          { label: 'Tools', route: 'tools' },
          { label: 'Calculadora CBM' },
        ]}
        titleLead="Calculadora"
        titleScribble="CBM 3D en Vivo"
        lead="Cubica tarimas y cajas en tiempo real dentro de un modelo 3D interactivo de contenedor ISO 20', 40' y 40HC. Detecta excesos, volumen CBM y peso cobrable W/M al instante."
        primaryButton={{
          label: 'Abrir Simulador 3D',
          anchorId: 'cbm-workspace',
        }}
        secondaryButton={{
          label: 'Cotizar en WiseShips',
          route: 'signup',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--doc reveal d-2 w-full min-w-0 rounded-3xl border border-[#111111] bg-[#111111] p-6 text-white shadow-[0_24px_60px_-28px_rgba(17,17,17,0.4)]">
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#D4FF3F]">
                <Box size={15} aria-hidden="true" />
                WISESHIPS · TOOLS / CBM 3D
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white">
                {activeSpec.shortName} en vivo
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                <span className="block text-[10.5px] uppercase tracking-wider text-white/60">Volumen Total</span>
                <strong className="block text-2xl font-extrabold text-[#D4FF3F] tabular-nums mt-0.5">
                  {metrics.totalCbm.toFixed(2)} m³
                </strong>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                <span className="block text-[10.5px] uppercase tracking-wider text-white/60">Peso Cobrable</span>
                <strong className="block text-2xl font-extrabold text-white tabular-nums mt-0.5">
                  {metrics.lclFreightTons.toFixed(2)} W/M
                </strong>
              </div>
            </div>
            <div className="rounded-xl bg-[#D4FF3F] text-[#111111] px-4 py-2.5 text-xs font-extrabold flex items-center justify-between">
              <span>{metrics.verdict}</span>
              <Container size={16} aria-hidden="true" />
            </div>
          </div>
        }
      />

      <section className="sec sec--surface overflow-x-clip" id="cbm-workspace">
        <div className="wrap min-w-0">
          {/* Encabezado live-time y KPIs instantáneos */}
          <div className="mb-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5 min-w-0">
            <div className="rounded-2xl border border-[#111111] bg-[#111111] p-4 text-white">
              <span className="block text-[10.5px] font-bold uppercase tracking-wider text-white/65">
                Volumen CBM Live
              </span>
              <strong className="block text-2xl md:text-3xl font-extrabold text-[#D4FF3F] tabular-nums mt-1">
                {metrics.totalCbm.toFixed(2)} m³
              </strong>
              <span className="block text-[11px] text-white/65 tabular-nums mt-0.5">
                {metrics.totalCft.toFixed(1)} ft³ · {metrics.totalPieces} bultos
              </span>
            </div>

            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4">
              <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#6B6B65]">
                Peso Bruto Total
              </span>
              <strong className="block text-2xl md:text-3xl font-extrabold text-[#111111] tabular-nums mt-1">
                {Math.round(metrics.totalKg).toLocaleString('es-MX')} kg
              </strong>
              <span className="block text-[11px] text-[#5C5C56] tabular-nums mt-0.5">
                {(metrics.totalKg / 1000).toFixed(2)} toneladas métricas
              </span>
            </div>

            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4">
              <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#6B6B65]">
                Tonelada Flete W/M (LCL)
              </span>
              <strong className="block text-2xl md:text-3xl font-extrabold text-[#111111] tabular-nums mt-1">
                {metrics.lclFreightTons.toFixed(2)} W/M
              </strong>
              <span className="block text-[11px] text-[#5C5C56] mt-0.5">
                Aéreo cobrable: {Math.round(metrics.airChargeableKg).toLocaleString('es-MX')} kg
              </span>
            </div>

            <div className="rounded-2xl border border-[#D4FF3F] bg-[#D4FF3F] p-4 text-[#111111]">
              <span className="block text-[10.5px] font-extrabold uppercase tracking-wider opacity-75">
                Veredicto Logístico
              </span>
              <strong className="block text-base md:text-lg font-extrabold leading-tight mt-1">
                {metrics.verdict}
              </strong>
              <button
                type="button"
                onClick={() => setSelectedContainer(metrics.suggestedContainer)}
                className="mt-1.5 inline-flex items-center gap-1 border-0 bg-transparent p-0 text-[11px] font-extrabold underline cursor-pointer text-[#111111]"
              >
                Ver equipo sugerido en 3D →
              </button>
            </div>
          </div>

          {/* Modelo 3D Interactivo en Vivo */}
          <div className="mb-6 min-w-0">
            <CbmContainer3D
              containerType={selectedContainer}
              onSelectContainer={setSelectedContainer}
              cargoItems={packInputs}
              totalCbm={metrics.totalCbm}
              totalKg={metrics.totalKg}
            />
          </div>

          {/* Grid inferior: Editor de Partidas + Panel de Contenedores sincronizado */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-5 items-start min-w-0">
            {/* Captura de partidas */}
            <div className="min-w-0 rounded-3xl border border-[#E5E5E0] bg-white p-5 md:p-7 shadow-[0_14px_40px_-24px_rgba(17,17,17,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#ECECE7]">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                    <Calculator size={14} aria-hidden="true" />
                    Partidas y Bultos (Actualización Live-Time en 3D)
                  </span>
                  <p className="m-0 mt-1 text-xs text-[#5C5C56]">
                    Cada cambio en medidas o cantidad reacomoda tus tarimas y cajas dentro del contenedor 3D al instante.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => loadPreset('lcl')}
                    className="rounded-full border border-[#E2E2DC] bg-[#FAF9F6] px-3 py-1 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    Ejemplo LCL
                  </button>
                  <button
                    type="button"
                    onClick={() => loadPreset('fcl20')}
                    className="rounded-full border border-[#E2E2DC] bg-[#FAF9F6] px-3 py-1 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    Ejemplo 20&apos;
                  </button>
                  <button
                    type="button"
                    onClick={() => loadPreset('fcl40hc')}
                    className="rounded-full border border-[#E2E2DC] bg-[#FAF9F6] px-3 py-1 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    Ejemplo 40HC
                  </button>
                </div>
              </div>

              <div className="grid gap-4">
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
                      className="rounded-2xl border border-[#ECECE7] bg-[#FAF9F6] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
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
                            aria-label={`Nombre de partida ${idx + 1}`}
                            className="w-full rounded-lg border border-[#DCDCD5] bg-white px-2.5 py-1.5 text-xs font-bold text-[#111111] focus:border-[#111111] focus:outline-none"
                          />
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xs font-extrabold text-[#111111] tabular-nums">
                            {rowCbm.toFixed(2)} m³ · {Math.round(rowKg).toLocaleString('es-MX')} kg
                          </span>
                          {rows.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeRow(row.id)}
                              aria-label={`Eliminar partida ${idx + 1}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E5E0] bg-white text-[#7A7A73] hover:text-[#D92D20] hover:border-[#D92D20] cursor-pointer"
                            >
                              <Trash2 size={13} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#6B6B65] mb-1">
                            Unidad
                          </label>
                          <select
                            value={row.unit}
                            onChange={(e) => updateRow(row.id, 'unit', e.target.value as DimUnit)}
                            className="w-full rounded-lg border border-[#DCDCD5] bg-white px-2 py-2 text-xs font-bold text-[#111111]"
                          >
                            <option value="cm">cm</option>
                            <option value="m">m</option>
                            <option value="mm">mm</option>
                            <option value="in">in</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#6B6B65] mb-1">
                            Largo
                          </label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={row.length}
                            onChange={(e) => updateRow(row.id, 'length', Number(e.target.value))}
                            className="w-full rounded-lg border border-[#DCDCD5] bg-white px-2.5 py-2 text-xs font-bold text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#6B6B65] mb-1">
                            Ancho
                          </label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={row.width}
                            onChange={(e) => updateRow(row.id, 'width', Number(e.target.value))}
                            className="w-full rounded-lg border border-[#DCDCD5] bg-white px-2.5 py-2 text-xs font-bold text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#6B6B65] mb-1">
                            Alto
                          </label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={row.height}
                            onChange={(e) => updateRow(row.id, 'height', Number(e.target.value))}
                            className="w-full rounded-lg border border-[#DCDCD5] bg-white px-2.5 py-2 text-xs font-bold text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#6B6B65] mb-1">
                            Cantidad
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={row.qty}
                            onChange={(e) => updateRow(row.id, 'qty', Number(e.target.value))}
                            className="w-full rounded-lg border border-[#DCDCD5] bg-white px-2.5 py-2 text-xs font-bold text-[#111111] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-[#6B6B65] mb-1">
                            Peso ({row.weightUnit})
                          </label>
                          <div className="flex">
                            <input
                              type="number"
                              min={0}
                              step="any"
                              value={row.unitWeight}
                              onChange={(e) => updateRow(row.id, 'unitWeight', Number(e.target.value))}
                              className="w-full min-w-0 rounded-l-lg border border-r-0 border-[#DCDCD5] bg-white px-2 py-2 text-xs font-bold text-[#111111] tabular-nums"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateRow(row.id, 'weightUnit', row.weightUnit === 'kg' ? 'lb' : 'kg')
                              }
                              className="rounded-r-lg border border-[#DCDCD5] bg-white px-2 text-[10px] font-extrabold uppercase text-[#111111] hover:bg-[#111111] hover:text-[#D4FF3F] cursor-pointer"
                            >
                              {row.weightUnit}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#ECECE7]">
                <button
                  type="button"
                  onClick={addRow}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2.5 text-xs font-extrabold text-[#D4FF3F] hover:brightness-110 transition cursor-pointer border-0"
                >
                  <Plus size={15} aria-hidden="true" />
                  Agregar Partida
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRows(INITIAL_ROWS);
                    setSelectedContainer('20dry');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDCD5] bg-white px-3.5 py-2 text-xs font-bold text-[#5C5C56] hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  Reiniciar Valores
                </button>
              </div>
            </div>

            {/* Selector interactivo de contenedores sincronizado con 3D */}
            <div className="min-w-0 rounded-3xl bg-[#111111] text-white p-6 md:p-7 shadow-[0_24px_60px_-28px_rgba(17,17,17,0.45)]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4FF3F]/35 bg-[#D4FF3F]/15 px-3 py-1 text-[11px] font-extrabold text-[#D4FF3F]">
                  SELECCIÓN DE CONTENEDOR 3D
                </span>
                <span className="text-xs font-semibold text-white/65">Clic para cambiar vista 3D</span>
              </div>

              <div className="grid gap-3 mb-5">
                {(Object.keys(CONTAINER_SPECS) as ContainerTypeId[]).map((id) => {
                  const c = CONTAINER_SPECS[id];
                  const isActive = selectedContainer === id;
                  const pct = Math.min(100, Math.round((metrics.totalCbm / c.usableCbm) * 100));
                  const fitsDims = packInputs.every(
                    (p) =>
                      p.qty === 0 ||
                      (p.heightM <= c.heightM - 0.025 &&
                        ((p.lengthM <= c.lengthM && p.widthM <= c.widthM) ||
                          (p.widthM <= c.lengthM && p.lengthM <= c.widthM)))
                  );
                  const fits = metrics.totalKg <= c.maxKg && metrics.totalCbm <= c.usableCbm && fitsDims;

                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedContainer(c.id)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                        isActive
                          ? 'border-[#D4FF3F] bg-[#D4FF3F]/12'
                          : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <strong className={isActive ? 'text-[#D4FF3F]' : 'text-white'}>{c.name}</strong>
                        <span className={`font-extrabold tabular-nums ${fits ? 'text-[#D4FF3F]' : 'text-[#FCA5A5]'}`}>
                          {!fitsDims
                            ? 'Excede medidas'
                            : metrics.totalKg > c.maxKg
                              ? 'Excede peso'
                              : `${pct}% (${c.usableCbm} m³ útiles)`}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1.5">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            fits ? 'bg-[#D4FF3F]' : 'bg-[#F87171]'
                          }`}
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                      <span className="block text-[10.5px] text-white/60">
                        Interno: {c.lengthM.toFixed(2)} × {c.widthM.toFixed(2)} × {c.heightM.toFixed(2)} m · Puerta{' '}
                        {c.doorWidthM.toFixed(2)} × {c.doorHeightM.toFixed(2)} m · Máx. {c.maxKg.toLocaleString('es-MX')} kg
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#D4FF3F]/40 bg-[#D4FF3F]/10 p-4 mb-5">
                <strong className="flex items-center gap-1.5 text-sm font-extrabold text-[#D4FF3F]">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  {metrics.verdict}
                </strong>
                <p className="m-0 mt-1 text-xs leading-relaxed text-white/80">{metrics.verdictDetail}</p>
              </div>

              <div className="grid gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FF3F] px-5 py-3 text-sm font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0"
                >
                  Convertir Cubicación a Cotización en WiseShips
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(`Cotizador 3D CBM (${metrics.totalCbm.toFixed(2)} m³ en ${activeSpec.shortName})`)
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-transparent px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition cursor-pointer"
                >
                  Agendar Demo del Cotizador
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word="COTIZAR"
        kicker="Olvida calcular CBM y tarifas en hojas de cálculo rotas"
        heading="Cotiza FCL, LCL y Aéreo con márgenes protegidos en segundos"
        description="Dentro de WiseShips cada cubicación se convierte directamente en una propuesta con enlace público para tu cliente y orden de embarque en 1 clic."
        primaryLabel="Activar Plataforma Hoy"
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel="Agendar Llamada"
        onSecondaryClick={() => onOpenBooking('Demo del Cotizador Multimodal WiseShips')}
        perks={['Tarifarios Multi-Carrier', 'Tracking ISO 6346', 'Actualizaciones cada semana']}
        chat={{
          avatar: 'DC',
          name: 'David · Especialista Logístico',
          status: 'En línea · responde en 2 h',
          msg1: '¿Cuánto tarda tu mesa comercial en calcular LCL vs FCL y enviar cotización formal?',
          msgMe: 'Entre 35 y 50 minutos buscando tarifas y armando el Excel.',
          msg2: 'Con WiseShips comparas carriers, calculas CBM y envías el link en menos de 2 minutos.',
        }}
        badgeText="PROBAR WISESHIPS • COTIZADOR • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Agendar llamada operativa de 45 minutos')} />
    </>
  );
}
