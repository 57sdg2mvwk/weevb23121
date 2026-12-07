import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCheck,
  Clock,
  Copy,
  CreditCard,
  DollarSign,
  GitBranch,
  LayoutGrid,
  Mail,
  PieChart,
  Play,
  RefreshCw,
  Server,
  ShoppingCart,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import { IMAGES, type RouteId } from '../data/assets';
import type { ArticleOrDetail } from './Modals';

interface ProblemServicesProps {
  onOpenDetail: (detail: ArticleOrDetail) => void;
  onOpenBooking: (topic?: string) => void;
  onNavigate: (route: RouteId, hash?: string) => void;
}

const SERVICE_DETAILS: Record<string, ArticleOrDetail> = {
  agents: {
    tag: 'Módulo 01 · Despacho Multimodal',
    title: 'Control de Embarques Multimodales',
    summary:
      'Centraliza operaciones marítimas (FCL/LCL), aéreas, terrestres e intermodales en una sola torre de control en tiempo real—reemplazando hojas de cálculo, correos aislados y portales dispersos.',
    bullets: [
      'Estatus en vivo por contenedor, guía aérea (AWB) y caja en cruce fronterizo',
      'Alertas automáticas de hitos hacia importadores, exportadores y agentes aduanales',
      'Rentabilidad 360° por embarque calculada automáticamente en USD, MXN o EUR',
    ],
  },
  workflow: {
    tag: 'Módulo 02 · Flujo Operativo y Cobranza',
    title: 'Operación, Aduanas y Facturación',
    summary:
      'Conecta cotización, reserva con carrier, despacho aduanal, timbrado CFDI 4.0 y cuentas por cobrar en un mismo flujo continuo sin recaptura manual.',
    bullets: [
      'Convierte cotizaciones aprobadas en embarques activos y pre-facturas con un clic',
      'Compresión automática de PDFs para portales aduanales y bóveda en AWS S3',
      'Promedio de +28 horas semanales liberadas por cada coordinador de tráfico',
    ],
  },
  chatbots: {
    tag: 'Módulo 03 · Tracking y Cotizaciones Compartibles',
    title: 'Rastreo Geoespacial y Cotizador Live',
    summary:
      'Entrega a tus clientes enlaces públicos compartibles para revisar cotizaciones dinámicas, descargar CFDIs y seguir sus cargas geoespacialmente 24/7 sin necesidad de crear contraseña.',
    bullets: [
      'Cero fricción: enlaces responsivos para importadores desde cualquier dispositivo',
      'Portal con la marca de tu forwarder y actualizaciones automáticas de ETA',
      'Reduce hasta 70% los correos y llamadas repetitivas de “¿dónde viene mi contenedor?”',
    ],
  },
  voice: {
    tag: 'Módulo 04 · Voz de Despacho con Transportistas',
    title: 'Coordinación de Transporte y Andenes',
    summary:
      'Asistentes de voz inteligentes que validan estatus con líneas de transporte, confirman citas en andén, verifican placas/contenedores y registran pruebas de entrega (POD).',
    bullets: [
      'Seguimiento inmediato con transportistas y operadores en ruta',
      'Confirmación de citas de carga/descarga sincronizada al expediente del embarque',
      'Transcripción completa y bitácora de ETA guardada automáticamente',
    ],
  },
  crm: {
    tag: 'Módulo 05 · CRM Forwarder y Catálogo de Carriers',
    title: 'Directorio de Clientes, Leads y Tarifas',
    summary:
      'Administra prospectos, clientes activos y red de carriers (Maersk Line, DHL Express, Kuehne+Nagel) con tarifarios dinámicos, divisas preferentes y datos fiscales SAT.',
    bullets: [
      'Reglas fiscales (RFC, uso CFDI, divisa por defecto) preconfiguradas por cliente',
      'Conversión directa de lead a cliente con historial comercial y financiero vinculado',
      'Comparativo inmediato de tarifas de compra y venta por ruta marítima, aérea o terrestre',
    ],
  },
  custom: {
    tag: 'Módulo 06 · CFDI 4.0, Carta Porte y APIs',
    title: 'Timbrado SAT, Bancos y Conectores ERP',
    summary:
      'Timbrado oficial CFDI 4.0 y Complemento Carta Porte vía FacturAPI, conciliación de cuentas bancarias multimoneda y webhooks hacia tu ERP contable o WMS.',
    bullets: [
      'Plantillas automatizadas de CFDI 4.0 y Carta Porte alimentadas desde cada embarque',
      'Cuentas por cobrar multimoneda con alertas preventivas de facturas vencidas',
      'Resguardo privado en AWS S3 y API REST para SAP, NetSuite, CONTPAQi y Odoo',
    ],
  },
};

