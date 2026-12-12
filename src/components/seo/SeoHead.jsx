import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useSiteData } from '../../context/SiteContext';

export default function SeoHead({
  title,
  description,
  canonicalPath = '/',
  ogImage,
  noIndex = false,
  schemaType = 'LocalBusiness',
}) {
  const { settings } = useSiteData();
  const seo = settings?.seo || {};
  const contact = settings?.contact || {};
  const social = settings?.social || {};

  const fullTitle = title || seo.siteTitle || 'Rajvadi Anish Sinh | Wedding Photography & Films';
  const metaDesc =
    description ||
    seo.metaDescription ||
    'Gujarati & Indian luxury wedding photography, candid storytelling, and cinematic films.';
  const baseUrl = (seo.canonicalBaseUrl || 'https://rajvadianishsinh.in').replace(/\/$/, '');
  const canonicalUrl = `${baseUrl}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`;
  const imageUrl = ogImage || seo.ogImageUrl || '';
  const gscCode = seo.googleSearchConsoleVerification || import.meta.env.VITE_GSC_VERIFICATION;

  const jsonLd = !noIndex
    ? {
        '@context': 'https://schema.org',
        '@type': schemaType === 'LocalBusiness' ? 'PhotographyBusiness' : schemaType,
        name: settings?.brandName || 'Rajvadi Anish Sinh',
        description: metaDesc,
        url: baseUrl,
        areaServed: contact.servedLocations || ['Gujarat', 'India'],
        address: {
          '@type': 'PostalAddress',
          addressRegion: 'Gujarat',
          addressCountry: 'IN',
        },
        sameAs: [social.instagramUrl, social.youtubeUrl, social.threadsUrl].filter(Boolean),
      }
    : null;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      {seo.keywords?.length ? <meta name="keywords" content={seo.keywords.join(', ')} /> : null}
      {gscCode ? <meta name="google-site-verification" content={gscCode} /> : null}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow, noarchive" />
      ) : (
        <link rel="canonical" href={canonicalUrl} />
      )}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      {imageUrl ? <meta property="og:image" content={imageUrl} /> : null}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />

      {jsonLd ? <script type="application/ld+json">{JSON.stringify(jsonLd)}</script> : null}
    </Helmet>
  );
}
