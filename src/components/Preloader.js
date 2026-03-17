'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onDone }) {
  const [logs, setLogs] = useState([])
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('loading') // loading | complete | out

  const sequences = [
    "Initializing GaneshOS v1.1.4...",
    "Loading kernel modules...",
    "Mounting experience.db [OK]",
    "Preloading status_assets...",
    "Checking security protocols... SECURE",
    "Uplink established.",
    "Bypassing firewalls... [DONE]",
    "System ready. Executing dashboard.exe"
  ]

  useEffect(() => {
    // 1) Typewriter text logs effect
    const timeouts = []
    setLogs([])
    sequences.forEach((txt, i) => {
      const t = setTimeout(() => {
        setLogs(prev => [...prev, txt])
      }, 300 * (i + 1))
      timeouts.push(t)
    })

    // 2) Progress Bar filling up
    const interval = setInterval(() => {
      setProgress(p => {
        const next = Math.min(p + Math.floor(Math.random() * 8 + 4), 100)
        if (next >= 100) {
          clearInterval(interval)
          setPhase('complete')
          // Trigger exit animation shortly after hitting 100%
          setTimeout(() => {
            setPhase('out')
            // Delay onDone so exit animation fully triggers
            setTimeout(() => onDone?.(), 800)
          }, 600)
        }
        return next
      })
    }, 120)

    return () => {
      timeouts.forEach(clearTimeout)
      clearInterval(interval)
    }
  }, [])

  const getBar = (pct) => {
    const filled = Math.round(pct / 10);
    return '█'.repeat(filled) + '░'.repeat(10 - filled);
  }

  return (
    <AnimatePresence>
      {phase !== 'out' && (
        <motion.div
          className="preloader-overlay"
          initial={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ 
            opacity: 0, 
            y: -50,
            scale: 1.05,
            filter: 'blur(10px)',
            transition: { duration: 0.6, ease: 'easeInOut' } 
          }}
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'var(--term-bg)',
            color: 'var(--term-green)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 99999,
            fontFamily: 'inherit',
            overflow: 'hidden'
          }}
        >
          {/* Scanline Effect overlay for component if grid is not covering it */}
          <div className="abs-fill" style={{ pointerEvents: 'none', background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.15) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03))', backgroundSize: '100% 2px, 3px 100%' }} />

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glow"
            style={{ textAlign: 'center', marginBottom: '2rem' }}
          >
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', letterSpacing: '0.1rem' }}>
              [ GANESH_OS ]
            </div>
            <div style={{ color: 'var(--term-dim)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
              SYSTEM BOOT SEQUENCE
            </div>
          </motion.div>

          {/* Logs Terminal view */}
          <div style={{ 
            width: '280px', 
            height: '140px', 
            border: '1px solid var(--term-green)', 
            padding: '0.8rem', 
            background: 'rgba(0, 0, 0, 0.3)',
            boxShadow: 'inset 0 0 10px rgba(0, 255, 65, 0.1)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            gap: '0.2rem',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: 0, right: '5px', fontSize: '0.6rem', color: 'var(--term-dim)' }}>TTY1</div>
            {logs.map((log, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -5 }} 
                animate={{ opacity: 1, x: 0 }}
                style={{ fontSize: '0.75rem', color: 'var(--term-dim)', fontFamily: 'Courier New' }}
              >
                {`> ${log}`}
              </motion.div>
            ))}
            {phase === 'loading' && <span className="blink">_</span>}
          </div>

          {/* Progress Section */}
          <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ fontSize: '1.2rem', fontFamily: 'Courier New', letterSpacing: '2px' }}>
              [{getBar(progress)}]
            </div>
            <div style={{ fontSize: '0.9rem' }}>
              {progress}% LOADED
            </div>
          </div>

          <motion.div 
            style={{ position: 'absolute', bottom: '2rem', fontSize: '0.7rem', color: 'var(--term-dim)' }}
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            ESTABLISHING SECURE UPLINK...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
