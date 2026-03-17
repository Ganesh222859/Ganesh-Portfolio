'use client'
import { data } from '../lib/data'

export default function Contact() {
  const contacts = [
    { label: 'Email', value: data.email, href: `mailto:${data.email}`, color: '#30d158' },
    { label: 'Phone', value: data.phone, href: `tel:${data.phone}`, color: '#0a84ff' },
    { label: 'LinkedIn', value: 'ganesh-singh', href: data.linkedin, color: '#ff375f' },
  ]

  return (
    <section className="section" id="contact" style={{ background: '#080809', overflow: 'hidden', position: 'relative' }}>

      {/* Giant BG text */}
      <div style={{
        position: 'absolute', bottom: '-2rem', left: '4vw',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(6rem, 20vw, 18rem)',
        letterSpacing: '0.02em', lineHeight: 1,
        color: 'transparent',
        WebkitTextStroke: '1px rgba(35,35,40,0.6)',
        userSelect: 'none', pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}>
        CONNECT
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

        <div style={{ marginBottom: '5rem' }}>
          <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>06 — Contact</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            letterSpacing: '0.02em', lineHeight: 0.92,
            color: '#f5f5f7', maxWidth: '700px',
          }}>
            LET'S BUILD<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,247,0.25)' }}>
              SOMETHING.
            </span>
          </h2>
          <p style={{
            fontSize: '1rem', color: '#6e6e80', fontWeight: 300,
            lineHeight: 1.7, maxWidth: '480px', marginTop: '1.5rem',
          }}>
            Open to full-time roles, freelance projects, and Shopify consultations. Reach out and let's talk.
          </p>
        </div>

        {/* Contact links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', marginBottom: '5rem' }}>
          {contacts.map((c, i) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '1.8rem 0',
                borderTop: '1px solid #232328',
                textDecoration: 'none',
                transition: 'padding-left 0.3s',
                cursor: 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.paddingLeft = '1rem'
                e.currentTarget.querySelector('.c-label').style.color = c.color
                e.currentTarget.querySelector('.c-arrow').style.transform = 'translateX(6px) rotate(-45deg)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.paddingLeft = '0'
                e.currentTarget.querySelector('.c-label').style.color = '#6e6e80'
                e.currentTarget.querySelector('.c-arrow').style.transform = 'translateX(0) rotate(0)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <span className="c-label" style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#6e6e80', width: '80px',
                  transition: 'color 0.2s',
                }}>
                  {c.label}
                </span>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.2rem, 3vw, 2.2rem)',
                  letterSpacing: '0.02em', color: '#f5f5f7',
                }}>
                  {c.value}
                </span>
              </div>
              <span className="c-arrow" style={{
                fontSize: '1.5rem', color: '#3a3a45',
                transition: 'transform 0.3s',
              }}>→</span>
            </a>
          ))}
          <div style={{ borderTop: '1px solid #232328' }} />
        </div>

      </div>
    </section>
  )
}
