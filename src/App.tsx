import { useCallback, useEffect, useRef, useState } from 'react';
import { CaseStudyRoiSection } from './components/CaseStudyRoiSection';
import { FaqBlogCtaFooter } from './components/FaqBlogCtaFooter';
import { Header, type SchemeId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BookingModal, DetailModal, type ArticleOrDetail } from './components/Modals';
import { ProblemServicesSection } from './components/ProblemServicesSection';
import { ProcessDemoSection } from './components/ProcessDemoSection';
import { SiteFooter } from './components/SiteFooter';
import { WhyTestimonialsPricingSection } from './components/WhyTestimonialsPricingSection';
import { AboutPage } from './components/pages/AboutPage';
import { BlogArticlePage } from './components/pages/BlogArticlePage';
import { BlogPage } from './components/pages/BlogPage';
import { BookCallPage } from './components/pages/BookCallPage';
import { CareersPage } from './components/pages/CareersPage';
import { CaseStudiesPage } from './components/pages/CaseStudiesPage';
import { ComparePage } from './components/pages/ComparePage';
import { ContactPage } from './components/pages/ContactPage';
import { LoginPage } from './components/pages/LoginPage';
import { ServiceDocumentProcessingPage } from './components/pages/ServiceDocumentProcessingPage';
import { ServiceParcelShippingPage } from './components/pages/ServiceParcelShippingPage';
import { SignupPage } from './components/pages/SignupPage';
import { ToolsCbmCalculatorPage } from './components/pages/ToolsCbmCalculatorPage';
import { ToolsGlossaryPage } from './components/pages/ToolsGlossaryPage';
import { ToolsHubPage } from './components/pages/ToolsHubPage';
import { ToolsPdfCompressorPage } from './components/pages/ToolsPdfCompressorPage';
import { UseCasesPage } from './components/pages/UseCasesPage';
import { useLanguage } from './context/LanguageContext';
import {
  getRouteTitle,
  resolveRouteFromPath,
  ROUTE_TO_PATH,
  type RouteId,
} from './data/assets';

const SCHEME_VARS: Record<SchemeId, Record<string, string>> = {
  'home-1': {},
  'home-2': {
    '--primary': '#2A1650',
    '--primary-soft': '#3D2470',
    '--hl': '#C9B5FF',
    '--hl-ink': '#2A1650',
    '--hl-text': '#7B57E0',
    '--secondary': '#C9B5FF',
    '--accent': '#2A1650',
    '--grad': 'linear-gradient(#2A1650, #2A1650)',
    '--ink': '#2A1650',
    '--surface': '#F6F3FC',
    '--card-2': '#F1ECFA',
    '--heading': '#1C1033',
    '--text': '#5A5368',
    '--muted': '#8F889C',
  },
  'home-3': {
    '--primary': '#0B2545',
    '--primary-soft': '#13345E',
    '--hl': '#FFC94A',
    '--hl-ink': '#0B2545',
    '--hl-text': '#C98500',
    '--secondary': '#FFC94A',
    '--accent': '#0B2545',
    '--grad': 'linear-gradient(#0B2545, #0B2545)',
    '--ink': '#0B2545',
    '--surface': '#F4F6F9',
    '--card-2': '#EEF2F7',
    '--heading': '#0B1A30',
    '--text': '#4E5A6B',
    '--muted': '#8691A1',
  },
};

