import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  Check,
  Copy,
  FileText,
  Search,
  Sparkles,
} from 'lucide-react';
import { type RouteId } from '../../data/assets';
import { BigMarqueeBanner, Cta2Banner, PageBanner } from './SharedPageSections';

interface ToolsGlossaryPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
}

type GlossaryCategory =
  | 'Todos'
  | 'Marítimo y BL'
  | 'Aduanas y SAT'
  | 'Incoterms'
  | 'Inspecciones'
  | 'Aéreo y Terrestre';

interface GlossaryTerm {
  code: string;
  term: string;
  category: Exclude<GlossaryCategory, 'Todos'>;
  definition: string;
  example: string;
  wiseshipsTip: string;
}

const CATEGORIES: GlossaryCategory[] = [
  'Todos',
  'Marítimo y BL',
  'Aduanas y SAT',
  'Incoterms',
  'Inspecciones',
  'Aéreo y Terrestre',
];

const TERMS: GlossaryTerm[] = [
  {
    code: 'AWB / MAWB',
    term: 'Air Waybill / Master Air Waybill',
    category: 'Aéreo y Terrestre',
    definition:
      'Documento de transporte aéreo emitido por la aerolínea o el freight forwarder que acredita el contrato de carga, origen, destino, peso bruto y peso cobrable.',
    example: 'Un MAWB consolida 6 envíos HAWB de distintos importadores en un mismo vuelo a AICM / AIFA.',
    wiseshipsTip: 'WiseShips calcula peso volumétrico automático y enlaza MAWB/HAWB con tracking público.',
  },
  {
    code: 'BL / MBL / HBL',
    term: 'Bill of Lading (Master y House)',
    category: 'Marítimo y BL',
    definition:
      'Conocimiento de embarque marítimo. El Master BL (MBL) lo emite la naviera al forwarder; el House BL (HBL) lo emite el forwarder directamente al importador o exportador.',
    example: 'En carga consolidada LCL, un solo MBL hacia Manzanillo agrupa múltiples HBL por cliente.',
    wiseshipsTip: 'Prorratea costos del MBL automáticamente entre todos tus House BL sin usar Excel.',
  },
  {
    code: 'Carta Porte',
    term: 'Complemento Carta Porte 3.1 (CFDI 4.0)',
    category: 'Aduanas y SAT',
    definition:
      'Complemento fiscal obligatorio del SAT en México para acreditar la tenencia y traslado legal de mercancías por vía terrestre, aérea, marítima o ferroviaria.',
    example: 'Al liberar un contenedor en Veracruz hacia Bajío, debes timbrar la Carta Porte con unidad, operador y fracciones.',
    wiseshipsTip: 'Timbrado directo con FacturAPI 4.0 usando los datos ya capturados en tu embarque.',
  },
  {
    code: 'CBM',
    term: 'Cubic Meter (Metro Cúbico)',
    category: 'Marítimo y BL',
    definition:
      'Unidad estándar de volumen de carga calculada como Largo × Ancho × Alto en metros. Base principal para cotizar consolidados LCL y definir si conviene un contenedor FCL.',
    example: '10 tarimas de 1.2 × 1.0 × 1.5 m equivalen a 18.00 CBM.',
    wiseshipsTip: 'Usa nuestra Calculadora CBM gratuita y pasa la cubicación directo a tu cotizador.',
  },
  {
    code: 'CFS',
    term: 'Container Freight Station',
    category: 'Marítimo y BL',
    definition:
      'Bodega portuaria o recinto donde se consolida mercancía LCL de varios consignatarios antes del zarpe o se desconsolida al arribo.',
    example: 'La carga LCL arribada en contenedor compartido se libera al importador en el CFS asignado.',
    wiseshipsTip: 'Registra fechas de desconsolidación CFS y dispara alertas tempranas a tus clientes.',
  },
  {
    code: 'CIF',
    term: 'Cost, Insurance and Freight (Incoterm 2020)',
    category: 'Incoterms',
    definition:
      'Incoterm exclusivo para transporte marítimo donde el vendedor cubre costo de mercancía, flete principal y seguro hasta el puerto de destino acordado.',
    example: 'Un proveedor en Ningbo vende CIF Manzanillo; el comprador asume maniobras portuarias e importación en México.',
    wiseshipsTip: 'Desglosa conceptos por tramo Incoterm automáticamente dentro de cada cotización PDF/link.',
  },
  {
    code: 'DDP',
    term: 'Delivered Duty Paid (Incoterm 2020)',
    category: 'Incoterms',
    definition:
      'El vendedor asume toda la responsabilidad, costos logísticos, despacho aduanal de importación e impuestos hasta entregar la mercancía en la bodega del comprador.',
    example: 'Muy usado en e-commerce cross-border o proyectos llave en mano hacia Monterrey o CDMX.',
    wiseshipsTip: 'Controla impuestos, pedimentos y márgenes netos en una sola hoja P&L por embarque.',
  },
  {
    code: 'Demoras',
    term: 'Demurrage (Demoras de Contenedor)',
    category: 'Marítimo y BL',
    definition:
      'Cargo diario que cobra la naviera o terminal cuando el contenedor lleno permanece dentro del puerto más allá de los días libres autorizados tras su descarga.',
    example: 'Con 7 días libres tras el ATA en Manzanillo, cada día adicional puede costar $140–$220 USD.',
    wiseshipsTip: 'Recibe alertas automáticas de días libres y previos antes de caer en demoras costosas.',
  },
  {
    code: 'Detención',
    term: 'Detention (Retención de Equipo)',
    category: 'Marítimo y BL',
    definition:
      'Penalización diaria cobrada cuando el contenedor ya salió del puerto pero tarda más de los días libres en ser descargado y devuelto vacío al patio de la naviera.',
    example: 'Una demora en andén de bodega del cliente retrasa la devolución del vacío y genera detention.',
    wiseshipsTip: 'Registra salida de terminal, entrega POD y retorno de vacío en la línea de tiempo ISO 6346.',
  },
  {
    code: 'ETA / ETD / ATA',
    term: 'Estimated / Actual Time of Arrival & Departure',
    category: 'Marítimo y BL',
    definition:
      'Hitos cronológicos clave de todo embarque: ETD (salida estimada), ETA (llegada estimada) y ATA (llegada real confirmada en puerto o aeropuerto).',
    example: 'Cuando cambia el ETA de una recalada en Lázaro Cárdenas, la ventana de previo aduanal debe ajustarse.',
    wiseshipsTip: 'Tus clientes consultan ETD, ETA y ATA actualizados en tiempo real mediante un link sin contraseña.',
  },
  {
    code: 'EXW',
    term: 'Ex Works (Incoterm 2020)',
    category: 'Incoterms',
    definition:
      'El comprador asume todos los costos y riesgos desde que la mercancía se pone a disposición en la planta o almacén del vendedor.',
    example: 'Tu equipo de forwarder coordina recolección en fábrica de Shanghái, despacho de exportación y flete principal.',
    wiseshipsTip: 'Asigna operadores de recolección en origen, naviera y agente aduanal en un solo tablero.',
  },
  {
    code: 'FCL',
    term: 'Full Container Load',
    category: 'Marítimo y BL',
    definition:
      'Embarque marítimo de contenedor completo exclusivo para un solo consignatario (20’ Dry, 40’ Dry, 40’ High Cube o Reefer).',
    example: 'A partir de 15–18 CBM suele convenir migrar de consolidado LCL a un contenedor 20’ Dry FCL.',
    wiseshipsTip: 'Cotiza FCL comparando tarifas de compra de múltiples navieras contra precio comercial.',
  },
  {
    code: 'FOB',
    term: 'Free On Board (Incoterm 2020)',
    category: 'Incoterms',
    definition:
      'Incoterm marítimo donde el vendedor entrega la carga despachada de exportación a bordo del buque en el puerto de origen; desde ahí el riesgo pasa al comprador.',
    example: 'En FOB Shenzhen, el freight forwarder contrata el flete oceánico y seguro hacia México.',
    wiseshipsTip: 'Incluye cláusulas Incoterm precargadas para emitir cotizaciones formales en menos de 60 segundos.',
  },
  {
    code: 'ISO 6346',
    term: 'Norma de Identificación de Contenedores',
    category: 'Inspecciones',
    definition:
      'Estándar internacional de codificación de contenedores (4 letras de propietario + 6 dígitos + dígito verificador), usado para rastreo y validación en puertos.',
    example: 'El formato MSKU9070323 valida automáticamente dígito verificador y tamaño/tipo del equipo.',
    wiseshipsTip: 'WiseShips valida dígitos ISO 6346 al vuelo y actualiza posiciones geoespaciales.',
  },
  {
    code: 'LCL',
    term: 'Less than Container Load',
    category: 'Marítimo y BL',
    definition:
      'Modalidad consolidada donde la carga comparte espacio dentro de un contenedor con otros importadores, cobrándose por CBM o tonelada métrica (W/M).',
    example: 'Ideal para envíos de 1 a 14 CBM sin pagar un equipo FCL completo.',
    wiseshipsTip: 'Calcula W/M (peso vs volumen) al instante y prorratea desconsolidación sin errores.',
  },
  {
    code: 'Pedimento',
    term: 'Pedimento Aduanal Mexicano (ANEXO 22)',
    category: 'Aduanas y SAT',
    definition:
      'Declaración fiscal oficial ante el SAT que ampara la entrada o salida legal de mercancías en territorio nacional, liquidando IGI, DTA e IVA.',
    example: 'Sin pedimento pagado y validado en SAAI/VUCEM, el contenedor no puede modular en aduana.',
    wiseshipsTip: 'Guarda pedimentos y COVES en bóveda AWS S3 aislada por empresa con descarga en 1 clic.',
  },
  {
    code: 'Peso Cobrable',
    term: 'Chargeable Weight (Aéreo / W/M Marítimo)',
    category: 'Aéreo y Terrestre',
    definition:
      'El mayor valor entre el peso bruto real y el peso volumétrico de la carga. En aéreo se divide L×A×H (cm) ÷ 6,000; en LCL marítimo 1 m³ equivale a 1,000 kg.',
    example: 'Cajas ligeras pero voluminosas pagan sobre su volumen en lugar de su peso en báscula.',
    wiseshipsTip: 'Evita perder margen por sub-cotizar peso volumétrico automatizando la fórmula en el CRM.',
  },
  {
    code: 'Previo',
    term: 'Reconocimiento Previo e Inspección en Puerto',
    category: 'Inspecciones',
    definition:
      'Revisión física y conteo de bultos, etiquetas NOM, series y condición de carga antes de presentar el pedimento definitivo en aduana.',
    example: 'Las empresas de inspecciones verifican sellos fiscales y fotografían pallets dañados durante el previo.',
    wiseshipsTip: 'Módulo dedicado para inspectores con actas fotográficas geolocalizadas en PDF directo en S3.',
  },
  {
    code: 'TEU / FEU',
    term: 'Twenty-foot / Forty-foot Equivalent Unit',
    category: 'Marítimo y BL',
    definition:
      'Unidades estándar de capacidad portuaria: 1 TEU representa un contenedor de 20 pies y 1 FEU representa un contenedor de 40 pies (2 TEUs).',
    example: 'Un forwarder que mueve 150 contenedores de 40’ al mes opera 300 TEUs mensuales.',
    wiseshipsTip: 'Visualiza tu volumen mensual en TEUs, contenedores activos y margen promedio por cliente.',
  },
  {
    code: 'VUCEM',
    term: 'Ventanilla Única de Comercio Exterior Mexicano',
    category: 'Aduanas y SAT',
    definition:
      'Plataforma digital del Gobierno de México para transmitir e-documents, COVE y trámites aduanales con límites estrictos de tamaño y DPI en PDF.',
    example: 'Los archivos digitalizados para VUCEM no deben exceder límites de MB manteniendo legibilidad en escala de grises.',
    wiseshipsTip: 'Nuestro Compresor PDF VUCEM reduce expedientes pesados sin comprometer la legibilidad fiscal.',
  },
];

