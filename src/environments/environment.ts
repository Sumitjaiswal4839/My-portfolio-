/**
 * Development environment configuration.
 *
 * Firebase keys here are the PUBLIC client-side config (not secret keys).
 * They are safe to commit — Firebase security is enforced by:
 *   1. Firebase Security Rules (Firestore + Storage)
 *   2. Firebase App Check (reCAPTCHA v3) — blocks unauthorized clients
 *   3. Admin SDK custom claims — restricts write operations to verified admins
 *
 * reCAPTCHA site key must NOT be committed — set it via a local .env file
 * (already in .gitignore) or pass NG_APP_RECAPTCHA_SITE_KEY at build time.
 *
 * See docs/SECRETS.md for the full secret management guide.
 */
export const environment = {
  production: false,

  // Injected at build time via CI secrets or local .env — never hardcode here
  recaptchaSiteKey: (typeof process !== 'undefined' && (process as any).env?.['NG_APP_RECAPTCHA_SITE_KEY']) || '',

  firebase: {
    apiKey: "AIzaSyCfBABweIW5xlT2DdosaK3Q7sRlLC6q1GA",
    authDomain: "sumit-jaiswal-portfolio.firebaseapp.com",
    projectId: "sumit-jaiswal-portfolio",
    storageBucket: "sumit-jaiswal-portfolio.firebasestorage.app",
    messagingSenderId: "638295409187",
    appId: "1:638295409187:web:9e1f37b6e9614c36a16796",
    measurementId: "G-0X4X9KJBHM"
  }
};
