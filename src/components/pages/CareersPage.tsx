import { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Copy,
  Cpu,
  Globe,
  Layers,
  Mail,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Ship,
  Sparkles,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { JOBS_EMAIL, type RouteId } from '../../data/assets';
import type { ArticleOrDetail } from '../Modals';
import {
  BigMarqueeBanner,
  Cta2Banner,
  HeadNote,
  PageBanner,
} from './SharedPageSections';

interface CareersPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

type RoleDepartmentKey = 'all' | 'engineering' | 'product' | 'operations';

interface RoleOpening {
  id: string;
  num: string;
  departmentKey: Exclude<RoleDepartmentKey, 'all'>;
  departmentLabel: string;
  title: string;
  modality: string;
  type: string;
  focus: string;
  summary: string;
  stack: string[];
  responsibilities: string[];
  profile: string[];
}

export function CareersPage({ onNavigate, onOpenDetail }: CareersPageProps) {
  const { tr } = useLanguage();
  const [departmentFilter, setDepartmentFilter] = useState<RoleDepartmentKey>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const dossierRef = useRef<HTMLElement | null>(null);

  const heroTracks = [
    {
      icon: Code2,
      title: tr('Ingeniería & Conectores API', 'Engineering & Carrier APIs'),
      desc: tr(
        'React, TypeScript, Node.js, AWS S3, CFDI 4.0 y paqueterías',
        'React, TypeScript, Node.js, AWS S3, CFDI 4.0 & parcel carriers'
      ),
      meta: tr('3 vacantes', '3 open roles'),
      highlight: true,
    },
    {
      icon: Layers,
      title: tr('Producto & Diseño UI/UX', 'Product & UI/UX Design'),
      desc: tr(
        'Tableros operativos, cotizador multimodal y portales B2B',
        'Dispatch boards, multimodal rate engine & B2B shipper portals'
      ),
      meta: tr('1 vacante', '1 open role'),
      highlight: false,
    },
    {
      icon: Ship,
      title: tr('Implementación Freight & Éxito', 'Freight Rollout & Customer Success'),
      desc: tr(
        'Onboarding para forwarders, aduanas e inspecciones en puerto',
        'Onboarding for freight forwarders, customs & port inspections'
      ),
      meta: tr('2 vacantes', '2 open roles'),
      highlight: false,
    },
  ];

  const cultureValues = [
    {
      num: '01',
      icon: Rocket,
      icoClass: 'ico--c1',
      title: tr('Impacto en operación real', 'Real-world operational impact'),
      desc: tr(
        'Cada módulo que lanzamos reemplaza hojas de Excel, pizarrones y captura repetida en forwarders reales.',
        'Every feature we ship replaces spreadsheets, whiteboards, and duplicate data entry at live freight forwarders.'
      ),
    },
    {
      num: '02',
      icon: Code2,
      icoClass: 'ico--c2',
      title: tr('Propiedad técnica total', 'End-to-end technical ownership'),
      desc: tr(
        'Diseñamos, construimos y desplegamos en casa sin intermediarios ni juntas interminables.',
        'We design, architect, and deploy completely in-house without agencies or endless status meetings.'
      ),
    },
    {
      num: '03',
      icon: Ship,
      icoClass: 'ico--c3',
      title: tr('Criterio logístico profundo', 'Deep logistics domain craft'),
      desc: tr(
        'Entendemos el día a día de un BL, un pedimento, un previo en puerto, una guía ZPL o un CFDI 4.0.',
        'We care deeply about the daily reality of a BL, customs entry, yard inspection, ZPL label, and Carta Porte.'
      ),
    },
    {
      num: '04',
      icon: Layers,
      icoClass: 'ico--c4',
      title: tr('Iteración semanal continua', 'Continuous weekly shipping'),
      desc: tr(
        'Escuchamos a usuarios en mesa de tráfico y publicamos mejoras útiles todas las semanas.',
        'We talk directly with dispatch teams and ship tangible improvements to production every week.'
      ),
    },
    {
      num: '05',
      icon: Globe,
      icoClass: 'ico--c5',
      title: tr('Flexibilidad con enfoque', 'Focused remote flexibility'),
      desc: tr(
        'Operación remota en LATAM con coordinación cercana en horario CDMX y espacios colaborativos.',
        'Remote-first across LATAM with collaborative sync aligned to Mexico City (CDMX) core hours.'
      ),
    },
    {
      num: '06',
      icon: Mail,
      icoClass: 'ico--c6',
      title: tr('Contacto humano directo', 'Direct human review'),
      desc: tr(
        `Sin bots ni filtros automáticos: cada perfil enviado a ${JOBS_EMAIL} lo revisa directo el equipo.`,
        `No automated resume black holes: every profile sent to ${JOBS_EMAIL} is read directly by our team.`
      ),
    },
  ];

  const teamTracks = [
    {
      num: '01',
      kicker: tr('Ingeniería · Full-Stack & APIs', 'Engineering · Full-Stack & APIs'),
      title: tr('Arquitectura CRM, Carriers y Cumplimiento SAT', 'CRM Core, Carrier Bridges & Fiscal Compliance'),
      desc: tr(
        'Construyes los servicios centrales que operan cotizaciones multimodales, expedientes S3, timbrado CFDI 4.0 y generación de guías FedEx, Estafeta y DHL.',
        'Build the core services powering multimodal quoting, AWS S3 vaults, CFDI 4.0 stamping, and automated FedEx, Estafeta, and DHL waybills.'
      ),
      icon: Code2,
      icoClass: 'ico--c1',
      dark: false,
      points: [
        tr(
          'TypeScript estricto en frontend React y servicios Node.js',
          'Strict TypeScript across our React frontend and Node.js services'
        ),
        tr(
          'Integración directa con APIs de paqueterías y FacturAPI',
          'Direct carrier API connectors and FacturAPI fiscal workflows'
        ),
        tr(
          'Control documental cifrado en AWS S3 y validación ISO 6346',
          'Encrypted AWS S3 file vaults and ISO 6346 container checks'
        ),
      ],
    },
    {
      num: '02',
      kicker: tr('Producto · Diseño de Sistemas B2B', 'Product · B2B Systems Design'),
      title: tr('Flujos Limpios para Operaciones Complejas', 'High-Clarity Workflows for Dense Operations'),
      desc: tr(
        'Traducimos procesos densos de tráfico marítimo, aéreo, terrestre y bodega en pantallas claras que reducen clics y errores humanos desde el día uno.',
        'Turn intricate ocean, air, ground, and warehouse handoffs into clear interfaces that cut clicks and errors from day one.'
      ),
      icon: Layers,
      icoClass: 'ico--c2',
      dark: false,
      points: [
        tr(
          'Sistema visual coherente con contraste alto y foco operativo',
          'Consistent high-contrast visual system tuned for daily dispatch use'
        ),
        tr(
          'Calculadoras CBM, cubaje 3D y aprobación de tarifas en línea',
          '3D CBM calculators and shareable online quote approval experiences'
        ),
        tr(
          'Iteración continua junto a mesas de tráfico e importadores',
          'Continuous usability testing alongside dispatch coordinators and shippers'
        ),
      ],
    },
    {
      num: '03',
      kicker: tr('Operaciones · Freight & Éxito', 'Operations · Freight & Customer Success'),
      title: tr('Acompañamiento Directo a Forwarders e Inspectores', 'Hands-On Rollout for Forwarders & Inspectors'),
      desc: tr(
        'Guías la transición de agencias de carga que migran de hojas de cálculo hacia una operación digital ordenada y auditable en pocas semanas.',
        'Guide freight forwarders and inspection teams migrating off Excel workbooks into structured, auditable CRM workflows.'
      ),
      icon: Ship,
      icoClass: 'ico--c3',
      dark: true,
      points: [
        tr(
          'Levantamiento de tarifarios, rutas y reglas comerciales reales',
          'Hands-on onboarding of real rate tables, lanes, and quote rules'
        ),
        tr(
          'Capacitación práctica por áreas: Comercial, Tráfico y Finanzas',
          'Practical role-based training across Sales, Dispatch, and Finance'
        ),
        tr(
          'Soporte humano ágil sin guiones rígidos ni tickets eternos',
          'Responsive human support without rigid scripts or slow ticket queues'
        ),
      ],
    },
  ];

  const careersHighlights = [
    {
      num: '01',
      icon: Globe,
      icoClass: 'ico--c1',
      label: tr('Remoto LATAM / CDMX', 'Remote LATAM / CDMX'),
      title: tr(
        'Modalidad flexible alineada a zona horaria centro con espacios para trabajar sin interrupciones.',
        'Flexible setup aligned to Mexico City central hours with dedicated deep-work blocks.'
      ),
    },
    {
      num: '02',
      icon: Cpu,
      icoClass: 'ico--c2',
      label: tr('Tecnología Moderna', 'Modern Stack'),
      title: tr(
        'TypeScript, React, Node.js, AWS S3, Playwright e integraciones reales con paqueterías y SAT.',
        'TypeScript, React, Node.js, AWS S3, Playwright, and production carrier/fiscal integrations.'
      ),
    },
    {
      num: '03',
      icon: Users,
      icoClass: 'ico--c4',
      label: tr('Trato Sin Capas', 'Flat Team Communication'),
      title: tr(
        'Comunicación directa con ingeniería y dirección de producto para tomar decisiones ágiles.',
        'Direct collaboration with engineering and product leadership for fast, clean decisions.'
      ),
    },
    {
      num: '04',
      icon: Compass,
      icoClass: 'ico--c3',
      label: tr('Desarrollo Real', 'Meaningful Ownership'),
      title: tr(
        'Crecimiento basado en criterio técnico, ownership de módulos y mejora continua del producto.',
        'Growth earned through technical judgment, full module ownership, and continuous shipping.'
      ),
    },
  ];

  const roleOpenings: RoleOpening[] = [
    {
      id: 'fullstack-ts',
      num: '01',
      departmentKey: 'engineering',
      departmentLabel: tr('Ingeniería', 'Engineering'),
      title: tr(
        'Desarrollador(a) Full-Stack TypeScript (React + Node.js)',
        'Full-Stack TypeScript Engineer (React + Node.js)'
      ),
      modality: tr('Remoto LATAM / Híbrido CDMX', 'Remote LATAM / Hybrid CDMX'),
      type: tr('Tiempo completo', 'Full-time'),
      focus: tr('Módulos CRM & Tarifarios', 'CRM Modules & Rate Engine'),
      summary: tr(
        'Construye nuevos módulos del CRM multimodal: tarifarios, tableros de embarques, integración de carriers y flujos en tiempo real.',
        'Build core multimodal CRM workflows: tariff engines, dispatch boards, carrier integrations, and live tracking modules.'
      ),
      stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST / Webhooks'],
      responsibilities: [
        tr(
          'Diseñar e implementar interfaces operativas de alta legibilidad para mesas de tráfico y almacén',
          'Build fast, legible operational UIs tailored for busy dispatch and warehouse teams'
        ),
        tr(
          'Construir servicios backend confiables para sincronización de estatus, cotizaciones y expedientes',
          'Architect reliable backend services for milestone sync, quoting, and shipment files'
        ),
        tr(
          'Colaborar semanalmente en despliegues incrementales junto a producto y operaciones',
          'Ship incremental production releases weekly alongside product and freight ops'
        ),
      ],
      profile: [
        tr(
          'Experiencia sólida construyendo aplicaciones web en producción con TypeScript y React',
          'Proven track record building production web apps with TypeScript and React'
        ),
        tr(
          'Criterio limpio en arquitectura de datos, validaciones y rendimiento de UI',
          'Strong fundamentals in data modeling, validation, and responsive frontend speed'
        ),
        tr(
          'Interés genuino en software B2B, logística internacional o automatización operativa',
          'Genuine interest in B2B workflows, global logistics, and operational software'
        ),
      ],
    },
    {
      id: 'integrations-api',
      num: '02',
      departmentKey: 'engineering',
      departmentLabel: tr('Ingeniería', 'Engineering'),
      title: tr(
        'Ingeniero(a) de Integraciones Logísticas y Fiscales (Carriers & SAT)',
        'Logistics & Fiscal Integrations Engineer (Carriers & CFDI)'
      ),
      modality: tr('Remoto LATAM / CDMX', 'Remote LATAM / CDMX'),
      type: tr('Tiempo completo', 'Full-time'),
      focus: 'Carriers, CFDI 4.0 & S3',
      summary: tr(
        'Conecta WiseShips con APIs de paqueterías (FedEx, Estafeta, DHL), timbrado FacturAPI CFDI 4.0, Carta Porte y bóveda AWS S3.',
        'Connect WiseShips with parcel carrier APIs (FedEx, Estafeta, DHL), FacturAPI CFDI 4.0, Carta Porte, and AWS S3 storage.'
      ),
      stack: ['Node.js', 'TypeScript', 'AWS S3', 'CFDI 4.0 / XML', tr('APIs Carriers', 'Carrier APIs')],
      responsibilities: [
        tr(
          'Mantener y expandir conectores hacia paqueterías nacionales e internacionales (guías ZPL/PDF y recolecciones)',
          'Maintain and expand domestic and global carrier connectors (ZPL/PDF labels and pickups)'
        ),
        tr(
          'Asegurar trazabilidad documental y cumplimiento técnico en CFDI 4.0 y Complemento Carta Porte',
          'Ensure strict document traceability and schema compliance for CFDI 4.0 and Carta Porte'
        ),
        tr(
          'Monitorear reintentos, colas de trabajo y resiliencia ante respuestas de APIs externas',
          'Engineer idempotent retries, job queues, and resilient external API error handling'
        ),
      ],
      profile: [
        tr(
          'Experiencia integrando APIs de terceros, webhooks, generación PDF/ZPL o facturación electrónica MX',
          'Experience integrating third-party REST/XML APIs, webhooks, ZPL/PDF labels, or e-invoicing'
        ),
        tr(
          'Enfoque meticuloso en manejo de errores, seguridad de credenciales e idempotencia',
          'Meticulous approach to error handling, secret hygiene, and idempotency'
        ),
        tr(
          'Comunicación clara para documentar flujos técnicos junto a producto y soporte',
          'Clear written communication to document integration flows across product and support'
        ),
      ],
    },
    {
      id: 'qa-automation',
      num: '03',
      departmentKey: 'engineering',
      departmentLabel: tr('Ingeniería', 'Engineering'),
      title: tr(
        'QA Engineer & Automatización de Flujos Operativos',
        'QA & Workflow Automation Engineer'
      ),
      modality: 'Remoto LATAM / Remote LATAM',
      type: tr('Tiempo completo', 'Full-time'),
      focus: tr('Playwright & Regresión B2B', 'Playwright & B2B Regression'),
      summary: tr(
        'Garantiza la confiabilidad semanal de cotizadores, cálculos CBM/volumétricos, timbrado fiscal y portales de clientes.',
        'Safeguard weekly reliability across rate engines, 3D CBM calculators, fiscal stamping, and public client portals.'
      ),
      stack: ['Playwright', 'TypeScript', tr('Pruebas E2E', 'E2E Testing'), tr('Validación API', 'API Validation')],
      responsibilities: [
        tr(
          'Diseñar suites automatizadas para flujos críticos de embarques, guías y facturación',
          'Build automated E2E suites covering critical shipment, label, and billing flows'
        ),
        tr(
          'Detectar casos borde de cálculo en divisas, pesos volumétricos y validaciones fiscales',
          'Catch edge cases in currency conversion, volumetric weight math, and tax validation'
        ),
        tr(
          'Trabajar en conjunto con ingeniería antes de cada liberación semanal a producción',
          'Partner directly with engineering prior to every weekly production release'
        ),
      ],
      profile: [
        tr('Experiencia comprobable en QA funcional y automatización web', 'Hands-on experience in functional QA and web test automation'),
        tr(
          'Atención precisa al detalle visual, responsivo y de lógica de negocio',
          'Sharp eye for responsive UI polish, edge states, and business-rule accuracy'
        ),
        tr(
          'Capacidad para documentar hallazgos reproducibles con contexto técnico claro',
          'Ability to write clean, reproducible bug reports with technical context'
        ),
      ],
    },
    {
      id: 'product-designer',
      num: '04',
      departmentKey: 'product',
      departmentLabel: tr('Producto', 'Product'),
      title: tr(
        'Product Designer UI/UX (Sistemas Operativos B2B)',
        'Product Designer UI/UX (B2B Operational Systems)'
      ),
      modality: tr('Remoto / Híbrido CDMX', 'Remote / Hybrid CDMX'),
      type: tr('Tiempo completo', 'Full-time'),
      focus: tr('Design System & Tableros', 'Design System & Control Boards'),
      summary: tr(
        'Transforma procesos complejos de tráfico aduanal, inspecciones y rastreo en pantallas limpias y rápidas de usar.',
        'Turn intricate customs dispatch, cargo survey, and tracking workflows into clean, high-speed interfaces.'
      ),
      stack: ['Figma', 'Design Systems', 'UX B2B', tr('Prototipado', 'Prototyping')],
      responsibilities: [
        tr(
          'Diseñar flujos de cotización, tableros operativos y herramientas visuales para forwarders',
          'Design quoting workflows, dispatch boards, and logistics tools for forwarder teams'
        ),
        tr(
          'Mantener la coherencia tipográfica, jerarquía y accesibilidad del sistema visual WiseShips',
          'Evolve typographic hierarchy, high-contrast components, and accessibility across WiseShips'
        ),
        tr(
          'Validar propuestas directamente con usuarios reales de tráfico, comercial y almacén',
          'Validate prototypes directly with dispatch coordinators, sales reps, and warehouse staff'
        ),
      ],
      profile: [
        tr(
          'Portafolio enfocado en plataformas web complejas, dashboards o herramientas operativas',
          'Portfolio showcasing complex B2B web apps, multi-role dashboards, or operational tools'
        ),
        tr(
          'Criterio estético limpio, funcional y orientado a reducir pasos manuales',
          'Clean visual taste grounded in speed, clarity, and fewer manual clicks'
        ),
        tr(
          'Colaboración fluida con desarrollo frontend desde Figma hasta producción',
          'Smooth handoff and pairing with frontend engineers from Figma through production'
        ),
      ],
    },
    {
      id: 'logistics-impl',
      num: '05',
      departmentKey: 'operations',
      departmentLabel: tr('Operaciones', 'Operations'),
      title: tr(
        'Especialista de Implementación Freight Forwarder & Onboarding',
        'Freight Forwarder Implementation & Onboarding Specialist'
      ),
      modality: tr('CDMX / Híbrido', 'CDMX / Hybrid'),
      type: tr('Tiempo completo', 'Full-time'),
      focus: tr('Onboarding & Procesos Freight', 'Onboarding & Freight Workflows'),
      summary: tr(
        'Acompaña a nuevas agencias de carga e inspecciones a migrar sus hojas de Excel hacia WiseShips CRM en pocas semanas.',
        'Guide newly onboarded freight agencies and inspection firms migrating off spreadsheets onto WiseShips CRM.'
      ),
      stack: ['Freight Forwarding', tr('Aduanas MX', 'Customs Ops'), 'Onboarding', 'CRM'],
      responsibilities: [
        tr(
          'Mapear los flujos de cotización, embarques e inspecciones de clientes nuevos',
          'Map quoting, shipment execution, and cargo survey workflows for new accounts'
        ),
        tr(
          'Capacitar a mesas de tráfico, bodegas y equipos comerciales en sesiones prácticas',
          'Lead practical role-based training sessions for sales, dispatch, and finance'
        ),
        tr(
          'Traducir necesidades reales del gremio en mejoras concretas para el equipo de producto',
          'Translate day-to-day customer feedback into clear product improvement specs'
        ),
      ],
      profile: [
        tr(
          'Experiencia previa en freight forwarder, agencia aduanal o empresa de inspecciones',
          'Prior experience at a freight forwarder, customs brokerage, or inspection firm'
        ),
        tr(
          'Dominio del flujo operativo marítimo, aéreo, terrestre e Incoterms',
          'Solid command of ocean, air, ground operations, and Incoterms 2020'
        ),
        tr(
          'Excelente trato al cliente, orden documental y capacidad didáctica',
          'Clear client communication, structured documentation habits, and teaching skills'
        ),
      ],
    },
    {
      id: 'technical-support',
      num: '06',
      departmentKey: 'operations',
      departmentLabel: tr('Operaciones', 'Operations'),
      title: tr(
        'Soporte Técnico Operativo y Éxito del Cliente',
        'Technical Operations Support & Customer Success'
      ),
      modality: tr('CDMX / Remoto', 'CDMX / Remote'),
      type: tr('Tiempo completo', 'Full-time'),
      focus: tr('Atención B2B & Seguimiento', 'B2B Support & Escalation'),
      summary: tr(
        'Atiende dudas operativas por portal y WhatsApp corporativo con respuestas rápidas, humanas y sin guiones rígidos.',
        'Help freight customers via portal and business WhatsApp with clear, knowledgeable responses and zero robotic scripts.'
      ),
      stack: [tr('Atención B2B', 'B2B Support'), tr('Logística', 'Freight Ops'), tr('Resolución de Casos', 'Case Triage'), tr('CFDI / Guías', 'Billing / Labels')],
      responsibilities: [
        tr(
          'Resolver dudas diarias de usuarios sobre guías de paquetería, expedientes S3 y seguimiento',
          'Resolve daily questions around parcel labels, AWS S3 vaults, and live tracking'
        ),
        tr(
          'Escalar incidentes reproducidos con contexto completo hacia ingeniería',
          'Escalate reproduced edge cases with complete technical context to engineering'
        ),
        tr(
          'Mantener actualizada la base de guías prácticas y documentación operativa',
          'Keep practical help guides and operational onboarding docs crisp and current'
        ),
      ],
      profile: [
        tr(
          'Experiencia en soporte B2B o atención operativa en empresas de logística',
          'Experience in B2B software support or customer desk roles inside logistics'
        ),
        tr(
          'Comunicación clara por escrito, empatía y seguimiento puntual hasta el cierre',
          'Sharp written communication, empathy, and reliable follow-through to resolution'
        ),
        tr(
          'Curiosidad técnica para entender plataformas web y flujos fiscales',
          'Technical curiosity to troubleshoot SaaS workflows, APIs, and billing rules'
        ),
      ],
    },
  ];

  const [selectedRoleId, setSelectedRoleId] = useState<string>(roleOpenings[0].id);

  const visibleRoles =
    departmentFilter === 'all'
      ? roleOpenings
      : roleOpenings.filter((role) => role.departmentKey === departmentFilter);

  const activeRole =
    visibleRoles.find((role) => role.id === selectedRoleId) ?? visibleRoles[0] ?? roleOpenings[0];

  const hiringSteps = [
    {
      num: '01',
      icon: Mail,
      title: tr('Envía tu perfil', 'Send your profile'),
      desc: tr(
        `Manda tu CV, portafolio o GitHub a ${JOBS_EMAIL} indicando en el asunto el área o vacante de interés.`,
        `Email your resume, portfolio, or GitHub to ${JOBS_EMAIL} mentioning the team or role in the subject line.`
      ),
    },
    {
      num: '02',
      icon: MessageSquare,
      title: tr('Charla inicial', 'Intro conversation'),
      desc: tr(
        'Conversación breve (25 min) sobre tu recorrido, intereses y el contexto real de los módulos en WiseShips.',
        'Focused 25-minute conversation covering your background, interests, and the live modules we are building.'
      ),
    },
    {
      num: '03',
      icon: Code2,
      title: tr('Caso práctico', 'Practical walkthrough'),
      desc: tr(
        'Revisión técnica o caso operativo realista alineado directamente al área donde colaborarías.',
        'Realistic technical review or logistics scenario directly aligned to the role you would own.'
      ),
    },
    {
      num: '04',
      icon: Rocket,
      title: tr('Bienvenida al equipo', 'Join the team'),
      desc: tr(
        'Integración directa con ingeniería, producto u operaciones desde la primera semana.',
        'Direct onboarding into engineering, product, or freight operations from day one.'
      ),
    },
  ];

  const careersFaqs = [
    {
      num: '01',
      q: tr('¿Cómo puedo postular a una vacante o enviar mi perfil?', 'How do I apply for an open role?'),
      a: tr(
        `Envía tu CV, portafolio o enlace a GitHub/LinkedIn directamente a ${JOBS_EMAIL} indicando en el asunto el área o puesto de tu interés. No utilizamos formularios largos ni filtros automáticos impersonales.`,
        `Send your resume, portfolio, or GitHub/LinkedIn link directly to ${JOBS_EMAIL} with the role name in the subject line. We skip multi-page application forms and automated screening bots.`
      ),
    },
    {
      num: '02',
      q: tr(
        '¿Trabajan de forma presencial, híbrida o remota?',
        'Is WiseShips remote, hybrid, or on-site?'
      ),
      a: tr(
        'La mayoría de nuestros roles de ingeniería y producto operan en esquema remoto en LATAM o híbrido en Ciudad de México, coordinándonos bajo horario centro (CDMX) para mantener comunicación ágil.',
        'Most engineering and product roles operate remote across LATAM or hybrid in Mexico City, aligning around CDMX business hours for crisp collaboration.'
      ),
    },
    {
      num: '03',
      q: tr(
        '¿Necesito experiencia previa en Freight Forwarding para postular en ingeniería o diseño?',
        'Do I need prior freight forwarding background for engineering or design roles?'
      ),
      a: tr(
        'No es obligatorio para roles técnicos o de diseño; nuestro equipo de operaciones e implementación te ayuda a entender rápido cómo funciona el comercio exterior, mientras tú aportas criterio sólido en software o UX.',
        'Not required for technical or UX roles. Our freight operations specialists quickly get you up to speed on global shipping workflows while you bring strong software or design craft.'
      ),
    },
    {
      num: '04',
      q: tr(
        '¿Qué pasa si mi perfil no encaja exacto en las vacantes listadas?',
        'What if my background does not match an exact open listing?'
      ),
      a: tr(
        `Escríbenos de todos modos a ${JOBS_EMAIL} contándonos qué construyes mejor y en qué área logística o técnica te gustaría aportar. Siempre estamos abiertos a conocer talento con iniciativa real.`,
        `Write to ${JOBS_EMAIL} anyway sharing what you build best and how you could elevate our logistics platform. We are always eager to meet high-agency builders.`
      ),
    },
  ];

  const handleSelectRole = (id: string) => {
    setSelectedRoleId(id);
    if (window.innerWidth < 1200) {
      window.setTimeout(() => {
        dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 40);
    }
  };

  const handleSelectDepartment = (dept: RoleDepartmentKey) => {
    setDepartmentFilter(dept);
    const nextList =
      dept === 'all' ? roleOpenings : roleOpenings.filter((role) => role.departmentKey === dept);
    if (nextList.length > 0 && !nextList.some((r) => r.id === selectedRoleId)) {
      setSelectedRoleId(nextList[0].id);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(JOBS_EMAIL).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const buildMailtoHref = (roleTitle?: string) => {
    const subject = roleTitle
      ? tr(`Postulación WiseShips · ${roleTitle}`, `WiseShips Application · ${roleTitle}`)
      : tr('Postulación Espontánea · WiseShips Careers', 'General Application · WiseShips Careers');
    return `mailto:${JOBS_EMAIL}?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <>
      <PageBanner
        word={tr('TALENTO', 'CAREERS')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Nosotros', 'About'), route: 'about' },
          { label: tr('Empleo', 'Careers') },
        ]}
        titleLead={tr('Construye el software del', 'Build the core software for')}
        titleScribble="Freight Forwarder"
        lead={tr(
          'Buscamos personas curiosas en ingeniería, producto y operaciones logísticas para seguir reemplazando el Excel en agencias de carga e inspecciones de toda la región.',
          'We are looking for builders across engineering, product design, and freight operations to help forwarders and inspection firms replace spreadsheets across the Americas.'
        )}
        primaryButton={{
          label: tr('Explorar Vacantes Abiertas', 'Explore Open Roles'),
          anchorId: 'open-roles',
          icon: <ArrowRight size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: tr(`Postular a ${JOBS_EMAIL}`, `Apply to ${JOBS_EMAIL}`),
          onClick: () => {
            window.location.href = buildMailtoHref();
          },
          icon: <Mail size={18} aria-hidden="true" />,
        }}
        trustHighlight={tr('100% propio', '100% In-House')}
        trustText={tr(`equipo directo · recepción en ${JOBS_EMAIL}`, `direct hiring · apply via ${JOBS_EMAIL}`)}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--careers reveal d-2" aria-hidden="true">
            <div className="careers-hero-card">
              <div className="careers-hero-card__head">
                <b>{tr('Áreas de Contratación Activa', 'Active Hiring Teams')}</b>
                <span>{JOBS_EMAIL}</span>
              </div>

              <ul className="careers-hero-card__list">
                {heroTracks.map((track) => {
                  const Icon = track.icon;
                  return (
                    <li
                      key={track.title}
                      className={`careers-hero-card__item${track.highlight ? ' careers-hero-card__item--hl' : ''}`}
                    >
                      <span className="careers-hero-card__ico">
                        <Icon size={18} />
                      </span>
                      <span className="careers-hero-card__copy">
                        <b>{track.title}</b>
                        <span>{track.desc}</span>
                      </span>
                      <span className="careers-hero-card__meta">{track.meta}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="careers-hero-card__foot">
                <span>{tr('Esquema Remoto LATAM / CDMX', 'Remote LATAM / Hybrid CDMX')}</span>
                <strong>{tr('Proceso directo sin bots', 'Human review, zero bots')}</strong>
              </div>
            </div>

            <span className="pbv__note pbv__note--reel">
              <svg viewBox="0 0 60 40">
                <path d="M4 30 C 20 34, 40 26, 52 8" />
                <path d="M42 10 L52 7 L54 18" />
              </svg>
              {tr('sin burocracia,', 'zero red tape,')}
              <br />
              {tr('impacto real', 'real impact')}
            </span>
          </div>
        }
      />

      {/* ===== Principios de Trabajo ===== */}
      <section className="sec sec--surface">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                {tr('Cómo Trabajamos', 'How We Work')}
              </span>
              <h2>
                {tr('Software útil construido por un equipo ', 'Practical software built by a ')}
                <span className="serif">{tr('enfocado y directo', 'focused, direct team')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Sin capas corporativas ni burocracia: cada integrante conoce el impacto real de su trabajo en embarques, aduanas e inspecciones diarias.',
                'Zero corporate bloat: every teammate sees the direct impact of their work on live ocean, air, customs, and inspection workflows.'
              )}
            </p>
          </div>

          <div className="values">
            {cultureValues.map((val, idx) => {
              const Icon = val.icon;
              const delay = idx % 3 === 1 ? ' d-1' : idx % 3 === 2 ? ' d-2' : '';
              return (
                <article className={`value reveal${delay}`} data-num={val.num} key={val.num}>
                  <div className="value__top">
                    <span className={`ico ${val.icoClass}`}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="tag-num">{val.num}</span>
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Equipos y Retos Técnicos Reales ===== */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <ShieldCheck size={14} aria-hidden="true" />
                {tr('Equipos Dedicados', 'Dedicated Disciplines')}
              </span>
              <h2>
                {tr('Qué construirás dentro de ', 'What you will build at ')}
                <span className="serif">WiseShips</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Cada especialidad colabora directamente sobre módulos vivos en producción utilizados por mesas de tráfico, almacenes e importadores.',
                'Every discipline works directly on production modules running dispatch desks, warehouses, and importer portals.'
              )}
            </p>
          </div>

          <div className="careers-tracks">
            {teamTracks.map((track, idx) => {
              const Icon = track.icon;
              const delay = idx === 1 ? ' d-1' : idx === 2 ? ' d-2' : '';
              return (
                <article
                  key={track.num}
                  className={`careers-track reveal${delay}${track.dark ? ' careers-track--dark' : ''}`}
                >
                  <div>
                    <div className="careers-track__top">
                      <span className={`ico ${track.icoClass}`}>
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="careers-track__num">{track.num}</span>
                    </div>
                    <p className="careers-track__kicker">{track.kicker}</p>
                    <h3>{track.title}</h3>
                    <p className="careers-track__desc">{track.desc}</p>
                  </div>

                  <ul className="careers-track__points">
                    {track.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Directorio Dedicado de Vacantes (Split Workspace) ===== */}
      <section className="sec sec--surface" id="open-roles">
        <div className="wrap min-w-0">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">
                <Briefcase size={14} aria-hidden="true" />
                {tr('Posiciones Abiertas', 'Open Roles')}
              </span>
              <h2>
                {tr('Explora cada vacante y ', 'Explore open roles & ')}
                <span className="serif">{tr('postula directo', 'apply directly')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Selecciona cualquier posición para consultar su alcance, perfil y responsabilidades. Todas las postulaciones se reciben directamente en ',
                'Select any opening to review scope, stack, and responsibilities. All applications go straight to '
              )}
              <a href={buildMailtoHref()} style={{ fontWeight: 700, color: 'var(--heading)', textDecoration: 'underline' }}>
                {JOBS_EMAIL}
              </a>
              .
            </p>
          </div>

          {/* Barra superior de áreas y correo directo */}
          <div className="careers-toolbar">
            <div className="careers-tabs" role="group" aria-label={tr('Filtrar vacantes por área', 'Filter roles by team')}>
              {(
                [
                  { id: 'all', label: tr('Todas', 'All'), count: roleOpenings.length },
                  {
                    id: 'engineering',
                    label: tr('Ingeniería', 'Engineering'),
                    count: roleOpenings.filter((r) => r.departmentKey === 'engineering').length,
                  },
                  {
                    id: 'product',
                    label: tr('Producto', 'Product'),
                    count: roleOpenings.filter((r) => r.departmentKey === 'product').length,
                  },
                  {
                    id: 'operations',
                    label: tr('Operaciones', 'Operations'),
                    count: roleOpenings.filter((r) => r.departmentKey === 'operations').length,
                  },
                ] as const
              ).map((tab) => {
                const active = departmentFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectDepartment(tab.id)}
                    className={`careers-tab${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                  >
                    <span>{tab.label}</span>
                    <span className="careers-tab__count">{tab.count}</span>
                  </button>
                );
              })}
            </div>

            <button type="button" onClick={handleCopyEmail} className="careers-copy-btn">
              {copiedEmail ? (
                <>
                  <CheckCircle2 size={15} style={{ color: 'var(--success)' }} aria-hidden="true" />
                  {tr('Copiado', 'Copied')}: {JOBS_EMAIL}
                </>
              ) : (
                <>
                  <Copy size={15} aria-hidden="true" />
                  {tr('Copiar', 'Copy')} {JOBS_EMAIL}
                </>
              )}
            </button>
          </div>

          {/* Explorador Split: Lista izquierda + Dossier dedicado derecha */}
          <div className="careers-board">
            <div className="careers-list" role="listbox" aria-label={tr('Vacantes disponibles', 'Open positions')}>
              {visibleRoles.map((role) => {
                const isSelected = activeRole.id === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectRole(role.id)}
                    className={`careers-role-row${isSelected ? ' is-selected' : ''}`}
                  >
                    <div className="careers-role-row__meta">
                      <span>{role.num}</span>
                      <span className="careers-role-row__sep" aria-hidden="true">·</span>
                      <span>{role.departmentLabel}</span>
                      <span className="careers-role-row__sep" aria-hidden="true">·</span>
                      <span>{role.modality}</span>
                    </div>

                    <div className="careers-role-row__head">
                      <h3 className="careers-role-row__title">{role.title}</h3>
                      <ArrowRight size={17} className="careers-role-row__arrow" aria-hidden="true" />
                    </div>

                    <p className="careers-role-row__summary">{role.summary}</p>
                    <span className="careers-role-row__stack">{role.stack.join(' · ')}</span>
                  </button>
                );
              })}
            </div>

            {/* Panel de Dossier Dedicado de la Vacante */}
            <aside ref={dossierRef} className="careers-dossier" aria-live="polite">
              <div className="careers-dossier__meta">
                <span>
                  {tr('Vacante', 'Role')} {activeRole.num}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeRole.departmentLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeRole.focus}</span>
              </div>

              <h3 className="careers-dossier__title">{activeRole.title}</h3>
              <p className="careers-dossier__lead">{activeRole.summary}</p>

              <div className="careers-dossier__meta-bar">
                <div>
                  <small>{tr('Modalidad', 'Work mode')}</small>
                  <b>{activeRole.modality}</b>
                </div>
                <div>
                  <small>{tr('Dedicación', 'Commitment')}</small>
                  <b>{activeRole.type}</b>
                </div>
                <div>
                  <small>{tr('Recepción directa', 'Direct inbox')}</small>
                  <b>{JOBS_EMAIL}</b>
                </div>
              </div>

              <div className="careers-dossier__block">
                <h4>{tr('Qué construirás y responsabilidades', 'What you will build & own')}</h4>
                <ul className="careers-dossier__list">
                  {activeRole.responsibilities.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="careers-dossier__block">
                <h4>{tr('Perfil que buscamos', 'What we look for')}</h4>
                <ul className="careers-dossier__list">
                  {activeRole.profile.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="careers-dossier__block">
                <h4>{tr('Entorno y herramientas', 'Tools & environment')}</h4>
                <p className="careers-dossier__stack">{activeRole.stack.join(' · ')}</p>
              </div>

              <div className="careers-dossier__notice">
                {tr(
                  'Publicación informativa sin tabuladores ni montos públicos. Envíanos tu CV, portafolio o enlace a GitHub/LinkedIn indicando este puesto para conversar directo con el equipo.',
                  'Informational role brief. Send your CV, portfolio, or GitHub/LinkedIn link referencing this opening to speak directly with our team.'
                )}
              </div>

              <div className="careers-dossier__actions">
                <a href={buildMailtoHref(activeRole.title)} className="btn-x btn-x--accent">
                  {tr('Postular a esta vacante', 'Apply for this role')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: `${activeRole.departmentLabel} · ${activeRole.modality}`,
                      title: activeRole.title,
                      summary: tr(
                        `${activeRole.summary} Para postular, envía tu CV o portafolio directamente a ${JOBS_EMAIL}.`,
                        `${activeRole.summary} To apply, send your CV or portfolio directly to ${JOBS_EMAIL}.`
                      ),
                      bullets: [
                        ...activeRole.responsibilities.map((r) => `${tr('Alcance', 'Scope')}: ${r}`),
                        ...activeRole.profile.map((p) => `${tr('Perfil buscado', 'Profile')}: ${p}`),
                        `${tr('Herramientas principales', 'Core stack')}: ${activeRole.stack.join(', ')}`,
                      ],
                    })
                  }
                  className="btn-x btn-x--ghost"
                >
                  {tr('Ampliar ficha', 'Expand role brief')}
                  <span className="btn-x__icon">
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </aside>
          </div>

          {/* Bloque Candidatura Espontánea */}
          <div className="careers-spontaneous">
            <div className="careers-spontaneous__copy">
              <span className="careers-spontaneous__kicker">{tr('Candidatura Espontánea', 'Open Application')}</span>
              <h3>
                {tr(
                  '¿Tu especialidad no aparece arriba pero quieres aportar en WiseShips?',
                  'Don’t see your exact role above, but excited to build at WiseShips?'
                )}
              </h3>
              <p>
                {tr(
                  'Siempre nos interesa conversar con personas talentosas en ingeniería, producto, QA, datos y operación logística. Escríbenos directo con tu CV, GitHub o portafolio.',
                  'We are always open to meeting thoughtful builders across engineering, product, QA, data, and freight operations. Write us with your resume or portfolio.'
                )}
              </p>
            </div>

            <div className="careers-spontaneous__actions">
              <a
                href={buildMailtoHref(tr('Candidatura Espontánea', 'Open Application'))}
                className="btn-x btn-x--accent"
              >
                {tr('Escribir a', 'Email')} {JOBS_EMAIL}
                <span className="btn-x__icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Entorno y Condiciones ===== */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Entorno WiseShips', 'Life at WiseShips')}</span>
              <h2>
                {tr('Condiciones pensadas para ', 'An environment built for ')}
                <span className="serif">{tr('construir con foco', 'deep, focused work')}</span>
                <HeadNote text={tr('trabajo real', 'real impact')} />
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Priorizamos autonomía responsable, comunicación clara, herramientas modernas y aprendizaje constante dentro de la industria logística.',
                'We value high-trust autonomy, crisp written communication, modern tooling, and continuous domain mastery in global logistics.'
              )}
            </p>
          </div>

          <div className="benefits">
            {careersHighlights.map((item, idx) => {
              const Icon = item.icon;
              const delay = idx > 0 ? ` d-${idx}` : '';
              return (
                <article className={`benefit reveal${delay}`} key={item.num}>
                  <span className={`ico ${item.icoClass}`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="benefit__num">{item.num}</span>
                  <h3>{item.label}</h3>
                  <p>{item.title}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Proceso de Selección ===== */}
      <section className="sec sec--surface">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Proceso Claro y Directo', 'Simple & Transparent')}</span>
              <h2>
                {tr('Cómo es postular en ', 'How hiring works in ')}
                <span className="serif">{tr('cuatro pasos', 'four steps')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Respetamos tu tiempo con un proceso transparente, breve y enfocado en tu experiencia real.',
                'We respect your schedule with a concise, transparent process centered on real-world craft.'
              )}
            </p>
          </div>

          <ol className="careers-steps">
            {hiringSteps.map((step, idx) => {
              const Icon = step.icon;
              const delay = idx > 0 ? ` d-${idx}` : '';
              return (
                <li className={`careers-step reveal${delay}`} key={step.num}>
                  <div className="careers-step__top">
                    <span className="careers-step__ico">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="careers-step__num">{step.num}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ===== Preguntas Frecuentes ===== */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Dudas Frecuentes', 'Common Questions')}</span>
              <h2>
                {tr('Preguntas sobre trabajar en ', 'Questions about working at ')}
                <span className="serif">WiseShips</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Respuestas claras sobre postulaciones, modalidad de trabajo y contacto directo con el equipo.',
                'Straight answers on applying, remote/hybrid work modes, and direct team contact.'
              )}
            </p>
          </div>

          <div className="faq faq--cards">
            {careersFaqs.map((item, idx) => (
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
      </section>

      <Cta2Banner
        word={tr('EQUIPO', 'TEAM')}
        kicker={tr('Carreras en WiseShips', 'Careers at WiseShips')}
        heading={tr(
          'Construyamos juntos la nueva infraestructura logística',
          'Help build the next operating system for global freight'
        )}
        description={tr(
          `Envíanos tu perfil directamente a ${JOBS_EMAIL}. Leemos cada correo personalmente y respondemos con claridad.`,
          `Email your profile directly to ${JOBS_EMAIL}. We read every application personally and reply clearly.`
        )}
        primaryLabel={tr(`Enviar correo a ${JOBS_EMAIL}`, `Email ${JOBS_EMAIL}`)}
        onPrimaryClick={() => {
          window.location.href = buildMailtoHref();
        }}
        secondaryMode="booking"
        secondaryLabel={tr('Conocer Sobre WiseShips', 'Explore WiseShips')}
        onSecondaryClick={() => onNavigate('about')}
        perks={[
          tr('100% desarrollo propio', '100% In-house software'),
          tr('Esquema remoto / CDMX', 'Remote LATAM / CDMX'),
          tr(`Contacto directo ${JOBS_EMAIL}`, `Direct contact ${JOBS_EMAIL}`),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Talento · WiseShips', 'Careers · WiseShips'),
          status: JOBS_EMAIL,
          msg1: tr(
            '¡Hola! ¿En qué área te gustaría colaborar dentro de WiseShips?',
            'Hi there! Which team at WiseShips interests you most?'
          ),
          msgMe: tr(
            'Desarrollo TypeScript / producto o especialidad en operaciones Freight.',
            'Full-Stack TypeScript / product or Freight Onboarding.'
          ),
          msg2: tr(
            `Excelente. Escríbenos directo a ${JOBS_EMAIL} con tu CV o portafolio y lo revisamos juntos.`,
            `Awesome. Send your resume or portfolio straight to ${JOBS_EMAIL} and we will connect soon.`
          ),
        }}
        badgeText={tr('ÚNETE • JOBS@WISESHIPS.COM • ', 'JOIN US • JOBS@WISESHIPS.COM • ')}
      />

      <BigMarqueeBanner
        items={[
          tr('Carreras WiseShips', 'WiseShips Careers'),
          JOBS_EMAIL,
          tr('Ingeniería · Producto · Freight', 'Engineering · Product · Freight'),
        ]}
        onClick={() => {
          window.location.href = buildMailtoHref();
        }}
      />
    </>
  );
}
