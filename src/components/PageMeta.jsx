import { useEffect } from 'react';
import { SITE_META } from '../data/siteData';

export default function PageMeta({ title, description, path = '/', structuredData = null }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_META.brandName}`
      : `${SITE_META.brandName} — Neem Karoli Baba Ashram Darshan & Travel`;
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

    const canonicalUrl = `${SITE_META.domain}${path === '/' ? '/' : path}`;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    const existingScript = document.getElementById('route-json-ld');
    if (existingScript) {
      existingScript.remove();
    }

    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'route-json-ld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const cleanupScript = document.getElementById('route-json-ld');
      if (cleanupScript) {
        cleanupScript.remove();
      }
    };
  }, [title, description, path, structuredData]);

  return null;
}
