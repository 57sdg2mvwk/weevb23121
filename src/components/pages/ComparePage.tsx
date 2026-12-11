import { useMemo, useState } from 'react';
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Code2,
  Container,
  FileCheck2,
  GitBranch,
  Layers,
  Lock,
  Minus,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  WHATSAPP_SUPPORT_DISPLAY,
  type RouteId,
} from '../../data/assets';
import { BigMarqueeBanner, Cta2Banner, HeadNote, PageBanner } from './SharedPageSections';

interface ComparePageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
}

type CompetitorKey = 'zoho' | 'kommo' | 'pipedrive' | 'highlevel' | 'excel';
type MatrixDomain = 'all' | 'commercial' | 'ops' | 'customs' | 'eng';

interface StackToolItem {
  id: string;
  es: string;
  en: string;
  handoffRiskEs: string;
  handoffRiskEn: string;
}

const STACK_TOOLS: StackToolItem[] = [
  {
    id: 'crm',
    es: 'CRM horizontal (Zoho / Kommo / Pipedrive / GoHighLevel)',
    en: 'Horizontal sales CRM (Zoho / Kommo / Pipedrive / GoHighLevel)',
    handoffRiskEs: 'Captura de lead desconectada del expediente BL',
    handoffRiskEn: 'Lead intake disconnected from shipment files',
  },
  {
    id: 'excel',
    es: 'Hojas de Excel para control de contenedores y demoras',
    en: 'Spreadsheets for container tracking & demurrage logs',
    handoffRiskEs: 'Riesgo de días libres vencidos por control visual manual',
    handoffRiskEn: 'Risk of missed free days from manual spreadsheet checks',
  },
  {
    id: 'pac',
    es: 'Portal SAT / PAC aparte para CFDI 4.0 y Carta Porte',
    en: 'Separate billing portal for CFDI 4.0 & Carta Porte',
    handoffRiskEs: 'Recaptura completa de RFCs, claves SAT y rutas',
    handoffRiskEn: 'Manual re-keying of tax IDs, cargo codes & routes',
  },
  {
    id: 'drive',
    es: 'Drive / carpetas locales + compresor PDF externo VUCEM',
    en: 'Local folders / Drive + third-party VUCEM PDF compressors',
    handoffRiskEs: 'Archivos dispersos sin trazabilidad por patente aduanal',
    handoffRiskEn: 'Scattered customs PDFs with no patent audit trail',
  },
  {
    id: 'wa',
    es: 'Actualización manual de estatus por WhatsApp y correo',
    en: 'Manual status updates over WhatsApp and email threads',
    handoffRiskEs: 'Horas diarias del equipo de tráfico respondiendo estatus',
    handoffRiskEn: 'Hours lost weekly answering shipment status inquiries',
  },
];

