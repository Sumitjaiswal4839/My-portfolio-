/**
 * Portfolio E2E test suite — covers navigation, mode switching, security
 * headers/policy, bot-protection, XSS guards, and external-link safety.
 *
 * Run:  npm run e2e
 * Debug: npm run e2e:debug
 */
import { test, expect, Page } from '@playwright/test';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Clear portfolio_mode from localStorage so modeGuard always shows landing. */
async function clearMode(page: Page) {
  await page.addInitScript(() => {
    localStorage.removeItem('portfolio_mode');
  });
}

/** Set a portfolio mode in localStorage before the page boots. */
async function withMode(page: Page, mode: 'security' | 'sde') {
  await page.addInitScript((m: string) => {
    localStorage.setItem('portfolio_mode', m);
  }, mode);
}

// ---------------------------------------------------------------------------
// 1. Landing page & mode selection
// ---------------------------------------------------------------------------
test.describe('Landing page', () => {
  test.beforeEach(async ({ page }) => {
    await clearMode(page);
    await page.goto('/landing');
  });

  test('renders title and logo', async ({ page }) => {
    await expect(page).toHaveTitle(/Sumit Jaiswal/i);
    await expect(page.locator('.logo-name').first()).toHaveText('Sumit Jaiswal');
  });

  test('security button navigates to /security', async ({ page }) => {
    await page.locator('.btn-cyber').first().click();
    await expect(page).toHaveURL(/\/security/);
  });

  test('engineering button navigates to /sde', async ({ page }) => {
    await page.locator('.btn-sde').first().click();
    await expect(page).toHaveURL(/\/sde/);
  });

  test('about quick-link navigates to /about', async ({ page }) => {
    await page.locator('a[href="/about"]').first().click();
    await expect(page).toHaveURL(/\/about/);
  });

  test('contact quick-link navigates to /contact', async ({ page }) => {
    await page.locator('a[href="/contact"]').first().click();
    await expect(page).toHaveURL(/\/contact/);
  });
});

// ---------------------------------------------------------------------------
// 2. modeGuard — stored mode redirects / from landing
// ---------------------------------------------------------------------------
test.describe('modeGuard redirect', () => {
  test('stored mode=security redirects / to /security', async ({ page }) => {
    await withMode(page, 'security');
    await page.goto('/');
    await expect(page).toHaveURL(/\/security/);
  });

  test('stored mode=sde redirects / to /sde', async ({ page }) => {
    await withMode(page, 'sde');
    await page.goto('/');
    await expect(page).toHaveURL(/\/sde/);
  });

  test('no stored mode shows landing page', async ({ page }) => {
    await clearMode(page);
    await page.goto('/');
    // Should NOT redirect — landing page or /landing is shown
    await expect(page).not.toHaveURL(/\/(security|sde)/);
  });
});

// ---------------------------------------------------------------------------
// 3. Navbar — mode switching & theme toggle
// ---------------------------------------------------------------------------
test.describe('Navbar', () => {
  test.beforeEach(async ({ page }) => {
    await clearMode(page);
    await page.goto('/landing');
    // Enter security mode so the navbar is fully rendered
    await page.locator('.btn-cyber').first().click();
    await expect(page).toHaveURL(/\/security/);
  });

  test('mode pill switches to Engineering (/sde)', async ({ page }) => {
    await page.locator('.mode-pill-btn', { hasText: 'Engineering' }).first().click();
    await expect(page).toHaveURL(/\/sde/);
  });

  test('mode pill switches back to Security (/security)', async ({ page }) => {
    await page.locator('.mode-pill-btn', { hasText: 'Engineering' }).first().click();
    await expect(page).toHaveURL(/\/sde/);
    await page.locator('.mode-pill-btn', { hasText: 'Security' }).first().click();
    await expect(page).toHaveURL(/\/security/);
  });

  test('theme toggle changes data-theme attribute', async ({ page }) => {
    const getTheme = () =>
      page.evaluate(() => document.documentElement.getAttribute('data-theme'));

    const before = await getTheme();
    await page.locator('.theme-toggle').first().click();
    const after = await getTheme();

    expect(after).not.toBe(before);
    expect(['light', 'dark']).toContain(after);
  });

  test('logo click opens landing choice (navigates away from /security)', async ({ page }) => {
    await page.locator('.logo').first().click();
    // Should navigate to /landing or /
    await expect(page).toHaveURL(/\/(landing|$)/);
  });
});

