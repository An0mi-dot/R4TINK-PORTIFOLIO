import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, RefreshCw, X as CloseIcon, Lock } from 'lucide-react';

interface DayStat {
  date: string;
  count: number;
}

interface StatsResponse {
  total: number;
  unique?: number;
  repeat?: number;
  today: number;
  periodTotal: number;
  daysCount: number;
  sources?: {
    discord: number;
    x: number;
    direto: number;
    outros: number;
  };
  days: DayStat[];
}

interface AdminTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_DAYS = [7, 14, 30, 90];

export function AdminTerminal({ isOpen, onClose }: AdminTerminalProps) {
  const [password, setPassword] = useState('');
  const [savedPassword, setSavedPassword] = useState<string | null>(null);
  const [days, setDays] = useState<number>(14);
  const [customDaysInput, setCustomDaysInput] = useState<string>('14');
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const fetchStats = useCallback(async (pwd: string, rangeDays: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pwd, days: rangeDays }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Erro ao autenticar');
        if (res.status === 401) {
          setSavedPassword(null);
          setStats(null);
        }
        return;
      }

      setSavedPassword(pwd);
      setStats(data);
      localStorage.setItem('r4tink_ignore_visits', '1');
    } catch {
      setError('Falha de conexão com a API (/api/stats).');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    fetchStats(password, days);
  };

  const handleChangeRange = (nextDays: number) => {
    const clamped = Math.max(1, Math.min(365, nextDays));
    setDays(clamped);
    setCustomDaysInput(String(clamped));
    if (savedPassword) {
      fetchStats(savedPassword, clamped);
    }
  };

  const handleCustomDaysSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(customDaysInput);
    if (Number.isFinite(parsed) && parsed >= 1) {
      handleChangeRange(Math.floor(parsed));
    }
  };

  const handleResetStats = async () => {
    if (!savedPassword) return;
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: savedPassword }),
      });
      if (res.ok) {
        setConfirmReset(false);
        await fetchStats(savedPassword, days);
      }
    } finally {
      setLoading(false);
    }
  };

  const maxDayCount = stats ? Math.max(1, ...stats.days.map((d) => d.count)) : 1;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(8, 8, 8, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '760px',
              maxHeight: '90vh',
              backgroundColor: '#111215',
              color: '#ECEEF2',
              border: '3px solid #ECEEF2',
              boxShadow: '10px 10px 0px #89C9DF',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Terminal Title Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 16px',
                backgroundColor: '#080808',
                borderBottom: '2px solid #ECEEF2',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Terminal size={18} color="#89C9DF" />
                <span className="font-display" style={{ fontSize: '1.45rem', letterSpacing: '0.05em' }}>
                  R4TINK // TERMINAL DE ACESSOS
                </span>
              </div>

              <button
                type="button"
                aria-label="Fechar terminal"
                onClick={onClose}
                style={{
                  background: '#ECEEF2',
                  color: '#080808',
                  border: 'none',
                  padding: '5px',
                  cursor: 'pointer',
                  display: 'flex',
                }}
              >
                <CloseIcon size={18} strokeWidth={2.5} />
              </button>
            </div>

            {/* Body */}
            <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
              {!savedPassword || !stats ? (
                <form
                  onSubmit={handleLogin}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    maxWidth: '400px',
                    margin: '24px auto',
                  }}
                >
                  <div
                    className="font-mono-tech"
                    style={{ fontSize: '12px', color: '#89C9DF', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Lock size={14} />
                    <span>AUTENTICAÇÃO NECESSÁRIA</span>
                  </div>

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="DIGITE A SENHA..."
                    autoFocus
                    className="font-mono-tech"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      backgroundColor: '#080808',
                      color: '#FFFFFF',
                      border: '2px solid #ECEEF2',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />

                  {error && (
                    <motion.div
                      initial={{ x: -6 }}
                      animate={{ x: [0, -6, 6, -4, 4, 0] }}
                      transition={{ duration: 0.3 }}
                      className="font-mono-tech"
                      style={{
                        backgroundColor: '#DF7F82',
                        color: '#080808',
                        padding: '8px 12px',
                        fontSize: '12px',
                        fontWeight: 700,
                        border: '2px solid #080808',
                      }}
                    >
                      [ERRO] {error}
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="font-display"
                    style={{
                      padding: '10px 18px',
                      backgroundColor: '#89C9DF',
                      color: '#080808',
                      border: '2px solid #ECEEF2',
                      boxShadow: '4px 4px 0px #ECEEF2',
                      fontSize: '1.35rem',
                      cursor: loading ? 'wait' : 'pointer',
                    }}
                  >
                    {loading ? 'VERIFICANDO...' : 'ACESSAR TERMINAL'}
                  </button>
                </form>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {/* Top Summary Metrics */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                      gap: '12px',
                    }}
                  >
                    <MetricCard label="PESSOAS ÚNICAS" value={stats.unique ?? stats.total} accent="#89C9DF" />
                    <MetricCard label="ACESSOS REPETIDOS" value={stats.repeat ?? 0} accent="#DF7F82" />
                    <MetricCard label="TOTAL DE VISITAS" value={stats.total} accent="#ECEEF2" />
                    <MetricCard label="ACESSOS HOJE" value={stats.today} accent="#AEB4C0" />
                  </div>

                  {/* Traffic Sources */}
                  {stats.sources && (
                    <div
                      style={{
                        border: '2px solid rgba(236,238,242,0.35)',
                        backgroundColor: '#080808',
                        padding: '10px 14px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                        gap: '10px',
                      }}
                    >
                      <SourceBadge label="DISCORD" value={stats.sources.discord} color="#89C9DF" />
                      <SourceBadge label="X / TWITTER" value={stats.sources.x} color="#ECEEF2" />
                      <SourceBadge label="DIRETO" value={stats.sources.direto} color="#AEB4C0" />
                      <SourceBadge label="OUTROS" value={stats.sources.outros} color="#DF7F82" />
                    </div>
                  )}

                  {/* Period Selector */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      borderTop: '1px solid rgba(236,238,242,0.2)',
                      borderBottom: '1px solid rgba(236,238,242,0.2)',
                      padding: '12px 0',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                      <span className="font-mono-tech" style={{ fontSize: '11px', opacity: 0.75, marginRight: '4px' }}>
                        PERÍODO:
                      </span>
                      {PRESET_DAYS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => handleChangeRange(d)}
                          className="font-mono-tech"
                          style={{
                            padding: '5px 10px',
                            fontSize: '12px',
                            fontWeight: 700,
                            border: '2px solid #ECEEF2',
                            backgroundColor: days === d ? '#89C9DF' : '#080808',
                            color: days === d ? '#080808' : '#ECEEF2',
                            cursor: 'pointer',
                          }}
                        >
                          {d}D
                        </button>
                      ))}

                      <form onSubmit={handleCustomDaysSubmit} style={{ display: 'flex', gap: '4px', marginLeft: '4px' }}>
                        <input
                          type="number"
                          min={1}
                          max={365}
                          value={customDaysInput}
                          onChange={(e) => setCustomDaysInput(e.target.value)}
                          className="font-mono-tech"
                          style={{
                            width: '62px',
                            padding: '4px 6px',
                            fontSize: '12px',
                            backgroundColor: '#080808',
                            color: '#FFFFFF',
                            border: '2px solid #ECEEF2',
                          }}
                        />
                        <button
                          type="submit"
                          className="font-mono-tech"
                          style={{
                            padding: '4px 8px',
                            fontSize: '11px',
                            fontWeight: 700,
                            border: '2px solid #ECEEF2',
                            backgroundColor: '#ECEEF2',
                            color: '#080808',
                            cursor: 'pointer',
                          }}
                        >
                          VER
                        </button>
                      </form>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={handleResetStats}
                        disabled={loading}
                        className="font-mono-tech"
                        style={{
                          padding: '6px 10px',
                          fontSize: '11px',
                          fontWeight: 700,
                          border: '2px solid #DF7F82',
                          backgroundColor: confirmReset ? '#DF7F82' : '#080808',
                          color: confirmReset ? '#080808' : '#DF7F82',
                          cursor: 'pointer',
                        }}
                      >
                        {confirmReset ? 'CONFIRMAR ZERAR?' : 'ZERAR'}
                      </button>

                      <button
                        type="button"
                        onClick={() => fetchStats(savedPassword, days)}
                        disabled={loading}
                        className="font-mono-tech"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '6px 12px',
                          fontSize: '12px',
                          fontWeight: 700,
                          border: '2px solid #ECEEF2',
                          backgroundColor: '#080808',
                          color: '#ECEEF2',
                          cursor: 'pointer',
                        }}
                      >
                        <RefreshCw size={13} />
                        <span>{loading ? 'ATUALIZANDO...' : 'ATUALIZAR'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Daily Log / Bar Chart */}
                  <div
                    style={{
                      backgroundColor: '#080808',
                      border: '2px solid rgba(236,238,242,0.35)',
                      padding: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      maxHeight: '280px',
                      overflowY: 'auto',
                    }}
                  >
                    <div className="font-mono-tech" style={{ fontSize: '11px', color: '#89C9DF', marginBottom: '4px' }}>
                      &gt; LOG DIÁRIO (FUSO BRT // ÚLTIMOS {stats.daysCount} DIAS)
                    </div>

                    {[...stats.days].reverse().map((item) => {
                      const pct = Math.round((item.count / maxDayCount) * 100);
                      return (
                        <div
                          key={item.date}
                          className="font-mono-tech"
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '95px 1fr 48px',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '12px',
                          }}
                        >
                          <span style={{ opacity: 0.85 }}>{item.date}</span>
                          <div
                            style={{
                              height: '12px',
                              backgroundColor: '#1E2026',
                              border: '1px solid rgba(236,238,242,0.2)',
                              overflow: 'hidden',
                            }}
                          >
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.35, ease: 'easeOut' }}
                              style={{
                                width: `${pct}%`,
                                height: '100%',
                                backgroundColor: item.count > 0 ? '#89C9DF' : 'transparent',
                                transformOrigin: 'left',
                              }}
                            />
                          </div>
                          <span style={{ textAlign: 'right', fontWeight: 700, color: '#89C9DF' }}>
                            {item.count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function MetricCard({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div
      style={{
        border: '2px solid #ECEEF2',
        backgroundColor: '#080808',
        padding: '12px 14px',
        boxShadow: `4px 4px 0px ${accent}`,
      }}
    >
      <div className="font-mono-tech" style={{ fontSize: '10px', opacity: 0.75, marginBottom: '4px' }}>
        {label}
      </div>
      <div className="font-display" style={{ fontSize: '2.4rem', lineHeight: 0.95, color: accent }}>
        {value}
      </div>
    </div>
  );
}

function SourceBadge({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span className="font-mono-tech" style={{ fontSize: '11px', opacity: 0.8 }}>
        {label}
      </span>
      <span className="font-display" style={{ fontSize: '1.35rem', color }}>
        {value}
      </span>
    </div>
  );
}
