import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  FileCheck2,
  Globe2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';
import { IMAGES, ROUTE_TO_PATH, type RouteId } from '../../data/assets';
import { BrandLogoMark } from '../Header';
import type { ArticleOrDetail } from '../Modals';

interface SignupPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

const STRENGTH_NAMES = ['Muy corta', 'Débil', 'Regular', 'Buena', 'Fuerte'];
const STRENGTH_BAR_COLORS = [
  'bg-[#E5E5DF]',
  'bg-rose-500',
  'bg-amber-500',
  'bg-[#6A8F00]',
  'bg-emerald-600',
];

const OPERATION_PROFILES = [
  'Freight Forwarder / NVOCC',
  'Empresa de Inspecciones',
  'Agencia Aduanal',
  'Importador / Operador 3PL',
];

export function SignupPage({ onNavigate, onOpenDetail }: SignupPageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState(OPERATION_PROFILES[0]);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [granted, setGranted] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const strengthScore = useMemo(() => {
    if (password.length < 8) return password.length > 0 ? 1 : 0;
    let score = 2;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/\d/.test(password) && (/[^A-Za-z0-9]/.test(password) || password.length >= 12)) score++;
    return Math.min(4, score);
  }, [password]);

  const initials = useMemo(() => {
    const clean = name.trim();
    if (!clean) return 'WS';
    const parts = clean.split(/\s+/);
    return parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : clean.slice(0, 2).toUpperCase();
  }, [name]);

  const isFormReady =
    name.trim().length > 1 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
    password.length >= 8;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setGranted(false);
      setFeedback({ text: 'Ingresa tu nombre completo para preparar el espacio.', type: 'error' });
      return;
    }
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setGranted(false);
      setFeedback({ text: 'Ingresa un correo corporativo válido.', type: 'error' });
      return;
    }
    if (password.length < 8) {
      setGranted(false);
      setFeedback({ text: 'La contraseña debe tener al menos 8 caracteres.', type: 'error' });
      return;
    }
    if (!terms) {
      setGranted(false);
      setFeedback({ text: 'Acepta los Términos de Servicio y el Aviso de Privacidad.', type: 'error' });
      return;
    }
    setGranted(true);
    setFeedback({
      text: `Bienvenido a WiseShips, ${name.trim()}. Tu entorno para ${company.trim() || cleanEmail} está activado.`,
      type: 'success',
    });
  };

  const statusLabel = granted
    ? 'Espacio Activado'
    : isFormReady
      ? 'Listo para activar'
      : 'Configuración inicial';

  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF]">
      {/* Columna Izquierda: Registro Operativo */}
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
        <div className="w-full max-w-[460px] mx-auto my-auto py-7">
          {/* Selector de Pestañas Login / Registro */}
          <div
            className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F3F3EE] border border-[#E5E5E0] mb-6"
            role="tablist"
            aria-label="Cambiar entre acceso y registro"
          >
            <button
              type="button"
              role="tab"
              aria-selected="false"
              onClick={() => onNavigate('login')}
              className="h-10 rounded-lg text-[#5C5C56] hover:text-[#111111] text-[13px] font-semibold transition cursor-pointer whitespace-nowrap"
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="true"
              className="h-10 rounded-lg bg-[#FFFFFF] text-[#111111] text-[13px] font-bold shadow-[0_1px_3px_rgba(17,17,17,0.08)] cursor-pointer whitespace-nowrap"
            >
              Crear Cuenta
            </button>
          </div>

          <p className="m-0 mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B7A00]">
            Alta Directa · Sin Hojas de Excel
          </p>
          <h1 className="m-0 mb-2 text-[1.8rem] sm:text-[2.1rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#111111]">
            Digitaliza tu Forwarder
          </h1>
          <p className="m-0 mb-5 text-[14px] leading-relaxed text-[#5C5C56]">
            Activa tu espacio en 30 segundos para cotizar fletes multimodales, controlar BLs e integrar bóveda S3.
          </p>

          <form id="signupForm" onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {/* Nombre y Empresa alineados en 2 columnas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="signName" className="block text-[13px] font-bold text-[#111111] mb-1.5">
                  Nombre completo
                </label>
                <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#111111]/10 transition">
                  <User size={16} className="text-[#787870] shrink-0" aria-hidden="true" />
                  <input
                    type="text"
                    id="signName"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="Alejandro Morales"
                    autoComplete="name"
                    required
                    className="w-full h-full bg-transparent border-0 text-[13.5px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signCompany" className="block text-[13px] font-bold text-[#111111] mb-1.5">
                  Empresa
                </label>
                <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#111111]/10 transition">
                  <Building2 size={16} className="text-[#787870] shrink-0" aria-hidden="true" />
                  <input
                    type="text"
                    id="signCompany"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Navis Cargo S.A."
                    autoComplete="organization"
                    className="w-full h-full bg-transparent border-0 text-[13.5px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Correo Corporativo y Perfil Operativo alineados */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="signEmail" className="block text-[13px] font-bold text-[#111111] mb-1.5">
                  Correo corporativo
                </label>
                <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#111111]/10 transition">
                  <Mail size={16} className="text-[#787870] shrink-0" aria-hidden="true" />
                  <input
                    type="email"
                    id="signEmail"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="nombre@empresa.com"
                    autoComplete="email"
                    required
                    className="w-full h-full bg-transparent border-0 text-[13.5px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signProfile" className="block text-[13px] font-bold text-[#111111] mb-1.5">
                  Perfil operativo
                </label>
                <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#111111]/10 transition">
                  <Compass size={16} className="text-[#787870] shrink-0" aria-hidden="true" />
                  <select
                    id="signProfile"
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    className="w-full h-full bg-transparent border-0 text-[13px] font-semibold text-[#111111] focus:outline-none cursor-pointer"
                  >
                    {OPERATION_PROFILES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Contraseña e Indicador de Fortaleza */}
            <div>
              <label htmlFor="signPassword" className="block text-[13px] font-bold text-[#111111] mb-1.5">
                Contraseña
              </label>
              <div className="flex items-center gap-2.5 h-11 pl-3.5 pr-1.5 rounded-xl border border-[#DFDFD8] bg-[#F8F8F5] focus-within:bg-[#FFFFFF] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#111111]/10 transition">
                <LockKeyhole size={16} className="text-[#787870] shrink-0" aria-hidden="true" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signPassword"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="Mínimo 8 caracteres"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  aria-describedby="signStrength"
                  className="w-full h-full bg-transparent border-0 text-[13.5px] font-medium text-[#111111] placeholder:text-[#9A9A90] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-controls="signPassword"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#6B6B65] hover:bg-[#ECECE6] hover:text-[#111111] transition cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                </button>
              </div>

              <div className="mt-2 flex items-center gap-3" id="signStrength">
                <div className="grid grid-cols-4 gap-1.5 flex-1" aria-hidden="true">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      className={`h-1.5 rounded-full transition-colors ${
                        strengthScore >= step ? STRENGTH_BAR_COLORS[strengthScore] : 'bg-[#E5E5DF]'
                      }`}
                    />
                  ))}
                </div>
                <small className="min-w-[66px] text-right text-[11.5px] font-bold text-[#6B6B65]" aria-live="polite">
                  {password.length > 0 ? STRENGTH_NAMES[strengthScore] : 'Mín. 8 chars'}
                </small>
              </div>
            </div>

            {/* Términos y Condiciones */}
            <label
              htmlFor="signTerms"
              className="flex items-start gap-2.5 pt-1 text-[12.5px] leading-snug text-[#5C5C56] cursor-pointer"
            >
              <input
                type="checkbox"
                id="signTerms"
                checked={terms}
                onChange={(e) => {
                  setTerms(e.target.checked);
                  if (feedback) setFeedback(null);
                }}
                required
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#CCCCCC] accent-[#111111] cursor-pointer"
              />
              <span>
                Acepto los{' '}
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: 'Legal',
                      title: 'Términos de Servicio',
                      summary:
                        'Acceso corporativo de prueba con respaldo operativo, desarrolladores propios y actualizaciones cada semana.',
                      bullets: [
                        'Propiedad total sobre tu base de datos y embarques',
                        'Migración guiada desde Excel y módulos a tu medida',
                      ],
                    })
                  }
                  className="font-bold text-[#111111] underline bg-transparent border-0 p-0 cursor-pointer"
                >
                  Términos
                </button>{' '}
                y el{' '}
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: 'Legal',
                      title: 'Aviso de Privacidad',
                      summary: 'Estricta privacidad y confidencialidad de tus tarifas, clientes y pedimentos.',
                      bullets: ['Cifrado AES-256 en reposo', 'Controles de auditoría y permisos por rol'],
                    })
                  }
                  className="font-bold text-[#111111] underline bg-transparent border-0 p-0 cursor-pointer"
                >
                  Aviso de Privacidad
                </button>
                .
              </span>
            </label>

            {/* Botón Principal */}
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#111111] hover:bg-[#1F1F1F] text-white font-bold text-[14px] pl-5 pr-2 flex items-center justify-between transition shadow-[0_10px_24px_-12px_rgba(17,17,17,0.45)] cursor-pointer"
            >
              <span>Activar mi Plataforma Hoy</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4FF3F] text-[#111111]">
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </button>

            {/* Feedback de Registro */}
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
                      onClick={() => onNavigate('book-call')}
                      className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#111111] underline bg-transparent border-0 p-0 cursor-pointer"
                    >
                      Agendar migración guiada desde Excel (45 min) →
                    </button>
                  )}
                </div>
              </div>
            )}
          </form>

          <p className="m-0 mt-5 text-center text-[13.5px] text-[#5C5C56]">
            ¿Ya tienes una cuenta activa?{' '}
            <a
              href={ROUTE_TO_PATH.login}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('login');
              }}
              className="font-bold text-[#111111] border-b-2 border-[#D4FF3F] hover:opacity-80 transition"
            >
              Iniciar sesión
            </a>
          </p>

          {/* Resumen compacto de beneficios visible en móvil/tablet */}
          <div className="mt-5 pt-4 border-t border-[#ECECE7] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11.5px] text-[#6B6B65] lg:hidden">
            <span>Onboarding asistido</span>
            <span aria-hidden="true">·</span>
            <span>Control multimodal</span>
            <span aria-hidden="true">·</span>
            <span>Mejoras semanales</span>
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
                  summary: 'Políticas de confidencialidad y cifrado protegen toda tu operación logística.',
                  bullets: ['Almacenamiento cifrado', 'Cero uso comercial de tus tarifas'],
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
                  summary: 'Propiedad total de tus registros, actualizaciones semanales y disponibilidad del 99.9%.',
                  bullets: ['Desarrolladores propios en casa', 'SLA de disponibilidad del 99.9%'],
                })
              }
              className="hover:text-[#111111] transition bg-transparent border-0 p-0 cursor-pointer text-[12px] text-[#6B6B65]"
            >
              Términos
            </button>
          </nav>
        </div>
      </div>

      {/* Columna Derecha: Vista Previa del Nuevo Espacio Logístico */}
      <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 p-4 bg-[#FFFFFF]">
        <div className="relative w-full rounded-[24px] overflow-hidden bg-[#0B0E14] text-white border border-slate-800/80 flex flex-col justify-between p-9 xl:p-12 shadow-[0_24px_70px_-28px_rgba(11,14,20,0.45)]">
          <img
            src={IMAGES.controlTower}
            alt="Torre de control operativa WiseShips para monitoreo logístico multimodal"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/96 via-[#0B0E14]/80 to-[#0B0E14]/52"
            aria-hidden="true"
          />

          {/* Cabecera del Panel */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/12 pb-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4FF3F]">
              Nuevo Entorno · WiseShips Logistics CRM
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 tabular-nums">
              <ShieldCheck size={14} className="text-[#D4FF3F]" aria-hidden="true" />
              Migración Guiada Incluida
            </span>
          </div>

          {/* Tarjeta Central de Configuración en Tiempo Real */}
          <div className="relative z-10 my-auto py-8">
            <div className="rounded-2xl border border-white/15 bg-[#0F141D]/92 backdrop-blur-md p-6 max-w-[540px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4FF3F] text-[#111111] text-base font-extrabold tracking-tight tabular-nums">
                    {initials}
                  </span>
                  <div className="min-w-0">
                    <strong className="block text-[15px] font-bold text-white truncate">
                      {company.trim() || name.trim() || 'Tu Espacio Forwarder'}
                    </strong>
                    <span className="block text-[12.5px] text-slate-300 truncate">{profile}</span>
                  </div>
                </div>

                <span
                  className={`shrink-0 inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-md border ${
                    granted
                      ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                      : isFormReady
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
                    <Globe2 size={15} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                    Tracking Link sin Contraseña
                  </span>
                  <span className="text-[12px] text-slate-400 tabular-nums">Marca de tu empresa 24/7</span>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-slate-200">
                    <FileCheck2 size={15} className="text-sky-300 shrink-0" aria-hidden="true" />
                    Cotizador y Expedientes S3
                  </span>
                  <span className="text-[12px] text-slate-400 tabular-nums">FCL · LCL · Aéreo · Terrestre</span>
                </div>
                <div className="pt-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-slate-200">
                    <CheckCircle2 size={15} className="text-emerald-300 shrink-0" aria-hidden="true" />
                    Desarrolladores Propios
                  </span>
                  <span className="text-[12px] text-slate-400 tabular-nums">Actualizaciones semanales</span>
                </div>
              </div>
            </div>
          </div>

          {/* Métricas Operativas Verificadas */}
          <div className="relative z-10 grid grid-cols-3 gap-6 pt-5 border-t border-white/12 tabular-nums">
            <div>
              <strong className="block text-[22px] font-extrabold text-white leading-none mb-1">+28 h</strong>
              <span className="text-[12px] text-slate-300">Ahorro por coordinador</span>
            </div>
            <div>
              <strong className="block text-[22px] font-extrabold text-[#D4FF3F] leading-none mb-1">100%</strong>
              <span className="text-[12px] text-slate-300">Trazabilidad BL y CFDI</span>
            </div>
            <div>
              <strong className="block text-[22px] font-extrabold text-white leading-none mb-1">30 seg</strong>
              <span className="text-[12px] text-slate-300">Activación de cuenta</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
