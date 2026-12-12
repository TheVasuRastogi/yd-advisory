const STORAGE_KEY = 'yd_cookie_consent';

export function getCookieConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent() {
  const consent = getCookieConsent();
  return Boolean(consent?.analytics);
}

export function saveCookieConsent(consent) {
  const payload = {
    ...consent,
    necessary: true,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('yd-cookie-consent', { detail: payload }));
  }
  return payload;
}
