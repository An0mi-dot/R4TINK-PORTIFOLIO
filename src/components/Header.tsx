import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'commissions', label: 'COMISSÕES' },
  { id: 'gallery', label: 'GALERIA' },
  { id: 'about', label: 'SOBRE MIM' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(226, 228, 233, 0.92)',
        backdropFilter: 'blur(6px)',
        borderBottom: '2px solid #080808',
      }}
    >
      <div
        className="header-inner"
        style={{
          maxWidth: '1140px',
          margin: '0 auto',
          padding: '12px 20px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
        }}
      >
        {/* Brand Identity */}
        <motion.button
          type="button"
          onClick={() => onNavigate('commissions')}
          whileHover={{ x: -2, y: -2 }}
          whileTap={{ x: 1, y: 1 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              border: '2px solid #080808',
              backgroundColor: '#D3D6DF',
              boxShadow: '3px 3px 0px #080808',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <img
              src="./assets/r4tink-avatar.png"
              alt="R4TINK Mascot"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>

          <div>
            <div
              className="font-display title-double-shadow"
              style={{
                fontSize: '2rem',
                lineHeight: 0.9,
              }}
            >
              R4TINK
            </div>
            <div
              style={{
                display: 'inline-block',
                backgroundColor: '#080808',
                color: '#FFFFFF',
                padding: '1px 6px',
                fontSize: '0.85rem',
                lineHeight: 1.1,
                marginTop: '2px',
                letterSpacing: '0.06em',
              }}
              className="font-display"
            >
              @R4TINK
            </div>
          </div>
        </motion.button>

        {/* Navigation Tabs */}
        <nav
          aria-label="Navegação principal"
          className="header-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                whileHover={{ y: -2 }}
                whileTap={{ y: 1 }}
                style={{
                  position: 'relative',
                  padding: '8px 16px',
                  border: '2px solid #080808',
                  backgroundColor: 'transparent',
                  color: isActive ? '#FFFFFF' : '#080808',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: isActive ? '4px 4px 0px #89C9DF' : '3px 3px 0px #B2B7C3',
                  transition: 'color 180ms ease, box-shadow 180ms ease',
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active-block"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: '#080808',
                      zIndex: 0,
                    }}
                  />
                )}
                <span
                  className="font-display"
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    fontSize: '1.25rem',
                    lineHeight: 1,
                  }}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </nav>

        {/* X / Twitter Direct Link */}
        <motion.a
          href="https://x.com/R4TINK"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: -2, y: -2 }}
          whileTap={{ x: 2, y: 2 }}
          className="brutal-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            textDecoration: 'none',
            fontSize: '1.15rem',
            lineHeight: 1,
          }}
        >
          <span>X / @R4TINK</span>
          <ArrowUpRight size={16} strokeWidth={2.5} />
        </motion.a>
      </div>
    </motion.header>
  );
}
