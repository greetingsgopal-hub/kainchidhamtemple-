import { useEffect } from 'react';
import { BRAND } from '../data/brand';

export default function PageMeta({ title, description, path = '/', structuredData = null }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${BRAND.name}`
      : `${BRAND.name} — ${BRAND.philosophy}`;
    document.title = fullTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }

    const canonicalUrl = `${BRAND.domain}${path === '/' ? '/' : path}`;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    const existing = document.getElementById('route-structured-data');
    if (existing) existing.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'route-structured-data';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const cleanup = document.getElementById('route-structured-data');
      if (cleanup) cleanup.remove();
    };
  }, [title, description, path, structuredData]);

  return null;
}
