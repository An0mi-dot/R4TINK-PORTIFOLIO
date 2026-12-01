import { useState, useRef, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { BackgroundBlocks } from './components/BackgroundBlocks';
import { PageTransition } from './components/PageTransition';
import { AdminTerminal } from './components/AdminTerminal';
import { CommissionsPage } from './pages/CommissionsPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import type { PageId } from './types';

export function App() {
  const [activePage, setActivePage] = useState<PageId>('commissions');
  const [targetPage, setTargetPage] = useState<PageId>('commissions');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(() => window.location.hash === '#terminal');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Record 1 visit per browser session in production (skipping owner & #terminal)
  useEffect(() => {
    if (window.location.protocol === 'file:') return;

    const fullUrlLower = window.location.href.toLowerCase();
    if (fullUrlLower.includes('jguivianna') || fullUrlLower.includes('ignore=1')) {
      localStorage.setItem('r4tink_ignore_visits', '1');
      return;
    }

    if (window.location.hash === '#terminal') return;
    if (localStorage.getItem('r4tink_ignore_visits') === '1') return;
    if (sessionStorage.getItem('r4tink_visit_recorded')) return;

    const params = new URLSearchParams(window.location.search);
    const srcParam = (params.get('src') || params.get('utm_source') || '').toLowerCase();
    const ref = document.referrer.toLowerCase();

    let source: 'discord' | 'x' | 'direto' | 'outros' = 'direto';
    if (srcParam === 'discord' || ref.includes('discord.com') || ref.includes('discordapp.com')) {
      source = 'discord';
    } else if (
      srcParam === 'x' ||
      srcParam === 'twitter' ||
      ref.includes('t.co') ||
      ref.includes('x.com') ||
      ref.includes('twitter.com')
    ) {
      source = 'x';
    } else if (ref) {
      source = 'outros';
    }

    if (params.has('src') || params.has('utm_source')) {
      params.delete('src');
      params.delete('utm_source');
      const nextSearch = params.toString();
      const cleanUrl = window.location.pathname + (nextSearch ? `?${nextSearch}` : '') + window.location.hash;
      window.history.replaceState(null, '', cleanUrl);
    }

    sessionStorage.setItem('r4tink_visit_recorded', '1');
    fetch('/api/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source }),
    }).catch(() => {
      sessionStorage.removeItem('r4tink_visit_recorded');
    });
  }, []);

  // Listen for #terminal hash or Ctrl+Shift+K shortcut
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#terminal') {
        setTerminalOpen(true);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleCloseTerminal = () => {
    setTerminalOpen(false);
    if (window.location.hash === '#terminal') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleNavigate = (nextPage: PageId) => {
    if (nextPage === activePage || isTransitioning) return;

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setTargetPage(nextPage);
    setIsTransitioning(true);

    const swapTimer = window.setTimeout(() => {
      setActivePage(nextPage);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 390);

    const revealTimer = window.setTimeout(() => {
      setIsTransitioning(false);
    }, 560);

    timersRef.current.push(swapTimer, revealTimer);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        <BackgroundBlocks activePage={activePage} />
        <PageTransition isTransitioning={isTransitioning} targetPage={targetPage} />
        <AdminTerminal isOpen={terminalOpen} onClose={handleCloseTerminal} />
        <Header activePage={activePage} onNavigate={handleNavigate} />

        <main
          style={{
            position: 'relative',
            zIndex: 1,
            flex: 1,
            width: '100%',
            maxWidth: '1140px',
            margin: '0 auto',
            padding: '32px 20px 64px',
          }}
        >
          {activePage === 'commissions' && <CommissionsPage key="commissions" />}
          {activePage === 'gallery' && <GalleryPage key="gallery" />}
          {activePage === 'about' && <AboutPage key="about" />}
        </main>

        <footer
          style={{
            position: 'relative',
            zIndex: 1,
            borderTop: '2px solid #080808',
            backgroundColor: '#D3D6DF',
            padding: '16px 20px',
          }}
        >
          <div
            style={{
              maxWidth: '1140px',
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <a
              href="https://x.com/R4TINK"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#080808',
                textDecoration: 'none',
                borderBottom: '2px solid #080808',
              }}
            >
              HTTPS://X.COM/R4TINK
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
