import { useState } from 'react'

const INITIAL_FORM = {
  name: '',
  targetRole: '',
  email: '',
  linkedin: '',
  github: '',
  education: '',
  experience: '',
  skills: '',
  projects: '',
}

// ── Reusable field wrapper ──────────────────────────────────────────────────
function Field({ label, hint, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-300">
        {label}
        {hint && (
          <span className="ml-2 text-xs font-normal text-gray-500">{hint}</span>
        )}
      </label>
      {children}
    </div>
  )
}

export default function InputForm({ onGenerate }) {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!formData.name.trim() || !formData.targetRole.trim()) {
      setError('Name and Target Role are required.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('http://localhost:5000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || `Server error ${res.status}`)
      }

      const resumeData = await res.json()
      onGenerate(resumeData)
    } catch (err) {
      setError(err.message || 'Something went wrong. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">

      {/* ── Header ── */}
      <div className="text-center mb-10 animate-fade-up">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-violet-300 font-medium mb-5 border border-violet-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></span>
          {/* Powered by Groq · llama-3.3-70b */}
        </div>
        <h1 className="text-5xl font-black tracking-tight mb-3">
          <span className="animate-shimmer">Portfolio & Resume</span>
          <span className="text-white"> Builder</span>
        </h1>
        <p className="text-gray-400 text-base max-w-md mx-auto">
          Share your experience, skills, and achievements. We'll turn them into a polished resume and portfolio.
        </p>
      </div>

      {/* ── Form card ── */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl glass rounded-3xl p-8 shadow-2xl animate-fade-up"
        style={{ animationDelay: '0.1s' }}
      >

        {/* Section: Identity */}
        <div className="mb-7">
          <p className="text-xs uppercase tracking-widest text-violet-400 font-semibold mb-4">
            01 — Identity
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Name" hint="required">
              <input
                className="input-field"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alex Johnson"
                autoComplete="off"
              />
            </Field>
            <Field label="Target Role" hint="required">
              <input
                className="input-field"
                type="text"
                name="targetRole"
                value={formData.targetRole}
                onChange={handleChange}
                placeholder="e.g. Full Stack Developer"
              />
            </Field>
            <Field label="Email">
              <input
                className="input-field"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="alex@example.com"
              />
            </Field>
            <Field label="LinkedIn URL">
              <input
                className="input-field"
                type="url"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/alexjohnson"
              />
            </Field>
            <Field label="GitHub URL" hint="optional">
              <input
                className="input-field sm:col-span-2"
                type="url"
                name="github"
                value={formData.github}
                onChange={handleChange}
                placeholder="https://github.com/alexjohnson"
              />
            </Field>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 my-6" />

        {/* Section: Background */}
        <div className="mb-7">
          <p className="text-xs uppercase tracking-widest text-violet-400 font-semibold mb-4">
            02 — Background
          </p>
          <div className="flex flex-col gap-4">
            <Field
              label="Education"
              hint="degree, institution, year"
            >
              <textarea
                className="input-field"
                name="education"
                value={formData.education}
                onChange={handleChange}
                rows={3}
                placeholder={`B.Tech Computer Science, MIT University, 2022\nRelevant courses: DSA, System Design, ML`}
              />
            </Field>
            <Field
              label="Experience"
              hint="rough notes — role, company, what you did"
            >
              <textarea
                className="input-field"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                rows={5}
                placeholder={`Software Engineer at Acme Corp (2022–2024)\n- Built REST APIs for inventory system\n- Reduced load time by 40% by optimizing DB queries\n\nIntern at StartupXYZ (2021)\n- Worked on React dashboard`}
              />
            </Field>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 my-6" />

        {/* Section: Work */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-violet-400 font-semibold mb-4">
            03 — Skills & Projects
          </p>
          <div className="flex flex-col gap-4">
            <Field
              label="Skills"
              hint="comma-separated is fine"
            >
              <textarea
                className="input-field"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                rows={2}
                placeholder="React, Node.js, TypeScript, PostgreSQL, Docker, AWS, Figma"
              />
            </Field>
            <Field
              label="Projects"
              hint="name, what it does, tech used"
            >
              <textarea
                className="input-field"
                name="projects"
                value={formData.projects}
                onChange={handleChange}
                rows={5}
                placeholder={`Portfolio Website\n- Personal site built with Next.js and deployed on Vercel\n- Tech: Next.js, Tailwind CSS, Framer Motion\n\nChat App\n- Real-time messaging with rooms and file sharing\n- Tech: Socket.io, Node.js, React, MongoDB`}
              />
            </Field>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            ⚠ {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-2xl font-semibold text-sm text-white transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: loading
              ? 'rgba(124, 58, 237, 0.5)'
              : 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #7c3aed 100%)',
            backgroundSize: '200% auto',
            boxShadow: loading ? 'none' : '0 0 24px rgba(124, 58, 237, 0.4)',
          }}
        >
          {loading ? (
            <>
              <span className="spinner" />
              Generating your resume…
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
              Generate Resume & Portfolio
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-600 mt-4">
          Your data is sent directly to Groq AI and never stored.
        </p>
      </form>
    </div>
  )
}