// ---------------------------------------------------------------------------
// 4. Shared pages (About, Contact, Services, Links, Security-Policy)
// ---------------------------------------------------------------------------
test.describe('Shared pages', () => {
  test.beforeEach(async ({ page }) => {
    await clearMode(page);
  });

  test('/about renders without error', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveURL(/\/about/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('/contact renders form fields', async ({ page }) => {
    await page.goto('/contact');
    await expect(page).toHaveURL(/\/contact/);
    // Name, email, message fields should be present
    await expect(page.locator('input[name="name"], input[placeholder*="name" i]').first()).toBeVisible();
    await expect(page.locator('input[name="email"], input[type="email"]').first()).toBeVisible();
    await expect(page.locator('textarea').first()).toBeVisible();
  });

  test('/services renders without error', async ({ page }) => {
    await page.goto('/services');
    await expect(page).toHaveURL(/\/services/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('/links renders without error', async ({ page }) => {
    await page.goto('/links');
    await expect(page).toHaveURL(/\/links/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('/security-policy renders policy content', async ({ page }) => {
    await page.goto('/security-policy');
    await expect(page).toHaveURL(/\/security-policy/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('/responsible-disclosure redirects to /security-policy', async ({ page }) => {
    await page.goto('/responsible-disclosure');
    await expect(page).toHaveURL(/\/security-policy/);
  });

  test('wildcard route redirects to landing or mode root', async ({ page }) => {
    await page.goto('/this-route-does-not-exist-xyz');
    // Should not 404 — Angular router redirects ** to ''
    await expect(page.locator('body')).toBeVisible();
    await expect(page).not.toHaveURL(/this-route-does-not-exist-xyz/);
  });
});

// ---------------------------------------------------------------------------
// 5. Security mode sub-routes
// ---------------------------------------------------------------------------
test.describe('Security mode sub-routes', () => {
  test.beforeEach(async ({ page }) => {
    await withMode(page, 'security');
  });

  for (const path of [
    '/security',
    '/security/certifications',
    '/security/projects',
    '/security/tools',
    '/security/experience',
    '/security/blog',
    '/security/achievements',
    '/security/audit',
  ]) {
    test(`${path} renders without crash`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('body')).toBeVisible();
      // No unhandled error dialog should appear
      await expect(page.locator('[class*="error-banner"], [class*="error-message"]')).toHaveCount(0);
    });
  }
});

// ---------------------------------------------------------------------------
// 6. SDE mode sub-routes
// ---------------------------------------------------------------------------
test.describe('SDE mode sub-routes', () => {
  test.beforeEach(async ({ page }) => {
    await withMode(page, 'sde');
  });

  for (const path of [
    '/sde',
    '/sde/projects',
    '/sde/skills',
    '/sde/experience',
    '/sde/blog',
    '/sde/achievements',
  ]) {
    test(`${path} renders without crash`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('body')).toBeVisible();
      await expect(page.locator('[class*="error-banner"], [class*="error-message"]')).toHaveCount(0);
    });
  }
});

// ---------------------------------------------------------------------------
// 7. Contact form — bot-protection (security)
// ---------------------------------------------------------------------------
test.describe('Contact form bot protection', () => {
  test.beforeEach(async ({ page }) => {
    await clearMode(page);
    await page.goto('/contact');
  });

  test('honeypot field is hidden from real users', async ({ page }) => {
    // A visible honeypot defeats its purpose — should be display:none or aria-hidden
    const honeypot = page.locator('input[name="honeypot"], input[name="phone"], [style*="display: none"] input').first();
    // If element exists, it must not be user-visible
    const count = await honeypot.count();
    if (count > 0) {
      await expect(honeypot).not.toBeVisible();
    }
    // Pass either way — element absent OR hidden is correct
  });

  test('submitting empty form shows validation error', async ({ page }) => {
    // Find and click the submit button without filling required fields
    const submitBtn = page.locator('button[type="submit"], button:has-text("Send")').first();
    await submitBtn.click();
    // An error/validation message must appear
    const errorMsg = page.locator(
      '[class*="error"], [class*="invalid"], [aria-invalid="true"], .ng-invalid'
    ).first();
    // Either browser native validation fires or the component shows a message
    const hasError = (await errorMsg.count()) > 0 ||
      (await page.locator(':invalid').count()) > 0;
    expect(hasError).toBe(true);
  });

  test('XSS payload in name field does not execute', async ({ page }) => {
    let xssFired = false;
    // Listen for any dialog (alert/confirm/prompt) — XSS via alert() would open one
    page.on('dialog', async (dialog) => {
      xssFired = true;
      await dialog.dismiss();
    });

    const nameInput = page.locator('input[name="name"], input[placeholder*="name" i]').first();
    const emailInput = page.locator('input[type="email"]').first();
    const msgInput = page.locator('textarea').first();

    await nameInput.fill('<img src=x onerror="alert(1)">');
    await emailInput.fill('xss@test.com');
    await msgInput.fill('<script>alert(2)</script>');

    // Wait briefly to see if any XSS fires
    await page.waitForTimeout(500);
    expect(xssFired).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// 8. External links safety (noopener / noreferrer)
// ---------------------------------------------------------------------------
test.describe('External link safety', () => {
  test('all target=_blank links have rel=noopener noreferrer', async ({ page }) => {
    await clearMode(page);
    await page.goto('/landing');

    const badLinks = await page.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll('a[target="_blank"]'));
      return anchors
        .filter((a) => {
          const rel = (a as HTMLAnchorElement).rel || '';
          return !rel.includes('noopener') || !rel.includes('noreferrer');
        })
        .map((a) => (a as HTMLAnchorElement).href);
    });

    expect(badLinks).toHaveLength(0);
  });

  test('external links on /about have rel=noopener noreferrer', async ({ page }) => {
    await clearMode(page);
    await page.goto('/about');

    const badLinks = await page.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll('a[target="_blank"]'));
      return anchors
        .filter((a) => {
          const rel = (a as HTMLAnchorElement).rel || '';
          return !rel.includes('noopener') || !rel.includes('noreferrer');
        })
        .map((a) => (a as HTMLAnchorElement).href);
    });

    expect(badLinks).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// 9. security.txt availability
// ---------------------------------------------------------------------------
test.describe('security.txt (RFC 9116)', () => {
  test('/.well-known/security.txt is served and contains required fields', async ({ page }) => {
    const response = await page.request.get('/.well-known/security.txt');
    expect(response.status()).toBe(200);

    const body = await response.text();
    // RFC 9116 requires Contact and Expires fields
    expect(body).toMatch(/^Contact:/im);
    expect(body).toMatch(/^Expires:/im);
    // Should reference a policy URL
    expect(body).toMatch(/Policy:/i);
  });
});

// ---------------------------------------------------------------------------
// 10. HTTP response headers (security hardening)
// ---------------------------------------------------------------------------
test.describe('HTTP security headers', () => {
  /**
   * Note: Angular CLI dev server (`ng serve`) does NOT add security headers.
   * These checks verify what the production Netlify deploy would serve.
   * On localhost:4200 these tests will FAIL unless you serve via Netlify CLI
   * (`netlify dev`) which applies netlify.toml headers.
   *
   * To run against production: set BASE_URL env var to your deployed URL.
   * These are marked as advisory only (soft-warn) in the CI matrix.
   */
  test.skip(
    !process.env.BASE_URL,
    'Set BASE_URL env var to test security headers against a deployed instance'
  );

  const baseUrl = process.env.BASE_URL ?? 'http://localhost:4200';

  test('X-Frame-Options prevents clickjacking', async ({ page }) => {
    const response = await page.request.get(baseUrl + '/');
    const header = response.headers()['x-frame-options'];
    expect(header).toMatch(/DENY|SAMEORIGIN/i);
  });

  test('X-Content-Type-Options is set', async ({ page }) => {
    const response = await page.request.get(baseUrl + '/');
    expect(response.headers()['x-content-type-options']).toBe('nosniff');
  });

  test('Strict-Transport-Security is set', async ({ page }) => {
    const response = await page.request.get(baseUrl + '/');
    const hsts = response.headers()['strict-transport-security'];
    expect(hsts).toBeTruthy();
    expect(hsts).toMatch(/max-age=\d+/);
  });

  test('Content-Security-Policy header is present', async ({ page }) => {
    const response = await page.request.get(baseUrl + '/');
    const csp = response.headers()['content-security-policy'];
    expect(csp).toBeTruthy();
  });

  test('Referrer-Policy is set', async ({ page }) => {
    const response = await page.request.get(baseUrl + '/');
    const rp = response.headers()['referrer-policy'];
    expect(rp).toBeTruthy();
  });

  test('Permissions-Policy is set', async ({ page }) => {
    const response = await page.request.get(baseUrl + '/');
    const pp = response.headers()['permissions-policy'];
    expect(pp).toBeTruthy();
  });
});

// ---------------------------------------------------------------------------
// 11. Mobile viewport — layout & navigation
// ---------------------------------------------------------------------------
test.describe('Mobile layout', () => {
  // These run on the mobile-chrome / mobile-safari Playwright projects
  // as well as on desktop — just validates the layout doesn't break

  test.beforeEach(async ({ page }) => {
    await clearMode(page);
    await page.goto('/landing');
  });

  test('landing page is usable on mobile viewport', async ({ page }) => {
    // Buttons must be visible and tappable
    await expect(page.locator('.btn-cyber').first()).toBeVisible();
    await expect(page.locator('.btn-sde').first()).toBeVisible();
  });

  test('no horizontal overflow on landing page', async ({ page }) => {
    const hasOverflow = await page.evaluate(() => {
      return document.body.scrollWidth > window.innerWidth;
    });
    expect(hasOverflow).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// 12. Navbar "About" navigation (original test, improved)
// ---------------------------------------------------------------------------
test.describe('Navbar navigation', () => {
  test('About link in navbar navigates to /about', async ({ page }) => {
    await withMode(page, 'security');
    await page.goto('/security');
    await page.locator('.nav-links a', { hasText: 'About' }).first().click();
    await expect(page).toHaveURL(/\/about/);
  });

  test('Experience link navigates to mode-correct experience route', async ({ page }) => {
    await withMode(page, 'security');
    await page.goto('/security');
    await page.locator('.nav-links a', { hasText: 'Experience' }).first().click();
    await expect(page).toHaveURL(/\/security\/experience/);
  });

  test('Contact link navigates to /contact', async ({ page }) => {
    await withMode(page, 'sde');
    await page.goto('/sde');
    await page.locator('.nav-links a', { hasText: 'Contact' }).first().click();
    await expect(page).toHaveURL(/\/contact/);
  });
});