export function ToolsGlossaryPage({ onNavigate, onOpenBooking }: ToolsGlossaryPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategory>('Todos');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TERMS.filter((t) => {
      const matchCat = category === 'Todos' || t.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        t.code.toLowerCase().includes(q) ||
        t.term.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const handleCopy = (item: GlossaryTerm) => {
    const text = `${item.code} (${item.term}) — ${item.definition} | Glosario WiseShips`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedCode(item.code);
    window.setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <>
      <PageBanner
        word="GLOSARIO"
        crumbs={[
          { label: 'Inicio', route: 'home-1' },
          { label: 'Tools', route: 'tools' },
          { label: 'Glosario Logístico' },
        ]}
        titleLead="Glosario"
        titleScribble="Logístico"
        lead="Diccionario técnico operativo diseñado para Freight Forwarders, mesas de tráfico, aduanas e inspectores en campo. Domina cada término y aplícalo sin Excel."
        primaryButton={{
          label: 'Explorar Términos',
          anchorId: 'glossary-workspace',
        }}
        secondaryButton={{
          label: 'Calculadora CBM',
          route: 'tools-cbm-calculator',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--doc reveal d-2 rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(17,17,17,0.2)]">
            <div className="flex items-center justify-between border-b border-[#ECECE7] pb-3 mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                <BookOpen size={15} aria-hidden="true" />
                WISESHIPS · TOOLS / GLOSSARY
              </span>
              <span className="rounded-full bg-[#D4FF3F] px-2.5 py-0.5 text-[11px] font-extrabold text-[#111111]">
                {TERMS.length} términos
              </span>
            </div>
            <div className="grid gap-2.5">
              {[
                { c: 'BL / MBL / HBL', d: 'Conocimiento de embarque Master y House en marítimo.' },
                { c: 'Carta Porte 3.1', d: 'Complemento fiscal CFDI 4.0 conectado con FacturAPI.' },
                { c: 'ISO 6346 & Previo', d: 'Validación de contenedores e inspección física en puerto.' },
              ].map((row) => (
                <div key={row.c} className="rounded-xl border border-[#ECECE7] bg-[#FAF9F6] p-3">
                  <strong className="block text-xs font-extrabold text-[#111111]">{row.c}</strong>
                  <span className="block text-[11.5px] text-[#5C5C56] mt-0.5">{row.d}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <section className="sec sec--surface" id="glossary-workspace">
        <div className="wrap">
          {/* Barra de búsqueda y filtros por categoría */}
          <div className="rounded-3xl border border-[#E5E5E0] bg-white p-5 md:p-7 shadow-[0_14px_40px_-24px_rgba(17,17,17,0.14)] mb-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
              <div className="relative flex-1 max-w-2xl">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A73]"
                  aria-hidden="true"
                />
                <label htmlFor="glossarySearch" className="sr-only">
                  Buscar término logístico o aduanal
                </label>
                <input
                  id="glossarySearch"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Busca un término, Incoterm o sigla (ej. House BL, VUCEM, Carta Porte, CBM, FOB)..."
                  className="w-full rounded-full border border-[#DCDCD5] bg-[#FAF9F6] py-3.5 pl-11 pr-5 text-sm font-medium text-[#111111] placeholder:text-[#7A7A73] focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5C56]">
                <span>Mostrando</span>
                <strong className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[#D4FF3F] tabular-nums">
                  {filtered.length}
                </strong>
                <span>términos técnicos</span>
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCategory('Todos');
                    }}
                    className="ml-1 border-0 bg-transparent text-xs font-bold text-[#111111] underline cursor-pointer"
                  >
                    Limpiar
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Categorías del glosario">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer border ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                        : 'border-[#E2E2DC] bg-[#FAF9F6] text-[#464642] hover:border-[#111111]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid de definiciones */}
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#D0D0C8] bg-white p-10 text-center">
              <p className="text-base font-bold text-[#111111] mb-1">
                No encontramos definiciones para “{query}”
              </p>
              <p className="text-sm text-[#5C5C56] mb-4">
                Prueba buscando otra sigla aduanal o borra los filtros activos.
              </p>
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() => {
                  setQuery('');
                  setCategory('Todos');
                }}
              >
                Ver todo el glosario
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((item) => {
                const isCopied = copiedCode === item.code;
                return (
                  <article
                    key={item.code}
                    className="min-w-0 rounded-2xl border border-[#E5E5E0] bg-white p-6 flex flex-col justify-between shadow-[0_8px_28px_-22px_rgba(17,17,17,0.12)] hover:border-[#111111] transition"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6] border border-[#E5E5E0] px-3 py-1 text-[11px] font-extrabold text-[#111111]">
                          {item.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E0] bg-transparent px-2.5 py-1 text-[11px] font-bold text-[#5C5C56] hover:border-[#111111] hover:text-[#111111] transition cursor-pointer"
                        >
                          {isCopied ? <Check size={12} className="text-[#12A150]" /> : <Copy size={12} />}
                          {isCopied ? 'Copiado' : 'Copiar'}
                        </button>
                      </div>

                      <h2 className="m-0 text-xl font-extrabold tracking-tight text-[#111111]">
                        {item.code}
                      </h2>
                      <p className="m-0 mt-0.5 text-xs font-bold uppercase tracking-wider text-[#6B6B65]">
                        {item.term}
                      </p>

                      <p className="mt-3 mb-3 text-sm leading-relaxed text-[#3E3E3A]">{item.definition}</p>

                      <div className="rounded-xl bg-[#FAF9F6] border border-[#ECECE7] p-3 text-xs text-[#55554F] mb-3">
                        <strong className="text-[#111111]">Ejemplo operativo: </strong>
                        {item.example}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#ECECE7] flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#111111]">
                        <Sparkles size={13} className="text-[#7B9E00] shrink-0" aria-hidden="true" />
                        {item.wiseshipsTip}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Switch rápido entre Tools */}
          <div className="mt-10 min-w-0 rounded-3xl border border-[#111111] bg-[#111111] text-white p-6 md:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FF3F]/15 border border-[#D4FF3F]/35 px-3 py-1 text-[11px] font-extrabold text-[#D4FF3F] mb-2">
                WISESHIPS TOOLS SUITE
              </span>
              <h3 className="m-0 text-xl md:text-2xl font-bold text-white">
                Explora nuestras demás herramientas gratuitas para Freight Forwarders
              </h3>
              <p className="m-0 mt-1 text-sm text-white/75">
                Cubica embarques LCL/FCL en segundos o prepara expedientes PDF para VUCEM.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('tools-cbm-calculator')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4FF3F] px-5 py-3 text-sm font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0"
              >
                <Box size={16} aria-hidden="true" />
                Calculadora CBM
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tools-pdf-compressor')}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-transparent px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition cursor-pointer"
              >
                <FileText size={16} aria-hidden="true" />
                Compresor PDF VUCEM
              </button>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word="CRM"
        kicker="Convierte cada término operativo en flujo automatizado"
        heading="Gestiona BLs, Carta Porte y previos sin hojas de Excel"
        description="Activa tu plataforma WiseShips hoy o agenda una llamada para automatizar cotizaciones, tracking de contenedores y CFDI 4.0."
        primaryLabel="Activar Plataforma Hoy"
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel="Agendar Llamada"
        onSecondaryClick={() => onOpenBooking('Reunión operativa: CRM WiseShips desde Glosario')}
        perks={['Desarrolladores propios', 'Actualizaciones semanales', 'Módulos a la medida']}
        chat={{
          avatar: 'DC',
          name: 'David · Especialista Logístico',
          status: 'En línea · responde en 2 h',
          msg1: '¿Tu equipo aún lleva House BL, Carta Porte o previos en Excel?',
          msgMe: 'Sí, y nos toma muchísimo tiempo validar cada embarque.',
          msg2: 'Con WiseShips conectas cotizador, seguimiento ISO 6346 y CFDI 4.0 en minutos.',
        }}
        badgeText="DEJAR EXCEL • PROBAR WISESHIPS • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Agendar llamada operativa de 45 minutos')} />
    </>
  );
}
