// ── Inline SVG icons ──────────────────────────────────────────────────────────
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

const BriefcaseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
  </svg>
)

const GradCapIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
)

// ── Link button in hero ───────────────────────────────────────────────────────
function ContactBtn({ href, icon, label }) {
  if (!href) return null
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '7px',
        padding: '8px 18px',
        borderRadius: '999px',
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.14)',
        color: 'rgba(255,255,255,0.85)',
        fontSize: '0.82rem',
        fontWeight: 500,
        textDecoration: 'none',
        backdropFilter: 'blur(8px)',
        transition: 'background 0.2s, border-color 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(124,58,237,0.3)'; e.currentTarget.style.borderColor = 'rgba(124,58,237,0.5)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)' }}
    >
      {icon}{label}
    </a>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function PortfolioView({ data }) {
  if (!data) return null

  const {
    name        = '',
    headline    = '',
    summary     = '',
    email       = '',
    linkedin    = '',
    github      = '',
    skills      = [],
    experience  = [],
    education   = [],
    projects    = [],
  } = data

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: '#030712', minHeight: '100vh', color: '#f9fafb' }}>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        style={{
          background: 'linear-gradient(135deg, #2e1065 0%, #111827 50%, #030712 100%)',
          padding: '90px 24px 80px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background glow blobs */}
        <div style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
          {/* Avatar initial */}
          <div style={{
            width: '72px', height: '72px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px',
            fontSize: '1.75rem', fontWeight: 800, color: '#fff',
            boxShadow: '0 0 32px rgba(124,58,237,0.5)',
          }}>
            {name.charAt(0).toUpperCase()}
          </div>

          <h1 style={{ margin: '0 0 10px', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', color: '#fff' }}>
            {name}
          </h1>

          {headline && (
            <p style={{ margin: '0 0 24px', fontSize: '1.1rem', color: '#a78bfa', fontWeight: 500 }}>
              {headline}
            </p>
          )}

          {summary && (
            <p style={{ margin: '0 0 32px', fontSize: '0.95rem', lineHeight: 1.75, color: '#9ca3af', maxWidth: '560px', marginLeft: 'auto', marginRight: 'auto' }}>
              {summary}
            </p>
          )}

          {/* Contact links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            <ContactBtn href={email ? `mailto:${email}` : ''} icon={<MailIcon />} label={email} />
            <ContactBtn href={linkedin} icon={<LinkedInIcon />} label="LinkedIn" />
            <ContactBtn href={github} icon={<GitHubIcon />} label="GitHub" />
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      {skills.length > 0 && (
        <section style={{ padding: '60px 24px', maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
          <SectionLabel>Skills</SectionLabel>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
            {skills.map((skill, i) => (
              <span
                key={i}
                style={{
                  padding: '6px 16px',
                  borderRadius: '999px',
                  background: 'rgba(124,58,237,0.12)',
                  border: '1px solid rgba(124,58,237,0.3)',
                  color: '#c4b5fd',
                  fontSize: '0.825rem',
                  fontWeight: 500,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ── EXPERIENCE ───────────────────────────────────────────────────── */}
      {experience.length > 0 && (
        <section style={{ padding: '0 24px 60px', maxWidth: '860px', margin: '0 auto' }}>
          <SectionLabel icon={<BriefcaseIcon />}>Experience</SectionLabel>
          <div style={{ position: 'relative', marginTop: '28px' }}>
            {/* Vertical timeline line */}
            <div style={{ position: 'absolute', left: '11px', top: '8px', bottom: '8px', width: '2px', background: 'linear-gradient(to bottom, #7c3aed, transparent)', borderRadius: '2px' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {experience.map((exp, i) => (
                <div key={i} style={{ paddingLeft: '36px', position: 'relative' }}>
                  {/* Timeline dot */}
                  <div style={{ position: 'absolute', left: '4px', top: '5px', width: '16px', height: '16px', borderRadius: '50%', background: '#7c3aed', border: '3px solid #030712', boxShadow: '0 0 10px rgba(124,58,237,0.6)' }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '4px', marginBottom: '8px' }}>
                    <div>
                      <span style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>{exp.role}</span>
                      {exp.company && (
                        <span style={{ fontSize: '0.9rem', color: '#a78bfa', fontWeight: 500 }}> · {exp.company}</span>
                      )}
                    </div>
                    {exp.duration && (
                      <span style={{ fontSize: '0.75rem', color: '#6b7280', background: 'rgba(255,255,255,0.05)', padding: '2px 10px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.08)' }}>
                        {exp.duration}
                      </span>
                    )}
                  </div>

                  {exp.bullets?.length > 0 && (
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {exp.bullets.map((b, j) => (
                        <li key={j} style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', lineHeight: 1.65, color: '#9ca3af' }}>
                          <span style={{ color: '#7c3aed', fontWeight: 700, flexShrink: 0, marginTop: '1px' }}>▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
      {projects.length > 0 && (
        <section style={{ padding: '0 24px 60px', maxWidth: '860px', margin: '0 auto' }}>
          <SectionLabel>Projects</SectionLabel>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '20px',
              marginTop: '28px',
            }}
          >
            {projects.map((proj, i) => (
              <div
                key={i}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '24px',
                  backdropFilter: 'blur(12px)',
                  transition: 'border-color 0.2s, transform 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                {/* Project header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7c3aed', boxShadow: '0 0 8px rgba(124,58,237,0.8)', flexShrink: 0 }} />
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>{proj.name}</span>
                </div>

                {proj.description && (
                  <p style={{ margin: '0 0 14px', fontSize: '0.85rem', lineHeight: 1.65, color: '#9ca3af' }}>
                    {proj.description}
                  </p>
                )}

                {proj.tech?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {proj.tech.map((t, j) => (
                      <span
                        key={j}
                        style={{
                          padding: '3px 10px',
                          borderRadius: '999px',
                          background: 'rgba(124,58,237,0.15)',
                          border: '1px solid rgba(124,58,237,0.25)',
                          color: '#c4b5fd',
                          fontSize: '0.72rem',
                          fontWeight: 500,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── EDUCATION ────────────────────────────────────────────────────── */}
      {education.length > 0 && (
        <section style={{ padding: '0 24px 80px', maxWidth: '860px', margin: '0 auto' }}>
          <SectionLabel icon={<GradCapIcon />}>Education</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
            {education.map((edu, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '8px',
                  padding: '18px 24px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '12px',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>{edu.degree}</div>
                  {edu.institution && (
                    <div style={{ fontSize: '0.85rem', color: '#a78bfa', marginTop: '2px' }}>{edu.institution}</div>
                  )}
                </div>
                {edu.year && (
                  <span style={{ fontSize: '0.8rem', color: '#6b7280', background: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.08)', whiteSpace: 'nowrap' }}>
                    {edu.year}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '24px', textAlign: 'center', fontSize: '0.75rem', color: '#374151' }}>
        Generated with AI Resume Maker · Powered by Groq
      </footer>
    </div>
  )
}

// ── Section label (used throughout) ──────────────────────────────────────────
function SectionLabel({ children, icon }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      {icon && <span style={{ color: '#7c3aed' }}>{icon}</span>}
      <h2 style={{
        margin: 0,
        fontSize: '0.65rem',
        fontWeight: 700,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: '#7c3aed',
      }}>
        {children}
      </h2>
      <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, rgba(124,58,237,0.4), transparent)' }} />
    </div>
  )
}
