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
import { useLanguage } from '../../context/LanguageContext';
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

export function SignupPage({ onNavigate, onOpenDetail }: SignupPageProps) {
  const { lang, setLang, tr } = useLanguage();

  const strengthNames = useMemo(
    () =>
      lang === 'en'
        ? ['Too short', 'Weak', 'Fair', 'Good', 'Strong']
        : ['Muy corta', 'Débil', 'Regular', 'Buena', 'Fuerte'],
    [lang]
  );

  const operationProfiles = useMemo(
    () => [
      { value: 'Freight Forwarder', label: tr('Freight Forwarder', 'Freight Forwarder') },
      { value: 'Empresa de Inspecciones', label: tr('Empresa de Inspecciones', 'Cargo Inspection Firm') },
      { value: 'Agencia Aduanal', label: tr('Agencia Aduanal', 'Customs Brokerage') },
      { value: 'Operador 3PL', label: tr('Operador 3PL', '3PL / Warehouse Operator') },
    ],
    [lang, tr]
  );

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [taxType, setTaxType] = useState<TaxPersonType>('moral');
  const [rfc, setRfc] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState('Freight Forwarder');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [granted, setGranted] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const rfcResult = useMemo(() => validateRfcRealtime(rfc, taxType, lang), [rfc, taxType, lang]);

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
      setFeedback({
        text: tr('Ingresa tu nombre completo para preparar tu espacio.', 'Enter your full name to prepare your workspace.'),
        type: 'error',
      });
      return;
    }
    if (taxType === 'moral' && !company.trim()) {
      setGranted(false);
      setFeedback({
        text: tr('Ingresa la razón social o empresa para Persona Moral.', 'Enter the legal entity name for your company.'),
        type: 'error',
      });
      return;
    }
    if (!rfcResult.normalized) {
      setGranted(false);
      setFeedback({
        text: tr(
          `Ingresa el RFC de ${taxType === 'moral' ? 'tu empresa (12 caracteres)' : 'contribuyente (13 caracteres)'}.`,
          `Enter the ${taxType === 'moral' ? 'company tax RFC (12 characters)' : 'individual RFC (13 characters)'}.`
        ),
        type: 'error',
      });
      return;
    }
    if (!rfcResult.isValidStructure) {
      setGranted(false);
      setFeedback({ text: `${tr('RFC inválido', 'Invalid RFC')}: ${rfcResult.helperMessage}`, type: 'error' });
      return;
    }
    if (!cleanEmail || !isEmailValid) {
      setGranted(false);
      setFeedback({
        text: tr('Ingresa un correo corporativo válido.', 'Enter a valid corporate email address.'),
        type: 'error',
      });
      return;
    }
    if (password.length < 8) {
      setGranted(false);
      setFeedback({
        text: tr('La contraseña debe tener al menos 8 caracteres.', 'Password must be at least 8 characters long.'),
        type: 'error',
      });
      return;
    }
    if (!terms) {
      setGranted(false);
      setFeedback({
        text: tr('Acepta los Términos de Servicio y el Aviso de Privacidad.', 'Accept the Terms of Service and Privacy Notice.'),
        type: 'error',
      });
      return;
    }
    setGranted(true);
    setFeedback({
      text: tr(
        `¡Cuenta creada, ${name.trim()}! Espacio activo con RFC ${rfcResult.normalized} (${taxType === 'moral' ? 'Persona Moral' : 'Persona Física'}).`,
        `Workspace created, ${name.trim()}! Active tenant with RFC ${rfcResult.normalized} (${taxType === 'moral' ? 'Legal Entity' : 'Individual'}).`
      ),
      type: 'success',
    });
  };

  const activeProfileLabel = operationProfiles.find((p) => p.value === profile)?.label ?? profile;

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
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="auth__tab"
              onClick={() => onNavigate('login')}
            >
              {tr('Iniciar sesión', 'Sign in')}
            </button>
            <button type="button" role="tab" aria-selected="true" className="auth__tab is-active">
              {tr('Crear cuenta', 'Create account')}
            </button>
          </div>

          <span className="eyebrow">{tr('Alta Directa · Validación SAT', 'Direct Onboarding · SAT Validation')}</span>
          <h1>{tr('Digitaliza tu Forwarder', 'Digitize Your Forwarder')}</h1>
          <p className="auth__lead">
            {tr(
              'Valida el RFC de tu empresa o persona física para activar cotizador, bóveda S3 y CFDI 4.0.',
              'Validate your company or individual RFC to activate the quoting engine, AWS S3 vault, and CFDI 4.0.'
            )}
          </p>

          <form id="signupForm" onSubmit={handleSubmit} noValidate>
            <div className="auth__row">
              <div className="auth__field">
                <label htmlFor="signName">{tr('Nombre completo', 'Full name')}</label>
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
                  {taxType === 'moral'
                    ? tr('Razón social / Empresa', 'Legal Entity / Company')
                    : tr('Empresa o despacho', 'Company or practice')}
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
                    placeholder={
                      taxType === 'moral'
                        ? tr('Logística Ejemplo S.A. de C.V.', 'Logistics Example Corp.')
                        : tr('Consultoría Logística', 'Logistics Advisory')
                    }
                    autoComplete="organization"
                    required={taxType === 'moral'}
                  />
                </div>
              </div>
            </div>

            <div
              className={`auth__rfc-panel${rfcResult.isValidStructure ? ' is-verified' : ''}${
                hasRfcFailure ? ' is-error' : ''
              }`}
            >
              <div className="auth__rfc-head">
                <label htmlFor="signRfc">{tr('Régimen y RFC (SAT México)', 'Tax Entity & RFC (SAT Mexico)')}</label>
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

              <div
                className="auth__tax-grid"
                role="radiogroup"
                aria-label={tr('Tipo de contribuyente ante el SAT', 'SAT taxpayer type')}
              >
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
                    <strong>{tr('Persona Moral', 'Legal Entity (Moral)')}</strong>
                    <small>{tr('Empresa · 12 caracteres', 'Company · 12 chars')}</small>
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
                    <strong>{tr('Persona Física', 'Individual (Física)')}</strong>
                    <small>{tr('Individual · 13 caracteres', 'Individual · 13 chars')}</small>
                  </span>
                </button>
              </div>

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
                    {taxType === 'moral'
                      ? tr('Probar RFC Moral', 'Test Entity RFC')
                      : tr('Probar RFC Físico', 'Test Individual RFC')}
                  </button>
                </div>
              </div>
            </div>

            <div className="auth__row">
              <div className="auth__field">
                <label htmlFor="signEmail">{tr('Correo corporativo', 'Corporate email')}</label>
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
                    placeholder={tr('nombre@empresa.com', 'name@company.com')}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth__field">
                <label htmlFor="signProfile">{tr('Perfil operativo', 'Operating profile')}</label>
                <div className="auth__input">
                  <span className="ic" aria-hidden="true">
                    <Compass size={16} />
                  </span>
                  <select id="signProfile" value={profile} onChange={(e) => setProfile(e.target.value)}>
                    {operationProfiles.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="auth__field">
              <label htmlFor="signPassword">{tr('Contraseña', 'Password')}</label>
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
                  placeholder={tr('Mínimo 8 caracteres', 'Minimum 8 characters')}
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
                  aria-label={
                    showPassword
                      ? tr('Ocultar contraseña', 'Hide password')
                      : tr('Mostrar contraseña', 'Show password')
                  }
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
                  {password.length > 0 ? strengthNames[strengthScore] : tr('Mín. 8 chars', 'Min. 8 chars')}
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
                {tr('Acepto los', 'I accept the')}{' '}
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: 'Legal',
                      title: tr('Términos de Servicio', 'Terms of Service'),
                      summary: tr(
                        'Acceso corporativo de prueba con respaldo operativo, desarrolladores propios y actualizaciones continuas.',
                        'Corporate trial access with operational redundancy, in-house engineering, and continuous product updates.'
                      ),
                      bullets: [
                        tr('Propiedad total sobre tu base de datos y embarques', 'Full ownership over your database and shipments'),
                        tr('Migración guiada desde Excel y módulos a tu medida', 'Guided Excel migration and custom modules'),
                      ],
                    })
                  }
                >
                  {tr('Términos', 'Terms')}
                </button>{' '}
                {tr('y el', 'and the')}{' '}
                <button
                  type="button"
                  onClick={() =>
                    onOpenDetail({
                      tag: 'Legal',
                      title: tr('Aviso de Privacidad', 'Privacy Notice'),
                      summary: tr(
                        'Estricta privacidad y confidencialidad de tus tarifas, clientes y pedimentos.',
                        'Strict privacy and confidentiality for your rate sheets, customers, and customs files.'
                      ),
                      bullets: [
                        tr('Cifrado AES-256 en reposo', 'AES-256 encryption at rest'),
                        tr('Controles de auditoría y permisos por rol', 'Role-based access controls and audit trails'),
                      ],
                    })
                  }
                >
                  {tr('Aviso de Privacidad', 'Privacy Notice')}
                </button>
                .
              </label>
            </div>

            <button className="btn-x btn-x--accent auth__submit cursor-pointer" type="submit">
              <span>{tr('Activar mi Plataforma', 'Activate My Workspace')}</span>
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
                    {tr('Agendar migración guiada desde Excel (45 min) →', 'Book guided Excel migration (45 min) →')}
                  </button>
                )}
              </div>
            )}
          </form>

          <p className="auth__switch">
            {tr('¿Ya tienes una cuenta activa?', 'Already have an active workspace?')}{' '}
            <a
              href={ROUTE_TO_PATH.login}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('login');
              }}
            >
              {tr('Iniciar sesión', 'Sign in')}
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
                    'Políticas de confidencialidad y cifrado protegen toda tu operación logística.',
                    'Strict confidentiality and encryption policies protect your entire logistics operation.'
                  ),
                  bullets: [
                    tr('Almacenamiento cifrado', 'Encrypted cloud storage'),
                    tr('Cero uso comercial de tus tarifas', 'Zero commercial sharing of your rates'),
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
                    'Propiedad total de tus registros, mejoras continuas y operación segura en infraestructura AWS.',
                    'Full data ownership, continuous improvements, and secure AWS cloud infrastructure.'
                  ),
                  bullets: [
                    tr('Desarrolladores propios en casa', 'In-house engineering team'),
                    tr(
                      'Respaldo cifrado y alta disponibilidad en la nube AWS',
                      'Encrypted backups and high availability on AWS'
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
        mode="signup"
        initials={initials}
        displayTitle={company.trim() || name.trim()}
        placeholderTitle={tr('Tu Espacio Forwarder', 'Your Forwarder Workspace')}
        displayEmail={cleanEmail}
        rfcDisplay={rfcResult.normalized}
        rfcVerified={rfcResult.isValidStructure}
        metaLeftLabel={tr('Contribuyente', 'Taxpayer')}
        metaLeftValue={
          taxType === 'moral' ? tr('Moral · 12', 'Entity · 12') : tr('Física · 13', 'Indiv · 13')
        }
        metaRightLabel={tr('Perfil', 'Profile')}
        metaRightValue={activeProfileLabel}
        isFilled={isFilled}
        isReady={isReady}
        granted={granted}
      />
    </section>
  );
}
