import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  Calendar,
  ChefHat,
  Clock,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  GraduationCap,
  Headphones,
  HeartPulse,
  Mail,
  MessageSquare,
  MessageSquareHeart,
  PhoneCall,
  Scale,
  SearchCheck,
  ShieldAlert,
  ShoppingCart,
  TrendingUp,
  Wand2,
} from 'lucide-react';
import type { RouteId } from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  AnimatedCounter,
  BigMarqueeBanner,
  Cta2Banner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface UseCasesPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

const REEL_ITEMS = [
  { icon: GitBranch, title: 'Freight Forwarders', desc: 'De cotización a despacho en segundos', stat: '+62%' },
  { icon: FileSpreadsheet, title: 'Agentes Aduanales', desc: 'Comprime y valida pedimentos', stat: '90%' },
  { icon: ShoppingCart, title: 'Importadores', desc: 'Enlaces en vivo de contenedor y ETA', stat: '70%' },
  { icon: Building, title: 'Exportadores', desc: 'Timbra CFDI 4.0 y Carta Porte', stat: '24/7' },
  { icon: Scale, title: 'Operadores 3PL', desc: 'Automatiza cobranza multimoneda', stat: '−8h' },
  { icon: TrendingUp, title: 'Flota Intermodal', desc: 'Estatus geoespacial de carriers', stat: '3x' },
  { icon: GitBranch, title: 'Freight Forwarders', desc: 'De cotización a despacho en segundos', stat: '+62%' },
  { icon: FileSpreadsheet, title: 'Agentes Aduanales', desc: 'Comprime y valida pedimentos', stat: '90%' },
  { icon: ShoppingCart, title: 'Importadores', desc: 'Enlaces en vivo de contenedor y ETA', stat: '70%' },
];

