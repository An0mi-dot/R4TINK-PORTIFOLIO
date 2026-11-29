import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const blockVariants = {
  hidden: { opacity: 0, y: 24, clipPath: 'inset(0 0 100% 0)' },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function AboutPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}
    >
      {/* Header */}
      <motion.section variants={blockVariants}>
        <h1
          className="font-display title-double-shadow"
          style={{
            margin: 0,
            fontSize: 'clamp(3.2rem, 9vw, 5.6rem)',
            lineHeight: 0.85,
          }}
        >
          SOBRE MIM
        </h1>
      </motion.section>

      {/* Bio Layout */}
      <motion.section
        variants={blockVariants}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '22px',
          alignItems: 'start',
        }}
      >
        {/* Left: Framed Mascot Card */}
        <motion.div
          whileHover={{ x: -3, y: -3, boxShadow: '9px 9px 0px #080808' }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          style={{
            border: '3px solid #080808',
            backgroundColor: '#D3D6DF',
            boxShadow: '6px 6px 0px #080808',
            overflow: 'hidden',
            maxWidth: '380px',
            width: '100%',
            aspectRatio: '1 / 1',
            alignSelf: 'start',
            justifySelf: 'center',
          }}
        >
          <img
            src="./assets/r4tink-avatar.png"
            alt="R4TINK"
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
          />
        </motion.div>

        {/* Right: Bio Box */}
        <div
          className="pattern-halftone"
          style={{
            border: '2px solid #080808',
            backgroundColor: '#AEB4C0',
            boxShadow: '6px 6px 0px #080808',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '18px',
            position: 'relative',
          }}
        >
          <div
            style={{
              borderBottom: '2px solid #080808',
              paddingBottom: '10px',
            }}
          >
            <span className="font-display" style={{ fontSize: '2rem', lineHeight: 1 }}>
              R4TINK // ARTISTA INDEPENDENTE
            </span>
          </div>

          <div
            style={{
              border: '2px solid #080808',
              backgroundColor: '#ECEEF2',
              padding: '18px 20px',
              boxShadow: '4px 4px 0px #080808',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <p
              className="font-mono-tech"
              style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.65, color: '#080808' }}
            >
              Oi! Eu sou o <strong>R4TINK</strong>, artista independente focado em ilustrações digitais,
              personagens e criaturas.
            </p>
            <p
              className="font-mono-tech"
              style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.65, color: '#080808' }}
            >
              Trabalho em vários projetos pessoais e colaborações entre amigos. É por isso que a minha
              galeria mistura estilos e universos diferentes: desde{' '}
              <strong>ilustrações de classes e splash arts de monstros</strong> para o meu próprio sistema
              de <strong>RPG de mesa</strong>, até artes livres da minha <strong>persona</strong>.
            </p>
            <p
              className="font-mono-tech"
              style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.65, color: '#080808' }}
            >
              E sim, se você reparou na quantidade de <strong>ratinhos</strong> espalhados por aqui
              (incluindo o mascote), roedores como ratos e hamsters são o meu animal favorito e parte
              constante do que eu mais gosto de desenhar. Além disso, também gosto de{' '}
              <strong>programar no meu tempo livre</strong>, e foi assim que eu fiz este site de
              portfólio que você está acessando agora.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <motion.a
              href="https://x.com/R4TINK"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: -2, y: -2 }}
              whileTap={{ x: 1, y: 1 }}
              className="brutal-btn"
              style={{
                padding: '10px 16px',
                fontSize: '1.15rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none',
              }}
            >
              <span>@R4TINK NO X</span>
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </motion.a>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
