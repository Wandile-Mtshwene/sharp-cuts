import { Helmet } from 'react-helmet-async'
import { business } from '@/data/business'

interface SEOProps {
  title: string
  description: string
  path?: string
}

const SITE_URL = 'https://sharpcutsbarber.co.za'

export default function SEO({ title, description, path = '' }: SEOProps) {
  const fullTitle = `${title} | ${business.name}`
  const url = `${SITE_URL}${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
