'use client'
import { useState, useRef } from 'react'
import { data } from '../lib/data'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [pos, setPos] = useState({ x: 50, y: 50 })

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#161618',
        border: `1px solid ${hovered ? project.color + '33' : '#232328'}`,
        borderRadius: '20px',
        padding: '2.5rem',
        position: 'relative', overflow: 'hidden',
        cursor: 'default',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered ? `0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px ${project.color}22` : '0 4px 24px rgba(0,0,0,0.2)',
        transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s, border-color 0.3s',
      }}
    >
      {/* Glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, ${project.color}12 0%, transparent 60%)`,
        opacity: hovered ? 1 : 0, transition: 'opacity 0.3s',
      }} />

      {/* Number */}
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '5rem', letterSpacing: '0.02em',
        color: 'transparent',
        WebkitTextStroke: `1px ${project.color}22`,
        position: 'absolute', top: '-0.5rem', right: '1.5rem',
        lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
      }}>
        0{index + 1}
      </div>

      {/* Icon */}
      <div style={{
        width: '48px', height: '48px', borderRadius: '12px',
        background: `${project.color}12`,
        border: `1px solid ${project.color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.3rem', marginBottom: '1.8rem',
        transform: hovered ? 'scale(1.1) rotate(-5deg)' : 'scale(1) rotate(0)',
        transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        color: project.color,
        fontFamily: 'monospace',
      }}>
        {project.icon}
      </div>

      {/* Category */}
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
        letterSpacing: '0.12em', color: project.color, textTransform: 'uppercase',
        marginBottom: '0.6rem',
      }}>
        {project.category}
      </div>

      {/* Name */}
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(1.4rem, 3vw, 2rem)',
        letterSpacing: '0.02em', color: '#f5f5f7',
        marginBottom: '1rem', lineHeight: 0.95,
      }}>
        {project.name}
      </h3>

      {/* Desc */}
      <p style={{
        fontSize: '0.88rem', color: '#6e6e80',
        lineHeight: 1.75, fontWeight: 300, marginBottom: '2rem',
      }}>
        {project.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '2rem' }}>
        {project.tags.map(t => (
          <span key={t} className="tag" style={{
            borderColor: hovered ? `${project.color}25` : '#232328',
            color: hovered ? project.color : '#6e6e80',
            transition: 'color 0.3s, border-color 0.3s',
          }}>{t}</span>
        ))}
      </div>

      {/* Link */}
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
            letterSpacing: '0.06em', color: project.color, textDecoration: 'none',
            transition: 'gap 0.2s',
          }}
        >
          Visit Site <span style={{ transition: 'transform 0.2s', display: 'inline-block', transform: hovered ? 'translateX(3px)' : 'none' }}>↗</span>
        </a>
      ) : (
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
          letterSpacing: '0.06em', color: '#3a3a45',
        }}>
          Private Project
        </span>
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects" style={{ background: '#080809' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ marginBottom: '5rem' }}>
          <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>03 — Projects</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            letterSpacing: '0.02em', lineHeight: 0.92,
            color: '#f5f5f7',
          }}>
            THINGS I'VE<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(245,245,247,0.25)' }}>
              BUILT.
            </span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
          {data.projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
