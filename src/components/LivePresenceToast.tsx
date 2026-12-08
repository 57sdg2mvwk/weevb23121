import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import type { RouteId } from '../data/assets';

interface LivePresenceToastProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
}

interface PresenceEvent {
  initials: string;
  avClass: 'av-a' | 'av-b' | 'av-c' | 'av-d';
  company: string;
  city: string;
  action: string;
  timeAgo: string;
  ctaLabel: string;
  ctaType: 'signup' | 'booking';
  bookingTopic?: string;
}

const PRESENCE_EVENTS: PresenceEvent[] = [
  {
    initials: 'NC',
    avClass: 'av-a',
    company: 'Navis Cargo',
    city: 'Manzanillo',
    action: 'convirtió 4 cotizaciones FCL a embarques activos en el CRM',
    timeAgo: 'Hace 2 min',
    ctaLabel: 'Activar mi cuenta',
    ctaType: 'signup',
  },
  {
    initials: 'AF',
    avClass: 'av-b',
    company: 'Altamar Forwarders',
    city: 'Veracruz',
    action: 'activó tracking en vivo para 18 contenedores sin usar Excel',
    timeAgo: 'Hace 4 min',
    ctaLabel: 'Probar plataforma',
    ctaType: 'signup',
  },
  {
    initials: 'PI',
    avClass: 'av-c',
    company: 'Praxis Inspecciones',
    city: 'Lázaro Cárdenas',
    action: 'agendó llamada de 30 min para módulo de actas fotográficas',
    timeAgo: 'Hace 6 min',
    ctaLabel: 'Agendar llamada',
    ctaType: 'booking',
    bookingTopic: 'Diagnóstico operativo para módulo de inspecciones y CRM',
  },
  {
    initials: 'VF',
    avClass: 'av-d',
    company: 'Vektor Freight',
    city: 'Monterrey · Laredo',
    action: 'timbró 12 Cartas Porte CFDI 4.0 directo desde el expediente',
    timeAgo: 'Hace 9 min',
    ctaLabel: 'Solicitar demo',
    ctaType: 'booking',
    bookingTopic: 'Demo en vivo: CFDI 4.0, Carta Porte y bóveda S3',
  },
  {
    initials: 'MP',
    avClass: 'av-a',
    company: 'Meridian Port',
    city: 'CDMX',
    action: 'migró 6 hojas de cálculo de tarifas al cotizador multimodal',
    timeAgo: 'Hace 11 min',
    ctaLabel: 'Dejar Excel hoy',
    ctaType: 'signup',
  },
];

export function LivePresenceToast({ onNavigate, onOpenBooking }: LivePresenceToastProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (dismissed) return;
    const showTimer = window.setTimeout(() => setVisible(true), 2400);
    return () => window.clearTimeout(showTimer);
  }, [dismissed]);

  useEffect(() => {
    if (dismissed || !visible || paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cycleTimer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % PRESENCE_EVENTS.length);
    }, 7500);

    return () => window.clearInterval(cycleTimer);
  }, [dismissed, visible, paused]);

  if (dismissed || !visible) return null;

  const event = PRESENCE_EVENTS[index];

  const handleAction = () => {
    if (event.ctaType === 'booking') {
      onOpenBooking(event.bookingTopic || 'Reunión operativa de 30 minutos');
    } else {
      onNavigate('signup');
    }
  };

  return (
    <aside
      aria-label="Actividad reciente de empresas forwarders en WiseShips"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[850] w-[calc(100vw-5.5rem)] max-w-[360px] rounded-2xl border border-[#E5E5E0] bg-white p-3.5 shadow-[0_18px_46px_-18px_rgba(17,17,17,0.28)] transition-all duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="relative shrink-0">
          <span
            className={`person__av ${event.avClass} !w-10 !h-10 !text-xs font-extrabold`}
            aria-hidden="true"
          >
            {event.initials}
          </span>
          <span
            className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-[#12A150]"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 flex-1 pr-5">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-bold text-[#111111]">
            <span>{event.company}</span>
            <span className="text-[#8E8E87]">·</span>
            <span className="text-[#6B6B65] font-semibold">{event.city}</span>
          </div>

          <p className="m-0 mt-0.5 text-[12px] leading-snug text-[#464642]">
            {event.action}.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F0F0EC]">
            <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#6B6B65]">
              <CheckCircle2 size={12} className="text-[#12A150]" aria-hidden="true" />
              {event.timeAgo}
            </span>

            <button
              type="button"
              onClick={handleAction}
              className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-2.5 py-1 text-[11px] font-bold text-[#D4FF3F] hover:brightness-110 transition cursor-pointer border-0"
            >
              <Sparkles size={10} aria-hidden="true" />
              {event.ctaLabel}
              <ArrowRight size={11} aria-hidden="true" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Cerrar notificación de actividad"
          className="absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full border-0 bg-transparent text-[#8E8E87] hover:bg-[#F3F3EF] hover:text-[#111111] transition cursor-pointer"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
