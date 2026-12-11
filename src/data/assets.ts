export type RouteId =
  | 'home-1'
  | 'about'
  | 'use-cases'
  | 'case-studies'
  | 'contact'
  | 'service-document-processing'
  | 'service-parcel-shipping'
  | 'blog'
  | 'blog-ai-agents-vs-chatbots'
  | 'tools'
  | 'tools-glossary'
  | 'tools-cbm-calculator'
  | 'tools-pdf-compressor'
  | 'login'
  | 'signup'
  | 'book-call'
  | 'careers'
  | 'compare';

export const ROUTE_TO_PATH: Record<RouteId, string> = {
  'home-1': '/home-1',
  about: '/about',
  'use-cases': '/use-cases',
  'case-studies': '/case-studies',
  contact: '/contact',
  'service-document-processing': '/service-document-processing',
  'service-parcel-shipping': '/service-parcel-shipping',
  blog: '/blog',
  'blog-ai-agents-vs-chatbots': '/blog-ai-agents-vs-chatbots',
  tools: '/tools',
  'tools-glossary': '/tools/glossary',
  'tools-cbm-calculator': '/tools/cbm-calculator',
  'tools-pdf-compressor': '/tools/pdf-compressor',
  login: '/login',
  signup: '/signup',
  'book-call': '/book-call',
  careers: '/careers',
  compare: '/compare',
};

export const ROUTE_TITLES: Record<RouteId, string> = {
  'home-1': 'WiseShips — CRM Logístico y Plataforma Multimodal para Freight Forwarders e Inspecciones',
  about: 'Nosotros — WiseShips | Plataforma Logística para Freight Forwarders',
  'use-cases': 'Casos de Uso — Freight Forwarders, Inspecciones y 3PL | WiseShips',
  'case-studies': 'Casos de Éxito — Resultados Operativos y Cero Excel | WiseShips',
  contact: 'Contacto — Habla con Especialistas de WiseShips',
  'service-document-processing': 'Gestión Documental Aduanal e Inspecciones en S3 | WiseShips',
  'service-parcel-shipping': 'Paquetería FedEx, Estafeta, DHL y Carga Pesada LTL / FTL | WiseShips',
  blog: 'Blog y Guías — Digitalización Freight Forwarder e Inspecciones | WiseShips',
  'blog-ai-agents-vs-chatbots': 'CRM Especializado vs Excel y TMS Heredados | WiseShips',
  tools: 'Tools Logísticas para Freight Forwarders | WiseShips',
  'tools-glossary': 'Glosario Logístico y Aduanal para Forwarders | WiseShips Tools',
  'tools-cbm-calculator': 'Calculadora CBM y Cubicación de Contenedores | WiseShips Tools',
  'tools-pdf-compressor': 'Compresor PDF VUCEM para Expedientes Aduanales | WiseShips Tools',
  login: 'Iniciar Sesión — Portal de Clientes WiseShips',
  signup: 'Probar Plataforma — Activa tu CRM WiseShips Forwarder',
  'book-call': 'Agendar Reunión — Sesión Operativa de 45 Minutos (Lun–Vie CDMX) | WiseShips',
  careers: 'Empleo y Carreras — Únete al Equipo WiseShips (jobs@wiseships.com)',
  compare: 'WiseShips CRM vs. Zoho, Kommo, Pipedrive y GoHighLevel | Comparativa Forwarder',
};

export const ROUTE_TITLES_EN: Record<RouteId, string> = {
  'home-1': 'WiseShips — Multimodal Logistics CRM & Operating Platform for Freight Forwarders',
  about: 'About Us — WiseShips | Vertical Logistics Platform for Freight Forwarders',
  'use-cases': 'Use Cases — Freight Forwarders, Inspections & 3PL | WiseShips',
  'case-studies': 'Case Studies — Operational Execution Without Spreadsheets | WiseShips',
  contact: 'Contact — Talk With WiseShips Engineering & Operations',
  'service-document-processing': 'Customs Docs, Inspections & AWS S3 Vault | WiseShips',
  'service-parcel-shipping': 'Express Parcel (FedEx, Estafeta, DHL) & Heavy LTL / FTL Freight | WiseShips',
  blog: 'Blog & Playbooks — Digital Freight Forwarding & Compliance | WiseShips',
  'blog-ai-agents-vs-chatbots': 'Vertical Forwarder CRM vs. Spreadsheets & Legacy TMS | WiseShips',
  tools: 'Free Logistics Tools for Freight Forwarders | WiseShips Tools',
  'tools-glossary': 'Freight Forwarding & Customs Glossary | WiseShips Tools',
  'tools-cbm-calculator': '3D CBM & ISO Container Load Calculator | WiseShips Tools',
  'tools-pdf-compressor': 'VUCEM 300 DPI PDF Compressor for Customs Files | WiseShips Tools',
  login: 'Sign In — WiseShips Client Workspace',
  signup: 'Get Started — Activate Your WiseShips Forwarder CRM',
  'book-call': 'Book a Demo — 45-Minute Operational Session (Mon–Fri CDMX) | WiseShips',
  careers: 'Careers — Join WiseShips Engineering & Product (jobs@wiseships.com)',
  compare: 'WiseShips CRM vs. Zoho, Kommo, Pipedrive & GoHighLevel | Enterprise Comparison',
};

