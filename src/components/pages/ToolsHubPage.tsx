import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  FileText,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { type RouteId } from '../../data/assets';
import { BigMarqueeBanner, Cta2Banner, PageBanner } from './SharedPageSections';

interface ToolsHubPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
}

export function ToolsHubPage({ onNavigate, onOpenBooking }: ToolsHubPageProps) {
  const { tr } = useLanguage();

  const toolsCards: Array<{
    route: RouteId;
    pathLabel: string;
    tag: string;
    title: string;
    desc: string;
    cta: string;
    icon: typeof BookOpen;
    dark?: boolean;
  }> = [
    {
      route: 'tools-glossary',
      pathLabel: '/tools/glossary',
      tag: tr('REFERENCIA OPERATIVA', 'OPERATIONAL REFERENCE'),
      title: tr('Glosario Logístico y Aduanal', 'Freight & Customs Glossary'),
      desc: tr(
        'Consulta siglas clave de comercio exterior, Incoterms 2020, Master/House BL, Carta Porte 3.1, VUCEM e inspecciones con ejemplos reales de tráfico.',
        'Look up key international trade terms, Incoterms 2020, Master/House BL, Carta Porte 3.1, VUCEM, and container inspections with real desk examples.'
      ),
      cta: tr('Abrir Glosario', 'Open Glossary'),
      icon: BookOpen,
    },
    {
      route: 'tools-cbm-calculator',
      pathLabel: '/tools/cbm-calculator',
      tag: tr('CUBICACIÓN EN VIVO', 'LIVE LOAD PLANNER'),
      title: tr('Calculadora CBM y Contenedores', 'CBM & Container Calculator'),
      desc: tr(
        'Calcula volumen en metros cúbicos, peso volumétrico aéreo, W/M LCL y ocupación real en contenedores 20’ Dry, 40’ Dry y 40’ High Cube.',
        'Calculate cubic meters, air chargeable volumetric weight, LCL W/M freight tons, and live 3D occupancy across 20’ Dry, 40’ Dry, and 40’ High Cube containers.'
      ),
      cta: tr('Abrir Calculadora CBM', 'Open CBM Calculator'),
      icon: Box,
      dark: true,
    },
    {
      route: 'tools-pdf-compressor',
      pathLabel: '/tools/pdf-compressor',
      tag: tr('300 DPI · EN VIVO', '300 DPI · IN-BROWSER'),
      title: tr('Compresor PDF VUCEM (300 DPI)', 'VUCEM PDF Compressor (300 DPI)'),
      desc: tr(
        'Comprime pedimentos, BLs y actas fotográficas directo en tu navegador a 300 DPI en escala de grises o color y descarga tu PDF listo.',
        'Compress pedimentos, BLs, and inspection files directly in your browser at 300 DPI grayscale or color and download your ready-to-upload PDF.'
      ),
      cta: tr('Abrir Compresor PDF', 'Open PDF Compressor'),
      icon: FileText,
    },
  ];

  return (
    <>
      <PageBanner
        word="TOOLS"
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Tools Logísticas', 'Freight Tools') },
        ]}
        titleLead={tr('Tools para', 'Freight Tools for')}
        titleScribble={tr('Forwarders', 'Forwarders')}
        lead={tr(
          'Herramientas especializadas diseñadas para agencias de carga, mesas de tráfico e inspectores en campo. Operación diaria sin Excel ni fricción.',
          'Purpose-built utilities designed for freight forwarders, traffic desks, and field inspectors. Daily logistics execution without spreadsheets.'
        )}
        primaryButton={{
          label: tr('Explorar Tools', 'Explore Tools'),
          anchorId: 'tools-directory',
        }}
        secondaryButton={{
          label: tr('Activar CRM Completo', 'Activate Full CRM'),
          route: 'signup',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--doc reveal d-2 rounded-3xl border border-[#111111] bg-[#111111] p-6 text-white shadow-[0_24px_60px_-28px_rgba(17,17,17,0.45)]">
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#D4FF3F]">
                <Wrench size={15} aria-hidden="true" />
                {tr('WISESHIPS · SUITE DE TOOLS', 'WISESHIPS · TOOL SUITE')}
              </span>
              <span className="rounded-full bg-[#D4FF3F] px-2.5 py-0.5 text-[11px] font-extrabold text-[#111111]">
                {tr('3 módulos', '3 modules')}
              </span>
            </div>
            <div className="grid gap-2.5">
              {toolsCards.map((t) => (
                <button
                  key={t.route}
                  type="button"
                  onClick={() => onNavigate(t.route)}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left hover:border-[#D4FF3F] transition cursor-pointer"
                >
                  <div>
                    <strong className="block text-xs font-bold text-white">{t.title}</strong>
                    <span className="block text-[10.5px] text-white/60">{t.pathLabel}</span>
                  </div>
                  <ArrowUpRight size={15} className="text-[#D4FF3F]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        }
      />

      <section className="sec sec--surface" id="tools-directory">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Herramientas Dedicadas WiseShips', 'Dedicated WiseShips Utilities')}</span>
              <h2>
                {tr('Utilerías diseñadas para el', 'Utilities built for')}{' '}
                <span className="serif grad-text">{tr('día a día logístico', 'daily freight operations')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Accede directamente a cada herramienta o centraliza todo tu flujo de cotizaciones, embarques e inspecciones dentro de WiseShips CRM.',
                'Launch any utility directly or unify your entire quoting, shipment execution, and inspection workflow inside WiseShips CRM.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {toolsCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.route}
                  className={`min-w-0 rounded-3xl border p-7 flex flex-col justify-between transition hover:-translate-y-1 ${
                    card.dark
                      ? 'border-[#111111] bg-[#111111] text-white shadow-[0_24px_54px_-28px_rgba(17,17,17,0.45)]'
                      : 'border-[#E5E5E0] bg-white text-[#111111] shadow-[0_12px_36px_-22px_rgba(17,17,17,0.14)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                          card.dark ? 'bg-[#D4FF3F] text-[#111111]' : 'bg-[#111111] text-[#D4FF3F]'
                        }`}
                      >
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[10.5px] font-extrabold tracking-wider ${
                          card.dark
                            ? 'bg-white/10 text-[#D4FF3F]'
                            : 'border border-[#E5E5E0] bg-[#FAF9F6] text-[#5C5C56]'
                        }`}
                      >
                        {card.tag}
                      </span>
                    </div>

                    <h3 className={`m-0 text-xl font-bold ${card.dark ? 'text-white' : 'text-[#111111]'}`}>
                      {card.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        card.dark ? 'text-white/75' : 'text-[#5C5C56]'
                      }`}
                    >
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-current/10 flex flex-wrap items-center justify-between gap-2.5">
                    <span
                      className={`text-[11px] font-mono ${
                        card.dark ? 'text-white/55' : 'text-[#7A7A73]'
                      }`}
                    >
                      wiseships.com{card.pathLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(card.route)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition cursor-pointer border-0 ${
                        card.dark
                          ? 'bg-[#D4FF3F] text-[#111111] hover:brightness-95'
                          : 'bg-[#111111] text-[#D4FF3F] hover:brightness-110'
                      }`}
                    >
                      <Sparkles size={12} aria-hidden="true" />
                      {card.cta}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Cta2Banner
        word="WISESHIPS"
        kicker={tr(
          'Más que utilerías sueltas: un CRM completo para Forwarders',
          'More than standalone utilities: a complete CRM for Freight Forwarders'
        )}
        heading={tr(
          'Conecta cubicación, expedientes S3 y Carta Porte en tu plataforma',
          'Connect volume planning, S3 vaults, and CFDI 4.0 inside one platform'
        )}
        description={tr(
          'Activa tu cuenta hoy para operar cotizaciones, contenedores ISO 6346 y CFDI 4.0 con desarrolladores propios cada semana.',
          'Activate your account today to manage quotes, ISO 6346 containers, and CFDI 4.0 billing with dedicated in-house engineers.'
        )}
        primaryLabel={tr('Activar Plataforma Hoy', 'Activate Platform Today')}
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel={tr('Agendar Llamada', 'Book a Call')}
        onSecondaryClick={() =>
          onOpenBooking(
            tr(
              'Reunión operativa: Suite de Tools y CRM WiseShips',
              'Operations call: WiseShips Tools Suite & CRM'
            )
          )
        }
        perks={[
          tr('Desarrolladores propios', 'In-house engineering team'),
          tr('Actualizaciones semanales', 'Weekly releases'),
          tr('Módulos a la medida', 'Custom workflow modules'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Ingeniería WiseShips · Tools y CRM', 'WiseShips Engineering · Tools & CRM'),
          status: tr('Lun–Vie · 9:00 AM – 3:00 PM CDMX', 'Mon–Fri · 9:00 AM – 3:00 PM CDMX'),
          msg1: tr(
            '¿Necesitas alguna herramienta adicional o flujo personalizado para tu mesa de tráfico?',
            'Do you need an extra utility or custom workflow for your traffic desk?'
          ),
          msgMe: tr(
            'Sí, queremos calcular márgenes y automatizar documentos de inspección.',
            'Yes, we want to track shipment margins and automate inspection dossiers.'
          ),
          msg2: tr(
            'Lo revisamos en 45 minutos y nuestros desarrolladores lo integran directo en tu CRM.',
            'Let us review it in 45 minutes and our engineers will build it directly into your CRM.'
          ),
        }}
        badgeText={tr('WISESHIPS • TOOLS & CRM • ', 'WISESHIPS • TOOLS & CRM • ')}
      />

      <BigMarqueeBanner
        onClick={() =>
          onOpenBooking(tr('Agendar llamada operativa de 45 minutos', 'Schedule a 45-minute operations call'))
        }
      />
    </>
  );
}
