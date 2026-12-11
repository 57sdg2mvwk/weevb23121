import { ReactNode, useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  ROUTE_TO_PATH,
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../../data/assets';

export function AnimatedCounter({ target }: { target: number }) {
  const { lang } = useLanguage();
  const [display, setDisplay] = useState<string>('0');
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const isFloat = target % 1 !== 0;

    const format = (val: number) =>
      isFloat ? val.toFixed(1) : Math.round(val).toLocaleString(lang === 'en' ? 'en-US' : 'es-MX');

    if (!('IntersectionObserver' in window)) {
      setDisplay(format(target));
      return;
    }

    if (hasAnimated.current) {
      setDisplay(format(target));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          obs.disconnect();
          const start = performance.now();
          const duration = 1200;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(format(target * eased));
            if (p < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplay(format(target));
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, lang]);

  return <span ref={ref}>{display}</span>;
}

export function ScribbleWord({ children }: { children: string }) {
  return (
    <span className="serif scribble">
      {children}
      <svg viewBox="0 0 220 26" preserveAspectRatio="none" aria-hidden="true">
        <path
          vectorEffect="non-scaling-stroke"
          d="M4 18 Q 62 7, 118 14 T 216 10"
        />
      </svg>
    </span>
  );
}

export function HeadNote({ text, up }: { text: string; up?: boolean }) {
  return (
    <span className="head-note" aria-hidden="true">
      {text}
      <svg viewBox="0 0 60 40">
        {up ? (
          <>
            <path d="M4 30 C 20 34, 40 26, 52 8" />
            <path d="M42 10 L52 7 L54 18" />
          </>
        ) : (
          <>
            <path d="M4 6 C 24 6, 42 14, 52 32" />
            <path d="M42 29 L52 33 L55 22" />
          </>
        )}
      </svg>
    </span>
  );
}

interface Crumb {
  label: string;
  route?: RouteId;
}

interface PageBannerProps {
  word: string;
  crumbs: Crumb[];
  titleLead: string;
  titleScribble: string;
  lead: string;
  primaryButton: {
    label: string;
    route?: RouteId;
    anchorId?: string;
    icon?: ReactNode;
    onClick?: () => void;
  };
  secondaryButton: {
    label: string;
    route?: RouteId;
    icon?: ReactNode;
    onClick?: () => void;
  };
  trustHighlight?: string;
  trustText?: string;
  visual: ReactNode;
  onNavigate: (route: RouteId, hash?: string) => void;
}

export function PageBanner({
  word,
  crumbs,
  titleLead,
  titleScribble,
  lead,
  primaryButton,
  secondaryButton,
  trustHighlight,
  trustText,
  visual,
  onNavigate,
}: PageBannerProps) {
  const { tr } = useLanguage();
  const resolvedTrustHighlight = trustHighlight ?? tr('Plataforma B2B Logística', 'B2B Logistics Platform');
  const resolvedTrustText = trustText ?? tr('Marítimo · Aéreo · Terrestre · CFDI 4.0 · AWS S3', 'Ocean · Air · Road · Customs Vault · AWS S3');

  return (
    <section className="pb2">
      <div className="pb2__frame">
        <span className="pb2__word" aria-hidden="true">
          {word}
        </span>

        <div className="pb2__text">
          <ol className="pbanner__crumbs reveal">
            {crumbs.map((c, idx) =>
              c.route ? (
                <li key={idx}>
                  <a
                    href={ROUTE_TO_PATH[c.route]}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(c.route!);
                    }}
                  >
                    {c.label}
                  </a>
                </li>
              ) : (
                <li key={idx} aria-current="page">
                  {c.label}
                </li>
              )
            )}
          </ol>

          <h1 className="reveal d-1">
            {titleLead} <ScribbleWord>{titleScribble}</ScribbleWord>
          </h1>

          <p className="pb2__lead reveal d-2">{lead}</p>

          <div className="pb2__buttons reveal d-3">
            <button
              type="button"
              className="btn-x btn-x--accent"
              onClick={() => {
                if (primaryButton.onClick) {
                  primaryButton.onClick();
                } else if (primaryButton.anchorId) {
                  document.getElementById(primaryButton.anchorId)?.scrollIntoView({ behavior: 'smooth' });
                } else if (primaryButton.route) {
                  onNavigate(primaryButton.route);
                }
              }}
            >
              {primaryButton.label}
              <span className="btn-x__icon">
                {primaryButton.icon ?? <ArrowUpRight size={18} aria-hidden="true" />}
              </span>
            </button>

            <button
              type="button"
              className="btn-x btn-x--ghost"
              onClick={() => {
                if (secondaryButton.onClick) {
                  secondaryButton.onClick();
                } else if (secondaryButton.route) {
                  onNavigate(secondaryButton.route);
                }
              }}
            >
              {secondaryButton.label}
              <span className="btn-x__icon">
                {secondaryButton.icon ?? <ArrowRight size={18} aria-hidden="true" />}
              </span>
            </button>
          </div>

          <div className="pb2__trust reveal d-3">
            <span>
              <b>{resolvedTrustHighlight}</b> · {resolvedTrustText}
            </span>
          </div>
        </div>

        {visual}
      </div>
    </section>
  );
}

