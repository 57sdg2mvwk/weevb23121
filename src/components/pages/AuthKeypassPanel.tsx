import { Anchor, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface AuthKeypassPanelProps {
  mode: 'login' | 'signup';
  initials: string;
  displayTitle: string;
  placeholderTitle: string;
  displayEmail: string;
  placeholderEmail?: string;
  rfcDisplay?: string;
  rfcVerified?: boolean;
  metaLeftLabel: string;
  metaLeftValue: string;
  metaRightLabel: string;
  metaRightValue: string;
  isFilled: boolean;
  isReady: boolean;
  granted: boolean;
}

export function AuthKeypassPanel({
  mode,
  initials,
  displayTitle,
  placeholderTitle,
  displayEmail,
  placeholderEmail,
  rfcDisplay,
  rfcVerified = false,
  metaLeftLabel,
  metaLeftValue,
  metaRightLabel,
  metaRightValue,
  isFilled,
  isReady,
  granted,
}: AuthKeypassPanelProps) {
  const { tr } = useLanguage();
  const isLogin = mode === 'login';
  const word = isLogin ? tr('ACCESO', 'ACCESS') : tr('ACTIVA', 'ACTIVE');
  const badgeText = granted
    ? tr('Activo', 'Active')
    : isLogin
      ? tr('Acceso', 'Access')
      : rfcVerified
        ? tr('RFC SAT ✓', 'SAT RFC ✓')
        : tr('Nuevo', 'New');
  const lockText = granted ? tr('Abierto', 'Unlocked') : isReady ? tr('Listo', 'Ready') : tr('Bloqueado', 'Locked');
  const stampText = isLogin ? tr('VERIFICADO', 'VERIFIED') : tr('ACTIVO', 'ACTIVE');
  const resolvedPlaceholderEmail = placeholderEmail ?? tr('trafico@tuforwarder.com', 'traffic@yourforwarder.com');

  return (
    <aside className="auth__panel" aria-hidden="true">
      <span className={`auth__word${word.length > 6 ? ' auth__word--long' : ''}`}>{word}</span>

      <div
        className={`keypass${isFilled ? ' is-filled' : ''}${isReady || granted ? ' is-open' : ''}${
          granted ? ' is-granted' : ''
        }`}
      >
        <span className="keypass__strap">
          <span>WISESHIPS • FORWARDER CRM • </span>
        </span>
        <span className="keypass__clip" />

        <div className="keypass__card">
          <span className="keypass__slot" />

          <div className="keypass__head">
            <span>WiseShips</span>
            <small>{badgeText}</small>
          </div>

          <div className="keypass__photo">{initials}</div>

          <strong className={`keypass__name${!displayTitle ? ' is-empty' : ''}`}>
            {displayTitle || placeholderTitle}
          </strong>
          <span className={`keypass__mail${!displayEmail ? ' is-empty' : ''}`}>
            {displayEmail || resolvedPlaceholderEmail}
          </span>

          {rfcDisplay !== undefined && (
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#DFDFD8] bg-[#F7F7F3] px-3 py-1 text-[11px] font-bold tracking-wider text-[#111111] font-mono">
              <span
                className={`h-2 w-2 rounded-full ${rfcVerified ? 'bg-[#12A150]' : 'bg-[#B4B4AE]'}`}
              />
              <span>RFC: {rfcDisplay || tr('PENDIENTE', 'PENDING')}</span>
            </div>
          )}

          <dl className="keypass__meta">
            <div>
              <dt>{metaLeftLabel}</dt>
              <dd>{metaLeftValue}</dd>
            </div>
            <div>
              <dt>{metaRightLabel}</dt>
              <dd>{metaRightValue}</dd>
            </div>
          </dl>

          <div className="keypass__foot">
            <span className="keypass__code" />
            <span className="keypass__lock">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path className="keypass__shackle" d="M7 11V7a5 5 0 0 1 10 0v4" />
                <rect x="4" y="11" width="16" height="10" rx="3" />
              </svg>
              <span>{lockText}</span>
            </span>
          </div>

          <span className="keypass__stamp">{stampText}</span>
        </div>
      </div>

      <span className="auth__note">
        {isLogin ? tr('tu pase se valida en vivo', 'your pass validates live') : tr('tu RFC se verifica en vivo', 'your RFC validates live')}
        <svg viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M4 30 C 20 34, 40 26, 52 8" />
          <path d="M42 10 L52 7 L54 18" />
        </svg>
      </span>

      <span className="auth__chip auth__chip--a">
        <span className="ic">
          <ShieldCheck size={15} />
        </span>
        {tr('Validación SAT · CFDI 4.0', 'SAT Validation · CFDI 4.0')}
      </span>

      <span className="auth__chip auth__chip--b">
        <span className="ic">
          <Anchor size={15} />
        </span>
        {tr('Operación Multimodal 4 Modos', '4-Mode Multimodal Freight Ops')}
      </span>
    </aside>
  );
}
