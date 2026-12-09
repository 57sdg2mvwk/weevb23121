import { FormEvent, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Circle,
  Compass,
  Eye,
  EyeOff,
  FileBadge2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  ROUTE_TO_PATH,
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';
import {
  sanitizeRfcInput,
  validateRfcRealtime,
  type TaxPersonType,
} from '../../utils/rfcValidator';
import { BrandLogoMark } from '../Header';
import type { ArticleOrDetail } from '../Modals';
import { AuthKeypassPanel } from './AuthKeypassPanel';

interface SignupPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

const STRENGTH_NAMES = ['Muy corta', 'Débil', 'Regular', 'Buena', 'Fuerte'];

const OPERATION_PROFILES = [
  'Freight Forwarder',
  'Empresa de Inspecciones',
  'Agencia Aduanal',
  'Operador 3PL',
];

export function SignupPage({ onNavigate, onOpenDetail }: SignupPageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [taxType, setTaxType] = useState<TaxPersonType>('moral');
  const [rfc, setRfc] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState(OPERATION_PROFILES[0]);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [granted, setGranted] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const rfcResult = useMemo(() => validateRfcRealtime(rfc, taxType), [rfc, taxType]);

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

  const cleanEmail = email.trim();
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
  const isFilled =
    name.trim().length > 0 ||
    company.trim().length > 0 ||
    cleanEmail.length > 0 ||
    rfcResult.normalized.length > 0;
  const isReady =
    name.trim().length > 1 &&
    rfcResult.isValidStructure &&
    isEmailValid &&
    password.length >= 8;

  const hasRfcFailure =
    rfcResult.normalized.length > 0 &&
    (rfcResult.checks.some((c) => c.state === 'fail') || rfcResult.isGenericSat) &&
    !rfcResult.isValidStructure;

  const handleTaxTypeChange = (nextType: TaxPersonType) => {
    setTaxType(nextType);
    const maxLen = nextType === 'moral' ? 12 : 13;
    setRfc((prev) => sanitizeRfcInput(prev, maxLen));
    if (granted) setGranted(false);
    if (feedback) setFeedback(null);
  };

  const handleRfcChange = (value: string) => {
    const maxLen = taxType === 'moral' ? 12 : 13;
    setRfc(sanitizeRfcInput(value, maxLen));
    if (granted) setGranted(false);
    if (feedback) setFeedback(null);
  };

  const handleFillSampleRfc = () => {
    setRfc(taxType === 'moral' ? 'VCA190415K86' : 'MORA910824H45');
    if (granted) setGranted(false);
    if (feedback) setFeedback(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setGranted(false);
      setFeedback({ text: 'Ingresa tu nombre completo para preparar tu espacio.', type: 'error' });
      return;
    }
    if (taxType === 'moral' && !company.trim()) {
      setGranted(false);
      setFeedback({ text: 'Ingresa la razón social o empresa para Persona Moral.', type: 'error' });
      return;
    }
    if (!rfcResult.normalized) {
      setGranted(false);
      setFeedback({
        text: `Ingresa el RFC de ${taxType === 'moral' ? 'tu empresa (12 caracteres)' : 'contribuyente (13 caracteres)'}.`,
        type: 'error',
      });
      return;
    }
    if (!rfcResult.isValidStructure) {
      setGranted(false);
      setFeedback({ text: `RFC inválido: ${rfcResult.helperMessage}`, type: 'error' });
      return;
    }
    if (!cleanEmail || !isEmailValid) {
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
      text: `¡Cuenta creada, ${name.trim()}! Espacio activo con RFC ${rfcResult.normalized} (${taxType === 'moral' ? 'Persona Moral' : 'Persona Física'}).`,
      type: 'success',
    });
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
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="auth__tab"
              onClick={() => onNavigate('login')}
            >
              Iniciar sesión
            </button>
            <button type="button" role="tab" aria-selected="true" className="auth__tab is-active">
              Crear cuenta
            </button>
          </div>

          <span className="eyebrow">Alta Directa · Validación SAT</span>
          <h1>Digitaliza tu Forwarder</h1>
          <p className="auth__lead">
            Valida el RFC de tu empresa o persona física para activar cotizador, bóveda S3 y CFDI 4.0.
          </p>

          <form id="signupForm" onSubmit={handleSubmit} noValidate>
            <div className="auth__row">
              <div className="auth__field">
                <label htmlFor="signName">Nombre completo</label>
                <div className="auth__input">
                  <span className="ic" aria-hidden="true">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    id="signName"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (granted) setGranted(false);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="Alejandro Morales"
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="auth__field">
                <label htmlFor="signCompany">
                  {taxType === 'moral' ? 'Razón social / Empresa' : 'Empresa o despacho'}
                </label>
                <div className="auth__input">
                  <span className="ic" aria-hidden="true">
                    <Building2 size={16} />
                  </span>
                  <input
                    type="text"
                    id="signCompany"
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      if (granted) setGranted(false);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder={taxType === 'moral' ? 'Vektor Cargo S.A. de C.V.' : 'Consultoría Logística'}
                    autoComplete="organization"
                    required={taxType === 'moral'}
                  />
                </div>
              </div>
            </div>

            {/* Bloque Pro Dedicado: Tipo de Persona + Verificador RFC SAT en Tiempo Real */}
            <div
              className={`auth__rfc-panel${rfcResult.isValidStructure ? ' is-verified' : ''}${
                hasRfcFailure ? ' is-error' : ''
              }`}
            >
              <div className="auth__rfc-head">
                <label htmlFor="signRfc">Régimen y RFC (SAT México)</label>
                <span
                  className={`rfc-status-badge${rfcResult.isValidStructure ? ' is-pass' : ''}${
                    hasRfcFailure ? ' is-fail' : ''
                  }`}
                  aria-live="polite"
                >
                  {rfcResult.isValidStructure ? (
                    <ShieldCheck size={12} aria-hidden="true" />
                  ) : hasRfcFailure ? (
                    <AlertCircle size={12} aria-hidden="true" />
                  ) : (
                    <FileBadge2 size={12} aria-hidden="true" />
                  )}
                  {rfcResult.statusLabel}
                </span>
              </div>

              {/* UI Checks Selector: Persona Moral vs Persona Física */}
              <div className="auth__tax-grid" role="radiogroup" aria-label="Tipo de contribuyente ante el SAT">
                <button
                  type="button"
                  role="radio"
                  aria-checked={taxType === 'moral'}
                  onClick={() => handleTaxTypeChange('moral')}
                  className={`auth__tax-opt${taxType === 'moral' ? ' is-selected' : ''}`}
                >
                  <span className="auth__tax-check" aria-hidden="true">
                    {taxType === 'moral' && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="auth__tax-text">
                    <strong>Persona Moral</strong>
                    <small>Empresa · 12 caracteres</small>
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={taxType === 'fisica'}
                  onClick={() => handleTaxTypeChange('fisica')}
                  className={`auth__tax-opt${taxType === 'fisica' ? ' is-selected' : ''}`}
                >
                  <span className="auth__tax-check" aria-hidden="true">
                    {taxType === 'fisica' && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="auth__tax-text">
                    <strong>Persona Física</strong>
                    <small>Individual · 13 caracteres</small>
                  </span>
                </button>
              </div>

              {/* Input RFC con contador en tiempo real */}
              <div className="auth__input rfc-input">
                <span className="ic" aria-hidden="true">
                  <FileBadge2 size={16} />
                </span>
                <input
                  type="text"
                  id="signRfc"
                  value={rfc}
                  onChange={(e) => handleRfcChange(e.target.value)}
                  placeholder={taxType === 'moral' ? 'VCA190415K86' : 'MORA910824H45'}
                  maxLength={rfcResult.expectedLength}
                  spellCheck={false}
                  autoCapitalize="characters"
                  autoComplete="off"
                  aria-describedby="rfcVerifierPanel"
                  required
                />
                <span
                  className={`rfc-counter${rfcResult.isValidStructure ? ' is-pass' : ''}${
                    hasRfcFailure ? ' is-fail' : ''
                  }`}
                >
                  {rfcResult.normalized.length}/{rfcResult.expectedLength}
                </span>
              </div>

              {/* Verificador SAT Realtime de 4 Reglas */}
              <div className="rfc-verifier" id="rfcVerifierPanel">
                <div className="rfc-checks">
                  {rfcResult.checks.map((item) => (
                    <div
                      key={item.id}
                      className={`rfc-check${item.state !== 'idle' ? ` is-${item.state}` : ''}`}
                    >
                      <span className="rfc-check__left">
                        {item.state === 'pass' ? (
                          <CheckCircle2 size={12} aria-hidden="true" />
                        ) : item.state === 'fail' ? (
                          <AlertCircle size={12} aria-hidden="true" />
                        ) : (
                          <Circle size={11} aria-hidden="true" />
                        )}
                        <span>{item.label}</span>
                      </span>
                      <span className="rfc-check__val">{item.detail}</span>
                    </div>
                  ))}
                </div>

                <div
                  className={`rfc-helper${rfcResult.isValidStructure ? ' is-pass' : ''}${
                    hasRfcFailure ? ' is-fail' : ''
                  }`}
                >
                  <span>{rfcResult.helperMessage}</span>
                  <button type="button" className="rfc-demo-btn" onClick={handleFillSampleRfc}>
                    Probar RFC {taxType === 'moral' ? 'Moral' : 'Físico'}
                  </button>
                </div>
              </div>
            </div>

            <div className="auth__row">
              <div className="auth__field">
                <label htmlFor="signEmail">Correo corporativo</label>
                <div className="auth__input">
                  <span className="ic" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    id="signEmail"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (granted) setGranted(false);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="nombre@empresa.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth__field">
                <label htmlFor="signProfile">Perfil operativo</label>
                <div className="auth__input">
                  <span className="ic" aria-hidden="true">
                    <Compass size={16} />
                  </span>
                  <select id="signProfile" value={profile} onChange={(e) => setProfile(e.target.value)}>
                    {OPERATION_PROFILES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="auth__field">
              <label htmlFor="signPassword">Contraseña</label>
              <div className="auth__input">
                <span className="ic" aria-hidden="true">
                  <LockKeyhole size={16} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signPassword"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (granted) setGranted(false);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="Mínimo 8 caracteres"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  aria-describedby="signStrength"
                />
                <button
                  type="button"
                  className="auth__eye"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-controls="signPassword"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                </button>
              </div>

              <div
                className={`auth__strength${strengthScore > 0 ? ` is-${strengthScore}` : ''}`}
                id="signStrength"
              >
                <div className="auth__bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <small aria-live="polite">
                  {password.length > 0 ? STRENGTH_NAMES[strengthScore] : 'Mín. 8 chars'}
                </small>
              </div>
            </div>

            <div className="form-check auth__check">
              <input
                type="checkbox"
                id="signTerms"
                checked={terms}
                onChange={(e) => {
                  setTerms(e.target.checked);
                  if (feedback) setFeedback(null);
                }}
                required
              />
              <label htmlFor="signTerms">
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
                >
                  Aviso de Privacidad
                </button>
                .
              </label>
            </div>

            <button className="btn-x btn-x--accent auth__submit cursor-pointer" type="submit">
              <span>Activar mi Plataforma</span>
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
                    onClick={() => onNavigate('book-call')}
                    className="mt-2 inline-flex items-center gap-1 text-[12px] font-extrabold text-[#111111] underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Agendar migración guiada desde Excel (45 min) →
                  </button>
                )}
              </div>
            )}
          </form>

          <p className="auth__switch">
            ¿Ya tienes una cuenta activa?{' '}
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
                  summary: 'Políticas de confidencialidad y cifrado protegen toda tu operación logística.',
                  bullets: ['Almacenamiento cifrado', 'Cero uso comercial de tus tarifas'],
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
                  summary: 'Propiedad total de tus registros, actualizaciones semanales y disponibilidad del 99.9%.',
                  bullets: ['Desarrolladores propios en casa', 'SLA de disponibilidad del 99.9%'],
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
        mode="signup"
        initials={initials}
        displayTitle={company.trim() || name.trim()}
        placeholderTitle="Tu Espacio Forwarder"
        displayEmail={cleanEmail}
        rfcDisplay={rfcResult.normalized}
        rfcVerified={rfcResult.isValidStructure}
        metaLeftLabel="Contribuyente"
        metaLeftValue={taxType === 'moral' ? 'Moral · 12' : 'Física · 13'}
        metaRightLabel="Perfil"
        metaRightValue={profile}
        isFilled={isFilled}
        isReady={isReady}
        granted={granted}
      />
    </section>
  );
}
