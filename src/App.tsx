import { useState, useRef, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { BackgroundBlocks } from './components/BackgroundBlocks';
import { PageTransition } from './components/PageTransition';
import { CommissionsPage } from './pages/CommissionsPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import type { PageId } from './types';

export function App() {
  const [activePage, setActivePage] = useState<PageId>('commissions');
  const [targetPage, setTargetPage] = useState<PageId>('commissions');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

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
