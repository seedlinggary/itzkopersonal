import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Icon from '../components/Icons'
import { services } from '../config/site'

export default function Services() {
  return (
    <>
      <SEO
        path="/services"
        title="Services"
        description="Data analytics & BI, data engineering, AI/ML, and data strategy advisory services for growing businesses."
      />

      <section className="border-b border-navy-700">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy-600 bg-navy-900 px-4 py-1.5 text-xs font-medium text-cyan-300">
            Services
          </span>
          <h1 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Practical data work, end to end.
          </h1>
          <p className="mt-6 text-slate-400">
            From a single dashboard to a full data function — engagements are scoped to your
            stage and budget, not a one-size-fits-all package.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="space-y-8">
          {services.map((s) => (
            <div
              key={s.id}
              id={s.id}
              className="grid grid-cols-1 gap-8 rounded-3xl border border-navy-700 bg-navy-900 p-10 md:grid-cols-3"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                  <Icon name={s.icon} />
                </div>
                <h2 className="mt-6 text-2xl font-semibold text-white">{s.title}</h2>
                <p className="mt-3 text-sm text-slate-400">{s.summary}</p>
              </div>
              <div className="md:col-span-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                  What&apos;s included
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {s.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-slate-300">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-navy-700 bg-navy-900">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">Not sure which service fits?</h2>
          <p className="mt-3 text-slate-400">
            Most engagements start with a short discovery call to map the right scope — there&apos;s no obligation.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block rounded-full bg-cyan-400 px-8 py-3 text-sm font-semibold text-navy-950 transition hover:bg-cyan-300"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  )
}
