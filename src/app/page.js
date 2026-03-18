'use client'
import { data } from '../lib/data'
import { useState, useEffect, useRef } from 'react'
import Preloader from '../components/Preloader'

function Typewriter({ words, speed = 100, delay = 1500 }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }
    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? speed / 1.5 : speed);
    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, index, words]);

  return <>{words[index].substring(0, subIndex)}</>;
}

export default function Home() {
  const [booted, setBooted] = useState(false)
  const [date, setDate] = useState('')

  const [isDesktop, setIsDesktop] = useState(false)

  const [formData, setFormData] = useState({ name: '', email: '', date: '', slot: '', purpose: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');
    try {
      const res = await fetch('/api/meet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const resData = await res.json();
      if (res.ok) {
        setSubmitMessage('Success! Request sent. check mail');
        setFormData({ name: '', email: '', date: '', slot: '', purpose: '' });
      } else {
        setSubmitMessage(resData.error || 'Error sending request.');
      }
    } catch (err) {
      setSubmitMessage('Network error. Check console.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    background: 'transparent',
    border: '1px dashed var(--term-dim)',
    color: 'var(--term-green)',
    padding: '0.5rem',
    fontFamily: 'inherit',
    fontSize: '0.9rem',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box'
  };

  useEffect(() => {
    setDate(new Date().toLocaleDateString())
    const handleResize = () => setIsDesktop(window.innerWidth >= 1200)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const getBar = (level) => {
    const filled = Math.round(level / 10);
    return '█'.repeat(filled) + '░'.repeat(10 - filled);
  }

  return (
    <main>
      <div className="terminal-window glow">

        {/* Terminal Top bar */}
        {booted && (
          <div className="term-header">
            <span>[ GANESH_OS/SHELL ]</span>
            <span>{date}</span>
          </div>
        )}

        {!booted && <Preloader onDone={() => setBooted(true)} />}

        {/* Main Dashboard view */}
        {booted && (
          <div className="dashboard-grid">
            {isDesktop ? (
              <>
                {/* COLUMN 1 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="p-profile" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                      [ 00_SYSTEM_PROFILE ]
                    </div>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{data.name.toUpperCase()}</p>
                    <p style={{ color: 'var(--term-dim)', margin: '0.2rem 0 0.5rem' }}>{data.role}</p>
                    <a href="/GANESH_SINGH_FULL_STACK_DEVELOPER_ENTHUSIAST_UPDATED_RESUME_19-03-2026.pdf" download className="term-btn" style={{ marginBottom: '1rem', display: 'inline-block' }}>RESUME.EXE</a>
                    <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{data.bio[0]}</p>
                    <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{data.tagline}</p>
                  </div>

                  <div className="p-projects" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                      [ 03_PROJECT_DRIVES ]
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      {data.projects.map((p, i) => (
                        <div key={i} style={{ padding: '0.5rem', border: '1px dashed var(--term-dim)' }}>
                          {p.url ? (
                            <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--term-green)', textDecoration: 'none' }}>
                              <p style={{ fontWeight: 'bold', textDecoration: 'underline' }}>{p.icon} {p.name} [↗]</p>
                            </a>
                          ) : (
                            <p style={{ fontWeight: 'bold' }}>{p.icon} {p.name}</p>
                          )}
                          <p style={{ fontSize: '0.8rem', color: 'var(--term-dim)' }}>{p.category}</p>
                          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.3rem', flexWrap: 'wrap' }}>
                            {p.tags.slice(0, 3).map(tag => (
                              <span key={tag} style={{ fontSize: '0.7rem', border: '1px solid var(--term-dim)', padding: '1px 4px' }}>{tag}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-comms" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                      [ 07_COMMS_FORM ]
                    </div>
                    <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <p style={{ fontSize: '0.85rem', color: 'var(--term-dim)', marginBottom: '0.2rem' }}>SETUP_GOOGLE_MEETING.EXE</p>
                      <input type="text" placeholder="YOUR_NAME" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={inputStyle} required />
                      <input type="email" placeholder="YOUR_EMAIL" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={inputStyle} required />
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} style={{ ...inputStyle, flex: 1.2 }} required />
                        <select value={formData.slot} onChange={e => setFormData({ ...formData, slot: e.target.value })} style={{ ...inputStyle, flex: 1 }} required>
                          <option value="" style={{ background: 'var(--term-bg)' }}>TIME</option>
                          {data.meetSlots.map(s => <option key={s} value={s} style={{ background: 'var(--term-bg)' }}>{s.split(' – ')[0]}</option>)}
                        </select>
                      </div>
                      <select value={formData.purpose} onChange={e => setFormData({ ...formData, purpose: e.target.value })} style={inputStyle} required>
                        <option value="" style={{ background: 'var(--term-bg)' }}>SELECT_PURPOSE</option>
                        {data.meetPurposes.map(p => <option key={p} value={p} style={{ background: 'var(--term-bg)' }}>{p}</option>)}
                      </select>
                      <button type="submit" className="term-btn" style={{ marginTop: '0.5rem', width: '100%' }} disabled={isSubmitting}>
                        {isSubmitting ? 'SENDING...' : 'BOOK_MEET.EXE'}
                      </button>
                      {submitMessage && (
                        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: submitMessage.includes('Success') ? 'var(--term-green)' : '#ff4444' }}>
                          {`> ${submitMessage}`}
                        </p>
                      )}
                    </form>
                  </div>

                </div>

                {/* COLUMN 2 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="p-specs" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                      [ 01_SPECIFICATIONS ]
                    </div>
                    <ul style={{ listStyle: 'none', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {data.skills.map(s => (
                        <li key={s.name} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Courier New' }}>
                          <span>{s.name}</span>
                          <span style={{ color: 'var(--term-dim)' }}>[{getBar(s.level)}]</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-awards" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                      [ 06_AWARDS_CERT ]
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {data.certifications && data.certifications.map((cert, i) => (
                        <div key={i} style={{ padding: '0.5rem', border: '1px dashed var(--term-dim)' }}>
                          {cert.url ? (
                            <a href={cert.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--term-green)', textDecoration: 'none' }}>
                              <p style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.9rem' }}>🏆 {cert.title} [↗]</p>
                            </a>
                          ) : (
                            <p style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>🏆 {cert.title}</p>
                          )}
                          <p style={{ fontSize: '0.8rem', color: 'var(--term-dim)', marginTop: '0.2rem' }}>{cert.issuer}</p>
                          <p style={{ fontSize: '0.75rem', color: 'var(--term-dim)' }}>{cert.date}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-ports" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                      [ 04_COMMS_PORTS ]
                    </div>
                    <p style={{ fontSize: '0.9rem' }}>EMAIL: {data.email}</p>
                    <p style={{ fontSize: '0.9rem', marginTop: '0.3rem' }}>PHONE: {data.phone}</p>
                    <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <a href={`mailto:${data.email}`} className="term-btn">EMAIL.EXE</a>
                      <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="term-btn">LINKEDIN.SYS</a>
                    </div>
                  </div>

                </div>

                {/* COLUMN 3 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="p-history" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                      [ 02_WORK_HISTORY ]
                    </div>
                    {data.experience.map((ex, i) => (
                      <div key={i} style={{ marginBottom: '1rem' }}>
                        <p style={{ fontWeight: 'bold' }}>{ex.company.toUpperCase()}</p>
                        <p style={{ color: 'var(--term-dim)', fontSize: '0.8rem' }}>{ex.role} · {ex.period}</p>
                        <ul style={{ paddingLeft: '1rem', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                          {ex.points.slice(0, 2).map((p, j) => (
                            <li key={j} style={{ color: '#00cc33' }}>- {p}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="p-ai-agent" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem', color: '#00ff99' }}>
                      [ 05_AI_AGENT_ARCH ]
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                      <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#00ff99', letterSpacing: '0.05em' }}>
                        ◈ <Typewriter words={['AI AGENT ARCHITECT', 'FULL STACK DEVELOPER']} />
                      </span>
                      <span className="blink" style={{ color: '#00ff99' }}>█</span>
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--term-dim)', marginBottom: '1rem', maxWidth: '80ch' }}>
                      {`> ${data.agentArchitect.summary}`}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--term-dim)', marginBottom: '0.5rem' }}>── TOOL_STACK ──</p>
                        <ul style={{ listStyle: 'none', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                          {data.agentArchitect.tools.map((t, i) => (
                            <li key={i} style={{ color: '#00cc33' }}>{t.icon} {t.name}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--term-dim)', marginBottom: '0.5rem' }}>── AGENT_TYPES ──</p>
                        <ul style={{ listStyle: 'none', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                          {data.agentArchitect.agentTypes.map((a, i) => (
                            <li key={i} style={{ color: '#00cc33' }}>→ {a}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--term-dim)', marginBottom: '0.5rem' }}>── AGENT_PROJECTS ──</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                          {data.agentArchitect.highlights.map((h, i) => (
                            <div key={i} style={{ padding: '0.5rem', border: '1px dashed var(--term-dim)' }}>
                              <p style={{ fontWeight: 'bold', fontSize: '0.87rem', marginBottom: '0.2rem' }}>⬡ {h.title}</p>
                              <p style={{ fontSize: '0.78rem', color: 'var(--term-dim)', lineHeight: 1.5 }}>{h.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </>
            ) : (
              <>
                <div className="p-profile" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                    [ 00_SYSTEM_PROFILE ]
                  </div>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{data.name.toUpperCase()}</p>
                  <p style={{ color: 'var(--term-dim)', margin: '0.2rem 0 0.5rem' }}>{data.role}</p>
                  <a href="/GANESH_SINGH_FULL_STACK_DEVELOPER_ENTHUSIAST_UPDATED_RESUME_19-03-2026.pdf" download className="term-btn" style={{ marginBottom: '1rem', display: 'inline-block' }}>RESUME.EXE</a>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{data.bio[0]}</p>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{data.tagline}</p>
                </div>

                <div className="p-projects" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                    [ 03_PROJECT_DRIVES ]
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {data.projects.map((p, i) => (
                      <div key={i} style={{ padding: '0.5rem', border: '1px dashed var(--term-dim)' }}>
                        {p.url ? (
                          <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--term-green)', textDecoration: 'none' }}>
                            <p style={{ fontWeight: 'bold', textDecoration: 'underline' }}>{p.icon} {p.name} [↗]</p>
                          </a>
                        ) : (
                          <p style={{ fontWeight: 'bold' }}>{p.icon} {p.name}</p>
                        )}
                        <p style={{ fontSize: '0.8rem', color: 'var(--term-dim)' }}>{p.category}</p>
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.3rem', flexWrap: 'wrap' }}>
                          {p.tags.slice(0, 3).map(tag => (
                            <span key={tag} style={{ fontSize: '0.7rem', border: '1px solid var(--term-dim)', padding: '1px 4px' }}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-specs" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                    [ 01_SPECIFICATIONS ]
                  </div>
                  <ul style={{ listStyle: 'none', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {data.skills.map(s => (
                      <li key={s.name} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Courier New' }}>
                        <span>{s.name}</span>
                        <span style={{ color: 'var(--term-dim)' }}>[{getBar(s.level)}]</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-awards" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                    [ 06_AWARDS_CERT ]
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {data.certifications && data.certifications.map((cert, i) => (
                      <div key={i} style={{ padding: '0.5rem', border: '1px dashed var(--term-dim)' }}>
                        {cert.url ? (
                          <a href={cert.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--term-green)', textDecoration: 'none' }}>
                            <p style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.9rem' }}>🏆 {cert.title} [↗]</p>
                          </a>
                        ) : (
                          <p style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>🏆 {cert.title}</p>
                        )}
                        <p style={{ fontSize: '0.8rem', color: 'var(--term-dim)', marginTop: '0.2rem' }}>{cert.issuer}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--term-dim)' }}>{cert.date}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-ports" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                    [ 04_COMMS_PORTS ]
                  </div>
                  <p style={{ fontSize: '0.9rem' }}>EMAIL: {data.email}</p>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.3rem' }}>PHONE: {data.phone}</p>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <a href={`mailto:${data.email}`} className="term-btn">EMAIL.EXE</a>
                    <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="term-btn">LINKEDIN.SYS</a>
                  </div>
                </div>

                <div className="p-history" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                    [ 02_WORK_HISTORY ]
                  </div>
                  {data.experience.map((ex, i) => (
                    <div key={i} style={{ marginBottom: '1rem' }}>
                      <p style={{ fontWeight: 'bold' }}>{ex.company.toUpperCase()}</p>
                      <p style={{ color: 'var(--term-dim)', fontSize: '0.8rem' }}>{ex.role} · {ex.period}</p>
                      <ul style={{ paddingLeft: '1rem', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                        {ex.points.slice(0, 2).map((p, j) => (
                          <li key={j} style={{ color: '#00cc33' }}>- {p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="p-ai-agent" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem', color: '#00ff99' }}>
                    [ 05_AI_AGENT_ARCH ]
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#00ff99', letterSpacing: '0.05em' }}>
                      ◈ <Typewriter words={['AI AGENT ARCHITECT', 'FULL STACK DEVELOPER ENTHUSIAST']} />
                    </span>
                    <span className="blink" style={{ color: '#00ff99' }}>█</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--term-dim)', marginBottom: '1rem', maxWidth: '80ch' }}>
                    {`> ${data.agentArchitect.summary}`}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--term-dim)', marginBottom: '0.5rem' }}>── TOOL_STACK ──</p>
                      <ul style={{ listStyle: 'none', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                        {data.agentArchitect.tools.map((t, i) => (
                          <li key={i} style={{ color: '#00cc33' }}>{t.icon} {t.name}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--term-dim)', marginBottom: '0.5rem' }}>── AGENT_TYPES ──</p>
                      <ul style={{ listStyle: 'none', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                        {data.agentArchitect.agentTypes.map((a, i) => (
                          <li key={i} style={{ color: '#00cc33' }}>→ {a}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--term-dim)', marginBottom: '0.5rem' }}>── AGENT_PROJECTS ──</p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                        {data.agentArchitect.highlights.map((h, i) => (
                          <div key={i} style={{ padding: '0.5rem', border: '1px dashed var(--term-dim)' }}>
                            <p style={{ fontWeight: 'bold', fontSize: '0.87rem', marginBottom: '0.2rem' }}>⬡ {h.title}</p>
                            <p style={{ fontSize: '0.78rem', color: 'var(--term-dim)', lineHeight: 1.5 }}>{h.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-comms" style={{ border: '1px solid var(--term-green)', padding: '1rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--term-bg)', padding: '0 5px', fontSize: '0.8rem' }}>
                    [ 07_COMMS_FORM ]
                  </div>
                  <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <p style={{ fontSize: '0.85rem', color: 'var(--term-dim)', marginBottom: '0.2rem' }}>SETUP_GOOGLE_MEETING.EXE</p>
                    <input type="text" placeholder="YOUR_NAME" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={inputStyle} required />
                    <input type="email" placeholder="YOUR_EMAIL" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={inputStyle} required />
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} style={{ ...inputStyle, flex: 1.2 }} required />
                      <select value={formData.slot} onChange={e => setFormData({ ...formData, slot: e.target.value })} style={{ ...inputStyle, flex: 1 }} required>
                        <option value="" style={{ background: 'var(--term-bg)' }}>TIME</option>
                        {data.meetSlots.map(s => <option key={s} value={s} style={{ background: 'var(--term-bg)' }}>{s.split(' – ')[0]}</option>)}
                      </select>
                    </div>
                    <select value={formData.purpose} onChange={e => setFormData({ ...formData, purpose: e.target.value })} style={inputStyle} required>
                      <option value="" style={{ background: 'var(--term-bg)' }}>SELECT_PURPOSE</option>
                      {data.meetPurposes.map(p => <option key={p} value={p} style={{ background: 'var(--term-bg)' }}>{p}</option>)}
                    </select>
                    <button type="submit" className="term-btn" style={{ marginTop: '0.5rem', width: '100%' }} disabled={isSubmitting}>
                      {isSubmitting ? 'SENDING...' : 'BOOK_MEET.EXE'}
                    </button>
                    {submitMessage && (
                      <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: submitMessage.includes('Success') ? 'var(--term-green)' : '#ff4444' }}>
                        {`> ${submitMessage}`}
                      </p>
                    )}
                  </form>
                </div>

              </>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
