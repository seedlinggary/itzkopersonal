import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { caseStudies, testimonials } from '../config/site'
import Icon from '../components/Icons'

export default function CaseStudies() {
  return (
    <>
      <SEO
        path="/case-studies"
        title="Case Studies"
        description="Real results from data consulting engagements across retail, health tech, and consumer goods."
      />

      <section className="border-b border-navy-700">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy-600 bg-navy-900 px-4 py-1.5 text-xs font-medium text-cyan-300">
            Case Studies
          </span>
          <h1 className="mt-6 text-4xl font-bold text-white md:text-5xl">Results, not just deliverables.</h1>
          <p className="mt-6 text-slate-400">
            A sample of engagements and the measurable outcomes they produced. Client names have
            been anonymized where required by confidentiality agreements.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="space-y-8">
          {caseStudies.map((c) => (
            <div key={c.id} className="rounded-3xl border border-navy-700 bg-navy-900 p-10">
              <span className="inline-block rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                {c.industry}
              </span>
              <h2 className="mt-4 text-2xl font-semibold text-white">{c.title}</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Challenge</h3>
                  <p className="mt-2 text-sm text-slate-300">{c.challenge}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Solution</h3>
                  <p className="mt-2 text-sm text-slate-300">{c.solution}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-cyan-300">Result</h3>
                  <p className="mt-2 text-sm font-medium text-white">{c.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-navy-700 bg-navy-900">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold text-white md:text-4xl">In their words</h2>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-navy-700 bg-navy-950 p-8">
                <Icon name="quote" className="h-6 w-6 text-cyan-400" />
                <p className="mt-4 text-sm leading-relaxed text-slate-300">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs text-slate-400">{t.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white md:text-3xl">Want results like these?</h2>
        <Link
          to="/contact"
          className="mt-8 inline-block rounded-full bg-cyan-400 px-8 py-3 text-sm font-semibold text-navy-950 transition hover:bg-cyan-300"
        >
          Start a Conversation
        </Link>
      </section>
    </>
  )
}
