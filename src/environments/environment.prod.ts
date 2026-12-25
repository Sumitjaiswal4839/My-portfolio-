/**
 * Production environment configuration.
 *
 * Firebase client-side config keys are intentionally public — they identify
 * your project to Firebase but carry no elevated access on their own.
 * Real protection comes from Security Rules, App Check, and custom claims.
 *
 * reCAPTCHA site key is injected from CI secrets (NG_APP_RECAPTCHA_SITE_KEY).
 */
export const environment = {
  production: true,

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
