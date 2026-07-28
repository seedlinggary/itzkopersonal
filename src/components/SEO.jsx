import { Helmet } from 'react-helmet-async'
import { site } from '../config/site'

export default function SEO({ title, description, path = '' }) {
  const fullTitle = title ? `${title} | ${site.name}` : site.name
  const url = `https://www.dataforgeconsulting.com${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
    </Helmet>
  )
}
