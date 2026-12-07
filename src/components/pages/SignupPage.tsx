import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
} from 'lucide-react';
import { ROUTE_TO_PATH, type RouteId } from '../../data/assets';
import { BrandLogoMark } from '../Header';
import type { ArticleOrDetail } from '../Modals';

interface SignupPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

const STRENGTH_NAMES = ['Muy corta', 'Débil', 'Regular', 'Buena', 'Fuerte'];

export function SignupPage({ onNavigate, onOpenDetail }: SignupPageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [granted, setGranted] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const strengthScore = useMemo(() => {
    if (password.length < 8) return 0;
    let score = 1;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password) || password.length >= 14) score++;
    return score;
  }, [password]);

  const initials = useMemo(() => {
    const clean = name.trim();
    if (!clean) return '?';
    const parts = clean.split(/\s+/);
    return parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : clean.slice(0, 2).toUpperCase();
  }, [name]);

  const isFilled = name.trim().length > 0 || company.trim().length > 0 || email.trim().length > 0;
  const isSecured = password.length >= 8;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setGranted(false);
      setFeedback({ text: 'Por favor ingresa tu nombre completo.', type: 'error' });
      return;
    }
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setGranted(false);
      setFeedback({ text: 'Por favor ingresa un correo corporativo válido.', type: 'error' });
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
      text: `¡Bienvenido a WiseShips, ${name.trim()}! Tu espacio operativo para ${company.trim() || cleanEmail} está listo.`,
      type: 'success',
    });
  };

  return (
    <section className="auth">
      <div className="auth__side">
        <div className="auth__top">
          <a
            aria-label="Inicio de WiseShips"
            className="brand"
            href={ROUTE_TO_PATH['home-1']}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home-1');
            }}
          >
            <BrandLogoMark /> WiseShips
          </a>
          <a
            className="link-x"
            href={ROUTE_TO_PATH['home-1']}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home-1');
            }}
          >
            <span className="ic" aria-hidden="true">
              <ArrowLeft size={16} />
            </span>
            Volver al sitio web
          </a>
        </div>

        <div className="auth__box">
          <span className="eyebrow">Acceso Directo · Plataforma Logística Forwarder</span>
          <h1>
            Digitaliza tu <span className="serif">Forwarder</span>
          </h1>
          <p className="auth__lead">
            Deja de perder cotizaciones, tiempo de tráfico y clientes en Excel. Activa tu espacio operativo en 30 segundos
            y comienza a controlar embarques, contenedores e inspecciones en vivo.
          </p>

          <ul className="mb-5 grid gap-1.5 text-xs text-[#4A4A44]">
            <li className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 shrink-0" aria-hidden="true" />
              Cotizador multimodal + tablero de embarques y contenedores en vivo
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 shrink-0" aria-hidden="true" />
              Enlaces públicos de tracking para tus clientes sin contraseña
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 shrink-0" aria-hidden="true" />
              Bóveda S3 + CFDI 4.0 + desarrolladores propios con mejoras semanales
            </li>
          </ul>

          <form id="signupForm" onSubmit={handleSubmit} noValidate>
            <div className="auth__row">
              <div className="auth__field">
                <label htmlFor="signName">Nombre completo</label>
                <div className="auth__input">
                  <span className="ic" aria-hidden="true">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    id="signName"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alejandro Morales"
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="auth__field">
                <label htmlFor="signCompany">Empresa (Forwarder o Inspecciones)</label>
                <div className="auth__input">
                  <span className="ic" aria-hidden="true">
                    <Building2 size={18} />
                  </span>
                  <input
                    type="text"
                    id="signCompany"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Logística Global S.A."
                    autoComplete="organization"
                  />
                </div>
              </div>
            </div>

            <div className="auth__field">
              <label htmlFor="signEmail">Correo corporativo</label>
              <div className="auth__input">
                <span className="ic" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  id="signEmail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@tuforwarder.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth__field">
              <label htmlFor="signPassword">Contraseña</label>
              <div className="auth__input">
                <span className="ic" aria-hidden="true">
                  <LockKeyhole size={18} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signPassword"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  aria-describedby="signStrength"
                />
                <button
                  className="auth__eye"
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-controls="signPassword"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              <div
                className={`auth__strength${strengthScore > 0 ? ` is-${strengthScore}` : ''}`}
                id="signStrength"
              >
                <span className="auth__bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <small aria-live="polite">{password.length > 0 ? STRENGTH_NAMES[strengthScore] : ''}</small>
              </div>
            </div>

            <div className="form-check auth__check">
              <input
                type="checkbox"
                id="signTerms"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                required
              />
              <label htmlFor="signTerms">
                Acepto los{' '}
                <a
                  href="#terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: 'Legal',
                      title: 'Términos de Servicio',
                      summary: 'Acceso corporativo de prueba con respaldo operativo, desarrolladores propios y actualizaciones cada semana.',
                      bullets: ['Propiedad total sobre tu base de datos y embarques', 'Migración guiada desde Excel y módulos a tu medida'],
                    });
                  }}
                >
                  Términos
                </a>{' '}
                y el{' '}
                <a
                  href="#privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: 'Legal',
                      title: 'Aviso de Privacidad',
                      summary: 'Estricta privacidad y confidencialidad de tus tarifas, clientes y pedimentos.',
                      bullets: ['Cifrado AES-256 en reposo', 'Controles de auditoría y permisos por rol'],
                    });
                  }}
                >
                  Aviso de Privacidad
                </a>
              </label>
            </div>

            <button className="btn-x btn-x--accent auth__submit" type="submit">
              Activar mi Plataforma Hoy
              <span className="btn-x__icon">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </button>

            {feedback && (
              <div className="mt-3 space-y-2">
                <p className={`form-msg is-${feedback.type}`} aria-live="polite">
                  {feedback.text}
                </p>
                {granted && (
                  <button
                    type="button"
                    onClick={() => onNavigate('book-call')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] underline cursor-pointer bg-transparent border-0 p-0"
                  >
                    Agendar migración guiada desde Excel (30 min) →
                  </button>
                )}
              </div>
            )}
          </form>

          <p className="auth__switch">
            ¿Ya tienes cuenta?{' '}
            <a
              href={ROUTE_TO_PATH.login}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('login');
              }}
            >
              Iniciar sesión
            </a>
          </p>
        </div>

        <div className="auth__foot">
          <span>© 2026 WiseShips</span>
          <nav aria-label="Legal">
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                onOpenDetail({
                  tag: 'Legal',
                  title: 'Aviso de Privacidad',
                  summary: 'Políticas de confidencialidad y cifrado protegen toda tu operación logística.',
                  bullets: ['Almacenamiento cifrado', 'Cero uso comercial de tus tarifas'],
                });
              }}
            >
              Privacidad
            </a>
            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault();
                onOpenDetail({
                  tag: 'Legal',
                  title: 'Términos de Servicio',
                  summary: 'Propiedad total de tus registros, actualizaciones semanales y disponibilidad del 99.9%.',
                  bullets: ['Desarrolladores propios en casa', 'SLA de disponibilidad del 99.9%'],
                });
              }}
            >
              Términos
            </a>
          </nav>
        </div>
      </div>

      {/* Live New Client Pass */}
      <div className="auth__panel" aria-hidden="true">
        <span className="auth__word auth__word--long">BIENVENIDO</span>

        <div
          className={`keypass keypass--new${isFilled ? ' is-filled' : ''}${isSecured ? ' is-open' : ''}${granted ? ' is-granted' : ''}`}
        >
          <span className="keypass__strap">
            <span>
              WISESHIPS · NUEVO CLIENTE · WISESHIPS · NUEVO CLIENTE · WISESHIPS · NUEVO CLIENTE · WISESHIPS ·
            </span>
          </span>
          <span className="keypass__clip" />
          <div className="keypass__card">
            <span className="keypass__slot" />
            <div className="keypass__head">
              <span>WiseShips</span>
              <small>Nuevo cliente</small>
            </div>
            <span className="keypass__photo">{initials}</span>
            <b className="keypass__name">{name.trim() || 'Tu nombre aquí'}</b>
            <span className="keypass__mail">{company.trim() || 'Tu empresa'}</span>
            <dl className="keypass__meta">
              <div>
                <dt>Acceso</dt>
                <dd>Prueba Activa</dd>
              </div>
              <div>
                <dt>Mejoras</dt>
                <dd>Cada semana</dd>
              </div>
            </dl>
            <div className="keypass__foot">
              <span className="keypass__code" />
              <span className="keypass__lock">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path className="keypass__shackle" d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                  <rect x="5" y="11" width="14" height="10" rx="3" />
                </svg>
                <span>{isSecured ? 'Protegida' : 'Sin definir'}</span>
              </span>
            </div>
            <span className="keypass__stamp">
              Bienvenido
              <br />
              a bordo
            </span>
          </div>
        </div>

        <span className="auth__note">
          generamos tu acceso al escribir
          <svg viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M56 6C40 4 18 10 8 30M8 30l-2-10M8 30l10-4" />
          </svg>
        </span>

        <span className="auth__chip auth__chip--a">
          <span className="ic" aria-hidden="true">
            <CheckCircle2 size={15} />
          </span>
          Onboarding asistido
        </span>
        <span className="auth__chip auth__chip--b">
          <span className="ic" aria-hidden="true">
            <CheckCircle2 size={15} />
          </span>
          Control multimodal
        </span>
      </div>
    </section>
  );
}
