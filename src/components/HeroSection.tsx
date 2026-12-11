import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Box,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ClipboardList,
  Compass,
  Cpu,
  FileCheck2,
  FileText,
  GitBranch,
  Globe2,
  Info,
  Kanban,
  Landmark,
  LayoutGrid,
  ListChecks,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Package,
  Plane,
  Plus,
  Receipt,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Truck,
  User,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react';

import { type RouteId } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';

interface HeroSectionProps {
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

type CrmView = 'ops' | 'containers';
type ModeFilter = 'ALL' | 'MARITIME' | 'AIR' | 'LAND';
type StatusFilter = 'TODOS' | 'AL DÍA' | 'ATENCIÓN' | 'CRÍTICO';
type UrgencyFilter = 'TODOS' | 'ALTA' | 'MEDIA';
type FiscalFilter = 'TODOS' | 'CFDI 4.0 LISTO' | 'CARTA PORTE' | 'POR TIMBRAR';

interface ShipmentItem {
  id: string;
  initials: string;
  status: 'AL DÍA' | 'ATENCIÓN' | 'CRÍTICO';
  urgency: 'ALTA' | 'MEDIA';
  mode: 'MARITIME' | 'AIR' | 'LAND';
  modeLabel: string;
  flagType: 'CN' | 'DE' | 'US';
  countryLabel: string;
  originLabel: string;
  destLabel: string;
  client: string;
  carrier: string;
  stageLabel: string;
  createdAt: string;
  etaDate: string;
  cfdiStatus: 'CFDI 4.0 LISTO' | 'CARTA PORTE' | 'POR TIMBRAR';
  mapCoords: { x1: number; y1: number; x2: number; y2: number };
}

interface ContainerItem {
  iso: string;
  size: string;
  route: string;
  carrier: string;
  status: 'EN RUTA' | 'EN ADUANA' | 'REGISTRADO';
}

const ROTATE_WORDS_ES = ['embarques.', 'cotizaciones.', 'contenedores.', 'facturas.'];
const ROTATE_WORDS_EN = ['shipments.', 'freight quotes.', 'containers.', 'invoices.'];

const INITIAL_SHIPMENTS: ShipmentItem[] = [
  {
    id: 'WS-0157',
    initials: 'IM',
    status: 'AL DÍA',
    urgency: 'MEDIA',
    mode: 'MARITIME',
    modeLabel: 'Marítimo FCL · 40HC',
    flagType: 'CN',
    countryLabel: 'CHINA',
    originLabel: 'Shanghái',
    destLabel: 'Manzanillo',
    client: 'EJEMPLO IMPORTACIÓN FCL',
    carrier: 'MAERSK LINE · BL EJEMPLO',
    stageLabel: 'EN TRÁNSITO',
    createdAt: 'DÍA 01',
    etaDate: 'ETA PUERTO',
    cfdiStatus: 'CFDI 4.0 LISTO',
    mapCoords: { x1: 775, y1: 185, x2: 196, y2: 222 },
  },
  {
    id: 'WS-0156',
    initials: 'AE',
    status: 'AL DÍA',
    urgency: 'MEDIA',
    mode: 'AIR',
    modeLabel: 'Aéreo Prioritario',
    flagType: 'DE',
    countryLabel: 'ALEMANIA',
    originLabel: 'Fráncfort',
    destLabel: 'AIFA / CDMX',
    client: 'EJEMPLO CARGA AÉREA',
    carrier: 'DHL GLOBAL · AWB EJEMPLO',
    stageLabel: 'PREVIO ADUANA',
    createdAt: 'DÍA 02',
    etaDate: 'ETA AIFA',
    cfdiStatus: 'CARTA PORTE',
    mapCoords: { x1: 496, y1: 125, x2: 204, y2: 220 },
  },
  {
    id: 'WS-0155',
    initials: 'FT',
    status: 'AL DÍA',
    urgency: 'MEDIA',
    mode: 'LAND',
    modeLabel: 'Cruce Terrestre',
    flagType: 'US',
    countryLabel: 'EE. UU.',
    originLabel: 'Laredo, TX',
    destLabel: 'Monterrey, NL',
    client: 'EJEMPLO CRUCE FTL',
    carrier: 'AUTOTRANSPORTE · CAJA 53FT',
    stageLabel: 'CRUCE FRONTERA',
    createdAt: 'DÍA 03',
    etaDate: 'EN RUTA',
    cfdiStatus: 'CARTA PORTE',
    mapCoords: { x1: 205, y1: 194, x2: 206, y2: 214 },
  },
  {
    id: 'WS-0154',
    initials: 'LC',
    status: 'CRÍTICO',
    urgency: 'ALTA',
    mode: 'MARITIME',
    modeLabel: 'Marítimo LCL',
    flagType: 'CN',
    countryLabel: 'CHINA',
    originLabel: 'Ningbo',
    destLabel: 'Lázaro Cárdenas',
    client: 'EJEMPLO CONSOLIDADO LCL',
    carrier: 'COSCO SHIPPING · BL EJEMPLO',
    stageLabel: 'ESPERA BL',
    createdAt: 'DÍA 04',
    etaDate: 'REVALIDAR',
    cfdiStatus: 'POR TIMBRAR',
    mapCoords: { x1: 770, y1: 196, x2: 199, y2: 228 },
  },
];

const INITIAL_CONTAINERS: ContainerItem[] = [
  {
    iso: 'MSCU8419204',
    size: "40' High Cube",
    route: 'Shanghái → Manzanillo',
    carrier: 'Maersk Line',
    status: 'EN RUTA',
  },
  {
    iso: 'CMAU5091283',
    size: "20' Standard",
    route: 'Rotterdam → Veracruz',
    carrier: 'CMA CGM',
    status: 'EN ADUANA',
  },
];

function MiniFlag({ type }: { type: 'CN' | 'DE' | 'US' }) {
  if (type === 'CN') {
    return (
      <span
        className="inline-flex h-2.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] bg-[#DE2910] relative overflow-hidden"
        aria-hidden="true"
      >
        <span className="h-1 w-1 rounded-full bg-[#FFDE00] -translate-x-0.5 -translate-y-0.5" />
      </span>
    );
  }
  if (type === 'DE') {
    return (
      <span
        className="inline-flex flex-col h-2.5 w-3.5 shrink-0 rounded-[2px] overflow-hidden border border-slate-200"
        aria-hidden="true"
      >
        <span className="h-1/3 w-full bg-[#111827]" />
        <span className="h-1/3 w-full bg-[#DC2626]" />
        <span className="h-1/3 w-full bg-[#FACC15]" />
      </span>
    );
  }
  return (
    <span
      className="inline-flex h-2.5 w-3.5 shrink-0 rounded-[2px] overflow-hidden border border-slate-200 bg-white relative"
      aria-hidden="true"
    >
      <span className="absolute inset-x-0 top-0 h-[2px] bg-[#DC2626]" />
      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#DC2626]" />
      <span className="absolute left-0 top-0 h-1.5 w-2 bg-[#1D4ED8]" />
    </span>
  );
}

function WiseShipsPolygonEmblem({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-[#0B1220] text-white ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M5 4h11l3 3v10l-3 3H5V4Zm3 3.5v9h6.5l1.5-1.5V9l-1.5-1.5H8Z" />
      </svg>
    </span>
  );
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { lang, tr } = useLanguage();
  const rotateWords = lang === 'en' ? ROTATE_WORDS_EN : ROTATE_WORDS_ES;
  const [wordIdx, setWordIdx] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [crmView, setCrmView] = useState<CrmView>('ops');
  const [activeSubItem, setActiveSubItem] = useState<string>('OPERACIONES');
  const [isPanelLoading, setIsPanelLoading] = useState(false);
  const [modeFilter, setModeFilter] = useState<ModeFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('TODOS');
  const [urgencyFilter, setUrgencyFilter] = useState<UrgencyFilter>('TODOS');
  const [fiscalFilter, setFiscalFilter] = useState<FiscalFilter>('TODOS');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapSearchId, setMapSearchId] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(INITIAL_SHIPMENTS[0].id);
  const [containers, setContainers] = useState<ContainerItem[]>(INITIAL_CONTAINERS);
  const [containerTab, setContainerTab] = useState<'TODOS' | 'EN RUTA' | 'EN ADUANA' | 'MANUALES'>('TODOS');
  const [containerSearch, setContainerSearch] = useState('');
  const [newContainerIso, setNewContainerIso] = useState('');
  const [containerError, setContainerError] = useState('');
  const [mapZoom, setMapZoom] = useState(1);
  const heroRef = useRef<HTMLElement>(null);
  const skeletonTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setIsFading(true);
      window.setTimeout(() => {
        setWordIdx((prev) => (prev + 1) % rotateWords.length);
        setIsFading(false);
      }, 450);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [rotateWords.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    const floaters = hero.querySelectorAll<HTMLElement>('.toast, .hero-s__float');
    floaters.forEach((el, i) => {
      const depth = ((i % 3) + 1) * 10;
      el.style.setProperty('--px', `${dx * depth}px`);
      el.style.setProperty('--py', `${dy * depth}px`);
    });
  };

  const kpiCounts = useMemo(() => {
    const total = INITIAL_SHIPMENTS.length;
    const onTime = INITIAL_SHIPMENTS.filter((s) => s.status === 'AL DÍA').length;
    const attention = INITIAL_SHIPMENTS.filter((s) => s.status === 'ATENCIÓN').length;
    const critical = INITIAL_SHIPMENTS.filter((s) => s.status === 'CRÍTICO').length;
    return { total, onTime, attention, critical };
  }, []);

  const filteredShipments = useMemo(() => {
    const q = (searchQuery || mapSearchId).trim().toLowerCase();
    return INITIAL_SHIPMENTS.filter((s) => {
      const matchMode = modeFilter === 'ALL' || s.mode === modeFilter;
      const matchStatus = statusFilter === 'TODOS' || s.status === statusFilter;
      const matchUrgency = urgencyFilter === 'TODOS' || s.urgency === urgencyFilter;
      const matchFiscal = fiscalFilter === 'TODOS' || s.cfdiStatus === fiscalFilter;
      const matchQ =
        !q ||
        s.id.toLowerCase().includes(q) ||
        s.client.toLowerCase().includes(q) ||
        s.originLabel.toLowerCase().includes(q) ||
        s.destLabel.toLowerCase().includes(q) ||
        s.countryLabel.toLowerCase().includes(q);
      return matchMode && matchStatus && matchUrgency && matchFiscal && matchQ;
    });
  }, [modeFilter, statusFilter, urgencyFilter, fiscalFilter, searchQuery, mapSearchId]);

  const filteredContainers = useMemo(() => {
    const q = containerSearch.trim().toLowerCase();
    return containers.filter((c) => {
      const matchTab =
        containerTab === 'TODOS' ||
        (containerTab === 'MANUALES' ? c.status === 'REGISTRADO' : c.status === containerTab);
      const matchQ =
        !q ||
        c.iso.toLowerCase().includes(q) ||
        c.route.toLowerCase().includes(q) ||
        c.carrier.toLowerCase().includes(q);
      return matchTab && matchQ;
    });
  }, [containers, containerTab, containerSearch]);

  const activeShipment =
    INITIAL_SHIPMENTS.find((s) => s.id === selectedId) ?? null;

  const switchView = (view: CrmView) => {
    setCrmView(view);
    setActiveSubItem(view === 'ops' ? 'OPERACIONES' : 'CONTENEDORES');
    setIsPanelLoading(true);
    if (skeletonTimerRef.current) window.clearTimeout(skeletonTimerRef.current);
    skeletonTimerRef.current = window.setTimeout(() => {
      setIsPanelLoading(false);
    }, 260);
  };

  const handleRegisterContainer = (e: FormEvent) => {
    e.preventDefault();
    const clean = newContainerIso.trim().toUpperCase().replace(/\s+/g, '');
    if (clean.length < 4) {
      setContainerError(tr('Ingresa un código ISO 6346 válido (ej. MNBU9031520).', 'Enter a valid ISO 6346 code (e.g. MNBU9031520).'));
      return;
    }
    setContainerError('');
    setContainers((prev) => [
      {
        iso: clean,
        size: "40' High Cube",
        route: tr('Shanghái → Manzanillo', 'Shanghai → Manzanillo'),
        carrier: tr('Asignación en curso', 'Carrier assignment pending'),
        status: 'REGISTRADO',
      },
      ...prev,
    ]);
    setNewContainerIso('');
  };

  const handleMapIdSearchChange = (val: string) => {
    setMapSearchId(val);
    const trimmed = val.trim().toLowerCase();
    if (!trimmed) return;
    const found = INITIAL_SHIPMENTS.find(
      (s) => s.id.toLowerCase().includes(trimmed) || s.client.toLowerCase().includes(trimmed),
    );
    if (found) setSelectedId(found.id);
  };

  const handleAddShipmentPrompt = () => {
    onNavigate('signup');
  };

  return (
    <section id="top" className="hero-cc" ref={heroRef} onMouseMove={handleMouseMove}>
      <div className="grid-bg" aria-hidden="true" />

      {/* Flotantes decorativos laterales del Hero */}
      <div className="hero-deco" aria-hidden="true">
        <div className="hero-deco__apps">
          <div className="hero-deco__app hero-deco__app--1">
            <Mail size={20} strokeWidth={1.8} />
          </div>
          <div className="hero-deco__app hero-deco__app--2">
            <Calendar size={20} strokeWidth={1.8} />
          </div>
          <div className="hero-deco__app hero-deco__app--3">
            <BookOpen size={20} strokeWidth={1.8} />
          </div>
          <svg className="hero-deco__path" viewBox="0 0 200 90">
            <path d="M 18 24 C 72 68, 128 84, 194 46" />
          </svg>
        </div>

        <div className="hero-deco__card hero-deco__card--lead">
          <div className="hero-deco__row">
            <span className="person__av av-a">FCL</span>
            <div className="min-w-0">
              <b className="truncate">{tr('Cotizador Multimodal', 'Multimodal Quoting')}</b>
              <span className="hero-deco__label block truncate">{tr('FCL 40HC · Aéreo · Terrestre', 'FCL 40HC · Air · Road')}</span>
            </div>
          </div>
          <div className="hero-deco__meter">
            <span />
          </div>
          <div className="hero-deco__row hero-deco__row--split">
            <span className="hero-deco__label">{tr('Tarifarios cargados', 'Active rate sheets')}</span>
            <span className="hero-deco__hot">{tr('Módulo CRM', 'CRM Module')}</span>
          </div>
        </div>

        <div className="hero-deco__card hero-deco__card--hours">
          <span className="hero-deco__label">{tr('Estandarización operativa', 'Operational standardization')}</span>
          <div className="hero-deco__row hero-deco__row--split mt-1">
            <b className="hero-deco__big">{tr('4 Modos', '4 Modes')}</b>
            <span className="hero-deco__up">ISO 6346</span>
          </div>
          <div className="hero-deco__bars">
            <span className="h-20" />
            <span className="h-35" />
            <span className="h-50" />
            <span className="h-65" />
            <span className="h-50" />
            <span className="h-65" />
            <span className="h-full" />
          </div>
        </div>

        <div className="hero-deco__pill">
          <CheckCircle2 size={15} className="ic-ok shrink-0" />
          <span>CFDI 4.0 + Carta Porte 3.1</span>
        </div>

        <div className="hero-deco__chip">
          <Cpu size={24} strokeWidth={1.8} />
        </div>
      </div>

      {/* Contenido central del Hero */}
      <div className="wrap hero-cc__content">
        <span className="eyebrow">
          {tr('Software CRM Logístico en la Nube · Freight Forwarders, Aduanas e Inspectores', 'Cloud Logistics CRM Software · Freight Forwarders, Customs & Cargo Inspectors')}
        </span>

        <h1 aria-label={tr('Control total de tus cotizaciones. Deja de perder clientes en Excel.', 'Full control of your freight quotes. Stop losing clients to spreadsheets.')}>
          {tr('Control total de tus ', 'Full control of your ')}
          <span className={`serif word-rotate${isFading ? ' is-out' : ''}`} aria-hidden="true">
            {rotateWords[wordIdx]}
          </span>
          <br />
          <span className="serif">{tr('Deja de perder clientes en Excel.', 'Stop losing clients in Excel.')}</span>
        </h1>

        <p className="lead-text">
          {tr(
            'WiseShips es la plataforma SaaS para agencias de carga, aduanas e inspectores: cotiza fletes con tus tarifarios cargados, controla Master/House BL y contenedores ISO 6346, comprime expedientes VUCEM en AWS S3 y timbra CFDI 4.0 + Carta Porte desde un solo panel web.',
            'WiseShips is the SaaS platform built for freight forwarders, customs brokers, and inspection teams: quote multimodal rates from your active rate cards, manage Master/House BL and ISO 6346 containers, compress customs dossiers in AWS S3, and automate CFDI 4.0 + Carta Porte from one unified workspace.'
          )}
        </p>

        <div className="hero-cc__buttons">
          <button type="button" className="btn-x btn-x--accent" onClick={() => onNavigate('signup')}>
            {tr('Generar Acceso Inmediato', 'Create Workspace Access')}
            <span className="btn-x__icon">
              <ArrowRight size={17} aria-hidden="true" />
            </span>
          </button>
          <button
            type="button"
            className="btn-x btn-x--ghost"
            onClick={() => onNavigate('book-call')}
          >
            {tr('Agendar Diagnóstico', 'Book Architecture Call')}
            <span className="btn-x__icon">
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </button>
          <div className="doodle" aria-hidden="true">
            <svg viewBox="0 0 80 50">
              <path d="M 72 8 C 50 8, 34 20, 12 36" />
              <path d="M 22 38 L 10 38 L 14 26" />
            </svg>
            <span>{tr('Alta directa al panel', 'Instant workspace signup')}</span>
          </div>
        </div>

        <div className="hero-cc__trust">
          <span>
            <strong>{tr('Plataforma 100% digital en la nube (no somos transportista)', '100% Cloud SaaS Platform (not a freight carrier)')}</strong> · {tr('Diseñada para Forwarders, Agencias Aduanales e Inspectores', 'Built for Freight Forwarders, Customs Brokers & Cargo Inspectors')}
          </span>
        </div>
      </div>

      {/* ===== Torre de Control CRM Interactiva y Módulos Operativos ===== */}
      <div id="live-platform" className="wrap hero-cc__content mt-12 scroll-mt-24">
        {/* Resumen ejecutivo rápido antes de las tarjetas y demo interactiva */}
        <div className="reveal is-visible mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left border-b border-[#E5E5E0] pb-3.5">
          <p className="m-0 text-[13px] sm:text-[13.5px] font-semibold text-[#111111]">
            {tr('¿Qué automatiza WiseShips?', 'What does WiseShips automate?')}{' '}
            <span className="font-normal text-[#5C5C56]">
              {tr('Cotizaciones · Torre de Control BL · Enlaces para clientes · Bóveda S3 · Facturación SAT', 'Quoting · BL Control Tower · Client Tracking Links · S3 Vault · SAT Invoicing')}
            </span>
          </p>
          <span className="text-[11.5px] font-bold text-[#6A8F00] shrink-0">
            {tr('Entorno de demostración interactivo (datos de ejemplo) ↓', 'Interactive preview workspace (sample data) ↓')}
          </span>
        </div>

        {/* Módulos dedicados para Freight Forwarders */}
        <div
          className="reveal is-visible grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left"
          aria-label={tr('Módulos operativos para Freight Forwarders en WiseShips', 'Operational Freight Forwarder modules in WiseShips')}
        >
          {[
            {
              num: '01',
              title: tr('Cotizador Multimodal', 'Multimodal Quoting Engine'),
              desc: tr('Arma cotizaciones FCL, LCL, Aéreo y Terrestre con tus tarifarios y márgenes cargados.', 'Build FCL, LCL, Air, and Road quotes directly from your carrier buy/sell rate sheets.'),
            },
            {
              num: '02',
              title: tr('Control Master & House BL', 'Master & House BL Control'),
              desc: tr('Tablero de embarques e inspecciones con días libres, aduanas y semáforo crítico.', 'Manage shipments and inspections with free-time alerts, customs milestones, and SLA flags.'),
            },
            {
              num: '03',
              title: tr('Tracking Link Clientes', 'Zero-Login Client Tracking'),
              desc: tr('Tus importadores consultan ruta y estatus en mapa mediante enlace dedicado sin contraseña.', 'Shippers track routes and container status via live map links with no password required.'),
            },
            {
              num: '04',
              title: tr('Bóveda S3 + CFDI 4.0', 'S3 Vault + CFDI 4.0 Billing'),
              desc: tr('Pedimentos comprimidos VUCEM, Carta Porte y control financiero por cada carga.', 'VUCEM PDF compression, Carta Porte billing, and unit-level margin control per shipment.'),
            },
          ].map((pillar) => (
            <div
              key={pillar.num}
              className="rounded-2xl border border-[#E5E5E0] bg-white px-5 py-4.5 shadow-[0_2px_10px_-6px_rgba(17,17,17,0.08)]"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <strong className="text-[13.5px] font-bold text-[#111111] tracking-normal">
                  {pillar.title}
                </strong>
                <span className="text-[10.5px] font-extrabold text-[#6B6B65] tabular-nums">{pillar.num}</span>
              </div>
              <p className="m-0 text-[12.5px] leading-relaxed text-[#5C5C56]">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* ===== Clon 100% UI del CRM Forwarder WiseShips (5 Zonas) ===== */}
        <div
          className="console reveal is-visible bg-[#FFFFFF] text-[#0F172A] shadow-[0_24px_70px_-24px_rgba(15,23,42,0.22)]"
          style={{ marginTop: 32 }}
          role="region"
          aria-label={tr('Vista previa interactiva de la plataforma WiseShips CRM: Operaciones y Contenedores ISO 6346', 'Interactive preview of WiseShips CRM platform: Operations & ISO 6346 Containers')}
        >
          {/* Barra superior global del CRM */}
          <div className="flex items-center justify-between gap-3 px-3.5 h-12 bg-[#FFFFFF] border-b border-slate-200/90 text-xs">
            <div className="flex items-center gap-3 min-w-0">
              <WiseShipsPolygonEmblem className="h-7 w-7" />

              {/* Selector de espacio activo */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-2.5 py-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)] min-w-0">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#0B1220] text-[9px] font-bold text-white">
                  WS
                </span>
                <span className="truncate leading-none">
                  <span className="block text-[7.5px] font-semibold tracking-wider text-slate-400">
                    {tr('ESPACIO ACTIVO', 'ACTIVE WORKSPACE')}
                  </span>
                  <strong className="mt-0.5 block text-[10px] font-bold tracking-tight text-slate-900 truncate">
                    WISESHIPS FORWARDER
                  </strong>
                </span>
                <ChevronDown size={12} className="text-slate-400 shrink-0 ml-0.5" aria-hidden="true" />
              </div>

              {/* Switcher rápido Operaciones / Contenedores ISO 6346 (Desktop) */}
              <div className="hidden md:flex items-center gap-1 ml-1 p-0.5 rounded-lg bg-slate-100/90 border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => switchView('ops')}
                  className={`px-2.5 py-1 rounded-md text-[10.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    crmView === 'ops'
                      ? 'bg-[#0B1220] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Operaciones', 'Operations')}
                </button>
                <button
                  type="button"
                  onClick={() => switchView('containers')}
                  className={`px-2.5 py-1 rounded-md text-[10.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    crmView === 'containers'
                      ? 'bg-[#0B1220] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Contenedores ISO 6346', 'ISO 6346 Containers')}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={tr('Bitácora operativa', 'Operations log')}
                onClick={handleAddShipmentPrompt}
                className="hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <ClipboardList size={14} />
              </button>
              <button
                type="button"
                aria-label={tr('Alertas y notificaciones', 'Alerts and notifications')}
                onClick={handleAddShipmentPrompt}
                className="hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <Bell size={14} />
              </button>
              <span className="hidden sm:inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[8.5px] font-bold tracking-wider text-slate-600">
                {tr('DEMO · EJEMPLO INTERACTIVO', 'DEMO · INTERACTIVE PREVIEW')}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('signup')}
                className="px-3 py-1 rounded-full border border-slate-900 bg-[#0B1220] text-[9.5px] font-bold tracking-wider text-[#D4FF3F] hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                {tr('PROBAR CRM', 'LAUNCH CRM')}
              </button>
            </div>
          </div>

          {/* Barra secundaria móvil para alternar entre Operaciones y Contenedores ISO 6346 */}
          <div className="flex md:hidden items-center justify-between gap-2 px-3 py-2 bg-[#FAFBFD] border-b border-slate-200/90">
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100/90 border border-slate-200/80 w-full">
              <button
                type="button"
                onClick={() => switchView('ops')}
                className={`flex-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  crmView === 'ops'
                    ? 'bg-[#0B1220] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr('Operaciones', 'Operations')}
              </button>
              <button
                type="button"
                onClick={() => switchView('containers')}
                className={`flex-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  crmView === 'containers'
                    ? 'bg-[#0B1220] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr('Contenedores ISO 6346', 'ISO 6346 Containers')}
              </button>
            </div>
          </div>

          {/* Cuerpo multipanel de 5 zonas igual a las capturas */}
          <div className="grid grid-cols-1 lg:grid-cols-[50px_170px_350px_1fr] xl:grid-cols-[50px_38px_172px_356px_1fr] min-h-[550px] bg-[#FAFBFD]">
            {/* ZONA 1: Rail izquierdo principal */}
            <aside
              className="hidden lg:flex flex-col items-center py-2.5 gap-1.5 bg-[#FFFFFF] border-r border-slate-200/80 text-[8px] font-semibold tracking-wide text-slate-500"
              aria-label="Módulos principales del CRM"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B1220] text-white text-[9.5px] font-bold mb-1.5 shadow-xs">
                WS
              </span>
              {[
                { icon: LayoutGrid, label: 'DASH', active: false, action: () => switchView('ops') },
                { icon: Search, label: 'BUSCAR', active: false, action: () => switchView('ops') },
                { icon: Sparkles, label: 'WISE AI', active: false, action: handleAddShipmentPrompt, darkBadge: true },
                { icon: Compass, label: 'OPS', active: crmView === 'ops', action: () => switchView('ops') },
                { icon: Package, label: 'CONT.', active: crmView === 'containers', action: () => switchView('containers') },
                { icon: Building2, label: 'EMP/COM', active: false, action: () => switchView('ops') },
                { icon: Receipt, label: 'FISCAL', active: false, action: handleAddShipmentPrompt },
                { icon: Landmark, label: 'FINANZAS', active: false, action: handleAddShipmentPrompt },
                { icon: GitBranch, label: 'FLUJO', active: false, action: () => switchView('ops') },
                { icon: Wrench, label: 'TOOLS', active: false, action: () => switchView('containers') },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className={`flex flex-col items-center justify-center w-10 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      item.active
                        ? 'bg-[#EFF8FF] text-[#0284C7] border border-[#BAE6FD]'
                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item.darkBadge ? (
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#0B1220] text-white">
                        <Icon size={10} aria-hidden="true" />
                      </span>
                    ) : (
                      <Icon size={14} aria-hidden="true" />
                    )}
                    <span className="mt-1 text-[7.5px] leading-none">{item.label}</span>
                  </button>
                );
              })}
            </aside>

            {/* ZONA 2: Barra slim intermedia de accesos rápidos (como en las capturas) */}
            <aside
              className="hidden xl:flex flex-col items-center justify-between py-2.5 bg-[#FFFFFF] border-r border-slate-200/80"
              aria-label="Accesos rápidos de operación"
            >
              <div className="flex flex-col items-center gap-2.5">
                <WiseShipsPolygonEmblem className="h-6 w-6 rounded-md" />
                <button
                  type="button"
                  aria-label="Alternar vista de panel"
                  onClick={() => switchView(crmView === 'ops' ? 'containers' : 'ops')}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronsLeft size={12} />
                </button>
                <div className="mt-1 flex flex-col items-center gap-3 text-slate-400">
                  {[Truck, ListChecks, SlidersHorizontal, FileText, Calendar, TrendingUp, Users, Compass, User, BookOpen].map(
                    (QuickIcon, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Acceso rápido ${idx + 1}`}
                        onClick={() => (idx === 1 ? switchView('containers') : switchView('ops'))}
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors cursor-pointer ${
                          (idx === 0 && crmView === 'ops') || (idx === 1 && crmView === 'containers')
                            ? 'bg-slate-100 text-slate-900'
                            : 'hover:text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <QuickIcon size={13} />
                      </button>
                    ),
                  )}
                </div>
              </div>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            </aside>

            {/* ZONA 3: Sub-menú contextual */}
            <aside className="hidden lg:flex flex-col bg-[#FFFFFF] border-r border-slate-200/80 p-3 text-left">
              <div className="flex items-start justify-between pb-2.5 mb-3 border-b border-slate-100">
                <div>
                  <strong className="block text-[10.5px] font-bold text-slate-900 tracking-wide">
                    {crmView === 'ops' ? 'INICIO' : 'OPERACIONES'}
                  </strong>
                  <span className="block text-[8px] font-medium text-slate-400 tracking-wide">
                    {crmView === 'ops' ? 'VISTA GENERAL DEL PANEL' : 'CONTROL OPERATIVO'}
                  </span>
                </div>
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              </div>

              {crmView === 'ops' ? (
                <div className="space-y-3">
                  <div>
                    <span className="block px-1.5 mb-1.5 text-[8px] font-semibold tracking-wider text-slate-400">
                      OPERACIONES
                    </span>
                    <button
                      type="button"
                      onClick={() => switchView('ops')}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left cursor-pointer mb-1 transition-all ${
                        activeSubItem === 'OPERACIONES'
                          ? 'border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)]'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Truck size={13} className="shrink-0 text-slate-800" />
                        <span className="truncate">
                          <b className="block text-[9.5px] text-slate-900 leading-tight">OPERACIONES</b>
                          <small className="block text-[7.5px] text-slate-400">CONTROL Y SEGUIMIENTO</small>
                        </span>
                      </span>
                      <ChevronRight size={11} className="text-slate-400 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={() => switchView('containers')}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Package size={13} className="shrink-0 text-slate-400" />
                        <span className="truncate">
                          <b className="block text-[9.5px] font-semibold text-slate-600 leading-tight">CONTENEDORES</b>
                          <small className="block text-[7.5px] text-slate-400">SEGUIMIENTO DE CARGA</small>
                        </span>
                      </span>
                      <ChevronRight size={11} className="text-slate-300 shrink-0" />
                    </button>
                  </div>

                  <div>
                    <span className="block px-1.5 mb-1 text-[8px] font-semibold tracking-wider text-slate-400">
                      PRODUCTIVIDAD
                    </span>
                    {[
                      { icon: ListChecks, name: 'TAREAS', sub: 'TRABAJO DEL EQUIPO' },
                      { icon: Kanban, name: 'PIZARRA', sub: 'NOTAS COLABORATIVAS' },
                      { icon: Calendar, name: 'CALENDARIO', sub: 'AGENDA OPERATIVA' },
                    ].map((row) => {
                      const Icon = row.icon;
                      return (
                        <button
                          key={row.name}
                          type="button"
                          onClick={() => setActiveSubItem(row.name)}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left cursor-pointer transition-colors ${
                            activeSubItem === row.name ? 'bg-slate-100/90' : 'hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Icon size={12} className="text-slate-400 shrink-0" />
                            <span className="truncate">
                              <b className="block text-[9.5px] font-semibold text-slate-600 leading-tight">{row.name}</b>
                              <small className="block text-[7.5px] text-slate-400">{row.sub}</small>
                            </span>
                          </span>
                          <ChevronRight size={11} className="text-slate-300 shrink-0" />
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <span className="block px-1.5 mb-1 text-[8px] font-semibold tracking-wider text-slate-400">
                      COMERCIAL
                    </span>
                    {[
                      { icon: TrendingUp, name: 'PIPELINE', sub: 'SEGUIMIENTO COMERCIAL' },
                      { icon: Users, name: 'CLIENTES', sub: 'CARTERA COMERCIAL' },
                      { icon: UserCheck, name: 'LEADS', sub: 'PROSPECCIÓN COMERCIAL' },
                      { icon: User, name: 'CONTACTOS', sub: 'DIRECTORIO GLOBAL' },
                      { icon: FileText, name: 'COTIZACIONES', sub: 'TARIFAS Y PROPUESTAS' },
                    ].map((row) => {
                      const Icon = row.icon;
                      return (
                        <button
                          key={row.name}
                          type="button"
                          onClick={() => setActiveSubItem(row.name)}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left cursor-pointer transition-colors ${
                            activeSubItem === row.name ? 'bg-slate-100/90' : 'hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Icon size={12} className="text-slate-400 shrink-0" />
                            <span className="truncate">
                              <b className="block text-[9.5px] font-semibold text-slate-600 leading-tight">{row.name}</b>
                              <small className="block text-[7.5px] text-slate-400">{row.sub}</small>
                            </span>
                          </span>
                          <ChevronRight size={11} className="text-slate-300 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <span className="block px-1.5 mb-1.5 text-[8px] font-semibold tracking-wider text-slate-400">
                      MÓDULOS
                    </span>
                    <button
                      type="button"
                      onClick={() => switchView('ops')}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-left cursor-pointer mb-1"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Truck size={13} className="shrink-0 text-slate-400" />
                        <span className="truncate">
                          <b className="block text-[9.5px] font-semibold text-slate-600 leading-tight">OPERACIONES</b>
                          <small className="block text-[7.5px] text-slate-400">CONTROL LOGÍSTICO</small>
                        </span>
                      </span>
                      <ChevronRight size={11} className="text-slate-300 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={() => switchView('containers')}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] text-left cursor-pointer mb-1"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Package size={13} className="shrink-0 text-slate-800" />
                        <span className="truncate">
                          <b className="block text-[9.5px] text-slate-900 leading-tight">CONTENEDORES</b>
                          <small className="block text-[7.5px] text-slate-400">SEGUIMIENTO DE EMPRESA</small>
                        </span>
                      </span>
                      <ChevronRight size={11} className="text-slate-400 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={handleAddShipmentPrompt}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-left cursor-pointer mb-1"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <FileCheck2 size={12} className="shrink-0 text-slate-400" />
                        <span className="truncate">
                          <b className="block text-[9.5px] font-semibold text-slate-600 leading-tight">
                            NUEVO EMBARQUE
                          </b>
                          <small className="block text-[7.5px] text-slate-400">ALTA MULTIMODAL</small>
                        </span>
                      </span>
                      <ChevronRight size={11} className="text-slate-300 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={handleAddShipmentPrompt}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Settings size={12} className="shrink-0 text-slate-400" />
                        <span className="truncate">
                          <b className="block text-[9.5px] font-semibold text-slate-600 leading-tight">
                            CONFIGURACIÓN
                          </b>
                          <small className="block text-[7.5px] text-slate-400">NUMERACIÓN Y FOLIOS</small>
                        </span>
                      </span>
                      <ChevronRight size={11} className="text-slate-300 shrink-0" />
                    </button>
                  </div>

                  <div>
                    <span className="block px-1.5 mb-1 text-[8px] font-semibold tracking-wider text-slate-400">
                      HERRAMIENTAS
                    </span>
                    {[
                      { icon: FileCheck2, name: 'PEDIMENTOS', sub: 'CONTROL ADUANAL' },
                      { icon: FileText, name: 'COMPRESOR PDF', sub: 'OPTIMIZACIÓN VUCEM' },
                      { icon: Globe2, name: 'BÓVEDA AWS S3', sub: 'HISTORIAL COMPARTIDO' },
                    ].map((row) => {
                      const Icon = row.icon;
                      return (
                        <button
                          key={row.name}
                          type="button"
                          onClick={handleAddShipmentPrompt}
                          className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-left cursor-pointer"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Icon size={12} className="text-slate-400 shrink-0" />
                            <span className="truncate">
                              <b className="block text-[9.5px] font-semibold text-slate-600 leading-tight">{row.name}</b>
                              <small className="block text-[7.5px] text-slate-400">{row.sub}</small>
                            </span>
                          </span>
                          <ChevronRight size={11} className="text-slate-300 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </aside>

            {/* ZONA 4: Columna Central (OPERACIONES o CONTENEDORES ISO 6346) */}
            <div className="flex flex-col bg-[#FFFFFF] border-r border-slate-200/80 min-w-0">
              {crmView === 'ops' ? (
                <>
                  {/* Header Operaciones */}
                  <div className="px-3.5 pt-3.5 pb-2.5 border-b border-slate-100">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
                          <Compass size={15} />
                        </span>
                        <div className="min-w-0">
                          <strong className="block text-[11px] font-bold text-slate-900 leading-tight tracking-wide">
                            {tr('OPERACIONES', 'OPERATIONS')}
                          </strong>
                          <span className="block text-[8px] font-semibold text-slate-400 tracking-wider">
                            {tr('CONTROL LOGÍSTICO', 'LOGISTICS CONTROL')}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddShipmentPrompt}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1220] px-2.5 py-1.5 text-[9.5px] font-bold tracking-wide text-white hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                      >
                        <Plus size={11} aria-hidden="true" />
                        {tr('REGISTRAR EMBARQUE', 'NEW SHIPMENT')}
                      </button>
                    </div>

                    {/* KPIs abiertos idénticos a la captura */}
                    <div className="grid grid-cols-4 gap-2 mb-3 text-left tabular-nums">
                      <div>
                        <span className="block text-[8px] text-slate-400 font-semibold tracking-wider">TOTAL</span>
                        <strong className="text-[15px] font-bold text-slate-900 leading-tight">{kpiCounts.total}</strong>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-400 font-semibold tracking-wider">{tr('AL DÍA', 'ON TIME')}</span>
                        <strong className="text-[15px] font-bold text-emerald-600 leading-tight">{kpiCounts.onTime}</strong>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-400 font-semibold tracking-wider">{tr('ATENCIÓN', 'WATCH')}</span>
                        <strong className="text-[15px] font-bold text-amber-500 leading-tight">{kpiCounts.attention}</strong>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-400 font-semibold tracking-wider">{tr('CRÍTICO', 'CRITICAL')}</span>
                        <strong className="text-[15px] font-bold text-rose-600 leading-tight">{kpiCounts.critical}</strong>
                      </div>
                    </div>

                    {/* Tabs underline */}
                    <div className="flex items-center gap-3.5 border-b border-slate-100 text-[9.5px] font-bold mb-2.5">
                      {(
                        [
                          { id: 'ALL', label: `${tr('TODAS', 'ALL')} ${INITIAL_SHIPMENTS.length}` },
                          { id: 'MARITIME', label: tr('MARÍTIMO', 'OCEAN') },
                          { id: 'AIR', label: tr('AÉREO', 'AIR') },
                          { id: 'LAND', label: tr('TERRESTRE', 'ROAD') },
                        ] as { id: ModeFilter; label: string }[]
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setModeFilter(tab.id)}
                          className={`pb-1.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                            modeFilter === tab.id
                              ? 'border-[#0B1220] text-slate-900'
                              : 'border-transparent text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Buscador */}
                    <div className="relative">
                      <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={tr('Buscar expediente, cliente o puerto...', 'Search file, client, or port...')}
                        aria-label={tr('Buscar expedientes en el CRM', 'Search shipments in CRM')}
                        className="w-full rounded-lg border border-slate-200 bg-white pl-7 pr-2.5 py-1.5 text-[10.5px] text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Lista de tarjetas con franja lateral vertical o skeleton shimmer al cambiar vista */}
                  <div className="flex-1 px-3 py-2.5 space-y-2 overflow-y-auto max-h-[290px] bg-[#FAFBFD]">
                    <div className="flex items-center justify-between text-[8.5px] font-semibold text-slate-400 tracking-wider px-0.5">
                      <span>{tr('EXPEDIENTES DE EJEMPLO', 'SAMPLE FILES')}</span>
                      <span>{filteredShipments.length} {tr('REGISTROS', 'RECORDS')}</span>
                    </div>

                    {isPanelLoading ? (
                      <div className="space-y-2" aria-label="Sincronizando expedientes del panel">
                        <div className="ws-skeleton h-20 w-full rounded-xl" />
                        <div className="ws-skeleton h-20 w-full rounded-xl" />
                        <div className="ws-skeleton h-20 w-full rounded-xl" />
                      </div>
                    ) : (
                      filteredShipments.map((item) => {
                      const isSelected = activeShipment?.id === item.id;
                      const isCritical = item.status === 'CRÍTICO';
                      const isAttention = item.status === 'ATENCIÓN';
                      const stripeBg = isCritical
                        ? 'bg-[#EF4444]'
                        : isAttention
                          ? 'bg-[#F59E0B]'
                          : 'bg-[#10B981]';
                      const badgeStyle = isCritical
                        ? 'bg-rose-50 text-rose-700 border-rose-200/70'
                        : isAttention
                          ? 'bg-amber-50 text-amber-700 border-amber-200/70'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200/70';
                      const dotColor = isCritical
                        ? 'bg-rose-500'
                        : isAttention
                          ? 'bg-amber-500'
                          : 'bg-emerald-500';
                      const ModeIcon = item.mode === 'AIR' ? Plane : item.mode === 'LAND' ? Truck : Anchor;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`w-full relative flex items-stretch overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'border-slate-900 bg-white shadow-[0_4px_12px_-4px_rgba(15,23,42,0.14)]'
                              : 'border-slate-200/90 bg-white hover:border-slate-300'
                          }`}
                        >
                          {/* Franja vertical con etiqueta rotada AL DÍA / CRÍTICO */}
                          <span
                            className={`flex w-[16px] shrink-0 items-center justify-center ${stripeBg} text-[6.5px] font-extrabold tracking-widest text-white select-none`}
                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                          >
                            {item.status}
                          </span>

                          <div className="flex-1 min-w-0 flex items-start gap-2.5 p-2.5">
                            {/* Avatar oscuro con indicador modal/bandera */}
                            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1220] text-[10px] font-bold text-white mt-0.5">
                              {item.initials}
                              <span
                                className={`absolute -bottom-1 -right-1 inline-flex h-3.5 w-3.5 items-center justify-center rounded-[4px] border border-white text-white ${
                                  isCritical ? 'bg-[#EF4444]' : 'bg-[#0B1220]'
                                }`}
                              >
                                <ModeIcon size={8} />
                              </span>
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1.5">
                                <strong className="text-[10.5px] font-bold text-slate-900 tracking-tight">
                                  {item.id}
                                </strong>
                                <span
                                  className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[7.5px] font-bold tracking-wide whitespace-nowrap ${badgeStyle}`}
                                >
                                  <span className={`h-1 w-1 rounded-full ${dotColor}`} />
                                  {item.stageLabel}
                                </span>
                              </div>

                              <div className="mt-0.5 flex items-center gap-1.5 text-[8.5px] font-bold text-slate-700 truncate">
                                <MiniFlag type={item.flagType} />
                                <span className="truncate">
                                  {item.countryLabel} · {item.originLabel.toUpperCase()} → {item.destLabel.toUpperCase()}
                                </span>
                              </div>

                              <span className="block text-[7.5px] font-semibold text-slate-500 truncate mt-0.5">
                                {item.client}
                              </span>
                              <span className="block text-[7px] text-slate-400 truncate">
                                {item.carrier}
                              </span>

                              <div className="mt-1.5 grid grid-cols-3 gap-1 pt-1 border-t border-slate-100 text-[7px] text-slate-400 tabular-nums">
                                <span>
                                  ALTA <b className="block text-[7.5px] text-slate-700">{item.createdAt}</b>
                                </span>
                                <span>
                                  ETA PUERTO <b className="block text-[7.5px] text-slate-700">{item.etaDate}</b>
                                </span>
                                <span>
                                  FISCAL <b className="block text-[7.5px] text-slate-700">{item.cfdiStatus}</b>
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    }))}

                    {filteredShipments.length === 0 && (
                      <div className="rounded-xl border border-dashed border-slate-200 bg-white p-4 text-center text-[10px] text-slate-500">
                        {tr('Sin expedientes para estos filtros.', 'No files match these filters.')}{' '}
                        <button
                          type="button"
                          className="font-bold text-slate-900 underline cursor-pointer"
                          onClick={() => {
                            setStatusFilter('TODOS');
                            setUrgencyFilter('TODOS');
                            setFiscalFilter('TODOS');
                            setModeFilter('ALL');
                            setSearchQuery('');
                            setMapSearchId('');
                          }}
                        >
                          {tr('Limpiar filtros', 'Clear filters')}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Panel inferior FILTROS OPERATIVOS (clon exacto 2x2 de la captura) */}
                  <div className="px-3.5 py-2.5 border-t border-slate-200/80 bg-[#FFFFFF]">
                    <div className="flex items-center justify-between text-[8px] font-bold tracking-wider text-slate-600 mb-2">
                      <span className="inline-flex items-center gap-1.5">
                        <SlidersHorizontal size={10} className="text-slate-500" />
                        {tr('FILTROS OPERATIVOS', 'OPERATIONAL FILTERS')}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-400 tabular-nums">
                        1–{filteredShipments.length} {tr('DE', 'OF')} {filteredShipments.length}
                        <ChevronLeft size={10} />
                        <strong className="text-slate-700">1/1</strong>
                        <ChevronRight size={10} />
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-left">
                      <label className="block">
                        <span className="block text-[7px] font-bold tracking-wider text-slate-400 mb-0.5">
                          {tr('SEMÁFORO', 'SLA STATUS')}
                        </span>
                        <select
                          aria-label={tr('Filtrar por semáforo operativo', 'Filter by SLA status')}
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                          className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-[8.5px] font-semibold text-slate-700 focus:border-slate-400 focus:outline-none cursor-pointer"
                        >
                          <option value="TODOS">{tr('TODOS', 'ALL')}</option>
                          <option value="AL DÍA">{tr('AL DÍA', 'ON TIME')}</option>
                          <option value="ATENCIÓN">{tr('ATENCIÓN', 'WATCH')}</option>
                          <option value="CRÍTICO">{tr('CRÍTICO', 'CRITICAL')}</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="block text-[7px] font-bold tracking-wider text-slate-400 mb-0.5">
                          {tr('URGENCIA', 'PRIORITY')}
                        </span>
                        <select
                          aria-label={tr('Filtrar por nivel de urgencia', 'Filter by priority level')}
                          value={urgencyFilter}
                          onChange={(e) => setUrgencyFilter(e.target.value as UrgencyFilter)}
                          className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-[8.5px] font-semibold text-slate-700 focus:border-slate-400 focus:outline-none cursor-pointer"
                        >
                          <option value="TODOS">{tr('TODOS', 'ALL')}</option>
                          <option value="ALTA">{tr('ALTA', 'HIGH')}</option>
                          <option value="MEDIA">{tr('MEDIA', 'MEDIUM')}</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="block text-[7px] font-bold tracking-wider text-slate-400 mb-0.5">
                          {tr('MODALIDAD', 'MODE')}
                        </span>
                        <select
                          aria-label={tr('Filtrar por modalidad logística', 'Filter by shipping mode')}
                          value={modeFilter}
                          onChange={(e) => setModeFilter(e.target.value as ModeFilter)}
                          className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-[8.5px] font-semibold text-slate-700 focus:border-slate-400 focus:outline-none cursor-pointer"
                        >
                          <option value="ALL">{tr('TODOS', 'ALL')}</option>
                          <option value="MARITIME">{tr('MARÍTIMO', 'OCEAN')}</option>
                          <option value="AIR">{tr('AÉREO', 'AIR')}</option>
                          <option value="LAND">{tr('TERRESTRE', 'ROAD')}</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="block text-[7px] font-bold tracking-wider text-slate-400 mb-0.5">
                          {tr('ESTADO FISCAL', 'TAX / BILLING')}
                        </span>
                        <select
                          aria-label={tr('Filtrar por estado fiscal', 'Filter by tax status')}
                          value={fiscalFilter}
                          onChange={(e) => setFiscalFilter(e.target.value as FiscalFilter)}
                          className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-[8.5px] font-semibold text-slate-700 focus:border-slate-400 focus:outline-none cursor-pointer"
                        >
                          <option value="TODOS">{tr('TODOS', 'ALL')}</option>
                          <option value="CFDI 4.0 LISTO">CFDI 4.0 LISTO</option>
                          <option value="CARTA PORTE">CARTA PORTE</option>
                          <option value="POR TIMBRAR">{tr('POR TIMBRAR', 'PENDING STAMP')}</option>
                        </select>
                      </label>
                    </div>

                    <span className="mt-1.5 block text-[7px] font-semibold tracking-wider text-slate-400">
                      {tr('LOS FILTROS SE APLICAN AL INSTANTE', 'FILTERS APPLY INSTANTLY')}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  {/* Header Contenedores ISO 6346 (clon exacto de imagen 2) */}
                  <div className="px-3.5 pt-3.5 pb-2.5 border-b border-slate-100">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
                          <Package size={15} />
                        </span>
                        <div className="min-w-0">
                          <strong className="block text-[11px] font-bold text-slate-900 leading-tight tracking-wide">
                            {tr('CONTENEDORES', 'CONTAINERS')}
                          </strong>
                          <span className="block text-[8px] font-semibold text-slate-400 tracking-wider">
                            {tr('SEGUIMIENTO ISO 6346', 'ISO 6346 TRACKING')}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => document.getElementById('heroContainerInput')?.focus()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1220] px-2.5 py-1.5 text-[9.5px] font-bold tracking-wide text-white hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                      >
                        <Plus size={11} aria-hidden="true" />
                        {tr('REGISTRAR CONTENEDOR', 'ADD CONTAINER')}
                      </button>
                    </div>

                    <div className="grid grid-cols-4 gap-2 mb-3 tabular-nums">
                      <div>
                        <span className="block text-[8px] text-slate-400 font-semibold tracking-wider">TOTAL</span>
                        <strong className="text-[15px] font-bold text-slate-900 leading-tight">
                          {containers.length}
                        </strong>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-400 font-semibold tracking-wider">{tr('OPERACIONES', 'ACTIVE')}</span>
                        <strong className="text-[15px] font-bold text-emerald-600 leading-tight">
                          {containers.length}
                        </strong>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-400 font-semibold tracking-wider">{tr('EN RUTA', 'IN TRANSIT')}</span>
                        <strong className="text-[15px] font-bold text-amber-500 leading-tight">
                          {containers.filter((c) => c.status === 'EN RUTA').length}
                        </strong>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-400 font-semibold tracking-wider">{tr('MANUALES', 'MANUAL')}</span>
                        <strong className="text-[15px] font-bold text-indigo-600 leading-tight">
                          {containers.filter((c) => c.status === 'REGISTRADO').length}
                        </strong>
                      </div>
                    </div>

                    {/* Tabs Contenedores */}
                    <div className="flex items-center gap-3.5 border-b border-slate-100 text-[9px] font-bold mb-2.5">
                      {(['TODOS', 'EN RUTA', 'EN ADUANA', 'MANUALES'] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setContainerTab(tab)}
                          className={`pb-1.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                            containerTab === tab
                              ? 'border-[#0B1220] text-slate-900'
                              : 'border-transparent text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    <div className="relative">
                      <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="search"
                        value={containerSearch}
                        onChange={(e) => setContainerSearch(e.target.value)}
                        placeholder={tr('Buscar ISO 6346, ruta o naviera...', 'Search ISO 6346, lane, or carrier...')}
                        aria-label={tr('Buscar contenedores', 'Search containers')}
                        className="w-full rounded-lg border border-slate-200 bg-white pl-7 pr-2.5 py-1.5 text-[10.5px] text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Fondo blueprint con contenedor 3D metálico WISESHIPS */}
                  <div
                    className="flex-1 p-3.5 flex flex-col justify-between overflow-y-auto max-h-[380px]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(226,232,240,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.45) 1px, transparent 1px)',
                      backgroundSize: '26px 26px',
                      backgroundColor: '#FCFDFF',
                    }}
                  >
                    <div className="space-y-2.5">
                      {filteredContainers.map((c) => (
                        <div
                          key={c.iso}
                          className="rounded-xl border border-slate-200/90 bg-white/95 p-2.5 flex items-center justify-between gap-2 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1220] text-white">
                              <Box size={14} />
                            </span>
                            <div className="min-w-0">
                              <strong className="block text-[10.5px] font-bold text-slate-900 tabular-nums">
                                {c.iso}
                              </strong>
                              <span className="block text-[8.5px] text-slate-500 truncate">
                                {c.route} · {c.size}
                              </span>
                            </div>
                          </div>
                          <span className="text-[8px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-1.5 py-0.5 rounded whitespace-nowrap">
                            {c.status}
                          </span>
                        </div>
                      ))}

                      {/* Tarjeta central con contenedor 3D realista estilo imagen 2 */}
                      <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.12)]">
                        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-3 mb-3 flex items-center justify-center">
                          <svg
                            viewBox="0 0 260 110"
                            className="w-full max-w-[215px] h-auto"
                            fill="none"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id="wsContSide" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#E2E8F0" />
                                <stop offset="100%" stopColor="#CBD5E1" />
                              </linearGradient>
                              <linearGradient id="wsContFront" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#F8FAFC" />
                                <stop offset="100%" stopColor="#E2E8F0" />
                              </linearGradient>
                            </defs>
                            {/* Sombra base */}
                            <ellipse cx="132" cy="96" rx="95" ry="7" fill="#CBD5E1" fillOpacity="0.45" />
                            {/* Techo */}
                            <path d="M40 28 L185 16 L220 26 L75 38 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
                            {/* Cara frontal izquierda (puertas) */}
                            <path d="M40 28 L75 38 L75 88 L40 76 Z" fill="url(#wsContSide)" stroke="#64748B" strokeWidth="1" />
                            <line x1="57" y1="33" x2="57" y2="82" stroke="#64748B" strokeWidth="1" />
                            <line x1="50" y1="35" x2="50" y2="79" stroke="#94A3B8" strokeWidth="1" />
                            <line x1="65" y1="37" x2="65" y2="85" stroke="#94A3B8" strokeWidth="1" />
                            {/* Cara lateral principal */}
                            <path d="M75 38 L220 26 L220 75 L75 88 Z" fill="url(#wsContFront)" stroke="#64748B" strokeWidth="1" />
                            {/* Costillas corrugadas */}
                            {[92, 108, 124, 140, 156, 172, 188, 204].map((x) => (
                              <line
                                key={x}
                                x1={x}
                                y1={37 - (x - 75) * 0.08}
                                x2={x}
                                y2={86 - (x - 75) * 0.08}
                                stroke="#CBD5E1"
                                strokeWidth="1.2"
                              />
                            ))}
                            {/* Etiqueta blanca limpia WISESHIPS */}
                            <rect
                              x="86"
                              y="44"
                              width="64"
                              height="18"
                              rx="2"
                              transform="skewY(-4.5)"
                              fill="#FFFFFF"
                              fillOpacity="0.92"
                            />
                            <text
                              x="92"
                              y="56"
                              transform="skewY(-4.5)"
                              fill="#0F172A"
                              fontSize="8.5"
                              fontWeight="800"
                              letterSpacing="0.8"
                            >
                              WISESHIPS
                            </text>
                            <line x1="88" y1="73" x2="112" y2="71" stroke="#3B82F6" strokeWidth="2.2" />
                          </svg>
                        </div>

                        <div className="flex items-center justify-between gap-2 mb-1">
                          <strong className="text-[9.5px] font-bold tracking-wider text-slate-900">
                            {tr('RASTREO ACTIVO ISO 6346', 'ACTIVE ISO 6346 TRACKING')}
                          </strong>
                          <span className="rounded px-1.5 py-0.5 text-[7.5px] font-bold bg-amber-50 text-amber-700 border border-amber-200/70">
                            {tr('EN VIVO', 'LIVE')}
                          </span>
                        </div>
                        <p className="text-[8.5px] text-slate-500 mb-2.5 leading-snug">
                          {tr('MONITOREA ZARPES, DÍAS LIBRES Y UBICACIÓN PORTUARIA POR CONTENEDOR.', 'TRACK SAILINGS, FREE TIME DAYS, AND PORT STATUS PER CONTAINER.')}
                        </p>
                        <button
                          type="button"
                          onClick={() => document.getElementById('heroContainerInput')?.focus()}
                          className="w-full rounded-lg bg-[#0B1220] py-2 text-[9px] font-bold tracking-wider text-white hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          {tr('REGISTRAR CONTENEDOR', 'ADD CONTAINER')}
                        </button>
                      </div>
                    </div>

                    <div className="pt-2.5 mt-2 flex items-center justify-between text-[8px] text-slate-400 font-semibold tabular-nums">
                      <span>
                        1–{filteredContainers.length} DE {filteredContainers.length}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ChevronLeft size={10} />
                        <strong className="text-slate-700">1/1</strong>
                        <ChevronRight size={10} />
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* ZONA 5: Mapa Geoespacial Carto/Mapbox Light con Tarjeta Flotante */}
            <div className="relative flex flex-col bg-[#EDEFF3] min-h-[380px] lg:min-h-[550px] overflow-hidden">
              <div className="relative flex-1 min-h-[260px] sm:min-h-0 overflow-hidden">
                {/* Controles de zoom + / - */}
                <div className="absolute left-3.5 top-3.5 z-10 flex flex-col rounded-xl border border-slate-200/90 bg-white shadow-sm overflow-hidden">
                  <button
                    type="button"
                    aria-label="Acercar mapa"
                    onClick={() => setMapZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
                    className="flex h-7 w-7 items-center justify-center border-b border-slate-200/80 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus size={13} />
                  </button>
                  <button
                    type="button"
                    aria-label="Alejar mapa"
                    onClick={() => setMapZoom((z) => Math.max(0.92, Number((z - 0.1).toFixed(2))))}
                    className="flex h-7 w-7 items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Minus size={13} />
                  </button>
                </div>

                {/* Mapa Vectorial Estilo Carto Light de las capturas */}
                <svg
                  viewBox="0 0 920 500"
                  className="h-full w-full object-cover transition-transform duration-300"
                  style={{ transform: `scale(${mapZoom})` }}
                  role="img"
                  aria-label="Mapa mundial geoespacial de embarques y contenedores WiseShips"
                >
                  <rect width="920" height="500" fill="#ECEFF3" />

                  {/* Continentes detallados con bordes suaves estilo Mapbox Positron */}
                  <g fill="#FFFFFF" stroke="#D8DDE6" strokeWidth="0.9">
                    {/* Groenlandia & Islandia */}
                    <path d="M295,22 L370,18 L395,45 L350,82 L308,78 L285,48 Z" />
                    <path d="M398,74 L424,72 L428,84 L402,86 Z" />

                    {/* Norteamérica, México & Centroamérica */}
                    <path d="M40,56 L175,45 L258,52 L288,92 L248,136 L262,162 L218,195 L208,225 L224,242 L202,248 L175,216 L152,182 L108,148 L52,102 Z" />
                    {/* Fronteras internas sutiles US/MX/CA */}
                    <path d="M98,125 L245,125 M155,182 L212,190" fill="none" stroke="#E5E9F0" strokeWidth="0.7" />

                    {/* Caribe */}
                    <path d="M225,215 L252,218 L248,225 L224,222 Z" />

                    {/* Sudamérica */}
                    <path d="M214,254 L268,264 L318,302 L305,358 L266,408 L236,462 L216,456 L208,382 L198,312 Z" />
                    <path
                      d="M220,305 L286,315 M218,365 L278,370 M228,412 L255,418"
                      fill="none"
                      stroke="#E5E9F0"
                      strokeWidth="0.7"
                    />

                    {/* Reino Unido e Irlanda */}
                    <path d="M432,105 L446,102 L450,124 L434,126 Z" />
                    <path d="M418,112 L427,112 L427,122 L418,122 Z" />

                    {/* Europa Continental & Escandinavia */}
                    <path d="M465,68 L525,52 L548,74 L518,96 L486,98 Z" />
                    <path d="M446,132 L498,118 L552,106 L582,135 L556,166 L512,168 L482,158 L442,165 L436,146 Z" />
                    {/* Italia */}
                    <path d="M498,158 L508,162 L516,184 L506,186 Z" />
                    <path
                      d="M468,136 L535,136 M495,118 L495,158 M522,115 L528,162"
                      fill="none"
                      stroke="#E5E9F0"
                      strokeWidth="0.7"
                    />

                    {/* África */}
                    <path d="M438,184 L518,178 L558,196 L586,244 L568,308 L538,372 L495,392 L478,342 L456,282 L422,248 L418,212 Z" />
                    {/* Madagascar */}
                    <path d="M584,335 L594,330 L592,358 L582,358 Z" />
                    <path
                      d="M425,232 L565,232 M465,184 L478,285 M482,315 L548,315"
                      fill="none"
                      stroke="#E5E9F0"
                      strokeWidth="0.7"
                    />

                    {/* Medio Oriente & Asia */}
                    <path d="M558,176 L615,172 L636,204 L592,226 L562,205 Z" />
                    <path d="M562,88 L792,68 L858,114 L824,185 L778,215 L738,242 L686,258 L645,234 L598,188 L555,148 Z" />
                    {/* Japón e Islas Sudeste Asiático */}
                    <path d="M824,148 L836,142 L834,168 L820,172 Z" />
                    <path d="M748,256 L776,262 L772,275 L744,270 Z" />
                    <path
                      d="M625,142 L785,142 M675,92 L675,235 M725,125 L790,192"
                      fill="none"
                      stroke="#E5E9F0"
                      strokeWidth="0.7"
                    />

                    {/* Oceanía */}
                    <path d="M735,322 L818,312 L842,368 L798,392 L742,374 Z" />
                    <path d="M862,386 L876,378 L874,404 L858,408 Z" />
                  </g>

                  {/* Etiquetas geográficas discretas iguales a Carto Light */}
                  <g fill="#94A3B8" fontSize="8.5" fontWeight="600" letterSpacing="1.1">
                    <text x="396" y="70">ICELAND</text>
                    <text x="150" y="142">UNITED STATES</text>
                    <text x="174" y="218">MÉXICO</text>
                    <text x="242" y="335">BRAZIL</text>
                    <text x="218" y="405">ARGENTINA</text>
                    <text x="415" y="102">UNITED</text>
                    <text x="412" y="111">KINGDOM</text>
                    <text x="452" y="138">FRANCE</text>
                    <text x="442" y="160">SPAIN</text>
                    <text x="488" y="128">GERMANY</text>
                    <text x="446" y="206">ALGERIA</text>
                    <text x="498" y="212">LIBYA</text>
                    <text x="530" y="214">EGYPT</text>
                    <text x="572" y="205">SAUDI</text>
                    <text x="568" y="215">ARABIA</text>
                    <text x="498" y="365">SOUTH</text>
                    <text x="498" y="375">AFRICA</text>
                    <text x="720" y="165">CHINA</text>
                    <text x="766" y="356">AUSTRALIA</text>
                  </g>

                  {/* Ruta geoespacial activa en Operaciones */}
                  {crmView === 'ops' && activeShipment && (
                    <>
                      <path
                        d={`M ${activeShipment.mapCoords.x1} ${activeShipment.mapCoords.y1} Q 490 92 ${activeShipment.mapCoords.x2} ${activeShipment.mapCoords.y2}`}
                        fill="none"
                        stroke="#0B1220"
                        strokeWidth="2.1"
                        strokeDasharray="6 4"
                      />
                      <circle
                        cx={activeShipment.mapCoords.x1}
                        cy={activeShipment.mapCoords.y1}
                        r="5"
                        fill="#FFFFFF"
                        stroke="#0B1220"
                        strokeWidth="2.2"
                      />
                      <circle
                        cx={activeShipment.mapCoords.x2}
                        cy={activeShipment.mapCoords.y2}
                        r="11"
                        fill="#10B981"
                        fillOpacity="0.24"
                      />
                      <circle
                        cx={activeShipment.mapCoords.x2}
                        cy={activeShipment.mapCoords.y2}
                        r="5"
                        fill="#0B1220"
                        stroke="#10B981"
                        strokeWidth="2.2"
                      />
                    </>
                  )}
                </svg>

                {/* Botón flotante de chat asistente abajo derecha */}
                <button
                  type="button"
                  aria-label="Agendar diagnóstico operativo WiseShips"
                  onClick={() => onNavigate('book-call')}
                  className="absolute right-3.5 bottom-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1220] text-white shadow-lg hover:bg-slate-800 transition-transform hover:scale-105 cursor-pointer"
                >
                  <MessageSquare size={14} />
                  <span className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-emerald-400 border border-[#0B1220]" />
                </button>
              </div>

              {/* Tarjeta flotante en desktop/tablet, apilada limpiamente debajo del mapa en móviles pequeños */}
              <div className="relative sm:absolute sm:right-3.5 sm:top-3.5 z-10 m-3 sm:m-0 sm:w-[292px] rounded-2xl border border-slate-200/90 bg-white/98 p-4 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.16)] backdrop-blur-xs">
                {crmView === 'ops' ? (
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[8px] font-bold tracking-wider text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                        {tr('VISTA GENERAL', 'OVERVIEW')}
                      </span>
                      {activeShipment && (
                        <button
                          type="button"
                          onClick={() => setSelectedId(null)}
                          className="text-[8.5px] font-semibold text-slate-400 hover:text-slate-800 cursor-pointer"
                        >
                          {tr('Limpiar selección', 'Clear selection')}
                        </button>
                      )}
                    </div>

                    {activeShipment ? (
                      <>
                        <strong className="block text-[11.5px] font-bold text-slate-900 tracking-tight">
                          {activeShipment.id} · {activeShipment.modeLabel.toUpperCase()}
                        </strong>
                        <p className="text-[9px] text-slate-500 mt-1 leading-relaxed">
                          {activeShipment.originLabel} → {activeShipment.destLabel} ·{' '}
                          <strong className="text-slate-700">{activeShipment.client}</strong>
                        </p>
                        <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[9px]">
                          <span className="inline-flex items-center gap-1 text-slate-600 font-semibold">
                            <MapPin size={11} className="text-emerald-600" />
                            ETA {activeShipment.etaDate}
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate('signup')}
                            className="font-bold text-slate-900 hover:underline cursor-pointer"
                          >
                            {tr('Abrir en cuenta propia →', 'Open in workspace →')}
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <strong className="block text-[11.5px] font-bold text-slate-900 tracking-tight">
                          {tr('SELECCIONA UNA OPERACIÓN', 'SELECT AN OPERATION')}
                        </strong>
                        <p className="text-[8.5px] text-slate-500 mt-1 leading-relaxed uppercase tracking-wide">
                          {tr('EL MAPA CENTRARÁ LA UBICACIÓN REGISTRADA O DE REFERENCIA DEL EXPEDIENTE SELECCIONADO.', 'THE MAP CENTERS THE RECORDED LOCATION OF THE SELECTED SHIPMENT FILE.')}
                        </p>
                      </>
                    )}

                    <div className="relative mt-3">
                      <Search size={11} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="search"
                        value={mapSearchId}
                        onChange={(e) => handleMapIdSearchChange(e.target.value)}
                        placeholder={tr('BUSCAR POR ID DE EXPEDIENTE', 'SEARCH BY FILE ID')}
                        aria-label={tr('Buscar por ID de expediente en el mapa', 'Search by file ID on map')}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-7 pr-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-wide text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterContainer}>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[8px] font-bold tracking-wider text-slate-600 mb-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                      {tr('ALTA RÁPIDA', 'QUICK ADD')}
                    </span>
                    <strong className="block text-[11.5px] font-bold text-slate-900 tracking-tight">
                      {tr('REGISTRA UN CONTENEDOR', 'REGISTER CONTAINER')}
                    </strong>
                    <p className="text-[8.5px] text-slate-500 mt-1 leading-relaxed uppercase tracking-wide">
                      {tr('INGRESA EL NÚMERO ISO 6346 PARA CREAR UN REGISTRO Y ABRIR SU SEGUIMIENTO.', 'ENTER AN ISO 6346 NUMBER TO CREATE A RECORD AND START TRACKING.')}
                    </p>
                    <div className="mt-2.5 flex items-center gap-1.5">
                      <input
                        id="heroContainerInput"
                        type="text"
                        value={newContainerIso}
                        onChange={(e) => setNewContainerIso(e.target.value)}
                        placeholder={tr('EJ. MNBU9031520', 'E.G. MNBU9031520')}
                        aria-label={tr('Código de contenedor ISO 6346', 'ISO 6346 container code')}
                        className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[9.5px] font-semibold uppercase text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-slate-400 hover:bg-[#0B1220] px-2.5 py-1.5 text-[9px] font-bold text-white transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {tr('+ REGISTRAR', '+ REGISTER')}
                      </button>
                    </div>
                    <span className="mt-2 block text-[7.5px] font-semibold tracking-wider text-slate-400">
                      {tr('ISO 6346 · 11 CARACTERES · SIN ESPACIOS', 'ISO 6346 · 11 CHARACTERS · NO SPACES')}
                    </span>
                    <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-2 text-[7.5px] text-slate-500 leading-snug">
                      <Info size={11} className="shrink-0 mt-0.5 text-slate-400" />
                      <span>{tr('LA VISTA GENERAL NO REPRESENTA LA POSICIÓN DE NINGÚN ACTIVO.', 'OVERVIEW MAP SHOWS SAMPLE REFERENCE COORDINATES.')}</span>
                    </div>
                    {containerError && (
                      <p className="mt-1.5 text-[8.5px] font-semibold text-rose-600">{containerError}</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Footer legal / marca inferior clonado de la captura */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#FFFFFF] border-t border-slate-200/90 text-[8.5px] text-slate-500">
            <span className="inline-flex items-center gap-2">
              <WiseShipsPolygonEmblem className="h-4 w-4 rounded" />
              <strong className="font-bold tracking-wider text-slate-900">WISESHIPS</strong>
              <span className="text-slate-400 tracking-wide">
                {tr('PLATAFORMA LOGÍSTICA PARA FREIGHT FORWARDERS Y CONTROL ADUANAL', 'LOGISTICS PLATFORM FOR FREIGHT FORWARDERS & CUSTOMS CONTROL')}
              </span>
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => switchView(crmView === 'ops' ? 'containers' : 'ops')}
                className="inline-flex items-center gap-1 font-bold text-slate-700 hover:text-slate-900 cursor-pointer"
              >
                <ChevronLeft size={10} />
                {tr('Ver', 'View')} {crmView === 'ops' ? tr('Contenedores ISO 6346', 'ISO 6346 Containers') : tr('Operaciones', 'Operations')}
                <ChevronRight size={10} />
              </button>
              <span className="hidden md:inline text-[7.5px] tracking-wider text-slate-400">
                {tr('© 2026 WISESHIPS · CONTROL MULTIMODAL Y ADUANAL', '© 2026 WISESHIPS · MULTIMODAL & CUSTOMS CONTROL')}
              </span>
            </div>
          </div>
        </div>

        {/* Barra de conversión inmediata debajo de la vista previa del CRM */}
        <div className="reveal is-visible mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-[#111111] bg-[#111111] px-5 py-3.5 text-left text-white shadow-[0_14px_34px_-16px_rgba(17,17,17,0.38)]">
          <div className="min-w-0">
            <strong className="block text-sm font-bold text-white">
              {tr('Cada embarque capturado en Excel es margen perdido, demoras evitables y clientes que esperan respuesta.', 'Every shipment tracked in Excel means lost margin, avoidable demurrage, and clients waiting for status.')}
            </strong>
            <span className="block text-xs text-white/75 mt-0.5">
              {tr('Genera tu registro inmediato al panel hoy o agenda un diagnóstico 1-a-1 para migrar tu operación sin frenar cargas.', 'Create your workspace today or book a 1-on-1 engineering session to migrate your operations without halting freight.')}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('signup')}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4FF3F] px-4 py-2 text-xs font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer whitespace-nowrap"
            >
              {tr('Generar Acceso al Panel', 'Create Workspace')}
              <ArrowRight size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('book-call')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
            >
              {tr('Agendar Diagnóstico', 'Book a Call')}
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
