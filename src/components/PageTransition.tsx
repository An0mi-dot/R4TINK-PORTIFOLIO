import { AnimatePresence, motion } from 'framer-motion';
import type { PageId } from '../types';

interface PageTransitionProps {
  isTransitioning: boolean;
  targetPage: PageId;
}

const PAGE_LABELS: Record<PageId, { index: string; title: string; accent: string }> = {
  commissions: { index: '01', title: 'COMISSÕES', accent: '#89C9DF' },
  gallery: { index: '02', title: 'GALERIA', accent: '#E2E4E9' },
  about: { index: '03', title: 'SOBRE MIM', accent: '#DF7F82' },
};

const COLUMNS = [
  { bg: '#080808', fromTop: true, delay: 0 },
  { bg: '#AEB4C0', fromTop: false, delay: 0.04 },
  { bg: '#080808', fromTop: true, delay: 0.08 },
  { bg: '#D3D6DF', fromTop: false, delay: 0.12 },
  { bg: '#080808', fromTop: true, delay: 0.16 },
];

export function PageTransition({ isTransitioning, targetPage }: PageTransitionProps) {
  const info = PAGE_LABELS[targetPage];

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="brutal-shutter"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            pointerEvents: 'all',
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
          }}
        >
          {COLUMNS.map((col, i) => (
            <motion.div
              key={i}
              initial={{ y: col.fromTop ? '-105%' : '105%' }}
              animate={{ y: '0%' }}
              exit={{ y: col.fromTop ? '105%' : '-105%' }}
              transition={{
                duration: 0.36,
                delay: col.delay,
                ease: [0.77, 0, 0.175, 1],
              }}
              style={{
                backgroundColor: col.bg,
                borderRight: i < 4 ? '2px solid #080808' : 'none',
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {i === 2 && (
                <div
                  className="pattern-halftone-light"
                  style={{ position: 'absolute', inset: 0, opacity: 0.2 }}
                />
              )}
            </motion.div>
          ))}

          {/* Center Kinetic Stamp */}
          <motion.div
            initial={{ opacity: 0, scale: 0.86, skewX: -6 }}
            animate={{ opacity: 1, scale: 1, skewX: 0 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.24, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '3px solid #080808',
                boxShadow: `10px 10px 0px ${info.accent}`,
                padding: '18px 28px',
                textAlign: 'center',
                minWidth: 'min(82vw, 280px)',
              }}
            >
              <div
                className="font-mono-tech"
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  color: '#080808',
                  marginBottom: '4px',
                }}
              >
                // R4TINK [{info.index}]
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
                  lineHeight: 0.95,
                  color: '#080808',
                }}
              >
                {info.title}
              </div>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.32, delay: 0.16, ease: 'easeOut' }}
                style={{
                  height: '4px',
                  backgroundColor: '#080808',
                  marginTop: '10px',
                  transformOrigin: 'left',
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
