import Head from 'next/head';

export function SeoHead({ title, description, slug, dateModified }) {
  const site = 'https://comparatifcabinet.fr';
  const url = `${site}/${slug ? slug + '/' : ''}`;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${site}/og-default.jpg`} />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content="ComparatifCabinet.fr" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );
}

export function JsonLD({ page, tools = [], faqs = [], breadcrumbs = [] }) {
  const site = 'https://comparatifcabinet.fr';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: page.title,
        description: page.description,
        url: `${site}/${page.slug ? page.slug + '/' : ''}`,
        dateModified: new Date().toISOString(),
        inLanguage: 'fr-FR',
        author: {
          '@type': 'Organization',
          name: 'ComparatifCabinet.fr',
          url: site,
        },
      },
      breadcrumbs.length > 0 && {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: `${site}${b.url}`,
        })),
      },
      faqs.length > 0 && {
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      tools.length > 0 && {
        '@type': 'ItemList',
        name: page.title,
        numberOfItems: tools.length,
        itemListElement: tools.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.name,
          url: t.url,
        })),
      },
    ].filter(Boolean),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
