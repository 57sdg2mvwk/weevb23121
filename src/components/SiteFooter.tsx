import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Globe, Instagram, Linkedin, MessageCircle, Twitter, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ROUTE_TO_PATH,
  WHATSAPP_SUPPORT_DISPLAY,
  WHATSAPP_SUPPORT_URL,
  type RouteId,
} from '../data/assets';
import { BrandLogoMark } from './Header';
import type { ArticleOrDetail } from './Modals';

interface SiteFooterProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenDetail: (detail: ArticleOrDetail) => void;
}

export function SiteFooter({ onNavigate, onOpenDetail }: SiteFooterProps) {
  const { lang, setLang, tr } = useLanguage();
  const [newsEmail, setNewsEmail] = useState('');
  const [newsMsg, setNewsMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const val = newsEmail.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setNewsMsg({
        text: tr('Ingresa un correo electrónico válido.', 'Please enter a valid corporate email address.'),
        type: 'error',
      });
      return;
    }
    setNewsMsg({
      text: tr(
        '¡Suscripción confirmada! Recibirás nuestro boletín logístico semanal.',
        'Subscribed! You will receive our weekly freight operations digest.'
      ),
      type: 'success',
    });
    setNewsEmail('');
  };

  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div className="footer__brand">
              <a
                aria-label={tr('Inicio WiseShips', 'WiseShips Home')}
                className="brand"
                href={ROUTE_TO_PATH['home-1']}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home-1');
                }}
              >
                <BrandLogoMark />
                WiseShips
              </a>
              <p className="footer__about">
                {tr(
                  'Plataforma integral de gestión logística para Freight Forwarders y empresas de inspecciones: cotizador multimodal, control de embarques y contenedores, bóveda S3 y CFDI 4.0 con mejoras cada semana.',
                  'All-in-one cloud operating platform for Freight Forwarders and inspection teams: multimodal quoting, ISO container control, AWS S3 vaults, and SAT CFDI 4.0 shipped weekly by our in-house engineers.'
                )}
              </p>
              <div className="footer__social">
                <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} aria-hidden="true" />
                </a>
                <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                  <Twitter size={18} aria-hidden="true" />
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram size={18} aria-hidden="true" />
                </a>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <Youtube size={18} aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${WHATSAPP_SUPPORT_DISPLAY}`}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <h2 className="footer__title">{tr('Empresa', 'Company')}</h2>
              <ul className="footer__links">
                <li>
                  <a
                    href={ROUTE_TO_PATH.about}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('about');
                    }}
                  >
                    {tr('Nosotros', 'About Us')}
                  </a>
                </li>
                <li>
                  <a
                    href="/home-1#process"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home-1', 'process');
                    }}
                  >
                    {tr('Implementación', 'Onboarding')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH.signup}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('signup');
                    }}
                  >
                    {tr('Probar Plataforma', 'Try Platform')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH.careers}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('careers');
                    }}
                  >
                    {tr('Empleo / Careers', 'Careers')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH['book-call']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('book-call');
                    }}
                  >
                    {tr('Contacto y Agenda', 'Contact & Book Demo')}
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">
                    WhatsApp {WHATSAPP_SUPPORT_DISPLAY}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer__title">{tr('Plataforma', 'Platform')}</h2>
              <ul className="footer__links">
                <li>
                  <a
                    href="/home-1#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home-1', 'services');
                    }}
                  >
                    {tr('CRM Forwarder', 'Forwarder CRM')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH['service-parcel-shipping']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('service-parcel-shipping');
                    }}
                  >
                    {tr('Paquetería, LTL y FTL', 'Parcel, LTL & FTL')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH['service-document-processing']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('service-document-processing');
                    }}
                  >
                    {tr('Aduanas y Bóveda S3', 'Customs & AWS S3 Vault')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH['use-cases']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('use-cases');
                    }}
                  >
                    {tr('Casos de Uso', 'Use Cases')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH.compare}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('compare');
                    }}
                  >
                    {tr('WiseShips vs. Zoho y Kommo', 'WiseShips vs. Zoho & Kommo')}
                  </a>
                </li>
                <li>
                  <a
                    href="/home-1#demo"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home-1', 'demo');
                    }}
                  >
                    {tr('Flujo CRM en Vivo', 'Live CRM Workflow')}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer__title">{tr('Tools y Recursos', 'Tools & Resources')}</h2>
              <ul className="footer__links">
                <li>
                  <a
                    href={ROUTE_TO_PATH['tools-glossary']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('tools-glossary');
                    }}
                  >
                    {tr('Glosario Logístico', 'Freight Glossary')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH['tools-cbm-calculator']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('tools-cbm-calculator');
                    }}
                  >
                    {tr('Calculadora CBM 3D', '3D CBM Calculator')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH['tools-pdf-compressor']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('tools-pdf-compressor');
                    }}
                  >
                    {tr('Compresor PDF VUCEM', 'VUCEM PDF Compressor')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH.blog}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('blog');
                    }}
                  >
                    {tr('Blog Logístico', 'Freight Blog')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH['book-call']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('book-call');
                    }}
                  >
                    {tr('Agendar Reunión', 'Book a Call')}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH.login}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('login');
                    }}
                  >
                    {tr('Acceso Clientes', 'Client Portal')}
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer__news">
              <h2 className="footer__title">{tr('Newsletter', 'Newsletter')}</h2>
              <p>
                {tr(
                  'Guías semanales sobre operación Forwarder y CFDI.',
                  'Weekly playbooks on freight forwarding and trade automation.'
                )}
              </p>
              <form className="footer__form" onSubmit={handleSubscribe} noValidate>
                <label className="sr-only" htmlFor="newsEmail">
                  {tr('Correo electrónico', 'Email address')}
                </label>
                <input
                  type="email"
                  id="newsEmail"
                  name="email"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder={tr('tu@empresa.com', 'you@company.com')}
                  required
                />
                <button type="submit" aria-label={tr('Suscribirse', 'Subscribe')}>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </form>
              {newsMsg && (
                <p className={`footer__msg is-${newsMsg.type}`} aria-live="polite">
                  {newsMsg.text}
                </p>
              )}
            </div>
          </div>

          <div className="footer__word" aria-hidden="true">
            WiseShips
          </div>

          <div className="footer__bottom">
            <span>
              {tr('© 2026 WiseShips. Todos los derechos reservados.', '© 2026 WiseShips. All rights reserved.')}
            </span>

            <div className="flex flex-wrap items-center gap-4">
              <div
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5"
                role="group"
                aria-label={tr('Idioma', 'Language')}
              >
                <Globe size={12} className="ml-2 mr-1 text-white/60" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  aria-pressed={lang === 'es'}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer border-0 ${
                    lang === 'es' ? 'bg-[#D4FF3F] text-[#111111]' : 'bg-transparent text-white/75 hover:text-white'
                  }`}
                >
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer border-0 ${
                    lang === 'en' ? 'bg-[#D4FF3F] text-[#111111]' : 'bg-transparent text-white/75 hover:text-white'
                  }`}
                >
                  English
                </button>
              </div>

              <nav aria-label={tr('Legal', 'Legal')}>
                <a
                  href="#privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: 'Legal',
                      title: tr('Aviso de Privacidad', 'Privacy Notice'),
                      summary: tr(
                        'WiseShips resguarda los expedientes de embarque, tarifas y documentos fiscales de cada cliente bajo acuerdos de confidencialidad y almacenamiento aislado por empresa.',
                        'WiseShips safeguards every client’s shipment records, carrier rate sheets, and customs files under strict confidentiality and tenant-isolated cloud storage.'
                      ),
                      bullets: [
                        tr(
                          'Cifrado AES-256 en reposo (AWS S3) y TLS 1.3 en tránsito',
                          'AES-256 encryption at rest (AWS S3) and TLS 1.3 in transit'
                        ),
                        tr(
                          'Aislamiento multi-empresa y control de permisos por rol',
                          'Multi-tenant isolation and role-based access control'
                        ),
                        tr(
                          'Tus tarifas, clientes y pedimentos nunca se comparten con terceros',
                          'Your carrier rates, shippers, and customs entries are never shared with third parties'
                        ),
                      ],
                    });
                  }}
                >
                  {tr('Aviso de Privacidad', 'Privacy Policy')}
                </a>
                <a
                  href="#terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail({
                      tag: 'Legal',
                      title: tr('Términos de Servicio', 'Terms of Service'),
                      summary: tr(
                        'Acceso corporativo continuo a WiseShips con actualizaciones semanales liberadas por nuestro equipo propio de ingeniería.',
                        'Continuous enterprise cloud access to WiseShips with weekly updates shipped by our in-house engineering team.'
                      ),
                      bullets: [
                        tr(
                          'Actualizaciones y mejoras cada semana desarrolladas en casa',
                          'Weekly product releases built by our in-house engineers'
                        ),
                        tr(
                          'Exportación completa de tus embarques, inspecciones, clientes y XML/PDF en todo momento',
                          'Full data portability for shipments, inspection reports, and XML/PDF archives anytime'
                        ),
                        tr(
                          'Desarrollo opcional de módulos a la medida y migración asistida desde Excel',
                          'Optional custom module development and assisted migration from spreadsheets'
                        ),
                      ],
                    });
                  }}
                >
                  {tr('Términos', 'Terms')}
                </a>
              </nav>
            </div>
          </div>
        </div>
      </footer>

      <button
        className={`to-top${showTop ? ' is-visible' : ''}`}
        type="button"
        aria-label={tr('Volver arriba', 'Back to top')}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>

      <a
        className="wa-support-fab"
        href={WHATSAPP_SUPPORT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${tr('Soporte por WhatsApp', 'WhatsApp Support')} ${WHATSAPP_SUPPORT_DISPLAY}`}
      >
        <span className="wa-support-fab__dot" aria-hidden="true">
          <MessageCircle size={16} />
        </span>
        <span className="wa-support-fab__label">{tr('Soporte WhatsApp', 'WhatsApp Support')}</span>
        <span className="wa-support-fab__num">{WHATSAPP_SUPPORT_DISPLAY}</span>
      </a>
    </>
  );
}
