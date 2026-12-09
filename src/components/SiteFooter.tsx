import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Instagram, Linkedin, MessageCircle, Twitter, Youtube } from 'lucide-react';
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
      setNewsMsg({ text: 'Ingresa un correo electrónico válido.', type: 'error' });
      return;
    }
    setNewsMsg({ text: '¡Suscripción confirmada! Recibirás nuestro boletín logístico semanal.', type: 'success' });
    setNewsEmail('');
  };

  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div className="footer__brand">
              <a
                aria-label="Inicio WiseShips"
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
                Plataforma integral de gestión logística para Freight Forwarders y empresas de inspecciones: cotizador
                multimodal, control de embarques y contenedores, bóveda S3 y CFDI 4.0 con mejoras cada semana.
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
                  aria-label={`WhatsApp Soporte ${WHATSAPP_SUPPORT_DISPLAY}`}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <h2 className="footer__title">Empresa</h2>
              <ul className="footer__links">
                <li>
                  <a
                    href={ROUTE_TO_PATH.about}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('about');
                    }}
                  >
                    Nosotros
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
                    Implementación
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
                    Probar Plataforma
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
                    Empleo / Careers
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_TO_PATH.contact}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                  >
                    Contacto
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
              <h2 className="footer__title">Plataforma</h2>
              <ul className="footer__links">
                <li>
                  <a
                    href="/home-1#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home-1', 'services');
                    }}
                  >
                    CRM Forwarder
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
                    Guías FedEx, Estafeta y DHL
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
                    Aduanas y Bóveda S3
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
                    Casos de Uso
                  </a>
                </li>
                <li>
                  <a
                    href="/home-1#custom-modules"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home-1', 'custom-modules');
                    }}
                  >
                    Módulos a la Medida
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
                    Flujo CRM en Vivo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer__title">Tools y Recursos</h2>
              <ul className="footer__links">
                <li>
                  <a
                    href={ROUTE_TO_PATH['tools-glossary']}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('tools-glossary');
                    }}
                  >
                    Glosario Logístico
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
                    Calculadora CBM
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
                    Compresor PDF VUCEM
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
                    Blog Logístico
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
                    Agendar Reunión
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
                    Acceso Clientes
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer__news">
              <h2 className="footer__title">Newsletter</h2>
              <p>Guías semanales sobre operación Forwarder y CFDI.</p>
              <form className="footer__form" onSubmit={handleSubscribe} noValidate>
                <label className="sr-only" htmlFor="newsEmail">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="newsEmail"
                  name="email"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="tu@empresa.com"
                  required
                />
                <button type="submit" aria-label="Suscribirse">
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
            <span>© 2026 WiseShips. Todos los derechos reservados.</span>
            <nav aria-label="Legal">
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDetail({
                    tag: 'Legal',
                    title: 'Aviso de Privacidad',
                    summary:
                      'WiseShips resguarda los expedientes de embarque, tarifas y documentos fiscales de cada cliente bajo acuerdos de confidencialidad y almacenamiento aislado por empresa.',
                    bullets: [
                      'Cifrado AES-256 en reposo (AWS S3) y TLS 1.3 en tránsito',
                      'Aislamiento multi-empresa y control de permisos por rol',
                      'Tus tarifas, clientes y pedimentos nunca se comparten con terceros',
                    ],
                  });
                }}
              >
                Aviso de Privacidad
              </a>
              <a
                href="#terms"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDetail({
                    tag: 'Legal',
                    title: 'Términos de Servicio',
                    summary:
                      'Acceso corporativo continuo a WiseShips con actualizaciones semanales liberadas por nuestro equipo propio de ingeniería.',
                    bullets: [
                      'Actualizaciones y mejoras cada semana desarrolladas en casa',
                      'Exportación completa de tus embarques, inspecciones, clientes y XML/PDF en todo momento',
                      'Desarrollo opcional de módulos a la medida y migración asistida desde Excel',
                    ],
                  });
                }}
              >
                Términos
              </a>
            </nav>
          </div>
        </div>
      </footer>

      <button
        className={`to-top${showTop ? ' is-visible' : ''}`}
        type="button"
        aria-label="Volver arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>

      <a
        className="wa-support-fab"
        href={WHATSAPP_SUPPORT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Soporte por WhatsApp ${WHATSAPP_SUPPORT_DISPLAY}`}
      >
        <span className="wa-support-fab__dot" aria-hidden="true">
          <MessageCircle size={16} />
        </span>
        <span className="wa-support-fab__label">Soporte WhatsApp</span>
        <span className="wa-support-fab__num">{WHATSAPP_SUPPORT_DISPLAY}</span>
      </a>
    </>
  );
}
