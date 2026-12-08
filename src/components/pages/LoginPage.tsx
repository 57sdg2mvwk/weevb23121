import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  Anchor,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileCheck2,
  LockKeyhole,
  Mail,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { IMAGES, ROUTE_TO_PATH, type RouteId } from '../../data/assets';
import { BrandLogoMark } from '../Header';
import type { ArticleOrDetail } from '../Modals';

interface LoginPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

function deriveNameFromEmail(email: string) {
  const local = email.split('@')[0]?.trim() || '';
  if (!local) return '';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function LoginPage({ onNavigate, onOpenDetail }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [granted, setGranted] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const displayName = useMemo(() => deriveNameFromEmail(email), [email]);
  const initials = useMemo(() => {
    if (!displayName) return 'WS';
    const parts = displayName.split(/\s+/);
    return parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : displayName.slice(0, 2).toUpperCase();
  }, [displayName]);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPasswordReady = password.length >= 6;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setGranted(false);
      setFeedback({ text: 'Ingresa un correo corporativo válido (ej. trafico@tuforwarder.com).', type: 'error' });
      return;
    }
    if (!password) {
      setGranted(false);
      setFeedback({ text: 'Ingresa tu contraseña para acceder al espacio operativo.', type: 'error' });
      return;
    }
    setGranted(true);
    setFeedback({
      text: `Acceso verificado para ${cleanEmail}. Tu Torre de Control y expedientes están listos.`,
      type: 'success',
    });
  };

  const handleFillDemo = () => {
    setEmail('trafico@naviscargo.com');
    setPassword('WiseShips2026!');
    setGranted(false);
    setFeedback(null);
  };

  const statusLabel = granted
    ? 'Sesión Activa'
    : isEmailValid && isPasswordReady
      ? 'Credenciales listas'
      : 'En espera de acceso';

  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF]">
      {/* Columna Izquierda: Formulario de Acceso */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between px-5 sm:px-10 lg:px-12 xl:px-14 py-6 sm:py-8">
        {/* Cabecera Superior Alineada */}
        <div className="flex items-center justify-between gap-4">
          <a
            aria-label="Inicio de WiseShips"
            className="brand whitespace-nowrap shrink-0"
            href={ROUTE_TO_PATH['home-1']}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home-1');
            }}
          >
            <BrandLogoMark />
            WiseShips
          </a>

          <a
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5C5C56] hover:text-[#111111] transition whitespace-nowrap shrink-0"
            href={ROUTE_TO_PATH['home-1']}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home-1');
            }}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Volver al sitio
          </a>
        </div>

        {/* Bloque Central del Formulario */}
        <div className="w-full max-w-[440px] mx-auto my-auto py-8">
          {/* Selector de Pestañas Login / Registro */}
          <div
            className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F3F3EE] border border-[#E5E5E0] mb-6"
            role="tablist"
            aria-label="Cambiar entre acceso y registro"
          >
            <button
              type="button"
              role="tab"
              aria-selected="true"
              className="h-10 rounded-lg bg-[#FFFFFF] text-[#111111] text-[13px] font-bold shadow-[0_1px_3px_rgba(17,17,17,0.08)] cursor-pointer whitespace-nowrap"
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="false"
              onClick={() => onNavigate('signup')}
              className="h-10 rounded-lg text-[#5C5C56] hover:text-[#111111] text-[13px] font-semibold transition cursor-pointer whitespace-nowrap"
            >
              Crear Cuenta
            </button>
          </div>

          <p className="m-0 mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B7A00]">
            Portal Operativo · Freight Forwarders
          </p>
          <h1 className="m-0 mb-2.5 text-[1.85rem] sm:text-[2.2rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#111111]">
            Bienvenido de nuevo
          </h1>
          <p className="m-0 mb-6 text-[14.5px] leading-relaxed text-[#5C5C56]">
            Ingresa con tu cuenta corporativa para gestionar embarques, tarifarios, tracking en vivo y CFDI 4.0.
          </p>

          <form id="loginForm" onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Correo Corporativo */}
            <div>
              <label htmlFor="loginEmail" className="block text-[13px] font-bold text-[#111111] mb-1.5">
                Correo corporativo
              </label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#111111]/10 transition">
                <Mail size={17} className="text-[#787870] shrink-0" aria-hidden="true" />
                <input
                  type="email"
                  id="loginEmail"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="trafico@tuforwarder.com"
                  autoComplete="email"
                  required
                  className="w-full h-full bg-transparent border-0 text-[14px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                />
              </div>
            </div>

            {/* Contraseña */}
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <label htmlFor="loginPassword" className="block text-[13px] font-bold text-[#111111]">
                  Contraseña
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: 'Recuperación de Cuenta',
                      title: 'Restablece tu contraseña de WiseShips',
                      summary:
                        '¿Necesitas un enlace de recuperación en tu bandeja corporativa? Confirma tu correo registrado o solicita asistencia a tu administrador de cuenta.',
                      bullets: [
                        'Envío inmediato de enlace seguro a tu correo corporativo verificado',
                        'Soporte para doble factor y códigos de respaldo del equipo',
                      ],
                    })
                  }
                  className="text-[12.5px] font-bold text-[#4F6B00] hover:text-[#111111] hover:underline bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="flex items-center gap-2.5 h-12 pl-3.5 pr-1.5 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#111111]/10 transition">
                <LockKeyhole size={17} className="text-[#787870] shrink-0" aria-hidden="true" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="loginPassword"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="Tu contraseña"
                  autoComplete="current-password"
                  required
                  className="w-full h-full bg-transparent border-0 text-[14px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-controls="loginPassword"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#6B6B65] hover:bg-[#ECECE6] hover:text-[#111111] transition cursor-pointer"
                >
                  {showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {/* Recordar sesión + Acceso rápido demo */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <label
                htmlFor="loginRemember"
                className="inline-flex items-center gap-2 text-[13px] text-[#5C5C56] cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  id="loginRemember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CCCCCC] accent-[#111111] cursor-pointer"
                />
                <span>Mantener sesión por 30 días</span>
              </label>

              <button
                type="button"
                onClick={handleFillDemo}
                className="text-[12px] font-bold text-[#111111] hover:underline bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
              >
                Autocompletar demo
              </button>
            </div>

            {/* Botón Principal */}
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#111111] hover:bg-[#1F1F1F] text-white font-bold text-[14px] pl-5 pr-2 flex items-center justify-between transition shadow-[0_10px_24px_-12px_rgba(17,17,17,0.45)] cursor-pointer"
            >
              <span>Iniciar Sesión en WiseShips</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4FF3F] text-[#111111]">
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </button>

            {/* Mensaje de Validación o Confirmación */}
            {feedback && (
              <div
                aria-live="polite"
                className={`rounded-xl border px-3.5 py-3 text-[13px] leading-snug flex items-start gap-2.5 ${
                  feedback.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-rose-200 bg-rose-50 text-rose-900'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 size={17} className="text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle size={17} className="text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="m-0 font-semibold">{feedback.text}</p>
                  {granted && (
                    <button
                      type="button"
                      onClick={() => onNavigate('home-1', 'live-platform')}
                      className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#111111] underline bg-transparent border-0 p-0 cursor-pointer"
                    >
                      Ir a la Torre de Control en vivo →
                    </button>
                  )}
                </div>
              </div>
            )}
          </form>

          <p className="m-0 mt-6 text-center text-[13.5px] text-[#5C5C56]">
            ¿Tu forwarder aún no tiene cuenta?{' '}
            <a
              href={ROUTE_TO_PATH.signup}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('signup');
              }}
              className="font-bold text-[#111111] border-b-2 border-[#D4FF3F] hover:opacity-80 transition"
            >
              Activar prueba gratuita
            </a>
          </p>

          {/* Resumen compacto de seguridad visible en móvil/tablet */}
          <div className="mt-6 pt-4 border-t border-[#ECECE7] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11.5px] text-[#6B6B65] lg:hidden">
            <span>Cifrado AES-256</span>
            <span aria-hidden="true">·</span>
            <span>Bóveda AWS S3</span>
            <span aria-hidden="true">·</span>
            <span>CFDI 4.0 y Carta Porte</span>
          </div>
        </div>

        {/* Footer Legal Alineado */}
        <div className="pt-4 border-t border-[#ECECE7] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#6B6B65]">
          <span>© 2026 WiseShips</span>
          <nav className="flex items-center gap-5" aria-label="Legal">
            <button
              type="button"
              onClick={() =>
                onOpenDetail({
                  tag: 'Legal',
                  title: 'Aviso de Privacidad',
                  summary:
                    'WiseShips procesa la información de embarques, clientes y tarifas bajo estrictos acuerdos de confidencialidad y cifrado.',
                  bullets: ['Cifrado AES-256 en reposo', 'Tus tarifas y clientes nunca se comparten'],
                })
              }
              className="hover:text-[#111111] transition bg-transparent border-0 p-0 cursor-pointer text-[12px] text-[#6B6B65]"
            >
              Privacidad
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenDetail({
                  tag: 'Legal',
                  title: 'Términos de Servicio',
                  summary:
                    'Acceso corporativo seguro con mejoras semanales de ingeniería y disponibilidad garantizada del 99.9%.',
                  bullets: ['Propiedad total de tus datos', 'SLA de disponibilidad del 99.9%'],
                })
              }
              className="hover:text-[#111111] transition bg-transparent border-0 p-0 cursor-pointer text-[12px] text-[#6B6B65]"
            >
              Términos
            </button>
          </nav>
        </div>
      </div>

      {/* Columna Derecha: Panel Operativo Logístico WiseShips */}
      <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 p-4 bg-[#FFFFFF]">
        <div className="relative w-full rounded-[24px] overflow-hidden bg-[#0B0E14] text-white border border-slate-800/80 flex flex-col justify-between p-9 xl:p-12 shadow-[0_24px_70px_-28px_rgba(11,14,20,0.45)]">
          <img
            src={IMAGES.portTerminal}
            alt="Terminal portuaria de contenedores WiseShips con operaciones marítimas activas"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/96 via-[#0B0E14]/78 to-[#0B0E14]/52"
            aria-hidden="true"
          />

          {/* Cabecera del Panel */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/12 pb-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4FF3F]">
              WiseShips Forwarder CRM · Torre de Control
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 tabular-nums">
              <ShieldCheck size={14} className="text-[#D4FF3F]" aria-hidden="true" />
              AES-256 · SLA 99.9%
            </span>
          </div>

          {/* Tarjeta Central de Identidad de Espacio Operativo */}
          <div className="relative z-10 my-auto py-8">
            <div className="rounded-2xl border border-white/15 bg-[#0F141D]/92 backdrop-blur-md p-6 max-w-[520px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4FF3F] text-[#111111] text-base font-extrabold tracking-tight tabular-nums">
                    {initials}
                  </span>
                  <div className="min-w-0">
                    <strong className="block text-[15px] font-bold text-white truncate">
                      {displayName || 'Operador Forwarder'}
                    </strong>
                    <span className="block text-[12.5px] text-slate-300 truncate">
                      {email.trim() || 'trafico@tuforwarder.com'}
                    </span>
                  </div>
                </div>

                <span
                  className={`shrink-0 inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-md border ${
                    granted
                      ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                      : isEmailValid && isPasswordReady
                        ? 'border-[#D4FF3F]/40 bg-[#D4FF3F]/15 text-[#D4FF3F]'
                        : 'border-white/15 bg-white/[0.05] text-slate-300'
                  }`}
                >
                  <CheckCircle2 size={12} aria-hidden="true" />
                  {statusLabel}
                </span>
              </div>

              <div className="divide-y divide-white/10 pt-2">
                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-slate-200">
                    <Anchor size={15} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                    Embarques Multimodales
                  </span>
                  <span className="text-[12px] text-slate-400 tabular-nums">FCL · LCL · Aéreo · Terrestre</span>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-slate-200">
                    <FileCheck2 size={15} className="text-sky-300 shrink-0" aria-hidden="true" />
                    Bóveda AWS S3 y VUCEM
                  </span>
                  <span className="text-[12px] text-slate-400 tabular-nums">Master / House BL · Pedimentos</span>
                </div>
                <div className="pt-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-slate-200">
                    <Receipt size={15} className="text-emerald-300 shrink-0" aria-hidden="true" />
                    Facturación SAT 4.0
                  </span>
                  <span className="text-[12px] text-slate-400 tabular-nums">CFDI + Complemento Carta Porte</span>
                </div>
              </div>
            </div>
          </div>

          {/* Métricas Operativas Verificadas */}
          <div className="relative z-10 grid grid-cols-3 gap-6 pt-5 border-t border-white/12 tabular-nums">
            <div>
              <strong className="block text-[22px] font-extrabold text-white leading-none mb-1">+200</strong>
              <span className="text-[12px] text-slate-300">Forwarders y agencias</span>
            </div>
            <div>
              <strong className="block text-[22px] font-extrabold text-[#D4FF3F] leading-none mb-1">8 seg</strong>
              <span className="text-[12px] text-slate-300">Cotización multimodal</span>
            </div>
            <div>
              <strong className="block text-[22px] font-extrabold text-white leading-none mb-1">52 / año</strong>
              <span className="text-[12px] text-slate-300">Mejoras semanales</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
