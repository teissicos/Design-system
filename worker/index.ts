import {
  PKCE_TTL_SECONDS,
  SESSION_TTL_SECONDS,
  buildCookieHeader,
  computeCodeChallenge,
  generateCodeVerifier,
  getCookieName,
  isAuthorizedGoogleUser,
  parseAllowedEmails,
  parseCookies,
  sanitizeReturnTo,
  signPayload,
  verifySignedPayload,
  type PkcePayload,
  type SessionPayload,
  type SupabaseUser,
} from './auth';
import { renderLoginPage } from './loginPage';

export interface AssetFetcher {
  fetch(input: Request | string | URL, init?: RequestInit): Promise<Response>;
}

export interface WorkerEnv {
  ASSETS: AssetFetcher;
  SUPABASE_URL: string;
  SUPABASE_PUBLISHABLE_KEY: string;
  SESSION_SECRET: string;
  ALLOWED_EMAILS: string;
}

const STATIC_ASSET_EXTENSIONS =
  /\.(?:js|mjs|cjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|eot|pdf|json|txt|xml)$/i;

function applySecurityHeaders(headers: Headers, isHtml: boolean): void {
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (isHtml) {
    headers.set('Cache-Control', 'private, no-store, max-age=0');
  }
}

function htmlResponse(html: string, status = 200, extraHeaders?: Headers): Response {
  const headers = new Headers(extraHeaders);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  applySecurityHeaders(headers, true);
  return new Response(html, { status, headers });
}

function jsonResponse(body: unknown, status = 200): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'private, no-store, max-age=0',
  });
  applySecurityHeaders(headers, false);
  return new Response(JSON.stringify(body), { status, headers });
}

function redirectResponse(location: string, extraHeaders?: Headers): Response {
  const headers = new Headers(extraHeaders);
  headers.set('Location', location);
  headers.set('Cache-Control', 'private, no-store, max-age=0');
  applySecurityHeaders(headers, false);
  return new Response(null, { status: 302, headers });
}

function isBrowserHtmlRequest(request: Request, pathname: string): boolean {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return false;
  }
  if (pathname.startsWith('/assets/') || pathname.startsWith('/api/')) {
    return false;
  }
  if (STATIC_ASSET_EXTENSIONS.test(pathname)) {
    return false;
  }
  const accept = request.headers.get('Accept') || '';
  return accept.includes('text/html') || accept.includes('*/*') || accept === '';
}

async function getAuthenticatedSession(
  request: Request,
  env: WorkerEnv,
  allowedEmails: Set<string>,
): Promise<SessionPayload | null> {
  if (!env.SESSION_SECRET) {
    return null;
  }
  const url = new URL(request.url);
  const isHttps = url.protocol === 'https:';
  const cookies = parseCookies(request.headers.get('Cookie'));
  const sessionToken = cookies[getCookieName('bloom_session', isHttps)];
  if (!sessionToken) {
    return null;
  }

  const session = await verifySignedPayload<SessionPayload>(sessionToken, env.SESSION_SECRET);
  if (!session) {
    return null;
  }

  // Re-check allowlist on every request so revocations take effect immediately.
  if (allowedEmails.size === 0 || !allowedEmails.has(session.email.toLowerCase())) {
    return null;
  }

  return session;
}

