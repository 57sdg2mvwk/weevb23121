import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { ROUTE_TO_PATH, type RouteId } from '../../data/assets';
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
  const [remember, setRemember] = useState(false);
  const [granted, setGranted] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const displayName = useMemo(() => deriveNameFromEmail(email), [email]);
  const initials = useMemo(() => {
    if (!displayName) return '?';
    const parts = displayName.split(/\s+/);
    return parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : displayName.slice(0, 2).toUpperCase();
  }, [displayName]);

  const isFilled = email.trim().length > 0;
  const isUnlocked = password.length >= 6;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setGranted(false);
      setFeedback({ text: 'Por favor ingresa un correo corporativo válido.', type: 'error' });
      return;
    }
    if (!password) {
      setGranted(false);
      setFeedback({ text: 'Por favor ingresa tu contraseña.', type: 'error' });
      return;
    }
    setGranted(true);
    setFeedback({
      text: `Sesión iniciada como ${cleanEmail}. Cargando tus expedientes activos y reportes…`,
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
          <span className="eyebrow">Acceso al CRM Forwarder</span>
          <h1>
            Bienvenido <span className="serif">de nuevo</span>
          </h1>
          <p className="auth__lead">
            Inicia sesión con tu correo y contraseña para acceder a tus embarques, tarifarios y facturación.
          </p>

          <form id="loginForm" onSubmit={handleSubmit} noValidate>
            <div className="auth__field">
              <label htmlFor="loginEmail">Correo corporativo</label>
              <div className="auth__input">
                <span className="ic" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  id="loginEmail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@tuforwarder.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth__field">
              <div className="auth__label-row">
                <label htmlFor="loginPassword">Contraseña</label>
                <a
                  href="#forgot"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: 'Recuperación de Cuenta',
                      title: 'Restablece tu contraseña de WiseShips',
                      summary:
                        '¿Necesitas un enlace de recuperación en tu bandeja corporativa? Confirma tu correo registrado o solicita asistencia a tu administrador de cuenta.',
                      bullets: [
                        'Envío inmediato de enlace seguro a tu correo corporativo verificado',
                        'Soporte para doble factor y códigos de respaldo del equipo',
                      ],
                    });
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
              <div className="auth__input">
                <span className="ic" aria-hidden="true">
                  <LockKeyhole size={18} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="loginPassword"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tu contraseña"
                  autoComplete="current-password"
                  required
                />
                <button
                  className="auth__eye"
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-controls="loginPassword"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <div className="form-check auth__check">
              <input
                type="checkbox"
                id="loginRemember"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label htmlFor="loginRemember">Mantener sesión iniciada por 30 días</label>
            </div>

            <button className="btn-x btn-x--accent auth__submit" type="submit">
              Iniciar Sesión
              <span className="btn-x__icon">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </button>

            {feedback && (
              <p className={`form-msg is-${feedback.type}`} aria-live="polite">
                {feedback.text}
              </p>
            )}
          </form>

          <p className="auth__switch">
            ¿Nuevo en WiseShips?{' '}
            <a
              href={ROUTE_TO_PATH.signup}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('signup');
              }}
            >
              Crear cuenta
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
                  summary:
                    'WiseShips procesa la información de embarques, clientes y tarifas bajo estrictos acuerdos de confidencialidad y cifrado.',
                  bullets: ['Cifrado AES-256 en reposo', 'Tus tarifas y clientes nunca se comparten'],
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
                  summary: 'Acceso corporativo seguro con mejoras semanales de ingeniería y disponibilidad garantizada del 99.9%.',
                  bullets: ['Propiedad total de tus datos', 'SLA de disponibilidad del 99.9%'],
                });
              }}
            >
              Términos
            </a>
          </nav>
        </div>
      </div>

      {/* Live Access Pass */}
      <div className="auth__panel" aria-hidden="true">
        <span className="auth__word">ACCESO</span>

        <div
          className={`keypass${isFilled ? ' is-filled' : ''}${isUnlocked ? ' is-open' : ''}${granted ? ' is-granted' : ''}`}
        >
          <span className="keypass__strap">
            <span>
              WISESHIPS · PORTAL CLIENTES · WISESHIPS · PORTAL CLIENTES · WISESHIPS · PORTAL CLIENTES · WISESHIPS ·
            </span>
          </span>
          <span className="keypass__clip" />
          <div className="keypass__card">
            <span className="keypass__slot" />
            <div className="keypass__head">
              <span>WiseShips</span>
              <small>Credencial de cliente</small>
            </div>
            <span className="keypass__photo">{initials}</span>
            <b className="keypass__name">{displayName || 'Tu nombre aquí'}</b>
            <span className="keypass__mail">{email.trim() || 'nombre@tuforwarder.com'}</span>
            <dl className="keypass__meta">
              <div>
                <dt>Módulos</dt>
                <dd>Activos</dd>
              </div>
              <div>
                <dt>Ahorro semanal</dt>
                <dd>126h</dd>
              </div>
            </dl>
            <div className="keypass__foot">
              <span className="keypass__code" />
              <span className="keypass__lock">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path className="keypass__shackle" d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                  <rect x="5" y="11" width="14" height="10" rx="3" />
                </svg>
                <span>{isUnlocked ? 'Desbloqueado' : 'Bloqueado'}</span>
              </span>
            </div>
            <span className="keypass__stamp">
              Acceso
              <br />
              concedido
            </span>
          </div>
        </div>

        <span className="auth__note">
          tu credencial se completa al escribir
          <svg viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M56 6C40 4 18 10 8 30M8 30l-2-10M8 30l10-4" />
          </svg>
        </span>

        <span className="auth__chip auth__chip--a">
          <span className="dot" />Expedientes y tracking en vivo
        </span>
        <span className="auth__chip auth__chip--b">
          <span className="ic" aria-hidden="true">
            <ShieldCheck size={15} />
          </span>
          Cifrado de 256 bits
        </span>
      </div>
    </section>
  );
}
