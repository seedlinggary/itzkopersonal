import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import SEO from '../components/SEO'
import Icon from '../components/Icons'
import { site, whatsappLink } from '../config/site'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const STATUS = {
  IDLE: 'idle',
  SENDING: 'sending',
  SUCCESS: 'success',
  ERROR: 'error',
}

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState(STATUS.IDLE)

  const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!isConfigured) {
      setStatus(STATUS.ERROR)
      return
    }

    setStatus(STATUS.SENDING)

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY }).then(
      () => {
        setStatus(STATUS.SUCCESS)
        formRef.current.reset()
      },
      () => {
        setStatus(STATUS.ERROR)
      },
    )
  }

  return (
    <>
      <SEO
        path="/contact"
        title="Contact"
        description={`Get in touch with ${site.name} by email, contact form, or WhatsApp to discuss your data consulting needs.`}
      />

      <section className="border-b border-navy-700">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy-600 bg-navy-900 px-4 py-1.5 text-xs font-medium text-cyan-300">
            Contact
          </span>
          <h1 className="mt-6 text-4xl font-bold text-white md:text-5xl">Let&apos;s talk about your data.</h1>
          <p className="mt-6 text-slate-400">
            Fill out the form, email directly, or message on WhatsApp for the fastest response.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
          {/* Info column */}
          <div className="md:col-span-2">
            <div className="space-y-6">
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-4 rounded-2xl border border-navy-700 bg-navy-900 p-6 transition hover:border-cyan-400/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                  <Icon name="chart" className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Email</div>
                  <div className="mt-1 text-sm text-slate-400">{site.email}</div>
                </div>
              </a>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-navy-700 bg-navy-900 p-6 transition hover:border-cyan-400/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/10 text-[#25D366]">
                  <Icon name="compass" className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">WhatsApp</div>
                  <div className="mt-1 text-sm text-slate-400">{site.phoneDisplay}</div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-navy-700 bg-navy-900 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                  <Icon name="pipeline" className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Location</div>
                  <div className="mt-1 text-sm text-slate-400">{site.location}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="md:col-span-3">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5 rounded-3xl border border-navy-700 bg-navy-900 p-8"
            >
              {!isConfigured && (
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
                  EmailJS is not configured yet. Add your Service ID, Template ID, and Public Key to
                  a <code className="text-amber-200">.env</code> file (see{' '}
                  <code className="text-amber-200">.env.example</code>) to enable this form.
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="mt-2 w-full rounded-lg border border-navy-600 bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="mt-2 w-full rounded-lg border border-navy-600 bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Company (optional)
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="mt-2 w-full rounded-lg border border-navy-600 bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  placeholder="Company name"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="mt-2 w-full rounded-lg border border-navy-600 bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  placeholder="Tell me a bit about your data and what you're hoping to achieve..."
                />
              </div>

              <button
                type="submit"
                disabled={status === STATUS.SENDING}
                className="w-full rounded-full bg-cyan-400 px-8 py-3 text-sm font-semibold text-navy-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === STATUS.SENDING ? 'Sending...' : 'Send Message'}
              </button>

              {status === STATUS.SUCCESS && (
                <p className="text-center text-sm font-medium text-cyan-300">
                  Thanks! Your message has been sent — I&apos;ll get back to you within 1 business day.
                </p>
              )}
              {status === STATUS.ERROR && (
                <p className="text-center text-sm font-medium text-red-400">
                  Something went wrong sending your message. Please try again, or email{' '}
                  {site.email} directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