const INDUSTRIES = [
  {
    name: 'Freight Forwarders',
    stat: '+62%',
    unit: 'cargas operadas',
    problem: 'Hojas de Excel, portales de navieras y chats aislados frenan cada despacho.',
    solution: 'Centraliza embarques marítimos, aéreos, terrestres e intermodales en un tablero.',
    icon: GitBranch,
    variant: 'wide-dark',
    bullets: [
      'Convierte cotizaciones aprobadas en embarques activos y asientos financieros',
      'Enlaces públicos de tracking y cotización PDF responsivos en cualquier celular',
      'Administra carriers como Maersk Line, DHL Express y Kuehne+Nagel en un catálogo',
    ],
  },
  {
    name: 'Importadores y Exportadores',
    stat: '−70%',
    unit: 'correos de estatus',
    problem: 'Los equipos pierden horas pidiendo ETAs de contenedores y estatus aduanal.',
    solution: 'Rastreo geoespacial en tiempo real con alertas automáticas de hitos.',
    icon: ShoppingCart,
    variant: 'default',
    bullets: [
      'Hitos de puerto, aeropuerto y frontera publicados en vivo automáticamente',
      'Visibilidad de costos puestos en destino (landed cost) en USD, MXN y EUR',
      'Un enlace limpio para proveedores y equipos internos de cadena de suministro',
    ],
  },
  {
    name: 'Agentes Aduanales',
    stat: '90%',
    unit: 'docs más ágiles',
    problem: 'PDFs pesados y revisión manual de BLs atascan los portales de aduana.',
    solution: 'Extracción inteligente, compresión PDF y bóveda compartida en AWS S3.',
    icon: FileSpreadsheet,
    variant: 'lime',
    bullets: [
      'Comprime BLs, packing lists y pedimentos para límites de VUCEM y aduanas',
      'Extrae fracciones arancelarias, pesos, bultos y RFC automáticamente',
      'Historial compartido por empresa resguardado en almacenamiento AWS S3',
    ],
  },
  {
    name: 'CFDI 4.0 y Finanzas',
    stat: '4 seg',
    unit: 'timbrado SAT',
    problem: 'La Carta Porte manual y facturas vencidas retrasan la cobranza.',
    solution: 'Timbrado FacturAPI 4.0, conciliación bancaria y alertas de cartera.',
    icon: Scale,
    variant: 'default',
    bullets: [
      'Emisión oficial de CFDI 4.0 y Complemento Carta Porte directo desde el embarque',
      'Banners automáticos de facturas vencidas y recordatorios a clientes',
      'Bloqueo de divisa preferida por cuenta de cliente y documento fiscal',
    ],
  },
  {
    name: 'Carga Marítima (FCL / LCL)',
    stat: '100%',
    unit: 'visibilidad naviera',
    problem: 'Congestión portuaria y cambios de zarpe toman por sorpresa al equipo.',
    solution: 'Seguimiento automatizado de contenedores conectado a líneas navieras.',
    icon: Building,
    variant: 'default',
    bullets: [
      'Control en vivo de ETA de buque, liberación en terminal y días libres de demora',
      'Actualizaciones automáticas de hitos enviadas directo al consignatario',
      'Prorrateo de costos de consolidación entre Master BL y House BLs',
    ],
  },
  {
    name: 'Autotransporte y Cruce',
    stat: '24/7',
    unit: 'despacho y GPS',
    problem: 'Llamadas a operadores y programación de andenes saturan a tráfico.',
    solution: 'Rastreo geoespacial, voz de despacho con carriers y Carta Porte.',
    icon: Headphones,
    variant: 'wide',
    bullets: [
      'Geocercas y alertas GPS en corredores nacionales y cruce México–EE. UU.',
      'Complemento Carta Porte automático vinculado a operador, tracto y placas',
      'Confirmación de citas en andén y registro de prueba de entrega (POD)',
    ],
  },
  {
    name: 'Carga Aérea (AWB)',
    stat: '−50%',
    unit: 'tiempo al cotizar',
    problem: 'Cotizaciones urgentes esperan horas por cálculo volumétrico y recargos.',
    solution: 'Tarifario dinámico aéreo con cálculo automático y tracking de guía.',
    icon: TrendingUp,
    variant: 'default',
    bullets: [
      'Cálculo dinámico de peso cobrable (kg volumétrico), fuel y seguridad',
      'Cotizaciones compartibles aprobadas por el cliente con un solo clic',
      'Hitos de vuelo desde recolección hasta liberación en aduana aeroportuaria',
    ],
  },
  {
    name: 'Operadores 3PL y Almacén',
    stat: '360°',
    unit: 'control de margen',
    problem: 'Demoras, almacenajes y maniobras se quedan sin refacturar al cierre.',
    solution: 'Libro operativo, aduanal y financiero unificado por cada embarque.',
    icon: GraduationCap,
    variant: 'default',
    bullets: [
      'Asigna estadías, almacenajes y gastos aduanales directo al P&L del embarque',
      'Rentabilidad bruta en tiempo real por cliente, ruta y ejecutivo comercial',
      'Conciliación bancaria automatizada de transferencias recibidas',
    ],
  },
  {
    name: 'Comercial y Prospectos',
    stat: '2x',
    unit: 'cierre de cuotas',
    problem: 'Los leads se enfrían en bandeja esperando tarifas y tiempos de tránsito.',
    solution: 'CRM comercial con conversión lead-a-cliente y tarifario instantáneo.',
    icon: ChefHat,
    variant: 'default',
    bullets: [
      'Control de estatus de prospectos, divisa preferente y condiciones comerciales',
      'Convierte propuestas ganadoras en clientes activos en un clic',
      'Recordatorios de seguimiento hasta confirmar el booking',
    ],
  },
] as const;

const EXPLORER_TABS = [
  {
    id: 'ux-1',
    label: 'Freight Forwarders',
    icon: GitBranch,
    icoClass: 'ico--c5',
    heading: 'Un importador solicita cotización marítima FCL + terrestre',
    steps: [
      { icon: Mail, text: 'Ingresa RFQ al CRM' },
      { icon: Cpu, text: 'Cruza tarifas Maersk/carriers' },
      { icon: Calendar, text: 'Envía link de cotización' },
      { icon: SearchCheck, text: 'Convierte a embarque vivo' },
    ],
    metric: '+62%',
    metricLabel: 'embarques operados',
    note: 'Vektor Cargo cotiza y despacha 3 veces más rápido.',
    ctaLabel: 'Explorar Flujo Forwarder',
  },
  {
    id: 'ux-2',
    label: 'Agentes Aduanales',
    icon: FileSpreadsheet,
    icoClass: 'ico--c1',
    heading: 'Llega un paquete de pedimento y BL para despacho',
    steps: [
      { icon: FileText, text: 'Sube PDFs a bóveda' },
      { icon: Cpu, text: 'Extrae fracciones y RFC' },
      { icon: ShieldAlert, text: 'Comprime para portal VUCEM' },
      { icon: Database, text: 'Archiva en AWS S3 empresa' },
    ],
    metric: '90%',
    metricLabel: 'menos tiempo documental',
    note: 'Praxis Aduanas eliminó rechazos por peso de archivo en portales.',
    ctaLabel: 'Explorar Flujo Aduanal',
  },
  {
    id: 'ux-3',
    label: 'CFDI y Finanzas',
    icon: Scale,
    icoClass: 'ico--c4',
    heading: 'Una carga fronteriza requiere Carta Porte 4.0',
    steps: [
      { icon: FileText, text: 'Embarque pasa a despacho' },
      { icon: Cpu, text: 'FacturAPI 4.0 timbra CFDI' },
      { icon: ShieldAlert, text: 'Actualiza P&L multimoneda' },
      { icon: Database, text: 'Sincroniza saldo bancario' },
    ],
    metric: '4 seg',
    metricLabel: 'tiempo de timbrado SAT',
    note: 'Cero recaptura entre tráfico y contabilidad.',
    ctaLabel: 'Explorar Flujo Fiscal',
  },
  {
    id: 'ux-4',
    label: 'Importadores y 3PL',
    icon: PhoneCall,
    icoClass: 'ico--c3',
    heading: 'El cliente consulta el ETA de su contenedor en ruta',
    steps: [
      { icon: MessageSquare, text: 'Abre enlace en su celular' },
      { icon: Clock, text: 'Consulta mapa GPS en vivo' },
      { icon: Calendar, text: 'Cita de andén confirmada' },
      { icon: MessageSquareHeart, text: 'Descarga POD y CFDI' },
    ],
    metric: '−70%',
    metricLabel: 'llamadas de seguimiento',
    note: 'Los clientes de Navis Cargo siguen su carga sin escribir correos.',
    ctaLabel: 'Explorar Flujo Tracking',
  },
];

