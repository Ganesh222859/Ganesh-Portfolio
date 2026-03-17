'use client'
import { useState } from 'react'

function GMeetLogo() {
  return (
    <div className="gmeet-logo">
      <svg width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 8.5L17 12l5 3.5V8.5Z" fill="#00832d"/>
        <rect x="2" y="6" width="15" height="12" rx="2" fill="#0066da"/>
        <path d="M2 6h15l-3 6 3 6H2z" fill="#0066da"/>
        <path d="M17 9l5-0.5v7L17 15v-6Z" fill="#00ac47" opacity="0.7"/>
      </svg>
    </div>
  )
}

export default function FloatButton({ onOpen }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div className="float-btn">
      {hovered && (
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
          letterSpacing: '0.08em', color: '#4a9eff',
          background: 'rgba(10,102,218,0.1)',
          border: '1px solid rgba(10,102,218,0.2)',
          padding: '0.3rem 0.8rem', borderRadius: '100px',
          animation: 'fadeUp 0.2s ease',
        }}>
          30-min · Google Meet · IST
        </div>
      )}
      <button
        className="float-meet-btn"
        onClick={onOpen}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <GMeetLogo />
        Book a Meeting
      </button>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
