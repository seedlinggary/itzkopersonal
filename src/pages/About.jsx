import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Icon from '../components/Icons'
import { site } from '../config/site'

const values = [
  {
    title: 'Clarity over complexity',
    description: 'The best data solution is the simplest one that reliably solves the problem — not the most impressive-looking one.',
  },
  {
    title: 'Business outcomes first',
    description: 'Every dashboard, pipeline, or model is judged by the decision it improves, not the technology behind it.',
  },
  {
    title: 'Built to be owned',
    description: 'Clear documentation and knowledge transfer so your team can run with it, with or without me.',
  },
]

const timeline = [
  { year: '2014', text: 'Started as a data analyst, building reporting for mid-size retail and logistics companies.' },
  { year: '2017', text: 'Moved into data engineering — designing warehouses and pipelines for scaling teams.' },
  { year: '2020', text: 'Led data strategy for a health-tech company through a Series B, building the analytics function from zero.' },
  { year: '2022', text: 'Began shipping production ML models: forecasting, churn, and recommendation systems.' },
  { year: '2024', text: `Founded ${site.name} to bring senior, fractional data expertise to companies who need it most.` },
]

export default function About() {
  return (
    <>
      <SEO
        path="/about"
        title="About"
        description={`Meet the team behind ${site.name} — over 10 years of experience in data analytics, engineering, and AI consulting.`}
      />

      <section className="border-b border-navy-700">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-navy-600 bg-navy-900 px-4 py-1.5 text-xs font-medium text-cyan-300">
                About {site.shortName}
              </span>
              <h1 className="mt-6 text-4xl font-bold text-white md:text-5xl">
                Senior data expertise, without the agency overhead.
              </h1>
              <p className="mt-6 text-slate-400">
                {site.name} is led by {site.founder}, a data professional with {site.yearsExperience}+
                years of experience spanning analytics, data engineering, and applied machine
                learning. After a decade building data functions inside growing companies, I started
                this practice to bring that same senior-level thinking directly to businesses that
                need it — without the cost or slowness of a big consultancy.
              </p>
              <p className="mt-4 text-slate-400">
                I work as an embedded partner, not an outside vendor: understanding your business
                first, then building the systems that make your data actually useful.
              </p>
            </div>
            <div className="rounded-3xl border border-navy-700 bg-navy-900 p-10">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-600 text-2xl font-bold text-navy-950">
                {site.founder.split(' ').map((n) => n[0]).join('')}
              </div>
              <h2 className="mt-6 text-xl font-semibold text-white">{site.founder}</h2>
              <p className="text-sm text-cyan-300">{site.founderTitle}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-cyan-400" /> {site.yearsExperience}+ years in data analytics & engineering
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-cyan-400" /> Retail, health tech, and consumer goods experience
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-cyan-400" /> Cloud data platforms & production ML
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">How I work</h2>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-navy-700 bg-navy-900 p-8">
              <h3 className="text-lg font-semibold text-white">{v.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-navy-700 bg-navy-900">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <h2 className="text-center text-3xl font-bold text-white md:text-4xl">Experience timeline</h2>
          <div className="mt-14 space-y-8 border-l border-navy-700 pl-8">
            {timeline.map((t) => (
              <div key={t.year} className="relative">
                <span className="absolute -left-[41px] flex h-4 w-4 items-center justify-center rounded-full bg-cyan-400 ring-4 ring-navy-900" />
                <div className="text-sm font-semibold text-cyan-300">{t.year}</div>
                <p className="mt-1 text-sm text-slate-400">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white md:text-3xl">Let&apos;s talk about your data</h2>
        <p className="mt-3 text-slate-400">Tell me about your business and where data is falling short today.</p>
        <Link
          to="/contact"
          className="mt-8 inline-block rounded-full bg-cyan-400 px-8 py-3 text-sm font-semibold text-navy-950 transition hover:bg-cyan-300"
        >
          Get in Touch
        </Link>
      </section>
    </>
  )
}
