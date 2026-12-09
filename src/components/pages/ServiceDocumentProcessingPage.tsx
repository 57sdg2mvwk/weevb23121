import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  Download,
  FilePlus,
  FileSpreadsheet,
  FileText,
  GitBranch,
  LayoutGrid,
  Mail,
  MessageCircle,
  Paperclip,
  Phone,
  PieChart,
  Plug,
  RefreshCw,
  ShieldCheck,
  Timer,
  Zap,
} from 'lucide-react';
import {
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  BigMarqueeBanner,
  Cta2Banner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface ServiceDocumentProcessingPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

const ALL_SERVICES = [
  {
    label: 'Despacho Multimodal',
    summary: 'Controla embarques marítimos, aéreos, terrestres e intermodales en un tablero en tiempo real.',
    bullets: ['Rastreo geoespacial de buques y unidades', 'Alertas de hitos hacia clientes', 'P&L 360° por embarque'],
  },
  {
    label: 'CFDI 4.0 y Carta Porte',
    summary: 'Timbrado oficial SAT vía FacturAPI alimentado directamente desde cada operación.',
    bullets: ['Cero recaptura de RFCs o mercancías', 'Control multimoneda USD / MXN / EUR', 'Alertas de cartera vencida'],
  },
  {
    label: 'Links de Tracking en Vivo',
    summary: 'Enlaces públicos de cotización, facturas y rastreo geoespacial visibles desde cualquier dispositivo.',
    bullets: ['Sin usuario ni contraseña para importadores', 'Hitos de puerto y frontera en vivo', 'Reduce 70% los correos de estatus'],
  },
  {
    label: 'Voz de Despacho Carriers',
    summary: 'Llamadas automatizadas para confirmar arribos terrestres, citas de andén y entregas POD.',
    bullets: ['Validación de contenedor y placas', 'Sincronización automática de citas', 'Bitácora adjunta al expediente'],
  },
  {
    label: 'CRM Forwarder y Tarifas',
    summary: 'Directorio de clientes, divisas preferentes y tarifario dinámico (Maersk, DHL, Kuehne+Nagel).',
    bullets: ['Comparativo instantáneo de tarifas', 'Conversión a embarque en 1 clic', 'Historial financiero auditado'],
  },
  {
    label: 'Compresión PDF y Bóveda S3',
    summary: 'Comprime expedientes aduanales pesados para VUCEM y portales con historial compartido en S3.',
    bullets: ['Ajuste automático de peso de archivo', 'Historial centralizado por empresa', 'Cifrado privado sin fugas de datos'],
  },
  {
    label: 'Expediente Aduanal y Docs AI',
    active: true,
    summary: '',
    bullets: [],
  },
  {
    label: 'Analítica Financiera 360',
    summary: 'Flujo de efectivo, conciliación de cuentas bancarias y margen neto por embarque.',
    bullets: ['Control de cuentas por cobrar y pagar', 'Saldos multi-divisa actualizados', 'Indicadores listos para dirección'],
  },
  {
    label: 'APIs Carriers y ERP',
    summary: 'Conecta SAP, NetSuite, CONTPAQi, WMS y webhooks EDI/REST directo con WiseShips.',
    bullets: ['Bóveda S3 privada y SLA empresarial', 'Flujos webhook personalizados', 'Propiedad total de tus datos'],
  },
];

const SERVICE_FAQS = [
  {
    num: '01',
    q: '¿Qué documentos logísticos y aduanales puede procesar?',
    a: 'Bills of Lading (BL), guías aéreas (AWB), pedimentos, packing lists, facturas comerciales, constancias fiscales y facturas de proveedores.',
  },
  {
    num: '02',
    q: '¿Comprime automáticamente PDFs para portales aduanales?',
    a: 'Sí. El compresor integrado reduce expedientes escaneados pesados cumpliendo los límites estrictos de VUCEM y portales portuarios, y los respalda en S3.',
  },
  {
    num: '03',
    q: '¿Se conecta directo con CFDI 4.0 y Carta Porte?',
    a: 'Sí. Los pesos, fracciones arancelarias, RFCs y rutas alimentan automáticamente tus plantillas de FacturAPI 4.0.',
  },
  {
    num: '04',
    q: '¿Cómo se resguarda el historial documental de nuestra empresa?',
    a: 'Cada archivo procesado se archiva en almacenamiento cifrado AWS S3 compartido internamente para tu equipo y vinculado al embarque.',
  },
];

export function ServiceDocumentProcessingPage({
  onNavigate,
  onOpenBooking,
  onOpenDetail,
}: ServiceDocumentProcessingPageProps) {
  return (
    <>
      <PageBanner
        word="ADUANAS"
        crumbs={[
          { label: 'Inicio', route: 'home-1' },
          { label: 'Plataforma', route: 'home-1' },
          { label: 'Expediente Aduanal y S3' },
        ]}
        titleLead="Docs Aduanales"
        titleScribble="y Bóveda S3"
        lead="Extrae datos de Bills of Lading, comprime PDFs para portales aduanales e inspecciones y timbra CFDI 4.0 y Carta Porte en segundos."
        primaryButton={{
          label: 'Agendar Reunión',
          onClick: () => onOpenBooking('Reunión: Expediente Aduanal y Compresión S3'),
        }}
        secondaryButton={{
          label: 'Probar Plataforma',
          route: 'signup',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--pipe reveal d-2" aria-hidden="true">
            <span className="pipe__line">
              <i />
            </span>
            <div className="pipe__node">
              <span className="pipe__ico">
                <FilePlus size={18} />
              </span>
              <span>
                <small>Entrada</small>
                <b>BL / Pedimento PDF cargado</b>
              </span>
              <em>0.0s</em>
            </div>
            <div className="pipe__node pipe__node--ai">
              <span className="pipe__ico">
                <Cpu size={18} />
              </span>
              <span>
                <small>Motor WiseShips</small>
                <b>Extrae, comprime y timbra</b>
              </span>
              <em>2.1s</em>
            </div>
            <div className="pipe__outs">
              <span>
                <span className="ic">
                  <CheckCircle2 size={14} />
                </span>
                Fracción y BL extraídos
              </span>
              <span>
                <span className="ic">
                  <CheckCircle2 size={14} />
                </span>
                PDF comprimido S3
              </span>
              <span>
                <span className="ic">
                  <CheckCircle2 size={14} />
                </span>
                CFDI 4.0 timbrado
              </span>
            </div>
            <div className="pipe__runs">
              <b>4,688</b>docs procesados<small>0 errores</small>
            </div>
          </div>
        }
      />

      {/* ===== Detalle del Módulo ===== */}
      <section className="sec">
        <div className="wrap sd">
          <aside className="sd__side" aria-label="Menú de módulos WiseShips">
            <div className="side-box">
              <h2>Todos los Módulos</h2>
              <ul className="side-nav">
                <li>
                  <a
                    href="/service-parcel-shipping"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('service-parcel-shipping');
                    }}
                  >
                    Guías FedEx, Estafeta y DHL
                  </a>
                </li>
                {ALL_SERVICES.map((svc) => (
                  <li key={svc.label}>
                    {svc.active ? (
                      <a
                        aria-current="page"
                        href="/service-document-processing"
                        onClick={(e) => {
                          e.preventDefault();
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {svc.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="w-full text-left border-0 bg-transparent cursor-pointer"
                        onClick={() =>
                          onOpenDetail({
                            tag: 'Módulo WiseShips',
                            title: svc.label,
                            summary: svc.summary,
                            bullets: svc.bullets,
                          })
                        }
                      >
                        {svc.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="side-help">
              <h2>¿Necesitas ayuda?</h2>
              <p>Habla con un especialista logístico. Respondemos en menos de 24 horas.</p>
              <ul>
                <li>
                  <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                    <span className="ic" aria-hidden="true">
                      <MessageCircle size={15} />
                    </span>
                    WhatsApp {WHATSAPP_SUPPORT_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href="tel:+525541628890">
                    <span className="ic" aria-hidden="true">
                      <Phone size={15} />
                    </span>
                    +52 55 4162 8890
                  </a>
                </li>
                <li>
                  <a href="mailto:hola@wiseships.com">
                    <span className="ic" aria-hidden="true">
                      <Mail size={15} />
                    </span>
                    hola@wiseships.com
                  </a>
                </li>
              </ul>
              <button
                type="button"
                className="btn-x cursor-pointer"
                onClick={() => onOpenBooking('Asesoría Expediente Aduanal y S3')}
              >
                Agendar Llamada
                <span className="btn-x__icon">
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </button>
            </div>

            <button
              type="button"
              className="side-file w-full text-left cursor-pointer"
              onClick={() =>
                onOpenDetail({
                  tag: 'Ficha Técnica · Bóveda Aduanal',
                  title: 'Especificaciones: Procesamiento Documental y AWS S3',
                  meta: 'Ficha Técnica · Activo en 1–2 semanas · 99% precisión',
                  summary:
                    'Resumen técnico completo sobre extracción de BLs/pedimentos, compresión automática de PDFs para portales aduanales, timbrado FacturAPI 4.0 y cifrado en nube.',
                  bullets: [
                    'Entradas soportadas: BLs, AWBs, pedimentos, packing lists, facturas comerciales y CSF',
                    'Salidas: FacturAPI 4.0 (CFDI y Carta Porte), bóveda AWS S3 y webhooks ERP',
                    'Seguridad: TLS 1.3 en tránsito, cifrado AES-256 en reposo y aislamiento por empresa',
                  ],
                })
              }
            >
              <span className="side-file__ico" aria-hidden="true">
                PDF
              </span>
              <span>
                <b>Ficha Técnica</b>
                <span>PDF · 34 KB</span>
              </span>
              <span className="ic" aria-hidden="true">
                <Download size={18} />
              </span>
            </button>
          </aside>

          <div className="sd__main">
            {/* Diagrama de Arquitectura */}
            <div
              className="wdiag reveal"
              role="img"
              aria-label="Diagrama de procesamiento documental: BL o pedimento, factura de proveedor y packing list pasan por el núcleo WiseShips hacia archivo S3, PDF comprimido y CFDI timbrado"
            >
              <div className="wdiag__col wdiag__col--in">
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <FilePlus size={16} />
                  </span>
                  BL / Pedimento
                </span>
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  Factura proveedor
                </span>
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <Paperclip size={16} />
                  </span>
                  Packing list
                </span>
              </div>

              <div className="wdiag__hub">
                <span>
                  <span className="ic" aria-hidden="true">
                    <Cpu size={24} />
                  </span>
                  Núcleo
                  <br />
                  WiseShips
                </span>
              </div>

              <div className="wdiag__col wdiag__col--out">
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <Database size={16} />
                  </span>
                  Archivado S3<small>✓</small>
                </span>
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <ShieldCheck size={16} />
                  </span>
                  PDF comprimido<small>✓</small>
                </span>
                <span className="wdiag__node">
                  <span className="ic" aria-hidden="true">
                    <FileSpreadsheet size={16} />
                  </span>
                  CFDI timbrado<small>✓</small>
                </span>
              </div>
            </div>

            <div className="reveal">
              <span className="eyebrow">
                <GitBranch size={14} aria-hidden="true" />
                Visión General
              </span>
              <h2>
                De expedientes pesados a <span className="serif">despacho ágil y limpio</span>
              </h2>
              <p className="lead-text">
                WiseShips lee Bills of Lading, pedimentos, facturas comerciales y gastos de terceros; comprime los PDFs
                al peso requerido por portales aduanales, los guarda en bóveda compartida S3 y sincroniza los campos a
                CFDI 4.0 y Carta Porte.
              </p>
            </div>

            <div className="reveal">
              <h2>Qué automatizamos</h2>
              <ul className="checklist">
                {[
                  'Extracción de BL, AWB y pedimentos',
                  'Compresión PDF para portales aduanales',
                  'Campos para CFDI 4.0 y Carta Porte',
                  'Cruce de facturas de carriers y proveedores',
                  'Validación de Constancias Fiscales (RFC)',
                  'Bóveda documental compartida en AWS S3',
                ].map((item) => (
                  <li key={item}>
                    <span className="ic" aria-hidden="true">
                      <CheckCircle2 size={18} />
                    </span>
                    {item}
                    <span className="auto-switch" aria-hidden="true">
                      Auto
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal">
              <h2>Cómo funciona</h2>
              <ol className="arrows">
                <li>
                  <span>PASO 01</span>Carga el expediente
                </li>
                <li>
                  <span>PASO 02</span>Extrae y valida
                </li>
                <li>
                  <span>PASO 03</span>Comprime para portal
                </li>
                <li>
                  <span>PASO 04</span>Archiva S3 y timbra
                </li>
              </ol>
            </div>

            <div className="reveal">
              <h2>Beneficios clave</h2>
              <div className="benefits">
                <div className="benefit">
                  <span className="ico">
                    <Zap size={20} aria-hidden="true" />
                  </span>
                  <b className="benefit__num">90%</b>
                  <h3>Mayor velocidad</h3>
                </div>
                <div className="benefit">
                  <span className="ico">
                    <ShieldCheck size={20} aria-hidden="true" />
                  </span>
                  <b className="benefit__num">99%</b>
                  <h3>Precisión de datos</h3>
                </div>
                <div className="benefit">
                  <span className="ico">
                    <Timer size={20} aria-hidden="true" />
                  </span>
                  <b className="benefit__num">25 hrs</b>
                  <h3>Ahorro semanal</h3>
                </div>
                <div className="benefit">
                  <span className="ico">
                    <FileSpreadsheet size={20} aria-hidden="true" />
                  </span>
                  <b className="benefit__num">−60%</b>
                  <h3>Captura en Excel</h3>
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2>Herramientas conectadas</h2>
              <ul className="tools">
                <li>
                  <span className="ic" aria-hidden="true">
                    <FileText size={16} />
                  </span>
                  PDF / OCR
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  Correo
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Database size={16} />
                  </span>
                  FacturAPI
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <FileSpreadsheet size={16} />
                  </span>
                  Contabilidad
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Cloud size={16} />
                  </span>
                  AWS S3
                </li>
                <li>
                  <span className="ic" aria-hidden="true">
                    <Plug size={16} />
                  </span>
                  API REST
                </li>
              </ul>
            </div>

            <div className="reveal">
              <h2>Resultados comprobados</h2>
              <div className="results">
                <div>
                  <b>90%</b>Menos tiempo en revisión
                </div>
                <div>
                  <b>99%</b>Exactitud en campos
                </div>
                <div>
                  <b>−60%</b>Captura manual en Excel
                </div>
              </div>
            </div>

            <div className="reveal">
              <h2>Preguntas Frecuentes</h2>
              <div className="faq faq--cards mt-4">
                {SERVICE_FAQS.map((item, idx) => (
                  <details className="faq__item" key={item.num} open={idx === 0}>
                    <summary>
                      <span className="faq__num">{item.num}</span>
                      <span className="faq__q">{item.q}</span>
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Módulos Complementarios ===== */}
      <section className="sec sec--surface">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">
                <LayoutGrid size={14} aria-hidden="true" />
                Módulos Relacionados
              </span>
              <h2>
                Combina perfectamente con <span className="serif">tu gestión aduanal</span>
              </h2>
              <HeadNote text="mejor juntos" />
            </div>
          </div>

          <div className="rel">
            {[
              {
                icon: GitBranch,
                badge: '+20 hrs ahorradas',
                title: 'Flujos Operación y Cobranza',
                desc: 'Conecta cotización, despacho y facturación en un paso.',
                doneText: 'CFDI timbrado',
                runText: 'CRM actualizado',
                summary:
                  'Al combinar el expediente aduanal con el flujo operativo, cada pedimento o BL procesado actualiza el estado del embarque y dispara la facturación sin recaptura.',
                bullets: [
                  'Cero copiar y pegar entre aduanas, tráfico y contabilidad',
                  'Notificaciones automáticas hacia importadores y finanzas',
                  'Más de 20 horas semanales liberadas por equipo',
                ],
              },
              {
                icon: PieChart,
                badge: 'KPIs en vivo',
                title: 'Analítica Financiera 360',
                desc: 'Márgenes por embarque y bancos al día automáticamente.',
                doneText: 'P&L actualizado',
                runText: 'Conciliación lista',
                summary:
                  'Convierte las facturas de proveedores y cobros a clientes en tableros de rentabilidad por carga, alertas de cartera vencida y saldos en USD/MXN.',
                bullets: [
                  'Desglose automático de costos por proveedor y ruta',
                  'Alertas preventivas ante desviación de margen o facturas vencidas',
                  'Reportes ejecutivos listos para dirección',
                ],
              },
              {
                icon: Cpu,
                badge: 'Mejoras semanales',
                title: 'Despacho Multimodal',
                desc: 'Torre de control para carga marítima, aérea e inspecciones.',
                doneText: 'Hito sincronizado',
                runText: 'Tracking enviado',
                summary:
                  'Supervisa contenedores, vuelos, inspecciones y camiones en una sola pantalla con enlaces compartibles de rastreo geoespacial para cada cliente.',
                bullets: [
                  'Enlaces públicos sin fricción ni registro previo',
                  'Catálogo conectado de carriers y tarifas dinámicas',
                  'Actualizaciones cada semana desarrolladas por ingeniería propia',
                ],
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.title}
                  type="button"
                  className={`rel__card reveal${idx ? ` d-${idx}` : ''} text-left cursor-pointer`}
                  onClick={() =>
                    onOpenDetail({
                      tag: `Módulo Relacionado · ${card.badge}`,
                      title: card.title,
                      summary: card.summary,
                      bullets: card.bullets,
                    })
                  }
                >
                  <span className="ico">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="rel__badge">{card.badge}</span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <ul className="svc9__ui" aria-hidden="true">
                    <li>
                      <span className="ic">
                        <CheckCircle2 size={14} />
                      </span>
                      {card.doneText}
                      <b>2s</b>
                    </li>
                    <li className="is-run">
                      <span className="ic">
                        <RefreshCw size={14} />
                      </span>
                      {card.runText}
                      <b>ahora</b>
                    </li>
                  </ul>
                  <span className="link-x">
                    Ver módulo
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <Cta2Banner
        word="BÓVEDA"
        kicker="Desarrolladores propios disponibles esta semana"
        heading="¿Listo para ordenar todos tus expedientes?"
        description="Agenda una reunión de 45 minutos o regístrate para probar la compresión PDF, inspecciones y el timbrado directo en vivo."
        primaryLabel="Agendar Reunión"
        onPrimaryClick={() => onOpenBooking('Reunión: Documentación y Bóveda S3')}
        secondaryMode="booking"
        secondaryLabel="Probar Plataforma"
        onSecondaryClick={() => onNavigate('signup')}
        perks={['Desarrolladores propios', 'Actualizaciones semanales', 'Módulos a la medida']}
        chat={{
          avatar: 'DC',
          name: 'David · Especialista Logístico',
          status: 'En línea · responde en 2 h',
          msg1: '¡Hola! ¿Qué documentos siguen capturando en Excel hoy?',
          msgMe: 'BLs pesados, reportes de inspección y Carta Porte 4.0 😩',
          msg2: 'WiseShips los comprime en S3 y timbra directo con FacturAPI. Lo vemos en 45 min.',
        }}
        badgeText="AGENDA REUNIÓN • AGENDA REUNIÓN • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Reunión operativa de 45 minutos')} />
    </>
  );
}
