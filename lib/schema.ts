export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
  pageType?: 'AboutPage' | 'CollectionPage' | 'ContactPage' | 'WebPage',
  pageName?: string
) {
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://seyyone.com' },
      ...items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: item.name,
        item: `https://seyyone.com${item.path}`,
      })),
    ],
  }

  if (!pageType || items.length === 0) {
    return { '@context': 'https://schema.org', ...breadcrumb }
  }

  const last = items[items.length - 1]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumb,
      {
        '@type': pageType,
        name: pageName || last.name,
        url: `https://seyyone.com${last.path}`,
      },
    ],
  }
}
