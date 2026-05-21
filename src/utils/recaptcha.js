// Google reCAPTCHA v3 — reliable loader & token helper

export const RECAPTCHA_SITE_KEY = '6LdavPUsAAAAADYiNV61By8xkNijj5rb2iTxvbJv';

let loadPromise = null;

/** Ensure the reCAPTCHA script is loaded and grecaptcha is ready */
export function loadRecaptcha() {
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve, reject) => {
    const onReady = () => {
      if (window.grecaptcha?.execute) {
        window.grecaptcha.ready(() => resolve(window.grecaptcha));
      } else {
        reject(new Error('reCAPTCHA API unavailable'));
      }
    };

    // Already loaded (e.g. from index.html script tag)
    if (window.grecaptcha?.execute) {
      window.grecaptcha.ready(() => resolve(window.grecaptcha));
      return;
    }

    let script = document.querySelector('script[src*="recaptcha/api.js"]');

    if (!script) {
      script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        loadPromise = null;
        reject(new Error('Failed to load reCAPTCHA script. Check your network or ad blocker.'));
      };
      document.head.appendChild(script);
    }

    // Poll until grecaptcha is available (script loads asynchronously)
    let attempts = 0;
    const maxAttempts = 100; // 10 seconds
    const interval = setInterval(() => {
      attempts += 1;
      if (window.grecaptcha?.execute) {
        clearInterval(interval);
        onReady();
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
        loadPromise = null;
        reject(new Error('reCAPTCHA timed out. Please refresh the page and try again.'));
      }
    }, 100);
  });

  return loadPromise;
}

/**
 * Execute reCAPTCHA v3 for a named action and return a token.
 * @param {string} action - e.g. 'login', 'register', 'contact_inquiry'
 * @returns {Promise<string>}
 */
export async function getRecaptchaToken(action) {
  const grecaptcha = await loadRecaptcha();
  const token = await grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });

  if (!token || typeof token !== 'string') {
    throw new Error('reCAPTCHA did not return a valid token. Please try again.');
  }

  return token;
}

/** Warm up reCAPTCHA on app load (recommended by Google for v3) */
export function preloadRecaptcha() {
  loadRecaptcha().catch((err) => {
    console.warn('[reCAPTCHA] preload failed:', err.message);
  });
}