export function UseCasesPage({ onNavigate, onOpenBooking, onOpenDetail }: UseCasesPageProps) {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = EXPLORER_TABS[activeTab];

  return (
    <>
      <PageBanner
        word="CASOS"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Casos de Uso' }]}
        titleLead="Casos de"
        titleScribble="Uso"
        lead="Diseñado para freight forwarders, empresas de inspecciones, importadores, agentes aduanales y operadores 3PL que dejan atrás el Excel."
        primaryButton={{
          label: 'Agendar Reunión',
          onClick: () => onOpenBooking('Reunión enfocada por industria'),
        }}
        secondaryButton={{
          label: 'Ver Casos de Éxito',
          route: 'case-studies',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--reel reveal d-2" aria-hidden="true">
            <div className="reel">
              <div className="reel__head">
                <b>Operando ahora</b>
                <span>
                  <span className="dot" />
                  350+ activos
                </span>
              </div>
              <div className="reel__window">
                <span className="reel__frame" />
                <ul className="reel__track">
                  {REEL_ITEMS.map((item, idx) => {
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
              encuentra tu
              <br />
              operación
            </span>
          </div>
        }
      />

      {/* ===== Industrias y Especialidades ===== */}
      <section className="sec" id="industries">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Especialidades</span>
              <h2>
                Flujos logísticos para <span className="serif">cada operación</span>
                <HeadNote text="multimodal" />
              </h2>
            </div>
            <p className="reveal d-1">
              Pasa el cursor sobre cualquier tarjeta para ver el cuello de botella que eliminamos y cómo WiseShips lo
              resuelve de principio a fin.
            </p>
          </div>

          <div className="indy">
            {INDUSTRIES.map((ind, idx) => {
              const Icon = ind.icon;
              const modClass =
                ind.variant === 'wide-dark'
                  ? ' indy__card--wide indy__card--dark'
                  : ind.variant === 'lime'
                    ? ' indy__card--lime'
                    : ind.variant === 'wide'
                      ? ' indy__card--wide'
                      : '';
              const delay = idx % 3 === 1 ? ' d-1' : idx % 3 === 2 ? ' d-2' : '';

              return (
                <button
                  key={ind.name}
                  type="button"
                  className={`indy__card${modClass} reveal${delay} text-left cursor-pointer`}
                  onClick={() =>
                    onOpenDetail({
                      tag: `Automatización · ${ind.name}`,
                      title: `${ind.name}: ${ind.stat} ${ind.unit}`,
                      summary: `${ind.problem} ${ind.solution}`,
                      bullets: [...ind.bullets],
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
                    <b>{ind.stat}</b>
                    {ind.unit}
                  </span>
                  <span className="indy__name">{ind.name}</span>
                  <span className="indy__ps">
                    <span className="indy__p">
                      <em>Problema</em>
                      {ind.problem}
                    </span>
                    <span className="indy__s">
                      <em>Solución</em>
                      {ind.solution}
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
              onClick={() => onOpenBooking('Flujo logístico a medida')}
            >
              <span className="indy__plus" aria-hidden="true">
                <Wand2 size={24} />
              </span>
              <span className="indy__name">¿Módulos a la medida?</span>
              <span className="indy__asktxt">
                Nuestro equipo propio de desarrollo adapta flujos para cargas proyecto, inspecciones previas, hazmat y cadena fría.
              </span>
              <span className="indy__asklink">
                Agenda una reunión
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Explorador de Flujos ===== */}
      <section className="sec sec--surface" id="explorer">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <GitBranch size={14} aria-hidden="true" />
                Explorador de Flujos
              </span>
              <h2>
                Explora cada paso <span className="serif">según tu rol</span>
                <HeadNote text="elige una pestaña" />
              </h2>
            </div>
            <p className="reveal d-1">
              Selecciona un perfil operativo para ver paso a paso cómo WiseShips ejecuta el proceso y qué resultados
              genera.
            </p>
          </div>

          <div className="uxp reveal">
            <div className="uxp__tabs" role="tablist" aria-label="Perfiles logísticos">
              {EXPLORER_TABS.map((tab, idx) => {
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
                <span>Resultado típico</span>
                <b>{currentTab.metric}</b>
                <p>
                  <strong>{currentTab.metricLabel}</strong>
                  <br />
                  {currentTab.note}
                </p>
                <button
                  type="button"
                  className="link-x border-0 bg-transparent cursor-pointer"
                  onClick={() => onOpenBooking(`Demo: ${currentTab.label}`)}
                >
                  {currentTab.ctaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Cifras de Impacto ===== */}
      <section className="sec pb-0" aria-label="Impacto operativo en números">
        <div className="wrap">
          <div className="nums reveal">
            <span className="nums__word" aria-hidden="true">
              IMPACTO
            </span>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--icons" aria-hidden="true">
                <span className="ic">
                  <ShoppingCart size={16} />
                </span>
                <span className="ic">
                  <Building size={16} />
                </span>
                <span className="ic">
                  <HeartPulse size={16} />
                </span>
                <span className="ic">
                  <FileSpreadsheet size={16} />
                </span>
                <span className="ic">
                  <Scale size={16} />
                </span>
                <span className="ic">
                  <ChefHat size={16} />
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={12} />
                <em>+</em>
              </span>
              <b className="nums__label">Verticales logísticas</b>
              <small>De carga general a cadena fría</small>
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
                <AnimatedCounter target={350} />
                <em>+</em>
              </span>
              <b className="nums__label">Flujos activos</b>
              <small>Monitoreados 24/7 en la nube</small>
            </div>

            <div className="nums__cell">
              <div className="nums__vis nums__vis--ring" aria-hidden="true">
                <span>
                  <b>85%</b>
                </span>
              </div>
              <span className="stat__num">
                <AnimatedCounter target={85} />
                <em>%</em>
              </span>
              <b className="nums__label">Captura automatizada</b>
              <small>Menos trabajo manual por carga</small>
            </div>

            <div className="nums__cell nums__cell--hl">
              <div className="nums__vis nums__vis--clock" aria-hidden="true">
                <Clock size={22} />
              </div>
              <span className="stat__num">
                <AnimatedCounter target={40} />
                <em>h</em>
              </span>
              <b className="nums__label">Ahorradas al mes por equipo</b>
              <small>Tiempo libre para atender clientes</small>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word="A MEDIDA"
        kicker="Desarrolladores propios disponibles esta semana"
        heading="¿Tienes un flujo logístico o de inspección específico?"
        description="Adaptamos el CRM, desarrollamos módulos a la medida y liberamos mejoras cada semana para tu operación."
        primaryLabel="Agendar Reunión"
        onPrimaryClick={() => onOpenBooking('Reunión sobre módulos a la medida')}
        secondaryMode="booking"
        secondaryLabel="Probar Plataforma"
        onSecondaryClick={() => onNavigate('signup')}
        perks={['Desarrolladores propios', 'Actualizaciones semanales', 'Cero Excel']}
        chat={{
          avatar: 'DC',
          name: 'David · Soluciones Freight',
          status: 'En línea · responde en 2 h',
          msg1: '¡Hola! ¿Qué rutas o reportes siguen haciendo en Excel hoy?',
          msgMe: 'Seguimiento de contenedores e inspecciones previas en puerto 😩',
          msg2: 'WiseShips los automatiza de punta a punta y adaptamos módulos a tu medida. Lo vemos en 30 min.',
        }}
        badgeText="AGENDA REUNIÓN • AGENDA REUNIÓN • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Reunión operativa de 30 minutos')} />
    </>
  );
}
