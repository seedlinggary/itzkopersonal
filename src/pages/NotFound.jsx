import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." />
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="text-gradient text-7xl font-bold">404</div>
        <h1 className="mt-6 text-2xl font-semibold text-white">Page not found</h1>
        <p className="mt-3 text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-full bg-cyan-400 px-8 py-3 text-sm font-semibold text-navy-950 transition hover:bg-cyan-300"
        >
          Back to Home
        </Link>
      </section>
    </>
  )
}
