import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import SEO from '../components/SEO'
import { faqs, whatsappLink } from '../config/site'

function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div className="rounded-2xl border border-navy-700 bg-navy-900">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-white">{faq.question}</span>
        <span
          className={`shrink-0 text-xl text-cyan-300 transition-transform ${isOpen ? 'rotate-45' : ''}`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      {isOpen && (
        <div className="px-6 pb-5 text-sm leading-relaxed text-slate-400">{faq.answer}</div>
      )}
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }

  return (
    <>
      <SEO
        path="/faq"
        title="FAQ"
        description="Answers to common questions about data consulting engagements, pricing, tools, and getting started."
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <section className="border-b border-navy-700">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy-600 bg-navy-900 px-4 py-1.5 text-xs font-medium text-cyan-300">
            FAQ
          </span>
          <h1 className="mt-6 text-4xl font-bold text-white md:text-5xl">Frequently asked questions</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-navy-700 bg-navy-900">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">Still have questions?</h2>
          <p className="mt-3 text-slate-400">Reach out directly — happy to answer anything not covered here.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="w-full rounded-full bg-cyan-400 px-8 py-3 text-center text-sm font-semibold text-navy-950 transition hover:bg-cyan-300 sm:w-auto"
            >
              Contact Form
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-full border border-navy-600 px-8 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300 sm:w-auto"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
