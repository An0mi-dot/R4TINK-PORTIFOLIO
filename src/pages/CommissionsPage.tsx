import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { PriceTier } from '../types';

const PROCEDURE_STEPS = [
  { num: '1.', text: 'ENVIE NA DM OS DETALHES E REFERÊNCIAS DA SUA IDEIA.' },
  { num: '2.', text: 'PAGAMENTO DE 50% DE ENTRADA PARA INICIAR O PEDIDO.' },
  { num: '3.', text: 'ENVIO O RASCUNHO [REVISÕES ILIMITADAS ATÉ APROVAR].' },
  { num: '4.', text: "FINALIZO A ARTE E ENTREGO SEM MARCA D'ÁGUA APÓS OS 50% FINAIS." },
];

const DO_ITEMS = ['OCS', 'FANART', 'FURRY'];
const DONT_ITEMS = ['FUNDOS SUPER DETALHADOS', 'MECHAS', 'GORE', 'NSFW'];

const SIMPLE_TIERS: PriceTier[] = [
  { id: 'simple-busto', style: 'SIMPLES', type: 'BUSTO', price: 25 },
  { id: 'simple-half', style: 'SIMPLES', type: 'HALF BODY', price: 40 },
  { id: 'simple-full', style: 'SIMPLES', type: 'FULL BODY', price: 60 },
];

