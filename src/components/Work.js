'use client'
import { useRef, useState } from 'react'
import { data } from '../lib/data'

function TiltCard({ children, style }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glow, setGlow] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const cx = r.width / 2, cy = r.height / 2
    setTilt({ x: (y - cy) / cy * -5, y: (x - cx) / cx * 5 })
    setGlow({ x: (x / r.width) * 100, y: (y / r.height) * 100 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      style={{
        ...style,
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -6 : 0}px)`,
        transition: hovered ? 'transform 0.05s linear, box-shadow 0.3s' : 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s',
        boxShadow: hovered ? '0 24px 80px rgba(0,0,0,0.5)' : '0 4px 24px rgba(0,0,0,0.2)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* spotlight */}
      {hovered && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(48,209,88,0.07) 0%, transparent 55%)`,
          zIndex: 1,
        }} />
      )}
      <div style={{ position: 'relative', zIndex: 2 }}>{children}</div>
    </div>
  )
}

export default function Work() {
  return (
    <section className="section" id="work" style={{ background: '#0f0f11' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ marginBottom: '5rem' }}>
          <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>02 — Experience</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            letterSpacing: '0.02em', lineHeight: 0.92,
            color: '#f5f5f7',
          }}>
            WHERE I'VE<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,247,0.25)' }}>
              WORKED.
            </span>
          </h2>
        </div>

        {data.experience.map((exp, i) => (
          <TiltCard
            key={i}
            style={{
              background: 'rgba(22,22,24,0.6)',
              border: '1px solid #232328',
              borderRadius: '20px',
              padding: '2.8rem',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Top bar */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: '2px',
              background: 'linear-gradient(90deg, #30d158, #0a84ff)',
              borderRadius: '20px 20px 0 0',
              zIndex: 3,
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                  letterSpacing: '0.02em', color: '#f5f5f7', marginBottom: '0.5rem',
                }}>
                  {exp.company}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                  letterSpacing: '0.08em', color: '#30d158',
                }}>
                  {exp.role} · {exp.type}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                  letterSpacing: '0.06em', color: '#6e6e80',
                  background: 'rgba(35,35,40,0.8)', border: '1px solid #232328',
                  padding: '0.35rem 0.9rem', borderRadius: '100px',
                }}>
                  {exp.period}
                </span>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                  letterSpacing: '0.06em', color: '#30d158',
                  background: 'rgba(48,209,88,0.08)', border: '1px solid rgba(48,209,88,0.2)',
                  padding: '0.35rem 0.9rem', borderRadius: '100px',
                }}>
                  {exp.impact}
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {exp.points.map((point, j) => (
                <div key={j} style={{
                  display: 'flex', gap: '1rem',
                  padding: '1.2rem', borderRadius: '12px',
                  background: 'rgba(8,8,9,0.4)', border: '1px solid rgba(35,35,40,0.5)',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                    color: '#30d158', flexShrink: 0, marginTop: '0.12rem',
                    letterSpacing: '0.05em',
                  }}>
                    0{j + 1}
                  </span>
                  <p style={{ fontSize: '0.88rem', color: '#a1a1aa', lineHeight: 1.7, fontWeight: 300 }}>
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
