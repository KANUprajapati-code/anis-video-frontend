/**
 * Conversion & Analytics helpers for Google Analytics 4, Meta Pixel, WhatsApp & Enquiry events.
 * Respects configured IDs from WebsiteSettings or Vite env.
 */
export function initAnalytics({ googleAnalyticsId, metaPixelId }) {
  const gaId = googleAnalyticsId || import.meta.env.VITE_GA_MEASUREMENT_ID;
  const pixelId = metaPixelId || import.meta.env.VITE_META_PIXEL_ID;

  if (gaId && typeof window !== 'undefined' && !window.__rasGaLoaded) {
    window.__rasGaLoaded = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId);
  }

  if (pixelId && typeof window !== 'undefined' && !window.__rasPixelLoaded) {
    window.__rasPixelLoaded = true;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  }
}

export function trackConversion(eventName, details = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, details);
  }
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, details);
  }
}
