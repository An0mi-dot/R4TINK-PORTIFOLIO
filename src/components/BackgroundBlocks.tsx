import { motion } from 'framer-motion';
import type { PageId } from '../types';

interface BackgroundBlocksProps {
  activePage: PageId;
}

const BLOCK_CONFIGS: Record<
  PageId,
  Array<{ top: string; left: string; width: string; height: string; bg: string; opacity: number }>
> = {
  commissions: [
    { top: '4%', left: '-4%', width: '34%', height: '240px', bg: '#D3D6DF', opacity: 0.9 },
    { top: '12%', left: '58%', width: '46%', height: '190px', bg: '#ECEEF2', opacity: 0.85 },
    { top: '34%', left: '14%', width: '28%', height: '300px', bg: '#C8CCD6', opacity: 0.55 },
    { top: '52%', left: '66%', width: '38%', height: '260px', bg: '#D3D6DF', opacity: 0.8 },
    { top: '76%', left: '-2%', width: '44%', height: '220px', bg: '#ECEEF2', opacity: 0.75 },
  ],
  gallery: [
    { top: '6%', left: '8%', width: '42%', height: '220px', bg: '#D3D6DF', opacity: 0.85 },
    { top: '18%', left: '62%', width: '38%', height: '280px', bg: '#C8CCD6', opacity: 0.65 },
    { top: '44%', left: '-3%', width: '32%', height: '240px', bg: '#ECEEF2', opacity: 0.85 },
    { top: '66%', left: '48%', width: '48%', height: '250px', bg: '#D3D6DF', opacity: 0.75 },
  ],
  about: [
    { top: '8%', left: '52%', width: '45%', height: '260px', bg: '#D3D6DF', opacity: 0.85 },
    { top: '24%', left: '-4%', width: '38%', height: '220px', bg: '#ECEEF2', opacity: 0.85 },
    { top: '54%', left: '24%', width: '50%', height: '240px', bg: '#C8CCD6', opacity: 0.5 },
  ],
};

export function BackgroundBlocks({ activePage }: BackgroundBlocksProps) {
  const blocks = BLOCK_CONFIGS[activePage];

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(8,8,8,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(8,8,8,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {blocks.map((block, idx) => (
        <motion.div
          key={`${activePage}-${idx}`}
          initial={{ opacity: 0, scale: 0.94, x: idx % 2 === 0 ? -28 : 28 }}
          animate={{
            opacity: block.opacity,
            scale: 1,
            x: 0,
          }}
          transition={{
            duration: 0.65,
            delay: 0.12 + idx * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: 'absolute',
            top: block.top,
            left: block.left,
            width: block.width,
            height: block.height,
            backgroundColor: block.bg,
          }}
        />
      ))}
    </div>
  );
}