async function handleAuthLogin(request: Request, env: WorkerEnv): Promise<Response> {
  const url = new URL(request.url);
  const isHttps = url.protocol === 'https:';

  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY || !env.SESSION_SECRET) {
    console.error(JSON.stringify({ event: 'auth_config_missing', path: url.pathname }));
    return redirectResponse('/login?error=config_error');
  }

  const returnTo = sanitizeReturnTo(url.searchParams.get('next'));
  const verifier = generateCodeVerifier();
  const challenge = await computeCodeChallenge(verifier);
  const nowSeconds = Math.floor(Date.now() / 1000);

  const pkceToken = await signPayload<PkcePayload>(
    {
      v: verifier,
      r: returnTo,
      exp: nowSeconds + PKCE_TTL_SECONDS,
    },
    env.SESSION_SECRET,
  );

  const callbackUrl = `${url.origin}/auth/callback`;
  const authorizeUrl = new URL('/auth/v1/authorize', env.SUPABASE_URL);
  authorizeUrl.searchParams.set('provider', 'google');
  authorizeUrl.searchParams.set('redirect_to', callbackUrl);
  authorizeUrl.searchParams.set('code_challenge', challenge);
  authorizeUrl.searchParams.set('code_challenge_method', 's256');
  if (url.searchParams.get('prompt') === 'select_account') {
    authorizeUrl.searchParams.set('prompt', 'select_account');
  }

  const headers = new Headers();
  headers.append(
    'Set-Cookie',
    buildCookieHeader(getCookieName('bloom_pkce', isHttps), pkceToken, {
      maxAge: PKCE_TTL_SECONDS,
      isHttps,
    }),
  );

  console.log(JSON.stringify({ event: 'auth_login_redirect', returnTo }));
  return redirectResponse(authorizeUrl.toString(), headers);
}

async function handleAuthCallback(
  request: Request,
  env: WorkerEnv,
  allowedEmails: Set<string>,
): Promise<Response> {
  const url = new URL(request.url);
  const isHttps = url.protocol === 'https:';
  const clearPkce = buildCookieHeader(getCookieName('bloom_pkce', isHttps), '', {
    maxAge: 0,
    isHttps,
  });

  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY || !env.SESSION_SECRET) {
    console.error(JSON.stringify({ event: 'auth_callback_config_missing' }));
    return redirectResponse('/login?error=config_error');
  }

  if (url.searchParams.get('error') || url.searchParams.get('error_code')) {
    console.error(
      JSON.stringify({
        event: 'auth_callback_provider_error',
        error: url.searchParams.get('error'),
        errorCode: url.searchParams.get('error_code'),
      }),
    );
    const headers = new Headers();
    headers.append('Set-Cookie', clearPkce);
    return redirectResponse('/login?error=oauth_error', headers);
  }

  const code = url.searchParams.get('code');
  const cookies = parseCookies(request.headers.get('Cookie'));
  const pkceCookie = cookies[getCookieName('bloom_pkce', isHttps)];

  if (!code || !pkceCookie) {
    const headers = new Headers();
    headers.append('Set-Cookie', clearPkce);
    return redirectResponse('/login?error=pkce_invalid', headers);
  }

  const pkce = await verifySignedPayload<PkcePayload>(pkceCookie, env.SESSION_SECRET);
  if (!pkce || !pkce.v) {
    const headers = new Headers();
    headers.append('Set-Cookie', clearPkce);
    return redirectResponse('/login?error=pkce_invalid', headers);
  }

  const tokenEndpoint = new URL('/auth/v1/token', env.SUPABASE_URL);
  tokenEndpoint.searchParams.set('grant_type', 'pkce');

  const tokenResp = await fetch(tokenEndpoint.toString(), {
    method: 'POST',
    headers: {
      apikey: env.SUPABASE_PUBLISHABLE_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      auth_code: code,
      code_verifier: pkce.v,
    }),
  });

  if (!tokenResp.ok) {
    console.error(
      JSON.stringify({
        event: 'auth_pkce_exchange_failed',
        status: tokenResp.status,
      }),
    );
    const headers = new Headers();
    headers.append('Set-Cookie', clearPkce);
    return redirectResponse('/login?error=exchange_failed', headers);
  }

  const tokenData = (await tokenResp.json()) as { user?: SupabaseUser };
  const authCheck = isAuthorizedGoogleUser(tokenData.user, allowedEmails);

  if (!authCheck.ok) {
    console.log(
      JSON.stringify({
        event: 'auth_access_denied',
        reason: authCheck.reason,
        email: authCheck.email ?? null,
      }),
    );
    const headers = new Headers();
    headers.append('Set-Cookie', clearPkce);
    headers.append(
      'Set-Cookie',
      buildCookieHeader(getCookieName('bloom_session', isHttps), '', { maxAge: 0, isHttps }),
    );
    if (authCheck.reason === 'email_not_allowed' && authCheck.email) {
      return htmlResponse(
        renderLoginPage({
          returnTo: '/',
          deniedEmail: authCheck.email,
        }),
        403,
        headers,
      );
    }
    return redirectResponse(`/login?error=${authCheck.reason}`, headers);
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  const sessionToken = await signPayload<SessionPayload>(
    {
      ...authCheck.sessionUser,
      iat: nowSeconds,
      exp: nowSeconds + SESSION_TTL_SECONDS,
    },
    env.SESSION_SECRET,
  );

  const headers = new Headers();
  headers.append('Set-Cookie', clearPkce);
  headers.append(
    'Set-Cookie',
    buildCookieHeader(getCookieName('bloom_session', isHttps), sessionToken, {
      maxAge: SESSION_TTL_SECONDS,
      isHttps,
    }),
  );

  const target = sanitizeReturnTo(pkce.r);
  console.log(
    JSON.stringify({
      event: 'auth_login_success',
      email: authCheck.sessionUser.email,
      target,
    }),
  );
  return redirectResponse(target, headers);
}

