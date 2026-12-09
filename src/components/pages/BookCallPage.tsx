import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CalendarPlus,
  CheckCheck,
  CheckCircle2,
  Clock,
  Globe,
  Headphones,
  Mail,
  MessageCircle,
  ShieldCheck,
  User,
  UserPlus,
  Wallet,
} from 'lucide-react';
import {
  IMAGES,
  ROUTE_TO_PATH,
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import { BigMarqueeBanner } from './SharedPageSections';

interface BookCallPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
}

interface TimeSlotOption {
  start24: string;
  label: string;
  endLabel: string;
  minutes: number;
  disabled?: boolean;
}

const CDMX_SLOTS: TimeSlotOption[] = [
  { start24: '09:00', label: '09:00 AM', endLabel: '09:45 AM', minutes: 9 * 60 },
  { start24: '09:45', label: '09:45 AM', endLabel: '10:30 AM', minutes: 9 * 60 + 45 },
  { start24: '10:30', label: '10:30 AM', endLabel: '11:15 AM', minutes: 10 * 60 + 30 },
  { start24: '11:30', label: '11:30 AM', endLabel: '12:15 PM', minutes: 11 * 60 + 30 },
  { start24: '12:30', label: '12:30 PM', endLabel: '01:15 PM', minutes: 12 * 60 + 30 },
  { start24: '13:30', label: '01:30 PM', endLabel: '02:15 PM', minutes: 13 * 60 + 30 },
  { start24: '14:15', label: '02:15 PM', endLabel: '03:00 PM', minutes: 14 * 60 + 15 },
  { start24: '15:00', label: '03:00 PM', endLabel: '03:45 PM', minutes: 15 * 60 },
];

const BOOK_FAQS = [
  {
    num: '01',
    q: '¿Cómo funciona la reunión operativa de ~45 minutos?',
    a: 'Revisamos en vivo tus flujos actuales en Excel (embarques, contenedores, inspecciones o facturación), probamos la torre de control con tus rutas y definimos tu acceso.',
  },
  {
    num: '02',
    q: '¿Qué días y horarios tienen disponibles?',
    a: 'Atendemos de lunes a viernes de 9:00 AM a 3:00 PM (Hora del Centro de México / CDMX), en bloques aproximados de 45 minutos por videollamada.',
  },
  {
    num: '03',
    q: '¿Pueden desarrollar módulos específicos para nuestra empresa?',
    a: 'Sí. Al contar con desarrolladores propios en casa y liberar actualizaciones cada semana, adaptamos y construimos módulos a la medida de tu flujo.',
  },
  {
    num: '04',
    q: '¿Puedo reagendar si surge una urgencia portuaria o de despacho?',
    a: 'Por supuesto. Cada invitación de calendario incluye enlace directo para mover el horario dentro de nuestra ventana de lunes a viernes sin fricción.',
  },
];

interface BusinessDay {
  iso: string;
  weekdayShort: string;
  dayNum: number;
  monthShort: string;
  fullLabel: string;
  disabled: boolean;
}

function getCdmxNow() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }

  const year = Number(map.year || 2026);
  const month = Number(map.month || 1);
  const day = Number(map.day || 1);
  const rawHour = Number(map.hour || 0);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(map.minute || 0);

  const todayIso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const currentMinutes = hour * 60 + minute;
  const timeDisplay = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} hrs`;

  return { year, month, day, todayIso, currentMinutes, timeDisplay };
}

function buildCdmxBusinessDays(cdmxNow: ReturnType<typeof getCdmxNow>): BusinessDay[] {
  const todayUtc = new Date(Date.UTC(cdmxNow.year, cdmxNow.month - 1, cdmxNow.day, 12, 0, 0));
  const dayOfWeek = todayUtc.getUTCDay(); // 0=Dom..6=Sáb
  // Lunes de la semana actual CDMX; si ya es Sáb/Dom arrancamos el lunes siguiente
  const monday = new Date(todayUtc);
  if (dayOfWeek === 0) {
    monday.setUTCDate(todayUtc.getUTCDate() + 1);
  } else if (dayOfWeek === 6) {
    monday.setUTCDate(todayUtc.getUTCDate() + 2);
  } else {
    monday.setUTCDate(todayUtc.getUTCDate() - (dayOfWeek - 1));
  }

  const fmtWeekday = new Intl.DateTimeFormat('es-MX', { weekday: 'short', timeZone: 'UTC' });
  const fmtMonth = new Intl.DateTimeFormat('es-MX', { month: 'short', timeZone: 'UTC' });
  const fmtFull = new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });

  const lastSlotCutoff = CDMX_SLOTS[CDMX_SLOTS.length - 1].minutes - 30;
  const list: BusinessDay[] = [];

  for (let week = 0; week < 2; week++) {
    for (let dow = 0; dow < 5; dow++) {
      const date = new Date(monday);
      date.setUTCDate(monday.getUTCDate() + week * 7 + dow);
      const iso = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(
        date.getUTCDate()
      ).padStart(2, '0')}`;

      const isBeforeToday = iso < cdmxNow.todayIso;
      const isTodayWithoutSlots = iso === cdmxNow.todayIso && cdmxNow.currentMinutes >= lastSlotCutoff;

      const rawWk = fmtWeekday.format(date).replace('.', '');
      const weekdayShort = rawWk.charAt(0).toUpperCase() + rawWk.slice(1);
      const rawMo = fmtMonth.format(date).replace('.', '');
      const monthShort = rawMo.charAt(0).toUpperCase() + rawMo.slice(1);

      list.push({
        iso,
        weekdayShort,
        dayNum: date.getUTCDate(),
        monthShort,
        fullLabel: fmtFull.format(date),
        disabled: isBeforeToday || isTodayWithoutSlots,
      });
    }
  }

  return list;
}