const LOGOS = [
  { key: 'a', label: 'Navis Cargo', cls: 'logo-mark--a', icon: Sparkles },
  { key: 'b', label: 'Vektor Freight', cls: 'logo-mark--b', icon: Sun },
  { key: 'c', label: 'Praxis Aduanas', cls: 'logo-mark--c', icon: LayoutGrid },
  { key: 'd', label: 'Nordic 3PL', cls: 'logo-mark--d', icon: Play },
  { key: 'e', label: 'altamar.', cls: 'logo-mark--e', icon: PieChart },
  { key: 'f', label: 'Meridian', bold: 'Port', cls: 'logo-mark--f', icon: Zap },
];

const TASK_CHIPS = [
  'CFDI 4.0 timbrado',
  'Carta Porte emitida',
  'Cotización enviada',
  'BL comprimido en S3',
  'Ruta GPS actualizada',
  'Tarifa carrier asignada',
  'Pedimento validado',
  'Banco conciliado',
];

export function ProblemServicesSection({ onOpenDetail, onOpenBooking, onNavigate }: ProblemServicesProps) {
  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <>
      {/* ===== Logos de Clientes ===== */}
      <section className="sec--tight logos" aria-label="Empresas que confían en WiseShips">
        <div className="wrap">
          <div className="logos__inner">
            <div className="logos__intro">
              <strong className="logos__num">200+</strong>
              <p>
                Forwarders, importadores y 3PLs operando con WiseShips
                <span className="logos__rating">
                  <span className="stars" aria-hidden="true">
                    ★★★★★
                  </span>{' '}
                  4.9/5 calificación
                </span>
              </p>
            </div>

            <div className="marquee logos__marquee">
              {[0, 1].map((loop) => (
                <div className="marquee__track" key={loop} aria-hidden={loop === 1}>
                  {LOGOS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <span key={`${loop}-${item.key}`} className={`logo-mark ${item.cls}`}>
                        <Icon size={22} aria-hidden="true" />
                        {item.label}
                        {item.bold && <b>{item.bold}</b>}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Problema vs Solución ===== */}
      <section className="sec" id="problem">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="reveal">
              Seguir en Excel te hace <span className="serif grad-text">perder clientes y tiempo.</span>
            </h2>
            <p className="reveal d-1">
              Mientras tu mesa de tráfico busca archivos sueltos y responde estatus por WhatsApp, otros forwarders ya
              cotizan en segundos y comparten tracking en vivo.
            </p>
          </div>

          <div className="versus">
            <div className="versus__side versus__side--before reveal">
              <span className="versus__label">
                <AlertCircle size={16} aria-hidden="true" />
                Sin WiseShips
              </span>
              <h3>Cada hora en Excel cuesta clientes y demoras</h3>
              <div className="chaos">
                <div className="chaos__note">
                  <Copy size={20} aria-hidden="true" />
                  <span>
                    Cotizaciones lentas en hojas de cálculo
                    <small>Pierdes embarques frente a forwarders más ágiles</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <Clock size={20} aria-hidden="true" />
                  <span>
                    Llamadas de “¿dónde viene mi carga?”
                    <small>Horas diarias perdidas dando estatus por teléfono</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <Server size={20} aria-hidden="true" />
                  <span>
                    BLs, días libres y aduanas sin control
                    <small>Errores de captura, demoras y margen oculto</small>
                  </span>
                </div>
                <div className="chaos__note">
                  <DollarSign size={20} aria-hidden="true" />
                  <span>
                    Carta Porte y cobranza desconectadas
                    <small>Recaptura manual entre tráfico y administración</small>
                  </span>
                </div>
              </div>
            </div>

            <span className="versus__vs" aria-hidden="true">
              vs
            </span>

            <div className="versus__side versus__side--after reveal d-2">
              <span className="versus__label">
                <Sparkles size={16} aria-hidden="true" />
                Con WiseShips
              </span>
              <h3>Control logístico multimodal unificado.</h3>
              <p>
                Cotizador de fletes, expedientes Master/House BL, tracking geoespacial, facturación CFDI 4.0 y P&amp;L
                por embarque en un solo centro operativo.
              </p>
              <ul className="auto-list">
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  Marítimo FCL/LCL, aéreo, terrestre e intermodal
                  <span className="auto-tag">tiempo real</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  Cotizaciones y enlaces de tracking live
                  <span className="auto-tag">&lt; 10 seg</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  CFDI 4.0 y Carta Porte automatizados
                  <span className="auto-tag">FacturAPI</span>
                </li>
                <li>
                  <span className="auto-check" aria-hidden="true">
                    <CheckCheck size={16} />
                  </span>
                  Márgenes por embarque y bancos USD/MXN
                  <span className="auto-tag">KPIs 360°</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="reveal mt-7 flex flex-col md:flex-row items-center justify-between gap-4 rounded-3xl border border-[#E5E5E0] bg-[#F5F5F0] px-6 py-5">
            <div>
              <strong className="block text-base font-bold text-[#111111]">
                No sigas perdiendo clientes ni horas operativas en Excel.
              </strong>
              <span className="block text-sm text-[#5C5C56] mt-0.5">
                Activa tu plataforma WiseShips hoy mismo o agenda un diagnóstico para migrar tus embarques en días.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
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
                onClick={() => onOpenBooking('Diagnóstico: Migrar operación de Excel a WiseShips')}
              >
                Agendar Diagnóstico
                <span className="btn-x__icon">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Módulos Bento WiseShips ===== */}
      <section className="sec sec--surface" id="services">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Módulos WiseShips</span>
              <h2>
                Diseñado para forwarders <span className="serif">que operan a escala</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Desde el despacho multimodal y cotización con carriers hasta el timbrado CFDI 4.0 y rastreo geoespacial,
              centraliza toda tu operación logística.
            </p>
          </div>

          <div className="bento">
            {/* 01 */}
            <article className="svc reveal" onMouseMove={handleCardMove}>
              <div className="svc__ui" aria-hidden="true">
                <div className="mini-task">
                  <Sparkles size={14} className="ic-done" />
                  Sincronizar FCL · Maersk
                  <span>listo</span>
                </div>
                <div className="mini-task">
                  <Sparkles size={14} className="ic-done" />
                  Emitir Carta Porte 4.0
                  <span>listo</span>
                </div>
                <div className="mini-task">
                  <RefreshCw size={14} className="is-run" />
                  Transmitir hitos GPS
                  <span>en vivo</span>
                </div>
              </div>
              <h3>Despacho Multimodal</h3>
              <p>Controla embarques marítimos, aéreos, terrestres e intermodales en tiempo real desde un tablero.</p>
              <div className="svc__foot">
                <button type="button" className="link-x" onClick={() => onOpenDetail(SERVICE_DETAILS.agents)}>
                  Ver detalle <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="svc__num">01</span>
              </div>
            </article>

            {/* 02 */}
            <article className="svc reveal d-1" onMouseMove={handleCardMove}>
              <div className="svc__ui" aria-hidden="true">
                <div className="mini-flow">
                  <span className="mini-flow__node">
                    <ShoppingCart size={20} />
                  </span>
                  <span className="mini-flow__link" />
                  <span className="mini-flow__node mini-flow__node--hot">
                    <GitBranch size={20} />
                  </span>
                  <span className="mini-flow__link" />
                  <span className="mini-flow__node">
                    <CreditCard size={20} />
                  </span>
                  <span className="mini-flow__link" />
                  <span className="mini-flow__node">
                    <Mail size={20} />
                  </span>
                </div>
              </div>
              <h3>Flujos Operación y Cobranza</h3>
              <p>Automatiza el pase de cotización a embarque, validación aduanal, timbrado CFDI y cobranza.</p>
              <div className="svc__foot">
                <button type="button" className="link-x" onClick={() => onOpenDetail(SERVICE_DETAILS.workflow)}>
                  Ver detalle <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="svc__num">02</span>
              </div>
            </article>

            {/* 03 */}
            <article className="svc reveal d-2" onMouseMove={handleCardMove}>
              <div className="svc__ui" aria-hidden="true">
                <div className="mini-chat">
                  <p className="is-user">¿Dónde viene el contenedor MSCU-841?</p>
                  <p className="is-bot">Liberado en Manzanillo · ETA Guadalajara 14:30. Enlace en vivo adjunto.</p>
                  <p className="is-user">¡Excelente!</p>
                </div>
              </div>
              <h3>Tracking y Cotizaciones Live</h3>
              <p>Enlaces geoespaciales compartibles y cotizaciones dinámicas visibles en cualquier pantalla 24/7.</p>
              <div className="svc__foot">
                <button type="button" className="link-x" onClick={() => onOpenDetail(SERVICE_DETAILS.chatbots)}>
                  Ver detalle <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="svc__num">03</span>
              </div>
            </article>

            {/* 04 */}
            <article className="svc svc--wide reveal" onMouseMove={handleCardMove}>
              <div className="svc__ui" aria-hidden="true">
                <div className="mini-voice">
                  <div className="wave">
                    <span className="h-20" />
                    <span className="h-50" />
                    <span className="h-80" />
                    <span className="h-35" />
                    <span className="h-full" />
                    <span className="h-65" />
                    <span className="h-35" />
                    <span className="h-80" />
                    <span className="h-50" />
                    <span className="h-20" />
                    <span className="h-65" />
                    <span className="h-full" />
                    <span className="h-50" />
                    <span className="h-35" />
                    <span className="h-80" />
                    <span className="h-20" />
                    <span className="h-50" />
                    <span className="h-65" />
                    <span className="h-35" />
                    <span className="h-20" />
                  </div>
                  <span className="mini-voice__time">00:42 · Cita en andén confirmada</span>
                </div>
              </div>
              <h3>Voz de Despacho con Carriers</h3>
              <p>Asistentes de voz que confirman ETAs terrestres, previos en aduana y citas de entrega automáticamente.</p>
              <div className="svc__foot">
                <button type="button" className="link-x" onClick={() => onOpenDetail(SERVICE_DETAILS.voice)}>
                  Ver detalle <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="svc__num">04</span>
              </div>
            </article>

            {/* 05 */}
            <article className="svc svc--wide reveal d-1" onMouseMove={handleCardMove}>
              <div className="svc__ui" aria-hidden="true">
                <div className="mini-crm__row">
                  <span className="mini-crm__av av-a">ML</span>
                  <span>
                    Maersk Line · Marítimo FCL
                    <span className="mini-crm__bar">
                      <span className="w-92" />
                    </span>
                  </span>
                  <span className="mini-crm__score">Conectado</span>
                </div>
                <div className="mini-crm__row">
                  <span className="mini-crm__av av-b">DH</span>
                  <span>
                    DHL Express · Aéreo Prioritario
                    <span className="mini-crm__bar">
                      <span className="w-74" />
                    </span>
                  </span>
                  <span className="mini-crm__score">Activo</span>
                </div>
                <div className="mini-crm__row">
                  <span className="mini-crm__av av-c">KN</span>
                  <span>
                    Kuehne+Nagel · Aduanas
                    <span className="mini-crm__bar">
                      <span className="w-48" />
                    </span>
                  </span>
                  <span className="mini-crm__score mini-crm__score--mid">Cotizado</span>
                </div>
              </div>
              <h3>CRM Forwarder y Red de Carriers</h3>
              <p>Directorio de clientes y leads, divisas configurables y catálogo vivo de tarifas con carriers.</p>
              <div className="svc__foot">
                <button type="button" className="link-x" onClick={() => onOpenDetail(SERVICE_DETAILS.crm)}>
                  Ver detalle <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="svc__num">05</span>
              </div>
            </article>

            {/* 06 */}
            <article className="svc svc--wide reveal" onMouseMove={handleCardMove}>
              <div className="svc__ui" aria-hidden="true">
                <pre className="mini-code">
                  <span className="c">{'// CFDI 4.0 + Carta Porte + Bóveda S3\n'}</span>
                  <span className="k">const</span> carga = wiseships.<span className="k">dispatch</span>({'{'}
                  {'\n  '}modo: <span className="s">&quot;maritimo-fcl&quot;</span>,{'\n  '}carrier: [
                  <span className="s">&quot;maersk&quot;</span>, <span className="s">&quot;dhl&quot;</span>],{'\n  '}cfdi:{' '}
                  <span className="s">&quot;carta-porte-4.0&quot;</span>
                  {'\n'}
                  {'}'});
                </pre>
              </div>
              <h3>CFDI 4.0, Carta Porte y APIs</h3>
              <p>Timbrado oficial vía FacturAPI, compresión PDF en AWS S3 e integración directa con tu ERP.</p>
              <div className="svc__foot">
                <button type="button" className="link-x" onClick={() => onOpenDetail(SERVICE_DETAILS.custom)}>
                  Ver detalle <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="svc__num">06</span>
              </div>
            </article>

            {/* 07 */}
            <article className="svc svc--wide reveal d-1" onMouseMove={handleCardMove}>
              <div className="svc__ui p-0 relative overflow-hidden" style={{ padding: 0 }} aria-hidden="true">
                <img
                  className="absolute inset-0 h-full w-full object-cover"
                  src={IMAGES.controlTower}
                  alt="Torre de control de operaciones logísticas WiseShips con monitoreo global de embarques"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <h3>¿Necesitas un módulo a la medida?</h3>
              <p>
                Somos la única plataforma con desarrolladores propios y actualizaciones cada semana para adaptar el CRM a tu
                forwarder o empresa de inspecciones.
              </p>
              <div className="svc__foot">
                <button
                  type="button"
                  className="link-x"
                  onClick={() => onOpenBooking('Reunión: Desarrollo de módulos a la medida CRM WiseShips')}
                >
                  Agendar Reunión <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="svc__num">+</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Marquee de Tareas ===== */}
      <div className="sec--tight task-marquee" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((loop) => (
            <div className="marquee__track" key={loop}>
              {TASK_CHIPS.map((chip) => (
                <span className="task-chip" key={`${loop}-${chip}`}>
                  <Sparkles size={16} />
                  {chip}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
