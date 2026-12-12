// Google Analytics and SEO tracking utilities
import { hasAnalyticsConsent } from './cookieConsent';

// Google Analytics setup (replace with your GA4 measurement ID)
export const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // Replace with your actual GA4 ID

// Initialize Google Analytics (only after analytics cookie consent)
export const initGA = () => {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  if (!hasAnalyticsConsent()) return;
  if (window.__ydGaInitialized) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
  window.__ydGaInitialized = true;
};

// Track page views
export const trackPageView = (url) => {
  if (typeof window !== 'undefined' && window.gtag && hasAnalyticsConsent()) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

// Track events
export const trackEvent = (action, category, label, value) => {
  if (typeof window !== 'undefined' && window.gtag && hasAnalyticsConsent()) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// SEO performance tracking
export const trackSEOMetrics = () => {
  // Track Core Web Vitals
  if (typeof window !== 'undefined' && 'web-vital' in window) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(trackEvent);
      getFID(trackEvent);
      getFCP(trackEvent);
      getLCP(trackEvent);
      getTTFB(trackEvent);
    });
  }
};