interface Cta2BannerProps {
  word: string;
  kicker: string;
  heading: string;
  description: string;
  primaryLabel: string;
  onPrimaryClick: () => void;
  secondaryMode?: 'phone' | 'booking';
  secondaryLabel?: string;
  onSecondaryClick?: () => void;
  perks: string[];
  chat: {
    avatar: string;
    name: string;
    status: string;
    msg1: string;
    msgMe: string;
    msg2: string;
  };
  badgeText: string;
  pt0?: boolean;
}

export function Cta2Banner({
  word,
  kicker,
  heading,
  description,
  primaryLabel,
  onPrimaryClick,
  secondaryMode = 'phone',
  secondaryLabel = `WhatsApp ${WHATSAPP_SUPPORT_DISPLAY}`,
  onSecondaryClick,
  perks,
  chat,
  badgeText,
  pt0 = false,
}: Cta2BannerProps) {
  const pathId = useId();

  return (
    <section className={`sec${pt0 ? ' pt-0' : ''}`}>
      <div className="wrap">
        <div className="cta2 reveal">
          <span className="cta2__word" aria-hidden="true">
            {word}
          </span>

          <div className="cta2__main">
            <span className="cta2__kicker">
              {kicker}
            </span>
            <h2>{heading}</h2>
            <p>{description}</p>
            <div className="cta2__actions">
              <button type="button" className="btn-x btn-x--accent" onClick={onPrimaryClick}>
                {primaryLabel}
                <span className="btn-x__icon">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </button>

              {secondaryMode === 'phone' ? (
                <a className="cta2__link" href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                  <span className="ic" aria-hidden="true">
                    <MessageCircle size={16} />
                  </span>
                  {secondaryLabel}
                </a>
              ) : (
                <button
                  type="button"
                  className="cta2__link border-0 bg-transparent cursor-pointer"
                  onClick={onSecondaryClick}
                >
                  {secondaryLabel}
                </button>
              )}
            </div>

            <ul className="cta2__perks">
              {perks.map((perk) => (
                <li key={perk}>
                  <span className="ic" aria-hidden="true">
                    <CheckCircle2 size={16} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <div className="cta2__side">
            <div className="cta2__chat" aria-hidden="true">
              <div className="cta2__chat-head">
                <span className="person__av av-b">{chat.avatar}</span>
                <span>
                  <b>{chat.name}</b>
                  <span className="cta2__online">
                    {chat.status}
                  </span>
                </span>
              </div>
              <p className="cta2__msg">{chat.msg1}</p>
              <p className="cta2__msg cta2__msg--me">{chat.msgMe}</p>
              <p className="cta2__msg">{chat.msg2}</p>
              <span className="cta2__typing">
                <i />
                <i />
                <i />
              </span>
            </div>

            <button
              type="button"
              aria-label={primaryLabel}
              className="spin-badge cta2__badge border-0 cursor-pointer"
              onClick={onPrimaryClick}
            >
              <svg viewBox="0 0 128 128" aria-hidden="true">
                <defs>
                  <path id={pathId} d="M64,64 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
                </defs>
                <text>
                  <textPath href={`#${pathId}`}>{badgeText}</textPath>
                </text>
              </svg>
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface BigMarqueeBannerProps {
  items?: string[];
  onClick: () => void;
}

export function BigMarqueeBanner({
  items,
  onClick,
}: BigMarqueeBannerProps) {
  const { tr } = useLanguage();
  const resolvedItems = items ?? [
    tr('Deja atrás el Excel en tu Forwarder', 'Leave Spreadsheets Behind in Your Forwarder'),
    tr('Agenda una Reunión', 'Book a Technical Call'),
  ];

  return (
    <button
      type="button"
      aria-label={tr('Agendar una reunión operativa', 'Schedule an operational call')}
      className="big-marquee w-full border-0 bg-transparent text-left cursor-pointer"
      onClick={onClick}
    >
      <span className="marquee" aria-hidden="true">
        {[0, 1].map((loop) => (
          <span className="marquee__track" key={loop}>
            {resolvedItems.map((txt, idx) => (
              <span className="contents" key={idx}>
                <span>{txt}</span>
                <Sparkles size={44} className="big-star" />
              </span>
            ))}
          </span>
        ))}
      </span>
    </button>
  );
}
