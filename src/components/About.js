'use client'
import { useEffect, useRef } from 'react'
import { data } from '../lib/data'

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { e.target.classList.add('in'); obs.disconnect() } },
      { threshold: 0.15 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
}

function SkillRow({ name, level, delay }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => el.querySelector('.skill-bar-fill')?.classList.add('animate'), delay)
          obs.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])

  return (
    <div ref={ref} style={{ marginBottom: '1.4rem' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: '0.5rem',
      }}>
        <span style={{ fontSize: '0.88rem', fontWeight: 400, color: '#a1a1aa' }}>{name}</span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
          color: '#6e6e80', letterSpacing: '0.05em',
        }}>{level}%</span>
      </div>
      <div className="skill-bar-bg">
        <div
          className="skill-bar-fill"
          style={{
            transitionDelay: `${delay}ms`,
            transform: `scaleX(${level / 100})`,
          }}
        />
      </div>
    </div>
  )
}

export default function About() {
  const bioRef = useRef(null)
  const stackRef = useRef(null)
  useReveal(bioRef)
  useReveal(stackRef)

  return (
    <section className="section" id="about" style={{ background: '#080809' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '5rem' }}>
          <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>01 — About</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            letterSpacing: '0.02em', lineHeight: 0.92,
            color: '#f5f5f7',
          }}>
            DEVELOPER<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,247,0.25)' }}>
              WHO SHIPS.
            </span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>

          {/* Left: Bio */}
          <div ref={bioRef} className="fade-up">
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.4rem 0.9rem',
                background: 'rgba(10,132,255,0.08)', border: '1px solid rgba(10,132,255,0.2)',
                borderRadius: '100px',
                fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                letterSpacing: '0.08em', color: '#0a84ff',
              }}>
                ✦ IBM Certified · Dec 2025
              </span>
            </div>

            {data.bio.map((p, i) => (
              <p key={i} style={{
                color: '#a1a1aa', lineHeight: 1.85,
                fontSize: '1rem', fontWeight: 300,
                marginBottom: '1.2rem',
              }}>
                {p}
              </p>
            ))}

            {/* Tech tags */}
            <div style={{ marginTop: '2.5rem' }}>
              <p style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                letterSpacing: '0.15em', color: '#6e6e80', textTransform: 'uppercase',
                marginBottom: '1rem',
              }}>Tech Stack</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {data.techStack.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Skills */}
          <div ref={stackRef} className="fade-up" style={{ animationDelay: '100ms' }}>
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
              letterSpacing: '0.15em', color: '#6e6e80', textTransform: 'uppercase',
              marginBottom: '2rem',
            }}>Proficiency</p>
            {data.skills.map((s, i) => (
              <SkillRow key={s.name} name={s.name} level={s.level} delay={i * 100} />
            ))}

            {/* Cert card */}
            <div style={{
              marginTop: '3rem', padding: '1.5rem',
              background: 'linear-gradient(135deg, rgba(48,209,88,0.06), rgba(10,132,255,0.06))',
              border: '1px solid rgba(48,209,88,0.15)', borderRadius: '16px',
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                letterSpacing: '0.12em', color: '#30d158', marginBottom: '0.6rem',
                textTransform: 'uppercase',
              }}>Certification</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 500, color: '#f5f5f7', marginBottom: '0.3rem' }}>
                IBM Full Stack Software Developer
              </div>
              <div style={{ fontSize: '0.82rem', color: '#6e6e80' }}>Coursera × IBM · Dec 2025</div>
              <a
                href="https://www.coursera.org/account/accomplishments/professional-cert/certificate/M2RA2ZV7ISD6"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  marginTop: '0.9rem',
                  fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
                  color: '#0a84ff', textDecoration: 'none', letterSpacing: '0.04em',
                }}
              >
                View Certificate ↗
              </a>
            </div>
          </div>
        </div>

        {/* Marquee tech strip */}
        <div style={{ marginTop: '6rem', overflow: 'hidden', padding: '1.8rem 0', borderTop: '1px solid #232328', borderBottom: '1px solid #232328' }}>
          <div className="marquee-track">
            {[...data.techStack, ...data.techStack].map((t, i) => (
              <span key={i} style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: i % 5 === 0 ? '#30d158' : '#3a3a45',
              }}>
                {t} &nbsp;·
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
