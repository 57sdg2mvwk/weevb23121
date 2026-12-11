import { FormEvent, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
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
  const { lang, setLang, tr } = useLanguage();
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
      setFeedback({
        text: tr(
          'Ingresa un correo corporativo válido (ej. trafico@tuforwarder.com).',
          'Enter a valid corporate email address (e.g. ops@yourforwarder.com).'
        ),
        type: 'error',
      });
      return;
    }
    if (!password) {
      setGranted(false);
      setFeedback({
        text: tr('Ingresa tu contraseña para acceder al portal.', 'Enter your password to access the portal.'),
        type: 'error',
      });
      return;
    }
    setGranted(true);
    setFeedback({
      text: tr(
        `Acceso verificado para ${cleanEmail}. Tu Torre de Control y expedientes están listos.`,
        `Verified access for ${cleanEmail}. Your Control Tower and files are ready.`
      ),
      type: 'success',
    });
  };

  const handleFillDemo = () => {
    setEmail('demo@wiseships.com');
    setPassword('WiseShips2026!');
    setGranted(false);
    setFeedback(null);
  };

  return (
    <section className="auth">
      <div className="auth__side">
        <div className="auth__top">
          <a
            aria-label={tr('Inicio de WiseShips', 'WiseShips Home')}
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

          <div className="flex items-center gap-3">
            <div
              className="inline-flex items-center rounded-full border border-[#DCDCD4] bg-white p-0.5 text-[11px] font-bold"
              role="group"
              aria-label={tr('Cambiar idioma', 'Switch language')}
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`rounded-full px-2.5 py-1 border-0 cursor-pointer transition ${
                  lang === 'es' ? 'bg-[#111111] text-[#D4FF3F]' : 'bg-transparent text-[#5C5C56]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-2.5 py-1 border-0 cursor-pointer transition ${
                  lang === 'en' ? 'bg-[#111111] text-[#D4FF3F]' : 'bg-transparent text-[#5C5C56]'
                }`}
              >
                EN
              </button>
            </div>

            <a
              className="link-x whitespace-nowrap shrink-0"
              href={ROUTE_TO_PATH['home-1']}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home-1');
              }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {tr('Volver al inicio', 'Back to home')}
            </a>
          </div>
        </div>

        <div className="auth__box">
          <div
            className="auth__tabs"
            role="tablist"
            aria-label={tr('Cambiar entre iniciar sesión y crear cuenta', 'Switch between sign in and sign up')}
          >
            <button type="button" role="tab" aria-selected="true" className="auth__tab is-active">
              {tr('Iniciar sesión', 'Sign in')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="auth__tab"
              onClick={() => onNavigate('signup')}
            >
              {tr('Crear cuenta', 'Create account')}
            </button>
          </div>

          <span className="eyebrow">{tr('Portal Operativo', 'Operations Portal')}</span>
          <h1>{tr('Bienvenido de nuevo', 'Welcome back')}</h1>
          <p className="auth__lead">
            {tr(
              'Accede con tu correo electrónico y contraseña para gestionar embarques, tarifarios y CFDI 4.0.',
              'Sign in with your email and password to manage shipments, rate sheets, and CFDI 4.0.'
            )}
          </p>

          <form id="loginForm" onSubmit={handleSubmit} noValidate>
            <div className="auth__field">
              <label htmlFor="loginEmail">{tr('Correo electrónico', 'Work email')}</label>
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
                  placeholder={tr('trafico@tuforwarder.com', 'ops@yourforwarder.com')}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth__field">
              <div className="auth__label-row">
                <label htmlFor="loginPassword">{tr('Contraseña', 'Password')}</label>
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: tr('Recuperación de Acceso', 'Access Recovery'),
                      title: tr('Restablece tu contraseña de WiseShips', 'Reset your WiseShips password'),
                      summary: tr(
                        'Confirma tu correo corporativo con tu administrador o contáctanos por WhatsApp soporte para restablecer tu acceso de inmediato.',
                        'Confirm your work email with your workspace admin or reach out via WhatsApp support to restore access immediately.'
                      ),
                      bullets: [
                        tr(
                          'Envío inmediato de enlace seguro a tu correo registrado',
                          'Immediate secure reset link sent to your registered email'
                        ),
                        `${tr('Soporte directo por WhatsApp', 'Direct WhatsApp support')}: ${WHATSAPP_SUPPORT_DISPLAY}`,
                      ],
                    })
                  }
                >
                  {tr('¿Olvidaste tu contraseña?', 'Forgot password?')}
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
                  placeholder={tr('Tu contraseña', 'Your password')}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="auth__eye"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-controls="loginPassword"
                  aria-label={
                    showPassword
                      ? tr('Ocultar contraseña', 'Hide password')
                      : tr('Mostrar contraseña', 'Show password')
                  }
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
                <label htmlFor="loginRemember">{tr('Mantener sesión por 30 días', 'Keep me signed in for 30 days')}</label>
              </div>

              <button type="button" className="auth__demo" onClick={handleFillDemo}>
                {tr('Autocompletar demo', 'Autofill demo')}
              </button>
            </div>

            <button className="btn-x btn-x--accent auth__submit cursor-pointer" type="submit">
              <span>{tr('Iniciar Sesión', 'Sign In')}</span>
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
                    {tr('Ir a la Torre de Control en vivo →', 'Go to Live Control Tower →')}
                  </button>
                )}
              </div>
            )}
          </form>

          <p className="auth__switch">
            {tr('¿Tu forwarder aún no tiene cuenta?', "Don't have a forwarder workspace yet?")}{' '}
            <a
              href={ROUTE_TO_PATH.signup}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('signup');
              }}
            >
              {tr('Crear cuenta gratis', 'Create free account')}
            </a>
          </p>
        </div>

        <div className="auth__foot">
          <span>© 2026 WiseShips</span>
          <nav aria-label={tr('Legal y soporte', 'Legal and support')}>
            <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp {WHATSAPP_SUPPORT_DISPLAY}
            </a>
            <button
              type="button"
              onClick={() =>
                onOpenDetail({
                  tag: 'Legal',
                  title: tr('Aviso de Privacidad', 'Privacy Notice'),
                  summary: tr(
                    'WiseShips procesa la información de embarques, clientes y tarifas bajo estrictos acuerdos de confidencialidad y cifrado.',
                    'WiseShips processes shipment, customer, and rate-sheet data under strict confidentiality and encryption controls.'
                  ),
                  bullets: [
                    tr('Cifrado AES-256 en reposo', 'AES-256 encryption at rest'),
                    tr('Tus tarifas y clientes nunca se comparten', 'Your rate sheets and accounts are never shared'),
                  ],
                })
              }
              className="bg-transparent border-0 p-0 cursor-pointer text-[inherit] text-[var(--muted)]"
            >
              {tr('Privacidad', 'Privacy')}
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenDetail({
                  tag: 'Legal',
                  title: tr('Términos de Servicio', 'Terms of Service'),
                  summary: tr(
                    'Acceso corporativo seguro con mejoras continuas de ingeniería y respaldo en infraestructura AWS.',
                    'Secure corporate access with continuous engineering updates and AWS infrastructure redundancy.'
                  ),
                  bullets: [
                    tr('Propiedad total de tus datos', 'Full ownership of your data'),
                    tr(
                      'Infraestructura en la nube AWS con respaldo cifrado',
                      'AWS cloud infrastructure with encrypted backups'
                    ),
                  ],
                })
              }
              className="bg-transparent border-0 p-0 cursor-pointer text-[inherit] text-[var(--muted)]"
            >
              {tr('Términos', 'Terms')}
            </button>
          </nav>
        </div>
      </div>

      <AuthKeypassPanel
        mode="login"
        initials={initials}
        displayTitle={displayName}
        placeholderTitle={tr('Operador Forwarder', 'Forwarder Operator')}
        displayEmail={cleanEmail}
        metaLeftLabel={tr('Acceso', 'Access')}
        metaLeftValue={tr('Correo + Clave', 'Email + Pass')}
        metaRightLabel={tr('Estado', 'Status')}
        metaRightValue={
          granted ? tr('Sesión activa', 'Session active') : isReady ? tr('Listo', 'Ready') : tr('En espera', 'Standby')
        }
        isFilled={isFilled}
        isReady={isReady}
        granted={granted}
      />
    </section>
  );
}
