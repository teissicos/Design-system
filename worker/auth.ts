export interface SessionUser {
  sub: string;
  email: string;
  name: string;
  avatar: string;
}

export interface SessionPayload extends SessionUser {
  iat: number;
  exp: number;
}

export interface PkcePayload {
  v: string;
  r: string;
  exp: number;
}

export interface SupabaseUser {
  id?: string;
  email?: string;
  email_confirmed_at?: string | null;
  app_metadata?: {
    provider?: string;
    providers?: string[];
  };
  user_metadata?: {
    full_name?: string;
    name?: string;
    avatar_url?: string;
    picture?: string;
  };
}

export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const PKCE_TTL_SECONDS = 60 * 10; // 10 minutes

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function base64UrlDecode(input: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(input)) {
    return null;
  }
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export function generateCodeVerifier(): string {
  const bytes = new Uint8Array(48);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

export async function computeCodeChallenge(verifier: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(verifier));
  return base64UrlEncode(new Uint8Array(digest));
}

async function importHmacKey(secret: string, usage: 'sign' | 'verify'): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    [usage],
  );
}

export async function signPayload<T extends object>(payload: T, secret: string): Promise<string> {
  const encodedPayload = base64UrlEncode(encoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret, 'sign');
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(encodedPayload));
  const encodedSig = base64UrlEncode(new Uint8Array(signature));
  return `${encodedPayload}.${encodedSig}`;
}

export async function verifySignedPayload<T extends { exp: number }>(
  token: string,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<T | null> {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [encodedPayload, encodedSig] = parts;
  if (!encodedPayload || !encodedSig) {
    return null;
  }

  const sigBytes = base64UrlDecode(encodedSig);
  if (!sigBytes) {
    return null;
  }

  const key = await importHmacKey(secret, 'verify');
  const valid = await crypto.subtle.verify(
    'HMAC',
    key,
    sigBytes as BufferSource,
    encoder.encode(encodedPayload),
  );
  if (!valid) {
    return null;
  }

  const payloadBytes = base64UrlDecode(encodedPayload);
  if (!payloadBytes) {
    return null;
  }

  try {
    const parsed = JSON.parse(decoder.decode(payloadBytes)) as T;
    if (typeof parsed.exp !== 'number' || parsed.exp <= nowSeconds) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function parseAllowedEmails(raw: string | undefined): Set<string> {
  if (!raw) {
    return new Set();
  }
  const emails = raw
    .split(/[\s,;]+/)
    .map((entry) => entry.trim().toLowerCase())
    .filter((entry) => entry.length > 0 && entry.includes('@'));
  return new Set(emails);
}

export function isAuthorizedGoogleUser(
  user: SupabaseUser | undefined | null,
  allowedEmails: Set<string>,
): { ok: true; sessionUser: SessionUser } | { ok: false; reason: 'invalid_provider' | 'email_not_allowed' | 'missing_email'; email?: string } {
  const email = user?.email?.trim().toLowerCase();
  if (!email) {
    return { ok: false, reason: 'missing_email' };
  }

  // Strictly check app_metadata (server-controlled), never user_metadata.
  const provider = user?.app_metadata?.provider;
  const providers = Array.isArray(user?.app_metadata?.providers) ? user.app_metadata.providers : [];
  const isGoogle = provider === 'google' || providers.includes('google');
  if (!isGoogle) {
    return { ok: false, reason: 'invalid_provider', email };
  }

  // Fail closed when allowlist is empty.
  if (allowedEmails.size === 0 || !allowedEmails.has(email)) {
    return { ok: false, reason: 'email_not_allowed', email };
  }

  const rawName = user?.user_metadata?.full_name || user?.user_metadata?.name || email.split('@')[0];
  const rawAvatar = user?.user_metadata?.avatar_url || user?.user_metadata?.picture || '';

  return {
    ok: true,
    sessionUser: {
      sub: user?.id || email,
      email,
      name: String(rawName).slice(0, 120),
      avatar: typeof rawAvatar === 'string' && rawAvatar.startsWith('https://') ? rawAvatar.slice(0, 512) : '',
    },
  };
}

export function sanitizeReturnTo(value: string | null | undefined): string {
  if (!value) {
    return '/';
  }
  const trimmed = value.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/\\')) {
    return '/';
  }
  if (trimmed === '/login' || trimmed.startsWith('/login?') || trimmed.startsWith('/auth/')) {
    return '/';
  }
  return trimmed;
}

export function getCookieName(base: 'bloom_session' | 'bloom_pkce', isHttps: boolean): string {
  return isHttps ? `__Host-${base}` : base;
}

export function parseCookies(cookieHeader: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) {
    return cookies;
  }
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) {
      continue;
    }
    const name = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (name) {
      cookies[name] = value;
    }
  }
  return cookies;
}

export function buildCookieHeader(
  name: string,
  value: string,
  options: { maxAge: number; isHttps: boolean },
): string {
  const parts = [
    `${name}=${value}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${options.maxAge}`,
  ];
  if (options.isHttps) {
    parts.push('Secure');
  }
  return parts.join('; ');
}
