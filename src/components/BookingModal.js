'use client'
import { useState, useEffect } from 'react'
import { data } from '../lib/data'

function GMeetIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 8.5L17 12l5 3.5V8.5Z" fill="#00832d" />
      <rect x="2" y="6" width="15" height="12" rx="2" fill="#0066da" />
    </svg>
  )
}

const EMPTY = { name: '', email: '', date: '', time: '', purpose: '', message: '' }

export default function BookingModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | success | error
  const minDate = new Date().toISOString().split('T')[0]

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = () => {
    const { name, email, date, time, purpose } = form
    if (!name || !email || !date || !time || !purpose) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 2500)
      return
    }
    const sub = encodeURIComponent(`Meeting Request: ${purpose} — ${date} @ ${time}`)
    const body = encodeURIComponent(
      `Hi Ganesh,\n\nI'd like to book a Google Meet.\n\nName: ${name}\nEmail: ${email}\nDate: ${date}\nTime: ${time} IST\nTopic: ${purpose}${form.message ? '\nMessage: ' + form.message : ''}\n\nLooking forward!\n\n${name}`
    )
    window.open(`mailto:${data.email}?subject=${sub}&body=${body}`)
    setStatus('success')
    setTimeout(() => {
      onClose()
      setTimeout(() => { setForm(EMPTY); setStatus('idle') }, 500)
    }, 3500)
  }

  const labelStyle = {
    display: 'block', marginBottom: '0.45rem',
    fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
    letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6e6e80',
  }
  const inputStyle = {
    width: '100%', padding: '0.8rem 1rem',
    background: '#0f0f11', border: '1px solid #232328',
    borderRadius: '10px', color: '#f5f5f7',
    fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 300,
    outline: 'none', cursor: 'text',
  }

  return (
    <div
      className={`modal-overlay ${open ? 'open' : ''}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', animation: 'popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)' }}>🎉</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', letterSpacing: '0.03em', color: '#30d158', marginBottom: '0.6rem' }}>
              MEETING BOOKED
            </div>
            <p style={{ color: '#6e6e80', fontSize: '0.88rem', lineHeight: 1.7 }}>
              Your email client has opened with all details pre-filled.<br />
              I'll confirm the slot and send a Google Meet link within 24 hours.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.35rem 0.85rem',
                  background: 'rgba(10,102,218,0.1)', border: '1px solid rgba(10,102,218,0.25)',
                  borderRadius: '100px', marginBottom: '0.9rem',
                }}>
                  <GMeetIcon />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.08em', color: '#4a9eff' }}>
                    Google Meet
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', letterSpacing: '0.03em', color: '#f5f5f7', lineHeight: 1 }}>
                  BOOK A CALL
                </div>
                <p style={{ fontSize: '0.82rem', color: '#6e6e80', marginTop: '0.4rem' }}>
                  Pick a slot — I'll send a Meet link within 24 hours.
                </p>
              </div>
              <button
                onClick={onClose}
                style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: '#1c1c1e', border: '1px solid #232328',
                  color: '#6e6e80', fontSize: '1rem', cursor: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#232328'}
                onMouseLeave={e => e.currentTarget.style.background = '#1c1c1e'}
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={labelStyle}>Your Name *</label>
                <input style={inputStyle} placeholder="Alex Johnson" value={form.name} onChange={set('name')}
                  onFocus={e => e.target.style.borderColor = 'rgba(48,209,88,0.4)'}
                  onBlur={e => e.target.style.borderColor = '#232328'} />
              </div>
              <div>
                <label style={labelStyle}>Email *</label>
                <input style={inputStyle} type="email" placeholder="alex@co.com" value={form.email} onChange={set('email')}
                  onFocus={e => e.target.style.borderColor = 'rgba(48,209,88,0.4)'}
                  onBlur={e => e.target.style.borderColor = '#232328'} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={labelStyle}>Preferred Date *</label>
                <input style={inputStyle} type="date" min={minDate} value={form.date} onChange={set('date')}
                  onFocus={e => e.target.style.borderColor = 'rgba(48,209,88,0.4)'}
                  onBlur={e => e.target.style.borderColor = '#232328'} />
              </div>
              <div>
                <label style={labelStyle}>Time Slot (IST) *</label>
                <select style={{ ...inputStyle, cursor: 'none' }} value={form.time} onChange={set('time')}
                  onFocus={e => e.target.style.borderColor = 'rgba(48,209,88,0.4)'}
                  onBlur={e => e.target.style.borderColor = '#232328'}>
                  <option value="">Choose a slot</option>
                  {data.meetSlots.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Meeting Purpose *</label>
              <select style={{ ...inputStyle, cursor: 'none' }} value={form.purpose} onChange={set('purpose')}
                onFocus={e => e.target.style.borderColor = 'rgba(48,209,88,0.4)'}
                onBlur={e => e.target.style.borderColor = '#232328'}>
                <option value="">Select a topic</option>
                {data.meetPurposes.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={labelStyle}>Message (optional)</label>
              <textarea
                style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
                placeholder="Briefly describe what you'd like to discuss…"
                value={form.message}
                onChange={set('message')}
                onFocus={e => e.target.style.borderColor = 'rgba(48,209,88,0.4)'}
                onBlur={e => e.target.style.borderColor = '#232328'}
              />
            </div>

            {status === 'error' && (
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#ff375f', marginBottom: '1rem', letterSpacing: '0.04em' }}>
                ⚠ Please fill all required fields.
              </p>
            )}

            <button
              onClick={submit}
              className="btn btn-green"
              style={{ width: '100%', justifyContent: 'center', borderRadius: '12px', fontSize: '0.95rem' }}
            >
              <GMeetIcon /> Confirm & Send Request
            </button>
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
              color: '#3a3a45', textAlign: 'center', marginTop: '1rem', letterSpacing: '0.04em',
            }}>
              All times are Indian Standard Time (UTC +5:30)
            </p>
          </>
        )}
      </div>
    </div>
  )
}