export function App() {
  const [route, setRoute] = useState<RouteId>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [scheme, setScheme] = useState<SchemeId>('home-1');
  const [bookingOpen, setBookingOpen] = useState(false);
  const { lang, tr } = useLanguage();
  const [bookingTopic, setBookingTopic] = useState(() =>
    tr('Reunión operativa de 45 minutos', '45-minute technical call')
  );
  const [activeDetail, setActiveDetail] = useState<ArticleOrDetail | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const isAuthRoute = route === 'login' || route === 'signup';

  const navigate = useCallback((nextRoute: RouteId, hash?: string) => {
    const targetPath = ROUTE_TO_PATH[nextRoute] + (hash ? `#${hash}` : '');
    if (window.location.pathname + window.location.hash !== targetPath) {
      window.history.pushState({ route: nextRoute }, '', targetPath);
    }
    setRoute(nextRoute);
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = getRouteTitle(route, lang);
  }, [route, lang]);

  useEffect(() => {
    let rafId = 0;
    const applyProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyProgress);
      }
    };

    applyProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const sweepVisible = () => {
      const thresholdY = window.innerHeight * 1.06;
      els.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY && rect.bottom >= -40) {
          el.classList.add('is-visible');
        }
      });
    };

    sweepVisible();

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );
    els.forEach((el) => obs.observe(el));

    let sweepRaf = 0;
    const onScrollSweep = () => {
      if (!sweepRaf) {
        sweepRaf = window.requestAnimationFrame(() => {
          sweepRaf = 0;
          sweepVisible();
        });
      }
    };
    window.addEventListener('scroll', onScrollSweep, { passive: true });

    return () => {
      obs.disconnect();
      if (sweepRaf) window.cancelAnimationFrame(sweepRaf);
      window.removeEventListener('scroll', onScrollSweep);
    };
  }, [route]);

  const openBooking = useCallback(
    (topic?: string) => {
      setBookingTopic(topic || tr('Reunión operativa de 45 minutos', '45-minute technical call'));
      setBookingOpen(true);
    },
    [tr]
  );

  return (
    <div style={SCHEME_VARS[scheme] as React.CSSProperties}>
      <a className="skip-link" href="#main">
        {tr('Saltar al contenido', 'Skip to main content')}
      </a>

      {!isAuthRoute && (
        <div
          ref={progressBarRef}
          className="scroll-progress"
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
        />
      )}

      {!isAuthRoute && (
        <Header
          currentRoute={route}
          onNavigate={navigate}
          scheme={scheme}
          onSelectScheme={setScheme}
          onOpenBooking={openBooking}
        />
      )}

      <main id="main" style={{ overflowX: 'clip' }}>
        {route === 'home-1' && (
          <>
            <HeroSection
              onOpenBooking={openBooking}
              onNavigate={navigate}
            />
            <ProblemServicesSection onOpenDetail={setActiveDetail} onOpenBooking={openBooking} onNavigate={navigate} />
            <ProcessDemoSection onOpenBooking={openBooking} onNavigate={navigate} />
            <CaseStudyRoiSection onOpenDetail={setActiveDetail} onOpenBooking={openBooking} onNavigate={navigate} />
            <WhyTestimonialsPricingSection onOpenBooking={openBooking} onNavigate={navigate} />
            <FaqBlogCtaFooter onOpenBooking={openBooking} onOpenDetail={setActiveDetail} onNavigate={navigate} />
          </>
        )}

        {route === 'about' && (
          <AboutPage onNavigate={navigate} onOpenBooking={openBooking} onOpenDetail={setActiveDetail} />
        )}

        {route === 'use-cases' && (
          <UseCasesPage onNavigate={navigate} onOpenBooking={openBooking} onOpenDetail={setActiveDetail} />
        )}

        {route === 'case-studies' && (
          <CaseStudiesPage onNavigate={navigate} onOpenBooking={openBooking} onOpenDetail={setActiveDetail} />
        )}

        {route === 'contact' && (
          <ContactPage onNavigate={navigate} onOpenBooking={openBooking} onOpenDetail={setActiveDetail} />
        )}

        {route === 'service-document-processing' && (
          <ServiceDocumentProcessingPage
            onNavigate={navigate}
            onOpenBooking={openBooking}
            onOpenDetail={setActiveDetail}
          />
        )}

        {route === 'service-parcel-shipping' && (
          <ServiceParcelShippingPage
            onNavigate={navigate}
            onOpenBooking={openBooking}
            onOpenDetail={setActiveDetail}
          />
        )}

        {route === 'blog' && (
          <BlogPage onNavigate={navigate} onOpenBooking={openBooking} onOpenDetail={setActiveDetail} />
        )}

        {route === 'blog-ai-agents-vs-chatbots' && (
          <BlogArticlePage
            onNavigate={navigate}
            onOpenDetail={setActiveDetail}
          />
        )}

        {route === 'tools' && (
          <ToolsHubPage onNavigate={navigate} onOpenBooking={openBooking} />
        )}

        {route === 'tools-glossary' && (
          <ToolsGlossaryPage onNavigate={navigate} onOpenBooking={openBooking} />
        )}

        {route === 'tools-cbm-calculator' && (
          <ToolsCbmCalculatorPage onNavigate={navigate} onOpenBooking={openBooking} />
        )}

        {route === 'tools-pdf-compressor' && (
          <ToolsPdfCompressorPage onNavigate={navigate} onOpenBooking={openBooking} />
        )}

        {route === 'login' && (
          <LoginPage onNavigate={navigate} onOpenDetail={setActiveDetail} />
        )}

        {route === 'signup' && (
          <SignupPage onNavigate={navigate} onOpenDetail={setActiveDetail} />
        )}

        {route === 'book-call' && <BookCallPage onNavigate={navigate} />}

        {route === 'careers' && <CareersPage onNavigate={navigate} onOpenDetail={setActiveDetail} />}

        {route === 'compare' && <ComparePage onNavigate={navigate} />}
      </main>

      {!isAuthRoute && <SiteFooter onNavigate={navigate} onOpenDetail={setActiveDetail} />}

      <BookingModal
        open={bookingOpen}
        topic={bookingTopic}
        onClose={() => setBookingOpen(false)}
      />

      <DetailModal
        detail={activeDetail}
        onClose={() => setActiveDetail(null)}
        onBook={(topic) => openBooking(topic)}
      />
    </div>
  );
}

export default App;