export function getRouteTitle(route: RouteId, lang: 'es' | 'en'): string {
  return lang === 'en' ? ROUTE_TITLES_EN[route] : ROUTE_TITLES[route];
}

export function resolveRouteFromPath(pathname: string): RouteId {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/about':
      return 'about';
    case '/use-cases':
      return 'use-cases';
    case '/case-studies':
      return 'case-studies';
    case '/contact':
      return 'contact';
    case '/service-document-processing':
      return 'service-document-processing';
    case '/service-parcel-shipping':
      return 'service-parcel-shipping';
    case '/blog':
      return 'blog';
    case '/blog-ai-agents-vs-chatbots':
      return 'blog-ai-agents-vs-chatbots';
    case '/tools':
      return 'tools';
    case '/tools/glossary':
      return 'tools-glossary';
    case '/tools/cbm-calculator':
      return 'tools-cbm-calculator';
    case '/tools/pdf-compressor':
      return 'tools-pdf-compressor';
    case '/login':
      return 'login';
    case '/signup':
      return 'signup';
    case '/book-call':
      return 'book-call';
    case '/careers':
      return 'careers';
    case '/compare':
    case '/comparativa':
      return 'compare';
    case '/':
    case '/home-1':
    default:
      return 'home-1';
  }
}

export const IMAGES = {
  // Equipo directivo y avatares de especialistas
  team1: '/src/assets/images/team_david_chen_1796577430647.jpg',
  team2: '/src/assets/images/team_sarah_mitchell_1796577430197.jpg',
  team3: '/src/assets/images/team_ethan_ross_1796577431065.jpg',
  team4: '/src/assets/images/team_emma_rodriguez_1796577432047.jpg',
  team5: '/src/assets/images/team_emma_rodriguez_1796577432047.jpg',

  // Fotografía dedicada de logística, puertos, carga aérea, aduanas e intermodal
  portTerminal: '/src/assets/images/logistics_port_terminal_1796631562113.jpg',
  controlTower: '/src/assets/images/logistics_control_tower_1796631562407.jpg',
  airFreight: '/src/assets/images/logistics_air_freight_1796631563308.jpg',
  customsWarehouse: '/src/assets/images/logistics_customs_warehouse_1796631562917.jpg',
  intermodalHub: '/src/assets/images/logistics_intermodal_hub_1796631562600.jpg',
  dispatchDesk: '/src/assets/images/logistics_dispatch_desk_1796631563678.jpg',
  trailerFtlFleet: '/src/assets/images/trailer_ftl_clean_1796924536972.jpg',
  ltlPalletsWarehouse: '/src/assets/images/ltl_pallets_warehouse_1796924517092.jpg',
  parcelExpressDispatch: '/src/assets/images/parcel_express_dispatch_1796924517496.jpg',

  // Alias semánticos para componentes y páginas internas
  heroTeam: '/src/assets/images/logistics_control_tower_1796631562407.jpg',
  meeting: '/src/assets/images/logistics_control_tower_1796631562407.jpg',
  caseOffice: '/src/assets/images/logistics_port_terminal_1796631562113.jpg',
  workspace: '/src/assets/images/logistics_customs_warehouse_1796631562917.jpg',
  aiWoman: '/src/assets/images/logistics_dispatch_desk_1796631563678.jpg',
  aiLaptop: '/src/assets/images/logistics_port_terminal_1796631562113.jpg',
  laptop: '/src/assets/images/logistics_dispatch_desk_1796631563678.jpg',
  aiAbstract: '/src/assets/images/logistics_intermodal_hub_1796631562600.jpg',
  aiChip: '/src/assets/images/logistics_intermodal_hub_1796631562600.jpg',
  aiData: '/src/assets/images/logistics_air_freight_1796631563308.jpg',
  aiNetwork: '/src/assets/images/logistics_port_terminal_1796631562113.jpg',
};

export const WHATSAPP_SUPPORT_DISPLAY = '+52 5653848838';
export const WHATSAPP_SUPPORT_URL =
  'https://wa.me/525653848838?text=Hola%20equipo%20WiseShips%2C%20necesito%20soporte%20o%20informaci%C3%B3n%20sobre%20la%20plataforma.';
export const JOBS_EMAIL = 'jobs@wiseships.com';

