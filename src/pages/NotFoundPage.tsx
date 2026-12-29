import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found — Arun Ganesh"
        description="The page you were looking for could not be found."
      />
      <section className="min-h-[70svh] flex items-center justify-center pt-28 pb-16">
        <div className="site-container text-center max-w-[480px]">
          <p className="eyebrow">404</p>
          <h1 className="mt-2 font-editorial text-[56px] leading-[1.05] text-[var(--ink)]">
            Page not found
          </h1>
          <p className="mt-3 text-[16px] leading-[26px] text-[var(--t2)]">
            That link doesn’t exist or may have moved. Head back to the homepage to explore the portfolio.
          </p>
          <Link to="/" className="btn-primary mt-7">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  )
}
