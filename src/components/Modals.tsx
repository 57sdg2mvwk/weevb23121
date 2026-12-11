import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { WHATSAPP_SUPPORT_DISPLAY, WHATSAPP_SUPPORT_URL } from '../data/assets';
import { useLanguage } from '../context/LanguageContext';

export interface ArticleOrDetail {
  tag: string;
  title: string;
  meta?: string;
  summary: string;
  bullets: string[];
  image?: string;
}

interface BookingModalProps {
  open: boolean;
  topic: string;
  onClose: () => void;
}

export function BookingModal({ open, topic, onClose }: BookingModalProps) {
  const { tr } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [teamSize, setTeamSize] = useState('10–50');
  const [goal, setGoal] = useState(topic || tr('Despacho multimodal y cotización CRM', 'Multimodal dispatch & CRM quoting'));
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError(tr('Por favor ingresa tu nombre y correo corporativo.', 'Please enter your full name and corporate email.'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(tr('Por favor ingresa un correo electrónico válido.', 'Please enter a valid email address.'));
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
      style={{ background: 'rgba(17, 17, 17, 0.72)', backdropFilter: 'blur(6px)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[24px] p-6 sm:p-7 md:p-9"
        style={{ background: 'var(--card)', color: 'var(--text)', border: '1px solid var(--line-strong)', boxShadow: 'var(--shadow)' }}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label={tr('Cerrar ventana', 'Close modal')}
          className="absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-full border cursor-pointer transition-colors"
          style={{ borderColor: 'var(--line-strong)', color: 'var(--heading)', background: 'var(--card-2)' }}
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div
              className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full"
              style={{ background: 'var(--hl)', color: 'var(--hl-ink)' }}
            >
              <CheckCircle2 size={28} />
            </div>
            <h3 id="booking-modal-title" className="text-2xl font-bold" style={{ color: 'var(--heading)' }}>
              {tr('Reunión operativa solicitada', 'Technical call requested')}
            </h3>
            <p className="mt-2 text-sm" style={{ color: 'var(--text)' }}>
              {tr('Gracias,', 'Thank you,')} <strong>{name}</strong>.{' '}
              {tr('Enviamos horarios disponibles a', 'We sent available timeslots to')}{' '}
              <strong>{email}</strong> {tr('junto con una guía previa enfocada en', 'along with a brief centered on')}{' '}
              <em>{goal}</em>.
            </p>
            <button type="button" className="btn-x btn-x--accent mt-6" onClick={resetAndClose}>
              {tr('Volver a WiseShips', 'Back to WiseShips')}
              <span className="btn-x__icon">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow pr-12" style={{ marginBottom: 12 }}>
              {tr('Sesión operativa aprox. 45 min · Lun–Vie 9:00 AM – 3:00 PM CDMX', '45-min technical session · Mon–Fri 9:00 AM – 3:00 PM CDMX')}
            </span>
            <h3 id="booking-modal-title" className="pr-12 text-xl sm:text-2xl font-bold" style={{ color: 'var(--heading)' }}>
              {tr('Agenda tu reunión personalizada de WiseShips', 'Schedule your custom WiseShips walkthrough')}
            </h3>
            <p className="mt-1 mb-6 text-sm" style={{ color: 'var(--text)' }}>
              {tr(
                'Sesión de ~45 minutos de lunes a viernes (hora CDMX) para revisar tu operación actual (embarques, inspecciones, seguimiento y CFDI) y dejar atrás Excel.',
                '~45-minute weekday session (CDMX timezone) to map your shipments, inspections, tracking, and billing and replace spreadsheets.'
              )}
            </p>

            <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                  {tr('Nombre completo', 'Full name')}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alejandro Mendoza"
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                  style={{ borderColor: 'var(--line-strong)', background: 'var(--surface)', color: 'var(--heading)' }}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                  {tr('Correo corporativo', 'Work email')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alejandro@forwarder.com"
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                  style={{ borderColor: 'var(--line-strong)', background: 'var(--surface)', color: 'var(--heading)' }}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                    {tr('Tamaño del equipo', 'Team size')}
                  </label>
                  <select
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                    style={{ borderColor: 'var(--line-strong)', background: 'var(--surface)', color: 'var(--heading)' }}
                  >
                    <option value="1–10">{tr('1–10 personas', '1–10 people')}</option>
                    <option value="10–50">{tr('10–50 personas', '10–50 people')}</option>
                    <option value="50–200">{tr('50–200 personas', '50–200 people')}</option>
                    <option value="200+">{tr('200+ corporativo', '200+ enterprise')}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                    {tr('Prioridad principal', 'Main focus')}
                  </label>
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                    style={{ borderColor: 'var(--line-strong)', background: 'var(--surface)', color: 'var(--heading)' }}
                  />
                </div>
              </div>

              {error && (
                <p className="m-0 text-xs font-semibold" style={{ color: 'var(--danger)' }}>
                  {error}
                </p>
              )}

              <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                  style={{ color: 'var(--heading)' }}
                >
                  <MessageCircle size={14} style={{ color: '#16A34A' }} aria-hidden="true" />
                  {tr('WhatsApp Soporte:', 'WhatsApp Support:')} {WHATSAPP_SUPPORT_DISPLAY}
                </a>
                <button type="submit" className="btn-x btn-x--accent">
                  {tr('Agendar Reunión', 'Book Call')}
                  <span className="btn-x__icon">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface DetailModalProps {
  detail: ArticleOrDetail | null;
  onClose: () => void;
  onBook: (topic: string) => void;
}

export function DetailModal({ detail, onClose, onBook }: DetailModalProps) {
  const { tr } = useLanguage();
  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
      style={{ background: 'rgba(17, 17, 17, 0.72)', backdropFilter: 'blur(6px)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] p-7 md:p-9"
        style={{ background: 'var(--card)', color: 'var(--text)', border: '1px solid var(--line-strong)', boxShadow: 'var(--shadow)' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={tr('Cerrar detalle', 'Close details')}
          className="absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-full border cursor-pointer"
          style={{ borderColor: 'var(--line-strong)', color: 'var(--heading)', background: 'var(--card-2)' }}
        >
          <X size={18} />
        </button>

        <span className="pill mb-4 pr-3">{detail.tag}</span>
        {detail.meta && (
          <p className="mb-2 pr-12 text-xs font-medium" style={{ color: 'var(--muted)' }}>
            {detail.meta}
          </p>
        )}
        <h3 id="detail-modal-title" className="pr-12 text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: 'var(--heading)' }}>
          {detail.title}
        </h3>

        {detail.image && (
          <div className="my-5 overflow-hidden rounded-2xl aspect-[16/9]" style={{ background: 'var(--surface)' }}>
            <img src={detail.image} alt={detail.title} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
          </div>
        )}

        <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text)' }}>
          {detail.summary}
        </p>

        <ul className="my-6 grid gap-3">
          {detail.bullets.map((b, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl border p-3.5 text-sm"
              style={{ borderColor: 'var(--line)', background: 'var(--surface)', color: 'var(--heading)' }}
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: 'var(--success)' }} />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
          <span className="text-xs" style={{ color: 'var(--muted)' }}>
            {tr('¿Quieres implementar este módulo en tu operación?', 'Want to deploy this module in your agency?')}
          </span>
          <button
            type="button"
            className="btn-x btn-x--accent"
            onClick={() => {
              const t = detail.title;
              onClose();
              onBook(t);
            }}
          >
            {tr('Hablar con un especialista', 'Talk to an engineer')}
            <span className="btn-x__icon">
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
