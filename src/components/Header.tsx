import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  Briefcase,
  ChevronDown,
  Clock,
  Cpu,
  FileText,
  GitBranch,
  HelpCircle,
  Layers,
  LogIn,
  Menu,
  MessageSquare,
  PackageCheck,
  Plug,
  TrendingUp,
  Users,
  Wrench,
  X,
} from 'lucide-react';

import { ROUTE_TO_PATH, type RouteId } from '../data/assets';

export type SchemeId = 'home-1' | 'home-2' | 'home-3';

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
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (route: RouteId, hash?: string) => {
    setMenuOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header__inner">
        <a
          aria-label="Inicio WiseShips"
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

        <nav className={`menu${menuOpen ? ' is-open' : ''}`} id="mainMenu" aria-label="Navegación principal">
          <ul className="menu__list">
            <li>
              <a
                aria-current={currentRoute === 'home-1' ? 'page' : undefined}
                className={`menu__link${currentRoute === 'home-1' ? ' is-active' : ''}`}
                href={ROUTE_TO_PATH['home-1']}
                onClick={(e) => {
                  e.preventDefault();
                  go('home-1');
                }}
              >
                Inicio
              </a>
            </li>

            <li className="menu__drop">
              <a
                aria-current={
                  currentRoute === 'service-document-processing' || currentRoute === 'service-parcel-shipping'
                    ? 'page'
                    : undefined
                }
                className={`menu__link${
                  currentRoute === 'service-document-processing' || currentRoute === 'service-parcel-shipping'
                    ? ' is-active'
                    : ''
                }`}
                href="/home-1#services"
                onClick={(e) => {
                  e.preventDefault();
                  go('home-1', 'services');
                }}
              >
                Plataforma <ChevronDown size={14} className="menu__chev" aria-hidden="true" />
              </a>
              <div className="menu__sub menu__sub--list">
                <a href="/home-1#services" onClick={(e) => { e.preventDefault(); go('home-1', 'services'); }}>
                  <span className="menu__ico"><Cpu size={18} aria-hidden="true" /></span>
                  <span><b>Módulos del CRM</b>Despacho multimodal, inspecciones y tarifas</span>
                </a>
                <a href="/home-1#crm-forwarder" onClick={(e) => { e.preventDefault(); go('home-1', 'crm-forwarder'); }}>
                  <span className="menu__ico"><TrendingUp size={18} aria-hidden="true" /></span>
                  <span><b>CRM Forwarder Dedicado</b>Marítimo FCL/LCL, aéreo, terrestre e inspecciones</span>
                </a>
                <a href="/home-1#custom-modules" onClick={(e) => { e.preventDefault(); go('home-1', 'custom-modules'); }}>
                  <span className="menu__ico"><Layers size={18} aria-hidden="true" /></span>
                  <span><b>Módulos y Automatizaciones</b>Desarrollamos el flujo exacto que requiere tu empresa</span>
                </a>
                <a href="/home-1#demo" onClick={(e) => { e.preventDefault(); go('home-1', 'demo'); }}>
                  <span className="menu__ico"><MessageSquare size={18} aria-hidden="true" /></span>
                  <span><b>Flujo y Tracking en Vivo</b>Rastreo geoespacial y enlaces públicos</span>
                </a>
                <a
                  href={ROUTE_TO_PATH['service-parcel-shipping']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('service-parcel-shipping');
                  }}
                >
                  <span className="menu__ico"><PackageCheck size={18} aria-hidden="true" /></span>
                  <span><b>Guías FedEx, Estafeta y DHL</b>Nuevo módulo de guías y recolección de paquetes</span>
                </a>
                <a
                  href={ROUTE_TO_PATH['service-document-processing']}
                  onClick={(e) => {
                    e.preventDefault();
                    go('service-document-processing');
                  }}
                >
                  <span className="menu__ico"><FileText size={18} aria-hidden="true" /></span>
                  <span><b>Expediente Aduanal y S3</b>BLs, pedimentos y compresión PDF VUCEM</span>
                </a>
                <a href="/home-1#process" onClick={(e) => { e.preventDefault(); go('home-1', 'process'); }}>
                  <span className="menu__ico"><GitBranch size={18} aria-hidden="true" /></span>
                  <span><b>Implementación 2–4 Semanas</b>Migración de Excel y desarrolladores propios</span>
                </a>
                <a href="/home-1#integrations" onClick={(e) => { e.preventDefault(); go('home-1', 'integrations'); }}>
                  <span className="menu__ico"><Plug size={18} aria-hidden="true" /></span>
                  <span><b>Ecosistema e Integraciones</b>Carriers, FacturAPI SAT, AWS S3 y ERPs</span>
                </a>
                <a href="/home-1#roi" onClick={(e) => { e.preventDefault(); go('home-1', 'roi'); }}>
                  <span className="menu__ico"><Clock size={18} aria-hidden="true" /></span>
                  <span><b>Detector de Horas en Excel</b>Mide las horas perdidas fuera de un CRM digital</span>
                </a>
                <a href="/home-1#problem" onClick={(e) => { e.preventDefault(); go('home-1', 'problem'); }}>
                  <span className="menu__ico"><Layers size={18} aria-hidden="true" /></span>
                  <span><b>Excel vs WiseShips</b>Digitaliza tu forwarder o empresa de inspecciones</span>
                </a>
                <a href={ROUTE_TO_PATH['use-cases']} onClick={(e) => { e.preventDefault(); go('use-cases'); }}>
                  <span className="menu__ico"><PackageCheck size={18} aria-hidden="true" /></span>
                  <span><b>Casos de Uso</b>Flujos reales para forwarders, inspecciones y 3PL</span>
                </a>
              </div>
            </li>

            <li className="menu__drop">
              <a
                aria-current={
                  currentRoute === 'tools' ||
                  currentRoute === 'tools-glossary' ||
                  currentRoute === 'tools-cbm-calculator' ||
                  currentRoute === 'tools-pdf-compressor'
                    ? 'page'
                    : undefined
                }
                className={`menu__link${
                  currentRoute === 'tools' ||
                  currentRoute === 'tools-glossary' ||
                  currentRoute === 'tools-cbm-calculator' ||
                  currentRoute === 'tools-pdf-compressor'
                    ? ' is-active'
                    : ''
                }`}
                href={ROUTE_TO_PATH.tools}
                onClick={(e) => {
                  e.preventDefault();
                  go('tools');
                }}
              >
                Tools <ChevronDown size={14} className="menu__chev" aria-hidden="true" />
              </a>
              <div className="menu__sub menu__sub--list">
                <a href={ROUTE_TO_PATH['tools-glossary']} onClick={(e) => { e.preventDefault(); go('tools-glossary'); }}>
                  <span className="menu__ico"><BookOpen size={18} aria-hidden="true" /></span>
                  <span><b>Glosario Logístico</b>Siglas aduanales, BLs, Incoterms e inspecciones</span>
                </a>
                <a href={ROUTE_TO_PATH['tools-cbm-calculator']} onClick={(e) => { e.preventDefault(); go('tools-cbm-calculator'); }}>
                  <span className="menu__ico"><Box size={18} aria-hidden="true" /></span>
                  <span><b>Calculadora CBM</b>Cubicación de carga y ocupación 20’/40’/40HC</span>
                </a>
                <a href={ROUTE_TO_PATH['tools-pdf-compressor']} onClick={(e) => { e.preventDefault(); go('tools-pdf-compressor'); }}>
                  <span className="menu__ico"><FileText size={18} aria-hidden="true" /></span>
                  <span><b>Compresor PDF 300 DPI</b>Compresión real VUCEM en vivo y descarga</span>
                </a>
                <a href={ROUTE_TO_PATH.tools} onClick={(e) => { e.preventDefault(); go('tools'); }}>
                  <span className="menu__ico"><Wrench size={18} aria-hidden="true" /></span>
                  <span><b>Ver Todas las Tools</b>Suite logística gratuita para Forwarders</span>
                </a>
              </div>
            </li>

            <li>
              <a
                aria-current={currentRoute === 'case-studies' ? 'page' : undefined}
                className={`menu__link${currentRoute === 'case-studies' ? ' is-active' : ''}`}
                href={ROUTE_TO_PATH['case-studies']}
                onClick={(e) => {
                  e.preventDefault();
                  go('case-studies');
                }}
              >
                Casos de Éxito
              </a>
            </li>

            <li className="menu__drop">
              <a
                aria-current={
                  currentRoute === 'about' ||
                  currentRoute === 'use-cases' ||
                  currentRoute === 'blog' ||
                  currentRoute === 'blog-ai-agents-vs-chatbots' ||
                  currentRoute === 'contact' ||
                  currentRoute === 'book-call' ||
                  currentRoute === 'signup' ||
                  currentRoute === 'careers'
                    ? 'page'
                    : undefined
                }
                className={`menu__link${
                  currentRoute === 'about' ||
                  currentRoute === 'use-cases' ||
                  currentRoute === 'blog' ||
                  currentRoute === 'blog-ai-agents-vs-chatbots' ||
                  currentRoute === 'contact' ||
                  currentRoute === 'book-call' ||
                  currentRoute === 'signup' ||
                  currentRoute === 'careers'
                    ? ' is-active'
                    : ''
                }`}
                href={ROUTE_TO_PATH.blog}
                onClick={(e) => {
                  e.preventDefault();
                  go('blog');
                }}
              >
                Recursos <ChevronDown size={14} className="menu__chev" aria-hidden="true" />
              </a>
              <div className="menu__sub menu__sub--list">
                <a href={ROUTE_TO_PATH.about} onClick={(e) => { e.preventDefault(); go('about'); }}>
                  <span className="menu__ico"><Users size={18} aria-hidden="true" /></span>
                  <span><b>Sobre Nosotros</b>Enfoque para freight forwarders y operaciones</span>
                </a>
                <a href={ROUTE_TO_PATH['use-cases']} onClick={(e) => { e.preventDefault(); go('use-cases'); }}>
                  <span className="menu__ico"><Layers size={18} aria-hidden="true" /></span>
                  <span><b>Casos de Uso</b>Operaciones multimodales sin hojas de cálculo</span>
                </a>
                <a href={ROUTE_TO_PATH.blog} onClick={(e) => { e.preventDefault(); go('blog'); }}>
                  <span className="menu__ico"><FileText size={18} aria-hidden="true" /></span>
                  <span><b>Blog y Guías</b>Mejores prácticas para Forwarders e Inspecciones</span>
                </a>
                <a href={ROUTE_TO_PATH['blog-ai-agents-vs-chatbots']} onClick={(e) => { e.preventDefault(); go('blog-ai-agents-vs-chatbots'); }}>
                  <span className="menu__ico"><MessageSquare size={18} aria-hidden="true" /></span>
                  <span><b>CRM Forwarder vs Excel</b>Por qué dejar atrás las hojas de cálculo</span>
                </a>
                <a href="/home-1#why" onClick={(e) => { e.preventDefault(); go('home-1', 'why'); }}>
                  <span className="menu__ico"><TrendingUp size={18} aria-hidden="true" /></span>
                  <span><b>Beneficios de WiseShips</b>Módulos a la medida y cero Excel</span>
                </a>
                <a href="/home-1#faq" onClick={(e) => { e.preventDefault(); go('home-1', 'faq'); }}>
                  <span className="menu__ico"><HelpCircle size={18} aria-hidden="true" /></span>
                  <span><b>Preguntas Frecuentes</b>Implementación, seguridad CFDI y soporte</span>
                </a>
                <a href={ROUTE_TO_PATH.contact} onClick={(e) => { e.preventDefault(); go('contact'); }}>
                  <span className="menu__ico"><ArrowRight size={18} aria-hidden="true" /></span>
                  <span><b>Contacto Directo</b>Oficinas y equipo de ingeniería dedicado</span>
                </a>
                <a href={ROUTE_TO_PATH['book-call']} onClick={(e) => { e.preventDefault(); go('book-call'); }}>
                  <span className="menu__ico"><ArrowUpRight size={18} aria-hidden="true" /></span>
                  <span><b>Agendar Reunión</b>Recorrido en vivo y diagnóstico sin costo</span>
                </a>
                <a href={ROUTE_TO_PATH.careers} onClick={(e) => { e.preventDefault(); go('careers'); }}>
                  <span className="menu__ico"><Briefcase size={18} aria-hidden="true" /></span>
                  <span><b>Empleo / Careers</b>Únete al equipo WiseShips · jobs@wiseships.com</span>
                </a>
                <a href={ROUTE_TO_PATH.signup} onClick={(e) => { e.preventDefault(); go('signup'); }}>
                  <span className="menu__ico"><Users size={18} aria-hidden="true" /></span>
                  <span><b>Probar Plataforma</b>Regístrate y digitaliza tu operación hoy</span>
                </a>
              </div>
            </li>
          </ul>

          <div className="menu__mobile-actions">
            <a
              href={ROUTE_TO_PATH.login}
              className="btn-x btn-x--ghost"
              onClick={(e) => {
                e.preventDefault();
                go('login');
              }}
            >
              Iniciar sesión
              <span className="btn-x__icon">
                <LogIn size={17} aria-hidden="true" />
              </span>
            </a>

            <button
              type="button"
              className="btn-x btn-x--accent"
              onClick={() => go('signup')}
            >
              Acceso Inmediato
              <span className="btn-x__icon">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </button>
          </div>
        </nav>

        <div className="site-header__actions">
          <a
            href={ROUTE_TO_PATH.login}
            className={`site-header__login${currentRoute === 'login' ? ' is-active' : ''}`}
            aria-current={currentRoute === 'login' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              go('login');
            }}
          >
            <LogIn size={15} aria-hidden="true" />
            Iniciar sesión
          </a>

          <button
            type="button"
            className="btn-x btn-x--accent site-header__cta"
            onClick={() => go('signup')}
          >
            Acceso Inmediato
            <span className="btn-x__icon">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </button>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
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