const DETAILED_TIERS: PriceTier[] = [
  { id: 'detailed-busto', style: 'DETALHADO', type: 'BUSTO', price: 45 },
  { id: 'detailed-half', style: 'DETALHADO', type: 'HALF BODY', price: 70 },
  { id: 'detailed-full', style: 'DETALHADO', type: 'FULL BODY', price: 95 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const blockVariants = {
  hidden: { opacity: 0, y: 26, clipPath: 'inset(0 0 100% 0)' },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: {
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function CommissionsPage() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
    >
      {/* Top Title Block: COMMISSION + @R4TINK */}
      <motion.section variants={blockVariants} style={{ paddingTop: '6px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <h1
              className="font-display title-double-shadow"
              style={{
                margin: 0,
                fontSize: 'clamp(3.6rem, 10vw, 6.4rem)',
                lineHeight: 0.85,
                letterSpacing: '0.04em',
              }}
            >
              COMMISSION
            </h1>
            <div
              className="font-display"
              style={{
                fontSize: '1.65rem',
                marginTop: '6px',
                color: '#080808',
                letterSpacing: '0.05em',
              }}
            >
              @R4TINK
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            style={{
              border: '2px solid #080808',
              backgroundColor: '#FFFFFF',
              padding: '8px 14px',
              boxShadow: '4px 4px 0px #080808',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              style={{
                width: '10px',
                height: '10px',
                backgroundColor: '#89C9DF',
                border: '1.5px solid #080808',
                display: 'inline-block',
              }}
            />
            <span className="font-mono-tech" style={{ fontSize: '12px', fontWeight: 700 }}>
              COMISSÕES // ABERTAS
            </span>
          </motion.div>
        </div>
      </motion.section>

      {/* Row 1: Mascot + Vertical R A T I N K | Procedimento das Comissões */}
      <motion.section
        variants={blockVariants}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '22px',
          alignItems: 'stretch',
        }}
      >
        {/* Left: Mascot Frame + Vertical R A T I N K */}
        <div
          style={{
            display: 'flex',
            alignItems: 'stretch',
            gap: '10px',
          }}
        >
          <motion.div
            whileHover={{ x: -3, y: -3, boxShadow: '9px 9px 0px #080808' }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            style={{
              flex: 1,
              border: '3px solid #080808',
              backgroundColor: '#D3D6DF',
              boxShadow: '6px 6px 0px #080808',
              overflow: 'hidden',
              position: 'relative',
              minHeight: '260px',
              cursor: 'pointer',
            }}
          >
            <img
              src="./assets/r4tink-avatar.png"
              alt="Mascote R4TINK"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </motion.div>

          {/* Vertical R A T I N K strip */}
          <div
            aria-hidden="true"
            className="font-display"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '4px 2px',
              fontSize: '1.85rem',
              lineHeight: 0.95,
              color: '#080808',
              userSelect: 'none',
            }}
          >
            {'RATINK'.split('').map((char, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.25, x: 2 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Right: Procedimento das Comissões */}
        <div
          className="pattern-halftone"
          style={{
            backgroundColor: '#AEB4C0',
            border: '2px solid #080808',
            boxShadow: '6px 6px 0px #080808',
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '16px',
            position: 'relative',
          }}
        >
          <div
            style={{
              borderBottom: '2px solid #080808',
              paddingBottom: '8px',
            }}
          >
            <h2
              className="font-display"
              style={{
                margin: 0,
                fontSize: 'clamp(1.7rem, 3.2vw, 2.2rem)',
                lineHeight: 1,
                color: '#080808',
                textAlign: 'center',
              }}
            >
              PROCEDIMENTO DAS COMISSÕES
            </h2>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              marginTop: '-2px',
            }}
          >
            {PROCEDURE_STEPS.map((step, idx) => {
              const isHighlighted = activeStep === idx;
              return (
                <motion.button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(isHighlighted ? null : idx)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  style={{
                    textAlign: 'left',
                    border: '2px solid',
                    borderColor: isHighlighted ? '#080808' : 'rgba(8,8,8,0.22)',
                    backgroundColor: isHighlighted ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
                    padding: '9px 12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '10px',
                    boxShadow: isHighlighted ? '4px 4px 0px #080808' : 'none',
                    transition: 'background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease',
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: '1.35rem',
                      color: '#080808',
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </span>
                  <span
                    className="font-display"
                    style={{
                      fontSize: '1.2rem',
                      lineHeight: 1.15,
                      color: '#080808',
                    }}
                  >
                    {step.text}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Row 2: O QUE EU FAÇO | O QUE EU NÃO FAÇO */}
      <motion.section
        variants={blockVariants}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '22px',
        }}
      >
        {/* O QUE EU FAÇO */}
        <motion.div
          whileHover={{ y: -3, boxShadow: '8px 8px 0px #080808' }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="pattern-halftone"
          style={{
            backgroundColor: '#CBE5EF',
            border: '2px solid #080808',
            boxShadow: '6px 6px 0px #080808',
            padding: '18px 20px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            style={{
              position: 'absolute',
              right: '12px',
              bottom: '8px',
              width: '105px',
              height: '105px',
              opacity: 0.22,
              pointerEvents: 'none',
            }}
          >
            <path
              d="M22 64 L48 90 L98 30"
              fill="none"
              stroke="#080808"
              strokeWidth="16"
              strokeLinecap="square"
            />
          </svg>

          <div
            style={{
              backgroundColor: '#89C9DF',
              border: '2px solid #080808',
              padding: '6px 14px',
              display: 'inline-block',
              marginBottom: '14px',
              boxShadow: '3px 3px 0px #080808',
            }}
          >
            <h3
              className="font-display"
              style={{
                margin: 0,
                fontSize: '1.85rem',
                lineHeight: 1,
                color: '#FFFFFF',
                textShadow: '2px 2px 0px rgba(8,8,8,0.25)',
              }}
            >
              O QUE EU FAÇO
            </h3>
          </div>

          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {DO_ITEMS.map((item) => (
              <motion.li
                key={item}
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 400 }}
                className="font-display"
                style={{
                  fontSize: '1.7rem',
                  lineHeight: 1.08,
                  color: '#080808',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    backgroundColor: '#080808',
                    display: 'inline-block',
                  }}
                />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* O QUE EU NÃO FAÇO */}
        <motion.div
          whileHover={{ y: -3, boxShadow: '8px 8px 0px #080808' }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="pattern-halftone"
          style={{
            backgroundColor: '#E7B9BC',
            border: '2px solid #080808',
            boxShadow: '6px 6px 0px #080808',
            padding: '18px 20px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            style={{
              position: 'absolute',
              right: '12px',
              bottom: '8px',
              width: '105px',
              height: '105px',
              opacity: 0.2,
              pointerEvents: 'none',
            }}
          >
            <circle cx="60" cy="60" r="42" fill="none" stroke="#080808" strokeWidth="14" />
            <line x1="30" y1="30" x2="90" y2="90" stroke="#080808" strokeWidth="14" />
          </svg>

          <div
            style={{
              backgroundColor: '#DF7F82',
              border: '2px solid #080808',
              padding: '6px 14px',
              display: 'inline-block',
              marginBottom: '14px',
              boxShadow: '3px 3px 0px #080808',
            }}
          >
            <h3
              className="font-display"
              style={{
                margin: 0,
                fontSize: '1.85rem',
                lineHeight: 1,
                color: '#FFFFFF',
                textShadow: '2px 2px 0px rgba(8,8,8,0.25)',
              }}
            >
              O QUE EU NÃO FAÇO
            </h3>
          </div>

          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {DONT_ITEMS.map((item) => (
              <motion.li
                key={item}
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 400 }}
                className="font-display"
                style={{
                  fontSize: '1.6rem',
                  lineHeight: 1.08,
                  color: '#080808',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '2px',
                    backgroundColor: '#080808',
                    display: 'inline-block',
                  }}
                />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.section>

      {/* Row 3: PREÇOS Header Banner */}
      <motion.section variants={blockVariants} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          className="pattern-halftone"
          style={{
            backgroundColor: '#AEB4C0',
            border: '2px solid #080808',
            boxShadow: '6px 6px 0px #080808',
            padding: '14px 24px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div
            className="pattern-stripes"
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '180px',
              pointerEvents: 'none',
            }}
          />
          <h2
            className="font-display title-double-shadow-white"
            style={{
              margin: 0,
              fontSize: 'clamp(2.4rem, 5vw, 3.4rem)',
              lineHeight: 0.9,
              position: 'relative',
              zIndex: 1,
            }}
          >
            PREÇOS
          </h2>
        </div>

        {/* Pricing Columns: SIMPLES & DETALHADO */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '22px',
          }}
        >
          <PriceColumn
            title="SIMPLES"
            subtitle="CORES BASE, SEM SOMBRAS OU EFEITOS"
            tiers={SIMPLE_TIERS}
          />
          <PriceColumn
            title="DETALHADO"
            subtitle="LUZ, SOMBRAS E EFEITOS, FULL RENDER"
            tiers={DETAILED_TIERS}
          />
        </div>
      </motion.section>

      {/* Contact CTA right below prices */}
      <motion.section
        variants={blockVariants}
        style={{
          border: '2px solid #080808',
          backgroundColor: '#FFFFFF',
          boxShadow: '6px 6px 0px #080808',
          padding: '18px 22px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
        }}
      >
        <div className="font-display" style={{ fontSize: '1.85rem', lineHeight: 1, color: '#080808' }}>
          INTERESSADO? ME CONTATE NO X
        </div>

        <motion.a
          href="https://x.com/R4TINK"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: -2, y: -2 }}
          whileTap={{ x: 1, y: 1 }}
          className="brutal-btn"
          style={{
            padding: '10px 20px',
            fontSize: '1.25rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            textDecoration: 'none',
          }}
        >
          <span>@R4TINK NO X</span>
          <ArrowUpRight size={18} strokeWidth={2.5} />
        </motion.a>
      </motion.section>
    </motion.div>
  );
}

interface PriceColumnProps {
  title: string;
  subtitle: string;
  tiers: PriceTier[];
}

function PriceColumn({ title, subtitle, tiers }: PriceColumnProps) {
  return (
    <motion.div
      whileHover={{ y: -3, boxShadow: '8px 8px 0px #080808' }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="pattern-halftone"
      style={{
        backgroundColor: '#AEB4C0',
        border: '2px solid #080808',
        boxShadow: '6px 6px 0px #080808',
        padding: '22px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        className="pattern-stripes"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '90px',
          height: '90px',
          pointerEvents: 'none',
        }}
      />

      <h3
        className="font-display title-double-shadow-white"
        style={{
          margin: 0,
          fontSize: '2.35rem',
          lineHeight: 0.95,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {title}
      </h3>
      <p
        className="font-display"
        style={{
          margin: '4px 0 18px 0',
          fontSize: '1.1rem',
          color: '#FFFFFF',
          letterSpacing: '0.04em',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {subtitle}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', position: 'relative', zIndex: 1 }}>
        {tiers.map((tier) => (
          <motion.div
            key={tier.id}
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 400 }}
            style={{
              width: '100%',
              border: '2px solid #080808',
              backgroundColor: '#ECEEF2',
              color: '#080808',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '3px 3px 0px #080808',
            }}
          >
            <span className="font-display" style={{ fontSize: '1.45rem', lineHeight: 1 }}>
              {tier.type}
            </span>
            <span className="font-display" style={{ fontSize: '1.55rem', lineHeight: 1 }}>
              R$ {tier.price}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
