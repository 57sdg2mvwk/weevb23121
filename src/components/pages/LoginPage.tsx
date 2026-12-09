import { FormEvent, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import {
  ROUTE_TO_PATH,
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import { BrandLogoMark } from '../Header';
import type { ArticleOrDetail } from '../Modals';
import { AuthKeypassPanel } from './AuthKeypassPanel';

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

  const cleanEmail = email.trim();
  const displayName = useMemo(() => deriveNameFromEmail(cleanEmail), [cleanEmail]);

  const initials = useMemo(() => {
    if (!displayName) return 'WS';
    const parts = displayName.split(/\s+/);
    return parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : displayName.slice(0, 2).toUpperCase();
  }, [displayName]);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
  const isPasswordReady = password.length >= 6;
  const isFilled = cleanEmail.length > 0;
  const isReady = isEmailValid && isPasswordReady;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cleanEmail || !isEmailValid) {
      setGranted(false);
      setFeedback({ text: 'Ingresa un correo corporativo válido (ej. trafico@tuforwarder.com).', type: 'error' });
      return;
    }
    if (!password) {
      setGranted(false);
      setFeedback({ text: 'Ingresa tu contraseña para acceder al portal.', type: 'error' });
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

  return (
    <section className="auth">
      <div className="auth__side">
        <div className="auth__top">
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
            className="link-x whitespace-nowrap shrink-0"
            href={ROUTE_TO_PATH['home-1']}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home-1');
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al inicio
          </a>
        </div>

        <div className="auth__box">
          <div className="auth__tabs" role="tablist" aria-label="Cambiar entre iniciar sesión y crear cuenta">
            <button type="button" role="tab" aria-selected="true" className="auth__tab is-active">
              Iniciar sesión
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="auth__tab"
              onClick={() => onNavigate('signup')}
            >
              Crear cuenta
            </button>
          </div>

          <span className="eyebrow">Portal Operativo</span>
          <h1>Bienvenido de nuevo</h1>
          <p className="auth__lead">
            Accede con tu correo electrónico y contraseña para gestionar embarques, tarifarios y CFDI 4.0.
          </p>

          <form id="loginForm" onSubmit={handleSubmit} noValidate>
            <div className="auth__field">
              <label htmlFor="loginEmail">Correo electrónico</label>
              <div className="auth__input">
                <span className="ic" aria-hidden="true">
                  <Mail size={17} />
                </span>
                <input
                  type="email"
                  id="loginEmail"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (granted) setGranted(false);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="trafico@tuforwarder.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth__field">
              <div className="auth__label-row">
                <label htmlFor="loginPassword">Contraseña</label>
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: 'Recuperación de Acceso',
                      title: 'Restablece tu contraseña de WiseShips',
                      summary:
                        'Confirma tu correo corporativo con tu administrador o contáctanos por WhatsApp soporte para restablecer tu acceso de inmediato.',
                      bullets: [
                        'Envío inmediato de enlace seguro a tu correo registrado',
                        `Soporte directo por WhatsApp: ${WHATSAPP_SUPPORT_DISPLAY}`,
                      ],
                    })
                  }
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="auth__input">
                <span className="ic" aria-hidden="true">
                  <LockKeyhole size={17} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="loginPassword"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (granted) setGranted(false);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="Tu contraseña"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="auth__eye"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-controls="loginPassword"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <div className="auth__aux">
              <div className="form-check">
                <input
                  type="checkbox"
                  id="loginRemember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <label htmlFor="loginRemember">Mantener sesión por 30 días</label>
              </div>

              <button type="button" className="auth__demo" onClick={handleFillDemo}>
                Autocompletar demo
              </button>
            </div>

            <button className="btn-x btn-x--accent auth__submit cursor-pointer" type="submit">
              <span>Iniciar Sesión</span>
              <span className="btn-x__icon">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </button>

            {feedback && (
              <div className={`form-msg is-${feedback.type}`} aria-live="polite">
                <p className="m-0">{feedback.text}</p>
                {granted && (
                  <button
                    type="button"
                    onClick={() => onNavigate('home-1', 'live-platform')}
                    className="mt-2 inline-flex items-center gap-1 text-[12px] font-extrabold text-[#111111] underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Ir a la Torre de Control en vivo →
                  </button>
                )}
              </div>
            )}
          </form>

          <p className="auth__switch">
            ¿Tu forwarder aún no tiene cuenta?{' '}
            <a
              href={ROUTE_TO_PATH.signup}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('signup');
              }}
            >
              Crear cuenta gratis
            </a>
          </p>
        </div>

        <div className="auth__foot">
          <span>© 2026 WiseShips</span>
          <nav aria-label="Legal y soporte">
            <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp {WHATSAPP_SUPPORT_DISPLAY}
            </a>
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
              className="bg-transparent border-0 p-0 cursor-pointer text-[inherit] text-[var(--muted)]"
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
              className="bg-transparent border-0 p-0 cursor-pointer text-[inherit] text-[var(--muted)]"
            >
              Términos
            </button>
          </nav>
        </div>
      </div>

      <AuthKeypassPanel
        mode="login"
        initials={initials}
        displayTitle={displayName}
        placeholderTitle="Operador Forwarder"
        displayEmail={cleanEmail}
        metaLeftLabel="Acceso"
        metaLeftValue="Correo + Clave"
        metaRightLabel="Estado"
        metaRightValue={granted ? 'Sesión activa' : isReady ? 'Listo' : 'En espera'}
        isFilled={isFilled}
        isReady={isReady}
        granted={granted}
      />
    </section>
  );
}
