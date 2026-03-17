'use client'
import { data } from '../lib/data'

export default function Education() {
  return (
    <section className="section" id="education" style={{ background: '#0f0f11' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ marginBottom: '5rem' }}>
          <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>04 — Education & Certs</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            letterSpacing: '0.02em', lineHeight: 0.92,
            color: '#f5f5f7',
          }}>
            ALWAYS<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,247,0.25)' }}>
              LEARNING.
            </span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem' }}>

          {/* Education */}
          <div>
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
              letterSpacing: '0.15em', color: '#6e6e80', textTransform: 'uppercase',
              marginBottom: '2rem', borderBottom: '1px solid #232328', paddingBottom: '1rem',
            }}>Academic</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {data.education.map((edu, i) => (
                <div
                  key={i}
                  style={{
                    padding: '1.8rem 2rem',
                    background: '#161618', border: '1px solid #232328',
                    borderRadius: '16px', cursor: 'default',
                    transition: 'border-color 0.25s, transform 0.25s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(10,132,255,0.3)'; e.currentTarget.style.transform = 'translateX(6px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#232328'; e.currentTarget.style.transform = 'translateX(0)' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 500, color: '#f5f5f7', marginBottom: '0.3rem' }}>
                        {edu.degree}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#6e6e80', lineHeight: 1.5 }}>
                        {edu.school}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#3a3a45', marginTop: '0.2rem' }}>
                        {edu.board}
                      </div>
                    </div>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                      color: '#0a84ff', background: 'rgba(10,132,255,0.08)',
                      border: '1px solid rgba(10,132,255,0.2)',
                      padding: '0.3rem 0.8rem', borderRadius: '100px', whiteSpace: 'nowrap',
                    }}>
                      {edu.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
              letterSpacing: '0.15em', color: '#6e6e80', textTransform: 'uppercase',
              marginBottom: '2rem', borderBottom: '1px solid #232328', paddingBottom: '1rem',
            }}>Certifications</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {data.certifications.map((cert, i) => (
                <div
                  key={i}
                  style={{
                    padding: '1.8rem 2rem',
                    background: 'linear-gradient(135deg, rgba(48,209,88,0.05), rgba(10,132,255,0.05))',
                    border: '1px solid rgba(48,209,88,0.15)',
                    borderRadius: '16px', cursor: 'default',
                    transition: 'border-color 0.25s, transform 0.25s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(48,209,88,0.35)'; e.currentTarget.style.transform = 'translateX(6px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(48,209,88,0.15)'; e.currentTarget.style.transform = 'translateX(0)' }}
                >
                  <div style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                    letterSpacing: '0.1em', color: '#30d158',
                    textTransform: 'uppercase', marginBottom: '0.6rem',
                  }}>
                    {cert.issuer}
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 500, color: '#f5f5f7', marginBottom: '0.4rem', lineHeight: 1.4 }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#6e6e80', marginBottom: '1rem' }}>
                    {cert.date}
                  </div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                      fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                      letterSpacing: '0.04em', color: '#0a84ff', textDecoration: 'none',
                    }}
                  >
                    Verify ↗
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
