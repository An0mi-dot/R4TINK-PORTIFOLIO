import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X as CloseIcon } from 'lucide-react';
import { ARTWORKS, type GalleryItem } from '../data/artworks';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, clipPath: 'inset(0 0 100% 0)' },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function GalleryPage() {
  const [selectedArt, setSelectedArt] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedArt) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArt(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedArt]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}
    >
      {/* Header */}
      <motion.section variants={itemVariants}>
        <h1
          className="font-display title-double-shadow"
          style={{
            margin: 0,
            fontSize: 'clamp(3.2rem, 9vw, 5.6rem)',
            lineHeight: 0.85,
          }}
        >
          GALERIA
        </h1>
      </motion.section>

      {/* Pure Enumerated Artwork Grid */}
      <motion.section
        variants={itemVariants}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
          gap: '16px',
        }}
      >
        {ARTWORKS.map((art) => (
          <motion.button
            key={art.id}
            type="button"
            variants={itemVariants}
            onClick={() => setSelectedArt(art)}
            onContextMenu={(e) => e.preventDefault()}
            whileHover={{ y: -4, boxShadow: '8px 8px 0px #080808' }}
            whileTap={{ scale: 0.98 }}
            style={{
              border: '2px solid #080808',
              backgroundColor: '#D3D6DF',
              boxShadow: '5px 5px 0px #080808',
              padding: 0,
              cursor: 'pointer',
              overflow: 'hidden',
              display: 'block',
              aspectRatio: '4 / 5',
              position: 'relative',
              userSelect: 'none',
            }}
          >
            <img
              src={art.imageUrl}
              alt={art.label}
              loading="lazy"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            />
          </motion.button>
        ))}
      </motion.section>

      {/* Lightbox Modal rendered in document.body portal above header */}
      {createPortal(
        <AnimatePresence>
          {selectedArt && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArt(null)}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9998,
                backgroundColor: 'rgba(8, 8, 8, 0.88)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
                overscrollBehavior: 'contain',
              }}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 12 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                  maxWidth: '820px',
                  width: '100%',
                  maxHeight: '90vh',
                  border: '3px solid #080808',
                  backgroundColor: '#ECEEF2',
                  boxShadow: '10px 10px 0px #89C9DF',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  userSelect: 'none',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    backgroundColor: '#080808',
                    color: '#FFFFFF',
                    flexShrink: 0,
                  }}
                >
                  <span className="font-display" style={{ fontSize: '1.5rem', lineHeight: 1 }}>
                    {selectedArt.label}
                  </span>
                  <button
                    type="button"
                    aria-label="Fechar visualização"
                    onClick={() => setSelectedArt(null)}
                    style={{
                      background: '#FFFFFF',
                      color: '#080808',
                      border: 'none',
                      padding: '6px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CloseIcon size={18} strokeWidth={2.5} />
                  </button>
                </div>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    backgroundColor: '#D3D6DF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={selectedArt.imageUrl}
                    alt={selectedArt.label}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    style={{
                      width: '100%',
                      maxHeight: 'calc(90vh - 48px)',
                      objectFit: 'contain',
                      display: 'block',
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </motion.div>
  );
}
