import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Icon from '../components/Icons'
import { site, services, stats, process, testimonials, whatsappLink } from '../config/site'

export default function Home() {
  return (
    <>
      <SEO
        path="/"
        title="Data Analytics, Engineering & AI Strategy Consulting"
        description="DataForge Consulting helps growing companies turn raw data into decisions with 10+ years of experience in analytics, data engineering, AI/ML, and data strategy."
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-navy-700">
        <div className="grid-fade absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="animate-fade-up mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-600 bg-navy-900 px-4 py-1.5 text-xs font-medium text-cyan-300">
              10+ years of hands-on data consulting
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white md:text-6xl">
              Turning raw data into <span className="text-gradient">decisions</span>.
            </h1>
            <p className="mt-6 text-lg text-slate-400">
              {site.name} partners with growing businesses to build the analytics, pipelines, and
              AI systems that turn scattered data into clear, confident decisions.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="w-full rounded-full bg-cyan-400 px-8 py-3 text-center text-sm font-semibold text-navy-950 transition hover:bg-cyan-300 sm:w-auto"
              >
                Book a Free Consultation
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-full border border-navy-600 px-8 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300 sm:w-auto"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-navy-700 bg-navy-900">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-white md:text-4xl">{s.value}</div>
              <div className="mt-2 text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">What I can help you with</h2>
          <p className="mt-4 text-slate-400">
            Four focused service lines, each built around getting real, measurable results from
            your data.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.id}
              className="group rounded-2xl border border-navy-700 bg-navy-900 p-8 transition hover:border-cyan-400/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <Icon name={s.icon} />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{s.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/services" className="text-sm font-semibold text-cyan-300 hover:underline">
            See all services in detail →
          </Link>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-navy-700 bg-navy-900">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">How engagements work</h2>
            <p className="mt-4 text-slate-400">A simple, transparent process from first call to handoff.</p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="relative">
                <div className="text-4xl font-bold text-navy-600">{p.step}</div>
                <h3 className="mt-3 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">What clients say</h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-navy-700 bg-navy-900 p-8">
              <Icon name="quote" className="h-6 w-6 text-cyan-400" />
              <p className="mt-4 text-sm leading-relaxed text-slate-300">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 text-sm font-semibold text-white">{t.name}</div>
              <div className="text-xs text-slate-400">{t.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-navy-700 bg-gradient-to-br from-navy-900 to-navy-950">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Ready to make your data work for you?
          </h2>
          <p className="mt-4 text-slate-400">
            Free 30-minute discovery call — no pressure, just a clear read on what&apos;s possible.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="w-full rounded-full bg-cyan-400 px-8 py-3 text-center text-sm font-semibold text-navy-950 transition hover:bg-cyan-300 sm:w-auto"
            >
              Get in Touch
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-full border border-navy-600 px-8 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300 sm:w-auto"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
