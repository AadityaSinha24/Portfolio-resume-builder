import { useState } from 'react'
import InputForm from './components/InputForm'
import ResumeView from './components/ResumeView'
import PortfolioView from './components/PortfolioView'

// ── Tab constants ─────────────────────────────────────────────────────────────
const TABS = ['Resume', 'Portfolio']

// ── Icons ─────────────────────────────────────────────────────────────────────
const DocumentIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
)

const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
)

const BackIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 19-7-7 7-7"/>
    <path d="M19 12H5"/>
  </svg>
)

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [resumeData, setResumeData] = useState(null)
  const [activeTab, setActiveTab]   = useState('Resume')

  const handleGenerate = (data) => {
    setResumeData(data)
    setActiveTab('Resume')
    // Scroll to top so the user sees the result from the beginning
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setResumeData(null)
    setActiveTab('Resume')
  }

  const handleDownload = () => {
    window.print()
  }

  // ── State 1: Input form ──────────────────────────────────────────────────
  if (!resumeData) {
    return (
      <div style={{ background: '#030712', minHeight: '100vh' }}>
        <InputForm onGenerate={handleGenerate} />
      </div>
    )
  }

  // ── State 2: Output (Resume / Portfolio) ─────────────────────────────────
  return (
    <div style={{ background: activeTab === 'Resume' ? '#f8f7ff' : '#030712', minHeight: '100vh', position: 'relative' }}>

      {/* ── Top bar (hidden on print) ──────────────────────────────────── */}
      <div
        className="no-print"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(3, 7, 18, 0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          height: '56px',
          gap: '16px',
        }}
      >
        {/* Back button */}
        <button
          onClick={handleBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            padding: '7px 14px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#9ca3af',
            fontSize: '0.82rem',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.15s',
            fontFamily: "'Inter', sans-serif",
          }}
          onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#9ca3af'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
        >
          <BackIcon /> Edit
        </button>

        {/* Tab switcher — pill style */}
        <div
          style={{
            display: 'flex',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '10px',
            padding: '3px',
            gap: '2px',
          }}
        >
          {TABS.map(tab => {
            const active = activeTab === tab
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 16px',
                  borderRadius: '7px',
                  border: 'none',
                  background: active ? 'linear-gradient(135deg, #6d28d9, #7c3aed)' : 'transparent',
                  color: active ? '#fff' : '#6b7280',
                  fontSize: '0.82rem',
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  fontFamily: "'Inter', sans-serif",
                  boxShadow: active ? '0 2px 8px rgba(109,40,217,0.4)' : 'none',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.color = '#d1d5db' }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.color = '#6b7280' }}
              >
                {tab === 'Resume' ? <DocumentIcon /> : <GlobeIcon />}
                {tab}
              </button>
            )
          })}
        </div>

        {/* Name tag */}
        <div style={{ fontSize: '0.8rem', color: '#4b5563', fontWeight: 500, letterSpacing: '0.01em', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>
            {(resumeData.name || '?').charAt(0).toUpperCase()}
          </div>
          <span style={{ color: '#9ca3af' }}>{resumeData.name}</span>
        </div>
      </div>

      {/* ── View content ──────────────────────────────────────────────── */}
      {activeTab === 'Resume' ? (
        <ResumeView data={resumeData} />
      ) : (
        <PortfolioView data={resumeData} />
      )}

      {/* ── Download PDF button (fixed, hidden on print) ───────────────── */}
      <button
        className="no-print"
        onClick={handleDownload}
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '28px',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '13px 22px',
          borderRadius: '999px',
          background: 'linear-gradient(135deg, #6d28d9, #7c3aed)',
          border: 'none',
          color: '#fff',
          fontSize: '0.875rem',
          fontWeight: 600,
          cursor: 'pointer',
          boxShadow: '0 4px 24px rgba(109,40,217,0.5), 0 1px 4px rgba(0,0,0,0.3)',
          fontFamily: "'Inter', sans-serif",
          transition: 'transform 0.15s, box-shadow 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(109,40,217,0.6), 0 2px 8px rgba(0,0,0,0.3)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(109,40,217,0.5), 0 1px 4px rgba(0,0,0,0.3)' }}
      >
        <DownloadIcon />
        Download PDF
      </button>
    </div>
  )
}
