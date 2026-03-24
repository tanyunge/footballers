export function JsonLd() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Footballers',
    description: 'A football-focused growth partner for brands, apps, and global campaigns.',
    url: 'https://footballers.com',
    logo: 'https://footballers.com/logo.png',
    sameAs: [
      'https://linkedin.com/company/footballers',
      'https://twitter.com/footballers',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'business',
      email: 'contact@footballers.com',
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Footballers',
    url: 'https://footballers.com',
    description: 'A football-focused growth partner for brands, apps, and global campaigns.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://footballers.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
