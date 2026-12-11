import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Barcode,
  Boxes,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  Layers,
  LockKeyhole,
  LogIn,
  MapPin,
  PackageCheck,
  Printer,
  Scale,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { IMAGES, type RouteId } from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import { getParcelCarrierLogos } from './ParcelFreightBrands';
import {
  AnimatedCounter,
  BigMarqueeBanner,
  Cta2Banner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface ServiceParcelShippingPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

type HeavyModeTab = 'ltl' | 'ftl-torton' | 'ftl-trailer' | 'parcel';
type PalletFootprint = 'gma' | 'euro';

export function ServiceParcelShippingPage({
  onNavigate,
  onOpenBooking,
  onOpenDetail,
}: ServiceParcelShippingPageProps) {
  const { tr } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const [heavyMode, setHeavyMode] = useState<HeavyModeTab>('ltl');
  const [palletType, setPalletType] = useState<PalletFootprint>('gma');
  const [palletCount, setPalletCount] = useState<number>(6);

  const parcelCarrierLogos = useMemo(() => getParcelCarrierLogos(tr), [tr]);

  const reelItems = [
    {
      icon: Barcode,
      title: 'FedEx Express',
      desc: tr('Guía ZPL 4×6" y recolección', 'ZPL 4×6" labels & pickups'),
      stat: 'Express',
    },
    {
      icon: Truck,
      title: tr('Carga LTL Pallets', 'LTL Pallet Freight'),
      desc: tr('Tarimas consolidadas por ruta', 'Consolidated pallets per lane'),
      stat: 'LTL',
    },
    {
      icon: PackageCheck,
      title: 'Estafeta · DHL',
      desc: tr('Validación CP y cobertura MX', 'Postal validation & MX coverage'),
      stat: 'Parcel',
    },
    {
      icon: Boxes,
      title: tr("FTL Tráiler 48' / 53'", "FTL 48' / 53' Trailers"),
      desc: tr('Cajas secas y unidades dedicadas', 'Dry vans & dedicated trucks'),
      stat: 'FTL',
    },
    {
      icon: Printer,
      title: 'ZPL 4×6" + PDF',
      desc: tr('Impresión térmica y manifiesto', 'Thermal labels & manifests'),
      stat: tr('Bodega', 'Dock'),
    },
    {
      icon: ShieldCheck,
      title: 'Carta Porte 3.1',
      desc: tr('Timbrado CFDI 4.0 y bóveda S3', 'CFDI 4.0 stamping & S3 vault'),
      stat: 'SAT',
    },
    {
      icon: Barcode,
      title: 'FedEx Express',
      desc: tr('Guía ZPL 4×6" y recolección', 'ZPL 4×6" labels & pickups'),
      stat: 'Express',
    },
    {
      icon: Truck,
      title: tr('Carga LTL Pallets', 'LTL Pallet Freight'),
      desc: tr('Tarimas consolidadas por ruta', 'Consolidated pallets per lane'),
      stat: 'LTL',
    },
    {
      icon: Boxes,
      title: tr("FTL Tráiler 48' / 53'", "FTL 48' / 53' Trailers"),
      desc: tr('Cajas secas y unidades dedicadas', 'Dry vans & dedicated trucks'),
      stat: 'FTL',
    },
  ];

  const fleetUnits = [
    {
      unit: tr('Carga Consolidada LTL', 'LTL Consolidated Freight'),
      pallets: tr('1 a 8 pallets', '1 to 8 pallets'),
      payload: '100 kg – 5,000 kg',
      body: tr(
        'Pago por espacio y tarima ocupada (GMA 1.20×1.00 m o Euro 1.20×0.80 m).',
        'Pay strictly for occupied pallet positions (GMA 1.20×1.00 m or Euro 1.20×0.80 m).'
      ),
    },
    {
      unit: tr('Camioneta 3.5 Ton', '3.5-Ton Box Truck'),
      pallets: tr('4 a 6 pallets', '4 to 6 pallets'),
      payload: tr('Hasta 3,500 kg', 'Up to 3,500 kg'),
      body: tr(
        'Entregas urbanas rápidas, última milla corporativa y accesos restringidos.',
        'Fast urban deliveries, corporate last-mile dispatch, and restricted-access docks.'
      ),
    },
    {
      unit: tr('Rabón / Torton FTL', 'FTL Medium Straight Truck'),
      pallets: tr('8 a 14 pallets', '8 to 14 pallets'),
      payload: '8,000 – 16,000 kg',
      body: tr(
        'Unidad cerrada dedicada punto a punto ideal para entregas en CEDIS.',
        'Dedicated enclosed point-to-point truck built for distribution center (CEDIS) drops.'
      ),
    },
    {
      unit: tr("Tráiler Caja Seca 48' y 53'", "48' & 53' Dry Van Trailer"),
      pallets: tr('24 a 26 pallets', '24 to 26 pallets'),
      payload: tr('Hasta 24,000 – 26,000 kg', 'Up to 24,000 – 26,000 kg'),
      body: tr(
        'Servicio FTL dedicado nacional para alto volumen, tarimas y mercancía general.',
        'Dedicated nationwide FTL capacity for high-volume pallets and general industrial cargo.'
      ),
    },
  ];

  const heavyModeDetails: Record<
    HeavyModeTab,
    {
      badge: string;
      title: string;
      desc: string;
      bullets: string[];
      docs: string;
    }
  > = {
    ltl: {
      badge: 'LTL · Less Than Truckload',
      title: tr(
        'Carga consolidada en pallets sin pagar un camión completo',
        'Consolidated pallet shipping without paying for a full trailer'
      ),
      desc: tr(
        'Envía desde 1 tarima hasta lotes parciales compartiendo espacio en unidad terrestre. Controlamos medidas GMA/Euro, estibabilidad, peso bruto y citas de entrega en andén.',
        'Ship from a single pallet up to partial freight loads by sharing linehaul truck space. Manage GMA/Euro footprints, stackability, gross weight, and dock delivery windows.'
      ),
      bullets: [
        tr(
          'Cálculo exacto por tarima GMA (1.20×1.00 m) o Euro Pallet (1.20×0.80 m)',
          'Exact footprint planning for GMA (1.20×1.00 m) or Euro Pallets (1.20×0.80 m)'
        ),
        tr(
          'Registro de altura, emplaye y restricción de carga apilable / no apilable',
          'Height tracking, shrink-wrap validation, and stackable / non-stackable rules'
        ),
        tr(
          'Complemento Carta Porte 3.1 y evidencia fotográfica POD en AWS S3',
          'Carta Porte 3.1 tax compliance and photographic POD stored in AWS S3'
        ),
      ],
      docs: tr(
        'Guía de embarque · Carta Porte 3.1 · Cita de andén · POD en S3',
        'Freight waybill · Carta Porte 3.1 · Dock appointment · S3 POD'
      ),
    },
    'ftl-torton': {
      badge: tr('FTL · Camionetas, Rabón y Torton Dedicado', 'FTL · Dedicated Box & Straight Trucks'),
      title: tr(
        'Unidades dedicadas medianas directas de bodega a CEDIS',
        'Mid-size dedicated trucks direct from warehouse to distribution center'
      ),
      desc: tr(
        'Cuando tu operación requiere viaje directo sin transbordos ni consolidación intermedia: camionetas 3.5t, rabones y tortons exclusivos para tu carga.',
        'When your operation demands direct point-to-point transit with zero cross-docking: exclusive 3.5-ton box trucks and mid-size straight trucks.'
      ),
      bullets: [
        tr(
          'Viaje exclusivo puerta a puerta de 4 a 14 posiciones de pallet',
          'Exclusive door-to-door runs from 4 up to 14 pallet positions'
        ),
        tr(
          'Menor tiempo de tránsito y cero manipulación intermedia de tarimas',
          'Faster transit times with zero intermediate pallet handling'
        ),
        tr(
          'Seguimiento de ruta, placas, operador y folio de entrega en tu portal',
          'Live route tracking, plate numbers, driver assignment, and delivery ID in portal'
        ),
      ],
      docs: tr(
        'Bitácora de operador · Carta Porte 3.1 · Folio de entrega · CFDI 4.0',
        'Driver dispatch log · Carta Porte 3.1 · Delivery folio · CFDI 4.0'
      ),
    },
    'ftl-trailer': {
      badge: tr("FTL · Tráiler Caja Seca 48' y 53'", "FTL · 48' & 53' Dry Van Trailers"),
      title: tr(
        'Transporte pesado en tráiler completo para alto volumen nacional',
        'Full truckload dry van service for high-volume domestic freight'
      ),
      desc: tr(
        'Capacidad de hasta 26 pallets en planta estándar o 24–26 toneladas de carga útil con cajas secas de 48 y 53 pies, plataformas o unidades refrigeradas según ruta.',
        'Carry up to 26 standard pallets or 24–26 metric tons of payload in dedicated 48’ and 53’ dry vans, flatbeds, or reefer trailers per corridor.'
      ),
      bullets: [
        tr(
          'Configuración para circuitos industriales, plantas de manufactura y retail',
          'Configured for industrial circuits, manufacturing plants, and retail CEDIS'
        ),
        tr(
          'Control de sellos de seguridad, ventanas de carga en andén y estadías',
          'Security seal control, dock loading windows, and detention tracking'
        ),
        tr(
          'Conciliación de flete, maniobras y facturación CFDI 4.0 ligada al expediente',
          'Freight rate reconciliation, lumper fees, and CFDI 4.0 linked to the shipment file'
        ),
      ],
      docs: tr(
        'Carta Porte 3.1 · Registro de sello · Evidencia de arribo y descarga POD',
        'Carta Porte 3.1 · Security seal log · Arrival & unloading POD proof'
      ),
    },
    parcel: {
      badge: tr('Paquetería · FedEx, Estafeta y DHL', 'Parcel · FedEx, Estafeta & DHL'),
      title: tr(
        'Guías ZPL 4×6", validación de zona extendida y recolecciones',
        'Thermal ZPL 4×6" labels, extended-zone checks, and carrier pickups'
      ),
      desc: tr(
        'Cotiza y emite guías nacionales o express de FedEx, Estafeta y DHL sin entrar a tres portales distintos, con respaldo automático en AWS S3.',
        'Quote and issue domestic or express labels with FedEx, Estafeta, and DHL without jumping between three carrier portals—automatically archived to AWS S3.'
      ),
      bullets: [
        tr(
          'Detección previa de zonas extendidas por código postal antes de timbrar',
          'Upfront postal-code extended-area check before generating any label'
        ),
        tr(
          'Cálculo automático de peso cobrable (L × A × H) ÷ 5,000 frente a báscula',
          'Automatic chargeable weight calculation (L × W × H) ÷ 5,000 vs scale weight'
        ),
        tr(
          'Impresión térmica Zebra ZPL 4×6" o PDF y recolección con folio en bodega',
          'Native Zebra ZPL 4×6" thermal or PDF output plus scheduled dock pickup ID'
        ),
      ],
      docs: tr(
        'Etiqueta ZPL / PDF · Manifiesto diario · Folio de recolección · POD',
        'ZPL / PDF Label · Daily Manifest · Pickup Confirmation ID · POD'
      ),
    },
  };

  const platformCapabilities = [
    {
      name: tr('Servicio LTL (Less Than Truckload)', 'LTL Service (Less Than Truckload)'),
      stat: 'LTL',
      unit: tr('pallets consolidados', 'consolidated pallets'),
      problem: tr(
        'Pagar fletes completos por enviar solo 2 o 6 tarimas, o cotizar envíos pesados a ciegas por correo.',
        'Overpaying for full trucks when moving only 2–6 pallets, or quoting freight blindly over email.'
      ),
      solution: tr(
        'Coordina envíos terrestres LTL pagando únicamente el espacio de tus pallets con seguimiento y POD en portal.',
        'Dispatch LTL pallet freight paying only for occupied floor space with live tracking and S3 POD.'
      ),
      icon: Boxes,
      variant: 'wide-dark',
      bullets: [
        tr(
          'Apto para 1 a 8 tarimas GMA (1.20×1.00 m) o Euro (1.20×0.80 m)',
          'Ideal for 1–8 GMA (1.20×1.00 m) or Euro (1.20×0.80 m) pallets'
        ),
        tr(
          'Registro de altura, peso bruto, flejado y estibabilidad desde la cotización',
          'Height, gross weight, strapping, and stackability logged from quote stage'
        ),
        tr(
          'Citas de recibo en CEDIS, maniobras y Carta Porte 3.1 en un expediente',
          'CEDIS receiving appointments, accessorials, and Carta Porte 3.1 in one dossier'
        ),
      ],
    },
    {
      name: tr("Servicio FTL (Tráileres 48'/53' y Cajas)", "FTL Service (48'/53' Trailers & Box Trucks)"),
      stat: 'FTL',
      unit: tr('unidad dedicada', 'dedicated truck'),
      problem: tr(
        'Cargas de alto volumen fragmentadas en correos sin control de unidad asignada, sello o ventana de andén.',
        'High-volume FTL dispatches scattered across email threads with no truck ID, seal number, or dock slot tracking.'
      ),
      solution: tr(
        'Asigna camionetas 3.5t, rabón, torton o tráiler caja seca 48’ y 53’ exclusivos puerta a puerta desde /login.',
        'Assign dedicated 3.5t vans, straight trucks, or 48’ & 53’ dry vans door-to-door directly inside /login.'
      ),
      icon: Truck,
      variant: 'lime',
      bullets: [
        tr(
          'Unidades dedicadas: 3.5t, Rabón, Torton y Tráiler Caja Seca 48’ y 53’',
          'Dedicated equipment: 3.5t Box, Straight Truck, and 48’ & 53’ Dry Van Trailers'
        ),
        tr(
          'Cero transbordos: ruta directa de planta a destino con rastreo para cliente',
          'Zero cross-docking: direct plant-to-door run with live client visibility'
        ),
        tr(
          'Control de sellos, operador, placas, estadías y devolución de evidencia POD',
          'Seal numbers, driver details, plates, detention, and POD return tracked end to end'
        ),
      ],
    },
    {
      name: tr('FedEx Express y Nacional', 'FedEx Express & Domestic'),
      stat: 'ZPL',
      unit: tr('guías + recolección', 'labels + pickups'),
      problem: tr(
        'Entrar al portal de FedEx aparte para recapturar direcciones, pesos y solicitar cada recolección.',
        'Logging into a separate FedEx portal to re-key addresses, weights, and pickup slots manually.'
      ),
      solution: tr(
        'Cotiza, emite guías FedEx Express/Nacional en ZPL 4×6" o PDF y confirma recolección con folio en bodega.',
        'Quote and print FedEx Express/Domestic ZPL 4×6" or PDF labels and book warehouse pickups in one screen.'
      ),
      icon: Barcode,
      variant: 'default',
      bullets: [
        tr(
          'Emisión inmediata en formato térmico Zebra ZPL 4×6" y PDF carta',
          'Instant Zebra ZPL 4×6" thermal labels and letter PDF generation'
        ),
        tr(
          'Directorio compartido de clientes y remitentes sin recapturas',
          'Shared sender and consignee address book with zero re-typing'
        ),
        tr(
          'Estatus y prueba de entrega (POD) archivados en bóveda AWS S3',
          'Live tracking status and POD files archived in AWS S3'
        ),
      ],
    },
    {
      name: tr('Estafeta Nacional', 'Estafeta Domestic'),
      stat: 'CP',
      unit: tr('zona y cobertura MX', 'MX zone & coverage'),
      problem: tr(
        'Cargos posteriores de reexpedición por no detectar zonas extendidas antes de despachar el paquete.',
        'Surprise extended-zone surcharges triggered when postal coverage is not verified before shipping.'
      ),
      solution: tr(
        'Validación previa de código postal para Estafeta Terrestre y Día Siguiente con recolección programada.',
        'Upfront postal-code validation for Estafeta Ground & Next Day with scheduled carrier pickup.'
      ),
      icon: MapPin,
      variant: 'default',
      bullets: [
        tr(
          'Comparativa de tránsito y cobertura en corredores industriales MX',
          'Transit time & coverage comparison across Mexican industrial corridors'
        ),
        tr(
          'Alerta temprana de reexpedición o zona extendida antes de emitir',
          'Early warning for extended delivery zones before issuing labels'
        ),
        tr(
          'Historial auditable por usuario, área y RFC en tu cuenta',
          'Auditable shipment history per user, branch, and corporate RFC'
        ),
      ],
    },
    {
      name: tr('DHL Express y Global', 'DHL Express & Global'),
      stat: 'AWB',
      unit: tr('prioridad aérea', 'air priority'),
      problem: tr(
        'Documentación aduanal urgente o refacciones críticas demoradas por portales lentos o falta de retiro.',
        'Urgent customs originals or critical spare parts delayed by slow portals or missed courier pickups.'
      ),
      solution: tr(
        'Emisión prioritaria DHL Domestic & Worldwide centralizada en el expediente operativo de tu cliente.',
        'Priority DHL Domestic & Worldwide label issuance linked straight to your client’s shipment dossier.'
      ),
      icon: PackageCheck,
      variant: 'default',
      bullets: [
        tr(
          'Ideal para documentos originales, muestras y refacciones urgentes',
          'Built for original trade docs, samples, and time-critical spare parts'
        ),
        tr(
          'Ventanas rápidas de recolección en oficina o planta',
          'Rapid pickup scheduling from office or plant floor'
        ),
        tr(
          'Trazabilidad en tiempo real visible para tu equipo y cliente',
          'Live shipment tracking shared with both staff and client'
        ),
      ],
    },
    {
      name: tr('Cajas, Pallets y Cubicación Exacta', 'Cartons, Pallets & Load Math'),
      stat: '÷ 5,000',
      unit: tr('y estiba en tarima', '& pallet planning'),
      problem: tr(
        'Ajustes de tarifa por diferencias entre peso báscula y volumétrico, o rechazos de tarima por altura/medida.',
        'Carrier re-weigh chargebacks from dimensional weight gaps or dock rejections from pallet dimensions.'
      ),
      solution: tr(
        'Calcula peso dimensional en paquetería y superficie de piso para pallets GMA o Euro antes de asignar unidad.',
        'Calculate parcel dimensional weight and GMA/Euro pallet floor footprint before booking equipment.'
      ),
      icon: Scale,
      variant: 'wide',
      bullets: [
        tr(
          'Fórmula dimensional (L×A×H) ÷ 5,000 integrada para paquetes y lotes',
          'Built-in (L×W×H) ÷ 5,000 dimensional weight check for cartons and batches'
        ),
        tr(
          'Verificación de piso ocupado para tarimas GMA (1.20×1.00) y Euro (1.20×0.80)',
          'Floor occupancy checks for GMA (1.20×1.00 m) and Euro (1.20×0.80 m) pallets'
        ),
        tr(
          'Conexión directa con la Calculadora CBM 3D para validar estiba en cajas secas',
          'Direct integration with our 3D CBM Calculator to validate trailer load plans'
        ),
      ],
    },
    {
      name: tr('Impresión Térmica 4×6" y Lotes', 'Thermal 4×6" & Batch Printing'),
      stat: '4×6"',
      unit: tr('ZPL y PDF en lote', 'batch ZPL & PDF'),
      problem: tr(
        'Recortar PDFs tamaño carta a mano en almacén o capturar decenas de guías una por una al distribuir lotes.',
        'Manually cropping letter PDFs in the warehouse or keying dozens of parcel shipments one by one.'
      ),
      solution: tr(
        'Descarga nativa Zebra ZPL 4×6" o PDF en paquete consolidado, con reimpresión 24/7 y manifiesto diario.',
        'Native Zebra ZPL 4×6" or consolidated PDF download with 24/7 reprinting and daily end-of-day manifests.'
      ),
      icon: Printer,
      variant: 'default',
      bullets: [
        tr(
          'Salida directa para impresoras térmicas de almacén Zebra ZPL/EPL',
          'Direct print stream for Zebra ZPL/EPL warehouse thermal printers'
        ),
        tr(
          'Generación masiva para distribución de mercancía nacional',
          'Bulk label batching for domestic distribution runs'
        ),
        tr(
          'Manifiesto de recolección agrupado por transportista',
          'Consolidated driver pickup manifest grouped by carrier'
        ),
      ],
    },
    {
      name: tr('Carta Porte 3.1, CFDI 4.0 y S3', 'Carta Porte 3.1, CFDI 4.0 & S3'),
      stat: 'SAT 3.1',
      unit: tr('resguardo AWS S3', 'AWS S3 vault'),
      problem: tr(
        'Fletes terrestres LTL/FTL y guías de paquetería aisladas sin vincularse a la factura ni al expediente fiscal.',
        'LTL/FTL linehauls and parcel labels disconnected from client billing and tax audit dossiers.'
      ),
      solution: tr(
        'Cada envío terrestre o de paquetería alimenta tu Complemento Carta Porte 3.1, CFDI 4.0 y bóveda S3.',
        'Every parcel label or LTL/FTL dispatch feeds your Carta Porte 3.1, CFDI 4.0 XML, and AWS S3 vault.'
      ),
      icon: ShieldCheck,
      variant: 'default',
      bullets: [
        tr(
          'Timbrado SAT CFDI 4.0 y Carta Porte 3.1 vía FacturAPI sin recaptura',
          'SAT CFDI 4.0 & Carta Porte 3.1 stamping via FacturAPI with zero re-entry'
        ),
        tr(
          'Resguardo cifrado AES-256 en AWS S3 de guías, XML, PDF y POD',
          'AES-256 encrypted AWS S3 archiving of labels, XML, PDF, and PODs'
        ),
        tr(
          'Acceso controlado por roles y RFC corporativo dentro de /login',
          'Role-based and corporate-RFC permission controls inside /login'
        ),
      ],
    },
  ] as const;

  const workflowTabs = [
    {
      id: 'px-1',
      label: tr('Mesa de Tráfico', 'Traffic Desk'),
      icon: Layers,
      icoClass: 'ico--c5',
      heading: tr(
        'Decide entre Paquetería, LTL en pallets o unidad FTL desde una vista',
        'Pick between Parcel, LTL Pallets, or Dedicated FTL from a single view'
      ),
      steps: [
        { icon: LogIn, text: tr('Inicia sesión en /login con tu usuario', 'Sign in at /login with your team role') },
        { icon: Scale, text: tr('Evalúa cajas, peso, pallets GMA/Euro y destino', 'Review cartons, weights, GMA/Euro pallets & lane') },
        { icon: Truck, text: tr('Elige FedEx/Estafeta/DHL, LTL o FTL dedicado', 'Select FedEx/Estafeta/DHL, LTL, or dedicated FTL') },
        { icon: CalendarClock, text: tr('Confirma recolección o cita de andén', 'Confirm carrier pickup or dock slot') },
      ],
      metric: tr('1 Portal', '1 Portal'),
      metricLabel: tr('paquetería y carga pesada unificadas', 'parcel & heavy freight unified'),
      note: tr(
        'Antes: portales separados para paquetes y hojas de Excel para cotizar camiones. Hoy: todo en WiseShips.',
        'Before: isolated parcel portals and Excel sheets for trucks. Today: everything operates inside WiseShips.'
      ),
      ctaLabel: tr('Ir al Login para Operar', 'Go to Login to Operate'),
    },
    {
      id: 'px-2',
      label: tr('Almacén y Andén', 'Warehouse & Dock'),
      icon: Printer,
      icoClass: 'ico--c2',
      heading: tr(
        'Etiquetas ZPL 4×6", folios de recolección y carga ordenada en andén',
        'Thermal ZPL 4×6" labels, pickup IDs, and organized dock loading'
      ),
      steps: [
        { icon: LogIn, text: tr('Accede con perfil de almacén en /login', 'Sign in with warehouse permissions at /login') },
        { icon: Printer, text: tr('Imprime guías ZPL 4×6" o manifiesto LTL/FTL', 'Print ZPL 4×6" labels or LTL/FTL manifest') },
        { icon: Boxes, text: tr('Verifica tarimas, emplaye y orden de estiba', 'Verify pallet wrap, dimensions & load order') },
        { icon: CheckCircle2, text: tr('Registra salida con folio y sello', 'Log departure with confirmation ID & seal') },
      ],
      metric: tr('ZPL + Andén', 'ZPL + Dock'),
      metricLabel: tr('despacho diario sin cuellos de botella', 'daily dispatch without dock bottlenecks'),
      note: tr(
        'Cero recortes de hojas carta ni camiones esperando por falta de folio o manifiesto.',
        'No cutting letter PDFs with scissors and no trucks stalled waiting for paperwork.'
      ),
      ctaLabel: tr('Entrar al Portal de Bodega', 'Open Warehouse Portal'),
    },
    {
      id: 'px-3',
      label: tr('Carga Pesada LTL / FTL', 'Heavy Freight LTL / FTL'),
      icon: Boxes,
      icoClass: 'ico--c4',
      heading: tr(
        'Coordina camionetas 3.5t, torton o tráileres 48’/53’ sin perder trazabilidad',
        'Coordinate 3.5t box trucks, straight trucks, or 48’/53’ trailers with live visibility'
      ),
      steps: [
        { icon: Boxes, text: tr('Define pallets LTL o tipo de unidad FTL', 'Specify LTL pallets or dedicated FTL truck') },
        { icon: MapPin, text: tr('Asigna origen, CEDIS destino y ventana horaria', 'Assign origin, CEDIS drop & time window') },
        { icon: Truck, text: tr('Monitorea tránsito y entrega con placas/operador', 'Monitor transit & delivery with plate/driver ID') },
        { icon: FileText, text: tr('Archiva POD firmado en el expediente S3', 'Archive signed POD into the S3 dossier') },
      ],
      metric: 'LTL + FTL',
      metricLabel: tr('desde 1 tarima hasta tráiler 53’', 'from 1 pallet to a full 53’ trailer'),
      note: tr(
        'Soluciones flexibles para envíos consolidados parciales o viajes dedicados puerta a puerta.',
        'Flexible capacity for partial consolidated runs or dedicated door-to-door truckloads.'
      ),
      ctaLabel: tr('Coordinar Carga en /login', 'Dispatch Freight in /login'),
    },
    {
      id: 'px-4',
      label: tr('Finanzas y Carta Porte', 'Finance & Carta Porte'),
      icon: ShieldCheck,
      icoClass: 'ico--c1',
      heading: tr(
        'Cada guía y flete LTL/FTL respaldado con Carta Porte 3.1 y CFDI 4.0',
        'Every parcel label and LTL/FTL haul backed by Carta Porte 3.1 & CFDI 4.0'
      ),
      steps: [
        { icon: LockKeyhole, text: tr('Control por RFC, usuario y área en /login', 'Access controlled by RFC, role & branch in /login') },
        { icon: FileSpreadsheet, text: tr('Concilia costo proveedor vs tarifa al cliente', 'Match carrier cost against client sell rate') },
        { icon: ShieldCheck, text: tr('Genera Carta Porte 3.1 y CFDI 4.0 (FacturAPI)', 'Stamp Carta Porte 3.1 & CFDI 4.0 (FacturAPI)') },
        { icon: FileText, text: tr('Resguarda XML, PDF, guías y POD en AWS S3', 'Archive XML, PDF, labels & PODs in AWS S3') },
      ],
      metric: 'CFDI + 3.1',
      metricLabel: tr('auditoría fiscal y expediente completo', 'tax compliance & complete audit trail'),
      note: tr(
        'Olvídate de guías de paquetería o maniobras de andén que se pagan sin refacturar.',
        'Never lose track of unbilled courier labels or dock accessorial charges again.'
      ),
      ctaLabel: tr('Iniciar Sesión Corporativa', 'Corporate Portal Sign-In'),
    },
  ];

  const currentTab = workflowTabs[activeTab];
  const currentHeavy = heavyModeDetails[heavyMode];

  const fleetRecommendation = useMemo(() => {
    const areaPerPallet = palletType === 'gma' ? 1.2 : 0.96;
    const totalFloorSqm = palletCount * areaPerPallet;

    let unit = tr('LTL · Carga Consolidada por Tarima', 'LTL · Consolidated Pallet Freight');
    let note = tr(
      'Conviene embarcar en LTL pagando únicamente por espacio de tarimas sin contratar unidad completa.',
      'Best shipped via LTL, paying only for occupied pallet positions instead of a full truck.'
    );

    if (palletCount >= 18) {
      unit = tr("FTL · Tráiler Caja Seca 48' / 53'", "FTL · 48' / 53' Dry Van Trailer");
      note = tr(
        'Capacidad de planta completa en tráiler dedicado puerta a puerta sin transbordos.',
        'Full plant-volume capacity in a dedicated door-to-door trailer with zero transfers.'
      );
    } else if (palletCount >= 9) {
      unit = tr('FTL · Camión Rabón o Torton Dedicado', 'FTL · Dedicated Medium Straight Truck');
      note = tr(
        'Volumen ideal para unidad dedicada mediana (8 a 14 pallets) directo a bodega o CEDIS.',
        'Optimal volume for a mid-size dedicated truck (8–14 pallets) direct to warehouse or CEDIS.'
      );
    } else if (palletCount >= 5) {
      unit = tr('LTL o Camioneta 3.5 Ton Dedicada', 'LTL or Dedicated 3.5-Ton Box Truck');
      note = tr(
        'Puedes operar en LTL consolidado o contratar unidad 3.5t exclusiva si la entrega es urgente.',
        'Ship LTL consolidated or book an exclusive 3.5t box truck when transit is time-critical.'
      );
    }

    return {
      dims: palletType === 'gma' ? '1.20 × 1.00 m' : '1.20 × 0.80 m',
      totalFloorSqm: totalFloorSqm.toFixed(1),
      unit,
      note,
    };
  }, [palletCount, palletType, tr]);

  return (
    <>
      {/* ===== 1. HERO NATIVO DE PLATAFORMA (PageBanner) ===== */}
      <PageBanner
        word={tr('CARGA', 'FREIGHT')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Plataforma', 'Platform'), route: 'service-document-processing' },
          { label: tr('Paquetería, Pallets, LTL y FTL', 'Parcel, Pallets, LTL & FTL') },
        ]}
        titleLead={tr('Paquetería, LTL y', 'Parcel, LTL &')}
        titleScribble={tr('FTL en tu portal', 'FTL in one portal')}
        lead={tr(
          'Emite guías FedEx, Estafeta y DHL en formato térmico ZPL 4×6” y coordina nuestro Servicio de Envío de Carga Pesada LTL y FTL con tarimas, rabones, torton y tráileres caja seca desde tu sesión en /login.',
          'Generate FedEx, Estafeta, and DHL ZPL 4×6” thermal labels and coordinate Heavy Freight LTL & FTL—pallets, 3.5t box trucks, straight trucks, and 48’/53’ dry van trailers—right from /login.'
        )}
        primaryButton={{
          label: tr('Ir al Login para Operar', 'Go to Login to Operate'),
          onClick: () => onNavigate('login'),
          icon: <LogIn size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: tr('Explorar LTL y FTL', 'Explore LTL & FTL'),
          onClick: () =>
            document.getElementById('carga-pesada')?.scrollIntoView({ behavior: 'smooth' }),
          icon: <ArrowRight size={18} aria-hidden="true" />,
        }}
        trustHighlight={tr('Paquetería + Terrestre', 'Parcel + Ground Freight')}
        trustText={tr(
          'FedEx · Estafeta · DHL · Pallets LTL · Tráileres y Cajas FTL',
          'FedEx · Estafeta · DHL · LTL Pallets · FTL Trailers & Box Trucks'
        )}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--reel reveal d-2" aria-hidden="true">
            <div className="reel">
              <div className="reel__head">
                <b>{tr('Módulo Terrestre · /login', 'Ground & Parcel Module · /login')}</b>
                <span>Parcel · LTL · FTL</span>
              </div>
              <div className="reel__window">
                <span className="reel__frame" />
                <ul className="reel__track">
                  {reelItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <li key={idx}>
                        <span className="reel__ico">
                          <Icon size={18} />
                        </span>
                        <span>
                          <b>{item.title}</b>
                          {item.desc}
                        </span>
                        <em>{item.stat}</em>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <span className="pbv__note pbv__note--reel">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              {tr('guías, LTL y tráileres', 'labels, LTL & trailers')}
              <br />
              {tr('desde /login', 'inside /login')}
            </span>
          </div>
        }
      />

      {/* ===== 2. PAQUETERÍAS INTEGRALES + SOLUCIONES TERRESTRES LTL / FTL ===== */}
      <section className="sec sec--surface" id="carriers-y-flota">
        <div className="wrap min-w-0">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <PackageCheck size={14} aria-hidden="true" />
                {tr('Cobertura de Paquetería y Flota Terrestre', 'Parcel Coverage & Ground Fleet')}
              </span>
              <h2>
                {tr('Tres paqueterías express y', 'Three express carriers and')}{' '}
                <span className="serif">{tr('carga pesada LTL / FTL', 'heavy LTL / FTL freight')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Centraliza tus entregas desde un sobre o caja con guía ZPL hasta pallets consolidados LTL y tráileres dedicados FTL con Carta Porte 3.1 y respaldo en AWS S3.',
                'Centralize deliveries from a single envelope or ZPL-labeled carton up to consolidated LTL pallets and dedicated FTL trailers with Carta Porte 3.1 and AWS S3 archiving.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-5 min-w-0">
            <div className="rounded-3xl border border-[#E2E2DA] bg-white p-6 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#ECECE6]">
                <strong className="text-sm font-extrabold uppercase tracking-wider text-[#111111]">
                  {tr('Paquetería Express y Nacional', 'Express & Domestic Parcel')}
                </strong>
                <span className="text-xs font-bold text-[#6A8F00]">
                  {tr('ZPL 4×6" · PDF · Recolecciones', 'ZPL 4×6" · PDF · Pickups')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                {parcelCarrierLogos.map((brand) => (
                  <div
                    key={brand.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#ECECE6] bg-[#FAF9F6] p-4 min-h-[124px]"
                  >
                    <div className="mb-3 flex items-center">{brand.renderLogo()}</div>
                    <div>
                      <strong className="block text-xs font-bold text-[#111111] mb-0.5">{brand.scope}</strong>
                      <span className="block text-[11px] text-[#55554F]">{brand.services}</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="m-0 text-xs text-[#55554F] leading-relaxed">
                {tr(
                  'Compara tiempos y tarifas en una pantalla, valida cobertura de código postal y genera lotes masivos de etiquetas térmicas sin abrir tres portales externos.',
                  'Compare transit speeds and rates on one screen, validate postal-code coverage upfront, and batch-print thermal labels without opening three external carrier portals.'
                )}
              </p>
            </div>

            <div className="rounded-3xl border border-[#111111] bg-[#111111] text-white p-6 flex flex-col justify-between min-w-0">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/15">
                  <strong className="text-sm font-extrabold uppercase tracking-wider text-[#D4FF3F]">
                    {tr(
                      'Servicio de Envío de Carga Pesada: LTL y FTL',
                      'Heavy Freight Shipping Service: LTL & FTL'
                    )}
                  </strong>
                  <Truck size={18} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                </div>

                <p className="text-sm text-white/90 leading-relaxed mb-5">
                  {tr('Ofrecemos soluciones especializadas en envíos', 'We provide specialized ground shipping solutions across')}{' '}
                  <strong className="text-[#D4FF3F]">LTL (Less Than Truckload)</strong>{' '}
                  {tr('y', 'and')}{' '}
                  <strong className="text-[#D4FF3F]">FTL (Full Truckload)</strong>{' '}
                  {tr(
                    'para adaptarnos a las necesidades específicas de tu negocio: desde tarimas consolidadas hasta tráileres caja seca 48’ y 53’.',
                    'tailored to your exact freight volume—from consolidated pallets up to dedicated 48’ and 53’ dry van trailers.'
                  )}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <strong className="block text-sm font-extrabold text-[#D4FF3F] mb-1">
                      {tr('LTL · Tarimas Consolidadas', 'LTL · Consolidated Pallets')}
                    </strong>
                    <p className="m-0 text-white/75 leading-relaxed">
                      {tr(
                        'Para cargas parciales de 1 a 8 pallets GMA o Euro sin contratar una unidad completa.',
                        'Designed for partial loads of 1 to 8 GMA or Euro pallets without hiring a full truck.'
                      )}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <strong className="block text-sm font-extrabold text-white mb-1">
                      {tr('FTL · Tráileres y Unidades', 'FTL · Trailers & Dedicated Trucks')}
                    </strong>
                    <p className="m-0 text-white/75 leading-relaxed">
                      {tr(
                        'Camionetas 3.5t, rabón, torton y tráiler caja seca 48’ / 53’ exclusivos puerta a puerta.',
                        'Exclusive door-to-door 3.5t box trucks, straight trucks, and 48’ / 53’ dry van trailers.'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-white/70">
                  {tr('Citas en andén · Maniobras · Carta Porte 3.1', 'Dock windows · Accessorials · Carta Porte 3.1')}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D4FF3F] bg-transparent border-0 p-0 cursor-pointer hover:underline"
                >
                  {tr('Cotizar carga en /login', 'Quote freight in /login')}
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. SERVICIO DE ENVÍO DE CARGA PESADA: LTL, FTL, PALLETS Y PAQUETERÍA ===== */}
      <section className="sec" id="carga-pesada">
        <div className="wrap min-w-0">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Boxes size={14} aria-hidden="true" />
                {tr('Carga Pesada LTL · FTL y Pallets', 'Heavy Freight LTL · FTL & Pallets')}
              </span>
              <h2>
                {tr('Unidades, cajas secas y', 'Dedicated trucks, dry vans &')}{' '}
                <span className="serif">{tr('tarimas bajo control', 'pallets under control')}</span>
                <HeadNote text={tr('elige modalidad', 'choose mode')} />
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Ofrecemos soluciones especializadas en envíos LTL (Less Than Truckload) y FTL (Full Truckload) para adaptarnos a las necesidades específicas de tu negocio, integradas con paquetería express en el mismo panel.',
                'Specialized LTL (Less Than Truckload) and FTL (Full Truckload) shipping tailored to your business needs, unified alongside express parcel carriers in the same workspace.'
              )}
            </p>
          </div>

          <div className="mb-7 grid grid-cols-1 md:grid-cols-3 gap-5 min-w-0">
            <figure className="m-0 rounded-3xl border border-[#E2E2DA] bg-white overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={IMAGES.parcelExpressDispatch}
                  alt={tr(
                    'Estación de despacho de paquetería express con impresora térmica de etiquetas ZPL 4x6 y cajas listas para recolección',
                    'Express parcel dispatch station with ZPL 4x6 thermal printer and outbound boxes ready for pickup'
                  )}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6A8F00] mb-1">
                  {tr('Paquetería · ZPL 4×6" y PDF', 'Parcel · ZPL 4×6" & PDF')}
                </span>
                <strong className="block text-sm font-bold text-[#111111] mb-1">
                  {tr('FedEx, Estafeta y DHL en un flujo', 'FedEx, Estafeta & DHL in one flow')}
                </strong>
                <span className="block text-xs text-[#55554F]">
                  {tr(
                    'Validación previa de zona extendida, peso cobrable y recolección con folio en bodega.',
                    'Upfront extended-zone checks, chargeable weight calculation, and warehouse pickup IDs.'
                  )}
                </span>
              </figcaption>
            </figure>

            <figure className="m-0 rounded-3xl border border-[#E2E2DA] bg-white overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={IMAGES.ltlPalletsWarehouse}
                  alt={tr(
                    'Almacén de consolidación LTL con tarimas industriales emplayadas organizadas en carriles de carga',
                    'LTL consolidation warehouse staging stretch-wrapped industrial pallets in loading lanes'
                  )}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6A8F00] mb-1">
                  {tr('Carga Consolidada · LTL', 'Consolidated Freight · LTL')}
                </span>
                <strong className="block text-sm font-bold text-[#111111] mb-1">
                  {tr('Tarimas GMA y Euro por espacio ocupado', 'GMA & Euro pallets priced by space')}
                </strong>
                <span className="block text-xs text-[#55554F]">
                  {tr(
                    'Envía desde 1 tarima con control de estiba, citas en andén y Complemento Carta Porte 3.1.',
                    'Ship from 1 pallet up with stackability rules, dock appointments, and Carta Porte 3.1.'
                  )}
                </span>
              </figcaption>
            </figure>

            <figure className="m-0 rounded-3xl border border-[#E2E2DA] bg-white overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={IMAGES.trailerFtlFleet}
                  alt={tr(
                    'Tractocamión con caja seca de 53 pies para servicio de carga pesada dedicada FTL',
                    'Tractor trailer with 53-foot dry van for dedicated heavy FTL shipping'
                  )}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6A8F00] mb-1">
                  {tr('Carga Completa · FTL', 'Full Truckload · FTL')}
                </span>
                <strong className="block text-sm font-bold text-[#111111] mb-1">
                  {tr("Tráileres 48'/53', Tortón y 3.5t", "48'/53' Trailers, Straight Trucks & 3.5t")}
                </strong>
                <span className="block text-xs text-[#55554F]">
                  {tr(
                    'Unidades cerradas dedicadas puerta a puerta con sellos, operador asignado y POD en S3.',
                    'Dedicated door-to-door enclosed units with security seals, assigned drivers, and S3 PODs.'
                  )}
                </span>
              </figcaption>
            </figure>
          </div>

          <div
            className="mb-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label={tr('Modalidades de carga pesada y paquetería', 'Heavy freight and parcel modes')}
          >
            {(
              [
                ['ltl', tr('LTL · Pallets Consolidados', 'LTL · Consolidated Pallets')],
                ['ftl-torton', tr('FTL · Rabón y Torton', 'FTL · Medium Straight Trucks')],
                ['ftl-trailer', tr("FTL · Tráiler Caja Seca 48' / 53'", "FTL · 48' / 53' Dry Van Trailer")],
                ['parcel', tr('Paquetería · ZPL 4×6"', 'Parcel · ZPL 4×6"')],
              ] as Array<[HeavyModeTab, string]>
            ).map(([id, label]) => {
              const active = heavyMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setHeavyMode(id)}
                  className={`rounded-full px-4 py-2.5 text-xs font-extrabold transition cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                      : 'border-[#DCDCD4] bg-white text-[#55554F] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start min-w-0">
            <div className="rounded-3xl border border-[#E2E2DA] bg-white p-6 min-w-0">
              <div className="mb-5 overflow-hidden rounded-2xl border border-[#E2E2DA] bg-[#FAF9F6]">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={
                      heavyMode === 'parcel'
                        ? IMAGES.parcelExpressDispatch
                        : heavyMode === 'ltl'
                          ? IMAGES.ltlPalletsWarehouse
                          : heavyMode === 'ftl-torton'
                            ? IMAGES.customsWarehouse
                            : IMAGES.trailerFtlFleet
                    }
                    alt={currentHeavy.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E2DA] bg-white px-4 py-3 text-xs">
                  <strong className="font-bold text-[#111111]">{currentHeavy.badge}</strong>
                  <span className="font-mono text-[11px] font-semibold text-[#55554F]">
                    {tr('Operación supervisada desde /login', 'Managed end-to-end in /login')}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E2DA] bg-[#FAF9F6] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <strong className="text-sm font-extrabold text-[#111111]">
                    {tr('Calculador Rápido de Pallets (LTL vs Unidad FTL)', 'Quick Pallet Estimator (LTL vs Dedicated FTL)')}
                  </strong>
                  <span className="text-xs font-mono font-bold text-[#6A8F00] tabular-nums">
                    {tr('Tarima', 'Pallet')} {fleetRecommendation.dims}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="pallet-footprint" className="block text-xs font-bold text-[#55554F] mb-1.5">
                      {tr('Tipo de tarima / pallet', 'Pallet footprint standard')}
                    </label>
                    <select
                      id="pallet-footprint"
                      value={palletType}
                      onChange={(e) => setPalletType(e.target.value as PalletFootprint)}
                      className="w-full rounded-xl border border-[#DCDCD4] bg-white px-3 py-2 text-xs font-bold text-[#111111]"
                    >
                      <option value="gma">
                        {tr('Tarima GMA Americana (1.20 × 1.00 m)', 'GMA North American Pallet (1.20 × 1.00 m)')}
                      </option>
                      <option value="euro">
                        {tr('Euro Pallet EPAL (1.20 × 0.80 m)', 'Euro Pallet EPAL (1.20 × 0.80 m)')}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="pallet-qty-range" className="block text-xs font-bold text-[#55554F] mb-1.5">
                      {tr('Cantidad de tarimas', 'Pallet count')} ({palletCount})
                    </label>
                    <input
                      id="pallet-qty-range"
                      type="range"
                      min={1}
                      max={26}
                      value={palletCount}
                      onChange={(e) => setPalletCount(Number(e.target.value))}
                      className="w-full accent-[#111111] cursor-pointer mt-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-[0.42fr_0.58fr] gap-3 rounded-xl border border-[#E2E2DA] bg-white p-3.5">
                  <div>
                    <span className="block text-[11px] font-semibold text-[#55554F]">
                      {tr('Superficie en plataforma', 'Floor deck footprint')}
                    </span>
                    <strong className="text-lg font-extrabold text-[#111111] tabular-nums">
                      {fleetRecommendation.totalFloorSqm} m²
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold text-[#6A8F00]">
                      {tr('Modalidad recomendada', 'Recommended mode')}
                    </span>
                    <strong className="block text-xs font-extrabold text-[#111111] mt-0.5">
                      {fleetRecommendation.unit}
                    </strong>
                  </div>
                </div>
                <p className="m-0 mt-2.5 text-xs text-[#55554F]">{fleetRecommendation.note}</p>
              </div>
            </div>

            <div className="grid gap-5 min-w-0">
              <div className="rounded-3xl border border-[#111111] bg-[#111111] text-white p-6 md:p-7">
                <span className="block text-xs font-extrabold uppercase tracking-wider text-[#D4FF3F] mb-2">
                  {currentHeavy.badge}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white leading-snug mb-3">{currentHeavy.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed mb-5">{currentHeavy.desc}</p>

                <ul className="grid gap-2.5 mb-5 text-xs text-white/90">
                  {currentHeavy.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5"
                    >
                      <CheckCircle2 size={15} className="text-[#D4FF3F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className="m-0 mb-5 text-[11px] font-mono text-white/70 border-t border-white/15 pt-3">
                  {tr('Respaldo documental:', 'Document trail:')} {currentHeavy.docs}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FF3F] px-5 py-3 text-xs font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0 whitespace-nowrap"
                  >
                    {tr('Operar en /login', 'Operate in /login')}
                    <LogIn size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(
                        `${tr('Cotización y flujo', 'Quote & dispatch flow')} ${currentHeavy.badge}`
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-transparent px-4 py-3 text-xs font-bold text-white hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
                  >
                    {tr('Agendar Diagnóstico 45 min', 'Book 45-Min Diagnostic')}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E2DA] bg-white p-5">
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#ECECE6]">
                  <strong className="text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                    {tr('Estándar de Pallets Soportados (LTL / FTL)', 'Supported Pallet Standards (LTL / FTL)')}
                  </strong>
                  <span className="text-xs font-semibold text-[#6A8F00]">GMA &amp; Euro EPAL</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-2xl border border-[#ECECE6] bg-[#FAF9F6] p-4">
                    <strong className="block text-sm font-extrabold text-[#111111] mb-1">
                      {tr('Tarima GMA / Americana', 'GMA / North American Pallet')}
                    </strong>
                    <span className="block font-mono font-bold text-[#6A8F00] mb-1.5">
                      {tr('1.20 × 1.00 m · 1.20 m² base', '1.20 × 1.00 m · 1.20 m² deck')}
                    </span>
                    <p className="m-0 text-[#55554F] leading-relaxed">
                      {tr(
                        'Estándar en México y Norteamérica. 4 entradas para montacargas, compatible con racks y cajas secas de 48’ y 53’.',
                        'Standard across Mexico & US corridors. 4-way forklift entry compatible with racks and 48’/53’ dry vans.'
                      )}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#ECECE6] bg-[#FAF9F6] p-4">
                    <strong className="block text-sm font-extrabold text-[#111111] mb-1">
                      Euro Pallet (EPAL)
                    </strong>
                    <span className="block font-mono font-bold text-[#6A8F00] mb-1.5">
                      {tr('1.20 × 0.80 m · 0.96 m² base', '1.20 × 0.80 m · 0.96 m² deck')}
                    </span>
                    <p className="m-0 text-[#55554F] leading-relaxed">
                      {tr(
                        'Ideal para mercancía importada tratada ISPM-15. Control de altura, flejado y estibabilidad en andén.',
                        'Built for ISPM-15 heat-treated imports with strict height, strapping, and dock stackability checks.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-[#E2E2DA] bg-white p-6 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#ECECE6]">
              <div>
                <h3 className="text-base font-extrabold text-[#111111] m-0">
                  {tr('Unidades y Capacidades para Carga Pesada (LTL y FTL)', 'Heavy Freight Fleet & Capacities (LTL & FTL)')}
                </h3>
                <p className="m-0 text-xs text-[#55554F]">
                  {tr(
                    'Opciones flexibles desde envíos consolidados en tarimas hasta tráileres caja seca 48’ y 53’.',
                    'Flexible truckload options scaling from consolidated LTL pallets up to 48’ and 53’ dry van trailers.'
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('tools-cbm-calculator')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDCD4] bg-[#FAF9F6] px-4 py-2 text-xs font-bold text-[#111111] hover:border-[#111111] transition cursor-pointer whitespace-nowrap"
              >
                {tr('Abrir Calculadora CBM 3D', 'Open 3D CBM Calculator')}
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E2E2DA] text-[#55554F]">
                    <th className="py-2.5 pr-4 font-bold">{tr('Modalidad / Unidad', 'Mode / Equipment')}</th>
                    <th className="py-2.5 px-4 font-bold">{tr('Capacidad en Pallets', 'Pallet Capacity')}</th>
                    <th className="py-2.5 px-4 font-bold">{tr('Carga Útil Aprox.', 'Approx. Payload')}</th>
                    <th className="py-2.5 pl-4 font-bold">{tr('Aplicación Operativa', 'Operational Fit')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECECE6] text-[#111111] tabular-nums">
                  {fleetUnits.map((row) => (
                    <tr key={row.unit}>
                      <td className="py-3 pr-4 font-extrabold whitespace-nowrap">{row.unit}</td>
                      <td className="py-3 px-4 font-semibold whitespace-nowrap text-[#6A8F00]">{row.pallets}</td>
                      <td className="py-3 px-4 font-mono whitespace-nowrap">{row.payload}</td>
                      <td className="py-3 pl-4 text-[#55554F]">{row.body}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. CAPACIDADES DEL MÓDULO (.indy) ===== */}
      <section className="sec sec--surface" id="carriers-capabilities">
        <div className="wrap min-w-0">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                {tr('Cobertura Paquetería, Pallets y Flota', 'Parcel, Pallet & Fleet Coverage')}
              </span>
              <h2>
                {tr('Todo lo que resuelve el módulo', 'Everything the module handles')}{' '}
                <span className="serif">{tr('dentro de /login', 'inside /login')}</span>
                <HeadNote text={tr('haz clic para detalle', 'click for details')} />
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Haz clic sobre cualquier tarjeta para revisar cómo eliminamos la operación fragmentada en paquetería express y transporte pesado LTL / FTL.',
                'Click any capability card to inspect how we eliminate fragmented express parcel portals and manual LTL / FTL dispatch.'
              )}
            </p>
          </div>

          <div className="indy">
            {platformCapabilities.map((cap, idx) => {
              const Icon = cap.icon;
              const modClass =
                cap.variant === 'wide-dark'
                  ? ' indy__card--wide indy__card--dark'
                  : cap.variant === 'lime'
                    ? ' indy__card--lime'
                    : cap.variant === 'wide'
                      ? ' indy__card--wide'
                      : '';
              const delay = idx % 3 === 1 ? ' d-1' : idx % 3 === 2 ? ' d-2' : '';

              return (
                <button
                  key={cap.name}
                  type="button"
                  className={`indy__card${modClass} reveal${delay} text-left cursor-pointer`}
                  onClick={() =>
                    onOpenDetail({
                      tag: `${tr('Transporte y Paquetería', 'Parcel & Ground Freight')} · ${cap.name}`,
                      title: `${cap.name} (${cap.stat} · ${cap.unit})`,
                      summary: `${cap.problem} ${cap.solution}`,
                      bullets: [...cap.bullets],
                    })
                  }
                >
                  <span className="indy__bg" aria-hidden="true">
                    <Icon size={120} />
                  </span>
                  <span className="indy__ico">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="indy__res">
                    <b>{cap.stat}</b>
                    {cap.unit}
                  </span>
                  <span className="indy__name">{cap.name}</span>
                  <span className="indy__ps">
                    <span className="indy__p">
                      <em>{tr('Sin módulo', 'Without module')}</em>
                      {cap.problem}
                    </span>
                    <span className="indy__s">
                      <em>{tr('En WiseShips (/login)', 'In WiseShips (/login)')}</em>
                      {cap.solution}
                    </span>
                  </span>
                  <span className="indy__go" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              className="indy__card indy__card--ask reveal d-3 text-left cursor-pointer"
              onClick={() => onNavigate('login')}
            >
              <span className="indy__plus" aria-hidden="true">
                <LogIn size={24} />
              </span>
              <span className="indy__name">{tr('Operar Paquetería y LTL / FTL', 'Operate Parcel & LTL / FTL')}</span>
              <span className="indy__asktxt">
                {tr(
                  'Inicia sesión en WiseShips para emitir guías ZPL/PDF, validar zonas extendidas y coordinar carga paletizada LTL o tráileres FTL.',
                  'Sign in to WiseShips to generate ZPL/PDF labels, validate extended zones, and dispatch palletized LTL or FTL trailers.'
                )}
              </span>
              <span className="indy__asklink">
                {tr('Ir al Login ahora', 'Go to Login now')}
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5 min-w-0">
            <div className="rounded-3xl border border-[#E2E2DA] bg-white p-6 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E5E5DD]">
                <strong className="text-sm font-bold text-[#111111]">
                  {tr('Portales dispersos y cotización manual en Excel', 'Scattered portals & manual Excel quoting')}
                </strong>
                <span className="text-xs font-bold text-[#D92D20]">{tr('Sin control', 'Fragmented')}</span>
              </div>
              <div className="grid gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-[#FFF8F8] px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    {tr(
                      'Recaptura en portales de FedEx, Estafeta y DHL sin detectar reexpedición',
                      'Re-typing across FedEx, Estafeta & DHL portals with surprise extended-zone fees'
                    )}
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">{tr('Sobrecosto', 'Cost leak')}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-[#FFF8F8] px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    {tr(
                      'Envío de tarimas sin validar medida GMA/Euro ni confirmar cita en andén',
                      'Shipping pallets without checking GMA/Euro sizing or confirming dock slots'
                    )}
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">{tr('Rechazo CEDIS', 'Dock rejection')}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F2D0D0] bg-[#FFF8F8] px-3.5 py-2.5">
                  <span className="font-semibold text-[#111111]">
                    {tr(
                      'Unidades FTL y Carta Porte 3.1 desconectadas de la factura al cliente',
                      'FTL linehauls & Carta Porte 3.1 disconnected from final client invoicing'
                    )}
                  </span>
                  <span className="font-bold text-[#D92D20] shrink-0">{tr('Sin respaldo', 'Unreconciled')}</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#111111] bg-[#111111] text-white p-6 min-w-0">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/15">
                <strong className="text-sm font-bold text-white">
                  {tr('Misma operación unificada dentro de WiseShips (/login)', 'Same workflow unified inside WiseShips (/login)')}
                </strong>
                <span className="text-xs font-bold text-[#D4FF3F]">{tr('Todo centralizado', 'Unified platform')}</span>
              </div>
              <div className="grid gap-2.5 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    {tr(
                      'Guías ZPL 4×6" / PDF + validación previa de CP y recolección con folio',
                      'ZPL 4×6" / PDF labels + upfront postal check & pickup confirmation ID'
                    )}
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">{tr('3 carriers', '3 carriers')}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    {tr(
                      "Servicio LTL en tarimas GMA / Euro o unidades FTL 3.5t, Tortón y Tráiler 53'",
                      "LTL GMA / Euro pallets or dedicated FTL 3.5t, straight trucks & 53' trailers"
                    )}
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">{tr('LTL y FTL', 'LTL & FTL')}</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5">
                  <span className="font-semibold text-white">
                    {tr(
                      'Carta Porte 3.1, CFDI 4.0 y evidencia POD archivados en bóveda AWS S3',
                      'Carta Porte 3.1, CFDI 4.0 XML & signed POD archived in AWS S3 vault'
                    )}
                  </span>
                  <span className="font-bold text-[#D4FF3F] shrink-0">{tr('Auditado', 'Audit-ready')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. EXPLORADOR DE FLUJO POR ÁREA (/login) ===== */}
      <section className="sec" id="parcel-workflow">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <LockKeyhole size={14} aria-hidden="true" />
                {tr('Operación Autenticada en Portal', 'Authenticated Portal Execution')}
              </span>
              <h2>
                {tr('Así opera cada área', 'How every desk runs')}{' '}
                <span className="serif">{tr('dentro de /login', 'inside /login')}</span>
                <HeadNote text={tr('elige un perfil', 'pick a role')} />
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Selecciona un rol para revisar cómo se coordinan paqueterías express, pallets LTL y unidades dedicadas FTL en la misma plataforma.',
                'Select a role to see how express parcels, LTL pallets, and dedicated FTL trucks run together on one platform.'
              )}
            </p>
          </div>

          <div className="uxp reveal">
            <div
              className="uxp__tabs"
              role="tablist"
              aria-label={tr('Perfiles del módulo terrestre y paquetería', 'Ground and parcel module roles')}
            >
              {workflowTabs.map((tab, idx) => {
                const Icon = tab.icon;
                const isSelected = idx === activeTab;
                return (
                  <button
                    key={tab.id}
                    className={`uxp__tab${isSelected ? ' is-active' : ''}`}
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-controls={tab.id}
                    onClick={() => setActiveTab(idx)}
                  >
                    <span className={`ico ${tab.icoClass}`}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="uxp__panel" id={currentTab.id} role="tabpanel" aria-labelledby={`tab-${currentTab.id}`}>
              <div className="uxp__flow">
                <h3>{currentTab.heading}</h3>
                <ol className="chain chain--4">
                  {currentTab.steps.map((s) => {
                    const StepIcon = s.icon;
                    return (
                      <li key={s.text}>
                        <span className="ic" aria-hidden="true">
                          <StepIcon size={18} />
                        </span>
                        {s.text}
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="uxp__result">
                <span>{tr('Ventaja en portal', 'Portal advantage')}</span>
                <b>{currentTab.metric}</b>
                <p>
                  <strong>{currentTab.metricLabel}</strong>
                  <br />
                  {currentTab.note}
                </p>
                <button
                  type="button"
                  className="link-x border-0 bg-transparent cursor-pointer"
                  onClick={() => onNavigate('login')}
                >
                  {currentTab.ctaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. CIFRAS DE COBERTURA OPERATIVA ===== */}
      <section className="sec pb-0" aria-label={tr('Resumen de modalidades terrestres y paquetería', 'Ground and parcel summary')}>
        <div className="wrap">
          <div className="nums reveal">
            <span className="nums__word" aria-hidden="true">
              {tr('FLOTA', 'FLEET')}
            </span>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--icons" aria-hidden="true">
                <span className="nchip">
                  <Barcode size={16} />
                </span>
                <span className="nchip">
                  <Truck size={16} />
                </span>
                <span className="nchip">
                  <PackageCheck size={16} />
                </span>
                <span className="nchip">
                  <Boxes size={16} />
                </span>
                <span className="nchip">
                  <Printer size={16} />
                </span>
                <span className="nchip">
                  <ShieldCheck size={16} />
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={3} />
              </span>
              <b className="nums__label">{tr('Paqueterías express', 'Express parcel carriers')}</b>
              <small>{tr('FedEx, Estafeta y DHL en ZPL/PDF', 'FedEx, Estafeta & DHL in ZPL/PDF')}</small>
            </div>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--bars" aria-hidden="true">
                <i className="h-30" />
                <i className="h-40" />
                <i className="h-50" />
                <i className="h-60" />
                <i className="h-70" />
                <i className="h-80" />
                <i className="h-100" />
              </div>
              <span className="stat__num">
                <AnimatedCounter target={2} />
              </span>
              <b className="nums__label">{tr('Esquemas carga pesada', 'Heavy freight schemes')}</b>
              <small>{tr('LTL consolidado y FTL dedicado', 'Consolidated LTL & dedicated FTL')}</small>
            </div>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--ring" aria-hidden="true">
                <span>
                  <b>53&apos;</b>
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={26} />
              </span>
              <b className="nums__label">{tr('Pallets máx. en tráiler', 'Max pallets per trailer')}</b>
              <small>{tr('Cajas secas de 48’ y 53’ en FTL', '48’ & 53’ dry van trailers in FTL')}</small>
            </div>

            <div className="nums__cell nums__cell--hl">
              <div className="nums__vis nums__vis--clock" aria-hidden="true">
                <Clock size={22} />
              </div>
              <span className="stat__num">
                <AnimatedCounter target={1} />
              </span>
              <b className="nums__label">{tr('Portal vía /login', 'Single portal via /login')}</b>
              <small>{tr('Guías, LTL, FTL y Carta Porte 3.1', 'Labels, LTL, FTL & Carta Porte 3.1')}</small>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word={tr('FLOTA', 'FLEET')}
        kicker={tr(
          'Paquetería Express · Carga Pesada LTL y FTL',
          'Express Parcel · Heavy Freight LTL & FTL'
        )}
        heading={tr(
          'Opera tus guías y embarques LTL / FTL desde una sola cuenta',
          'Manage parcel labels and LTL / FTL dispatches from one corporate login'
        )}
        description={tr(
          'Inicia sesión en WiseShips para emitir etiquetas térmicas ZPL 4×6” (FedEx, Estafeta y DHL) y coordinar envíos consolidados LTL en pallets o unidades dedicadas FTL con Carta Porte 3.1 y bóveda AWS S3.',
          'Sign in to WiseShips to issue ZPL 4×6” thermal labels (FedEx, Estafeta & DHL) and run LTL pallet consolidation or dedicated FTL trailers backed by Carta Porte 3.1 and AWS S3.'
        )}
        primaryLabel={tr('Ir al Login del Portal', 'Go to Portal Login')}
        onPrimaryClick={() => onNavigate('login')}
        secondaryMode="booking"
        secondaryLabel={tr('Agendar Demo 45 min', 'Book 45-Min Demo')}
        onSecondaryClick={() =>
          onOpenBooking(
            tr(
              'Demo Paquetería, Pallets LTL y Tráileres FTL',
              'Demo: Parcel, LTL Pallets & FTL Trailers'
            )
          )
        }
        perks={[
          tr('FedEx · Estafeta · DHL (ZPL 4×6" y PDF)', 'FedEx · Estafeta · DHL (ZPL 4×6" & PDF)'),
          tr('Servicio LTL en tarimas GMA / Euro', 'LTL Service on GMA / Euro pallets'),
          tr("FTL en 3.5t, Torton y Tráiler 48'/53'", "FTL in 3.5t, Straight Trucks & 48'/53' Trailers"),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Mesa Terrestre · WiseShips', 'Ground Freight Desk · WiseShips'),
          status: tr('Lun–Vie 9:00 AM–3:00 PM CDMX', 'Mon–Fri 9:00 AM–3:00 PM CDMX'),
          msg1: tr(
            '¿Necesitas emitir guías FedEx/Estafeta/DHL y coordinar envíos de carga pesada LTL o FTL?',
            'Need to generate FedEx/Estafeta/DHL labels and coordinate LTL or FTL heavy freight?'
          ),
          msgMe: tr(
            'Sí, movemos tarimas en LTL, tráileres caja seca en FTL y paquetería diaria.',
            'Yes, we run daily parcels, LTL pallet shipments, and dedicated 53’ FTL trailers.'
          ),
          msg2: tr(
            'Todo opera dentro de tu sesión en /login con Carta Porte 3.1 y respaldo en S3.',
            'Everything operates inside your /login workspace with Carta Porte 3.1 and AWS S3 backup.'
          ),
        }}
        badgeText={tr('IR AL LOGIN • LTL Y FTL • ', 'PORTAL LOGIN • LTL & FTL • ')}
      />

      <BigMarqueeBanner
        items={[
          tr('Guías FedEx · Estafeta · DHL', 'FedEx · Estafeta · DHL Labels'),
          tr('Servicio de Carga Pesada LTL y FTL', 'Heavy Freight LTL & FTL Shipping'),
          tr('Tráileres Caja Seca 48’ y 53’', '48’ & 53’ Dry Van Trailers'),
        ]}
        onClick={() => onNavigate('login')}
      />
    </>
  );
}
