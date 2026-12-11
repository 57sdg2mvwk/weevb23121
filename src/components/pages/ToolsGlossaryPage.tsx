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
import { useLanguage } from '../../context/LanguageContext';
import { type RouteId } from '../../data/assets';
import { BigMarqueeBanner, Cta2Banner, PageBanner } from './SharedPageSections';

interface ToolsGlossaryPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
}

type GlossaryCategoryKey =
  | 'all'
  | 'maritime'
  | 'customs'
  | 'incoterms'
  | 'inspections'
  | 'air_ground';

interface GlossaryTerm {
  code: string;
  term: string;
  categoryKey: Exclude<GlossaryCategoryKey, 'all'>;
  categoryLabel: string;
  definition: string;
  example: string;
  wiseshipsTip: string;
}

export function ToolsGlossaryPage({ onNavigate, onOpenBooking }: ToolsGlossaryPageProps) {
  const { tr } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategoryKey>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const categories: Array<{ key: GlossaryCategoryKey; label: string }> = [
    { key: 'all', label: tr('Todos', 'All') },
    { key: 'maritime', label: tr('Marítimo y BL', 'Ocean & BL') },
    { key: 'customs', label: tr('Aduanas y SAT', 'Customs & SAT') },
    { key: 'incoterms', label: 'Incoterms' },
    { key: 'inspections', label: tr('Inspecciones', 'Inspections') },
    { key: 'air_ground', label: tr('Aéreo y Terrestre', 'Air & Ground') },
  ];

  const terms: GlossaryTerm[] = [
    {
      code: 'AWB / MAWB',
      term: 'Air Waybill / Master Air Waybill',
      categoryKey: 'air_ground',
      categoryLabel: tr('Aéreo y Terrestre', 'Air & Ground'),
      definition: tr(
        'Documento de transporte aéreo emitido por la aerolínea o el freight forwarder que acredita el contrato de carga, origen, destino, peso bruto y peso cobrable.',
        'Air transport contract issued by an airline or freight forwarder documenting origin, destination, piece count, gross weight, and chargeable weight.'
      ),
      example: tr(
        'Un MAWB consolida 6 envíos HAWB de distintos importadores en un mismo vuelo a AICM / AIFA.',
        'One MAWB consolidates 6 HAWB client shipments aboard the same cargo flight into AICM / AIFA.'
      ),
      wiseshipsTip: tr(
        'WiseShips calcula peso volumétrico automático y enlaza MAWB/HAWB con tracking público.',
        'WiseShips calculates IATA volumetric weight automatically and links MAWB/HAWB to live tracking.'
      ),
    },
    {
      code: 'BL / MBL / HBL',
      term: 'Bill of Lading (Master & House)',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Conocimiento de embarque marítimo. El Master BL (MBL) lo emite la naviera al forwarder; el House BL (HBL) lo emite el forwarder directamente al importador o exportador.',
        'Ocean bill of lading. Steamship lines issue the Master BL (MBL) to the forwarder, while the forwarder issues House BLs (HBL) to individual shippers/importers.'
      ),
      example: tr(
        'En carga consolidada LCL, un solo MBL hacia Manzanillo agrupa múltiples HBL por cliente.',
        'On an LCL consolidation to Manzanillo, a single MBL groups multiple client HBLs.'
      ),
      wiseshipsTip: tr(
        'Prorratea costos del MBL automáticamente entre todos tus House BL sin usar Excel.',
        'Split MBL vendor costs automatically across every House BL without spreadsheets.'
      ),
    },
    {
      code: 'Carta Porte',
      term: 'Complemento Carta Porte 3.1 (CFDI 4.0)',
      categoryKey: 'customs',
      categoryLabel: tr('Aduanas y SAT', 'Customs & SAT'),
      definition: tr(
        'Complemento fiscal obligatorio del SAT en México para acreditar la tenencia y traslado legal de mercancías por vía terrestre, aérea, marítima o ferroviaria.',
        'Mandatory Mexican SAT tax complement attached to CFDI 4.0 invoices to legally certify domestic cargo transit by truck, rail, air, or sea.'
      ),
      example: tr(
        'Al liberar un contenedor en Veracruz hacia Bajío, debes timbrar la Carta Porte con unidad, operador y fracciones.',
        'When clearing a container in Veracruz bound for Bajío, Carta Porte 3.1 must include driver, plates, and HS codes.'
      ),
      wiseshipsTip: tr(
        'Timbrado directo con FacturAPI 4.0 usando los datos ya capturados en tu embarque.',
        'One-click stamping via FacturAPI 4.0 pulling structured fields straight from the shipment.'
      ),
    },
    {
      code: 'CBM',
      term: 'Cubic Meter (m³)',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Unidad estándar de volumen de carga calculada como Largo × Ancho × Alto en metros. Base principal para cotizar consolidados LCL y definir si conviene un contenedor FCL.',
        'Standard cargo volume unit calculated as Length × Width × Height in meters—the primary baseline for LCL quoting and FCL equipment selection.'
      ),
      example: tr(
        '10 tarimas de 1.2 × 1.0 × 1.5 m equivalen a 18.00 CBM.',
        '10 pallets measuring 1.2 × 1.0 × 1.5 m equal 18.00 CBM.'
      ),
      wiseshipsTip: tr(
        'Usa nuestra Calculadora CBM gratuita y pasa la cubicación directo a tu cotizador.',
        'Use our 3D CBM Calculator and push volume checks directly into your freight quote.'
      ),
    },
    {
      code: 'CFS',
      term: 'Container Freight Station',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Bodega portuaria o recinto donde se consolida mercancía LCL de varios consignatarios antes del zarpe o se desconsolida al arribo.',
        'Bonded port or inland warehouse where LCL shipments from multiple consignees are consolidated prior to sailing or deconsolidated upon arrival.'
      ),
      example: tr(
        'La carga LCL arribada en contenedor compartido se libera al importador en el CFS asignado.',
        'Imported LCL freight inside a shared box is cleared and picked up by the importer at the designated CFS.'
      ),
      wiseshipsTip: tr(
        'Registra fechas de desconsolidación CFS y dispara alertas tempranas a tus clientes.',
        'Log CFS deconsolidation timestamps and notify consignees automatically.'
      ),
    },
    {
      code: 'CIF',
      term: 'Cost, Insurance and Freight (Incoterm 2020)',
      categoryKey: 'incoterms',
      categoryLabel: 'Incoterms',
      definition: tr(
        'Incoterm exclusivo para transporte marítimo donde el vendedor cubre costo de mercancía, flete principal y seguro hasta el puerto de destino acordado.',
        'Ocean-only Incoterm where the seller covers goods cost, main ocean freight, and marine insurance up to the named destination port.'
      ),
      example: tr(
        'Un proveedor en Ningbo vende CIF Manzanillo; el comprador asume maniobras portuarias e importación en México.',
        'A supplier in Ningbo sells CIF Manzanillo; the buyer pays port handling and Mexican customs clearance.'
      ),
      wiseshipsTip: tr(
        'Desglosa conceptos por tramo Incoterm automáticamente dentro de cada cotización PDF/link.',
        'Break out origin, main-leg, and destination charges automatically per Incoterm on live quote links.'
      ),
    },
    {
      code: 'DDP',
      term: 'Delivered Duty Paid (Incoterm 2020)',
      categoryKey: 'incoterms',
      categoryLabel: 'Incoterms',
      definition: tr(
        'El vendedor asume toda la responsabilidad, costos logísticos, despacho aduanal de importación e impuestos hasta entregar la mercancía en la bodega del comprador.',
        'Maximum seller obligation: seller bears all transport risks, import customs clearance, duties, and taxes until delivery at the buyer’s warehouse.'
      ),
      example: tr(
        'Muy usado en e-commerce cross-border o proyectos llave en mano hacia Monterrey o CDMX.',
        'Common in cross-border turnkey shipments or industrial machinery delivered into Monterrey or CDMX.'
      ),
      wiseshipsTip: tr(
        'Controla impuestos, pedimentos y márgenes netos en una sola hoja P&L por embarque.',
        'Track duties, pedimentos, and net freight margin inside one shipment P&L ledger.'
      ),
    },
    {
      code: tr('Demoras', 'Demurrage'),
      term: 'Demurrage',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Cargo diario que cobra la naviera o terminal cuando el contenedor lleno permanece dentro del puerto más allá de los días libres autorizados tras su descarga.',
        'Daily penalty charged by the ocean carrier or terminal when a laden container remains inside the port past allotted free days after discharge.'
      ),
      example: tr(
        'Con 7 días libres tras el ATA en Manzanillo, cada día adicional puede costar $140–$220 USD.',
        'With 7 free days after ATA in Manzanillo, each extra day inside terminal triggers steep carrier tariffs.'
      ),
      wiseshipsTip: tr(
        'Recibe alertas automáticas de días libres y previos antes de caer en demoras costosas.',
        'Trigger automated free-day countdown alerts before costly terminal demurrage hits.'
      ),
    },
    {
      code: tr('Detención', 'Detention'),
      term: 'Detention (Per Diem)',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Penalización diaria cobrada cuando el contenedor ya salió del puerto pero tarda más de los días libres en ser descargado y devuelto vacío al patio de la naviera.',
        'Daily equipment fee charged when a container leaves the port gate but exceeds free days before being stripped and returned empty to the carrier depot.'
      ),
      example: tr(
        'Una demora en andén de bodega del cliente retrasa la devolución del vacío y genera detention.',
        'Dock congestion at the consignee warehouse delays empty container return and triggers detention fees.'
      ),
      wiseshipsTip: tr(
        'Registra salida de terminal, entrega POD y retorno de vacío en la línea de tiempo ISO 6346.',
        'Log gate-out, warehouse POD, and empty gate-in on a single ISO 6346 container timeline.'
      ),
    },
    {
      code: 'ETA / ETD / ATA',
      term: 'Estimated / Actual Time of Arrival & Departure',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Hitos cronológicos clave de todo embarque: ETD (salida estimada), ETA (llegada estimada) y ATA (llegada real confirmada en puerto o aeropuerto).',
        'Core chronological milestones across freight: ETD (Estimated Departure), ETA (Estimated Arrival), and ATA (Actual Time of Arrival at port/airport).'
      ),
      example: tr(
        'Cuando cambia el ETA de una recalada en Lázaro Cárdenas, la ventana de previo aduanal debe ajustarse.',
        'When a vessel’s ETA shifts into Lázaro Cárdenas, the customs pre-inspection window must shift accordingly.'
      ),
      wiseshipsTip: tr(
        'Tus clientes consultan ETD, ETA y ATA actualizados en tiempo real mediante un link sin contraseña.',
        'Clients check live updated ETD, ETA, and ATA timestamps via a passwordless tracking link.'
      ),
    },
    {
      code: 'EXW',
      term: 'Ex Works (Incoterm 2020)',
      categoryKey: 'incoterms',
      categoryLabel: 'Incoterms',
      definition: tr(
        'El comprador asume todos los costos y riesgos desde que la mercancía se pone a disposición en la planta o almacén del vendedor.',
        'Buyer bears virtually all transport risk and cost from the moment goods are made available on the seller’s factory floor.'
      ),
      example: tr(
        'Tu equipo de forwarder coordina recolección en fábrica de Shanghái, despacho de exportación y flete principal.',
        'Your forwarding desk arranges factory pickup in Shanghai, export customs, and main ocean/air freight.'
      ),
      wiseshipsTip: tr(
        'Asigna operadores de recolección en origen, naviera y agente aduanal en un solo tablero.',
        'Coordinate origin pickup agents, main carriers, and destination customs brokers on one board.'
      ),
    },
    {
      code: 'FCL',
      term: 'Full Container Load',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Embarque marítimo de contenedor completo exclusivo para un solo consignatario (20’ Dry, 40’ Dry, 40’ High Cube o Reefer).',
        'Ocean shipment where one shipper/consignee occupies an exclusive container (20’ Dry, 40’ Dry, 40’ High Cube, or Reefer).'
      ),
      example: tr(
        'A partir de 15–18 CBM suele convenir migrar de consolidado LCL a un contenedor 20’ Dry FCL.',
        'Once cargo reaches ~15–18 CBM, switching from LCL consolidation to a dedicated 20’ Dry FCL is usually cheaper.'
      ),
      wiseshipsTip: tr(
        'Cotiza FCL comparando tarifas de compra de múltiples navieras contra precio comercial.',
        'Compare buy rates across steamship lines against your commercial sell margin before quoting.'
      ),
    },
    {
      code: 'FOB',
      term: 'Free On Board (Incoterm 2020)',
      categoryKey: 'incoterms',
      categoryLabel: 'Incoterms',
      definition: tr(
        'Incoterm marítimo donde el vendedor entrega la carga despachada de exportación a bordo del buque en el puerto de origen; desde ahí el riesgo pasa al comprador.',
        'Ocean Incoterm where seller clears export customs and loads goods onto the vessel at origin port; risk passes to buyer once loaded.'
      ),
      example: tr(
        'En FOB Shenzhen, el freight forwarder contrata el flete oceánico y seguro hacia México.',
        'Under FOB Shenzhen, your freight forwarder books ocean linehaul and marine cargo insurance to Mexico.'
      ),
      wiseshipsTip: tr(
        'Incluye cláusulas Incoterm precargadas para emitir cotizaciones formales en menos de 60 segundos.',
        'Pre-loaded Incoterm clauses generate clean formal quotes in under 60 seconds.'
      ),
    },
    {
      code: 'ISO 6346',
      term: tr('Norma de Identificación de Contenedores', 'Shipping Container Identification Standard'),
      categoryKey: 'inspections',
      categoryLabel: tr('Inspecciones', 'Inspections'),
      definition: tr(
        'Estándar internacional de codificación de contenedores (4 letras de propietario + 6 dígitos + dígito verificador), usado para rastreo y validación en puertos.',
        'International standard for intermodal container numbering (4-letter owner prefix + 6 serial digits + check digit) used globally at terminals.'
      ),
      example: tr(
        'El formato MSKU9070323 valida automáticamente dígito verificador y tamaño/tipo del equipo.',
        'Numbers like MSKU9070323 automatically validate check-digit integrity and container equipment size.'
      ),
      wiseshipsTip: tr(
        'WiseShips valida dígitos ISO 6346 al vuelo y actualiza posiciones geoespaciales.',
        'WiseShips validates ISO 6346 check digits on input and updates geospatial container milestones.'
      ),
    },
    {
      code: 'LCL',
      term: 'Less than Container Load',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Modalidad consolidada donde la carga comparte espacio dentro de un contenedor con otros importadores, cobrándose por CBM o tonelada métrica (W/M).',
        'Consolidated ocean mode where partial cargo shares container space with other shippers, billed per CBM or metric ton (W/M).'
      ),
      example: tr(
        'Ideal para envíos de 1 a 14 CBM sin pagar un equipo FCL completo.',
        'Optimal for 1–14 CBM shipments without paying full-container freight.'
      ),
      wiseshipsTip: tr(
        'Calcula W/M (peso vs volumen) al instante y prorratea desconsolidación sin errores.',
        'Compute W/M freight tons instantly and prorate deconsolidation costs accurately.'
      ),
    },
    {
      code: 'Pedimento',
      term: tr('Pedimento Aduanal Mexicano (ANEXO 22)', 'Mexican Customs Entry Declaration (Anexo 22)'),
      categoryKey: 'customs',
      categoryLabel: tr('Aduanas y SAT', 'Customs & SAT'),
      definition: tr(
        'Declaración fiscal oficial ante el SAT que ampara la entrada o salida legal de mercancías en territorio nacional, liquidando IGI, DTA e IVA.',
        'Official SAT customs declaration certifying legal import/export entry into Mexico along with tariff duties (IGI, DTA, IVA).'
      ),
      example: tr(
        'Sin pedimento pagado y validado en SAAI/VUCEM, el contenedor no puede modular en aduana.',
        'Without a paid and SAAI/VUCEM-validated pedimento, cargo cannot clear port inspection modulation.'
      ),
      wiseshipsTip: tr(
        'Guarda pedimentos y COVES en bóveda AWS S3 aislada por empresa con descarga en 1 clic.',
        'Archive pedimentos and COVEs in tenant-isolated AWS S3 storage with 1-click retrieval.'
      ),
    },
    {
      code: tr('Peso Cobrable', 'Chargeable Weight'),
      term: tr('Chargeable Weight (Aéreo / W/M Marítimo)', 'Chargeable Weight (Air 1:6 / Ocean W/M)'),
      categoryKey: 'air_ground',
      categoryLabel: tr('Aéreo y Terrestre', 'Air & Ground'),
      definition: tr(
        'El mayor valor entre el peso bruto real y el peso volumétrico de la carga. En aéreo se divide L×A×H (cm) ÷ 6,000; en LCL marítimo 1 m³ equivale a 1,000 kg.',
        'The greater of actual gross weight and volumetric weight. Air uses L×W×H (cm) ÷ 6,000; parcel uses ÷ 5,000; ocean LCL treats 1 m³ as 1,000 kg.'
      ),
      example: tr(
        'Cajas ligeras pero voluminosas pagan sobre su volumen en lugar de su peso en báscula.',
        'Light, bulky cartons are billed on dimensional volume rather than actual scale weight.'
      ),
      wiseshipsTip: tr(
        'Evita perder margen por sub-cotizar peso volumétrico automatizando la fórmula en el CRM.',
        'Eliminate margin erosion from under-quoted volumetric weight by automating ratios in your CRM.'
      ),
    },
    {
      code: 'Previo',
      term: tr('Reconocimiento Previo e Inspección en Puerto', 'Pre-Clearance Customs Inspection'),
      categoryKey: 'inspections',
      categoryLabel: tr('Inspecciones', 'Inspections'),
      definition: tr(
        'Revisión física y conteo de bultos, etiquetas NOM, series y condición de carga antes de presentar el pedimento definitivo en aduana.',
        'Physical port/warehouse inspection verifying carton counts, NOM compliance labels, serial numbers, and cargo integrity prior to filing customs.'
      ),
      example: tr(
        'Las empresas de inspecciones verifican sellos fiscales y fotografían pallets dañados durante el previo.',
        'Inspection firms verify container seals and photograph damaged pallets on site during the previo.'
      ),
      wiseshipsTip: tr(
        'Módulo dedicado para inspectores con actas fotográficas geolocalizadas en PDF directo en S3.',
        'Dedicated inspector workflow generates geolocated photo PDF reports straight to AWS S3.'
      ),
    },
    {
      code: 'TEU / FEU',
      term: 'Twenty-foot / Forty-foot Equivalent Unit',
      categoryKey: 'maritime',
      categoryLabel: tr('Marítimo y BL', 'Ocean & BL'),
      definition: tr(
        'Unidades estándar de capacidad portuaria: 1 TEU representa un contenedor de 20 pies y 1 FEU representa un contenedor de 40 pies (2 TEUs).',
        'Standard maritime capacity metrics: 1 TEU equals one 20-foot container and 1 FEU equals one 40-foot container (2 TEUs).'
      ),
      example: tr(
        'Un forwarder que mueve 150 contenedores de 40’ al mes opera 300 TEUs mensuales.',
        'A forwarder shipping 150× 40-foot boxes per month moves 300 TEUs.'
      ),
      wiseshipsTip: tr(
        'Visualiza tu volumen mensual en TEUs, contenedores activos y margen promedio por cliente.',
        'Monitor monthly volume in TEUs, active containers, and gross profit per client.'
      ),
    },
    {
      code: 'VUCEM',
      term: 'Ventanilla Única de Comercio Exterior Mexicano',
      categoryKey: 'customs',
      categoryLabel: tr('Aduanas y SAT', 'Customs & SAT'),
      definition: tr(
        'Plataforma digital del Gobierno de México para transmitir e-documents, COVE y trámites aduanales con límites estrictos de tamaño y DPI en PDF.',
        'Mexican government single-window customs portal for transmitting e-documents and COVE files with strict PDF MB size and 300 DPI rules.'
      ),
      example: tr(
        'Los archivos digitalizados para VUCEM no deben exceder límites de MB manteniendo legibilidad en escala de grises.',
        'Scanned customs packets must stay under VUCEM MB caps while remaining sharp in grayscale.'
      ),
      wiseshipsTip: tr(
        'Nuestro Compresor PDF VUCEM reduce expedientes pesados sin comprometer la legibilidad fiscal.',
        'Our built-in VUCEM PDF Compressor shrinks oversized files while keeping seals razor crisp.'
      ),
    },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      const matchCat = category === 'all' || t.categoryKey === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        t.code.toLowerCase().includes(q) ||
        t.term.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [query, category, terms]);

  const handleCopy = (item: GlossaryTerm) => {
    const text = `${item.code} (${item.term}) — ${item.definition} | ${tr('Glosario WiseShips', 'WiseShips Glossary')}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedCode(item.code);
    window.setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <>
      <PageBanner
        word={tr('GLOSARIO', 'GLOSSARY')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: 'Tools', route: 'tools' },
          { label: tr('Glosario Logístico', 'Freight Glossary') },
        ]}
        titleLead={tr('Glosario', 'Freight')}
        titleScribble={tr('Logístico', 'Glossary')}
        lead={tr(
          'Diccionario técnico operativo diseñado para Freight Forwarders, mesas de tráfico, aduanas e inspectores en campo. Domina cada término y aplícalo sin Excel.',
          'Operational reference dictionary built for freight forwarders, traffic desks, customs brokers, and field inspectors. Master every acronym and apply it without Excel.'
        )}
        primaryButton={{
          label: tr('Explorar Términos', 'Browse Terms'),
          anchorId: 'glossary-workspace',
        }}
        secondaryButton={{
          label: tr('Calculadora CBM', 'CBM Calculator'),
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
                {terms.length} {tr('términos', 'terms')}
              </span>
            </div>
            <div className="grid gap-2.5">
              {[
                {
                  c: 'BL / MBL / HBL',
                  d: tr(
                    'Conocimiento de embarque Master y House en marítimo.',
                    'Ocean Master and House Bill of Lading documents.'
                  ),
                },
                {
                  c: 'Carta Porte 3.1',
                  d: tr(
                    'Complemento fiscal CFDI 4.0 conectado con FacturAPI.',
                    'CFDI 4.0 freight tax complement integrated via FacturAPI.'
                  ),
                },
                {
                  c: 'ISO 6346 & Previo',
                  d: tr(
                    'Validación de contenedores e inspección física en puerto.',
                    'Container check-digit validation and port pre-inspection.'
                  ),
                },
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
          <div className="rounded-3xl border border-[#E5E5E0] bg-white p-5 md:p-7 shadow-[0_14px_40px_-24px_rgba(17,17,17,0.14)] mb-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
              <div className="relative flex-1 max-w-2xl">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A73]"
                  aria-hidden="true"
                />
                <label htmlFor="glossarySearch" className="sr-only">
                  {tr('Buscar término logístico o aduanal', 'Search freight or customs term')}
                </label>
                <input
                  id="glossarySearch"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={tr(
                    'Busca un término, Incoterm o sigla (ej. House BL, VUCEM, Carta Porte, CBM, FOB)...',
                    'Search a term, Incoterm, or acronym (e.g. House BL, VUCEM, Carta Porte, CBM, FOB)...'
                  )}
                  className="w-full rounded-full border border-[#DCDCD5] bg-[#FAF9F6] py-3.5 pl-11 pr-5 text-sm font-medium text-[#111111] placeholder:text-[#7A7A73] focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5C56]">
                <span>{tr('Mostrando', 'Showing')}</span>
                <strong className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[#D4FF3F] tabular-nums">
                  {filtered.length}
                </strong>
                <span>{tr('términos técnicos', 'technical terms')}</span>
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                    }}
                    className="ml-1 border-0 bg-transparent text-xs font-bold text-[#111111] underline cursor-pointer"
                  >
                    {tr('Limpiar', 'Clear')}
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={tr('Categorías del glosario', 'Glossary categories')}>
              {categories.map((cat) => {
                const active = category === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.key)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer border ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                        : 'border-[#E2E2DC] bg-[#FAF9F6] text-[#464642] hover:border-[#111111]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#D0D0C8] bg-white p-10 text-center">
              <p className="text-base font-bold text-[#111111] mb-1">
                {tr(`No encontramos definiciones para “${query}”`, `No definitions matched “${query}”`)}
              </p>
              <p className="text-sm text-[#5C5C56] mb-4">
                {tr(
                  'Prueba buscando otra sigla aduanal o borra los filtros activos.',
                  'Try searching another freight acronym or clearing active filters.'
                )}
              </p>
              <button
                type="button"
                className="btn-x btn-x--accent"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
              >
                {tr('Ver todo el glosario', 'View full glossary')}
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
                          {item.categoryLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E0] bg-transparent px-2.5 py-1 text-[11px] font-bold text-[#5C5C56] hover:border-[#111111] hover:text-[#111111] transition cursor-pointer"
                        >
                          {isCopied ? <Check size={12} className="text-[#12A150]" /> : <Copy size={12} />}
                          {isCopied ? tr('Copiado', 'Copied') : tr('Copiar', 'Copy')}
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
                        <strong className="text-[#111111]">
                          {tr('Ejemplo operativo: ', 'Desk example: ')}
                        </strong>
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

          <div className="mt-10 min-w-0 rounded-3xl border border-[#111111] bg-[#111111] text-white p-6 md:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FF3F]/15 border border-[#D4FF3F]/35 px-3 py-1 text-[11px] font-extrabold text-[#D4FF3F] mb-2">
                WISESHIPS TOOLS SUITE
              </span>
              <h3 className="m-0 text-xl md:text-2xl font-bold text-white">
                {tr(
                  'Explora nuestras demás herramientas gratuitas para Freight Forwarders',
                  'Explore our other free utilities built for Freight Forwarders'
                )}
              </h3>
              <p className="m-0 mt-1 text-sm text-white/75">
                {tr(
                  'Cubica embarques LCL/FCL en segundos o prepara expedientes PDF para VUCEM.',
                  'Plan LCL/FCL loads in seconds or shrink customs PDFs to fit VUCEM rules.'
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('tools-cbm-calculator')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4FF3F] px-5 py-3 text-sm font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0"
              >
                <Box size={16} aria-hidden="true" />
                {tr('Calculadora CBM', 'CBM Calculator')}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tools-pdf-compressor')}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-transparent px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition cursor-pointer"
              >
                <FileText size={16} aria-hidden="true" />
                {tr('Compresor PDF VUCEM', 'VUCEM PDF Compressor')}
              </button>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word="CRM"
        kicker={tr(
          'Convierte cada término operativo en flujo automatizado',
          'Turn every freight acronym into an automated workflow'
        )}
        heading={tr(
          'Gestiona BLs, Carta Porte y previos sin hojas de Excel',
          'Manage BLs, Carta Porte, and port inspections without Excel'
        )}
        description={tr(
          'Activa tu plataforma WiseShips hoy o agenda una llamada para automatizar cotizaciones, tracking de contenedores y CFDI 4.0.',
          'Activate your WiseShips workspace today or book a call to automate quoting, ISO 6346 container tracking, and CFDI 4.0 billing.'
        )}
        primaryLabel={tr('Activar Plataforma Hoy', 'Activate Platform Today')}
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel={tr('Agendar Llamada', 'Book a Call')}
        onSecondaryClick={() =>
          onOpenBooking(tr('Reunión operativa: CRM WiseShips desde Glosario', 'Operations Call: WiseShips CRM'))
        }
        perks={[
          tr('Desarrolladores propios', 'In-house engineering'),
          tr('Actualizaciones semanales', 'Weekly releases'),
          tr('Módulos a la medida', 'Custom workflow modules'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Equipo WiseShips · CRM Forwarder', 'WiseShips Team · Forwarder CRM'),
          status: tr('Lun–Vie · 9:00 AM – 3:00 PM CDMX', 'Mon–Fri · 9:00 AM – 3:00 PM CDMX'),
          msg1: tr(
            '¿Tu equipo aún lleva House BL, Carta Porte o previos en Excel?',
            'Does your desk still manage House BLs, Carta Porte, or pre-inspections in Excel?'
          ),
          msgMe: tr(
            'Sí, y nos toma muchísimo tiempo validar cada embarque.',
            'Yes, and validating every shipment dossier takes far too much time.'
          ),
          msg2: tr(
            'Con WiseShips conectas cotizador, seguimiento ISO 6346 y CFDI 4.0 en minutos.',
            'WiseShips unifies quoting, ISO 6346 tracking, and CFDI 4.0 billing in minutes.'
          ),
        }}
        badgeText={tr('DEJAR EXCEL • PROBAR WISESHIPS • ', 'DITCH EXCEL • TRY WISESHIPS • ')}
      />

      <BigMarqueeBanner
        onClick={() =>
          onOpenBooking(tr('Agendar llamada operativa de 45 minutos', 'Schedule a 45-minute operations call'))
        }
      />
    </>
  );
}
