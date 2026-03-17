'use client'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{
      padding: '2rem 6vw',
      borderTop: '1px solid #232328',
      background: '#080809',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      flexWrap: 'wrap', gap: '1rem',
    }}>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
        letterSpacing: '0.1em', color: '#3a3a45',
      }}>
        © {year} Ganesh Singh
      </span>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
        letterSpacing: '0.1em', color: '#3a3a45',
      }}>
        BSc CS · IBM Certified · Built with Next.js + Three.js
      </span>
    </footer>
  )
}
