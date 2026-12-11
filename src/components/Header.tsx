import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Box,
  Briefcase,
  ChevronDown,
  FileText,
  Layers,
  LogIn,
  Mail,
  Menu,
  PackageCheck,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';
import { ROUTE_TO_PATH, type RouteId } from '../data/assets';

export type SchemeId = 'home-1' | 'home-2' | 'home-3';
type DropdownId = 'platform' | 'tools' | 'resources';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId, hash?: string) => void;
  scheme: SchemeId;
  onSelectScheme: (s: SchemeId) => void;
  onOpenBooking: (presetTopic?: string) => void;
}

export function BrandLogoMark() {
  return (
    <span className="brand__mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <circle cx="5" cy="12" r="2.5" />
        <circle cx="19" cy="5" r="2.5" />
        <circle cx="19" cy="19" r="2.5" />
        <path d="M7.5 12h4l5-5.5M11.5 12l5 5.5" />
      </svg>
    </span>
  );
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const { lang, setLang, tr } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownId | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const go = (route: RouteId, hash?: string) => {
    setMenuOpen(false);
    setOpenDropdown(null);
    onNavigate(route, hash);
  };

  const toggleDropdown = (id: DropdownId) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const isPlatformActive =
    currentRoute === 'service-parcel-shipping' ||
    currentRoute === 'service-document-processing' ||
    currentRoute === 'use-cases' ||
    currentRoute === 'case-studies';

  const isToolsActive =
    currentRoute === 'tools' ||
    currentRoute === 'tools-glossary' ||
    currentRoute === 'tools-cbm-calculator' ||
    currentRoute === 'tools-pdf-compressor';

  const isResourcesActive =
    currentRoute === 'about' ||
    currentRoute === 'blog' ||
    currentRoute === 'blog-ai-agents-vs-chatbots' ||
    currentRoute === 'careers' ||
    currentRoute === 'contact';

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header__inner">
        <a
          aria-label={tr('Inicio WiseShips', 'WiseShips Home')}
          className="brand"
          href={ROUTE_TO_PATH['home-1']}
          onClick={(e) => {
            e.preventDefault();
            go('home-1');
          }}
        >
          <BrandLogoMark />
          WiseShips
        </a>

        <nav
          ref={navRef}
          className={`menu${menuOpen ? ' is-open' : ''}`}
          id="mainMenu"
          aria-label={tr('Navegación principal', 'Main navigation')}
        >
          <ul className="menu__list">
            <li
              className={`menu__drop${openDropdown === 'platform' ? ' is-open' : ''}`}
              onMouseEnter={() => {
                if (window.innerWidth >= 1200) setOpenDropdown('platform');
              }}
              onMouseLeave={() => {
                if (window.innerWidth >= 1200) setOpenDropdown(null);
              }}
            >
              <button
                type="button"
                className={`menu__link${isPlatformActive ? ' is-active' : ''}`}
                aria-expanded={openDropdown === 'platform'}
                onClick={() => toggleDropdown('platform')}
              >
                <span>{tr('Plataforma', 'Platform')}</span>
                <ChevronDown size={14} className="menu__chev" aria-hidden="true" />
              </button>

              <div className="menu__sub menu__sub--list">
                <a
                  href={ROUTE_TO_PATH['service-parcel-shipping']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('service-parcel-shipping');
                  }}
                >
                  <span className="menu__ico">
                    <PackageCheck size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Paquetería, LTL y FTL', 'Parcel, LTL & FTL')}</b>
                    {tr('Guías nacionales y carga terrestre', 'Parcel labels & heavy truckload')}
                  </span>
                </a>
                <a
                  href={ROUTE_TO_PATH['service-document-processing']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('service-document-processing');
                  }}
                >
                  <span className="menu__ico">
                    <FileText size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Expediente Aduanal y S3', 'Customs Vault & AWS S3')}</b>
                    {tr('Pedimentos, BL y compresión VUCEM', 'Entries, BLs & VUCEM PDF files')}
                  </span>
                </a>
                <a
                  href={ROUTE_TO_PATH['use-cases']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('use-cases');
                  }}
                >
                  <span className="menu__ico">
                    <Layers size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Casos de Uso', 'Use Cases')}</b>
                    {tr('Flujos multimodales sin Excel', 'Multimodal workflows off Excel')}
                  </span>
                </a>
                <a
                  href={ROUTE_TO_PATH['case-studies']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('case-studies');
                  }}
                >
                  <span className="menu__ico">
                    <TrendingUp size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Casos de Éxito', 'Case Studies')}</b>
                    {tr('Implementaciones reales por vertical', 'Applied freight blueprints')}
                  </span>
                </a>
              </div>
            </li>

            <li
              className={`menu__drop${openDropdown === 'tools' ? ' is-open' : ''}`}
              onMouseEnter={() => {
                if (window.innerWidth >= 1200) setOpenDropdown('tools');
              }}
              onMouseLeave={() => {
                if (window.innerWidth >= 1200) setOpenDropdown(null);
              }}
            >
              <button
                type="button"
                className={`menu__link${isToolsActive ? ' is-active' : ''}`}
                aria-expanded={openDropdown === 'tools'}
                onClick={() => {
                  if (window.innerWidth >= 1200) {
                    go('tools');
                  } else {
                    toggleDropdown('tools');
                  }
                }}
              >
                <span>{tr('Herramientas', 'Tools')}</span>
                <ChevronDown size={14} className="menu__chev" aria-hidden="true" />
              </button>

              <div className="menu__sub menu__sub--list">
                <a
                  href={ROUTE_TO_PATH['tools-cbm-calculator']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('tools-cbm-calculator');
                  }}
                >
                  <span className="menu__ico">
                    <Box size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Calculadora CBM 3D', '3D CBM Calculator')}</b>
                    {tr('Cubicaje 20’ / 40’ / 40HC / 45HC', 'Container load planning in 3D')}
                  </span>
                </a>
                <a
                  href={ROUTE_TO_PATH['tools-pdf-compressor']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('tools-pdf-compressor');
                  }}
                >
                  <span className="menu__ico">
                    <FileText size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Compresor PDF VUCEM', 'VUCEM PDF Compressor')}</b>
                    {tr('Optimización 300 DPI < 3 MB', '300 DPI grayscale under 3 MB')}
                  </span>
                </a>
                <a
                  href={ROUTE_TO_PATH['tools-glossary']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('tools-glossary');
                  }}
                >
                  <span className="menu__ico">
                    <BookOpen size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Glosario Logístico', 'Freight Glossary')}</b>
                    {tr('Incoterms, BLs y términos aduanales', 'Incoterms, BLs & customs terms')}
                  </span>
                </a>
              </div>
            </li>

            <li>
              <a
                aria-current={currentRoute === 'compare' ? 'page' : undefined}
                className={`menu__link${currentRoute === 'compare' ? ' is-active' : ''}`}
                href={ROUTE_TO_PATH.compare}
                onClick={(e) => {
                  e.preventDefault();
                  go('compare');
                }}
              >
                {tr('Comparativa', 'Compare')}
              </a>
            </li>

            <li
              className={`menu__drop${openDropdown === 'resources' ? ' is-open' : ''}`}
              onMouseEnter={() => {
                if (window.innerWidth >= 1200) setOpenDropdown('resources');
              }}
              onMouseLeave={() => {
                if (window.innerWidth >= 1200) setOpenDropdown(null);
              }}
            >
              <button
                type="button"
                className={`menu__link${isResourcesActive ? ' is-active' : ''}`}
                aria-expanded={openDropdown === 'resources'}
                onClick={() => toggleDropdown('resources')}
              >
                <span>{tr('Recursos', 'Resources')}</span>
                <ChevronDown size={14} className="menu__chev" aria-hidden="true" />
              </button>

              <div className="menu__sub menu__sub--list">
                <a
                  href={ROUTE_TO_PATH.about}
                  onClick={(e) => {
                    e.preventDefault();
                    go('about');
                  }}
                >
                  <span className="menu__ico">
                    <Users size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Sobre WiseShips', 'About WiseShips')}</b>
                    {tr('Arquitectura enfocada en forwarders', 'Built for freight forwarders')}
                  </span>
                </a>
                <a
                  href={ROUTE_TO_PATH.blog}
                  onClick={(e) => {
                    e.preventDefault();
                    go('blog');
                  }}
                >
                  <span className="menu__ico">
                    <BookOpen size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Blog y Guías', 'Blog & Guides')}</b>
                    {tr('Playbooks de tráfico y aduanas', 'Dispatch & customs playbooks')}
                  </span>
                </a>
                <a
                  href={ROUTE_TO_PATH.careers}
                  onClick={(e) => {
                    e.preventDefault();
                    go('careers');
                  }}
                >
                  <span className="menu__ico">
                    <Briefcase size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Empleo', 'Careers')}</b>
                    {tr('Vacantes abiertas · jobs@wiseships.com', 'Open roles · jobs@wiseships.com')}
                  </span>
                </a>
                <a
                  href={ROUTE_TO_PATH.contact}
                  onClick={(e) => {
                    e.preventDefault();
                    go('contact');
                  }}
                >
                  <span className="menu__ico">
                    <Mail size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <b>{tr('Contacto', 'Contact')}</b>
                    {tr('Soporte y atención CDMX', 'Direct support & CDMX desk')}
                  </span>
                </a>
              </div>
            </li>

            <li>
              <a
                aria-current={currentRoute === 'book-call' ? 'page' : undefined}
                className={`menu__link${currentRoute === 'book-call' ? ' is-active' : ''}`}
                href={ROUTE_TO_PATH['book-call']}
                onClick={(e) => {
                  e.preventDefault();
                  go('book-call');
                }}
              >
                {tr('Agendar', 'Book Demo')}
              </a>
            </li>
          </ul>

          <div className="menu__mobile-actions">
            <div
              className="site-header__lang-group mb-2 self-center"
              role="group"
              aria-label={tr('Selector de idioma', 'Language switcher')}
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                aria-pressed={lang === 'es'}
                className={`site-header__lang-btn${lang === 'es' ? ' is-active' : ''}`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`site-header__lang-btn${lang === 'en' ? ' is-active' : ''}`}
              >
                EN
              </button>
            </div>

            <a
              href={ROUTE_TO_PATH.login}
              className="btn-x btn-x--ghost"
              onClick={(e) => {
                e.preventDefault();
                go('login');
              }}
            >
              {tr('Iniciar sesión', 'Sign in')}
              <span className="btn-x__icon">
                <LogIn size={17} aria-hidden="true" />
              </span>
            </a>

            <button type="button" className="btn-x btn-x--accent" onClick={() => go('signup')}>
              {tr('Acceso Inmediato', 'Get Started')}
              <span className="btn-x__icon">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </button>
          </div>
        </nav>

        <div className="site-header__actions">
          <div
            className="site-header__lang"
            role="group"
            aria-label={tr('Cambiar idioma ES / EN', 'Switch language ES / EN')}
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={`site-header__lang-btn${lang === 'es' ? ' is-active' : ''}`}
            >
              ES
            </button>
            <span className="site-header__lang-sep" aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`site-header__lang-btn${lang === 'en' ? ' is-active' : ''}`}
            >
              EN
            </button>
          </div>

          <a
            href={ROUTE_TO_PATH.login}
            className={`site-header__login${currentRoute === 'login' ? ' is-active' : ''}`}
            aria-current={currentRoute === 'login' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              go('login');
            }}
          >
            {tr('Iniciar sesión', 'Sign in')}
          </a>

          <button type="button" className="btn-x btn-x--accent site-header__cta" onClick={() => go('signup')}>
            {tr('Acceso Inmediato', 'Get Started')}
            <span className="btn-x__icon">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </button>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? tr('Cerrar menú', 'Close menu') : tr('Abrir menú', 'Open menu')}
            aria-controls="mainMenu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
