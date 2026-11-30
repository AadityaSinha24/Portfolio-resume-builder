// ── Icons (inline SVG, zero dependencies) ────────────────────────────────────
const MailIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const LinkIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
)

// ── Section heading ───────────────────────────────────────────────────────────
function SectionHeading({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div className="w-1 h-5 rounded-full bg-violet-600 shrink-0" />
      <h2
        style={{
          fontSize: '0.65rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontWeight: 700,
          color: '#6d28d9',
          margin: 0,
          flex: 1,
          borderBottom: '1px solid #ede9fe',
          paddingBottom: '6px',
        }}
      >
        {children}
      </h2>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function ResumeView({ data }) {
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
    /*
     * .resume-sheet   → targeted by print CSS to be the only visible element
     * The outer wrapper centers it on screen; on print it fills the page.
     */
    <div
      style={{
        background: '#f8f7ff',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        padding: '40px 16px 80px',
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div
        className="resume-sheet"
        style={{
          background: '#ffffff',
          width: '100%',
          maxWidth: '780px',
          boxShadow: '0 20px 60px rgba(109,40,217,0.12), 0 4px 16px rgba(0,0,0,0.08)',
          borderRadius: '4px',
          overflow: 'hidden',
          color: '#1f2937',
        }}
      >

        {/* ── Header band ─────────────────────────────────────────────────── */}
        <div
          style={{
            background: 'linear-gradient(135deg, #4c1d95 0%, #6d28d9 50%, #7c3aed 100%)',
            padding: '36px 48px 32px',
            color: '#fff',
          }}
        >
          <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            {name}
          </h1>
          {headline && (
            <p style={{ margin: '6px 0 0', fontSize: '1rem', fontWeight: 400, opacity: 0.85 }}>
              {headline}
            </p>
          )}

          {/* Contact row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '16px' }}>
            {email && (
              <a href={`mailto:${email}`} style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem', textDecoration: 'none' }}>
                <MailIcon />{email}
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem', textDecoration: 'none' }}>
                <LinkIcon />LinkedIn
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem', textDecoration: 'none' }}>
                <LinkIcon />GitHub
              </a>
            )}
          </div>
        </div>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div style={{ padding: '36px 48px 48px' }}>

          {/* Summary */}
          {summary && (
            <section style={{ marginBottom: '28px' }}>
              <SectionHeading>Summary</SectionHeading>
              <p style={{ margin: 0, fontSize: '0.875rem', lineHeight: 1.7, color: '#374151' }}>
                {summary}
              </p>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section style={{ marginBottom: '28px' }}>
              <SectionHeading>Skills</SectionHeading>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    style={{
                      background: '#f5f3ff',
                      color: '#6d28d9',
                      border: '1px solid #ede9fe',
                      borderRadius: '6px',
                      padding: '3px 10px',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section style={{ marginBottom: '28px' }}>
              <SectionHeading>Experience</SectionHeading>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {experience.map((exp, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '4px' }}>
                      <div>
                        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111827' }}>
                          {exp.role}
                        </span>
                        {exp.company && (
                          <span style={{ fontSize: '0.875rem', color: '#6d28d9', fontWeight: 500 }}>
                            {' '}· {exp.company}
                          </span>
                        )}
                      </div>
                      {exp.duration && (
                        <span style={{ fontSize: '0.75rem', color: '#9ca3af', whiteSpace: 'nowrap' }}>
                          {exp.duration}
                        </span>
                      )}
                    </div>
                    {exp.bullets?.length > 0 && (
                      <ul style={{ margin: '8px 0 0', paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        {exp.bullets.map((b, j) => (
                          <li key={j} style={{ display: 'flex', gap: '8px', fontSize: '0.825rem', lineHeight: 1.6, color: '#374151' }}>
                            <span style={{ color: '#7c3aed', fontWeight: 700, marginTop: '1px', flexShrink: 0 }}>•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section style={{ marginBottom: '28px' }}>
              <SectionHeading>Education</SectionHeading>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {education.map((edu, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <div>
                      <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111827' }}>
                        {edu.degree}
                      </span>
                      {edu.institution && (
                        <span style={{ fontSize: '0.875rem', color: '#6d28d9', fontWeight: 500 }}>
                          {' '}· {edu.institution}
                        </span>
                      )}
                    </div>
                    {edu.year && (
                      <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{edu.year}</span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <SectionHeading>Projects</SectionHeading>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {projects.map((proj, i) => (
                  <div key={i}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111827' }}>
                      {proj.name}
                    </span>
                    {proj.description && (
                      <p style={{ margin: '5px 0 8px', fontSize: '0.825rem', lineHeight: 1.65, color: '#374151' }}>
                        {proj.description}
                      </p>
                    )}
                    {proj.tech?.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {proj.tech.map((t, j) => (
                          <span
                            key={j}
                            style={{
                              background: '#f5f3ff',
                              color: '#6d28d9',
                              border: '1px solid #ede9fe',
                              borderRadius: '4px',
                              padding: '2px 8px',
                              fontSize: '0.7rem',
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
        </div>
      </div>
    </div>
  )
}
