'use client'
import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { data } from '../lib/data'

const ThreeScene = dynamic(() => import('./ThreeScene'), { ssr: false })

export default function Hero() {
  const headRef = useRef(null)
  const subRef = useRef(null)

  useEffect(() => {
    const lines = headRef.current?.querySelectorAll('.line-inner')
    lines?.forEach((el, i) => {
      setTimeout(() => el.classList.add('reveal'), 200 + i * 120)
    })
    setTimeout(() => subRef.current?.classList.add('in'), 700)
  }, [])

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh', position: 'relative',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 6vw 6rem',
        overflow: 'hidden',
      }}
    >
      {/* Three.js BG */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <ThreeScene />
      </div>

      {/* Gradient vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse at 50% 100%, rgba(8,8,9,0.95) 0%, rgba(8,8,9,0.4) 70%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Horizontal lines */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        {[25, 50, 75].map(pct => (
          <div key={pct} style={{
            position: 'absolute', top: pct + '%', left: 0, right: 0,
            height: '1px', background: 'rgba(35,35,40,0.4)',
          }} />
        ))}
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto' }}>
        {/* Badge */}
        <div className="pill" style={{ marginBottom: '2.5rem' }}>
          <span className="pill-dot" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 ref={headRef} style={{ marginBottom: '2.5rem' }}>
          {['GANESH', 'SINGH'].map((word, i) => (
            <div key={word} className="line-mask" style={{ display: 'block' }}>
              <span
                className="line-inner"
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(5rem, 14vw, 13rem)',
                  letterSpacing: '0.01em',
                  lineHeight: '0.88',
                  color: i === 0 ? '#f5f5f7' : 'transparent',
                  WebkitTextStroke: i === 1 ? '1px rgba(245,245,247,0.35)' : 'none',
                }}
              >
                {word}
              </span>
            </div>
          ))}
        </h1>

        {/* Bottom row */}
        <div
          ref={subRef}
          className="fade-up"
          style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'flex-start', gap: '2.5rem',
          }}
        >
          <div>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem', letterSpacing: '0.15em',
              color: '#6e6e80', marginBottom: '0.5rem', textTransform: 'uppercase',
            }}>
              Full Stack Developer · IBM Certified · BSc CS
            </p>
            <p style={{
              fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
              fontWeight: 300, color: '#a1a1aa',
              maxWidth: '520px', lineHeight: 1.6,
            }}>
              Building fast, scalable digital products. Expert in Shopify, React, Node.js and Cloud-Native.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-green">View Work</a>
            <a href="#contact" className="btn btn-outline">Let's Talk</a>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div
        className="fade-up"
        style={{
          position: 'relative', zIndex: 2,
          display: 'flex', gap: '0', marginTop: '5rem',
          borderTop: '1px solid rgba(35,35,40,0.6)',
        }}
      >
        {data.stats.map((s, i) => (
          <div key={s.label} style={{
            flex: 1, padding: '1.5rem 2rem',
            borderRight: i < data.stats.length - 1 ? '1px solid rgba(35,35,40,0.6)' : 'none',
          }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              letterSpacing: '0.02em', color: '#f5f5f7', lineHeight: 1,
            }}>{s.value}</div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem', letterSpacing: '0.12em',
              color: '#6e6e80', textTransform: 'uppercase', marginTop: '0.4rem',
            }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
