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
import { useLanguage, type Lang } from '../../context/LanguageContext';
import {
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import { BigMarqueeBanner, Cta2Banner, HeadNote, PageBanner } from './SharedPageSections';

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

function buildCdmxBusinessDays(cdmxNow: ReturnType<typeof getCdmxNow>, lang: Lang): BusinessDay[] {
  const locale = lang === 'en' ? 'en-US' : 'es-MX';
  const todayUtc = new Date(Date.UTC(cdmxNow.year, cdmxNow.month - 1, cdmxNow.day, 12, 0, 0));
  const dayOfWeek = todayUtc.getUTCDay();
  const monday = new Date(todayUtc);
  if (dayOfWeek === 0) {
    monday.setUTCDate(todayUtc.getUTCDate() + 1);
  } else if (dayOfWeek === 6) {
    monday.setUTCDate(todayUtc.getUTCDate() + 2);
  } else {
    monday.setUTCDate(todayUtc.getUTCDate() - (dayOfWeek - 1));
  }

  const fmtWeekday = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
  const fmtMonth = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
  const fmtFull = new Intl.DateTimeFormat(locale, {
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
  lang,
}: {
  dateIso: string;
  start24: string;
  company: string;
  name: string;
  lang: Lang;
}) {
  const [y, m, d] = dateIso.split('-').map(Number);
  const [hh, mm] = start24.split(':').map(Number);
  const startUtc = new Date(Date.UTC(y, m - 1, d, hh + 6, mm, 0));
  const endUtc = new Date(startUtc.getTime() + 45 * 60 * 1000);

  const fmtUtc = (dt: Date) =>
    `${dt.getUTCFullYear()}${String(dt.getUTCMonth() + 1).padStart(2, '0')}${String(dt.getUTCDate()).padStart(
      2,
      '0'
    )}T${String(dt.getUTCHours()).padStart(2, '0')}${String(dt.getUTCMinutes()).padStart(2, '0')}00Z`;

  const isEn = lang === 'en';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WiseShips//Operational Booking//EN',
    'BEGIN:VEVENT',
    `UID:wiseships-${dateIso}-${start24.replace(':', '')}@wiseships.com`,
    `DTSTAMP:${fmtUtc(new Date())}`,
    `DTSTART:${fmtUtc(startUtc)}`,
    `DTEND:${fmtUtc(endUtc)}`,
    `SUMMARY:${isEn ? 'WiseShips Operational Session' : 'Sesión Operativa WiseShips'} · ${company || name}`,
    `DESCRIPTION:${
      isEn
        ? 'Live review of Excel spreadsheets, Control Tower CRM, ISO 6346 tracking, and custom modules (~45 min, CDMX time).'
        : 'Revisión en vivo de flujos en Excel, Torre de Control CRM, tracking ISO 6346 y módulos a la medida (~45 min, Hora CDMX).'
    }`,
    `LOCATION:${isEn ? 'WiseShips Video Call' : 'Videollamada WiseShips'}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `WiseShips-${isEn ? 'Session' : 'Reunion'}-${dateIso}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function BookCallPage({ onNavigate }: BookCallPageProps) {
  const { lang, tr } = useLanguage();
  const cdmxNow = useMemo(() => getCdmxNow(), []);
  const businessDays = useMemo(() => buildCdmxBusinessDays(cdmxNow, lang), [cdmxNow, lang]);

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

  const bookFaqs = useMemo(
    () => [
      {
        num: '01',
        q: tr(
          '¿Cómo funciona la reunión operativa de ~45 minutos?',
          'How does the ~45-minute operational diagnostic work?'
        ),
        a: tr(
          'Revisamos en vivo tus flujos actuales en Excel (embarques, contenedores, inspecciones o facturación), probamos la torre de control con tus rutas y definimos tu acceso.',
          'We review your current Excel workflows live (shipments, containers, inspections, or billing), walk through the control tower using your routes, and define your onboarding.'
        ),
      },
      {
        num: '02',
        q: tr('¿Qué días y horarios tienen disponibles?', 'What days and hours are available?'),
        a: tr(
          'Atendemos de lunes a viernes de 9:00 AM a 3:00 PM (Hora del Centro de México / CDMX), en bloques aproximados de 45 minutos por videollamada.',
          'We run live sessions Monday through Friday, 9:00 AM to 3:00 PM (Mexico City Time / CDMX), in 45-minute video blocks.'
        ),
      },
      {
        num: '03',
        q: tr(
          '¿Pueden desarrollar módulos específicos para nuestra empresa?',
          'Can you build custom modules tailored to our company?'
        ),
        a: tr(
          'Sí. Al contar con desarrolladores propios en casa y evolución continua del producto, adaptamos y construimos módulos a la medida de tu flujo.',
          'Yes. With our in-house engineering team and continuous weekly releases, we tailor and build modules directly for your operational workflow.'
        ),
      },
      {
        num: '04',
        q: tr(
          '¿Puedo reagendar si surge una urgencia portuaria o de despacho?',
          'Can I reschedule if an urgent port release or dispatch comes up?'
        ),
        a: tr(
          'Por supuesto. Cada invitación de calendario incluye referencia para mover el horario dentro de nuestra ventana de lunes a viernes sin fricción.',
          'Of course. Every calendar invite makes it easy to move your slot within our Monday–Friday window at no friction.'
        ),
      },
    ],
    [tr]
  );

  const slotsForSelectedDay = useMemo(
    () => getAvailableSlotsForDay(selectedDate),
    [selectedDate, cdmxNow.todayIso, cdmxNow.currentMinutes]
  );

  const selectedDayObj = businessDays.find((d) => d.iso === selectedDate) ?? businessDays[0];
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
      setErrorMsg(
        tr(
          'Selecciona un día hábil de lunes a viernes y un horario entre 9:00 AM y 3:00 PM CDMX.',
          'Select a Monday–Friday business day and a slot between 9:00 AM and 3:00 PM CDMX.'
        )
      );
      return;
    }
    setErrorMsg('');
    setStep('details');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !company.trim()) {
      setErrorMsg(
        tr(
          'Ingresa tu nombre completo, correo corporativo y empresa.',
          'Enter your full name, corporate email, and company name.'
        )
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        tr(
          'Ingresa un correo corporativo válido (ej. trafico@tuforwarder.com).',
          'Enter a valid corporate email (e.g. ops@yourforwarder.com).'
        )
      );
      return;
    }
    if (!selectedDate || !selectedSlotObj) {
      setErrorMsg(
        tr('Selecciona un día hábil y horario disponible.', 'Select an available business day and slot.')
      );
      setStep('schedule');
      return;
    }
    setErrorMsg('');
    setBooked(true);
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageBanner
        word={tr('AGENDA', 'BOOKING')}
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: tr('Agendar Reunión', 'Book a Call') },
        ]}
        titleLead={tr('Agenda tu diagnóstico', 'Book your operational')}
        titleScribble={tr('operativo', 'session')}
        lead={tr(
          'Sesión 1-a-1 de ~45 minutos por videollamada con el equipo de ingeniería WiseShips. Analizamos tus hojas de Excel, rutas FCL/LCL, inspecciones y timbrado CFDI 4.0 de lunes a viernes, de 9:00 AM a 3:00 PM (Hora CDMX).',
          '1-on-1 ~45-minute live video session with WiseShips engineering. We review your Excel workflows, FCL/LCL lanes, inspections, and CFDI 4.0 billing Monday–Friday, 9:00 AM–3:00 PM (CDMX Time).'
        )}
        primaryButton={{
          label: tr('Elegir Día y Horario', 'Pick Day & Time'),
          anchorId: 'booking',
          icon: <Calendar size={18} aria-hidden="true" />,
        }}
        secondaryButton={{
          label: tr('Probar Plataforma', 'Launch Platform'),
          route: 'signup',
          icon: <ArrowRight size={18} aria-hidden="true" />,
        }}
        trustHighlight={tr('Lun – Vie · 9:00 AM – 3:00 PM CDMX', 'Mon – Fri · 9:00 AM – 3:00 PM CDMX')}
        trustText={tr('Videollamada ~45 min · Ingeniería WiseShips', '~45 min Video Call · WiseShips Engineering')}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--cal reveal is-visible d-2" aria-hidden="true">
            <div className="clock">
              <span className="clock__h" />
              <span className="clock__m" />
            </div>

            <div className="dcal">
              <div className="dcal__rings">
                <i />
                <i />
                <i />
              </div>

              <div className="dcal__head">
                <b>{tr('Sesión Operativa WiseShips', 'WiseShips Operational Session')}</b>
                <span>{tr('Hora Centro de México (CDMX) · ~45 min', 'Mexico City Time (CDMX) · ~45 min')}</span>
              </div>

              <div className="dcal__day tabular-nums">
                <b>{String(selectedDayObj?.dayNum ?? 12).padStart(2, '0')}</b>
                <span>
                  {selectedDayObj?.weekdayShort} · {selectedDayObj?.monthShort}
                  <small>{tr('Lunes a Viernes · 9:00 AM – 3:00 PM', 'Monday to Friday · 9:00 AM – 3:00 PM')}</small>
                </span>
              </div>

              <ul className="dcal__slots tabular-nums">
                {slotsForSelectedDay.slice(0, 6).map((slot) => {
                  const isPicked = selectedSlotObj.label === slot.label && !slot.disabled;
                  return (
                    <li
                      key={slot.label}
                      className={slot.disabled ? 'is-taken' : isPicked ? 'is-pick' : undefined}
                    >
                      {slot.label.replace(':00 ', '').replace(':45 ', ':45').replace(':30 ', ':30')}
                    </li>
                  );
                })}
              </ul>

              <div className="dcal__who">
                <span className="person__av av-a">WS</span>
                <span>{tr('Ingeniería & Producto · Migración sin Excel', 'Engineering & Product · Excel-Free Migration')}</span>
              </div>
            </div>

            <span className="dcal__ok tabular-nums">
              <CheckCircle2 size={16} />
              {selectedSlotObj.label} CDMX {tr('disponible', 'available')}
            </span>
          </div>
        }
      />

      <section className="sec" id="booking">
        <div className="wrap">
          <div className="reach">
            <aside className="reach__side reveal">
              <span className="eyebrow">{tr('Sesión Operativa · ~45 min', 'Operational Session · ~45 min')}</span>
              <h2>
                {tr('Recorrido en vivo', 'Live walkthrough')} <span className="serif">{tr('sin Excel', 'without Excel')}</span>
              </h2>
              <p>
                {tr(
                  'Revisión técnica directa con nuestro equipo en español o inglés: evaluamos tus tarifas, seguimiento de contenedores ISO 6346, bóveda AWS S3 y Carta Porte 3.1.',
                  'Direct technical walkthrough with our team in English or Spanish: we review your rate sheets, ISO 6346 container tracking, AWS S3 vault, and Carta Porte 3.1.'
                )}
              </p>

              <div className="grid grid-cols-2 gap-2.5 mb-6 tabular-nums">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
                  <span className="flex items-center gap-1.5 text-[11px] text-white/60">
                    <Clock size={12} className="text-[#D4FF3F]" aria-hidden="true" />
                    {tr('Duración', 'Duration')}
                  </span>
                  <strong className="block text-[14px] font-bold text-white mt-0.5">
                    {tr('~45 minutos', '~45 minutes')}
                  </strong>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
                  <span className="flex items-center gap-1.5 text-[11px] text-white/60">
                    <Calendar size={12} className="text-[#D4FF3F]" aria-hidden="true" />
                    {tr('Ventana CDMX', 'CDMX Window')}
                  </span>
                  <strong className="block text-[14px] font-bold text-white mt-0.5">
                    {tr('Lun–Vie 9am–3pm', 'Mon–Fri 9am–3pm')}
                  </strong>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
                  <span className="flex items-center gap-1.5 text-[11px] text-white/60">
                    <Globe size={12} className="text-[#D4FF3F]" aria-hidden="true" />
                    {tr('Formato', 'Format')}
                  </span>
                  <strong className="block text-[14px] font-bold text-white mt-0.5">
                    {tr('Videollamada 1-a-1', '1-on-1 Video Call')}
                  </strong>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
                  <span className="flex items-center gap-1.5 text-[11px] text-white/60">
                    <ShieldCheck size={12} className="text-[#D4FF3F]" aria-hidden="true" />
                    {tr('Confidencialidad', 'Confidentiality')}
                  </span>
                  <strong className="block text-[14px] font-bold text-white mt-0.5">
                    {tr('NDA disponible', 'Mutual NDA Ready')}
                  </strong>
                </div>
              </div>

              <div className="mb-6 pb-6 border-b border-dashed border-white/20">
                <h3 className="m-0 mb-3 text-[15px] font-bold text-white">
                  {tr('Agenda de los 45 minutos', '45-Minute Agenda')}
                </h3>
                <ol className="space-y-3">
                  {[
                    {
                      range: '0–10 min',
                      title: tr('Mapeo de archivos y tráfico', 'Spreadsheet & dispatch mapping'),
                      desc: tr(
                        'Detectamos dónde se duplican capturas entre cotización, BL y facturación.',
                        'We pinpoint where double entry happens across quoting, BL tracking, and invoicing.'
                      ),
                    },
                    {
                      range: '10–30 min',
                      title: tr('Demo en vivo con tus rutas', 'Live demo with your lanes'),
                      desc: tr(
                        'Cotizador FCL/LCL/LTL/FTL, tracking público ISO 6346, S3 y CFDI 4.0.',
                        'FCL/LCL/LTL/FTL quoting, public ISO 6346 links, S3 vault, and CFDI 4.0.'
                      ),
                    },
                    {
                      range: '30–45 min',
                      title: tr('Módulos a medida y arranque', 'Custom modules & rollout plan'),
                      desc: tr(
                        'Plan ordenado de migración con soporte directo de nuestros desarrolladores.',
                        'Structured rollout roadmap backed directly by our in-house engineers.'
                      ),
                    },
                  ].map((item) => (
                    <li key={item.range} className="flex items-start gap-3">
                      <span className="shrink-0 w-[64px] text-[11px] font-bold text-[#D4FF3F] tabular-nums pt-0.5">
                        {item.range}
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[13.5px] font-bold text-white">{item.title}</strong>
                        <span className="block text-[12px] text-white/65 leading-snug mt-0.5">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <ul className="reach__ways">
                <li>
                  <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                    <span className="reach__ico">
                      <MessageCircle size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{tr('Soporte WhatsApp directo', 'Direct WhatsApp Support')}</small>
                      <b>{WHATSAPP_SUPPORT_DISPLAY}</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="w-full text-left cursor-pointer border-0"
                    onClick={() => onNavigate('contact')}
                  >
                    <span className="reach__ico">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{tr('¿Prefieres enviarnos un escrito?', 'Prefer to send a written note?')}</small>
                      <b>{tr('Formulario de Contacto', 'Contact Form')}</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </button>
                </li>
                <li>
                  <a href="mailto:jobs@wiseships.com">
                    <span className="reach__ico">
                      <UserPlus size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{tr('Talento y Vacantes (Careers)', 'Talent & Openings (Careers)')}</small>
                      <b>jobs@wiseships.com</b>
                    </span>
                    <ArrowUpRight size={18} className="reach__go" aria-hidden="true" />
                  </a>
                </li>
              </ul>

              <div className="reach__reply tabular-nums">
                <div className="reach__reply-top">
                  <span>{tr('Hora actual CDMX', 'Current CDMX Time')}</span>
                  <b>{cdmxNow.timeDisplay}</b>
                </div>
                <p className="m-0 text-xs text-white/65 leading-relaxed">
                  {tr(
                    'Sesiones disponibles de lunes a viernes (9:00 AM – 3:00 PM CDMX) con confirmación inmediata y archivo de calendario .ics.',
                    'Live sessions available Monday–Friday (9:00 AM – 3:00 PM CDMX) with instant confirmation and downloadable .ics invite.'
                  )}
                </p>
              </div>
            </aside>

            <div className="form-card reveal d-1">
              {!booked ? (
                <>
                  <div className="reach__head">
                    <div>
                      <span className="eyebrow">{tr('Reserva en línea', 'Online Scheduling')}</span>
                      <h2>{tr('Elige horario y confirma', 'Choose slot & confirm')}</h2>
                    </div>
                    <HeadNote text={tr('cupo lun–vie CDMX', 'mon–fri CDMX slots')} up />
                  </div>

                  <div
                    className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#F5F5F0] border border-[#E2E2DA] mb-7"
                    role="tablist"
                    aria-label={tr('Pasos para agendar reunión', 'Booking steps')}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={step === 'schedule'}
                      onClick={() => {
                        setErrorMsg('');
                        setStep('schedule');
                      }}
                      className={`h-11 rounded-xl text-[13px] font-bold transition whitespace-nowrap cursor-pointer ${
                        step === 'schedule'
                          ? 'bg-[#111111] text-[#D4FF3F]'
                          : 'text-[#5C5C56] hover:text-[#111111] bg-transparent'
                      }`}
                    >
                      {tr('1. Día y Horario (CDMX)', '1. Day & Time (CDMX)')}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={step === 'details'}
                      onClick={handleContinueToDetails}
                      className={`h-11 rounded-xl text-[13px] font-bold transition whitespace-nowrap cursor-pointer ${
                        step === 'details'
                          ? 'bg-[#111111] text-[#D4FF3F]'
                          : 'text-[#5C5C56] hover:text-[#111111] bg-transparent'
                      }`}
                    >
                      {tr('2. Datos de tu Empresa', '2. Company Details')}
                    </button>
                  </div>

                  {step === 'schedule' ? (
                    <div className="space-y-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="text-[13px] font-bold text-[#111111]">
                            {tr('Días hábiles disponibles (Lunes a Viernes)', 'Available business days (Mon–Fri)')}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#111111] bg-[#FAF9F6] border border-[#E2E2DA] rounded-lg px-2.5 py-1 tabular-nums">
                            <Globe size={13} className="text-[#5B7A00]" aria-hidden="true" />
                            {tr('Hora CDMX · Sáb y Dom cerrado', 'CDMX Time · Sat & Sun closed')}
                          </span>
                        </div>

                        <div
                          className="grid grid-cols-2 sm:grid-cols-5 gap-2.5"
                          role="group"
                          aria-label={tr('Días hábiles lunes a viernes', 'Monday to Friday business days')}
                        >
                          {businessDays.map((d) => {
                            const active = selectedDate === d.iso && !d.disabled;
                            return (
                              <button
                                key={d.iso}
                                type="button"
                                disabled={d.disabled}
                                aria-pressed={active}
                                onClick={() => handleSelectDay(d)}
                                className={`flex flex-col items-center justify-center rounded-2xl border py-3 px-2 transition tabular-nums min-h-[76px] ${
                                  d.disabled
                                    ? 'border-[#ECECE7] bg-[#FAF9F6] text-[#B0B0A8] cursor-not-allowed'
                                    : active
                                      ? 'border-[#111111] bg-[#111111] text-white cursor-pointer'
                                      : 'border-[#E2E2DA] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] cursor-pointer'
                                }`}
                              >
                                <span
                                  className={`text-[10.5px] font-bold uppercase tracking-wider ${
                                    active ? 'text-[#D4FF3F]' : d.disabled ? 'text-[#B0B0A8]' : 'text-[#5C5C56]'
                                  }`}
                                >
                                  {d.weekdayShort}
                                </span>
                                <strong className="text-[18px] font-extrabold leading-tight my-0.5">
                                  {d.dayNum}
                                </strong>
                                <span
                                  className={`text-[11px] font-medium ${
                                    active ? 'text-white/75' : d.disabled ? 'text-[#B0B0A8]' : 'text-[#6B6B65]'
                                  }`}
                                >
                                  {d.monthShort}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="text-[13px] font-bold text-[#111111]">
                            {tr('Horarios en Hora CDMX (bloques de ~45 min)', 'CDMX Time Slots (~45 min blocks)')}
                          </span>
                          <span className="text-[12px] text-[#5C5C56] tabular-nums">
                            9:00 AM – 3:00 PM
                          </span>
                        </div>

                        <div
                          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                          role="group"
                          aria-label={tr(
                            'Horarios disponibles entre 9:00 AM y 3:00 PM hora CDMX',
                            'Available time slots between 9:00 AM and 3:00 PM CDMX'
                          )}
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
                                className={`rounded-2xl border px-3.5 py-3 text-left transition tabular-nums ${
                                  slot.disabled
                                    ? 'border-[#ECECE7] bg-[#FAF9F6] text-[#B0B0A8] cursor-not-allowed'
                                    : active
                                      ? 'border-[#111111] bg-[#111111] text-white cursor-pointer'
                                      : 'border-[#E2E2DA] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] cursor-pointer'
                                }`}
                              >
                                <strong
                                  className={`block text-[13.5px] font-extrabold ${
                                    active ? 'text-[#D4FF3F]' : slot.disabled ? 'text-[#B0B0A8]' : 'text-[#111111]'
                                  }`}
                                >
                                  {slot.label}
                                </strong>
                                <span
                                  className={`block text-[11px] mt-0.5 ${
                                    active ? 'text-white/75' : slot.disabled ? 'text-[#B0B0A8]' : 'text-[#6B6B65]'
                                  }`}
                                >
                                  {slot.disabled
                                    ? tr('Horario cerrado', 'Slot closed')
                                    : `${tr('Hasta', 'Until')} ${slot.endLabel}`}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {errorMsg && (
                        <div
                          aria-live="polite"
                          className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-[13px] font-semibold text-[#991B1B] flex items-center gap-2"
                        >
                          <AlertCircle size={16} className="text-[#DC2626] shrink-0" aria-hidden="true" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <div className="pt-5 border-t border-[#E2E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="text-left">
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5C5C56]">
                            {tr('Horario seleccionado', 'Selected slot')}
                          </span>
                          <strong className="block text-[14.5px] font-extrabold text-[#111111] capitalize mt-0.5 tabular-nums">
                            {selectedDayObj?.fullLabel} · {selectedSlotObj.label} – {selectedSlotObj.endLabel} (CDMX)
                          </strong>
                        </div>

                        <button
                          type="button"
                          onClick={handleContinueToDetails}
                          className="btn-x btn-x--accent shrink-0"
                        >
                          {tr('Continuar con tus datos', 'Continue to details')}
                          <span className="btn-x__icon">
                            <ArrowRight size={18} aria-hidden="true" />
                          </span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="rounded-2xl border border-[#E2E2DA] bg-[#FAF9F6] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#111111] text-[#D4FF3F] shrink-0">
                            <Calendar size={16} aria-hidden="true" />
                          </span>
                          <div className="min-w-0 text-[13px]">
                            <strong className="block font-extrabold text-[#111111] capitalize truncate tabular-nums">
                              {selectedDayObj?.fullLabel} · {selectedSlotObj.label} – {selectedSlotObj.endLabel} CDMX
                            </strong>
                            <span className="block text-[#5C5C56]">
                              {tr('Sesión operativa · Duración aprox. 45 minutos', 'Operational session · Approx. 45 minutes')}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setErrorMsg('');
                            setStep('schedule');
                          }}
                          className="text-[12.5px] font-bold text-[#111111] underline bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
                        >
                          {tr('Cambiar horario', 'Change slot')}
                        </button>
                      </div>

                      <div className="form-row">
                        <div className="form-group mb-0">
                          <label htmlFor="wizName" className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-[#5C5C56]" aria-hidden="true" />
                            {tr('Nombre completo *', 'Full name *')}
                          </label>
                          <input
                            className="form-control"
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
                          />
                        </div>

                        <div className="form-group mb-0">
                          <label htmlFor="wizEmail" className="inline-flex items-center gap-1.5">
                            <Mail size={14} className="text-[#5C5C56]" aria-hidden="true" />
                            {tr('Correo corporativo *', 'Corporate email *')}
                          </label>
                          <input
                            className="form-control"
                            type="email"
                            id="wizEmail"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errorMsg) setErrorMsg('');
                            }}
                            placeholder={tr('alejandro@forwarder.com', 'alex@forwarder.com')}
                            autoComplete="email"
                            required
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group mb-0">
                          <label htmlFor="wizCompany" className="inline-flex items-center gap-1.5">
                            <Building2 size={14} className="text-[#5C5C56]" aria-hidden="true" />
                            {tr('Empresa *', 'Company *')}
                          </label>
                          <input
                            className="form-control"
                            type="text"
                            id="wizCompany"
                            value={company}
                            onChange={(e) => {
                              setCompany(e.target.value);
                              if (errorMsg) setErrorMsg('');
                            }}
                            placeholder={tr('Operadora Logística Ejemplo S.A. de C.V.', 'Global Freight Forwarders LLC')}
                            autoComplete="organization"
                            required
                          />
                        </div>

                        <div className="form-group mb-0">
                          <label htmlFor="wizIndustry">{tr('Giro operativo', 'Operation profile')}</label>
                          <select
                            id="wizIndustry"
                            value={industry}
                            onChange={(e) => setIndustry(e.target.value)}
                            className="form-select cursor-pointer"
                          >
                            <option value="Freight Forwarder">
                              {tr('Freight Forwarder / Agente de Carga', 'Freight Forwarder / NVOCC')}
                            </option>
                            <option value="Empresa de Inspecciones">
                              {tr('Empresa de Inspecciones y Previos', 'Cargo Inspection & Pre-Check Firm')}
                            </option>
                            <option value="Agente Aduanal">
                              {tr('Agencia Aduanal', 'Customs Brokerage')}
                            </option>
                            <option value="Operador 3PL">
                              {tr('Operador 3PL / Almacén Fiscal', '3PL / Bonded Warehouse')}
                            </option>
                            <option value="Importador / Exportador">
                              {tr('Importador / Exportador', 'Importer / Exporter')}
                            </option>
                            <option value="Autotransporte">
                              {tr('Autotransporte Nacional e Internacional', 'Domestic & Cross-Border Trucking')}
                            </option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <span className="block text-[0.88rem] font-bold text-[#111111] mb-2">
                            {tr('Tamaño del equipo', 'Team size')}
                          </span>
                          <div className="grid grid-cols-4 gap-1.5">
                            {['1–10', '11–50', '51–200', '200+'].map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setTeamSize(sz)}
                                className={`h-10 rounded-xl border text-[12px] font-bold transition cursor-pointer tabular-nums ${
                                  teamSize === sz
                                    ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                                    : 'border-[#E2E2DA] bg-[#FAF9F6] text-[#5C5C56] hover:text-[#111111] hover:border-[#111111]'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="block text-[0.88rem] font-bold text-[#111111] mb-2">
                            {tr('Embarques mensuales', 'Monthly shipments')}
                          </span>
                          <div className="grid grid-cols-4 gap-1.5">
                            {['1–50 / mes', '51–200 / mes', '201–500 / mes', '500+ / mes'].map((vol) => (
                              <button
                                key={vol}
                                type="button"
                                onClick={() => setMonthlyVolume(vol)}
                                className={`h-10 rounded-xl border text-[11px] font-bold transition cursor-pointer tabular-nums px-1 truncate ${
                                  monthlyVolume === vol
                                    ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                                    : 'border-[#E2E2DA] bg-[#FAF9F6] text-[#5C5C56] hover:text-[#111111] hover:border-[#111111]'
                                }`}
                              >
                                {vol.replace(' / mes', '')}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[0.88rem] font-bold text-[#111111] mb-2">
                          {tr('¿Qué módulos deseas revisar en la sesión?', 'Which modules should we review?')}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {[
                            {
                              value: 'Ahorrar horas en tráfico',
                              label: tr('Ahorrar horas en tráfico / Excel', 'Save dispatch & Excel hours'),
                              icon: Clock,
                            },
                            {
                              value: 'Control de márgenes',
                              label: tr('Márgenes, CFDI 4.0 y Carta Porte', 'Margins, CFDI 4.0 & Carta Porte'),
                              icon: Wallet,
                            },
                            {
                              value: 'Tracking en vivo 24/7',
                              label: tr('Tracking en vivo para clientes', 'Live tracking links for clients'),
                              icon: Headphones,
                            },
                            {
                              value: 'Módulos a medida',
                              label: tr('Módulos e inspecciones a medida', 'Custom modules & inspections'),
                              icon: UserPlus,
                            },
                          ].map((g) => {
                            const Icon = g.icon;
                            const active = goals.includes(g.value);
                            return (
                              <button
                                key={g.value}
                                type="button"
                                onClick={() => toggleGoal(g.value)}
                                aria-pressed={active}
                                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-[13px] font-semibold transition cursor-pointer ${
                                  active
                                    ? 'border-[#111111] bg-[#111111] text-white'
                                    : 'border-[#E2E2DA] bg-[#FAF9F6] text-[#5C5C56] hover:border-[#111111]'
                                }`}
                              >
                                <Icon size={16} className={active ? 'text-[#D4FF3F]' : 'text-[#8C8C84]'} aria-hidden="true" />
                                <span className="truncate">{g.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="form-group mb-0">
                        <label htmlFor="wizChallenge">
                          {tr(
                            'Proceso manual o módulo que quieres ver (opcional)',
                            'Manual process or module you want to focus on (optional)'
                          )}
                        </label>
                        <textarea
                          id="wizChallenge"
                          rows={2}
                          value={challenge}
                          onChange={(e) => setChallenge(e.target.value)}
                          placeholder={tr(
                            'Ej. Seguimiento de contenedores en Manzanillo, actas de inspección o timbrado Carta Porte.',
                            'E.g. Container tracking at port, pre-inspection photo reports, or Carta Porte billing.'
                          )}
                          className="form-control min-h-[84px]"
                        />
                      </div>

                      {errorMsg && (
                        <div
                          aria-live="polite"
                          className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-[13px] font-semibold text-[#991B1B] flex items-center gap-2"
                        >
                          <AlertCircle size={16} className="text-[#DC2626] shrink-0" aria-hidden="true" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <div className="pt-4 border-t border-[#E2E2DA] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setErrorMsg('');
                            setStep('schedule');
                          }}
                          className="btn-x btn-x--ghost"
                        >
                          <ArrowLeft size={16} aria-hidden="true" />
                          {tr('Atrás', 'Back')}
                        </button>

                        <button type="submit" className="btn-x btn-x--accent">
                          {tr('Confirmar Reunión (~45 min)', 'Confirm Session (~45 min)')}
                          <span className="btn-x__icon">
                            <CheckCheck size={17} aria-hidden="true" />
                          </span>
                        </button>
                      </div>
                    </form>
                  )}
                </>
              ) : (
                <div className="py-6 sm:py-8 text-left space-y-6" aria-live="polite">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4FF3F] text-[#111111]">
                    <CheckCheck size={24} aria-hidden="true" />
                  </div>

                  <div>
                    <span className="eyebrow">{tr('Cita Confirmada · Hora CDMX', 'Booking Confirmed · CDMX Time')}</span>
                    <h2 className="m-0 text-[1.7rem] sm:text-[2rem] font-extrabold tracking-tight text-[#111111]">
                      {tr('¡Tu sesión operativa quedó agendada!', 'Your operational session is scheduled!')}
                    </h2>
                    <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#5C5C56]">
                      {tr('Preparamos el acceso de videollamada para', 'We prepared the video invite for')}{' '}
                      <strong>{company}</strong> {tr('y enviamos los detalles a', 'and sent details to')}{' '}
                      <strong>{email}</strong>.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E2E2DA] bg-[#FAF9F6] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px] tabular-nums">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5C5C56]">
                        {tr('Fecha y horario CDMX', 'Date & CDMX Time')}
                      </span>
                      <strong className="block font-extrabold text-[#111111] capitalize mt-1">
                        {selectedDayObj?.fullLabel} · {selectedSlotObj.label} – {selectedSlotObj.endLabel}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5C5C56]">
                        {tr('Duración y formato', 'Duration & Format')}
                      </span>
                      <strong className="block font-extrabold text-[#111111] mt-1">
                        {tr('~45 minutos · Videollamada con Ingeniería WiseShips', '~45 minutes · Video call with WiseShips Engineering')}
                      </strong>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        downloadMeetingIcs({
                          dateIso: selectedDate,
                          start24: selectedSlotObj.start24,
                          company,
                          name,
                          lang,
                        })
                      }
                      className="btn-x btn-x--accent"
                    >
                      {tr('Agregar a Calendario (.ics)', 'Add to Calendar (.ics)')}
                      <span className="btn-x__icon">
                        <CalendarPlus size={17} aria-hidden="true" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setBooked(false);
                        setStep('schedule');
                      }}
                      className="btn-x btn-x--ghost"
                    >
                      {tr('Elegir otro horario', 'Pick another time')}
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('home-1')}
                      className="px-3 py-2 text-[13.5px] font-bold text-[#5C5C56] hover:text-[#111111] bg-transparent border-0 cursor-pointer"
                    >
                      {tr('Volver al Inicio →', 'Back to Home →')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--surface" id="results">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Qué obtienes en la sesión', 'What you get in 45 minutes')}</span>
              <h2>
                {tr('Una reunión de ~45 min,', 'One ~45-min diagnostic,')}{' '}
                <span className="serif">{tr('plan claro de acción', 'clear action roadmap')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Sin discursos genéricos: analizamos tus archivos actuales y definimos la ruta exacta para centralizar tus embarques e inspecciones.',
                'No canned sales pitch: we inspect your live files and map the exact path to centralize shipments and inspections.'
              )}
            </p>
          </div>

          <div className="callwins">
            <article className="callwin reveal">
              <span className="callwin__num">
                <b>01</b>
              </span>
              <span className="callwin__what">{tr('Mapeo de Hojas de Excel', 'Spreadsheet Workflow Audit')}</span>
              <blockquote>
                {tr(
                  'Identificamos en qué pasos de cotización, seguimiento BL o cierre administrativo se duplica trabajo manual.',
                  'We pinpoint exactly where quoting, BL tracking, and month-end reconciliation create duplicate manual work.'
                )}
              </blockquote>
              <figcaption>
                <span className="person__av av-b" aria-hidden="true">
                  01
                </span>
                <span>
                  <b>{tr('Diagnóstico Operativo', 'Operations Audit')}</b>
                  {tr('Tráfico, aduanas e inspecciones', 'Dispatch, customs & inspections')}
                </span>
              </figcaption>
            </article>

            <article className="callwin callwin--dark reveal d-1">
              <span className="callwin__num">
                <b>02</b>
              </span>
              <span className="callwin__what">{tr('Recorrido con tus Rutas y CFDI 4.0', 'Live Tour with Your Lanes & CFDI 4.0')}</span>
              <blockquote>
                {tr(
                  'Probamos en vivo el cotizador multimodal, seguimiento ISO 6346, compresor VUCEM y timbrado Carta Porte 3.1.',
                  'Live test of the multimodal quoter, ISO 6346 container tracker, VUCEM PDF compressor, and Carta Porte 3.1.'
                )}
              </blockquote>
              <figcaption>
                <span className="person__av av-a" aria-hidden="true">
                  02
                </span>
                <span>
                  <b>{tr('Demo Funcional', 'Functional Demo')}</b>
                  {tr('Tarifarios, AWS S3 y FacturAPI', 'Rate sheets, AWS S3 & FacturAPI')}
                </span>
              </figcaption>
            </article>

            <article className="callwin reveal d-2">
              <span className="callwin__num">
                <b>03</b>
              </span>
              <span className="callwin__what">{tr('Alcance de Módulos a la Medida', 'Custom Module Scope')}</span>
              <blockquote>
                {tr(
                  'Definimos qué reglas particulares, reportes financieros o integraciones ERP requiere tu empresa con nuestro equipo interno.',
                  'We define which custom approval rules, financial P&L reports, or ERP connectors your business needs with our in-house engineers.'
                )}
              </blockquote>
              <figcaption>
                <span className="person__av av-c" aria-hidden="true">
                  03
                </span>
                <span>
                  <b>{tr('Plan de Implementación', 'Rollout Blueprint')}</b>
                  {tr('Fases y migración ordenada', 'Phased migration from Excel')}
                </span>
              </figcaption>
            </article>
          </div>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="reveal">
              <span className="eyebrow">{tr('Antes de agendar', 'Before booking')}</span>
              <h2>
                {tr('Sobre la', 'About the')} <span className="serif">{tr('reunión', 'session')}</span>
              </h2>
              <p>
                {tr(
                  'Sesiones de lunes a viernes, de 9:00 AM a 3:00 PM (Hora CDMX), con duración aproximada de 45 minutos.',
                  'Live sessions Monday through Friday, 9:00 AM to 3:00 PM (CDMX Time), lasting approx. 45 minutes.'
                )}
              </p>

              <div className="help-card">
                <div className="help-card__top">
                  <span className="help-card__avatars" aria-hidden="true">
                    <span className="person__av av-a">WS</span>
                  </span>
                  <span className="help-card__status">
                    {tr('Lun–Vie · 9am–3pm CDMX', 'Mon–Fri · 9am–3pm CDMX')}
                  </span>
                </div>
                <h3>{tr('¿Prefieres escribirnos?', 'Prefer writing to us?')}</h3>
                <p>
                  {tr(
                    `Envíanos un mensaje por formulario o WhatsApp directo en ${WHATSAPP_SUPPORT_DISPLAY}.`,
                    `Send us a written inquiry via our form or direct WhatsApp at ${WHATSAPP_SUPPORT_DISPLAY}.`
                  )}
                </p>
                <button
                  type="button"
                  className="btn-x btn-x--accent"
                  onClick={() => onNavigate('contact')}
                >
                  {tr('Formulario de Contacto', 'Contact Form')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="faq faq--cards reveal d-1">
              {bookFaqs.map((item, idx) => (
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
        kicker={tr('¿Listo para centralizar tu operación?', 'Ready to centralize your operations?')}
        heading={tr('Activa hoy tu panel o elige horario arriba', 'Activate your workspace or pick a slot above')}
        description={tr(
          'Si prefieres comenzar de inmediato sin esperar tu videollamada, crea tu cuenta empresarial y prueba las herramientas de cubicación CBM, compresión VUCEM y CRM Forwarder.',
          'Prefer to start right away without waiting for your video call? Create your company account and test CBM load planning, VUCEM PDF compression, and Forwarder CRM.'
        )}
        primaryLabel={tr('Elegir Día y Horario', 'Pick Day & Time')}
        onPrimaryClick={scrollToBooking}
        secondaryMode="booking"
        secondaryLabel={tr('Acceso Inmediato', 'Instant Access')}
        onSecondaryClick={() => onNavigate('signup')}
        perks={[
          tr('Videollamada ~45 min CDMX', '~45 min Video Call CDMX'),
          tr('Archivo calendario .ics al instante', 'Instant .ics calendar file'),
          tr('Módulos propios a tu medida', 'Custom modules built in-house'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Ingeniería WiseShips', 'WiseShips Engineering'),
          status: tr('Lun–Vie 9:00 AM–3:00 PM CDMX', 'Mon–Fri 9:00 AM–3:00 PM CDMX'),
          msg1: tr(
            '¡Hola! ¿Qué flujo logístico te gustaría revisar en tu sesión?',
            'Hi! Which logistics workflow would you like to review first?'
          ),
          msgMe: tr(
            'Cotizador multimodal, seguimiento BL y Carta Porte 3.1.',
            'Multimodal quoting, BL tracking, and Carta Porte 3.1 billing.'
          ),
          msg2: tr(
            'Listo. En ~45 min trazamos tu migración desde Excel con tu equipo.',
            'Sounds great. In ~45 min we will map your Excel migration with your team.'
          ),
        }}
        badgeText={tr('AGENDAR SESIÓN • AGENDAR SESIÓN • ', 'BOOK SESSION • BOOK SESSION • ')}
      />

      <BigMarqueeBanner
        items={[
          tr('Sesión operativa ~45 min', 'Operational session ~45 min'),
          tr('Lunes a Viernes · 9am–3pm CDMX', 'Monday–Friday · 9am–3pm CDMX'),
          tr('Módulos a tu medida', 'Custom-built modules'),
        ]}
        onClick={scrollToBooking}
      />
    </>
  );
}