function handleAuthLogout(request: Request): Response {
  const url = new URL(request.url);
  const isHttps = url.protocol === 'https:';
  const headers = new Headers();
  headers.append(
    'Set-Cookie',
    buildCookieHeader(getCookieName('bloom_session', isHttps), '', { maxAge: 0, isHttps }),
  );
  headers.append(
    'Set-Cookie',
    buildCookieHeader(getCookieName('bloom_pkce', isHttps), '', { maxAge: 0, isHttps }),
  );
  console.log(JSON.stringify({ event: 'auth_logout' }));
  return redirectResponse('/login?logged_out=1', headers);
}

export async function handleWorkerRequest(request: Request, env: WorkerEnv): Promise<Response> {
  try {
    const url = new URL(request.url);
    const { pathname } = url;
    const allowedEmails = parseAllowedEmails(env.ALLOWED_EMAILS);

    // Handle OAuth callback on /auth/callback, or fallback if Supabase redirects to /?code=...
    if (pathname === '/auth/callback' || (pathname === '/' && url.searchParams.has('code'))) {
      return await handleAuthCallback(request, env, allowedEmails);
    }

    if (pathname === '/auth/login') {
      return await handleAuthLogin(request, env);
    }

    if (pathname === '/auth/logout') {
      return handleAuthLogout(request);
    }

    const session = await getAuthenticatedSession(request, env, allowedEmails);

    if (pathname === '/login') {
      if (session) {
        return redirectResponse(sanitizeReturnTo(url.searchParams.get('next')));
      }
      return htmlResponse(
        renderLoginPage({
          returnTo: sanitizeReturnTo(url.searchParams.get('next')),
          errorCode: url.searchParams.get('error'),
          loggedOut: url.searchParams.get('logged_out') === '1',
        }),
        200,
      );
    }

    if (pathname === '/api/auth/me') {
      if (!session) {
        return jsonResponse({ authenticated: false }, 401);
      }
      return jsonResponse({
        authenticated: true,
        user: {
          email: session.email,
          name: session.name,
          avatar: session.avatar,
        },
      });
    }

    if (!session) {
      if (isBrowserHtmlRequest(request, pathname)) {
        const nextPath = sanitizeReturnTo(`${pathname}${url.search}`);
        const loginUrl = nextPath !== '/' ? `/login?next=${encodeURIComponent(nextPath)}` : '/login';
        return redirectResponse(loginUrl);
      }
      return jsonResponse({ error: 'Authentication required' }, 401);
    }

    // Authenticated request: serve protected static assets via Workers Static Assets binding.
    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    const contentType = headers.get('Content-Type') || '';
    const isHtml = contentType.includes('text/html');
    applySecurityHeaders(headers, isHtml);
    if (!isHtml) {
      // Private cache so authenticated users benefit from fast reloads while preventing shared/CDN caching.
      headers.set('Cache-Control', 'private, max-age=3600');
    }

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  } catch (error) {
    console.error(
      JSON.stringify({
        event: 'worker_unhandled_error',
        error: error instanceof Error ? error.message : String(error),
      }),
    );
    return jsonResponse({ error: 'Internal server error' }, 500);
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    return handleWorkerRequest(request, env);
  },
};
