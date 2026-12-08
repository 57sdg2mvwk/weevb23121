import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  FileText,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { type RouteId } from '../../data/assets';
import { BigMarqueeBanner, Cta2Banner, PageBanner } from './SharedPageSections';

interface ToolsHubPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
}

const TOOLS_CARDS: Array<{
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
    tag: 'REFERENCIA OPERATIVA',
    title: 'Glosario Logístico y Aduanal',
    desc: 'Consulta siglas clave de comercio exterior, Incoterms 2020, Master/House BL, Carta Porte 3.1, VUCEM e inspecciones con ejemplos reales de tráfico.',
    cta: 'Abrir Glosario',
    icon: BookOpen,
  },
  {
    route: 'tools-cbm-calculator',
    pathLabel: '/tools/cbm-calculator',
    tag: 'CUBICACIÓN EN VIVO',
    title: 'Calculadora CBM y Contenedores',
    desc: 'Calcula volumen en metros cúbicos, peso volumétrico aéreo, W/M LCL y ocupación real en contenedores 20’ Dry, 40’ Dry y 40’ High Cube.',
    cta: 'Abrir Calculadora CBM',
    icon: Box,
    dark: true,
  },
  {
    route: 'tools-pdf-compressor',
    pathLabel: '/tools/pdf-compressor',
    tag: '300 DPI · EN VIVO',
    title: 'Compresor PDF VUCEM (300 DPI)',
    desc: 'Comprime pedimentos, BLs y actas fotográficas directo en tu navegador a 300 DPI en escala de grises o color y descarga tu PDF listo.',
    cta: 'Abrir Compresor PDF',
    icon: FileText,
  },
];

export function ToolsHubPage({ onNavigate, onOpenBooking }: ToolsHubPageProps) {
  return (
    <>
      <PageBanner
        word="TOOLS"
        crumbs={[{ label: 'Inicio', route: 'home-1' }, { label: 'Tools Logísticas' }]}
        titleLead="Tools para"
        titleScribble="Forwarders"
        lead="Herramientas especializadas diseñadas para agencias de carga, mesas de tráfico e inspectores en campo. Operación diaria sin Excel ni fricción."
        primaryButton={{
          label: 'Explorar Tools',
          anchorId: 'tools-directory',
        }}
        secondaryButton={{
          label: 'Activar CRM Completo',
          route: 'signup',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--doc reveal d-2 rounded-3xl border border-[#111111] bg-[#111111] p-6 text-white shadow-[0_24px_60px_-28px_rgba(17,17,17,0.45)]">
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#D4FF3F]">
                <Wrench size={15} aria-hidden="true" />
                WISESHIPS · SUITE DE TOOLS
              </span>
              <span className="rounded-full bg-[#D4FF3F] px-2.5 py-0.5 text-[11px] font-extrabold text-[#111111]">
                3 módulos
              </span>
            </div>
            <div className="grid gap-2.5">
              {TOOLS_CARDS.map((t) => (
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
              <span className="eyebrow">Herramientas Dedicadas WiseShips</span>
              <h2>
                Utilerías diseñadas para el <span className="serif grad-text">día a día logístico</span>
              </h2>
            </div>
            <p className="reveal d-1">
              Accede directamente a cada herramienta o centraliza todo tu flujo de cotizaciones, embarques e inspecciones
              dentro de WiseShips CRM.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {TOOLS_CARDS.map((card) => {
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
        kicker="Más que utilerías sueltas: un CRM completo para Forwarders"
        heading="Conecta cubicación, expedientes S3 y Carta Porte en tu plataforma"
        description="Activa tu cuenta hoy para operar cotizaciones, contenedores ISO 6346 y CFDI 4.0 con desarrolladores propios cada semana."
        primaryLabel="Activar Plataforma Hoy"
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel="Agendar Llamada"
        onSecondaryClick={() => onOpenBooking('Reunión operativa: Suite de Tools y CRM WiseShips')}
        perks={['Desarrolladores propios', 'Actualizaciones semanales', 'Módulos a la medida']}
        chat={{
          avatar: 'DC',
          name: 'David · Especialista Logístico',
          status: 'En línea · responde en 2 h',
          msg1: '¿Necesitas alguna herramienta adicional o flujo personalizado para tu mesa de tráfico?',
          msgMe: 'Sí, queremos calcular márgenes y automatizar documentos de inspección.',
          msg2: 'Lo revisamos en 45 minutos y nuestros desarrolladores lo integran directo en tu CRM.',
        }}
        badgeText="WISESHIPS • TOOLS & CRM • "
      />

      <BigMarqueeBanner onClick={() => onOpenBooking('Agendar llamada operativa de 45 minutos')} />
    </>
  );
}
