import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  isAuthorizedGoogleUser,
  parseAllowedEmails,
  sanitizeReturnTo,
  signPayload,
  verifySignedPayload,
} from '../../worker/auth';
import { handleWorkerRequest, type WorkerEnv } from '../../worker/index';

const TEST_SECRET = 'test-signing-secret-at-least-32-bytes-long';
const ORIGIN = 'https://design-system.example.com';

function createEnv(overrides: Partial<WorkerEnv> = {}): WorkerEnv {
  return {
    ASSETS: {
      fetch: vi.fn(async (req: Request | string | URL) => {
        const url = new URL(typeof req === 'string' ? req : req instanceof URL ? req.toString() : req.url);
        if (url.pathname.endsWith('.js')) {
          return new Response('console.log("design-system");', {
            status: 200,
            headers: { 'Content-Type': 'application/javascript' },
          });
        }
        return new Response('<html><body>BLOOM DESIGN SYSTEM</body></html>', {
          status: 200,
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
      }),
    },
    SUPABASE_URL: 'https://example.supabase.co',
    SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test',
    SESSION_SECRET: TEST_SECRET,
    ALLOWED_EMAILS: 'owner@example.com,teammate@example.com',
    ...overrides,
  };
}

function extractCookiePair(setCookie: string | null): string {
  if (!setCookie) return '';
  return setCookie.split(';')[0] ?? '';
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Worker auth helpers', () => {
  it('signs and verifies payloads and rejects tampered or expired tokens', async () => {
    const now = Math.floor(Date.now() / 1000);
    const token = await signPayload({ email: 'owner@example.com', exp: now + 300 }, TEST_SECRET);

    const verified = await verifySignedPayload<{ email: string; exp: number }>(token, TEST_SECRET, now);
    expect(verified?.email).toBe('owner@example.com');

    const tampered = `${token.slice(0, -2)}AA`;
    expect(await verifySignedPayload(tampered, TEST_SECRET, now)).toBeNull();

    expect(await verifySignedPayload(token, TEST_SECRET, now + 400)).toBeNull();
  });

  it('enforces Google app_metadata provider and explicit email allowlist (fail closed)', () => {
    const allowed = parseAllowedEmails('Owner@Example.com, teammate@example.com');

    expect(
      isAuthorizedGoogleUser(
        {
          id: 'u1',
          email: 'owner@example.com',
          app_metadata: { provider: 'google', providers: ['google'] },
          user_metadata: { full_name: 'Owner' },
        },
        allowed,
      ).ok,
    ).toBe(true);

    expect(
      isAuthorizedGoogleUser(
        {
          id: 'u2',
          email: 'teammate@example.com',
          app_metadata: { provider: 'google', providers: ['google'] },
        },
        allowed,
      ).ok,
    ).toBe(true);

    // Reject non-Google provider even if email matches
    const nonGoogle = isAuthorizedGoogleUser(
      {
        id: 'u3',
        email: 'owner@example.com',
        app_metadata: { provider: 'email', providers: ['email'] },
      },
      allowed,
    );
    expect(nonGoogle.ok).toBe(false);

    // Reject unlisted email
    const outsider = isAuthorizedGoogleUser(
      {
        id: 'u4',
        email: 'stranger@example.com',
        app_metadata: { provider: 'google', providers: ['google'] },
      },
      allowed,
    );
    expect(outsider.ok).toBe(false);

    // Fail closed if allowlist is empty
    const emptyList = isAuthorizedGoogleUser(
      {
        id: 'u1',
        email: 'owner@example.com',
        app_metadata: { provider: 'google', providers: ['google'] },
      },
      new Set(),
    );
    expect(emptyList.ok).toBe(false);
  });

  it('sanitizes open redirect targets', () => {
    expect(sanitizeReturnTo('/#laboratoire')).toBe('/#laboratoire');
    expect(sanitizeReturnTo('https://evil.example')).toBe('/');
    expect(sanitizeReturnTo('//evil.example')).toBe('/');
    expect(sanitizeReturnTo('/login')).toBe('/');
    expect(sanitizeReturnTo('/auth/logout')).toBe('/');
  });
});

describe('Cloudflare Worker Google Login gate', () => {
  it('redirects unauthenticated HTML visits to /login and blocks static assets & API with 401', async () => {
    const env = createEnv();

    const rootRes = await handleWorkerRequest(
      new Request(`${ORIGIN}/`, { headers: { Accept: 'text/html' } }),
      env,
    );
    expect(rootRes.status).toBe(302);
    expect(rootRes.headers.get('Location')).toBe('/login');
    expect(env.ASSETS.fetch).not.toHaveBeenCalled();

    const jsRes = await handleWorkerRequest(new Request(`${ORIGIN}/assets/index-abc.js`), env);
    expect(jsRes.status).toBe(401);
    expect(env.ASSETS.fetch).not.toHaveBeenCalled();

    const pdfRes = await handleWorkerRequest(
      new Request(`${ORIGIN}/assets/aistudio/BLOOM_V5___Figma_Make_b01f70ee.pdf`),
      env,
    );
    expect(pdfRes.status).toBe(401);
    expect(env.ASSETS.fetch).not.toHaveBeenCalled();

    const apiRes = await handleWorkerRequest(new Request(`${ORIGIN}/api/auth/me`), env);
    expect(apiRes.status).toBe(401);
  });

  it('renders BLOOM Google Login page on /login', async () => {
    const env = createEnv();
    const res = await handleWorkerRequest(new Request(`${ORIGIN}/login`), env);
    expect(res.status).toBe(200);
    expect(res.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
    const html = await res.text();
    expect(html).toContain('Continuer avec Google');
    expect(html).toContain('/auth/login');
  });

  it('completes PKCE login flow for allowed Google email and serves protected assets', async () => {
    const env = createEnv();

    // Step 1: initiate Google login
    const loginRes = await handleWorkerRequest(new Request(`${ORIGIN}/auth/login`), env);
    expect(loginRes.status).toBe(302);
    const authorizeLocation = loginRes.headers.get('Location') || '';
    expect(authorizeLocation).toContain('https://example.supabase.co/auth/v1/authorize');
    expect(authorizeLocation).toContain('provider=google');
    expect(authorizeLocation).toContain('code_challenge_method=s256');
    const pkceCookie = extractCookiePair(loginRes.headers.get('Set-Cookie'));
    expect(pkceCookie).toContain('__Host-bloom_pkce=');

    // Step 2: mock Supabase PKCE token exchange for an allowlisted teammate
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          access_token: 'supabase-token',
          user: {
            id: 'user-teammate',
            email: 'teammate@example.com',
            app_metadata: { provider: 'google', providers: ['google'] },
            user_metadata: { full_name: 'Bloom Teammate' },
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const callbackRes = await handleWorkerRequest(
      new Request(`${ORIGIN}/auth/callback?code=valid-pkce-code`, {
        headers: { Cookie: pkceCookie },
      }),
      env,
    );
    expect(callbackRes.status).toBe(302);
    expect(callbackRes.headers.get('Location')).toBe('/');

    const setCookies = callbackRes.headers.getSetCookie
      ? callbackRes.headers.getSetCookie()
      : [callbackRes.headers.get('Set-Cookie') || ''];
    const sessionHeader = setCookies.find((c) => c.startsWith('__Host-bloom_session='));
    expect(sessionHeader).toBeDefined();
    const sessionCookie = extractCookiePair(sessionHeader ?? null);

    // Step 3: access protected root and /api/auth/me with session cookie
    const appRes = await handleWorkerRequest(
      new Request(`${ORIGIN}/`, { headers: { Cookie: sessionCookie, Accept: 'text/html' } }),
      env,
    );
    expect(appRes.status).toBe(200);
    expect(await appRes.text()).toContain('BLOOM DESIGN SYSTEM');

    const meRes = await handleWorkerRequest(
      new Request(`${ORIGIN}/api/auth/me`, { headers: { Cookie: sessionCookie } }),
      env,
    );
    expect(meRes.status).toBe(200);
    const meJson = (await meRes.json()) as { authenticated: boolean; user: { email: string } };
    expect(meJson.authenticated).toBe(true);
    expect(meJson.user.email).toBe('teammate@example.com');

    // Step 4: revoking email from ALLOWED_EMAILS immediately denies existing session
    const revokedEnv = createEnv({ ALLOWED_EMAILS: 'owner@example.com' });
    const revokedRes = await handleWorkerRequest(
      new Request(`${ORIGIN}/api/auth/me`, { headers: { Cookie: sessionCookie } }),
      revokedEnv,
    );
    expect(revokedRes.status).toBe(401);
  });

  it('returns 403 Access Denied page when an unauthorized Google account signs in', async () => {
    const env = createEnv();
    const loginRes = await handleWorkerRequest(new Request(`${ORIGIN}/auth/login`), env);
    const pkceCookie = extractCookiePair(loginRes.headers.get('Set-Cookie'));

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          user: {
            id: 'user-outsider',
            email: 'intruder@gmail.com',
            app_metadata: { provider: 'google', providers: ['google'] },
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const callbackRes = await handleWorkerRequest(
      new Request(`${ORIGIN}/auth/callback?code=some-code`, {
        headers: { Cookie: pkceCookie },
      }),
      env,
    );
    expect(callbackRes.status).toBe(403);
    const html = await callbackRes.text();
    expect(html).toContain('Accès refusé');
    expect(html).toContain('intruder@gmail.com');
  });
});