function downloadMeetingIcs({
  dateIso,
  start24,
  company,
  name,
}: {
  dateIso: string;
  start24: string;
  company: string;
  name: string;
}) {
  const [y, m, d] = dateIso.split('-').map(Number);
  const [hh, mm] = start24.split(':').map(Number);
  // CDMX es UTC-6 permanente
  const startUtc = new Date(Date.UTC(y, m - 1, d, hh + 6, mm, 0));
  const endUtc = new Date(startUtc.getTime() + 45 * 60 * 1000);

  const fmtUtc = (dt: Date) =>
    `${dt.getUTCFullYear()}${String(dt.getUTCMonth() + 1).padStart(2, '0')}${String(dt.getUTCDate()).padStart(
      2,
      '0'
    )}T${String(dt.getUTCHours()).padStart(2, '0')}${String(dt.getUTCMinutes()).padStart(2, '0')}00Z`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WiseShips//Agenda Operativa//ES',
    'BEGIN:VEVENT',
    `UID:wiseships-${dateIso}-${start24.replace(':', '')}@wiseships.com`,
    `DTSTAMP:${fmtUtc(new Date())}`,
    `DTSTART:${fmtUtc(startUtc)}`,
    `DTEND:${fmtUtc(endUtc)}`,
    `SUMMARY:Sesión Operativa WiseShips · ${company || name}`,
    'DESCRIPTION:Revisión en vivo de flujos en Excel, Torre de Control CRM, tracking ISO 6346 y módulos a la medida (~45 min, Hora CDMX).',
    'LOCATION:Videollamada WiseShips',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `WiseShips-Reunion-${dateIso}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function BookCallPage({ onNavigate }: BookCallPageProps) {
  const cdmxNow = useMemo(() => getCdmxNow(), []);
  const businessDays = useMemo(() => buildCdmxBusinessDays(cdmxNow), [cdmxNow]);

  const initialDay = useMemo(
    () => businessDays.find((d) => !d.disabled)?.iso || businessDays[0]?.iso || '',
    [businessDays]
  );

  const getAvailableSlotsForDay = (dateIso: string) => {
    return CDMX_SLOTS.map((slot) => {
      const isPastToday = dateIso === cdmxNow.todayIso && slot.minutes <= cdmxNow.currentMinutes + 30;
      return { ...slot, disabled: isPastToday };
    });
  };

  const initialSlot = useMemo(() => {
    const slots = getAvailableSlotsForDay(initialDay);
    return slots.find((s) => !s.disabled)?.label || CDMX_SLOTS[0].label;
  }, [initialDay]);

  const [step, setStep] = useState<'schedule' | 'details'>('schedule');
  const [selectedDate, setSelectedDate] = useState(initialDay);
  const [selectedTime, setSelectedTime] = useState(initialSlot);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('Freight Forwarder');
  const [teamSize, setTeamSize] = useState('11–50');
  const [monthlyVolume, setMonthlyVolume] = useState('51–200 / mes');
  const [goals, setGoals] = useState<string[]>(['Ahorrar horas en tráfico']);
  const [challenge, setChallenge] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [booked, setBooked] = useState(false);

  const slotsForSelectedDay = useMemo(
    () => getAvailableSlotsForDay(selectedDate),
    [selectedDate, cdmxNow.todayIso, cdmxNow.currentMinutes]
  );

  const selectedDayObj = businessDays.find((d) => d.iso === selectedDate);
  const selectedSlotObj =
    slotsForSelectedDay.find((s) => s.label === selectedTime && !s.disabled) ||
    slotsForSelectedDay.find((s) => !s.disabled) ||
    slotsForSelectedDay[0];

  const handleSelectDay = (day: BusinessDay) => {
    if (day.disabled) return;
    setSelectedDate(day.iso);
    const daySlots = getAvailableSlotsForDay(day.iso);
    const currentStillAvailable = daySlots.some((s) => s.label === selectedTime && !s.disabled);
    if (!currentStillAvailable) {
      const nextOpen = daySlots.find((s) => !s.disabled);
      if (nextOpen) setSelectedTime(nextOpen.label);
    }
    setErrorMsg('');
  };

  const toggleGoal = (val: string) => {
    setGoals((prev) => (prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]));
  };

  const handleContinueToDetails = () => {
    if (!selectedDate || !selectedSlotObj || selectedSlotObj.disabled) {
      setErrorMsg('Selecciona un día hábil de lunes a viernes y un horario entre 9:00 AM y 3:00 PM CDMX.');
      return;
    }
    setErrorMsg('');
    setStep('details');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !company.trim()) {
      setErrorMsg('Ingresa tu nombre completo, correo corporativo y empresa.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Ingresa un correo corporativo válido (ej. trafico@tuforwarder.com).');
      return;
    }
    if (!selectedDate || !selectedSlotObj) {
      setErrorMsg('Selecciona un día hábil y horario disponible.');
      setStep('schedule');
      return;
    }
    setErrorMsg('');
    setBooked(true);
  };

  return (
    <>
      {/* ===== Encabezado Limpio de Agenda ===== */}
      <section className="pt-[96px] sm:pt-[108px] pb-7 border-b border-[#ECECE7] bg-[#FFFFFF]" id="top">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <nav className="flex items-center gap-2 text-[12.5px] font-medium text-[#6B6B65] mb-4" aria-label="Breadcrumb">
            <a
              href={ROUTE_TO_PATH['home-1']}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home-1');
              }}
              className="hover:text-[#111111] transition"
            >
              Inicio
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#111111] font-semibold">Agendar Reunión</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[700px]">
              <p className="m-0 mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#5B7A00]">
                Sesión Operativa en Vivo · Duración aprox. 45 minutos
              </p>
              <h1 className="m-0 mb-3 text-[2rem] sm:text-[2.75rem] font-extrabold tracking-[-0.03em] leading-[1.07] text-[#111111]">
                Agenda tu demo y diagnóstico operativo
              </h1>
              <p className="m-0 text-[15px] sm:text-[16px] leading-relaxed text-[#5C5C56]">
                Atención personalizada de <strong>lunes a viernes</strong>, entre{' '}
                <strong>9:00 AM y 3:00 PM (Hora CDMX)</strong>. Analizamos tus archivos en Excel, seguimiento de
                contenedores y módulos a la medida.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#ECECE7] lg:pl-7 tabular-nums shrink-0">
              <div>
                <strong className="block text-[15px] sm:text-[17px] font-extrabold text-[#111111]">~45 min</strong>
                <span className="text-[11px] sm:text-[11.5px] text-[#6B6B65]">Duración aprox.</span>
              </div>
              <div>
                <strong className="block text-[15px] sm:text-[17px] font-extrabold text-[#111111]">Lun – Vie</strong>
                <span className="text-[11px] sm:text-[11.5px] text-[#6B6B65]">9:00 AM – 3:00 PM</span>
              </div>
              <div>
                <strong className="block text-[15px] sm:text-[17px] font-extrabold text-[#5B7A00]">CDMX</strong>
                <span className="text-[11px] sm:text-[11.5px] text-[#6B6B65]">Hora Centro</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Mesa Principal de Agendamiento ===== */}
      <section className="py-10 sm:py-12 bg-[#FAF9F6]" id="booking">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Columna Izquierda: Agenda y Anfitrión */}
            <aside className="lg:col-span-5 rounded-[24px] bg-[#0B0E14] text-white p-6 sm:p-7 border border-slate-800/80 shadow-[0_24px_60px_-28px_rgba(11,14,20,0.45)]">
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={IMAGES.team1}
                    alt="David Chávez, Director de Implementación WiseShips"
                    width={52}
                    height={52}
                    referrerPolicy="no-referrer"
                    className="h-13 w-13 rounded-xl object-cover shrink-0 border border-white/15"
                  />
                  <div className="min-w-0">
                    <strong className="block text-[15px] font-bold text-white truncate">David Chávez</strong>
                    <span className="block text-[12px] text-slate-300 truncate">
                      Director de Producto &amp; Logística
                    </span>
                  </div>
                </div>
                <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-wider text-[#D4FF3F]">
                  Videollamada
                </span>
              </div>

              {/* Ficha Técnica de la Sesión */}
              <div className="grid grid-cols-2 gap-3 py-4 border-b border-white/10 text-left tabular-nums">
                <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Clock size={12} className="text-[#D4FF3F]" aria-hidden="true" />
                    Duración aprox.
                  </span>
                  <strong className="block text-[13.5px] font-bold text-white mt-0.5">45 minutos</strong>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Calendar size={12} className="text-[#D4FF3F]" aria-hidden="true" />
                    Días hábiles
                  </span>
                  <strong className="block text-[13.5px] font-bold text-white mt-0.5">Lunes a Viernes</strong>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Globe size={12} className="text-[#D4FF3F]" aria-hidden="true" />
                    Horario CDMX
                  </span>
                  <strong className="block text-[13.5px] font-bold text-white mt-0.5">9:00 AM – 3:00 PM</strong>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <ShieldCheck size={12} className="text-[#D4FF3F]" aria-hidden="true" />
                    Confidencialidad
                  </span>
                  <strong className="block text-[13.5px] font-bold text-white mt-0.5">NDA disponible</strong>
                </div>
              </div>

              {/* Agenda de 45 min */}
              <div className="py-5 border-b border-white/10">
                <h2 className="m-0 mb-3.5 text-[15px] font-bold text-white">
                  Agenda de la sesión (~45 min)
                </h2>
                <ol className="space-y-3">
                  {[
                    {
                      range: '0–10 min',
                      title: 'Auditoría de Excel y rutas',
                      desc: 'Detectamos cuellos de botella en cotizaciones, embarques e inspecciones.',
                    },
                    {
                      range: '10–30 min',
                      title: 'Recorrido en vivo del CRM',
                      desc: 'Operación multimodal, tracking ISO 6346, bóveda AWS S3 y CFDI 4.0.',
                    },
                    {
                      range: '30–45 min',
                      title: 'Módulos a medida y arranque',
                      desc: 'Plan de migración sin detener tráfico y alcance con nuestros ingenieros.',
                    },
                  ].map((item) => (
                    <li key={item.range} className="flex items-start gap-3">
                      <span className="shrink-0 w-[68px] text-[11px] font-bold text-[#D4FF3F] tabular-nums pt-0.5">
                        {item.range}
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[13px] font-bold text-white">{item.title}</strong>
                        <span className="block text-[12px] text-slate-300/90 leading-snug mt-0.5">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Qué te llevas + Testimonio */}
              <div className="pt-5 space-y-4">
                <ul className="space-y-1.5 text-[12.5px] text-slate-200">
                  {[
                    'Mapa de migración de Excel a WiseShips',
                    'Estimación real de horas y demoras ahorradas',
                    'Acceso de prueba configurado para tu equipo',
                  ].map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <figure className="m-0 pt-4 border-t border-white/10">
                  <blockquote className="m-0 text-[12.5px] italic text-slate-300 leading-relaxed">
                    “Detectamos 18 horas semanales perdidas desde la primera llamada. Dos semanas después ya timbrábamos
                    Carta Porte y cotizábamos dentro del CRM.”
                  </blockquote>
                  <figcaption className="mt-2.5 flex items-center gap-2.5 text-[11.5px] text-slate-300">
                    <span className="person__av av-a !w-7 !h-7 !text-[10px]" aria-hidden="true">
                      SJ
                    </span>
                    <span>
                      <strong className="text-white font-bold">Sara Jiménez</strong> · COO, Praxis Aduanas
                    </span>
                  </figcaption>
                </figure>

                <a
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 px-3.5 py-2.5 transition"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#0B141A]">
                      <MessageCircle size={14} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] text-slate-300 leading-tight">¿Dudas antes de agendar?</span>
                      <strong className="block text-[12.5px] font-bold text-[#D4FF3F] tabular-nums">
                        WhatsApp Soporte {WHATSAPP_SUPPORT_DISPLAY}
                      </strong>
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="text-slate-300 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </aside>

            {/* Columna Derecha: Selector Interactivo Lun-Vie 9am-3pm CDMX */}
            <div className="lg:col-span-7 rounded-[24px] border border-[#E2E2DC] bg-[#FFFFFF] p-5 sm:p-8 shadow-[0_18px_50px_-28px_rgba(17,17,17,0.12)]">
              {!booked ? (
                <>
                  {/* Indicador Segmented de 2 Pasos */}
                  <div
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F3F3EE] border border-[#E5E5E0] mb-6"
                    role="tablist"
                    aria-label="Pasos para agendar reunión"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={step === 'schedule'}
                      onClick={() => {
                        setErrorMsg('');
                        setStep('schedule');
                      }}
                      className={`h-10 rounded-lg text-[12.5px] sm:text-[13px] font-bold transition whitespace-nowrap cursor-pointer ${
                        step === 'schedule'
                          ? 'bg-[#FFFFFF] text-[#111111] shadow-[0_1px_3px_rgba(17,17,17,0.08)]'
                          : 'text-[#5C5C56] hover:text-[#111111]'
                      }`}
                    >
                      1. Día y Horario (CDMX)
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={step === 'details'}
                      onClick={handleContinueToDetails}
                      className={`h-10 rounded-lg text-[12.5px] sm:text-[13px] font-bold transition whitespace-nowrap cursor-pointer ${
                        step === 'details'
                          ? 'bg-[#FFFFFF] text-[#111111] shadow-[0_1px_3px_rgba(17,17,17,0.08)]'
                          : 'text-[#5C5C56] hover:text-[#111111]'
                      }`}
                    >
                      2. Datos de tu Empresa
                    </button>
                  </div>

                  {step === 'schedule' ? (
                    <div className="space-y-6">
                      {/* Barra de Zona Horaria CDMX */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ECECE7]">
                        <div>
                          <h2 className="m-0 text-[1.15rem] font-extrabold text-[#111111]">
                            Elige día hábil y horario disponible
                          </h2>
                          <p className="m-0 mt-0.5 text-[12.5px] text-[#5C5C56]">
                            Atención de lunes a viernes · 9:00 AM a 3:00 PM (~45 min)
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#111111] bg-[#F5F5F0] border border-[#E2E2DC] rounded-lg px-2.5 py-1.5 tabular-nums">
                          <Globe size={13} className="text-[#5B7A00]" aria-hidden="true" />
                          CDMX ahora: {cdmxNow.timeDisplay}
                        </span>
                      </div>

                      {/* Selector de 10 Días Hábiles (Lun–Vie) */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="text-[12.5px] font-bold text-[#111111]">
                            Días disponibles (Lunes a Viernes)
                          </span>
                          <span className="text-[11.5px] text-[#6B6B65]">Sáb y Dom sin atención</span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" role="group" aria-label="Días hábiles lunes a viernes">
                          {businessDays.map((d) => {
                            const active = selectedDate === d.iso && !d.disabled;
                            return (
                              <button
                                key={d.iso}
                                type="button"
                                disabled={d.disabled}
                                aria-pressed={active}
                                onClick={() => handleSelectDay(d)}
                                className={`flex flex-col items-center justify-center rounded-xl border py-2.5 px-2 transition tabular-nums min-h-[68px] ${
                                  d.disabled
                                    ? 'border-[#ECECE7] bg-[#F8F8F5] text-[#B0B0A8] cursor-not-allowed'
                                    : active
                                      ? 'border-[#111111] bg-[#111111] text-white shadow-[0_8px_18px_-10px_rgba(17,17,17,0.5)] cursor-pointer'
                                      : 'border-[#E2E2DC] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]/45 cursor-pointer'
                                }`}
                              >
                                <span
                                  className={`text-[10.5px] font-bold uppercase tracking-wider ${
                                    active ? 'text-[#D4FF3F]' : d.disabled ? 'text-[#B0B0A8]' : 'text-[#6B6B65]'
                                  }`}
                                >
                                  {d.weekdayShort}
                                </span>
                                <strong className="text-[17px] font-extrabold leading-tight my-0.5">
                                  {d.dayNum}
                                </strong>
                                <span
                                  className={`text-[10.5px] font-medium ${
                                    active ? 'text-slate-300' : d.disabled ? 'text-[#B0B0A8]' : 'text-[#6B6B65]'
                                  }`}
                                >
                                  {d.monthShort}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Selector de Horarios 9am - 3pm CDMX */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span className="text-[12.5px] font-bold text-[#111111]">
                            Horarios en Hora CDMX (sesión de ~45 min)
                          </span>
                          <span className="text-[11.5px] text-[#6B6B65]">Ventana 9:00 AM – 3:00 PM</span>
                        </div>

                        <div
                          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                          role="group"
                          aria-label="Horarios disponibles entre 9:00 AM y 3:00 PM hora CDMX"
                        >
                          {slotsForSelectedDay.map((slot) => {
                            const active = selectedSlotObj.label === slot.label && !slot.disabled;
                            return (
                              <button
                                key={slot.label}
                                type="button"
                                disabled={slot.disabled}
                                aria-pressed={active}
                                onClick={() => {
                                  setSelectedTime(slot.label);
                                  setErrorMsg('');
                                }}
                                className={`rounded-xl border px-3 py-2.5 text-left transition tabular-nums ${
                                  slot.disabled
                                    ? 'border-[#ECECE7] bg-[#F8F8F5] text-[#B0B0A8] cursor-not-allowed'
                                    : active
                                      ? 'border-[#111111] bg-[#111111] text-white cursor-pointer'
                                      : 'border-[#E2E2DC] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]/45 cursor-pointer'
                                }`}
                              >
                                <strong
                                  className={`block text-[13px] font-extrabold ${
                                    active ? 'text-[#D4FF3F]' : slot.disabled ? 'text-[#B0B0A8]' : 'text-[#111111]'
                                  }`}
                                >
                                  {slot.label}
                                </strong>
                                <span
                                  className={`block text-[10.5px] mt-0.5 ${
                                    active ? 'text-slate-300' : slot.disabled ? 'text-[#B0B0A8]' : 'text-[#6B6B65]'
                                  }`}
                                >
                                  {slot.disabled ? 'Horario cerrado' : `Hasta ${slot.endLabel}`}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Resumen y Siguiente */}
                      <div className="pt-4 border-t border-[#ECECE7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="text-left">
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6B6B65]">
                            Horario seleccionado
                          </span>
                          <strong className="block text-[14px] font-extrabold text-[#111111] capitalize mt-0.5 tabular-nums">
                            {selectedDayObj?.fullLabel} · {selectedSlotObj.label} – {selectedSlotObj.endLabel} (CDMX)
                          </strong>
                        </div>

                        <button
                          type="button"
                          onClick={handleContinueToDetails}
                          className="h-12 rounded-xl bg-[#111111] hover:bg-[#1F1F1F] text-white font-bold text-[13.5px] pl-5 pr-2.5 inline-flex items-center justify-center gap-3 transition whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Continuar con tus datos</span>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4FF3F] text-[#111111]">
                            <ArrowRight size={16} aria-hidden="true" />
                          </span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                      {/* Banner compacto del horario elegido */}
                      <div className="rounded-xl border border-[#DFDFD8] bg-[#F6F6F2] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Calendar size={16} className="text-[#5B7A00] shrink-0" aria-hidden="true" />
                          <div className="min-w-0 text-[12.5px]">
                            <strong className="block font-extrabold text-[#111111] capitalize truncate tabular-nums">
                              {selectedDayObj?.fullLabel} · {selectedSlotObj.label} – {selectedSlotObj.endLabel} CDMX
                            </strong>
                            <span className="block text-[#5C5C56]">Sesión operativa · Duración aprox. 45 minutos</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setErrorMsg('');
                            setStep('schedule');
                          }}
                          className="text-[12px] font-bold text-[#111111] underline bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
                        >
                          Cambiar horario
                        </button>
                      </div>

                      {/* Campos de Contacto en Grid Alineado */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="wizName" className="block text-[12.5px] font-bold text-[#111111] mb-1.5">
                            Nombre completo *
                          </label>
                          <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] transition">
                            <User size={15} className="text-[#787870] shrink-0" aria-hidden="true" />
                            <input
                              type="text"
                              id="wizName"
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                if (errorMsg) setErrorMsg('');
                              }}
                              placeholder="Alejandro Morales"
                              autoComplete="name"
                              required
                              className="w-full h-full bg-transparent border-0 text-[13.5px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="wizEmail" className="block text-[12.5px] font-bold text-[#111111] mb-1.5">
                            Correo corporativo *
                          </label>
                          <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] transition">
                            <Mail size={15} className="text-[#787870] shrink-0" aria-hidden="true" />
                            <input
                              type="email"
                              id="wizEmail"
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                if (errorMsg) setErrorMsg('');
                              }}
                              placeholder="alejandro@forwarder.com"
                              autoComplete="email"
                              required
                              className="w-full h-full bg-transparent border-0 text-[13.5px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="wizCompany" className="block text-[12.5px] font-bold text-[#111111] mb-1.5">
                            Empresa *
                          </label>
                          <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] transition">
                            <Building2 size={15} className="text-[#787870] shrink-0" aria-hidden="true" />
                            <input
                              type="text"
                              id="wizCompany"
                              value={company}
                              onChange={(e) => {
                                setCompany(e.target.value);
                                if (errorMsg) setErrorMsg('');
                              }}
                              placeholder="Navis Cargo S.A."
                              autoComplete="organization"
                              required
                              className="w-full h-full bg-transparent border-0 text-[13.5px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="wizIndustry" className="block text-[12.5px] font-bold text-[#111111] mb-1.5">
                            Giro operativo
                          </label>
                          <select
                            id="wizIndustry"
                            value={industry}
                            onChange={(e) => setIndustry(e.target.value)}
                            className="w-full h-11 px-3 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] text-[13.5px] font-semibold text-[#111111] focus:bg-[#FFFFFF] focus:border-[#111111] focus:outline-none cursor-pointer"
                          >
                            <option value="Freight Forwarder">Freight Forwarder / Agente de Carga</option>
                            <option value="Empresa de Inspecciones">Empresa de Inspecciones y Previos</option>
                            <option value="Agente Aduanal">Agencia Aduanal</option>
                            <option value="Operador 3PL">Operador 3PL / Almacén Fiscal</option>
                            <option value="Importador / Exportador">Importador / Exportador</option>
                            <option value="Autotransporte">Autotransporte Nacional e Internacional</option>
                          </select>
                        </div>
                      </div>

                      {/* Equipo y Volumen */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <span className="block text-[12.5px] font-bold text-[#111111] mb-1.5">
                            Tamaño del equipo
                          </span>
                          <div className="grid grid-cols-4 gap-1.5">
                            {['1–10', '11–50', '51–200', '200+'].map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setTeamSize(sz)}
                                className={`h-9 rounded-lg border text-[12px] font-bold transition cursor-pointer tabular-nums ${
                                  teamSize === sz
                                    ? 'border-[#111111] bg-[#111111] text-white'
                                    : 'border-[#E2E2DC] bg-white text-[#5C5C56] hover:text-[#111111]'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="block text-[12.5px] font-bold text-[#111111] mb-1.5">
                            Embarques mensuales
                          </span>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                            {['1–50 / mes', '51–200 / mes', '201–500 / mes', '500+ / mes'].map((vol) => (
                              <button
                                key={vol}
                                type="button"
                                onClick={() => setMonthlyVolume(vol)}
                                className={`h-9 rounded-lg border text-[11px] font-bold transition cursor-pointer tabular-nums px-1 truncate ${
                                  monthlyVolume === vol
                                    ? 'border-[#111111] bg-[#111111] text-white'
                                    : 'border-[#E2E2DC] bg-white text-[#5C5C56] hover:text-[#111111]'
                                }`}
                              >
                                {vol.replace(' / mes', '')}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Objetivos */}
                      <div>
                        <span className="block text-[12.5px] font-bold text-[#111111] mb-1.5">
                          ¿Qué módulos deseas revisar en la sesión?
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {[
                            { value: 'Ahorrar horas en tráfico', label: 'Ahorrar horas en tráfico / Excel', icon: Clock },
                            { value: 'Control de márgenes', label: 'Márgenes, CFDI 4.0 y Carta Porte', icon: Wallet },
                            { value: 'Tracking en vivo 24/7', label: 'Tracking en vivo para clientes', icon: Headphones },
                            { value: 'Módulos a medida', label: 'Módulos e inspecciones a medida', icon: UserPlus },
                          ].map((g) => {
                            const Icon = g.icon;
                            const active = goals.includes(g.value);
                            return (
                              <button
                                key={g.value}
                                type="button"
                                onClick={() => toggleGoal(g.value)}
                                aria-pressed={active}
                                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-[12.5px] font-semibold transition cursor-pointer ${
                                  active
                                    ? 'border-[#111111] bg-[#F5F9E4] text-[#111111]'
                                    : 'border-[#E2E2DC] bg-white text-[#5C5C56] hover:border-[#111111]/40'
                                }`}
                              >
                                <Icon size={15} className={active ? 'text-[#5B7A00]' : 'text-[#8C8C84]'} aria-hidden="true" />
                                <span className="truncate">{g.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Notas operativas */}
                      <div>
                        <label htmlFor="wizChallenge" className="block text-[12.5px] font-bold text-[#111111] mb-1.5">
                          Proceso manual o módulo que quieres ver (opcional)
                        </label>
                        <textarea
                          id="wizChallenge"
                          rows={2}
                          value={challenge}
                          onChange={(e) => setChallenge(e.target.value)}
                          placeholder="Ej. Seguimiento de contenedores en Manzanillo, actas de inspección o timbrado Carta Porte."
                          className="w-full rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] px-3.5 py-2.5 text-[13.5px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:bg-[#FFFFFF] focus:border-[#111111] focus:outline-none"
                        />
                      </div>

                      {errorMsg && (
                        <div
                          aria-live="polite"
                          className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-semibold text-rose-900 flex items-center gap-2"
                        >
                          <AlertCircle size={16} className="text-rose-600 shrink-0" aria-hidden="true" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setErrorMsg('');
                            setStep('schedule');
                          }}
                          className="h-11 rounded-xl border border-[#DFDFD8] bg-white hover:bg-[#F5F5F0] px-4 text-[13px] font-bold text-[#111111] inline-flex items-center gap-2 transition cursor-pointer"
                        >
                          <ArrowLeft size={15} aria-hidden="true" />
                          Atrás
                        </button>

                        <button
                          type="submit"
                          className="h-12 rounded-xl bg-[#111111] hover:bg-[#1F1F1F] text-white font-bold text-[13.5px] pl-5 pr-2.5 inline-flex items-center gap-3 transition cursor-pointer"
                        >
                          <span>Confirmar Reunión (~45 min)</span>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4FF3F] text-[#111111]">
                            <CheckCheck size={16} aria-hidden="true" />
                          </span>
                        </button>
                      </div>
                    </form>
                  )}
                </>
              ) : (
                <div className="py-6 sm:py-8 text-left space-y-5" aria-live="polite">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4FF3F] text-[#111111]">
                    <CheckCheck size={24} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="m-0 mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B7A00]">
                      Cita Confirmada · Hora CDMX
                    </p>
                    <h2 className="m-0 text-[1.6rem] sm:text-[1.9rem] font-extrabold tracking-tight text-[#111111]">
                      ¡Tu sesión operativa quedó agendada!
                    </h2>
                    <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-[#5C5C56]">
                      Preparamos el acceso de videollamada para <strong>{company}</strong> y enviamos los detalles a{' '}
                      <strong>{email}</strong>.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E2E2DC] bg-[#F8F8F5] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] tabular-nums">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6B6B65]">
                        Fecha y horario CDMX
                      </span>
                      <strong className="block font-extrabold text-[#111111] capitalize mt-0.5">
                        {selectedDayObj?.fullLabel} · {selectedSlotObj.label} – {selectedSlotObj.endLabel}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6B6B65]">
                        Duración y formato
                      </span>
                      <strong className="block font-extrabold text-[#111111] mt-0.5">
                        ~45 minutos · Videollamada con David Chávez
                      </strong>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        downloadMeetingIcs({
                          dateIso: selectedDate,
                          start24: selectedSlotObj.start24,
                          company,
                          name,
                        })
                      }
                      className="h-11 rounded-xl bg-[#111111] hover:bg-[#1F1F1F] text-white px-4 text-[13px] font-bold inline-flex items-center gap-2 transition cursor-pointer"
                    >
                      <CalendarPlus size={16} className="text-[#D4FF3F]" aria-hidden="true" />
                      Agregar a Calendario (.ics)
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setBooked(false);
                        setStep('schedule');
                      }}
                      className="h-11 rounded-xl border border-[#DFDFD8] bg-white hover:bg-[#F5F5F0] px-4 text-[13px] font-bold text-[#111111] transition cursor-pointer"
                    >
                      Elegir otro horario
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('home-1')}
                      className="h-11 px-3 text-[13px] font-bold text-[#5C5C56] hover:text-[#111111] bg-transparent border-0 cursor-pointer"
                    >
                      Volver al Inicio →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Results Section ===== */}
      <section className="sec sec--surface" id="results">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">Después de la sesión</span>
              <h2>
                Una reunión de 45 min, <span className="serif">resultados medibles</span>
              </h2>
            </div>
            <p className="reveal d-1">
              La mayoría de los Freight Forwarders y Empresas de Inspecciones pasa de la reunión inicial a dejar atrás
              Excel en menos de dos semanas.
            </p>
          </div>

          <div className="callwins">
            <figure className="callwin reveal">
              <span className="callwin__num">
                <s>3 días</s>
                <span className="ic" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
                <b>45 min</b>
              </span>
              <span className="callwin__what">Alta de importadores y tarifas</span>
              <blockquote>
                “La reunión nos dio la ruta exacta que necesitábamos. Cargar tarifas y configurar cuentas ahora toma
                minutos.”
              </blockquote>
              <figcaption>
                <span className="person__av av-b" aria-hidden="true">
                  TW
                </span>
                <span>
                  <b>Tomás Vega</b>Director, Navis Cargo
                </span>
              </figcaption>
            </figure>

            <figure className="callwin callwin--dark reveal d-1">
              <span className="callwin__num">
                <s>0%</s>
                <span className="ic" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
                <b>40%</b>
              </span>
              <span className="callwin__what">Seguimiento automatizado a clientes</span>
              <blockquote>
                “Dos semanas después del recorrido ya teníamos enlaces geoespaciales y alertas automáticas en cada carga.”
              </blockquote>
              <figcaption>
                <span className="person__av av-a" aria-hidden="true">
                  RM
                </span>
                <span>
                  <b>Raquel Mora</b>VP Operaciones, Nordic 3PL
                </span>
              </figcaption>
            </figure>

            <figure className="callwin reveal d-2">
              <span className="callwin__num">
                <s>6h</s>
                <span className="ic" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
                <b>20 min</b>
              </span>
              <span className="callwin__what">Timbrado CFDI y conciliación</span>
              <blockquote>
                “Llegamos buscando resolver retrasos de Carta Porte y salimos con un módulo hecho a nuestra medida.”
              </blockquote>
              <figcaption>
                <span className="person__av av-c" aria-hidden="true">
                  NP
                </span>
                <span>
                  <b>Nadia Paredes</b>Líder Financiera, Vektor Cargo
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ===== Call FAQ Section ===== */}
      <section className="sec" id="faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="reveal">
              <span className="eyebrow">Antes de agendar</span>
              <h2>
                Sobre la <span className="serif">reunión</span>
              </h2>
              <p>
                Sesiones de lunes a viernes, de 9:00 AM a 3:00 PM (Hora CDMX), con duración aproximada de 45 minutos.
              </p>

              <div className="help-card">
                <div className="help-card__top">
                  <span className="help-card__avatars" aria-hidden="true">
                    <span className="person__av av-a">DC</span>
                    <span className="person__av av-b">SM</span>
                    <span className="person__av av-c">SL</span>
                  </span>
                  <span className="help-card__status">Lun–Vie · 9am–3pm CDMX</span>
                </div>
                <h3>¿Prefieres escribirnos?</h3>
                <p>Envíanos un mensaje y te responderemos en menos de un día hábil.</p>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('contact')}
                >
                  Contáctanos
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="faq faq--cards reveal d-1">
              {BOOK_FAQS.map((item, idx) => (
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

      <BigMarqueeBanner
        items={['Sesión operativa ~45 min', 'Lunes a Viernes · 9am–3pm CDMX', 'Módulos a tu medida']}
        onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
      />
    </>
  );
}
