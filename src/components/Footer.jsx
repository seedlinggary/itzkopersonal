import { Link } from 'react-router-dom'
import { site } from '../config/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-navy-700 bg-navy-900">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-lg font-semibold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 text-navy-950">
                DF
              </span>
              {site.shortName}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{site.tagline}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">Company</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-cyan-300">About</Link></li>
              <li><Link to="/services" className="hover:text-cyan-300">Services</Link></li>
              <li><Link to="/case-studies" className="hover:text-cyan-300">Case Studies</Link></li>
              <li><Link to="/faq" className="hover:text-cyan-300">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-cyan-300">{site.email}</a>
              </li>
              <li>
                <a href={`tel:+${site.whatsappNumber}`} className="hover:text-cyan-300">{site.phoneDisplay}</a>
              </li>
              <li className="text-slate-400">{site.location}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-300">Follow</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href={site.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-300">LinkedIn</a></li>
              <li><a href={site.social.github} target="_blank" rel="noreferrer" className="hover:text-cyan-300">GitHub</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-navy-700 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} {site.name}. All rights reserved.</p>
          <p>Built with React, Tailwind CSS &amp; EmailJS.</p>
        </div>
      </div>
    </footer>
  )
}