export function ComparePage({ onNavigate }: ComparePageProps) {
  const { lang, tr } = useLanguage();
  const [selectedCompetitor, setSelectedCompetitor] = useState<CompetitorKey>('zoho');
  const [matrixDomain, setMatrixDomain] = useState<MatrixDomain>('all');
  const [checkedTools, setCheckedTools] = useState<string[]>(['crm', 'excel', 'pac', 'drive', 'wa']);
  const [seatTier, setSeatTier] = useState<'small' | 'mid' | 'enterprise'>('mid');

  const toggleTool = (id: string) => {
    setCheckedTools((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  const seatMultipliers = { small: '5–15', mid: '16–45', enterprise: '46–120+' };

  const competitorProfiles = useMemo(() => ({
    zoho: {
      key: 'zoho' as const,
      name: 'Zoho CRM',
      shortLabel: 'Zoho CRM',
      category: tr('CRM Horizontal Generalista', 'Generalist Horizontal CRM'),
      idealFor: tr(
        'Equipos comerciales tradicionales enfocados en pipelines B2B genéricos, correo corporativo y automatización estándar de oficina.',
        'Traditional B2B sales teams focused on generic deal pipelines, email sequences, and office workflow automation.'
      ),
      forwarderGap: tr(
        'No incluye Master/House BL, control de contenedores ISO 6346, alertas portuarias de días libres, bóveda VUCEM ni Carta Porte 4.0. Exige consultores externos y termina conviviendo con Excel.',
        'Lacks native Master/House BLs, ISO 6346 container boards, port free-day alerts, AWS S3 customs vaults, or SAT Carta Porte—forcing freight forwarders back into spreadsheets.'
      ),
      verdict: tr(
        'Bueno para prospectar ventas; insuficiente para operar tráfico internacional, previos y facturación.',
        'Strong for horizontal sales pipelines; unequipped to run international freight operations & compliance.'
      ),
      rows: [
        {
          capability: tr('Gestión comercial de clientes y leads', 'Lead & account pipeline management'),
          competitorStatus: 'yes' as const,
          competitorNote: tr('Pipeline genérico', 'Generic pipeline'),
          wiseshipsNote: tr('Pipeline + expediente BL', 'Pipeline + shipment folder'),
        },
        {
          capability: tr('Master / House BL y Contenedores ISO 6346', 'Master / House BL & ISO 6346 Containers'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Solo campos de texto manual', 'Manual custom text fields only'),
          wiseshipsNote: tr('Tablero nativo FCL / LCL / AWB', 'Native FCL / LCL / AWB board'),
        },
        {
          capability: tr('Cotizador multimodal con tarifarios Compra vs Venta', 'Multimodal rate sheets & buy/sell quoting'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Sin rutas ni navieras', 'No carrier lanes or surcharges'),
          wiseshipsNote: tr('Tarifarios + link web', 'Rate sheets + shareable link'),
        },
        {
          capability: tr('Alertas preventivas de días libres y demoras', 'Automated port free-days & demurrage alerts'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No disponible de fábrica', 'Not included natively'),
          wiseshipsNote: tr('Semáforo automático por BL', 'Automated SLA traffic light'),
        },
        {
          capability: tr('Tracking geoespacial sin contraseña para clientes', 'Passwordless live geospatial tracking link'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Mapa web live 24/7', 'Live web tracking map'),
        },
        {
          capability: tr('Bóveda AWS S3 + Compresor PDF VUCEM (< 3 MB)', 'Isolated AWS S3 vault + 300 DPI PDF compressor'),
          competitorStatus: 'partial' as const,
          competitorNote: tr('Adjuntos sin compresión VUCEM', 'File storage only, no VUCEM compression'),
          wiseshipsNote: tr('S3 por patente + 300 DPI', 'S3 per broker + 300 DPI'),
        },
        {
          capability: tr('Calculadora CBM 3D (20’ / 40’ / 40’HC / 45’HC)', 'Interactive 3D CBM Container Load Planner'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Cubicación 3D integrada', 'Built-in 3D load planner'),
        },
        {
          capability: tr('Actas de inspección y previos aduanales en campo', 'Field inspections & customs survey reports'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Módulos ajenos a patio/aduana', 'No field yard workflows'),
          wiseshipsNote: tr('Flujo completo de inspección', 'End-to-end survey flow'),
        },
        {
          capability: tr('CFDI 4.0 + Complemento Carta Porte 3.1/4.0', 'Mexican SAT CFDI 4.0 + Carta Porte billing'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Requiere PAC externo aparte', 'Requires external ERP / PAC'),
          wiseshipsNote: tr('Timbrado nativo FacturAPI', 'Native FacturAPI stamping'),
        },
        {
          capability: tr('Utilidad real / P&L por embarque USD, MXN y EUR', 'Per-shipment real P&L & margin (USD/MXN/EUR)'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Solo importe de venta', 'Deal value only, no cost reconciliation'),
          wiseshipsNote: tr('Margen neto por contenedor/BL', 'Net profit per BL & container'),
        },
      ],
    },
    kommo: {
      key: 'kommo' as const,
      name: 'Kommo',
      shortLabel: 'Kommo',
      category: tr('CRM Omnicanal de Mensajería', 'Messaging & Chat Pipeline CRM'),
      idealFor: tr(
        'Equipos B2C con alto volumen de mensajes entrantes por WhatsApp, Instagram y Messenger mediante chatbots sencillos.',
        'B2C sales teams handling high volumes of inbound WhatsApp, Instagram, and Messenger chats with quick bots.'
      ),
      forwarderGap: tr(
        'Es una bandeja de chat ágil, no un software operativo de comercio exterior: carece de control portuario, cálculo de volumen CBM, expedientes aduanales ordenados, márgenes por naviera o Carta Porte.',
        'An agile messaging inbox—not freight operations software: zero container control, zero CBM planning, unindexed chat attachments instead of S3 vaults, and no Carta Porte billing.'
      ),
      verdict: tr(
        'Ideal si marketing capta leads por WhatsApp; debes conectar o operar la logística en WiseShips.',
        'Useful for top-of-funnel chat capture; freight execution & margins belong inside WiseShips.'
      ),
      rows: [
        {
          capability: tr('Gestión comercial de clientes y leads', 'Lead & account pipeline management'),
          competitorStatus: 'yes' as const,
          competitorNote: tr('Chat WhatsApp/IG', 'WhatsApp/IG chat pipeline'),
          wiseshipsNote: tr('Cuentas B2B + RFC', 'B2B accounts + tax rules'),
        },
        {
          capability: tr('Master / House BL y Contenedores ISO 6346', 'Master / House BL & ISO 6346 Containers'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Inexistente', 'Not available'),
          wiseshipsNote: tr('Tablero nativo FCL / LCL / AWB', 'Native FCL / LCL / AWB board'),
        },
        {
          capability: tr('Cotizador multimodal con tarifarios Compra vs Venta', 'Multimodal rate sheets & buy/sell quoting'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Solo PDF enviado a mano', 'Manual PDF attachments'),
          wiseshipsNote: tr('Tarifario vivo + web link', 'Rate sheets + shareable link'),
        },
        {
          capability: tr('Alertas preventivas de días libres y demoras', 'Automated port free-days & demurrage alerts'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No disponible', 'Not available'),
          wiseshipsNote: tr('Semáforo automático por BL', 'Automated SLA traffic light'),
        },
        {
          capability: tr('Tracking geoespacial sin contraseña para clientes', 'Passwordless live geospatial tracking link'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Estatus manual por mensaje', 'Manual WhatsApp replies'),
          wiseshipsNote: tr('Mapa web live 24/7', 'Live web tracking map'),
        },
        {
          capability: tr('Bóveda AWS S3 + Compresor PDF VUCEM (< 3 MB)', 'Isolated AWS S3 vault + 300 DPI PDF compressor'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Archivos sueltos en chat', 'Files buried in chat threads'),
          wiseshipsNote: tr('S3 por patente + 300 DPI', 'S3 per broker + 300 DPI'),
        },
        {
          capability: tr('Calculadora CBM 3D (20’ / 40’ / 40’HC / 45’HC)', 'Interactive 3D CBM Container Load Planner'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Cubicación 3D integrada', 'Built-in 3D load planner'),
        },
        {
          capability: tr('Actas de inspección y previos aduanales en campo', 'Field inspections & customs survey reports'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Sin control de campo', 'No field yard workflows'),
          wiseshipsNote: tr('Flujo completo de inspección', 'End-to-end survey flow'),
        },
        {
          capability: tr('CFDI 4.0 + Complemento Carta Porte 3.1/4.0', 'Mexican SAT CFDI 4.0 + Carta Porte billing'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Sin timbrado fiscal', 'No SAT invoicing'),
          wiseshipsNote: tr('Timbrado nativo FacturAPI', 'Native FacturAPI stamping'),
        },
        {
          capability: tr('Utilidad real / P&L por embarque USD, MXN y EUR', 'Per-shipment real P&L & margin (USD/MXN/EUR)'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Solo monto de venta', 'Closed-won chat value only'),
          wiseshipsNote: tr('Margen neto por contenedor/BL', 'Net profit per BL & container'),
        },
      ],
    },
    pipedrive: {
      key: 'pipedrive' as const,
      name: 'Pipedrive',
      shortLabel: 'Pipedrive',
      category: tr('CRM de Embudo Comercial Visual', 'Visual Sales Pipeline CRM'),
      idealFor: tr(
        'Fuerzas de ventas consultivas B2B que buscan orden visual por etapas de negociación y seguimiento de llamadas.',
        'Consultative B2B sales teams seeking clean stage-based Kanban deal tracking and call follow-up reminders.'
      ),
      forwarderGap: tr(
        'El trabajo de Pipedrive termina en “Negocio Ganado”. No controla reservas con navieras, guías AWB, entregas LTL/FTL, bóveda S3, compresor VUCEM ni conciliación multimoneda.',
        'Pipedrive stops at “Closed Won”. It cannot manage ocean bookings, air AWB milestones, LTL/FTL dispatches, VUCEM PDF compression, or buy/sell margin splits.'
      ),
      verdict: tr(
        'Buen tablero para vendedores; obliga a tráfico y finanzas a operar todo por fuera en Excel.',
        'Clean Kanban for sales reps; forces operations & finance back into disconnected spreadsheets.'
      ),
      rows: [
        {
          capability: tr('Gestión comercial de clientes y leads', 'Lead & account pipeline management'),
          competitorStatus: 'yes' as const,
          competitorNote: tr('Kanban visual de ventas', 'Visual deal Kanban'),
          wiseshipsNote: tr('Embudo ligado a embarque', 'Pipeline + shipment folder'),
        },
        {
          capability: tr('Master / House BL y Contenedores ISO 6346', 'Master / House BL & ISO 6346 Containers'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Sin módulo operativo', 'No operations module'),
          wiseshipsNote: tr('Tablero nativo FCL / LCL / AWB', 'Native FCL / LCL / AWB board'),
        },
        {
          capability: tr('Cotizador multimodal con tarifarios Compra vs Venta', 'Multimodal rate sheets & buy/sell quoting'),
          competitorStatus: 'partial' as const,
          competitorNote: tr('Catálogo plano sin navieras', 'Flat product line items only'),
          wiseshipsNote: tr('Tarifarios + USD/MXN/EUR', 'Rate sheets + shareable link'),
        },
        {
          capability: tr('Alertas preventivas de días libres y demoras', 'Automated port free-days & demurrage alerts'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Solo tareas comerciales', 'Sales activity reminders only'),
          wiseshipsNote: tr('Control portuario preventivo', 'Automated SLA traffic light'),
        },
        {
          capability: tr('Tracking geoespacial sin contraseña para clientes', 'Passwordless live geospatial tracking link'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Mapa web live 24/7', 'Live web tracking map'),
        },
        {
          capability: tr('Bóveda AWS S3 + Compresor PDF VUCEM (< 3 MB)', 'Isolated AWS S3 vault + 300 DPI PDF compressor'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Adjuntos sin VUCEM', 'Basic file attachments'),
          wiseshipsNote: tr('S3 por patente + 300 DPI', 'S3 per broker + 300 DPI'),
        },
        {
          capability: tr('Calculadora CBM 3D (20’ / 40’ / 40’HC / 45’HC)', 'Interactive 3D CBM Container Load Planner'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Cubicación 3D integrada', 'Built-in 3D load planner'),
        },
        {
          capability: tr('Actas de inspección y previos aduanales en campo', 'Field inspections & customs survey reports'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Flujo completo de inspección', 'End-to-end survey flow'),
        },
        {
          capability: tr('CFDI 4.0 + Complemento Carta Porte 3.1/4.0', 'Mexican SAT CFDI 4.0 + Carta Porte billing'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Requiere sistema aparte', 'External billing integration needed'),
          wiseshipsNote: tr('Timbrado nativo FacturAPI', 'Native FacturAPI stamping'),
        },
        {
          capability: tr('Utilidad real / P&L por embarque USD, MXN y EUR', 'Per-shipment real P&L & margin (USD/MXN/EUR)'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Solo ingreso bruto', 'Gross deal amount only'),
          wiseshipsNote: tr('Margen neto por contenedor/BL', 'Net profit per BL & container'),
        },
      ],
    },
    highlevel: {
      key: 'highlevel' as const,
      name: 'GoHighLevel',
      shortLabel: 'GoHighLevel',
      category: tr('Plataforma de Marketing y Funnels', 'Marketing Automation & Funnel Suite'),
      idealFor: tr(
        'Agencias digitales, captura de formularios de Meta/Google Ads, landing pages y agenda básica para negocios locales.',
        'Marketing agencies managing ad funnels, landing builders, SMS sequences, and appointment booking for local SMBs.'
      ),
      forwarderGap: tr(
        'Totalmente ajeno al transporte internacional: sin tarifarios multimodales, sin cubicaje CBM, sin guías FedEx/Estafeta/DHL, sin bóveda AWS S3 y cero cumplimiento fiscal Carta Porte.',
        'Built for marketing funnels—zero support for freight lanes, W/M chargeable weight, FedEx/Estafeta/DHL dispatch, S3 customs vaults, or SAT Carta Porte.'
      ),
      verdict: tr(
        'Si ya captas leads con anuncios en GHL, conéctalos vía webhook hacia WiseShips para cotizar y operar carga.',
        'Keep GHL for paid-ad lead capture if desired, and trigger webhooks into WiseShips for freight execution.'
      ),
      rows: [
        {
          capability: tr('Gestión comercial de clientes y leads', 'Lead & account pipeline management'),
          competitorStatus: 'yes' as const,
          competitorNote: tr('Funnels y anuncios', 'Ad funnels & nurture flows'),
          wiseshipsNote: tr('CRM B2B forwarder', 'Forwarder B2B CRM'),
        },
        {
          capability: tr('Master / House BL y Contenedores ISO 6346', 'Master / House BL & ISO 6346 Containers'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Inexistente', 'Not available'),
          wiseshipsNote: tr('Tablero nativo FCL / LCL / AWB', 'Native FCL / LCL / AWB board'),
        },
        {
          capability: tr('Cotizador multimodal con tarifarios Compra vs Venta', 'Multimodal rate sheets & buy/sell quoting'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Checkout genérico sin fletes', 'Generic invoice/checkout only'),
          wiseshipsNote: tr('Tarifarios + link web', 'Rate sheets + shareable link'),
        },
        {
          capability: tr('Alertas preventivas de días libres y demoras', 'Automated port free-days & demurrage alerts'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No disponible', 'Not available'),
          wiseshipsNote: tr('Semáforo automático por BL', 'Automated SLA traffic light'),
        },
        {
          capability: tr('Tracking geoespacial sin contraseña para clientes', 'Passwordless live geospatial tracking link'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Mapa web live 24/7', 'Live web tracking map'),
        },
        {
          capability: tr('Bóveda AWS S3 + Compresor PDF VUCEM (< 3 MB)', 'Isolated AWS S3 vault + 300 DPI PDF compressor'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('S3 por patente + 300 DPI', 'S3 per broker + 300 DPI'),
        },
        {
          capability: tr('Calculadora CBM 3D (20’ / 40’ / 40’HC / 45’HC)', 'Interactive 3D CBM Container Load Planner'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Cubicación 3D integrada', 'Built-in 3D load planner'),
        },
        {
          capability: tr('Actas de inspección y previos aduanales en campo', 'Field inspections & customs survey reports'),
          competitorStatus: 'no' as const,
          competitorNote: tr('No incluido', 'Not included'),
          wiseshipsNote: tr('Flujo completo de inspección', 'End-to-end survey flow'),
        },
        {
          capability: tr('CFDI 4.0 + Complemento Carta Porte 3.1/4.0', 'Mexican SAT CFDI 4.0 + Carta Porte billing'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Sin soporte fiscal SAT', 'No Mexican SAT fiscal stamping'),
          wiseshipsNote: tr('Timbrado nativo FacturAPI', 'Native FacturAPI stamping'),
        },
        {
          capability: tr('Utilidad real / P&L por embarque USD, MXN y EUR', 'Per-shipment real P&L & margin (USD/MXN/EUR)'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Sin costos de naviera', 'No carrier cost reconciliation'),
          wiseshipsNote: tr('Margen neto por contenedor/BL', 'Net profit per BL & container'),
        },
      ],
    },
    excel: {
      key: 'excel' as const,
      name: tr('Excel y Carpetas Locales', 'Spreadsheets & Local Folders'),
      shortLabel: 'Excel',
      category: tr('Operación Manual Desconectada', 'Disconnected Manual Operation'),
      idealFor: tr(
        'Arranques muy pequeños o validaciones rápidas puntuales cuando aún no operan múltiples coordinadores.',
        'Early-stage solo operations handling very low shipment counts before adding multi-team coordination.'
      ),
      forwarderGap: tr(
        'Cero trazabilidad por rol, archivos duplicados entre tráfico y cobranza, demoras sin alertas automáticas y recaptura completa hacia facturación SAT.',
        'Fragile formulas, duplicate file versions between traffic and finance, zero proactive demurrage alerts, and full manual re-entry into billing portals.'
      ),
      verdict: tr(
        'Una sola demora no alertada o error de fórmula supera el costo mensual de centralizar tu operación.',
        'One missed demurrage alert or billing discrepancy costs far more than centralizing in WiseShips.'
      ),
      rows: [
        {
          capability: tr('Gestión comercial de clientes y leads', 'Lead & account pipeline management'),
          competitorStatus: 'partial' as const,
          competitorNote: tr('Listados sin alertas', 'Static lists without SLAs'),
          wiseshipsNote: tr('CRM centralizado por rol', 'Role-based B2B CRM'),
        },
        {
          capability: tr('Master / House BL y Contenedores ISO 6346', 'Master / House BL & ISO 6346 Containers'),
          competitorStatus: 'partial' as const,
          competitorNote: tr('Captura manual repetida', 'Repetitive manual data entry'),
          wiseshipsNote: tr('Expediente único sin recaptura', 'Single record without re-keying'),
        },
        {
          capability: tr('Cotizador multimodal con tarifarios Compra vs Venta', 'Multimodal rate sheets & buy/sell quoting'),
          competitorStatus: 'partial' as const,
          competitorNote: tr('Plantillas frágiles', 'Version-prone templates'),
          wiseshipsNote: tr('Tarifario vivo + web link', 'Rate sheets + shareable link'),
        },
        {
          capability: tr('Alertas preventivas de días libres y demoras', 'Automated port free-days & demurrage alerts'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Revisión visual manual', 'Manual daily checking'),
          wiseshipsNote: tr('Alertas automáticas preventivas', 'Automated SLA traffic light'),
        },
        {
          capability: tr('Tracking geoespacial sin contraseña para clientes', 'Passwordless live geospatial tracking link'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Correos y capturas', 'Emails & screenshots'),
          wiseshipsNote: tr('Mapa web live 24/7', 'Live web tracking map'),
        },
        {
          capability: tr('Bóveda AWS S3 + Compresor PDF VUCEM (< 3 MB)', 'Isolated AWS S3 vault + 300 DPI PDF compressor'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Carpetas sin compresor', 'Folders without compression'),
          wiseshipsNote: tr('S3 por patente + 300 DPI', 'S3 per broker + 300 DPI'),
        },
        {
          capability: tr('Calculadora CBM 3D (20’ / 40’ / 40’HC / 45’HC)', 'Interactive 3D CBM Container Load Planner'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Fórmulas estáticas', 'Static formulas, no 3D view'),
          wiseshipsNote: tr('Cubicación 3D integrada', 'Built-in 3D load planner'),
        },
        {
          capability: tr('Actas de inspección y previos aduanales en campo', 'Field inspections & customs survey reports'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Fotos en WhatsApp', 'Photos scattered on phones'),
          wiseshipsNote: tr('Expediente auditable S3', 'Auditable S3 archive'),
        },
        {
          capability: tr('CFDI 4.0 + Complemento Carta Porte 3.1/4.0', 'Mexican SAT CFDI 4.0 + Carta Porte billing'),
          competitorStatus: 'no' as const,
          competitorNote: tr('Recaptura en PAC externo', 'Full re-keying in external PAC'),
          wiseshipsNote: tr('Timbrado nativo FacturAPI', 'Native FacturAPI stamping'),
        },
        {
          capability: tr('Utilidad real / P&L por embarque USD, MXN y EUR', 'Per-shipment real P&L & margin (USD/MXN/EUR)'),
          competitorStatus: 'partial' as const,
          competitorNote: tr('Conciliación manual tardía', 'Delayed manual spreadsheets'),
          wiseshipsNote: tr('Margen en vivo por BL', 'Real-time margin per BL'),
        },
      ],
    },
  }), [tr]);

  const matrixRows: {
    domain: Exclude<MatrixDomain, 'all'>;
    feature: string;
    wiseships: string;
    zoho: 'yes' | 'partial' | 'no';
    kommo: 'yes' | 'partial' | 'no';
    pipedrive: 'yes' | 'partial' | 'no';
    highlevel: 'yes' | 'partial' | 'no';
  }[] = useMemo(() => [
    {
      domain: 'commercial',
      feature: tr('Seguimiento comercial de leads y cuentas B2B', 'B2B lead & account pipeline tracking'),
      wiseships: tr('Incluido', 'Included'),
      zoho: 'yes',
      kommo: 'yes',
      pipedrive: 'yes',
      highlevel: 'yes',
    },
    {
      domain: 'commercial',
      feature: tr('Tarifarios Compra/Venta (FCL/LCL/Aéreo/Terrestre)', 'Buy/Sell rate sheets (Ocean/Air/Road)'),
      wiseships: tr('Nativo', 'Native'),
      zoho: 'partial',
      kommo: 'no',
      pipedrive: 'partial',
      highlevel: 'no',
    },
    {
      domain: 'commercial',
      feature: tr('Cotizaciones web compartibles sin contraseña', 'Passwordless web quotes with margin lock'),
      wiseships: tr('Link Web', 'Web Link'),
      zoho: 'partial',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'ops',
      feature: tr('Tablero Master / House BL y Contenedores ISO 6346', 'Master / House BL & ISO 6346 Containers'),
      wiseships: tr('Nativo', 'Native'),
      zoho: 'no',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'ops',
      feature: tr('Semáforo automático de días libres y demoras', 'Automated port free-days & demurrage SLA'),
      wiseships: tr('Automático', 'Automated'),
      zoho: 'no',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'ops',
      feature: tr('Tracking geoespacial para importadores 24/7', 'Live geospatial tracking portal for shippers'),
      wiseships: tr('Mapa Live', 'Live Map'),
      zoho: 'no',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'ops',
      feature: tr('Paquetería FedEx/Estafeta/DHL + Carga LTL / FTL', 'Parcel (FedEx/DHL/Estafeta) & LTL / FTL Truckload'),
      wiseships: tr('Integrado', 'Built-In'),
      zoho: 'no',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'customs',
      feature: tr('Bóveda AWS S3 + Compresor PDF 300 DPI VUCEM', 'AWS S3 Vault + 300 DPI VUCEM PDF Compressor'),
      wiseships: tr('S3 + 300 DPI', 'S3 + 300 DPI'),
      zoho: 'no',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'customs',
      feature: tr('Calculadora CBM 3D (20’ / 40’ / 40’HC / 45’HC)', '3D Container Load Planner (20’/40’/40HC/45HC)'),
      wiseships: tr('Incluida', 'Included'),
      zoho: 'no',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'customs',
      feature: tr('Timbrado CFDI 4.0 + Carta Porte 3.1/4.0', 'SAT CFDI 4.0 + Carta Porte 3.1/4.0 Stamping'),
      wiseships: 'FacturAPI',
      zoho: 'no',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'eng',
      feature: tr('Utilidad real / P&L por embarque (USD/MXN/EUR)', 'Per-shipment P&L & currency split (USD/MXN/EUR)'),
      wiseships: tr('Tiempo Real', 'Real-Time'),
      zoho: 'partial',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
    {
      domain: 'eng',
      feature: tr('Módulos a la medida con ingeniería in-house', 'Custom workflows built by in-house engineers'),
      wiseships: tr('In-House', 'In-House'),
      zoho: 'partial',
      kommo: 'no',
      pipedrive: 'no',
      highlevel: 'no',
    },
  ], [tr]);

  const filteredMatrixRows =
    matrixDomain === 'all' ? matrixRows : matrixRows.filter((r) => r.domain === matrixDomain);

  const compareFaqs = useMemo(() => [
    {
      num: '01',
      q: tr(
        'Si ya pagamos Zoho, Kommo, Pipedrive o GoHighLevel, ¿perdemos lo avanzado?',
        'If we already pay for Zoho, Kommo, Pipedrive, or GoHighLevel, do we lose our work?'
      ),
      a: tr(
        'No. Si marketing ya capta leads en GoHighLevel o Kommo, puedes conectarlos vía webhook hacia WiseShips o migrar tus cuentas activas por etapas para centralizar tarifas, embarques, S3 y Carta Porte en una sola torre.',
        'Not at all. If marketing already captures leads via GoHighLevel or Kommo, connect them via webhooks into WiseShips—or migrate active accounts in phases—to run rates, shipments, S3 archives, and billing in one core tower.'
      ),
    },
    {
      num: '02',
      q: tr(
        '¿Por qué un CRM horizontal no logra operar bien un Freight Forwarder?',
        'Why can’t a horizontal CRM effectively operate a Freight Forwarder?'
      ),
      a: tr(
        'Porque están modelados sobre “Oportunidades” de cierre simple. No contemplan relaciones Master BL → múltiples House BL, contenedores ISO 6346 con días libres distintos, compra en USD vs. cobro en MXN, pedimentos VUCEM ni Carta Porte.',
        'Horizontal CRMs model flat B2B opportunities. They do not natively model Master-to-House BL hierarchies, ISO 6346 containers with separate free days, USD carrier bills vs. MXN client invoicing, customs entries, or Carta Porte.'
      ),
    },
    {
      num: '03',
      q: tr(
        '¿Cuánto cuesta en tiempo adaptar Zoho o Salesforce frente a iniciar con WiseShips?',
        'How long does customizing Zoho or Salesforce take versus launching WiseShips?'
      ),
      a: tr(
        'Personalizar un CRM genérico con programadores externos para simular operaciones marítimas/aéreas e integrar FacturAPI 4.0 suele tomar meses de consultoría. WiseShips entrega esa arquitectura lista desde el primer día más soporte propio.',
        'Forcing custom ocean/air logic and SAT billing into a generic CRM typically requires months of external consultants. WiseShips ships with logistics workflows ready from day one plus in-house engineers for custom tweaks.'
      ),
    },
    {
      num: '04',
      q: tr(
        '¿WiseShips incluye las herramientas logísticas sin cargos extra por utilería?',
        'Does WiseShips include the logistics utility tools without extra add-on fees?'
      ),
      a: tr(
        'Sí. Toda tu mesa accede a la suite operativa integrada: Calculadora CBM 3D, Compresor PDF 300 DPI VUCEM, Glosario Aduanal, cotizador multimodal, bóveda AWS S3 y timbrado Carta Porte.',
        'Yes. Your team gets native access to the full suite—3D CBM Load Calculator, 300 DPI VUCEM PDF Compressor, Customs Glossary, Multimodal Quoting, AWS S3 Vaults, and FacturAPI 4.0 compliance.'
      ),
    },
  ], [tr]);

  const activeProfile = competitorProfiles[selectedCompetitor];
  const scrollToWorkbench = () => {
    document.getElementById('versus-workbench')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ===== Hero Ejecutivo de Comparativa Enterprise ===== */}
      <PageBanner
        word={tr('COMPARAR', 'COMPARE')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Comparativa Empresarial', 'Enterprise Comparison') },
        ]}
        titleLead={tr('WiseShips vs.', 'WiseShips vs.')}
        titleScribble={tr('Zoho, Kommo y más', 'Zoho, Kommo & more')}
        lead={tr(
          'Zoho CRM, Kommo, Pipedrive y GoHighLevel son grandes plataformas para ventas y marketing genérico. Un Freight Forwarder o empresa de inspecciones necesita otro motor: Master BL, ISO 6346, alertas de días libres, bóveda AWS S3 y Carta Porte 4.0.',
          'Zoho CRM, Kommo, Pipedrive, and GoHighLevel excel at horizontal sales and marketing funnels. A Freight Forwarder or inspection team requires purpose-built execution: Master BLs, ISO 6346 tracking, port free-days, S3 customs vaults, and Carta Porte compliance.'
        )}
        primaryButton={{
          label: tr('Comparar 1-a-1 Ahora', 'Compare 1-on-1 Now'),
          anchorId: 'versus-workbench',
          icon: <ArrowRight size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: tr('Agendar Sesión Técnica', 'Book Live Session'),
          route: 'book-call',
          icon: <ArrowUpRight size={18} aria-hidden="true" />,
        }}
        trustHighlight={tr('Evaluación SaaS Empresarial', 'Enterprise SaaS Benchmark')}
        trustText={tr(
          'Publicidad comparativa directa: CRM de Ventas vs. Torre Logística Vertical',
          'Vertical FreightTech Architecture vs. Horizontal Sales CRMs'
        )}
        onNavigate={onNavigate}
        visual={
          <div className="pbv reveal is-visible d-2" aria-hidden="true">
            <div className="rounded-[24px] border border-[#E2E2DA] bg-[#FFFFFF] p-5 shadow-[0_24px_60px_-28px_rgba(17,17,17,0.18)] space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ECECE7]">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#5C5C56]">
                  {tr('Benchmark Operativo', 'Operational Benchmark')}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#5B7A00]">
                  <ShieldCheck size={13} />
                  {tr('Arquitectura Vertical', 'Purpose-Built')}
                </span>
              </div>

              <div className="rounded-2xl border border-[#ECECE7] bg-[#FAF9F6] p-3.5">
                <div className="flex items-center justify-between gap-2 text-[12px] font-bold text-[#5C5C56]">
                  <span>Zoho · Kommo · Pipedrive · HighLevel</span>
                  <span className="text-[#B42318]">{tr('Solo embudo comercial', 'Sales funnel only')}</span>
                </div>
                <p className="m-0 mt-1 text-[11.5px] text-[#6B6B65]">
                  {tr(
                    'Cierra el trato → obliga a operar contenedores en Excel, Drive, compresores externos y otro portal PAC.',
                    'Closes the deal → pushes container tracking, VUCEM PDFs & billing out to spreadsheets and separate portals.'
                  )}
                </p>
              </div>

              <div className="rounded-2xl border border-[#111111] bg-[#111111] p-4 text-white">
                <div className="flex items-center justify-between gap-2 text-[12px] font-bold">
                  <span className="text-[#D4FF3F]">WiseShips CRM Forwarder</span>
                  <span className="text-white/75">{tr('Punta a punta', 'End-to-End')}</span>
                </div>
                <ul className="mt-2.5 grid grid-cols-2 gap-2 text-[11px] font-semibold text-white/90">
                  <li className="flex items-center gap-1.5">
                    <Check size={12} className="text-[#D4FF3F] shrink-0" />
                    {tr('Tarifarios & RFQs', 'Rate Sheets & RFQs')}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check size={12} className="text-[#D4FF3F] shrink-0" />
                    BL + ISO 6346
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check size={12} className="text-[#D4FF3F] shrink-0" />
                    {tr('Bóveda S3 + VUCEM', 'S3 Vault + VUCEM')}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check size={12} className="text-[#D4FF3F] shrink-0" />
                    {tr('CBM 3D + FacturAPI', '3D CBM + CFDI 4.0')}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        }
      />

      {/* ===== Auditor Interactivo de Consolidación de Stack Empresarial ===== */}
      <section className="sec sec--surface" id="consolidation">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Auditoría de Stack Actual', 'Enterprise Stack Consolidation Audit')}</span>
              <h2>
                {tr('¿Cuántas herramientas parchan hoy', 'How many tools are patching')}{' '}
                <span className="serif">{tr('tu operación?', 'your freight stack?')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Marca las herramientas que tu equipo usa hoy por separado para ver cuántos puntos de recaptura eliminas al consolidar en WiseShips.',
                'Check the disconnected tools your team glues together today to quantify handoff bottlenecks eliminated by consolidating into WiseShips.'
              )}
            </p>
          </div>

          <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-[28px] border border-[#E2E2DA] bg-[#FFFFFF] p-6 sm:p-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ECECE7]">
                <strong className="text-[14px] font-extrabold text-[#111111]">
                  {tr('Selecciona herramientas en tu flujo actual', 'Select active tools in your current stack')}
                </strong>
                <div className="inline-flex items-center gap-1 rounded-xl border border-[#E2E2DA] bg-[#FAF9F6] p-1">
                  {(['small', 'mid', 'enterprise'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSeatTier(tier)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer border-0 tabular-nums ${
                        seatTier === tier
                          ? 'bg-[#111111] text-[#D4FF3F]'
                          : 'bg-transparent text-[#5C5C56] hover:text-[#111111]'
                      }`}
                    >
                      {seatMultipliers[tier]} {tr('usuarios', 'users')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                {STACK_TOOLS.map((item) => {
                  const checked = checkedTools.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleTool(item.id)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition flex items-start gap-3 cursor-pointer ${
                        checked
                          ? 'border-[#111111] bg-[#FAF9F6]'
                          : 'border-[#E7E7E0] bg-white opacity-70 hover:opacity-100'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-md border shrink-0 transition ${
                          checked
                            ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                            : 'border-[#C9C9C0] bg-white text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check size={13} />
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[13.5px] font-bold text-[#111111]">
                          {lang === 'en' ? item.en : item.es}
                        </strong>
                        <span className="block text-[12px] text-[#5C5C56] mt-0.5">
                          {tr('Fricción actual:', 'Current friction:')}{' '}
                          {lang === 'en' ? item.handoffRiskEn : item.handoffRiskEs}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="lg:col-span-5 rounded-[28px] bg-[#111111] text-white p-6 sm:p-7 flex flex-col justify-between border border-[#222220]">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4FF3F]">
                  {tr('Resultado de Consolidación', 'Stack Consolidation Output')}
                </span>
                <h3 className="m-0 mt-1.5 text-[1.5rem] font-extrabold text-white tracking-tight">
                  {tr(
                    `De ${checkedTools.length} sistemas sueltos a 1 torre unificada`,
                    `From ${checkedTools.length} silos into 1 unified tower`
                  )}
                </h3>

                <div className="mt-5 grid grid-cols-2 gap-3 tabular-nums">
                  <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                    <span className="block text-[11px] text-white/60">
                      {tr('Sistemas consolidados', 'Silos consolidated')}
                    </span>
                    <strong className="block text-[1.75rem] font-extrabold text-[#D4FF3F] leading-tight mt-1">
                      {checkedTools.length} → 1
                    </strong>
                  </div>
                  <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                    <span className="block text-[11px] text-white/60">
                      {tr('Escala operativa', 'Team footprint')}
                    </span>
                    <strong className="block text-[1.45rem] font-extrabold text-white leading-tight mt-1.5">
                      {seatMultipliers[seatTier]} {tr('pers.', 'seats')}
                    </strong>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-[13px] text-white/85">
                  {[
                    tr(
                      'Mismo expediente desde cotización RFQ hasta factura timbrada',
                      'Single shipment record from initial quote through billing'
                    ),
                    tr(
                      'Zero recaptura manual entre ventas, tráfico y finanzas SAT',
                      'Zero duplicate data entry across sales, dispatch & tax teams'
                    ),
                    tr(
                      'Suite CBM 3D + Compresor VUCEM 300 DPI + AWS S3 incluidos',
                      'Native 3D CBM + VUCEM 300 DPI Compressor + S3 vaults included'
                    ),
                  ].map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check size={15} className="text-[#D4FF3F] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-3">
                <button type="button" className="btn-x btn-x--accent" onClick={() => onNavigate('book-call')}>
                  {tr('Auditar en Sesión (/book-call)', 'Audit Stack Live (/book-call)')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ===== Mesa Interactiva de Comparativa 1-a-1 ===== */}
      <section className="sec" id="versus-workbench">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Evaluación Directa 1-a-1', '1-on-1 SaaS Head-to-Head')}</span>
              <h2>
                {tr('Compara WiseShips frente a', 'Compare WiseShips against')}{' '}
                <span className="serif">{tr('tu CRM actual', 'your current tool')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Mostramos de manera transparente dónde destaca cada CRM horizontal y qué piezas operativas quedan descubiertas en un Freight Forwarder.',
                'An objective look at where generalist sales CRMs perform well and where international freight workflows break without a specialized core.'
              )}
            </p>
          </div>

          <div
            className="reveal flex flex-wrap items-center gap-2 mb-6"
            role="tablist"
            aria-label={tr('Seleccionar competidor', 'Select competitor')}
          >
            {(Object.keys(competitorProfiles) as CompetitorKey[]).map((key) => {
              const prof = competitorProfiles[key];
              const active = selectedCompetitor === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCompetitor(key)}
                  className={`h-11 rounded-2xl border px-5 text-[13px] font-bold transition cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                      : 'border-[#E2E2DA] bg-[#FAF9F6] text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  WiseShips vs. {prof.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="reach">
            <aside className="reach__side reveal">
              <span className="eyebrow">{activeProfile.category}</span>
              <h2>
                WiseShips vs. <span className="serif">{activeProfile.shortLabel}</span>
              </h2>
              <p>{activeProfile.verdict}</p>

              <div className="space-y-4 mb-6">
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                  <strong className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#D4FF3F] mb-1.5">
                    <Check size={14} aria-hidden="true" />
                    {tr(`Para qué sí recomendamos ${activeProfile.shortLabel}`, `Where ${activeProfile.shortLabel} excels`)}
                  </strong>
                  <p className="m-0 text-[13.5px] leading-relaxed text-white/80">{activeProfile.idealFor}</p>
                </div>

                <div className="rounded-2xl border border-[#D4FF3F]/30 bg-[#D4FF3F]/[0.08] p-4">
                  <strong className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#D4FF3F] mb-1.5">
                    <X size={14} aria-hidden="true" />
                    {tr('Punto de quiebre en Forwarders', 'Where it falls short in Freight')}
                  </strong>
                  <p className="m-0 text-[13.5px] leading-relaxed text-white">{activeProfile.forwarderGap}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-dashed border-white/20">
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('book-call')}
                >
                  {tr('Ver Demo Comparativa', 'Book Comparative Walkthrough')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className="px-2 py-2 text-[13px] font-bold text-white/85 hover:text-[#D4FF3F] underline bg-transparent border-0 cursor-pointer"
                >
                  {tr('Probar panel directo →', 'Launch workspace →')}
                </button>
              </div>
            </aside>

            <div className="form-card p-0 overflow-hidden reveal d-1">
              <div className="grid grid-cols-12 items-center gap-2 px-5 sm:px-6 py-4 bg-[#FAF9F6] border-b border-[#E2E2DA] text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#5C5C56]">
                <span className="col-span-5 sm:col-span-6">{tr('Capacidad Operativa', 'Operational Capability')}</span>
                <span className="col-span-3 text-center">{activeProfile.shortLabel}</span>
                <span className="col-span-4 sm:col-span-3 text-right text-[#111111]">WiseShips CRM</span>
              </div>

              <div className="divide-y divide-[#ECECE7]">
                {activeProfile.rows.map((row) => (
                  <div
                    key={row.capability}
                    className="grid grid-cols-12 items-center gap-3 px-5 sm:px-6 py-3.5 text-[13px] hover:bg-[#FAF9F6]/70 transition"
                  >
                    <div className="col-span-5 sm:col-span-6 font-bold text-[#111111] leading-snug">
                      {row.capability}
                    </div>

                    <div className="col-span-3 text-center">
                      {row.competitorStatus === 'yes' ? (
                        <span className="inline-flex items-center justify-center gap-1 font-bold text-[#111111]">
                          <Check size={14} className="text-[#5B7A00] shrink-0" aria-hidden="true" />
                          <span className="hidden sm:inline text-[11.5px] font-semibold text-[#5C5C56]">
                            {row.competitorNote}
                          </span>
                        </span>
                      ) : row.competitorStatus === 'partial' ? (
                        <span className="inline-flex items-center justify-center gap-1 text-[11.5px] font-semibold text-[#8A6D1B]">
                          <Minus size={14} className="shrink-0" aria-hidden="true" />
                          <span className="hidden sm:inline">{row.competitorNote}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center gap-1 text-[11.5px] font-semibold text-[#B42318]">
                          <X size={14} className="shrink-0" aria-hidden="true" />
                          <span className="hidden sm:inline">{row.competitorNote}</span>
                        </span>
                      )}
                    </div>

                    <div className="col-span-4 sm:col-span-3 text-right">
                      <span className="inline-flex items-center justify-end gap-1.5 font-extrabold text-[#111111] text-[12px]">
                        <span
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#D4FF3F] text-[#111111] shrink-0"
                          aria-hidden="true"
                        >
                          <Check size={12} />
                        </span>
                        <span>{row.wiseshipsNote}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Matriz Empresarial Completa con Filtro por Dominio ===== */}
      <section className="sec sec--surface" id="full-matrix">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Matriz Empresarial de 5 Plataformas', '5-Platform Enterprise Capability Matrix')}</span>
              <h2>
                {tr('Cobertura técnica', 'Technical depth')}{' '}
                <span className="serif">{tr('módulo por módulo', 'domain by domain')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Filtra por área operativa para auditar exactamente qué cubre WiseShips frente a los CRMs genéricos más extendidos.',
                'Filter by operational domain to benchmark WiseShips capabilities against horizontal CRMs.'
              )}
            </p>
          </div>

          <div
            className="reveal flex flex-wrap items-center gap-2 mb-5"
            role="group"
            aria-label={tr('Filtrar matriz por área', 'Filter matrix by domain')}
          >
            {([
              { id: 'all', es: 'Todos los módulos (12)', en: 'All Capabilities (12)' },
              { id: 'commercial', es: 'Comercial y Tarifarios', en: 'Commercial & Rate Sheets' },
              { id: 'ops', es: 'Tráfico Multimodal BL/ISO', en: 'Multimodal Dispatch & ISO' },
              { id: 'customs', es: 'Aduanas S3, CBM y SAT', en: 'Customs S3, 3D CBM & Tax' },
              { id: 'eng', es: 'Rentabilidad e Ingeniería', en: 'P&L & In-House Engineering' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMatrixDomain(tab.id)}
                className={`h-9 rounded-xl border px-3.5 text-[12px] font-bold transition cursor-pointer ${
                  matrixDomain === tab.id
                    ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                    : 'border-[#E2E2DA] bg-[#FFFFFF] text-[#5C5C56] hover:text-[#111111]'
                }`}
              >
                {lang === 'en' ? tab.en : tab.es}
              </button>
            ))}
          </div>

          <div className="reveal rounded-[28px] border border-[#E2E2DA] bg-[#FFFFFF] p-5 sm:p-7 overflow-x-auto shadow-[0_18px_50px_-32px_rgba(17,17,17,0.12)]">
            <table className="w-full min-w-[740px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E2E2DA] text-[11px] font-extrabold uppercase tracking-wider text-[#5C5C56]">
                  <th className="py-3 pr-4">{tr('Módulo / Capacidad Forwarder', 'Freight Capability / Module')}</th>
                  <th className="py-3 px-4 bg-[#111111] text-[#D4FF3F] rounded-t-2xl text-center">WiseShips CRM</th>
                  <th className="py-3 px-3 text-center">Zoho CRM</th>
                  <th className="py-3 px-3 text-center">Kommo</th>
                  <th className="py-3 px-3 text-center">Pipedrive</th>
                  <th className="py-3 px-3 text-center">GoHighLevel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECECE7]">
                {filteredMatrixRows.map((row) => {
                  const renderCell = (status: 'yes' | 'partial' | 'no') => {
                    if (status === 'yes') {
                      return (
                        <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#E9F7CB] text-[#4C6B00]">
                          <Check size={14} aria-hidden="true" />
                        </span>
                      );
                    }
                    if (status === 'partial') {
                      return (
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-lg bg-[#FEF3C7] text-[#92400E] text-[11px] font-bold">
                          {tr('Con add-ons', 'Requires plugins')}
                        </span>
                      );
                    }
                    return (
                      <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#F2F2EC] text-[#8C8C84]">
                        <X size={13} aria-hidden="true" />
                      </span>
                    );
                  };

                  return (
                    <tr key={row.feature} className="hover:bg-[#FAF9F6]/60 transition">
                      <td className="py-3 pr-4 font-bold text-[#111111]">{row.feature}</td>
                      <td className="py-3 px-4 bg-[#111111] text-white text-center font-extrabold">
                        <span className="inline-flex items-center justify-center gap-1.5 text-[#D4FF3F]">
                          <Check size={14} aria-hidden="true" />
                          {row.wiseships}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">{renderCell(row.zoho)}</td>
                      <td className="py-3 px-3 text-center">{renderCell(row.kommo)}</td>
                      <td className="py-3 px-3 text-center">{renderCell(row.pipedrive)}</td>
                      <td className="py-3 px-3 text-center">{renderCell(row.highlevel)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ===== Arquitectura Empresarial: Migración, Coexistencia y Seguridad ===== */}
      <section className="sec" id="migration">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Arquitectura de Transición', 'Enterprise Rollout Architecture')}</span>
              <h2>
                {tr('Reemplaza o conecta tu sistema actual', 'Replace or connect your current CRM')}{' '}
                <span className="serif">{tr('sin frenar tráfico', 'zero downtime')}</span>
                <HeadNote text={tr('migración guiada', 'guided rollout')} />
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Tu equipo de operaciones no puede parar embarques para cambiar de plataforma: adoptas WiseShips por fases o recibiendo leads vía webhook.',
                'Freight desks cannot pause live shipments to swap software: onboard in phases or ingest paid leads straight from your existing marketing stack.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Anchor,
                step: tr('01 · REEMPLAZO COMPLETO', '01 · FULL CONSOLIDATION'),
                title: tr('Migración desde Zoho, Pipedrive o Excel', 'Migrate from Zoho, Pipedrive or Excel'),
                desc: tr(
                  'Importamos tus clientes, RFCs, tarifarios activos y saldos iniciales para apagar hojas duplicadas.',
                  'We import shippers, tax IDs, live lane rate sheets, and open files so duplicate sheets retire fast.'
                ),
                dark: false,
              },
              {
                icon: GitBranch,
                step: tr('02 · INTEGRACIÓN WEBHOOK', '02 · WEBHOOK COEXISTENCE'),
                title: tr('Conecta leads de HighLevel o Kommo', 'Ingest leads from HighLevel or Kommo'),
                desc: tr(
                  'Si tu agencia corre campañas en GoHighLevel o Kommo, el prospecto llega en segundos a WiseShips listo para cotizar fletes.',
                  'Keep running Meta/Google ad bots in GoHighLevel or Kommo while pushing qualified shippers straight into WiseShips quotes.'
                ),
                dark: true,
              },
              {
                icon: Lock,
                step: tr('03 · AISLAMIENTO AWS S3', '03 · TENANT-ISOLATED SECURITY'),
                title: tr('Tus tarifarios y clientes blindados', 'Carrier rates & shippers stay private'),
                desc: tr(
                  'Cifrado TLS 1.3 / AES-256 en reposo, permisos granulares por rol y bóveda independiente por empresa.',
                  'AES-256 S3 encryption at rest, role-scoped permissions, and strict multi-tenant vault isolation.'
                ),
                dark: false,
              },
              {
                icon: Code2,
                step: tr('04 · INGENIERÍA IN-HOUSE', '04 · IN-HOUSE ENGINEERING'),
                title: tr('Evolución semanal y módulos propios', 'Weekly releases & custom workflows'),
                desc: tr(
                  'Equipo propio de desarrollo para conectar tu ERP o crear flujos específicos sin consultoras externas.',
                  'Direct access to our in-house engineering squad for ERP connectors or inspection checklists.'
                ),
                dark: false,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className={`reveal rounded-[26px] border p-6 flex flex-col justify-between ${
                    item.dark
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#E2E2DA] bg-[#FAF9F6] text-[#111111]'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl mb-4 ${
                        item.dark ? 'bg-[#D4FF3F] text-[#111111]' : 'bg-[#111111] text-[#D4FF3F]'
                      }`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span
                      className={`block text-[10.5px] font-extrabold tracking-[0.12em] mb-1.5 ${
                        item.dark ? 'text-[#D4FF3F]' : 'text-[#5B7A00]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3 className={`m-0 text-[1.08rem] font-extrabold mb-2 ${item.dark ? 'text-white' : 'text-[#111111]'}`}>
                      {item.title}
                    </h3>
                    <p className={`m-0 text-[13px] leading-relaxed ${item.dark ? 'text-white/75' : 'text-[#5C5C56]'}`}>
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== FAQs Comparativas ===== */}
      <section className="sec sec--surface" id="faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="reveal">
              <span className="eyebrow">{tr('Preguntas de Decisión', 'Buyer FAQs')}</span>
              <h2>
                {tr('Antes de', 'Before switching')} <span className="serif">{tr('migrar tu CRM', 'your freight CRM')}</span>
              </h2>
              <p>
                {tr(
                  'Respuestas claras sobre convivencia, costos de personalización y alcance operativo real.',
                  'Clear answers on coexistence, customization timelines, and native forwarding features.'
                )}
              </p>

              <div className="help-card">
                <div className="help-card__top">
                  <span className="help-card__avatars" aria-hidden="true">
                    <span className="person__av av-a">WS</span>
                  </span>
                  <span className="help-card__status">Lun–Vie · 9:00 AM–3:00 PM CDMX</span>
                </div>
                <h3>{tr('¿Evaluamos tu stack actual juntos?', 'Audit your stack together?')}</h3>
                <p>
                  {tr(
                    `Agenda una sesión técnica de ~45 min o escríbenos por WhatsApp al ${WHATSAPP_SUPPORT_DISPLAY}.`,
                    `Book a 45-min technical review or message our WhatsApp support desk at ${WHATSAPP_SUPPORT_DISPLAY}.`
                  )}
                </p>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('book-call')}
                >
                  {tr('Agendar Diagnóstico (/book-call)', 'Book a Demo (/book-call)')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="faq faq--cards reveal d-1">
              {compareFaqs.map((item, idx) => (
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
      </section>

      <Cta2Banner
        pt0
        word="WISESHIPS"
        kicker={tr('¿Sigues parchando Zoho, Kommo o Excel?', 'Still patching generic CRMs & spreadsheets?')}
        heading={tr(
          'Opera tu Forwarder en una plataforma hecha para logística',
          'Run your Freight Forwarder on purpose-built software'
        )}
        description={tr(
          'Agenda una sesión de ~45 minutos (Lun–Vie 9:00 AM – 3:00 PM CDMX) o genera tu cuenta para probar cotizador, seguimiento BL, CBM 3D, compresor VUCEM y FacturAPI 4.0.',
          'Book a 45-min walkthrough (Mon–Fri 9:00 AM – 3:00 PM Mexico City) or launch your account to test quoting, live BL tracking, 3D CBM, VUCEM PDFs, and SAT Carta Porte.'
        )}
        primaryLabel={tr('Agendar Diagnóstico (/book-call)', 'Book Live Session (/book-call)')}
        onPrimaryClick={() => onNavigate('book-call')}
        secondaryMode="booking"
        secondaryLabel={tr('Probar Plataforma', 'Launch Workspace')}
        onSecondaryClick={() => onNavigate('signup')}
        perks={[
          tr('Comparativa sobre tu flujo real', 'Evaluated on your real trade lanes'),
          tr('Migración sin detener tráfico', 'Zero-downtime phased migration'),
          tr('Módulos propios a la medida', 'In-house custom module engineering'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Ingeniería WiseShips', 'WiseShips Engineering'),
          status: tr('Lun–Vie 9:00 AM–3:00 PM CDMX', 'Mon–Fri 9 AM–3 PM CDMX'),
          msg1: tr(
            'Usamos Zoho/Kommo para leads pero tráfico controla todo en Excel.',
            'We track leads in Zoho/Kommo, but ops still run containers in Excel.'
          ),
          msgMe: tr(
            '¿Podemos consolidar tarifarios, ISO 6346, S3 y Carta Porte?',
            'Can we consolidate rates, ISO 6346 containers, S3 & Carta Porte?'
          ),
          msg2: tr(
            'Sí. En ~45 min mapeamos tus archivos y te dejamos operando sin parches.',
            'Yes. In 45 min we map your spreadsheets and launch your unified freight tower.'
          ),
        }}
        badgeText={tr('COMPARATIVA SAAS • COMPARATIVA SAAS • ', 'ENTERPRISE BENCHMARK • COMPARE • ')}
      />

      <BigMarqueeBanner
        items={[
          tr('WiseShips CRM Forwarder', 'WiseShips Forwarder CRM'),
          tr('Cero parches en CRMs genéricos', 'Built Beyond Generic Sales CRMs'),
          tr('Agenda tu sesión operativa', 'Book Your Live Walkthrough'),
        ]}
        onClick={scrollToWorkbench}
      />
    </>
  );
}
